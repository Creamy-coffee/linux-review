// Linux 课程复习题库数据（完整收录 6 页试卷全部 5 大题型）
// 注：包含原卷勘误标注，帮助避免被原卷印刷错误误导

window.LINUX_EXAM_DATA = {
  meta: {
    title: "Linux 操作系统期末复习题库",
    subtitle: "涵盖选择题、填空题、命令题、Shell 脚本编程与 Linux C 编程（含原卷勘误与考点精解）",
    sections: [
      { id: "choice", name: "一、选择题", short: "选择题", desc: "共 49 题（原卷第 36 题空缺，保留原题号）" },
      { id: "fill", name: "二、填空题", short: "填空题", desc: "共 40 题，支持在线默写判分与挖空背诵" },
      { id: "command", name: "三、命令题", short: "命令题", desc: "共 20 题，模拟终端输入与参数拆解" },
      { id: "shell", name: "四、Shell 脚本编程", short: "Shell 编程", desc: "共 6 题，内置代码练习区与参考脚本" },
      { id: "cprog", name: "五、Linux 下 C 编程", short: "C 编程", desc: "共 1 大题（3 小问），编译流程、Makefile 与多线程" }
    ]
  },

  // 一、选择题（保留原卷题号 1~50，第36题原卷为空缺）
  choice: [
    {
      id: "c1", num: 1,
      question: "下列关于操作系统的叙述中，哪一条是不正确的？",
      options: {
        A: "操作系统管理计算机系统中的各种资源",
        B: "操作系统为用户提供良好的界面",
        C: "操作系统与用户程序必须交替运行",
        D: "操作系统位于各种软件的最底层"
      },
      answer: "C",
      explanation: "在多核处理器或多处理器环境下，操作系统内核代码与用户程序可以并行同时运行，并非“必须交替运行”。A、B、D 均是对操作系统功能和层次的正确描述。",
      tags: ["基础概念"]
    },
    {
      id: "c2", num: 2,
      question: "Linux 的发展始于（ ）年，它是由（ ）的一名大学生开发的。",
      options: {
        A: "1990、芬兰",
        B: "1991、芬兰",
        C: "1993、美国",
        D: "1991、波兰"
      },
      answer: "B",
      errata: "原卷括号中误印为 (A)。史实为 1991 年由芬兰赫尔辛基大学学生 Linus Torvalds 发起开发，正确答案应为 B。",
      explanation: "1991 年，芬兰大学生 Linus Torvalds 发布了最初的 Linux 内核（0.01 版本于 1991 年 9 月发布）。",
      tags: ["基础概念", "原卷勘误"]
    },
    {
      id: "c3", num: 3,
      question: "在通常情况下，登录 Linux 桌面环境，需要（ ）。",
      options: {
        A: "任意一个帐户",
        B: "有效合法的用户帐号和密码",
        C: "任意一个登录密码",
        D: "本机 IP 地址"
      },
      answer: "B",
      explanation: "Linux 是多用户安全操作系统，常规登录需要系统中已注册且合法的用户名与对应密码。",
      tags: ["用户登录"]
    },
    {
      id: "c4", num: 4,
      question: "配置网卡时，下面哪一项一般不需要配置（ ）。",
      options: {
        A: "IP 地址",
        B: "子网掩码",
        C: "默认网关地址",
        D: "MAC 地址"
      },
      answer: "D",
      explanation: "MAC 地址（物理地址）是网卡出厂时固化在硬件 ROM 中的全球唯一标识，常规网络配置只需设置 IP、子网掩码、默认网关和 DNS。",
      tags: ["网络配置"]
    },
    {
      id: "c5", num: 5,
      question: "Linux 文件权限中保存了（ ）信息。",
      options: {
        A: "文件所有者的权限",
        B: "文件所有者所在组的权限",
        C: "其他用户的权限",
        D: "以上都包括"
      },
      answer: "D",
      explanation: "Linux 常规 9 位权限分为三组：属主（u，3位）、属组（g，3位）、其他用户（o，3位），每组包含读(r)、写(w)、执行(x)。",
      tags: ["文件权限"]
    },
    {
      id: "c6", num: 6,
      question: "Linux 文件系统的文件都按其作用分门别类地放在相关的目录中，对于外部设备文件，一般应将其放在（ ）目录中。",
      options: {
        A: "/bin",
        B: "/etc",
        C: "/dev",
        D: "/lib"
      },
      answer: "C",
      explanation: "/dev（device）目录专门存放各种外部设备文件（如硬盘 /dev/sda、终端 /dev/tty 等）；/bin 放常用命令，/etc 放配置文件，/lib 放系统库。",
      tags: ["目录结构"]
    },
    {
      id: "c7", num: 7,
      question: "文件 exer1 的访问权限为 rw-r--r--，现要增加所有用户的执行权限和同组用户的写权限，下列命令正确的是（ ）。",
      options: {
        A: "chmod a+x g+w exer1",
        B: "chmod 765 exer1",
        C: "chmod o+x exer1",
        D: "chmod g+w exer1"
      },
      answer: "A",
      errata: "原卷选项 A 缺少了逗号，实际在终端执行时应写作 chmod a+x,g+w exer1（或 chmod 775 exer1）。按原题排除法仍选 A。",
      explanation: "原权限 rw-r--r-- 对应 644。增加所有用户执行(+x)和同组写(+w)后变为 rwxrwxr-x，即 775（而非 B 的 765）。C 和 D 均只改了一半。",
      tags: ["文件权限", "原卷勘误"]
    },
    {
      id: "c8", num: 8,
      question: "将 Windows C:盘(hda1)安装在 Linux 文件系统的 /winsys 目录下，命令是（ ）。",
      options: {
        A: "mount dev/had1 /winsys",
        B: "mount /dev/had1 /winsys",
        C: "mount /dev/had1 winsys",
        D: "mount dev/had1 winsys"
      },
      answer: "B",
      errata: "原卷选项均将设备名 hda1 拼写误印为 had1。实际挂载命令应为 mount /dev/hda1 /winsys。",
      explanation: "mount 命令挂载设备和挂载点应使用完整的绝对路径：mount /dev/hda1 /winsys，只有 B 两个参数均以根目录 / 开头。",
      tags: ["文件系统", "原卷勘误"]
    },
    {
      id: "c9", num: 9,
      question: "哪一个是终止一个前台进程可能用到的命令和操作：（ ）。",
      options: {
        A: "kill",
        B: "<Ctrl>+c",
        C: "shut down",
        D: "halt"
      },
      answer: "B",
      explanation: "按下 Ctrl+C 会向前台进程发送 SIGINT 中断信号将其终止；kill 常用于终止后台进程或指定 PID 的进程。",
      tags: ["进程管理"]
    },
    {
      id: "c10", num: 10,
      question: "下面说法错误的是（ ）。",
      options: {
        A: "Linux 操作系统不限制应用程序可用内存的大小",
        B: "Linux 操作系统是免费软件，可以通过网络下载。",
        C: "Linux 操作系统部分符合 UNIX 标准，可以将 Linux 上完成的程序经过重新修改后移植到 UNIX 主机上运行。",
        D: "Linux 操作系统支持多用户，在同一时间可以有多个用户使用主机"
      },
      answer: "A",
      errata: "原卷括号中误印为 (D)。但 Linux 明确支持多用户同时使用（第 11 题也印证了这一点），D 是正确的；而操作系统必然受物理/虚拟内存及 ulimit 限制，A 才是错误说法，经典题库标准答案为 A。",
      explanation: "应用程序可用内存受硬件地址空间、物理内存+交换空间以及系统资源限制（ulimit/cgroups）约束，不可能不加限制。",
      tags: ["基础概念", "原卷勘误"]
    },
    {
      id: "c11", num: 11,
      question: "LINUX 操作系统是一种（ ）。",
      options: {
        A: "单用户单进程系统",
        B: "多用户单进程系统",
        C: "单用户多进程系统",
        D: "多用户多进程系统"
      },
      answer: "D",
      explanation: "Linux 是典型的多用户、多任务（多进程）分时操作系统。",
      tags: ["基础概念"]
    },
    {
      id: "c12", num: 12,
      question: "Linux 的吉祥物是（ ）。",
      options: {
        A: "一个手持叉子的红色小恶魔",
        B: "一个绿色的蜥蜴",
        C: "一个企鹅",
        D: "一顶红色帽子"
      },
      answer: "C",
      explanation: "Linux 的吉祥物是名为 Tux 的企鹅。补充：红色小恶魔是 FreeBSD，绿色变色龙/蜥蜴是 openSUSE，红帽子是 Red Hat。",
      tags: ["基础概念"]
    },
    {
      id: "c13", num: 13,
      question: "Mozilla FireFox 是一款什么软件？",
      options: {
        A: "即时通讯工具",
        B: "网络浏览器",
        C: "媒体播放器",
        D: "游戏"
      },
      answer: "B",
      explanation: "Mozilla Firefox（火狐）是一款开源跨平台的网络浏览器，常见于 Linux 桌面发行版默认软件中。",
      tags: ["基础概念"]
    },
    {
      id: "c14", num: 14,
      question: "用 \"useradd std\" 命令添加一个用户，这个用户的主目录是什么？",
      options: {
        A: "/etc/std",
        B: "/var/std",
        C: "/home/std",
        D: "/bin/std"
      },
      answer: "C",
      explanation: "Linux 普通用户的默认主目录（家目录）位于 /home/<用户名> 下，超级用户 root 的主目录是 /root。",
      tags: ["用户管理"]
    },
    {
      id: "c15", num: 15,
      question: "显示一个文件最后几行的命令是（ ）。",
      options: {
        A: "last",
        B: "tail",
        C: "rear",
        D: "tac"
      },
      answer: "B",
      explanation: "tail 默认显示文件末尾 10 行（可用 -n 指定行数）；与之相反的是 head（显示开头几行）。tac 是从最后一行倒序打印整个文件。",
      tags: ["文件查看"]
    },
    {
      id: "c16", num: 16,
      question: "在 ps 命令什么参数是用来显示所有用户的进程的（ ）。",
      options: {
        A: "x",
        B: "b",
        C: "u",
        D: "a"
      },
      answer: "D",
      explanation: "在 BSD 风格参数 ps aux 中：a 表示显示所有用户的终端进程，u 表示以用户为主的详细格式显示，x 表示包括无控制终端的进程。",
      tags: ["进程管理"]
    },
    {
      id: "c17", num: 17,
      question: "如何显示 Linux 系统中注册的用户数（包含系统用户）（ ）。",
      options: {
        A: "wc --lines /etc/passwd",
        B: "nl /etc/passwd | head",
        C: "account -l",
        D: "wc --users /etc/passwd"
      },
      answer: "A",
      errata: "原卷括号中误印为 (D)。Linux 的 wc 命令根本没有 --users 选项！/etc/passwd 中每行对应一个用户，统计行数应使用 wc --lines /etc/passwd（等同于 wc -l /etc/passwd），正确答案为 A。",
      explanation: "/etc/passwd 存储了系统全部注册用户（含系统伪用户），一行即一个用户，因此用 wc -l 或 wc --lines 统计行数即可得到用户总数。",
      tags: ["用户管理", "原卷勘误"]
    },
    {
      id: "c18", num: 18,
      question: "在一行结束位置加上什么符号，表示未结束，下一行继续（ ）。",
      options: {
        A: "/",
        B: ";",
        C: "\\",
        D: "|"
      },
      answer: "C",
      explanation: "反斜杠 \\ 在 Shell 中作为转义符，置于行尾紧接回车时可转义换行符，实现命令跨行续写。; 用于分隔多条命令，| 是管道符。",
      tags: ["Shell基础"]
    },
    {
      id: "c19", num: 19,
      question: "如何删除一个非空子目录 /tmp（ ）。",
      options: {
        A: "del /tmp/*",
        B: "rm -rf /tmp",
        C: "rm -Ra /tmp/*",
        D: "rm -rf /tmp/*"
      },
      answer: "B",
      explanation: "rm -rf /tmp 中 -r 递归删除目录及内容，-f 强制删除不提示。注意 D（rm -rf /tmp/*）只会清空 /tmp 内部文件，不会删除 /tmp 目录本身。",
      tags: ["文件操作"]
    },
    {
      id: "c20", num: 20,
      question: "下面哪条命令可以把 f1.txt 复制为 f2.txt（ ）。",
      options: {
        A: "cat f1.txt > f2.txt",
        B: "cp f1.txt | f2.txt",
        C: "cat f1.txt | f2.txt",
        D: "copy f1.txt | f2.txt"
      },
      answer: "A",
      explanation: "通过 cat 读取 f1.txt 并用 > 输出重定向写入 f2.txt 可实现文本复制。常规复制命令是 cp f1.txt f2.txt（不能加管道符 |）。",
      tags: ["重定向", "文件操作"]
    },
    {
      id: "c21", num: 21,
      question: "以下哪条命令在创建一个 std 用户的时候将用户加入到 root 组中（ ）。",
      options: {
        A: "useradd -g std root",
        B: "useradd -g root std",
        C: "useradd root std",
        D: "useradd -r root std"
      },
      answer: "B",
      explanation: "语法为 useradd -g <初始用户组> <用户名>，因此应写为 useradd -g root std。",
      tags: ["用户管理"]
    },
    {
      id: "c22", num: 22,
      question: "在 Linux 下从后台启动进程，应在命令的结尾加上符号（ ）。",
      options: {
        A: "$",
        B: "@",
        C: "#",
        D: "&"
      },
      answer: "D",
      explanation: "在命令行末尾加 & 可使程序在后台运行，不阻塞当前终端交互。",
      tags: ["进程管理"]
    },
    {
      id: "c23", num: 23,
      question: "top 命令的作用是（ ）。",
      options: {
        A: "返回至顶层目录",
        B: "关机",
        C: "显示系统运行时间",
        D: "显示系统当前运行状况"
      },
      answer: "D",
      explanation: "top 类似于 Windows 任务管理器，动态实时显示系统负载、CPU、内存占用及各个进程的运行状况。",
      tags: ["进程管理"]
    },
    {
      id: "c24", num: 24,
      question: "用命令 ls -al 显示出文件 aa 的描述：\n-rwxr-xr-- 1 root root 599 cec 10 17:12 aa\n由此可知文件 aa 的类型为（ ）。",
      options: {
        A: "符号连接",
        B: "硬连接",
        C: "普通文件",
        D: "目录"
      },
      answer: "C",
      explanation: "权限串共 10 位，第 1 位表示文件类型：'-' 表示普通文件，'d' 表示目录，'l' 表示符号链接，'c' 字符设备，'b' 块设备。",
      tags: ["文件权限"]
    },
    {
      id: "c25", num: 25,
      question: "改变文件所有者的命令为（ ）。",
      options: {
        A: "touch",
        B: "chown",
        C: "chmod",
        D: "cat"
      },
      answer: "B",
      explanation: "chown（change owner）修改文件所有者（也可同时修改属组 chown user:group file）；chmod 修改权限，chgrp 修改属组。",
      tags: ["文件权限"]
    },
    {
      id: "c26", num: 26,
      question: "在给定文件中查找与设定条件相符字符串的命令为（ ）。",
      options: {
        A: "sort",
        B: "grep",
        C: "find",
        D: "gzip"
      },
      answer: "B",
      explanation: "grep 用于在文本内容中按字符串或正则表达式查找匹配行；find 用于按文件名/属性在目录树中查找文件。",
      tags: ["文本处理"]
    },
    {
      id: "c27", num: 27,
      question: "哪个命令可以将普通用户转换成超级用户（ ）。",
      options: {
        A: "su",
        B: "passwd",
        C: "tar",
        D: "super"
      },
      answer: "A",
      explanation: "su（switch user）不带用户名参数时默认切换到 root（推荐 su - 同时切换环境变量）。",
      tags: ["用户管理"]
    },
    {
      id: "c28", num: 28,
      question: "建立一个新文件可以使用的命令为（ ）。",
      options: {
        A: "chmod",
        B: "more",
        C: "cp",
        D: "touch"
      },
      answer: "D",
      explanation: "当文件不存在时，touch <文件名> 会创建一个新的空文件；若文件已存在则更新其访问和修改时间戳。",
      tags: ["文件操作"]
    },
    {
      id: "c29", num: 29,
      question: "在下列命令中，不能显示文本文件内容的命令是（ ）。",
      options: {
        A: "more",
        B: "join",
        C: "tail",
        D: "less"
      },
      answer: "B",
      explanation: "more、less 可分页浏览文本，tail 查看文件末尾；join 是用于将两个已排序文件按公共字段进行连接合并的工具，不是文本查看命令。",
      tags: ["文件查看"]
    },
    {
      id: "c30", num: 30,
      question: "在 Linux 中命令的格式通常为：\ncommand [option] [arguments]\n关于以上的命令格式说法错误的是（ ）。",
      options: {
        A: "command 代表命令名称",
        B: "option 是命令的选项，说明对命令的要求",
        C: "arguments 是命令的参数，描述命令作用的对象",
        D: "“[]”之中的内容在命令格式中必须具备"
      },
      answer: "D",
      explanation: "在命令行语法说明中，方括号 [] 表示可选内容（可以省略），并非必须具备。例如直接运行 ls 或 pwd 均不需选项和参数。",
      tags: ["Shell基础"]
    },
    {
      id: "c31", num: 31,
      question: "如果要列出一个目录下的所有文件需要使用命令行（ ）。",
      options: {
        A: "ls -a",
        B: "ls",
        C: "ls -l",
        D: "ls -d"
      },
      answer: "A",
      explanation: "ls -a（all）显示目录下所有文件，包括以点 '.' 开头的隐藏文件。",
      tags: ["文件操作"]
    },
    {
      id: "c32", num: 32,
      question: "以下（ ）命令可正确显示 shell 环境变量 PATH 的值。",
      options: {
        A: "echo PATH",
        B: "cat $path",
        C: "cat PATH",
        D: "echo $PATH"
      },
      answer: "D",
      explanation: "读取环境变量需在变量名前加 $，且 Linux 区分大小写（PATH 全大写），并用 echo 打印字符串，故为 echo $PATH。",
      tags: ["Shell基础"]
    },
    {
      id: "c33", num: 33,
      question: "在 vi 编辑器里从编辑模式切换到命令模式需要按（ ）。",
      options: {
        A: "F2 键",
        B: "Shift 键",
        C: "Tab 键",
        D: "Esc 键"
      },
      answer: "D",
      explanation: "在 vi/vim 中，无论在插入（编辑）模式还是末行模式，按 Esc 键都可退回命令模式。",
      tags: ["vi编辑器"]
    },
    {
      id: "c34", num: 34,
      question: "在 vi 编辑器中末行模式下保存修改的命令是（ ）。",
      options: {
        A: "q!",
        B: "w",
        C: "q",
        D: "wq"
      },
      answer: "B",
      explanation: ":w 表示保存（write）当前修改但不退出；:wq 表示保存并退出；:q 退出；:q! 强制不保存退出。本题只问“保存修改”，选 B。",
      tags: ["vi编辑器"]
    },
    {
      id: "c35", num: 35,
      question: "在 vi 编辑器里从命令模式切换到末行模式需要按（ ）。",
      options: {
        A: "Tab 键",
        B: ": 键",
        C: "Esc 键",
        D: "F2 键"
      },
      answer: "B",
      explanation: "在命令模式下按冒号键 ':'（英文半角）进入末行（底行）模式，可输入 :w、:q、:wq、:set nu 等命令。",
      tags: ["vi编辑器"]
    },
    // 注：原卷第 36 题为空白缺失
    {
      id: "c37", num: 37,
      question: "系统管理常用的二进制文件，一般放置在（ ）目录下。",
      options: {
        A: "/usr/sbin",
        B: "/root",
        C: "/usr/bin",
        D: "boot"
      },
      answer: "A",
      explanation: "sbin 即 superuser/system binaries，/sbin 和 /usr/sbin 专门存放超级用户使用的系统管理二进制程序；/usr/bin 存放普通用户应用程序。",
      tags: ["目录结构"]
    },
    {
      id: "c38", num: 38,
      question: "为了保证系统的安全，现在的 LINUX 系统一般将 /etc/passwd 密码文件加密后，保存在（ ）文件。",
      options: {
        A: "/etc/group",
        B: "/etc/netgroup",
        C: "/etc/libasafe.notify",
        D: "/etc/shadow"
      },
      answer: "D",
      explanation: "/etc/passwd 对所有用户可读，因此现代 Linux 将加密口令移至仅 root 可读的影子文件 /etc/shadow 中，原密码位用 x 占位。",
      tags: ["用户管理"]
    },
    {
      id: "c39", num: 39,
      question: "Linux 系统中，程序运行有若干优先级，默认的优先级是（ ）。",
      options: {
        A: "0",
        B: "-5",
        C: "10",
        D: "19"
      },
      answer: "A",
      explanation: "Linux 进程的谦让度（nice 值）范围是 -20（最高优先级）到 +19（最低优先级），新启动进程的默认 nice 值为 0。",
      tags: ["进程管理"]
    },
    {
      id: "c40", num: 40,
      question: "如果需要新建一个用户 green，其所属用户组的 gid 为 505，可使用（ ）命令。",
      options: {
        A: "# useradd green -p 505",
        B: "# useradd -R 505",
        C: "# adduser green -d 505",
        D: "# adduser green -g 505"
      },
      answer: "D",
      explanation: "-g 选项用于指定用户所属的初始用户组（可用组名或 GID），Red Hat 系列中 adduser 是 useradd 的符号链接。",
      tags: ["用户管理"]
    },
    {
      id: "c41", num: 41,
      question: "DNS 的功能为（ ）。",
      options: {
        A: "将 MAC 地址映射为 IP 地址",
        B: "将主机名映射为 IP 地址",
        C: "将物理地址映射为网络地址",
        D: "将 IP 地址映射为 MAC 地址"
      },
      answer: "B",
      explanation: "DNS（域名系统）负责把人类易记的域名/主机名解析为 IP 地址。将 IP 映射为 MAC 是 ARP，反之为 RARP。",
      tags: ["网络服务"]
    },
    {
      id: "c42", num: 42,
      question: "下列变量名中有效的 shell 变量名是（ ）。",
      options: {
        A: "-2-time",
        B: "2$3",
        C: "trust_no_1（原卷印为 trust no 1）",
        D: "2004file"
      },
      answer: "C",
      errata: "原卷 C 选项把下划线漏印成了空格（trust no 1），标准原题选项为 trust_no_1。Shell 变量名不能包含空格，也不能以数字或连字符开头。",
      explanation: "Shell 变量名规则：必须以字母或下划线开头，只能包含字母、数字和下划线。A 以 '-' 开头，B、D 以数字开头，均非法。",
      tags: ["Shell基础", "原卷勘误"]
    },
    {
      id: "c43", num: 43,
      question: "Linux 下使用安全 shell 登录远程主机的命令是哪个（ ）。",
      options: {
        A: "ksh",
        B: "bash",
        C: "ssh",
        D: "telnet"
      },
      answer: "C",
      explanation: "ssh（Secure Shell）采用加密通道登录远程主机，默认端口 22；telnet 为明文传输，不安全。",
      tags: ["网络服务"]
    },
    {
      id: "c44", num: 44,
      question: "关于 Linux 硬件支持描述，不正确的是（ ）。",
      options: {
        A: "目前 Linux 还不能支持千 M 网卡",
        B: "Linux 下可以使用 nvidia 的显卡",
        C: "Linux 可以支持 Modem",
        D: "Linux 可以使用打印机"
      },
      answer: "A",
      explanation: "Linux 内核原生支持千兆（千M）甚至万兆以太网卡，A 说法明显错误。",
      tags: ["基础概念"]
    },
    {
      id: "c45", num: 45,
      question: "用命令 ls -al 显示出文件 ff 的描述如下所示：\n-rwxr-xr-- 1 root root 599 Cec 10 17:12 ff\n由此可知文件 ff 的类型为（ ）。",
      options: {
        A: "普通文件",
        B: "硬链接",
        C: "目录",
        D: "符号链接"
      },
      answer: "A",
      explanation: "与第 24 题考点一致：权限字符串首字符为 '-'，代表普通文件。",
      tags: ["文件权限"]
    },
    {
      id: "c46", num: 46,
      question: "从后台启动进程，应在命令的结尾加上符号（ ）。",
      options: {
        A: "&",
        B: "@",
        C: "#",
        D: "$"
      },
      answer: "A",
      explanation: "与第 22 题考点一致：命令末尾加 & 可将其置于后台执行。",
      tags: ["进程管理"]
    },
    {
      id: "c47", num: 47,
      question: "Web 服务器 Apache 默认的接听连接端口号是（ ）。",
      options: {
        A: "1024",
        B: "800",
        C: "80",
        D: "8"
      },
      answer: "C",
      explanation: "HTTP 服务（包括 Apache httpd）默认监听 TCP 80 端口（HTTPS 为 443）。",
      tags: ["网络服务"]
    },
    {
      id: "c48", num: 48,
      question: "Samba 服务器的配置文件是（ ）。",
      options: {
        A: "httpd.conf",
        B: "inetd.conf",
        C: "rc.d",
        D: "smb.conf"
      },
      answer: "D",
      explanation: "Samba 主配置文件为 /etc/samba/smb.conf；httpd.conf 是 Apache 配置文件。",
      tags: ["网络服务"]
    },
    {
      id: "c49", num: 49,
      question: "设超级用户 root 当前所在目录为：/usr/local，键入 cd 命令后，用户当前所在目录为（ ）。",
      options: {
        A: "/home",
        B: "/root",
        C: "/home/root",
        D: "/usr/local"
      },
      answer: "B",
      explanation: "单独输入 cd 不加参数会返回当前用户的主目录（~），超级用户 root 的主目录为 /root。",
      tags: ["目录结构"]
    },
    {
      id: "c50", num: 50,
      question: "与 head 命令相反的命令是（ ）。",
      options: {
        A: "cat",
        B: "tail",
        C: "locate",
        D: "cd"
      },
      answer: "B",
      explanation: "head 查看文件头部若干行，tail 查看文件尾部若干行。",
      tags: ["文件查看"]
    }
  ],

  // 二、填空题（40题）
  // template 中用 {{0}}, {{1}} 表示空位；blanks 数组每项包含 display（标准展示）和 accept（可接受的等价答案）
  fill: [
    {
      id: "f1", num: 1,
      template: "Linux 一般有 4 个主要部分：{{0}}、{{1}}、{{2}} 和 {{3}}。",
      blanks: [
        { display: "内核", accept: ["内核", "kernel"] },
        { display: "Shell", accept: ["shell"] },
        { display: "文件结构", accept: ["文件结构", "文件系统"] },
        { display: "实用工具", accept: ["实用工具", "应用程序"] }
      ],
      explanation: "Linux 系统经典四大组成：内核（Kernel）、Shell（命令解释器）、文件结构和实用工具。",
      tags: ["基础概念"]
    },
    {
      id: "f2", num: 2,
      template: "Linux 的版本号分为：内核版本号和 {{0}}，Red Hat Enterprise Linux 5 的内核版本是 {{1}}。",
      blanks: [
        { display: "发行版本号", accept: ["发行版本号", "发行版本"] },
        { display: "2.6.18", accept: ["2.6.18"] }
      ],
      explanation: "Linux 版本号分内核版本与发行版版本；RHEL 5 默认搭载 2.6.18 内核。",
      tags: ["基础概念"]
    },
    {
      id: "f3", num: 3,
      template: "Linux 超级用户登录后的提示符是 {{0}}，普通用户登录后的提示符是 {{1}}。",
      blanks: [
        { display: "#", accept: ["#"] },
        { display: "$", accept: ["$"] }
      ],
      explanation: "root 超级用户提示符为 #，普通用户提示符为 $。",
      tags: ["基础概念"]
    },
    {
      id: "f4", num: 4,
      template: "GNOME 桌面环境包括 {{0}}、{{1}} 和桌面。",
      blanks: [
        { display: "面板", accept: ["面板"] },
        { display: "程序菜单", accept: ["程序菜单", "菜单"] }
      ],
      explanation: "原卷已给出答案：GNOME 桌面环境由面板、程序菜单和桌面三部分组成。",
      tags: ["桌面环境"]
    },
    {
      id: "f5", num: 5,
      template: "图形用户界面（GUI）的主要构件是窗口、菜单和 {{0}}。",
      blanks: [
        { display: "图标", accept: ["图标", "对话框", "面板"] }
      ],
      explanation: "经典教材定义：GUI 的三大主要构件为窗口、菜单和图标。",
      tags: ["桌面环境"]
    },
    {
      id: "f6", num: 6,
      template: "Linux 下用户包括：{{0}}、{{1}} 和 {{2}} 几种。",
      blanks: [
        { display: "超级用户", accept: ["超级用户", "root", "root用户", "管理员用户"] },
        { display: "系统用户", accept: ["系统用户", "伪用户", "程序用户"] },
        { display: "普通用户", accept: ["普通用户", "一般用户"] }
      ],
      explanation: "Linux 用户分为三类：超级用户（UID=0）、系统/伪用户（如 bin/daemon/nobody，通常不能登录）、普通用户。",
      tags: ["用户管理"]
    },
    {
      id: "f7", num: 7,
      template: "在 Linux 系统中，以 {{0}} 方式访问设备。安装 Linux 系统对硬盘分区时，必须有两种分区，分别是：{{1}} 和 {{2}}。",
      blanks: [
        { display: "文件", accept: ["文件"] },
        { display: "根分区（/）", accept: ["/", "根分区", "根", "文件系统分区", "根文件系统"] },
        { display: "交换分区（swap）", accept: ["swap", "交换分区", "swap分区"] }
      ],
      explanation: "“一切皆文件”是 Linux 的核心思想；安装 Linux 最少需要根分区（/）和交换分区（swap）。",
      tags: ["文件系统"]
    },
    {
      id: "f8", num: 8,
      template: "某文件的权限为：drw-rw-r--，用数值形式表示该权限，则该八进制数为：{{0}}，该文件是 {{1}} 文件。",
      blanks: [
        { display: "664", accept: ["664", "0664"] },
        { display: "目录", accept: ["目录"] }
      ],
      explanation: "首字符 d 表示目录；rw-=4+2=6，rw-=6，r--=4，合起来是 664。",
      tags: ["文件权限"]
    },
    {
      id: "f9", num: 9,
      template: "可以用 ls -al 命令来观察文件的权限，每个文件的权限都用 10 位表示，并分为四段，其中第一段占 1 位，表示 {{0}}，第二段占 3 位，表示 {{1}} 对该文件的权限。",
      blanks: [
        { display: "文件类型", accept: ["文件类型"] },
        { display: "文件所有者", accept: ["文件所有者", "所有者", "属主", "文件主"] }
      ],
      explanation: "10 位结构：第1位文件类型 + 第2~4位所有者(u) + 第5~7位同组用户(g) + 第8~10位其他用户(o)。",
      tags: ["文件权限"]
    },
    {
      id: "f10", num: 10,
      template: "用 {{0}} 符号将输出重定向内容覆盖原文。",
      blanks: [
        { display: ">", accept: [">"] }
      ],
      explanation: "> 表示覆盖输出重定向；>> 表示追加输出重定向；< 表示输入重定向。",
      tags: ["重定向"]
    },
    {
      id: "f11", num: 11,
      template: "{{0}} 命令可复制文件或目录；{{1}} 命令可删除空目录。",
      blanks: [
        { display: "cp", accept: ["cp"] },
        { display: "rmdir", accept: ["rmdir"] }
      ],
      explanation: "cp 复制文件（复制目录加 -r）；rmdir 只能删除空目录，删除非空目录用 rm -rf。",
      tags: ["文件操作"]
    },
    {
      id: "f12", num: 12,
      template: "删除一个用户的命令是：{{0}}；添加一个用户的命令是：{{1}}。",
      blanks: [
        { display: "userdel", accept: ["userdel"] },
        { display: "useradd", accept: ["useradd", "adduser"] }
      ],
      explanation: "useradd 添加用户，userdel 删除用户（加 -r 可同时删除主目录），usermod 修改用户属性。",
      tags: ["用户管理"]
    },
    {
      id: "f13", num: 13,
      template: "{{0}} 命令可删除文件或目录，其主要差别就是是否使用递归开关 -r 或 -R。",
      blanks: [
        { display: "rm", accept: ["rm"] }
      ],
      explanation: "rm 删除文件，加上 -r/-R 开关即可递归删除目录。",
      tags: ["文件操作"]
    },
    {
      id: "f14", num: 14,
      template: "{{0}} 就是将前一个命令的标准输出作为后一个命令的标准输入。",
      blanks: [
        { display: "管道", accept: ["管道", "|", "管道符"] }
      ],
      explanation: "管道（符号 |）用于串联多个命令，如 cat /etc/passwd | grep root。",
      tags: ["重定向"]
    },
    {
      id: "f15", num: 15,
      template: "唯一标识每一个用户的是 用户名 和 {{0}}。",
      blanks: [
        { display: "UID（用户ID）", accept: ["uid", "用户id", "用户标识号", "用户编号"] }
      ],
      explanation: "系统内部通过 UID（User ID）和用户名来唯一区分每个用户账号。",
      tags: ["用户管理"]
    },
    {
      id: "f16", num: 16,
      template: "可以在标准输出上显示 2010 年日历的命令及参数是 {{0}}。",
      blanks: [
        { display: "cal 2010", accept: ["cal 2010", "cal -y 2010"] }
      ],
      explanation: "cal <年份> 显示整年日历，cal <月> <年> 显示指定月份日历。",
      tags: ["常用命令"]
    },
    {
      id: "f17", num: 17,
      template: "使用通配符 {{0}} 每次可以匹配一个字符。",
      blanks: [
        { display: "?", accept: ["?", "？"] }
      ],
      explanation: "Shell 通配符中：? 匹配任意单个字符，* 匹配任意长度（含0个）字符，[] 匹配括号内指定范围的单个字符。",
      tags: ["Shell基础"]
    },
    {
      id: "f18", num: 18,
      template: "可以用 ls -al 命令来观察文件的权限，每个文件的权限都用 10 位表示，并分为四段，其中第一段占 {{0}} 位，表示 {{1}}，第二段占 {{2}} 位，表示 {{3}} 对该文件的权限。",
      blanks: [
        { display: "1", accept: ["1", "一"] },
        { display: "文件类型", accept: ["文件类型"] },
        { display: "3", accept: ["3", "三"] },
        { display: "文件所有者", accept: ["文件所有者", "所有者", "属主", "文件主"] }
      ],
      explanation: "与第 9 题为同一高频考点，记住 1-3-3-3 分段结构。",
      tags: ["文件权限"]
    },
    {
      id: "f19", num: 19,
      template: "将 /home/stud1/wang 目录做归档压缩，压缩后生成 wang.tar.gz 文件，并将此文件保存到 /home 目录下，实现此任务的 tar 命令格式 {{0}}。",
      blanks: [
        { display: "tar -zcvf /home/wang.tar.gz /home/stud1/wang", accept: [
          "tar -zcvf /home/wang.tar.gz /home/stud1/wang",
          "tar zcvf /home/wang.tar.gz /home/stud1/wang",
          "tar -czvf /home/wang.tar.gz /home/stud1/wang",
          "tar czvf /home/wang.tar.gz /home/stud1/wang",
          "tar -zcf /home/wang.tar.gz /home/stud1/wang"
        ] }
      ],
      explanation: "-c 创建归档，-z 调用 gzip 压缩，-v 显示过程，-f 指定归档文件名（-f 必须紧跟目标文件名）。",
      tags: ["归档压缩"]
    },
    {
      id: "f20", num: 20,
      template: "编写的 Shell 程序运行前必须赋予 {{0}} 权限。",
      blanks: [
        { display: "可执行（x）", accept: ["可执行", "执行", "x", "+x"] }
      ],
      explanation: "直接运行 ./script.sh 前必须先 chmod +x script.sh 赋予执行权限。",
      tags: ["Shell基础"]
    },
    {
      id: "f21", num: 21,
      template: "在用 vim 编辑文件时，将文件内容存入 test.txt 文件中，应在命令模式下键入 {{0}}。",
      blanks: [
        { display: ":w test.txt", accept: [":w test.txt", "：w test.txt"] }
      ],
      explanation: "命令模式下输入 : 进入末行模式，再输入 w test.txt 即可另存为 test.txt。",
      tags: ["vi编辑器"]
    },
    {
      id: "f22", num: 22,
      template: "vim 编辑器具有三种工作模式：{{0}}、{{1}} 和 {{2}}。",
      blanks: [
        { display: "命令模式", accept: ["命令模式", "一般模式", "普通模式"] },
        { display: "插入模式（编辑模式）", accept: ["插入模式", "编辑模式", "输入模式"] },
        { display: "末行模式（底行模式）", accept: ["末行模式", "底行模式", "命令行模式", "ex模式"] }
      ],
      explanation: "vi/vim 三大模式：命令模式（默认进入）、插入/编辑模式（按 i/a/o 进入）、末行/底行模式（按 : 进入）。",
      tags: ["vi编辑器"]
    },
    {
      id: "f23", num: 23,
      template: "在 vi 编辑模式环境下，使用 {{0}} 转入命令模式。",
      blanks: [
        { display: "Esc", accept: ["esc", "esc键"] }
      ],
      explanation: "按 Esc 键退出编辑模式，回到命令模式。",
      tags: ["vi编辑器"]
    },
    {
      id: "f24", num: 24,
      template: "启动进程有 {{0}} 和调度启动两种方法，其中调度启动常用的命令为 {{1}}、{{2}} 和 {{3}}。",
      blanks: [
        { display: "手工启动", accept: ["手工启动", "手动启动"] },
        { display: "at", accept: ["at"] },
        { display: "batch", accept: ["batch"] },
        { display: "cron（crontab）", accept: ["cron", "crontab"] }
      ],
      explanation: "进程启动分手工启动（前台/后台）和调度启动；调度命令三大件：at（定时一次）、batch（空闲时执行）、cron/crontab（周期性执行）。",
      tags: ["进程管理"]
    },
    {
      id: "f25", num: 25,
      template: "在安装 Linux 系统中，需要对网络进行配置，包括主机名、域名服务器、IP 地址、{{0}} 和 {{1}} 等必要信息。",
      blanks: [
        { display: "子网掩码", accept: ["子网掩码", "掩码", "netmask"] },
        { display: "默认网关", accept: ["默认网关", "网关", "网关地址", "gateway"] }
      ],
      explanation: "静态网络配置核心参数：主机名、IP、子网掩码、默认网关、DNS（域名服务器）。",
      tags: ["网络配置"]
    },
    {
      id: "f26", num: 26,
      template: "在超级用户下显示 Linux 系统中正在运行的全部进程，应使用的命令及参数是 {{0}}。",
      blanks: [
        { display: "ps -aux", accept: ["ps -aux", "ps aux", "ps -ef", "ps ef", "ps -e"] }
      ],
      explanation: "ps aux（BSD 风格）或 ps -ef（System V 风格）均可显示系统所有正在运行的进程。",
      tags: ["进程管理"]
    },
    {
      id: "f27", num: 27,
      template: "后台启动的进程使用 {{0}} 终止。",
      blanks: [
        { display: "kill", accept: ["kill", "kill命令"] }
      ],
      explanation: "前台进程用 Ctrl+C 终止，后台进程通常通过 ps 查出 PID 后用 kill <PID>（或 kill -9 <PID>）终止。",
      tags: ["进程管理"]
    },
    {
      id: "f28", num: 28,
      template: "在 Linux 系统中，用来存放系统所需要的配置文件和子目录的目录是 {{0}}。",
      blanks: [
        { display: "/etc", accept: ["/etc", "etc"] }
      ],
      explanation: "/etc 存放绝大多数系统和服务配置文件（如 /etc/passwd、/etc/fstab、/etc/hosts 等）。",
      tags: ["目录结构"]
    },
    {
      id: "f29", num: 29,
      template: "Linux 内核引导时，从文件 {{0}} 中读取系统中的用户组信息。",
      blanks: [
        { display: "/etc/group", accept: ["/etc/group"] }
      ],
      explanation: "/etc/group 保存用户组信息；/etc/passwd 保存用户信息；/etc/fstab 保存开机自动挂载的文件系统信息。",
      tags: ["目录结构", "用户管理"]
    },
    {
      id: "f30", num: 30,
      template: "Shell 脚本程序运行前必须赋予该脚本文件 {{0}} 权限。",
      blanks: [
        { display: "可执行（x）", accept: ["可执行", "执行", "x", "+x"] }
      ],
      explanation: "与第 20 题重复的高频必考题。",
      tags: ["Shell基础"]
    },
    {
      id: "f31", num: 31,
      template: "将前一个命令的标准输出作为后一个命令的标准输入，称之为 {{0}}。",
      blanks: [
        { display: "管道", accept: ["管道", "|"] }
      ],
      explanation: "与第 14 题重复的高频必考题。",
      tags: ["重定向"]
    },
    {
      id: "f32", num: 32,
      template: "在 Linux 系统下，第二个 IDE 通道的硬盘被标识为 {{0}}。",
      blanks: [
        { display: "/dev/hdc（主）或 /dev/hdd（从）", accept: ["/dev/hdc", "hdc", "/dev/hdd", "hdd", "hdc和hdd", "/dev/hdc和/dev/hdd"] }
      ],
      explanation: "IDE 硬盘命名：第一通道主/从盘为 hda/hdb，第二通道主/从盘为 hdc/hdd（通常默认主盘填 /dev/hdc）。",
      tags: ["设备命名"]
    },
    {
      id: "f33", num: 33,
      template: "在 Linux 系统下，第一个 SCSI 通道的硬盘被标识为 {{0}}。",
      blanks: [
        { display: "/dev/sda", accept: ["/dev/sda", "sda"] }
      ],
      explanation: "SCSI/SATA/USB 磁盘以 sd 开头，按顺序命名为 sda、sdb、sdc……",
      tags: ["设备命名"]
    },
    {
      id: "f34", num: 34,
      template: "在 Linux 系统下，第二个 IDE 通道的硬盘（从盘）第一个主分区被标识为 {{0}}。",
      blanks: [
        { display: "/dev/hdd1", accept: ["/dev/hdd1", "hdd1"] }
      ],
      explanation: "第二 IDE 通道从盘是 hdd；主分区编号为 1~4，逻辑分区从 5 开始，故第一个主分区为 /dev/hdd1。",
      tags: ["设备命名"]
    },
    {
      id: "f35", num: 35,
      template: "在 Windows 环境下共享 Unix/Linux 中的用户目录的一个工具是 {{0}} 服务器。",
      blanks: [
        { display: "Samba", accept: ["samba"] }
      ],
      explanation: "Samba 实现了 SMB/CIFS 协议，专门用于 Linux/Unix 与 Windows 之间的文件和打印机共享。",
      tags: ["网络服务"]
    },
    {
      id: "f36", num: 36,
      template: "在 Linux 系统中，测试 DNS 服务器是否能够正确解析域名的客户端命令，使用命令 {{0}}。",
      blanks: [
        { display: "nslookup", accept: ["nslookup", "dig", "host"] }
      ],
      explanation: "传统教材标准答案为 nslookup（此外 dig 和 host 也可用于测试 DNS 解析）。",
      tags: ["网络服务"]
    },
    {
      id: "f37", num: 37,
      template: "Ping 命令可以测试网络中本机系统是否能到达一台远程主机，所以常常用于测试网络的 {{0}}。",
      blanks: [
        { display: "连通性", accept: ["连通性", "连接性", "通断"] }
      ],
      explanation: "ping 基于 ICMP 回显请求/应答报文，用来检测网络连通性与延迟。",
      tags: ["网络配置"]
    },
    {
      id: "f38", num: 38,
      template: "在子网掩码为 255.255.255.128 的网段能够容纳的主机的数量为 {{0}}。",
      blanks: [
        { display: "126", accept: ["126"] }
      ],
      explanation: "255.255.255.128 即 /25，剩余主机位 32 - 25 = 7 位。去掉全0网络地址和全1广播地址，可用主机数 = 2^7 - 2 = 126。",
      tags: ["网络配置"]
    },
    {
      id: "f39", num: 39,
      template: "当 umask=027 时，此时创建的目录文件的初始权限为 {{0}}。",
      blanks: [
        { display: "750（rwxr-x---）", accept: ["750", "0750", "rwxr-x---", "drwxr-x---"] }
      ],
      explanation: "目录默认基准权限为 777，减去 umask 027 得 750（rwxr-x---）。注：普通文件默认基准为 666，去掉执行位。",
      tags: ["文件权限"]
    },
    {
      id: "f40", num: 40,
      template: "当我们查看 /etc/passwd 文件的时候，发现所有用户信息中都包含一个 x，这里 x 代表 {{0}}。",
      blanks: [
        { display: "密码占位符（加密密码存放在 /etc/shadow 中）", accept: ["密码占位符", "密码", "口令占位符", "加密密码", "影子密码"] }
      ],
      explanation: "/etc/passwd 第 2 字段的 x 是密码占位符，表明真实加密口令已转移保存在更安全的 /etc/shadow 中。",
      tags: ["用户管理"]
    }
  ],

  // 三、命令题（20题）
  command: [
    {
      id: "m1", num: 1,
      question: "在 /root 目录下，创建一个以自己的姓的拼音命名的文件夹。",
      answer: "mkdir /root/zhang",
      altAnswers: ["mkdir /root/<姓氏拼音>"],
      explanation: "使用 mkdir 创建目录，将示例中的 zhang 替换为你自己姓氏的拼音（若需级联创建父目录可加 -p）。",
      keywords: ["mkdir", "/root/"],
      tags: ["目录操作"]
    },
    {
      id: "m2", num: 2,
      question: "复制文件 /etc/fstab 到该文件夹，文件名不变。",
      answer: "cp /etc/fstab /root/zhang/",
      altAnswers: ["cp /etc/fstab /root/<姓氏拼音>/"],
      explanation: "cp <源文件> <目标目录/> 可保持原文件名复制到目标目录。",
      keywords: ["cp", "/etc/fstab"],
      tags: ["文件操作"]
    },
    {
      id: "m3", num: 3,
      question: "进入 /root 文件夹，显示当前的路径。",
      answer: "cd /root\npwd",
      altAnswers: ["cd /root && pwd", "cd /root; pwd"],
      explanation: "cd 切换工作目录，pwd（print working directory）打印当前所在绝对路径。",
      keywords: ["cd", "/root", "pwd"],
      tags: ["目录操作"]
    },
    {
      id: "m4", num: 4,
      question: "统计 /root/fstab 的行数、单词数、字符数。",
      answer: "wc /root/fstab",
      altAnswers: ["wc -lwc /root/fstab", "wc -lwm /root/fstab"],
      explanation: "wc 默认依次输出：行数（-l）、单词数（-w）、字节/字符数（-c 字节 / -m 字符）。",
      keywords: ["wc", "/root/fstab"],
      tags: ["文本处理"]
    },
    {
      id: "m5", num: 5,
      question: "查看 /root/fstab 的前 4 行，查看该文件的内容。（用三种方法）",
      answer: "# 查看前 4 行：\nhead -n 4 /root/fstab\n\n# 查看文件内容的三种方法：\ncat /root/fstab\nmore /root/fstab\nless /root/fstab",
      altAnswers: ["head -4 /root/fstab", "nl /root/fstab", "tac /root/fstab"],
      explanation: "head -n 4（或 head -4）查看前 4 行；查看完整内容常用 cat（一次输出）、more（分页向下）、less（上下翻页）、nl（带行号输出）。",
      keywords: ["head", "4", "cat", "more", "less"],
      tags: ["文件查看"]
    },
    {
      id: "m6", num: 6,
      question: "修改 /root/fstab 的属性为：属主具有一切权限，同组用户具有可读可写的权限，其他用户具有可读权限。",
      answer: "chmod 764 /root/fstab",
      altAnswers: ["chmod u=rwx,g=rw,o=r /root/fstab"],
      explanation: "属主 rwx = 4+2+1 = 7，同组 rw- = 4+2 = 6，其他 r-- = 4，即 764。",
      keywords: ["chmod", "764"],
      tags: ["文件权限"]
    },
    {
      id: "m7", num: 7,
      question: "查看 /root/fstab 的属性，查看该文件的类型。",
      answer: "ls -l /root/fstab\nfile /root/fstab",
      altAnswers: ["stat /root/fstab"],
      explanation: "ls -l 查看详细属性（权限、链接数、属主、属组、大小、时间）；file 命令专门检测并输出文件类型。",
      keywords: ["ls -l", "file"],
      tags: ["文件权限"]
    },
    {
      id: "m8", num: 8,
      question: "复制 /root/fstab 文件至 /home 目录下。",
      answer: "cp /root/fstab /home/",
      altAnswers: ["cp /root/fstab /home"],
      explanation: "cp 源文件 目标目录。",
      keywords: ["cp", "/root/fstab", "/home"],
      tags: ["文件操作"]
    },
    {
      id: "m9", num: 9,
      question: "删除 /root/fstab 文件。",
      answer: "rm -f /root/fstab",
      altAnswers: ["rm /root/fstab"],
      explanation: "rm 删除文件，-f 强制删除且不询问确认。",
      keywords: ["rm", "/root/fstab"],
      tags: ["文件操作"]
    },
    {
      id: "m10", num: 10,
      question: "显示 2009 年 6 月的日历，显示当前系统日期，时间设为 6 月 28 日。",
      answer: "cal 6 2009\ndate\ndate -s 06/28",
      altAnswers: ["date -s \"2026-06-28\""],
      explanation: "cal <月> <年> 显示指定月历；date 显示当前日期时间；date -s 修改系统日期/时间。",
      keywords: ["cal 6 2009", "date"],
      tags: ["系统时间"]
    },
    {
      id: "m11", num: 11,
      question: "显示当前系统时间，时间设为 14:00。",
      answer: "date\ndate -s 14:00:00",
      altAnswers: ["date +%T", "date -s 14:00"],
      explanation: "date 显示当前时间，date -s 14:00:00 设置系统时间为 14 点整。",
      keywords: ["date", "14:00"],
      tags: ["系统时间"]
    },
    {
      id: "m12", num: 12,
      question: "后台启动程序 gedit。",
      answer: "gedit &",
      altAnswers: [],
      explanation: "在命令末尾加上 & 符号即表示放入后台运行。",
      keywords: ["gedit", "&"],
      tags: ["进程管理"]
    },
    {
      id: "m13", num: 13,
      question: "写出系统 1 分钟后关机的命令，写出系统 5 分钟后重启的命令。",
      answer: "shutdown -h +1\nshutdown -r +5",
      altAnswers: ["shutdown -h 1", "shutdown -r 5"],
      explanation: "shutdown -h（halt 关机）+分钟数；shutdown -r（reboot 重启）+分钟数。立刻关机为 shutdown -h now。",
      keywords: ["shutdown", "-h", "-r"],
      tags: ["系统管理"]
    },
    {
      id: "m14", num: 14,
      question: "用 top 命令观察 Linux 正在运行的进程。",
      answer: "top",
      altAnswers: [],
      explanation: "直接输入 top 即可实时监控系统运行进程，按 q 键退出。",
      keywords: ["top"],
      tags: ["进程管理"]
    },
    {
      id: "m15", num: 15,
      question: "显示历史命令表的所有内容。",
      answer: "history",
      altAnswers: [],
      explanation: "history 显示当前用户在 Shell 中执行过的历史命令记录。",
      keywords: ["history"],
      tags: ["Shell基础"]
    },
    {
      id: "m16", num: 16,
      question: "配置网卡 eth0 的 IP 地址为 192.168.0.1，子网掩码为 255.255.255.0。",
      answer: "ifconfig eth0 192.168.0.1 netmask 255.255.255.0",
      altAnswers: ["ip addr add 192.168.0.1/24 dev eth0"],
      explanation: "传统考试标准写法为 ifconfig eth0 <IP> netmask <子网掩码>（可追加 up 启用网卡）。",
      keywords: ["ifconfig", "eth0", "192.168.0.1", "255.255.255.0"],
      tags: ["网络配置"]
    },
    {
      id: "m17", num: 17,
      question: "添加一个用户，名称为 wx，并设置密码。",
      answer: "useradd wx\npasswd wx",
      altAnswers: ["adduser wx"],
      explanation: "先用 useradd 创建用户 wx，再用 passwd wx 为其设定登录密码。",
      keywords: ["useradd", "passwd", "wx"],
      tags: ["用户管理"]
    },
    {
      id: "m18", num: 18,
      question: "添加一个用户组，名称为 wuxi。",
      answer: "groupadd wuxi",
      altAnswers: [],
      explanation: "groupadd 用于创建新的用户组，groupdel 删除组。",
      keywords: ["groupadd", "wuxi"],
      tags: ["用户管理"]
    },
    {
      id: "m19", num: 19,
      question: "改变用户 wx 的信息，使用户属于 wuxi 组，附加组为 root。",
      answer: "usermod -g wuxi -G root wx",
      altAnswers: [],
      explanation: "usermod 修改现有用户属性：小写 -g 指定主组（初始组），大写 -G 指定附加组。",
      keywords: ["usermod", "-g", "-G", "wuxi", "root", "wx"],
      tags: ["用户管理"]
    },
    {
      id: "m20", num: 20,
      question: "建立文件 /root/group 的硬链接，路径为 /root/abc。",
      answer: "ln /root/group /root/abc",
      altAnswers: [],
      explanation: "ln <源文件> <目标链接> 创建硬链接；加 -s 才是软链接（符号链接），注意区分！",
      keywords: ["ln", "/root/group", "/root/abc"],
      tags: ["文件操作"]
    }
  ],

  // 四、SHELL 脚本编程题（6题）
  shell: [
    {
      id: "s1", num: 1,
      title: "批量建目录并剪切 .c 文件",
      question: "在根目录下有四个文件 m1.c，m2.c，m3.c，m4.c，用 Shell 编程，实现自动创建 m1,m2,m3,m4 四个目录，并将 m1.c,m2.c,m3.c,m4.c 四个文件分别剪切到各自相应的目录下。",
      keyPoints: [
        "脚本首行声明解释器 #!/bin/bash",
        "使用 for 循环遍历 1 2 3 4（或 {1..4}）",
        "mkdir -p /m${i} 创建目录",
        "mv /m${i}.c /m${i}/ 剪切（移动）文件到对应目录"
      ],
      code: `#!/bin/bash
for i in 1 2 3 4
do
    mkdir -p /m\${i}
    mv /m\${i}.c /m\${i}/
done`,
      explanation: "也可以先 cd / 再操作相对路径 m$i 与 m$i.c。使用 -p 参数可避免目录已存在时报错；mv 命令实现“剪切”效果。",
      tags: ["for循环", "目录操作"]
    },
    {
      id: "s2", num: 2,
      title: "判断字符设备文件并拷贝",
      question: "用 Shell 编程，判断一文件是不是字符设备文件，如果是将其拷贝到 /dev 目录下。",
      keyPoints: [
        "read 读取用户输入的文件名（或使用位置参数 $1）",
        "文件测试表达式 [ -c \"$filename\" ] 判断是否为字符设备文件",
        "条件成立时用 cp 拷贝到 /dev/ 目录"
      ],
      code: `#!/bin/bash
echo -n "请输入文件名: "
read filename

if [ -c "$filename" ]; then
    cp "$filename" /dev/
    echo "文件 $filename 是字符设备文件，已拷贝到 /dev 目录"
else
    echo "文件 $filename 不是字符设备文件"
fi`,
      explanation: "高频文件测试参数记忆：-e 存在，-f 普通文件，-d 目录，-c 字符设备，-b 块设备，-r/-w/-x 读/写/执行权限。方括号内部两侧必须保留空格！",
      tags: ["if判断", "文件测试"]
    },
    {
      id: "s3", num: 3,
      title: "编写 del 脚本检查并删除文件",
      question: "编写一个名为 del 的脚本程序，先检查所给文件是否存在。如果文件不存在，请给出提示；如果存在，完成对其的完全删除。",
      keyPoints: [
        "先判断参数个数 [ $# -lt 1 ] 防止未传参",
        "使用 [ -e \"$1\" ] 判断文件/目录是否存在",
        "存在则执行 rm -rf \"$1\" 完全删除，不存在则 echo 提示"
      ],
      code: `#!/bin/bash
# 文件名：del（运行前需 chmod +x del）
if [ $# -lt 1 ]; then
    echo "用法: $0 <文件名>"
    exit 1
fi

if [ -e "$1" ]; then
    rm -rf "$1"
    echo "已完全删除: $1"
else
    echo "提示: 文件 $1 不存在!"
fi`,
      explanation: "位置参数 $0 是脚本名，$1 是第 1 个参数，$# 是参数总数。使用 -e 可同时兼容普通文件和目录，rm -rf 实现完全删除。",
      tags: ["位置参数", "if判断"]
    },
    {
      id: "s4", num: 4,
      title: "编写 copy 脚本安全复制文件",
      question: "编写一个名为 copy 的脚本程序，格式 copy <file1> <file2>。如果 file1 不存在，请提示；如果 file2 不存在，创建它。",
      keyPoints: [
        "检查参数个数是否等于 2：[ $# -ne 2 ]",
        "判断源文件 $1 是否存在：[ ! -e \"$1\" ] 则提示并 exit 1",
        "判断目标文件 $2 是否存在：[ ! -e \"$2\" ] 则 touch \"$2\"",
        "执行 cp \"$1\" \"$2\" 完成复制"
      ],
      code: `#!/bin/bash
# 文件名：copy（运行前需 chmod +x copy）
if [ $# -ne 2 ]; then
    echo "用法: $0 <file1> <file2>"
    exit 1
fi

if [ ! -e "$1" ]; then
    echo "提示: 源文件 $1 不存在!"
    exit 1
fi

if [ ! -e "$2" ]; then
    touch "$2"
    echo "目标文件 $2 不存在，已自动创建"
fi

cp "$1" "$2"
echo "已成功将 $1 复制到 $2"`,
      explanation: "注意逻辑非符号 ! 两侧也要有空格：[ ! -e \"$1\" ]。按题意显式先 touch 创建不存在的 file2，再执行 cp。",
      tags: ["位置参数", "文件测试"]
    },
    {
      id: "s5", num: 5,
      title: "编写 cubic 脚本输出 1~n 的立方",
      question: "编写一个名为 cubic 的脚本程序，参数为一小于 20 的正整数。先检查参数是否符合要求。如果不符合要求，请给出提示；如果符合要求，输出从 1 到该正整数的立方值。",
      keyPoints: [
        "检查参数数量 [ $# -ne 1 ]",
        "检查参数为正整数且 1 <= n < 20（-le 0 或 -ge 20 报错）",
        "使用循环从 i=1 到 n，用 $((i * i * i)) 计算立方并输出"
      ],
      code: `#!/bin/bash
# 文件名：cubic（运行前需 chmod +x cubic）
if [ $# -ne 1 ]; then
    echo "用法: $0 <小于20的正整数>"
    exit 1
fi

n=$1
# 校验是否为纯数字且满足 0 < n < 20
if ! [[ "$n" =~ ^[0-9]+$ ]] || [ "$n" -le 0 ] || [ "$n" -ge 20 ]; then
    echo "参数不符合要求！请输入大于 0 且小于 20 的正整数。"
    exit 1
fi

for ((i=1; i<=n; i++))
do
    cube=$((i * i * i))
    echo "$i 的立方 = $cube"
done`,
      explanation: "整数比较运算符：-eq(等于)、-ne(不等)、-gt(大于)、-ge(大于等于)、-lt(小于)、-le(小于等于)。算术运算推荐使用 $((...)) 或 expr。",
      tags: ["算术运算", "for循环", "参数校验"]
    },
    {
      id: "s6", num: 6,
      title: "输出 Fibonacci 序列前 20 项",
      question: "编写一个 shell 脚本，它使得能够显示下面序列的前 20 个数字。0,1,1,2,3,5,8,13...，前二个数字之和为第三个数字，即著名的 Fibonacci 序列。",
      keyPoints: [
        "初始化前两项 a=0，b=1",
        "循环计算 20 次（或先输出前两项再循环 18 次）",
        "递推更新：c=$((a + b))；a=$b；b=$c"
      ],
      code: `#!/bin/bash
a=0
b=1

echo -n "$a, $b"
for ((i=3; i<=20; i++))
do
    c=$((a + b))
    echo -n ", $c"
    a=$b
    b=$c
done
echo ""`,
      explanation: "前 20 项结果为：0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1597, 2584, 4181。使用 echo -n 可不换行输出。",
      tags: ["算术运算", "for循环"]
    }
  ],

  // 五、Linux 下 C 编程题（1大题，3小问）
  cprog: [
    {
      id: "cp1",
      num: 1,
      stem: "有一个 C 程序源文件，程序中包括 hello2.c、print.h、print.c，并存放在当前目录下，完成如下问题：",
      subQuestions: [
        {
          subId: "cp1-1",
          label: "(1)",
          question: "写出编译 C 语言源程序的过程；",
          keyPoints: [
            "理论四阶段：预处理（.i）→ 编译（.s）→ 汇编（.o）→ 链接（可执行文件）",
            "实践编译：用 gcc -c 分别生成 hello2.o 和 print.o，再链接生成可执行文件（因第3问涉及多线程，需加 -lpthread）"
          ],
          answer: `【一、GCC 编译 C 程序的四个阶段】
1. 预处理（Preprocessing）：展开 #include 头文件、替换 #define 宏、删除注释
   gcc -E hello2.c -o hello2.i
2. 编译（Compilation）：语法/语义检查，将预处理后的代码翻译为汇编代码
   gcc -S hello2.i -o hello2.s
3. 汇编（Assembly）：将汇编代码翻译为机器指令目标文件（.o）
   gcc -c hello2.s -o hello2.o
4. 链接（Linking）：将各目标文件（hello2.o、print.o）与系统库链接生成最终可执行文件

【二、本题具体编译命令】
# 方法一：分步编译后链接
gcc -c hello2.c -o hello2.o
gcc -c print.c -o print.o
gcc hello2.o print.o -o hello2 -lpthread

# 方法二：一步直接编译
gcc hello2.c print.c -o hello2 -lpthread

# 运行程序
./hello2`,
          explanation: "考试作答时建议把“预处理→编译→汇编→链接”四个阶段和针对 hello2.c / print.c 的 gcc 命令都写上，确保踩中全部得分点。"
        },
        {
          subId: "cp1-2",
          label: "(2)",
          question: "写一个 makefile 文件，方便用 make 编译。",
          keyPoints: [
            "规则格式：目标: 依赖文件（换行后必须用 Tab 键缩进写命令！）",
            "hello2 依赖 hello2.o 和 print.o",
            "hello2.o 依赖 hello2.c 和 print.h；print.o 依赖 print.c 和 print.h",
            "链接时加入 -lpthread，并附带 clean 伪目标"
          ],
          answer: `hello2: hello2.o print.o
	gcc hello2.o print.o -o hello2 -lpthread

hello2.o: hello2.c print.h
	gcc -c hello2.c -o hello2.o

print.o: print.c print.h
	gcc -c print.c -o print.o

.PHONY: clean
clean:
	rm -f hello2 hello2.o print.o`,
          explanation: "⚠️ 易错扣分点：Makefile 中每一条编译命令行前面必须是 Tab 制表符，不能用空格代替！另外 print.h 同时被两个 .c 文件包含时，两个 .o 的依赖里都建议写上 print.h。"
        },
        {
          subId: "cp1-3",
          label: "(3)",
          question: "程序中使用了多线程，开一个线程使用了哪个函数，其声明所在的头文件是哪一个？",
          keyPoints: [
            "创建线程函数：pthread_create()",
            "头文件：<pthread.h>",
            "编译链接选项：-lpthread（POSIX 线程库不属于默认 C 标准库）"
          ],
          answer: `1. 创建（开启）线程的函数：pthread_create()
   函数原型：
   int pthread_create(pthread_t *thread,
                      const pthread_attr_t *attr,
                      void *(*start_routine)(void *),
                      void *arg);

2. 声明所在的头文件：
   #include <pthread.h>

3. 补充要点：
   使用 gcc 编译链接多线程程序时必须加上 -lpthread（或 -pthread）参数。`,
          explanation: "记住 POSIX 线程（pthread）三件套：头文件 <pthread.h>、创建函数 pthread_create()、等待结束 pthread_join()、链接参数 -lpthread。"
        }
      ]
    }
  ],

  // 考前高频速查小抄
  cheatsheet: [
    {
      title: "文件权限与 umask 速算",
      items: [
        "权限位值：r(读)=4，w(写)=2，x(执行)=1，-=0",
        "10位结构：[1位类型][3位属主u][3位属组g][3位其他o]",
        "文件类型：- 普通文件 | d 目录 | l 符号链接 | c 字符设备 | b 块设备",
        "目录初始权限 = 777 - umask（如 umask=027 → 750）",
        "普通文件初始权限 = 666 - umask（不含执行位）"
      ]
    },
    {
      title: "vi / vim 三模式切换",
      items: [
        "命令模式 → 插入模式：按 i / a / o",
        "插入模式 → 命令模式：按 Esc",
        "命令模式 → 末行模式：按 :",
        "常用末行命令：:w 保存 | :w file 另存 | :q 退出 | :wq 保存退出 | :q! 强退"
      ]
    },
    {
      title: "核心系统目录与文件",
      items: [
        "/dev：外部设备文件（IDE: hda~hdd，SCSI/SATA: sda~）",
        "/etc：系统配置文件（passwd/shadow/group/fstab/samba/smb.conf）",
        "/usr/sbin、/sbin：系统管理常用二进制命令",
        "/home/<user>：普通用户家目录 | /root：root 超级用户家目录"
      ]
    },
    {
      title: "高频命令与 Shell 测试符",
      items: [
        "进程：前台终止 Ctrl+C | 后台启动 & | 后台终止 kill | 全部进程 ps aux | 实时 top",
        "调度：at（定时一次）、batch（空闲执行）、cron/crontab（周期任务）",
        "归档压缩：tar -zcvf 包名.tar.gz 源文件 | 解压：tar -zxvf",
        "Shell 文件测试：-e 存在 | -f 普通文件 | -d 目录 | -c 字符设备 | -b 块设备",
        "Shell 整数比较：-eq(=) -ne(!=) -gt(>) -ge(>=) -lt(<) -le(<=)"
      ]
    }
  ]
};
