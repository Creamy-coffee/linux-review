(() => {
  const DATA = window.LINUX_EXAM_DATA;
  const STORAGE_KEY = "linux_review_state_v1";

  // 默认持久化状态
  const defaultState = {
    theme: "light",
    mode: "practice",       // practice | recite | exam
    view: "choice",         // choice | fill | command | shell | cprog | wrong | starred | errata
    layout: "list",         // list | focus
    statusFilter: "all",    // all | unmastered | mastered
    search: "",
    focusIndex: 0,
    reciteMaskAll: false,
    mastered: {},           // { id: true }
    wrong: {},              // { id: true }
    starred: {},            // { id: true }
    choiceAnswers: {},      // { id: "A" }
    fillInputs: {},         // { id: ["val0", "val1"] }
    fillChecked: {},        // { id: [true, false] }
    commandInputs: {},      // { id: "mkdir ..." }
    shellDrafts: {},        // { id: "#!/bin/bash..." }
    cprogDrafts: {}         // { subId: "..." }
  };

  let state = loadState();
  // 非持久化的运行时状态（展开状态与模拟测试状态）
  const runtime = {
    revealed: {},           // { id: true }
    clozeRevealed: {},      // { "f1-0": true }
    exam: null              // { title, items, answers, submitted, startTime, timerId, elapsed }
  };

  // 构建扁平题库索引，方便错题本、收藏、勘误和统计
  const allItems = [];
  DATA.choice.forEach(q => allItems.push({ ...q, type: "choice" }));
  DATA.fill.forEach(q => allItems.push({ ...q, type: "fill" }));
  DATA.command.forEach(q => allItems.push({ ...q, type: "command" }));
  DATA.shell.forEach(q => allItems.push({ ...q, type: "shell" }));
  DATA.cprog.forEach(group => {
    group.subQuestions.forEach(sq => {
      allItems.push({
        id: sq.subId,
        num: sq.label,
        stem: group.stem,
        question: sq.question,
        keyPoints: sq.keyPoints,
        answer: sq.answer,
        explanation: sq.explanation,
        tags: ["Linux C编程"],
        type: "cprog"
      });
    });
  });

  const itemMap = new Map(allItems.map(item => [item.id, item]));

  // DOM 引用
  const els = {
    sidebar: document.getElementById("sidebar"),
    sidebarOverlay: document.getElementById("sidebarOverlay"),
    openSidebarBtn: document.getElementById("openSidebarBtn"),
    closeSidebarBtn: document.getElementById("closeSidebarBtn"),
    sectionNav: document.getElementById("sectionNav"),
    overallPercent: document.getElementById("overallPercent"),
    overallBar: document.getElementById("overallBar"),
    statMastered: document.getElementById("statMastered"),
    statWrong: document.getElementById("statWrong"),
    statStarred: document.getElementById("statStarred"),
    badgeWrong: document.getElementById("badgeWrong"),
    badgeStarred: document.getElementById("badgeStarred"),
    badgeErrata: document.getElementById("badgeErrata"),
    viewTitle: document.getElementById("viewTitle"),
    viewDesc: document.getElementById("viewDesc"),
    studyControls: document.getElementById("studyControls"),
    searchInput: document.getElementById("searchInput"),
    subToolbar: document.getElementById("subToolbar"),
    contentContainer: document.getElementById("contentContainer"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    resetProgressBtn: document.getElementById("resetProgressBtn"),
    openCheatsheetBtn: document.getElementById("openCheatsheetBtn"),
    closeCheatsheetBtn: document.getElementById("closeCheatsheetBtn"),
    cheatsheetModal: document.getElementById("cheatsheetModal"),
    cheatsheetBody: document.getElementById("cheatsheetBody"),
    toast: document.getElementById("toast")
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return { ...structuredClone(defaultState), ...JSON.parse(raw) };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.add("hidden"), 2200);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeText(str) {
    return String(str ?? "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ")
      .replace(/：/g, ":")
      .replace(/？/g, "?");
  }

  // ---------- 主题 ----------
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    els.themeToggleBtn.textContent = state.theme === "dark" ? "☀️ 浅色" : "🌙 深色";
  }

  // ---------- 侧栏统计与导航 ----------
  function renderSidebar() {
    const total = allItems.length;
    const masteredCount = allItems.filter(i => state.mastered[i.id]).length;
    const wrongCount = allItems.filter(i => state.wrong[i.id]).length;
    const starredCount = allItems.filter(i => state.starred[i.id]).length;
    const errataCount = allItems.filter(i => i.errata).length;
    const pct = total ? Math.round((masteredCount / total) * 100) : 0;

    els.overallPercent.textContent = `${pct}%`;
    els.overallBar.style.width = `${pct}%`;
    els.statMastered.textContent = masteredCount;
    els.statWrong.textContent = wrongCount;
    els.statStarred.textContent = starredCount;
    els.badgeWrong.textContent = wrongCount;
    els.badgeStarred.textContent = starredCount;
    els.badgeErrata.textContent = errataCount;

    // 渲染 5 个试卷模块按钮
    els.sectionNav.innerHTML = DATA.meta.sections.map(sec => {
      const items = allItems.filter(i => i.type === sec.id);
      const done = items.filter(i => state.mastered[i.id]).length;
      const active = state.mode !== "exam" && state.view === sec.id ? "active" : "";
      return `
        <button class="nav-item ${active}" data-view="${sec.id}">
          <span class="nav-dot"></span>
          <span class="nav-text">${sec.name}</span>
          <span class="nav-badge">${done}/${items.length}</span>
        </button>
      `;
    }).join("");

    // 更新专项复习激活态
    document.querySelectorAll(".nav-item[data-view='wrong'], .nav-item[data-view='starred'], .nav-item[data-view='errata']").forEach(btn => {
      btn.classList.toggle("active", state.mode !== "exam" && state.view === btn.dataset.view);
    });

    // 更新学习模式按钮
    document.querySelectorAll(".mode-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.mode === state.mode);
    });
  }

  // ---------- 获取当前筛选后的题目列表 ----------
  function getFilteredItems() {
    let items = [];
    if (state.view === "wrong") {
      items = allItems.filter(i => state.wrong[i.id]);
    } else if (state.view === "starred") {
      items = allItems.filter(i => state.starred[i.id]);
    } else if (state.view === "errata") {
      items = allItems.filter(i => Boolean(i.errata));
    } else {
      items = allItems.filter(i => i.type === state.view);
    }

    if (state.statusFilter === "mastered") {
      items = items.filter(i => state.mastered[i.id]);
    } else if (state.statusFilter === "unmastered") {
      items = items.filter(i => !state.mastered[i.id]);
    }

    const q = state.search.trim().toLowerCase();
    if (q) {
      items = items.filter(item => {
        const haystack = [
          item.question,
          item.template,
          item.title,
          item.explanation,
          item.errata,
          item.answer,
          item.code,
          ...(item.tags || []),
          ...(item.options ? Object.values(item.options) : []),
          ...(item.blanks ? item.blanks.map(b => b.display) : [])
        ].filter(Boolean).join(" ").toLowerCase();
        return haystack.includes(q);
      });
    }

    return items;
  }

  function updateHeader() {
    if (state.mode === "exam") {
      els.viewTitle.textContent = "模拟自测中心";
      els.viewDesc.textContent = "限时自测选择题与填空题，自动评分并收录错题至错题本";
      els.studyControls.classList.add("hidden");
      return;
    }

    els.studyControls.classList.remove("hidden");
    const specialTitles = {
      wrong: { title: "错题本", desc: "自动收集答错的选择题、填空题与手动标记的薄弱项" },
      starred: { title: "重点收藏", desc: "你手动加星标的高频或易忘题目" },
      errata: { title: "原卷勘误专题", desc: "原 6 页试卷中存在印刷笔误或答案印错的 6 道重点提醒题" }
    };

    if (specialTitles[state.view]) {
      els.viewTitle.textContent = specialTitles[state.view].title;
      els.viewDesc.textContent = specialTitles[state.view].desc;
    } else {
      const sec = DATA.meta.sections.find(s => s.id === state.view);
      els.viewTitle.textContent = sec ? sec.name : "复习题库";
      els.viewDesc.textContent = sec ? sec.desc : "";
    }

    // 同步筛选与视图按钮
    document.querySelectorAll("#statusFilter .seg-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.filter === state.statusFilter);
    });
    document.querySelectorAll("#layoutToggle .seg-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.layout === state.layout);
    });
    els.searchInput.value = state.search;
  }

  // ---------- 渲染二级工具条 ----------
  function renderSubToolbar(items) {
    if (state.mode === "exam") {
      els.subToolbar.classList.add("hidden");
      return;
    }

    const chips = [];
    if (state.mode === "recite") {
      chips.push(`<span>📖 <strong>背题速览模式</strong>：答案与考点直接呈现${state.view === "fill" ? "，可切换挖空遮罩自查" : ""}</span>`);
      const actions = [];
      if (state.view === "fill" || state.view === "wrong" || state.view === "starred") {
        actions.push(`<button class="btn btn-sm" id="toggleMaskAllBtn">${state.reciteMaskAll ? "👁 展开全部填空答案" : "🙈 遮罩全部填空答案"}</button>`);
      }
      els.subToolbar.innerHTML = `<div>${chips.join("")}</div><div class="sub-toolbar-actions">${actions.join("")}</div>`;
      els.subToolbar.classList.remove("hidden");
    } else if (state.layout === "focus") {
      els.subToolbar.innerHTML = `
        <div>🎯 <strong>单题专注模式</strong>：当前共筛选出 <strong>${items.length}</strong> 题，支持键盘快捷键操作</div>
        <div class="sub-toolbar-actions">
          <button class="btn btn-sm" id="randomNextBtn">🔀 随机抽一题</button>
        </div>
      `;
      els.subToolbar.classList.remove("hidden");
    } else if (state.view === "choice") {
      els.subToolbar.innerHTML = `
        <div>💡 提示：原卷第 36 题为空白，本站保留原题号（1~35、37~50）方便对照纸质试卷；标注 <span class="q-tag errata-tag">原卷勘误</span> 的题目请务必留意解析。</div>
        <div class="sub-toolbar-actions">
          <button class="btn btn-sm" id="clearChoiceAnsBtn">清空选择题作答</button>
        </div>
      `;
      els.subToolbar.classList.remove("hidden");
    } else {
      els.subToolbar.classList.add("hidden");
    }
  }

  // ---------- 题目卡片渲染 ----------
  function renderCardHeader(item) {
    const typeLabel = {
      choice: "选择",
      fill: "填空",
      command: "命令",
      shell: "Shell",
      cprog: "C编程"
    }[item.type];

    const numDisplay = typeof item.num === "number" ? `${typeLabel} #${item.num}` : `${typeLabel} ${item.num}`;
    const starred = Boolean(state.starred[item.id]);
    const mastered = Boolean(state.mastered[item.id]);
    const isWrong = Boolean(state.wrong[item.id]);

    const tagsHtml = (item.tags || []).map(t =>
      `<span class="q-tag ${t === "原卷勘误" ? "errata-tag" : ""}">${escapeHtml(t)}</span>`
    ).join("");

    return `
      <div class="q-header">
        <div class="q-meta">
          <span class="q-num">${escapeHtml(numDisplay)}</span>
          ${tagsHtml}
          ${isWrong ? `<span class="q-tag" style="color:var(--danger);background:var(--danger-bg);border-color:var(--danger-border);">错题本</span>` : ""}
        </div>
        <div class="q-actions">
          <button class="mini-btn ${starred ? "starred" : ""}" data-action="star" data-id="${item.id}" title="收藏/取消收藏">
            ${starred ? "★ 已收藏" : "☆ 收藏"}
          </button>
          <button class="mini-btn ${mastered ? "mastered" : ""}" data-action="master" data-id="${item.id}" title="标记已掌握">
            ${mastered ? "✓ 已掌握" : "○ 标为掌握"}
          </button>
        </div>
      </div>
    `;
  }

  function renderChoiceCard(item) {
    const isRecite = state.mode === "recite";
    const picked = state.choiceAnswers[item.id];
    const showResult = isRecite || Boolean(picked);

    const optionsHtml = Object.entries(item.options).map(([key, text]) => {
      let cls = "option-btn";
      if (showResult) {
        if (key === item.answer) cls += " correct";
        else if (picked === key && key !== item.answer) cls += " wrong";
      }
      return `
        <button class="${cls}" data-action="pick-choice" data-id="${item.id}" data-key="${key}">
          <span class="opt-key">${key}</span>
          <span>${escapeHtml(text)}</span>
        </button>
      `;
    }).join("");

    const cardCls = `q-card ${state.mastered[item.id] ? "is-mastered" : (state.wrong[item.id] ? "is-wrong" : "")}`;

    return `
      <article class="${cardCls}" data-qid="${item.id}">
        ${renderCardHeader(item)}
        <div class="q-stem">${escapeHtml(item.question)}</div>
        <div class="options-list">${optionsHtml}</div>
        ${showResult ? `
          <div class="explain-box">
            <div class="explain-title">
              <span>正确答案：${item.answer}</span>
              ${picked && !isRecite ? (picked === item.answer ? `<span style="color:var(--success)">✓ 回答正确</span>` : `<span style="color:var(--danger)">✕ 你选了 ${picked}</span>`) : ""}
            </div>
            <div>${escapeHtml(item.explanation)}</div>
            ${item.errata ? `<div class="errata-box"><strong>⚠️ 原卷勘误提醒：</strong>${escapeHtml(item.errata)}</div>` : ""}
          </div>
        ` : ""}
      </article>
    `;
  }

  function renderFillCard(item) {
    const isRecite = state.mode === "recite";
    const inputs = state.fillInputs[item.id] || [];
    const checked = state.fillChecked[item.id] || [];
    const revealed = Boolean(runtime.revealed[item.id]);

    const sentenceHtml = escapeHtml(item.template).replace(/\{\{(\d+)\}\}/g, (_, idxStr) => {
      const idx = Number(idxStr);
      const blank = item.blanks[idx];
      if (!blank) return "____";

      if (isRecite) {
        const key = `${item.id}-${idx}`;
        const masked = state.reciteMaskAll ? !runtime.clozeRevealed[key] : Boolean(runtime.clozeRevealed[key]);
        return `<span class="cloze-pill ${masked ? "masked" : ""}" data-action="toggle-cloze" data-clozekey="${key}" title="点击切换显示/隐藏">${escapeHtml(blank.display)}</span>`;
      }

      const val = inputs[idx] || "";
      let cls = "blank-input";
      if (checked[idx] === true) cls += " ok";
      else if (checked[idx] === false) cls += " bad";
      const widthCh = Math.max(10, Math.min(34, blank.display.length * 1.45 + 3));
      return `<input type="text" class="${cls}" style="width:${widthCh}ch" data-fill-id="${item.id}" data-blank-idx="${idx}" value="${escapeHtml(val)}" placeholder="填空 ${idx + 1}" autocomplete="off" />`;
    });

    const cardCls = `q-card ${state.mastered[item.id] ? "is-mastered" : (state.wrong[item.id] ? "is-wrong" : "")}`;
    const showExplain = isRecite || revealed || (checked.length > 0 && checked.every(v => v === true));

    return `
      <article class="${cardCls}" data-qid="${item.id}">
        ${renderCardHeader(item)}
        <div class="fill-sentence">${sentenceHtml}</div>
        ${!isRecite ? `
          <div class="action-row">
            <button class="btn btn-primary btn-sm" data-action="check-fill" data-id="${item.id}">核对答案</button>
            <button class="btn btn-sm" data-action="reveal-fill" data-id="${item.id}">${revealed ? "隐藏答案" : "查看答案与解析"}</button>
            <button class="btn btn-sm" data-action="clear-fill" data-id="${item.id}">清空</button>
          </div>
        ` : ""}
        ${showExplain ? `
          <div class="explain-box">
            <div class="explain-title">参考答案：${item.blanks.map((b, i) => `(${i + 1}) ${escapeHtml(b.display)}`).join("　")}</div>
            <div>${escapeHtml(item.explanation)}</div>
          </div>
        ` : ""}
      </article>
    `;
  }

  function renderCommandCard(item) {
    const isRecite = state.mode === "recite";
    const revealed = isRecite || Boolean(runtime.revealed[item.id]);
    const userVal = state.commandInputs[item.id] || "";
    const cardCls = `q-card ${state.mastered[item.id] ? "is-mastered" : (state.wrong[item.id] ? "is-wrong" : "")}`;

    let feedbackHtml = "";
    if (runtime.revealed[`fb-${item.id}`]) {
      const fb = runtime.revealed[`fb-${item.id}`];
      feedbackHtml = `<div class="cmd-feedback ${fb.ok ? "ok" : "warn"}">${escapeHtml(fb.msg)}</div>`;
    }

    return `
      <article class="${cardCls}" data-qid="${item.id}">
        ${renderCardHeader(item)}
        <div class="q-stem">${escapeHtml(item.question)}</div>

        ${!isRecite ? `
          <div class="terminal-box">
            <div class="terminal-bar">
              <div class="term-dots"><span></span><span></span><span></span></div>
              <span>root@linux:~ (模拟练习终端)</span>
            </div>
            <div class="terminal-input-wrap">
              <span class="term-prompt">[root@linux ~]#</span>
              <textarea class="term-textarea" rows="2" data-cmd-id="${item.id}" placeholder="在此默写 Linux 命令（多条命令可换行）...">${escapeHtml(userVal)}</textarea>
            </div>
          </div>
          ${feedbackHtml}
          <div class="action-row">
            <button class="btn btn-primary btn-sm" data-action="check-cmd" data-id="${item.id}">检查关键要素</button>
            <button class="btn btn-sm" data-action="toggle-reveal" data-id="${item.id}">${revealed ? "隐藏参考命令" : "查看参考命令"}</button>
            <button class="btn btn-sm" data-action="mark-wrong" data-id="${item.id}">${state.wrong[item.id] ? "移出错题本" : "加入错题本"}</button>
          </div>
        ` : ""}

        ${revealed ? `
          <div class="code-block">
            <div class="code-header">
              <span>参考命令</span>
              <button class="copy-btn" data-action="copy-text" data-copy="${escapeHtml(item.answer)}">复制</button>
            </div>
            <pre>${escapeHtml(item.answer)}</pre>
          </div>
          <div class="explain-box">
            <div class="explain-title">命令解析</div>
            <div>${escapeHtml(item.explanation)}</div>
            ${item.altAnswers && item.altAnswers.length ? `<div style="margin-top:6px;color:var(--text-muted)">常见等价写法：${item.altAnswers.map(a => `<code>${escapeHtml(a)}</code>`).join(" ")}</div>` : ""}
          </div>
        ` : ""}
      </article>
    `;
  }

  function renderShellCard(item) {
    const isRecite = state.mode === "recite";
    const revealed = isRecite || Boolean(runtime.revealed[item.id]);
    const draft = state.shellDrafts[item.id] ?? "#!/bin/bash\n";
    const cardCls = `q-card ${state.mastered[item.id] ? "is-mastered" : (state.wrong[item.id] ? "is-wrong" : "")}`;

    return `
      <article class="${cardCls}" data-qid="${item.id}">
        ${renderCardHeader(item)}
        <div class="q-stem">${escapeHtml(item.question)}</div>

        <ul class="keypoints-list">
          ${item.keyPoints.map(kp => `<li>${escapeHtml(kp)}</li>`).join("")}
        </ul>

        ${!isRecite ? `
          <div class="terminal-box" style="margin-top:12px;">
            <div class="terminal-bar">
              <div class="term-dots"><span></span><span></span><span></span></div>
              <span>script_${item.num}.sh · 代码默写区（支持 Tab 缩进）</span>
            </div>
            <div class="terminal-input-wrap">
              <textarea class="term-textarea" rows="7" data-shell-id="${item.id}" spellcheck="false">${escapeHtml(draft)}</textarea>
            </div>
          </div>
          <div class="action-row">
            <button class="btn btn-primary btn-sm" data-action="toggle-reveal" data-id="${item.id}">${revealed ? "隐藏参考脚本" : "核对参考脚本"}</button>
            <button class="btn btn-sm" data-action="mark-wrong" data-id="${item.id}">${state.wrong[item.id] ? "移出错题本" : "加入错题本"}</button>
          </div>
        ` : ""}

        ${revealed ? `
          <div class="code-block">
            <div class="code-header">
              <span>参考 Shell 脚本</span>
              <button class="copy-btn" data-action="copy-text" data-copy="${escapeHtml(item.code)}">复制脚本</button>
            </div>
            <pre>${escapeHtml(item.code)}</pre>
          </div>
          <div class="explain-box">
            <div class="explain-title">考点剖析</div>
            <div>${escapeHtml(item.explanation)}</div>
          </div>
        ` : ""}
      </article>
    `;
  }

  function renderCprogCard(item, showStemBanner) {
    const isRecite = state.mode === "recite";
    const revealed = isRecite || Boolean(runtime.revealed[item.id]);
    const draft = state.cprogDrafts[item.id] || "";
    const cardCls = `q-card ${state.mastered[item.id] ? "is-mastered" : (state.wrong[item.id] ? "is-wrong" : "")}`;

    return `
      ${showStemBanner ? `<div class="cprog-stem">📌 题目背景：${escapeHtml(item.stem)}</div>` : ""}
      <article class="${cardCls}" data-qid="${item.id}">
        ${renderCardHeader(item)}
        <div class="q-stem">${escapeHtml(item.num)} ${escapeHtml(item.question)}</div>
        <ul class="keypoints-list">
          ${item.keyPoints.map(kp => `<li>${escapeHtml(kp)}</li>`).join("")}
        </ul>

        ${!isRecite ? `
          <div class="terminal-box" style="margin-top:12px;">
            <div class="terminal-bar">
              <div class="term-dots"><span></span><span></span><span></span></div>
              <span>作答草稿区（支持 Tab 键输入制表符）</span>
            </div>
            <div class="terminal-input-wrap">
              <textarea class="term-textarea" rows="5" data-cprog-id="${item.id}" spellcheck="false" placeholder="在此试写你的答案、gcc 命令或 Makefile...">${escapeHtml(draft)}</textarea>
            </div>
          </div>
          <div class="action-row">
            <button class="btn btn-primary btn-sm" data-action="toggle-reveal" data-id="${item.id}">${revealed ? "隐藏参考答案" : "核对参考答案"}</button>
            <button class="btn btn-sm" data-action="mark-wrong" data-id="${item.id}">${state.wrong[item.id] ? "移出错题本" : "加入错题本"}</button>
          </div>
        ` : ""}

        ${revealed ? `
          <div class="code-block">
            <div class="code-header">
              <span>参考答案</span>
              <button class="copy-btn" data-action="copy-text" data-copy="${escapeHtml(item.answer)}">复制内容</button>
            </div>
            <pre>${escapeHtml(item.answer)}</pre>
          </div>
          <div class="explain-box">
            <div class="explain-title">高分提示</div>
            <div>${escapeHtml(item.explanation)}</div>
          </div>
        ` : ""}
      </article>
    `;
  }

  function renderAnyItem(item, index) {
    switch (item.type) {
      case "choice": return renderChoiceCard(item);
      case "fill": return renderFillCard(item);
      case "command": return renderCommandCard(item);
      case "shell": return renderShellCard(item);
      case "cprog": return renderCprogCard(item, index === 0 || state.view !== "cprog");
      default: return "";
    }
  }

  // ---------- 模拟自测模式 ----------
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startExam(preset) {
    stopExamTimer();
    let items = [];
    let title = "";
    if (preset === "all-choice") {
      title = "全卷选择题冲刺（49 题）";
      items = DATA.choice.map(q => ({ ...q, type: "choice" }));
    } else if (preset === "rand-choice") {
      title = "随机 20 道选择题速测";
      items = shuffle(DATA.choice).slice(0, 20).map(q => ({ ...q, type: "choice" }));
    } else if (preset === "rand-fill") {
      title = "随机 15 道填空题默写";
      items = shuffle(DATA.fill).slice(0, 15).map(q => ({ ...q, type: "fill" }));
    } else {
      title = "综合模拟卷（25 选择 + 15 填空）";
      items = [
        ...shuffle(DATA.choice).slice(0, 25).map(q => ({ ...q, type: "choice" })),
        ...shuffle(DATA.fill).slice(0, 15).map(q => ({ ...q, type: "fill" }))
      ];
    }

    runtime.exam = {
      title,
      items,
      answers: {},
      submitted: false,
      elapsed: 0,
      timerId: setInterval(() => {
        if (runtime.exam && !runtime.exam.submitted) {
          runtime.exam.elapsed += 1;
          const timerEl = document.getElementById("examTimerDisplay");
          if (timerEl) timerEl.textContent = formatTime(runtime.exam.elapsed);
        }
      }, 1000)
    };
    renderContent();
  }

  function stopExamTimer() {
    if (runtime.exam && runtime.exam.timerId) {
      clearInterval(runtime.exam.timerId);
      runtime.exam.timerId = null;
    }
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function isFillBlankCorrect(blank, userVal) {
    const norm = normalizeText(userVal);
    if (!norm) return false;
    return blank.accept.some(acc => normalizeText(acc) === norm);
  }

  function submitExam() {
    if (!runtime.exam || runtime.exam.submitted) return;
    stopExamTimer();
    runtime.exam.submitted = true;

    let correctCount = 0;
    runtime.exam.items.forEach(item => {
      if (item.type === "choice") {
        const picked = runtime.exam.answers[item.id];
        if (picked === item.answer) {
          correctCount++;
          state.mastered[item.id] = true;
        } else {
          state.wrong[item.id] = true;
        }
      } else if (item.type === "fill") {
        const vals = runtime.exam.answers[item.id] || [];
        const allOk = item.blanks.every((b, idx) => isFillBlankCorrect(b, vals[idx] || ""));
        if (allOk) {
          correctCount++;
          state.mastered[item.id] = true;
        } else {
          state.wrong[item.id] = true;
        }
      }
    });

    runtime.exam.correctCount = correctCount;
    saveState();
    renderSidebar();
    renderContent();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("交卷完成！错题已自动加入错题本");
  }

  function renderExamView() {
    if (!runtime.exam) {
      els.contentContainer.innerHTML = `
        <div class="exam-setup">
          <h3 style="font-size:18px;margin-bottom:6px;">选择一份模拟测试卷</h3>
          <p style="color:var(--text-secondary);font-size:13.5px;">交卷后将立即批改打分，答错的题目会自动归档到左侧 <strong>错题本</strong> 便于集中复盘。</p>
          <div class="exam-presets">
            <button class="preset-card" data-preset="mixed">
              <h4>🎯 综合模拟卷（推荐）</h4>
              <p>随机 25 道选择题 + 15 道填空题，贴合期末题型分布</p>
            </button>
            <button class="preset-card" data-preset="all-choice">
              <h4>⚡ 全卷选择题通关</h4>
              <p>完整 49 道选择题顺序测试，快速扫雷</p>
            </button>
            <button class="preset-card" data-preset="rand-choice">
              <h4>🎲 随机 20 选择速测</h4>
              <p>碎片时间 5 分钟热身，检验基础概念</p>
            </button>
            <button class="preset-card" data-preset="rand-fill">
              <h4>✍️ 随机 15 填空默写</h4>
              <p>检验关键目录、命令、权限与网络计算记忆</p>
            </button>
          </div>
        </div>
      `;
      return;
    }

    const ex = runtime.exam;
    const total = ex.items.length;
    const answeredCount = ex.items.filter(item => {
      const a = ex.answers[item.id];
      if (item.type === "choice") return Boolean(a);
      return Array.isArray(a) && a.some(v => v && v.trim());
    }).length;

    let resultHtml = "";
    if (ex.submitted) {
      const score = Math.round((ex.correctCount / total) * 100);
      resultHtml = `
        <div class="exam-result-card">
          <div>
            <div style="font-size:13px;color:var(--text-muted);margin-bottom:4px;">${escapeHtml(ex.title)} · 用时 ${formatTime(ex.elapsed)}</div>
            <div class="score-big">${score} <span style="font-size:16px;font-weight:600;color:var(--text-secondary);">分</span></div>
            <div style="margin-top:6px;font-size:14px;color:var(--text-secondary);">
              答对 <strong style="color:var(--success)">${ex.correctCount}</strong> / ${total} 题，
              错题 <strong style="color:var(--danger)">${total - ex.correctCount}</strong> 题（已自动加入错题本）
            </div>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" id="restartExamMenuBtn">再测一套</button>
            <button class="btn" id="goWrongBookBtn">前往错题本复习</button>
          </div>
        </div>
      `;
    }

    const barHtml = !ex.submitted ? `
      <div class="exam-header-bar">
        <div>
          <strong>${escapeHtml(ex.title)}</strong>
          <span style="margin-left:10px;font-size:13px;color:var(--text-muted);">已答 <span id="examAnsweredCount">${answeredCount}</span> / ${total}</span>
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="exam-timer" id="examTimerDisplay">${formatTime(ex.elapsed)}</span>
          <button class="btn btn-sm" id="cancelExamBtn">退出</button>
          <button class="btn btn-primary btn-sm" id="submitExamBtn">交卷评分</button>
        </div>
      </div>
    ` : "";

    const questionsHtml = ex.items.map((item, i) => {
      if (item.type === "choice") {
        const picked = ex.answers[item.id];
        const opts = Object.entries(item.options).map(([key, text]) => {
          let cls = "option-btn";
          if (!ex.submitted) {
            if (picked === key) cls += " selected";
          } else {
            if (key === item.answer) cls += " correct";
            else if (picked === key && key !== item.answer) cls += " wrong";
          }
          return `
            <button class="${cls}" ${ex.submitted ? "disabled" : ""} data-exam-choice="${item.id}" data-key="${key}">
              <span class="opt-key">${key}</span>
              <span>${escapeHtml(text)}</span>
            </button>
          `;
        }).join("");

        return `
          <article class="q-card">
            <div class="q-header">
              <span class="q-num">第 ${i + 1} 题 · 选择（原卷 #${item.num}）</span>
              ${ex.submitted ? (picked === item.answer ? `<span class="q-tag" style="color:var(--success);background:var(--success-bg);">✓ 正确</span>` : `<span class="q-tag" style="color:var(--danger);background:var(--danger-bg);">✕ 错误</span>`) : ""}
            </div>
            <div class="q-stem">${escapeHtml(item.question)}</div>
            <div class="options-list">${opts}</div>
            ${ex.submitted ? `
              <div class="explain-box">
                <div class="explain-title">正确答案：${item.answer}</div>
                <div>${escapeHtml(item.explanation)}</div>
                ${item.errata ? `<div class="errata-box"><strong>⚠️ 原卷勘误：</strong>${escapeHtml(item.errata)}</div>` : ""}
              </div>
            ` : ""}
          </article>
        `;
      } else {
        const vals = ex.answers[item.id] || [];
        const allOk = ex.submitted && item.blanks.every((b, idx) => isFillBlankCorrect(b, vals[idx] || ""));
        const sent = escapeHtml(item.template).replace(/\{\{(\d+)\}\}/g, (_, idxStr) => {
          const idx = Number(idxStr);
          const b = item.blanks[idx];
          const v = vals[idx] || "";
          let cls = "blank-input";
          if (ex.submitted) cls += isFillBlankCorrect(b, v) ? " ok" : " bad";
          const widthCh = Math.max(10, Math.min(32, b.display.length * 1.45 + 3));
          return `<input type="text" class="${cls}" style="width:${widthCh}ch" ${ex.submitted ? "disabled" : ""} data-exam-fill="${item.id}" data-blank-idx="${idx}" value="${escapeHtml(v)}" placeholder="填空 ${idx + 1}" />`;
        });
        return `
          <article class="q-card">
            <div class="q-header">
              <span class="q-num">第 ${i + 1} 题 · 填空（原卷 #${item.num}）</span>
              ${ex.submitted ? (allOk ? `<span class="q-tag" style="color:var(--success);background:var(--success-bg);">✓ 全对</span>` : `<span class="q-tag" style="color:var(--danger);background:var(--danger-bg);">✕ 有误</span>`) : ""}
            </div>
            <div class="fill-sentence">${sent}</div>
            ${ex.submitted ? `
              <div class="explain-box">
                <div class="explain-title">参考答案：${item.blanks.map((b, k) => `(${k + 1}) ${escapeHtml(b.display)}`).join("　")}</div>
                <div>${escapeHtml(item.explanation)}</div>
              </div>
            ` : ""}
          </article>
        `;
      }
    }).join("");

    els.contentContainer.innerHTML = resultHtml + barHtml + questionsHtml;
  }

  // ---------- 主内容渲染 ----------
  function renderContent() {
    updateHeader();
    if (state.mode === "exam") {
      els.subToolbar.classList.add("hidden");
      renderExamView();
      return;
    }

    const items = getFilteredItems();
    renderSubToolbar(items);

    if (items.length === 0) {
      els.contentContainer.innerHTML = `
        <div class="empty-state">
          <h3>没有匹配的题目</h3>
          <p>尝试清除搜索关键词，或切换到“全部”筛选条件。</p>
        </div>
      `;
      return;
    }

    if (state.layout === "focus") {
      if (state.focusIndex >= items.length) state.focusIndex = items.length - 1;
      if (state.focusIndex < 0) state.focusIndex = 0;
      const current = items[state.focusIndex];
      els.contentContainer.innerHTML = `
        ${renderAnyItem(current, 0)}
        <div class="focus-nav">
          <button class="btn" id="focusPrevBtn" ${state.focusIndex === 0 ? "disabled" : ""}>← 上一题</button>
          <span class="focus-counter">${state.focusIndex + 1} / ${items.length}</span>
          <button class="btn btn-primary" id="focusNextBtn" ${state.focusIndex === items.length - 1 ? "disabled" : ""}>下一题 →</button>
        </div>
        <div class="kbd-hints">
          快捷键：<kbd>←</kbd> <kbd>→</kbd> 切题 · 选择题按 <kbd>A</kbd><kbd>B</kbd><kbd>C</kbd><kbd>D</kbd> 作答 · <kbd>M</kbd> 标记已掌握 · <kbd>S</kbd> 收藏
        </div>
      `;
    } else {
      let html = "";
      if (state.view === "errata") {
        html += `<div class="notice-banner">⚠️ 以下 6 题在原 6 页试卷中存在答案印错或拼写漏印（如第 2、10、17 题原括号印错，第 7、8、42 题选项印刷有瑕疵），本系统已按真实 Linux 规范勘误并标注原因。</div>`;
      }
      html += items.map((item, idx) => renderAnyItem(item, idx)).join("");
      els.contentContainer.innerHTML = html;
    }
  }

  // ---------- 速查小抄 ----------
  function renderCheatsheet() {
    els.cheatsheetBody.innerHTML = DATA.cheatsheet.map(group => `
      <section class="cheat-card">
        <h4>${escapeHtml(group.title)}</h4>
        <ul>
          ${group.items.map(line => `<li>${escapeHtml(line)}</li>`).join("")}
        </ul>
      </section>
    `).join("");
  }

  // ---------- 事件绑定 ----------
  function closeMobileSidebar() {
    els.sidebar.classList.remove("open");
    els.sidebarOverlay.classList.remove("open");
  }

  els.openSidebarBtn.addEventListener("click", () => {
    els.sidebar.classList.add("open");
    els.sidebarOverlay.classList.add("open");
  });
  els.closeSidebarBtn.addEventListener("click", closeMobileSidebar);
  els.sidebarOverlay.addEventListener("click", closeMobileSidebar);

  // 模式切换
  document.querySelectorAll(".mode-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (state.mode === "exam" && btn.dataset.mode !== "exam") {
        stopExamTimer();
      }
      state.mode = btn.dataset.mode;
      saveState();
      renderSidebar();
      renderContent();
      closeMobileSidebar();
    });
  });

  // 左侧导航点击（事件委托）
  els.sidebar.addEventListener("click", e => {
    const navBtn = e.target.closest(".nav-item[data-view]");
    if (!navBtn) return;
    stopExamTimer();
    if (state.mode === "exam") state.mode = "practice";
    state.view = navBtn.dataset.view;
    state.focusIndex = 0;
    saveState();
    renderSidebar();
    renderContent();
    window.scrollTo({ top: 0, behavior: "instant" });
    closeMobileSidebar();
  });

  // 顶部搜索、筛选、布局
  els.searchInput.addEventListener("input", e => {
    state.search = e.target.value;
    state.focusIndex = 0;
    renderContent();
  });

  document.getElementById("statusFilter").addEventListener("click", e => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.statusFilter = btn.dataset.filter;
    state.focusIndex = 0;
    saveState();
    renderContent();
  });

  document.getElementById("layoutToggle").addEventListener("click", e => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.layout = btn.dataset.layout;
    state.focusIndex = 0;
    saveState();
    renderContent();
  });

  // 主题与重置
  els.themeToggleBtn.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    saveState();
  });

  els.resetProgressBtn.addEventListener("click", () => {
    if (!confirm("确定要清空所有做题记录、已掌握进度、错题本和收藏夹吗？")) return;
    const keepTheme = state.theme;
    state = structuredClone(defaultState);
    state.theme = keepTheme;
    runtime.revealed = {};
    runtime.clozeRevealed = {};
    runtime.exam = null;
    saveState();
    renderSidebar();
    renderContent();
    showToast("已重置全部学习进度");
  });

  // 速查弹窗
  els.openCheatsheetBtn.addEventListener("click", () => {
    els.cheatsheetModal.classList.remove("hidden");
    closeMobileSidebar();
  });
  els.closeCheatsheetBtn.addEventListener("click", () => els.cheatsheetModal.classList.add("hidden"));
  els.cheatsheetModal.addEventListener("click", e => {
    if (e.target === els.cheatsheetModal) els.cheatsheetModal.classList.add("hidden");
  });

  // 二级工具条事件
  els.subToolbar.addEventListener("click", e => {
    if (e.target.id === "toggleMaskAllBtn") {
      state.reciteMaskAll = !state.reciteMaskAll;
      runtime.clozeRevealed = {};
      saveState();
      renderContent();
    } else if (e.target.id === "randomNextBtn") {
      const items = getFilteredItems();
      if (items.length > 1) {
        let next = state.focusIndex;
        while (next === state.focusIndex) {
          next = Math.floor(Math.random() * items.length);
        }
        state.focusIndex = next;
        renderContent();
      }
    } else if (e.target.id === "clearChoiceAnsBtn") {
      state.choiceAnswers = {};
      saveState();
      renderContent();
      showToast("已清空选择题作答记录");
    }
  });

  // 主内容区点击委托
  els.contentContainer.addEventListener("click", e => {
    const target = e.target;

    // 模拟测试预设与按钮
    const presetBtn = target.closest(".preset-card[data-preset]");
    if (presetBtn) {
      startExam(presetBtn.dataset.preset);
      return;
    }
    if (target.id === "submitExamBtn") { submitExam(); return; }
    if (target.id === "cancelExamBtn" || target.id === "restartExamMenuBtn") {
      stopExamTimer();
      runtime.exam = null;
      renderContent();
      return;
    }
    if (target.id === "goWrongBookBtn") {
      stopExamTimer();
      runtime.exam = null;
      state.mode = "practice";
      state.view = "wrong";
      saveState();
      renderSidebar();
      renderContent();
      return;
    }
    const examChoiceBtn = target.closest("[data-exam-choice]");
    if (examChoiceBtn && runtime.exam && !runtime.exam.submitted) {
      runtime.exam.answers[examChoiceBtn.dataset.examChoice] = examChoiceBtn.dataset.key;
      renderContent();
      return;
    }

    // 单题模式切题
    if (target.id === "focusPrevBtn") {
      state.focusIndex = Math.max(0, state.focusIndex - 1);
      renderContent();
      return;
    }
    if (target.id === "focusNextBtn") {
      state.focusIndex++;
      renderContent();
      return;
    }

    // 通用动作按钮
    const actionEl = target.closest("[data-action]");
    if (!actionEl) return;
    const action = actionEl.dataset.action;
    const id = actionEl.dataset.id;

    if (action === "star") {
      if (state.starred[id]) delete state.starred[id];
      else state.starred[id] = true;
      saveState();
      renderSidebar();
      renderContent();
    } else if (action === "master") {
      if (state.mastered[id]) {
        delete state.mastered[id];
      } else {
        state.mastered[id] = true;
        delete state.wrong[id];
      }
      saveState();
      renderSidebar();
      renderContent();
    } else if (action === "mark-wrong") {
      if (state.wrong[id]) {
        delete state.wrong[id];
        showToast("已移出错题本");
      } else {
        state.wrong[id] = true;
        delete state.mastered[id];
        showToast("已加入错题本");
      }
      saveState();
      renderSidebar();
      renderContent();
    } else if (action === "pick-choice") {
      const item = itemMap.get(id);
      const key = actionEl.dataset.key;
      state.choiceAnswers[id] = key;
      if (key === item.answer) {
        state.mastered[id] = true;
        delete state.wrong[id];
      } else {
        state.wrong[id] = true;
        delete state.mastered[id];
      }
      saveState();
      renderSidebar();
      renderContent();
    } else if (action === "toggle-cloze") {
      const ck = actionEl.dataset.clozekey;
      runtime.clozeRevealed[ck] = !runtime.clozeRevealed[ck];
      renderContent();
    } else if (action === "check-fill") {
      const item = itemMap.get(id);
      const inputs = state.fillInputs[id] || [];
      const results = item.blanks.map((b, idx) => isFillBlankCorrect(b, inputs[idx] || ""));
      state.fillChecked[id] = results;
      if (results.every(Boolean)) {
        state.mastered[id] = true;
        delete state.wrong[id];
        showToast("全部正确！");
      } else {
        state.wrong[id] = true;
        delete state.mastered[id];
        runtime.revealed[id] = true;
        showToast("存在错误，已展开答案并加入错题本");
      }
      saveState();
      renderSidebar();
      renderContent();
    } else if (action === "reveal-fill") {
      runtime.revealed[id] = !runtime.revealed[id];
      renderContent();
    } else if (action === "clear-fill") {
      delete state.fillInputs[id];
      delete state.fillChecked[id];
      delete runtime.revealed[id];
      saveState();
      renderContent();
    } else if (action === "toggle-reveal") {
      runtime.revealed[id] = !runtime.revealed[id];
      renderContent();
    } else if (action === "check-cmd") {
      const item = itemMap.get(id);
      const userText = (state.commandInputs[id] || "").trim();
      if (!userText) {
        showToast("请先在模拟终端中输入命令");
        return;
      }
      const lower = userText.toLowerCase();
      const missing = (item.keywords || []).filter(kw => !lower.includes(kw.toLowerCase()));
      if (missing.length === 0) {
        runtime.revealed[`fb-${id}`] = { ok: true, msg: "✓ 核心命令与关键参数均已命中！建议对照参考命令确认细节。" };
        state.mastered[id] = true;
        delete state.wrong[id];
      } else {
        runtime.revealed[`fb-${id}`] = { ok: false, msg: `提示：你输入的内容似乎缺少关键要素：${missing.join("、")}。可点击“查看参考命令”对照。` };
      }
      runtime.revealed[id] = true;
      saveState();
      renderSidebar();
      renderContent();
    } else if (action === "copy-text") {
      const text = actionEl.dataset.copy;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast("已复制到剪贴板"));
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        showToast("已复制到剪贴板");
      }
    }
  });

  // 输入框状态同步（填空、命令、Shell、C编程、模拟测试填空）
  els.contentContainer.addEventListener("input", e => {
    const t = e.target;
    if (t.dataset.fillId) {
      const id = t.dataset.fillId;
      const idx = Number(t.dataset.blankIdx);
      if (!state.fillInputs[id]) state.fillInputs[id] = [];
      state.fillInputs[id][idx] = t.value;
      delete state.fillChecked[id];
      t.classList.remove("ok", "bad");
      saveState();
    } else if (t.dataset.cmdId) {
      state.commandInputs[t.dataset.cmdId] = t.value;
      saveState();
    } else if (t.dataset.shellId) {
      state.shellDrafts[t.dataset.shellId] = t.value;
      saveState();
    } else if (t.dataset.cprogId) {
      state.cprogDrafts[t.dataset.cprogId] = t.value;
      saveState();
    } else if (t.dataset.examFill && runtime.exam) {
      const id = t.dataset.examFill;
      const idx = Number(t.dataset.blankIdx);
      if (!runtime.exam.answers[id]) runtime.exam.answers[id] = [];
      runtime.exam.answers[id][idx] = t.value;
      const countEl = document.getElementById("examAnsweredCount");
      if (countEl) {
        countEl.textContent = runtime.exam.items.filter(item => {
          const a = runtime.exam.answers[item.id];
          if (item.type === "choice") return Boolean(a);
          return Array.isArray(a) && a.some(v => v && v.trim());
        }).length;
      }
    }
  });

  // 文本域支持 Tab 缩进 & 填空回车核对
  els.contentContainer.addEventListener("keydown", e => {
    const t = e.target;
    if ((t.dataset.shellId || t.dataset.cprogId) && e.key === "Tab") {
      e.preventDefault();
      const start = t.selectionStart;
      const end = t.selectionEnd;
      const insert = t.dataset.cprogId ? "\t" : "    ";
      t.value = t.value.substring(0, start) + insert + t.value.substring(end);
      t.selectionStart = t.selectionEnd = start + insert.length;
      t.dispatchEvent(new Event("input", { bubbles: true }));
    } else if (t.dataset.fillId && e.key === "Enter") {
      e.preventDefault();
      const btn = els.contentContainer.querySelector(`[data-action="check-fill"][data-id="${t.dataset.fillId}"]`);
      if (btn) btn.click();
    }
  });

  // 全局键盘快捷键（单题专注模式 & 关闭弹窗）
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      els.cheatsheetModal.classList.add("hidden");
      closeMobileSidebar();
      return;
    }
    if (state.mode === "exam" || state.layout !== "focus") return;
    if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;

    const items = getFilteredItems();
    if (!items.length) return;
    const current = items[state.focusIndex];

    if (e.key === "ArrowLeft") {
      state.focusIndex = Math.max(0, state.focusIndex - 1);
      renderContent();
    } else if (e.key === "ArrowRight") {
      state.focusIndex = Math.min(items.length - 1, state.focusIndex + 1);
      renderContent();
    } else if (current && current.type === "choice" && ["a", "b", "c", "d"].includes(e.key.toLowerCase())) {
      const key = e.key.toUpperCase();
      if (current.options[key]) {
        state.choiceAnswers[current.id] = key;
        if (key === current.answer) {
          state.mastered[current.id] = true;
          delete state.wrong[current.id];
        } else {
          state.wrong[current.id] = true;
          delete state.mastered[current.id];
        }
        saveState();
        renderSidebar();
        renderContent();
      }
    } else if (current && e.key.toLowerCase() === "m") {
      if (state.mastered[current.id]) delete state.mastered[current.id];
      else { state.mastered[current.id] = true; delete state.wrong[current.id]; }
      saveState();
      renderSidebar();
      renderContent();
    } else if (current && e.key.toLowerCase() === "s") {
      if (state.starred[current.id]) delete state.starred[current.id];
      else state.starred[current.id] = true;
      saveState();
      renderSidebar();
      renderContent();
    }
  });

  // 初始化
  applyTheme();
  renderCheatsheet();
  renderSidebar();
  renderContent();
})();
