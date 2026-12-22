---
title: "Windows机场客户端完整教程：Clash Verge Rev、v2rayN与FlClash安装配置与TUN模式指南"
seoTitle: "Windows机场客户端推荐与教程｜Clash Verge Rev、v2rayN配置与TUN排错｜2027机场推荐"
description: "专为Windows 10/11用户整理的2027年机场客户端实战手册，深度对比Clash Verge Rev、v2rayN与FlClash，详解安全下载校验、订阅导入、geosite/geoip规则分流、系统代理与TUN模式、fake-ip与redir-host DNS配置、国内网银与游戏分流、内存优化及排错。"
category: "客户端教程"
cluster: "clients"
primaryKeyword: "Windows机场客户端"
secondaryKeywords:
  - "Clash Verge Rev教程"
  - "v2rayN教程"
  - "Windows科学上网客户端"
  - "Clash TUN模式设置"
  - "Mihomo覆写配置"
intent: "informational"
publishedAt: "2026-12-22"
updatedAt: "2026-12-22"
author: "2027机场推荐编辑部"
dataSource: "Clash Verge Rev、v2rayN、FlClash开源项目官方文档及编辑部实操整理"
answerFirst: "2027年Windows平台最稳妥的机场客户端组合是Clash Verge Rev（基于Mihomo内核，界面现代、服务模式完善、支持可视化覆写规则）与v2rayN（支持Xray-core与sing-box双内核，通吃单节点链接与订阅，轻量省内存）。日常网页浏览开启“规则模式＋系统代理”即可；一旦涉及PowerShell、Git、Docker、WSL2、游戏联机或UWP应用，则应安装Service Mode服务模式并启用TUN虚拟网卡接管全系统TCP/UDP流量。"
featured: true
faq:
  - question: "老版本的Clash for Windows（CFW）还能继续用吗？"
    answer: "不建议继续使用。Clash for Windows早已停止维护，其遗留内核不仅存在公开的历史安全风险，而且完全不支持Shadowsocks 2022、VLESS+Reality、Hysteria2和TUIC等现代协议。如果你订阅了光年梯、极连云或边缘节点等采用现代协议的机场，继续用CFW会出现节点直接消失或握手失败的问题，务必尽快迁移到开源活跃的Clash Verge Rev或FlClash。"
  - question: "Clash Verge Rev和v2rayN应该选哪一个？"
    answer: "如果你手头是标准Clash YAML订阅，看重把ChatGPT、Netflix、GitHub、国内网站分别指定给不同地区节点的精细分流，同时想要美观直观的界面和稳定的服务模式，直接选Clash Verge Rev；如果你平时经常导入单条VLESS/Hysteria2分享链接、需要频繁切换Xray-core与sing-box内核，或者电脑内存吃紧偏爱原生WinForm轻量工具，v2rayN会更顺手。"
  - question: "为什么开了系统代理后，浏览器能上网，但PowerShell、Git、Python或AI CLI依然连不上？"
    answer: "Windows的“系统代理”本质上是写入注册表的WinINet配置，主要对Chrome、Edge和少数调用系统网络栈的桌面软件生效。PowerShell里的curl、Git、npm、pip、Docker以及Claude Code/Codex CLI等命令行程序默认不会主动读取WinINet。解决方法有两种：一是给终端注入HTTP_PROXY/HTTPS_PROXY环境变量；二是在客户端里安装服务模式并开启TUN虚拟网卡，从底层网络栈统一接管。"
  - question: "开启TUN模式提示权限不足、无法创建虚拟网卡或蓝屏冲突怎么办？"
    answer: "Windows创建Wintun虚拟网卡必须具备管理员或系统服务权限。在Clash Verge Rev中，需先进入“设置 → 系统设置”安装并启用Service Mode（服务模式），再打开TUN开关；在v2rayN中，需右键以管理员身份运行软件后再勾选启用Tun。如果同时装有其他VPN客户端（如公司Cisco AnyConnect、WireGuard、各类游戏加速器），请先彻底退出它们，避免多重虚拟网卡路由表互相打架。"
relatedLinks:
  - label: "macOS机场客户端配置教程"
    href: "/clients/macos-clash-mihomo-singbox/"
  - label: "新一代协议：VLESS、Hysteria2与sing-box"
    href: "/protocols/vless-hysteria2-tuic-singbox/"
  - label: "ChatGPT与OpenAI终端代理配置"
    href: "/ai/chatgpt-openai-network-guide/"
  - label: "连接超时与订阅失效修复指南"
    href: "/faq/connection-timeout-and-subscription-fix/"
---

很多人在买好机场套餐、兴冲冲复制完订阅链接后，真正卡壳的地方往往不是“不会翻墙”，而是“Windows 上到底该装哪个软件”。打开搜索引擎随便一搜，排在前面的常常是早就删库停更的老版 Clash for Windows 搬运站，甚至混杂着被二次打包、暗藏剪贴板劫持木马的仿冒安装包。即便侥幸装对了软件，后面还等着一堆真实世界里的琐碎麻烦：为什么浏览器能开网页，VS Code 和 Git 却死活连不上？为什么一开代理，微信图片发不出去、网银 U 盾驱动报错、英雄联盟国服延迟飙红？为什么关掉软件后电脑直接彻底断网？

这篇手册不讲空泛概念，完全按照 2027 年 Windows 10 与 Windows 11 的真实使用环境来写。从客户端选型、官方安全校验下载、订阅导入，到 `geosite`/`geoip` 规则集分流、系统代理与 TUN 虚拟网卡的取舍、DNS 的 `fake-ip` 与 `redir-host` 实战差异、国内网银/游戏分流、内存与后台优化，再到终端与 WSL2 代理配置，每一步都给到可直接落地的操作与真实配置片段。

如果你还没选好套餐，建议先看看 [新手购买与挑选机场全流程指南](/guides/what-is-airport-and-buying-guide/) 或参考 [2027年度机场推荐总榜](/ranking/2027-airport-ranking/)；如果已经拿到了订阅链接（比如刚入手 [光年梯评测](/reviews/guangnianti-review/) 提到的基础月付或年付小包，或者 [极连云](/brands/jilianyun/)、[快狸](/brands/kuaili/) 的订阅），直接顺着本文往下配即可。

---

## 一、2027 年 Windows 主流客户端横向选型

Windows 平台的代理客户端经历过几轮大洗牌，早年的 SSR 客户端、V2RayW、原版 Clash for Windows 都已退出历史舞台。如今真正值得装在主力机上的，基本集中在围绕 **Mihomo（原 Clash.Meta）**、**Xray-core** 和 **sing-box** 三大现代内核构建的开源项目。

| 客户端名称 | 底层内核 | 订阅与协议支持 | 界面与规则管理 | TUN 模式体验 | 内存与资源占用 | 最适合哪类人 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Clash Verge Rev** | Mihomo（Clash.Meta） | 标准 Clash YAML 订阅；完整支持 SS/SS-2022、Trojan、VMess、VLESS Reality、Hysteria2、TUIC | 基于 Tauri 的现代界面，中文完善，内置可视化覆写（Merge / Script） | 内置 Service Mode 服务模式，安装一次后日常切换免弹 UAC | 中等偏低（WebView2 界面最小化到托盘后常驻内存很克制） | **绝大多数 Windows 用户的默认主力** |
| **v2rayN** | Xray-core / sing-box / Mihomo | 通吃 Base64 通用订阅、Clash 订阅及单条节点分享链接；新协议跟进最快 | 传统 Windows 工具列表风格，信息密度极高，路由规则偏手动 | 支持，但通常需以管理员身份启动软件或开启提权运行 | 极低（原生桌面框架，老电脑或低内存机器极友好） | 开发者、自建节点与机场混用玩家、极简轻量党 |
| **FlClash** | Mihomo（Clash.Meta） | 标准 Clash YAML 订阅，完整覆盖现代协议 | Flutter 跨平台统一 UI，动画顺滑，和安卓/macOS 体验几乎一致 | 支持虚拟网卡接管 | 中等 | 希望 Windows、macOS、Android 操作逻辑完全统一的用户 |
| **sing-box GUI / 命令行** | sing-box | 原生 JSON 配置与规则集（`.srs`） | 偏向配置文件驱动，图形前端生态不如 Mihomo 成熟 | 原生支持，性能与内存控制顶尖 | 极低 | 熟悉 JSON 与原生规则集的进阶技术用户 |
| **Clash for Windows（CFW）** | 旧版 Clash（已停更） | 缺失 VLESS Reality、Hysteria2、TUIC、SS-2022 等协议 | 已停止更新 | 不再维护 | — | **彻底淘汰，请立即卸载迁移** |

### 怎么在三分钟内做决定？
* **如果你只买商业机场（如光年梯、极连云、快狸、边缘节点、速界等）**：闭眼选 **Clash Verge Rev**。原因很简单，主流机场面板都会直接提供整理好策略组的 Clash YAML 订阅，导入就能自动按地区、AI、流媒体分流，而且 Clash Verge Rev 的“服务模式”在 Windows 上对 TUN 网卡的权限托管做得最省心。
* **如果你既买机场、又在 VPS 上自建了单条 VLESS Reality 或 Hysteria2 节点**：装 **v2rayN**（或者两者并存，不要同时开启代理即可）。v2rayN 直接 `Ctrl+V` 就能把剪贴板里的单条 `vless://`、`hysteria2://` 链接粘贴成节点，还能随时给不同节点指派 Xray-core 或 sing-box 内核。关于这些协议的具体差异，可以对照阅读 [VLESS、Hysteria2 与 sing-box 协议指南](/protocols/vless-hysteria2-tuic-singbox/)。

---

## 二、安全下载与安装前校验：别在第一步就中招

代理软件要接管你整台电脑的网络流量，甚至需要安装管理员级别的服务和虚拟网卡驱动。如果安装包来源不可靠，轻则订阅链接被偷、流量被陌生人刷光，重则浏览器 Cookie 和加密钱包被窃取。

### 1. 认准官方 GitHub Releases 渠道
不要在中文搜索引擎里点带“广告”字样的下载站，也不要轻信网盘群里陌生人转发的“绿色破解汉化版”——上述主力客户端全部是**免费开源**的，根本不存在所谓破解版。
* **Clash Verge Rev**：认准官方仓库 `clash-verge-rev/clash-verge-rev` 的 Releases 页面。普通 64 位 Windows 电脑选择 `Clash.Verge_x.x.x_x64-setup.exe`（安装包）或 `x64_portable.zip`（便携免安装版）；如果是高通骁龙 ARM 架构的 Windows 笔记本（如 Surface Pro ARM），则选择 `arm64-setup.exe`。
* **v2rayN**：认准官方仓库 `2dust/v2rayN` 的 Releases 页面。新手强烈建议直接下载文件名带有 **`v2rayN-windows-64-desktop.zip`**（或包含内核的完整归档包，以当期 Release 说明为准），避免下载纯外壳后还要自己手动补齐 `xray.exe` 与 `sing-box.exe`。

### 2. 用 PowerShell 校验安装包 SHA256 哈希
从 GitHub Releases 下载安装包后，很多版本发布页会同时提供 `checksums` 或 SHA256 校验值。养成花 5 秒钟核对一次的习惯，尤其在你是通过镜像站或朋友代下时：

```powershell
# 在 PowerShell 中计算下载文件的 SHA256 值，与官方 Release 页面逐字比对
Get-FileHash -Path "$env:USERPROFILE\Downloads\Clash.Verge_x64-setup.exe" -Algorithm SHA256
```

### 3. 安装路径与安全软件白名单的现实问题
* **安装路径不要带中文和空格**：尤其是使用 v2rayN 便携解压版时，推荐直接解压到 `D:\Tools\v2rayN\` 这类纯英文短路径。某些旧脚本或内核调用带中文/空格路径时偶发找不到 `geoip.dat` 或权限异常。
* **应对 Windows Defender / 火绒 / 360 误报**：因为代理内核（`mihomo.exe`、`xray.exe`）包含端口监听与流量转发行为，杀毒软件偶尔会直接把内核文件隔离删掉，导致客户端界面打得开、却死活连不上网。确认文件来自官方 Releases 且哈希无误后，提前在 Windows 安全中心的“病毒和威胁防护 → 管理设置 → 排除项”里，把客户端安装目录和配置目录加入白名单，能省去后期莫名其妙内核消失的麻烦。

---

## 三、主力实战：Clash Verge Rev 从零配置到深度调优

下面以 **Clash Verge Rev** 为例，带你走完从首次打开到完全可用的全流程。

### 步骤 1：初始化语言、内核与端口
1. 安装完成后打开 Clash Verge Rev，在左侧菜单点 **设置（Settings）**：
   * **界面语言**：切换为简体中文；
   * **Clash 内核**：核对当前激活的是最新版 **Mihomo（Clash.Meta）**（注意不要选错成老旧兼容核）；
   * **混合端口（Mixed Port）**：默认通常为 `7897`（早期版本或部分习惯为 `7890`）。这个端口同时支持 HTTP 和 SOCKS5 两种代理协议，记下这个数字，后面配终端、Git、Python 都会用到；
   * **开机自启**：如果你每天开机都要查资料或用 AI，可以打开；但更推荐先调通稳定后再开，避免配置有误时一开机就断网。

### 步骤 2：导入机场订阅（带真实案例演示）
1. 登录你的机场用户中心。以编辑部核实过标准订阅流程的品牌为例：
   * 比如你刚买了 **光年梯** 的基础月付（原价 ¥18/120G，用码 `GNT80` 折后 ¥14.4）或者 ¥89/200G 不限时流量包，进入仪表盘点击“一键订阅 → 复制 Clash 订阅地址”；
   * 或者你使用的是 **极连云**（如 ¥96/年每月 60G 年付限时套餐，或普通月付用码 `JLY888` 享 8 折）、**快狸**（如基础 ¥15/50G 用码 `kl888` 折后 ¥12，或灵狸 ¥35/250G 折后 ¥28），操作完全一致——在后台找到“复制 Clash 订阅链接”。
2. 回到 Clash Verge Rev，点左侧 **订阅（Profiles）**，把链接粘贴到顶部的 URL 输入框，点右侧 **导入（Import）**。
3. **关键动作**：导入完成后，界面会出现一张新的订阅卡片（通常显示机场名称、已用/总流量和到期时间）。务必**单击这张卡片让它高亮选中**，否则内核运行的依然是空白默认配置！
4. 右键点击该订阅卡片 → **设置（Settings）**，把 **自动更新间隔（Update Interval）** 设为 `1440`（即每 24 小时自动同步一次，单位为分钟）。这样机场后台更换入口 IP 或新增节点时，客户端会自动跟进，无需手动重导。

> **小提示**：如果首次导入时提示 `Timeout` 或 `TLS handshake error`，说明你的本地宽带直连机场主订阅域名受阻。不要急着重装软件，先去机场面板复制**备用订阅域名**，或者用手机开 5G 热点连上电脑完成首次拉取，拉取成功连上节点后，以后就能通过代理更新订阅了。完整排查思路见 [连接超时与订阅失效修复指南](/faq/connection-timeout-and-subscription-fix/)。

### 步骤 3：分流模式与策略组怎么选
点左侧 **代理（Proxies）**，顶部有三个模式按钮：
* **规则（Rule）**：**日常 99% 场景必须选它**。它会严格按照配置文件里的 `rules` 和 `rule-providers` 逐条匹配——国内银行、微信、淘宝、B站、公司内网走 `DIRECT`（直连），Google、GitHub、YouTube、ChatGPT 走对应的海外节点。
* **全局（Global）**：所有流量不分青红皂白全塞进 `GLOBAL` 策略组选定的那个节点。不仅会让国内网页绕地球一圈变慢、疯狂消耗付费流量，还容易触发支付宝/网银异地风控。**仅在排查某个冷门网站是否漏在规则外时临时切换**。
* **直连（Direct）**：全部走本地网络，相当于暂时旁路代理，适合排查“到底是宽带断了还是节点挂了”。

进入策略组后，点击右上角的闪电图标（延迟测试）。注意理解两个实操细节：
1. **不要迷信自动选择（Auto / URL-Test）跑去用 AI**：自动测速组会每隔几分钟按延迟自动跳节点，你可能这分钟在香港、下分钟跳新加坡、再下分钟跳台湾。像 ChatGPT、Claude、Gemini 这类对 IP 地区和风控极敏感的服务，频繁跨区切 IP 非常容易弹验证甚至封号。正确做法是在 **OpenAI / AI 专属策略组** 里**手动固定**一个支持地区（美国、日本或新加坡）的纯净稳定节点。详细配置可看 [ChatGPT 与 OpenAI 网络指南](/ai/chatgpt-openai-network-guide/) 与 [Claude 与 Codex 开发终端代理配置](/ai/claude-codex-network-guide/)。
2. **留意节点名称里的倍率标识**：如果在节点名里看到 `2x`、`3x` 或 `0.5x`，代表走这个节点消耗 1GB 实际流量会按对应倍数扣费。日常看高清视频或下载大文件，优先选 `1x` 基础倍率节点，原理详见 [机场订阅、节点与倍率全解析](/guides/subscription-nodes-and-multiplier/)。

---

## 四、系统代理 vs TUN 模式：彻底搞懂底层差异与切换姿势

Windows 上最容易让新手迷糊的就是“系统代理”和“TUN 模式”两个开关。很多人同时打开它们，或者干脆不知道什么时候该用哪一个。

### 1. 两者到底差在哪？
* **系统代理（System Proxy）**：
  * **工作原理**：客户端把 `127.0.0.1:7897` 写入 Windows 注册表（即你在 `Windows 设置 → 网络和 Internet → 代理` 里看到的那一项）。
  * **优点**：不需要管理员权限、不修改系统路由表、不建虚拟网卡，几乎零兼容性冲突，非常适合日常浏览器冲浪。
  * **缺点**：它只是“君子协定”——只有主动去读 Windows 注册表代理设置的程序（Chrome、Edge、Firefox、Telegram 等）才会走它。**大多数终端命令行工具（PowerShell、Git、npm、pip、Cargo）、游戏客户端、UWP 应用、Docker、部分 Electron 桌面软件默认无视系统代理**，所以你会遇到“网页打得开，终端连不上”的割裂现象。
* **TUN 模式（虚拟网卡模式）**：
  * **工作原理**：客户端通过 **Wintun** 驱动在 Windows 里创建一张真正的虚拟网卡，把系统默认路由接管过来。所有发往公网的 TCP 和 UDP 数据包，不管应用程序本身支不支持代理设置，都会被底层网络栈直接送进 Mihomo / sing-box 内核做规则分流。
  * **优点**：真正全系统无死角接管！终端、`git clone`、`pip install`、Cursor/VS Code 插件、Steam/Discord 语音、游戏更新全部一键走规则分流，无需逐个软件折腾代理端口。
  * **缺点**：需要系统管理员权限（服务模式）；配置不当容易和公司 VPN、游戏加速器、局域网打印/NAS 冲突；并且对 DNS 配置（尤其是 `fake-ip`）有明确依赖。

### 2. Clash Verge Rev 开启 TUN 模式的标准流程
1. 进入左侧 **设置（Settings） → 系统设置**。
2. 找到 **服务模式（Service Mode）**，点击右侧的盾牌/安装图标。此时 Windows 会弹出一次 UAC 用户账户控制窗口，点击“是”授权安装 `Clash Verge Service`。
3. 等待右侧状态变成绿色“已安装/运行中”。装好服务模式后，以后你每次开关 TUN 都不再需要右键以管理员身份启动客户端。
4. 打开 **虚拟网卡模式（TUN Mode）** 开关。
5. **重要建议**：开启 TUN 模式后，建议把上方的 **系统代理（System Proxy）** 关掉（或者只留一个）。两者同时开启虽然多数时候能跑，但在某些软件里会造成回环或额外一层代理封装，排查问题时会非常干扰判断。

---

## 五、进阶核心：规则集分流（geosite/geoip）、DNS fake-ip 与国内网银/游戏防踩坑

很多机场自带的订阅配置已经够用，但随着使用深入，你一定会遇到这三类需求：
1. 某个小众海外学术站或 AI 域名没在机场默认规则里，被误判直连打不开；
2. 某个国内网银客户端、公司 OA、国服网游（如 LOL、原神、无畏契约）在开着 TUN 模式时被误伤，出现登录风控或延迟暴涨；
3. 浏览器和系统 DNS 解析变慢，甚至出现海外域名解析出国内污染 IP（DNS 泄露）。

在 Clash Verge Rev 里，**千万不要直接去改机场订阅的源文件**（因为下次更新订阅就会被全部覆盖冲掉），正确做法是使用 **全局扩展覆写配置（Global Extend Config，YAML Merge）** 或针对单订阅的 **覆写（Override）**。

### 1. DNS 模式深度拆解：`fake-ip` 还是 `redir-host`？
在 Mihomo 内核中，开启 TUN 模式离不开 DNS 模块，两种模式的核心区别必须心里有数：

* **`fake-ip` 模式（TUN 模式强烈推荐）**：
  * 当程序查询 `www.google.com` 时，内核不等上游 DNS 慢慢返回真实 IP，而是立刻秒回一个保留网段的虚拟 IP（如 `198.18.0.12`），同时在内存里记下这个映射关系。等程序拿着这个虚拟 IP 发包进入 TUN 网卡时，内核瞬间还原出真实域名，直接交给远端海外节点去解析并连接。
  * **核心优势**：网页首字节响应极快、**从根本上杜绝本地 DNS 污染和 DNS 泄露**、域名分流命中率最高。
  * **常见副作用**：少数依赖真实 IP 校验的软件（如某些局域网设备发现、公司内网 VPN、STUN/P2P 联机、Windows 网络连通性检测 `msftconnecttest`）拿到 `198.18.x.x` 会犯迷糊，所以必须配好 `fake-ip-filter` 放行名单。
* **`redir-host` 模式**：
  * 内核会先老老实实向 DNS 服务器查询真实 IP 返回给应用程序，再把真实 IP 反查域名进行分流。
  * **核心优势**：和传统网络工具兼容性更好，程序看到的都是真实 IP，方便 `ping` 或抓包分析。
  * **常见副作用**：国内查询海外域名时容易受本地 DNS 污染干扰，而且必须维护非常严谨的 `fallback` 和 `nameserver-policy`，否则容易出现海外网站绕路或 DNS 泄露。

### 2. 一份可直接套用的 Mihomo 生产级覆写 YAML（含 Rule-Set、DNS、网银与游戏直连）
在 Clash Verge Rev 左侧 **订阅（Profiles）** → 右键你的订阅（或点顶部的 **全局扩展配置**）→ 编辑覆写配置，参考下面的实用片段按需精简组合：

```yaml
# Mihomo (Clash.Meta) Windows 生产级覆写片段
# 适用：Clash Verge Rev / FlClash（注意与原订阅字段合并时避免重复键）

dns:
  enable: true
  listen: 0.0.0.0:1053
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  # 关键：放行系统连通性检测、NTP时间同步、局域网、国内游戏与网银相关域名，避免拿到虚拟IP异常
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "localhost.ptlogin2.qq.com"
    - "+.srv.nintendo.net"
    - "+.stun.playstation.net"
    - "xbox.*.microsoft.com"
    - "+.xboxlive.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "time.*.com"
    - "ntp.*.com"
    - "+.battle.net"
    - "+.qq.com"
    - "+.tencent.com"
    - "+.icbc.com.cn"
    - "+.cmbchina.com"
    - "+.alipay.com"
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  proxy-server-nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query

tun:
  enable: true
  stack: mixed          # Windows 下 mixed 兼顾性能与兼容性，如遇高负载可试 system
  auto-route: true
  auto-detect-interface: true
  dns-hijack:
    - any:53
    - tcp://any:53
  strict-route: true
  # 排除局域网与保留网段，防止连不上 NAS、路由器后台和局域网打印机
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
    - 169.254.0.0/16

# 现代二进制规则集（MRS 格式，加载极快且内存占用远低于传统文本 list）
rule-providers:
  private_domain:
    type: http
    behavior: domain
    format: mrs
    url: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/private.mrs"
    path: ./ruleset/private_domain.mrs
    interval: 86400
  cn_domain:
    type: http
    behavior: domain
    format: mrs
    url: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/cn.mrs"
    path: ./ruleset/cn_domain.mrs
    interval: 86400
  cn_ip:
    type: http
    behavior: ipcidr
    format: mrs
    url: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/cn.mrs"
    path: ./ruleset/cn_ip.mrs
    interval: 86400

# 自定义前置规则（在覆写脚本中 prepend 插入到原规则最顶部）
prepend-rules:
  # 1. 局域网与私有地址绝对直连
  - RULE-SET,private_domain,DIRECT
  - GEOIP,PRIVATE,DIRECT,no-resolve
  # 2. 国内高频软件与游戏按进程名强制直连（Windows 独有的超好用特性）
  - PROCESS-NAME,WeChat.exe,DIRECT
  - PROCESS-NAME,Weixin.exe,DIRECT
  - PROCESS-NAME,QQ.exe,DIRECT
  - PROCESS-NAME,LeagueClient.exe,DIRECT
  - PROCESS-NAME,League of Legends.exe,DIRECT
  - PROCESS-NAME,VALORANT-Win64-Shipping.exe,DIRECT
  - PROCESS-NAME,GenshinImpact.exe,DIRECT
  - PROCESS-NAME,NetEaseCloudMusic.exe,DIRECT
  # 3. 国内网银与支付域名强制直连
  - DOMAIN-SUFFIX,icbc.com.cn,DIRECT
  - DOMAIN-SUFFIX,ccb.com,DIRECT
  - DOMAIN-SUFFIX,abchina.com,DIRECT
  - DOMAIN-SUFFIX,boc.cn,DIRECT
  - DOMAIN-SUFFIX,cmbchina.com,DIRECT
  - DOMAIN-SUFFIX,alipay.com,DIRECT
  # 4. 屏蔽 QUIC (UDP 443) 可选：仅当部分浏览器走代理卡顿或分流异常时放开
  # - AND,((NETWORK,UDP),(DST-PORT,443)),REJECT
```

**为什么这段配置在 Windows 上特别顺手？**
第一，它用了 `PROCESS-NAME`（进程名分流）。这是 Windows 桌面端极其好用的能力：不管微信、国服游戏客户端后台连了多少个奇奇怪怪的 IP，只要进程名命中，直接 `DIRECT` 放行，既不走代理也不吃机场流量，完全不会导致游戏跳 ping 或网银风控。
第二，它用了 Mihomo 推荐的 `.mrs` 二进制 `rule-providers`，比传统几万行的纯文本 YAML 规则加载快得多，内存占用能降一大截。

---

## 六、备选主力实战：v2rayN（Xray-core + sing-box）配置与路由技巧

如果你偏爱传统 Windows 工具的干脆利落，或者平时不仅用机场订阅，还要频繁测试单条 VLESS Reality / Hysteria2 节点，**v2rayN** 几乎没有对手。

### 步骤 1：解压、核对内核与订阅导入
1. 将官方完整包解压到 `D:\Tools\v2rayN\`，双击 `v2rayN.exe`。
2. 点击顶部 **订阅分组 → 订阅分组设置 → 添加**：
   * **别名**：填机场名（如 `光年梯-主力` 或 `极连云-备用`）；
   * **地址（Url）**：粘贴机场的通用订阅（V2Ray / Base64）链接；
   * 点击确定保存。
3. 回到主界面，点击 **订阅分组 → 更新当前订阅（不通过代理）**，几秒后主列表就会刷出所有节点。

### 步骤 2：选对底层核心与路由规则
1. 选中目标节点按 `Enter` 设为活动节点，右键点击 **测试服务器真连接延迟**（不要只看 TCPing，真连接延迟能真正验证节点握手和出口是否通畅）。
2. 查看主界面最底部的状态栏：
   * **系统代理**：日常选 **自动配置系统代理**；
   * **路由**：选 **绕过大陆（V4 / 绕过局域网和大陆）**；如需自定义把国内银行、游戏域名加入直连，可在顶部 **设置 → 路由设置** 中，编辑对应规则集的 `direct` 列表，把 `geosite:cn`、`geoip:cn`、`geoip:private` 以及你的自定义域名放进去。
   * **内核自动分配**：v2rayN 会自动用 Xray-core 处理常规 VLESS/VMess/Trojan，用 sing-box 处理 Hysteria2/TUIC 等协议，也可以在 **设置 → 参数设置 → Core 类型设置** 中手动指定。
3. **开启 TUN 模式**：如果需要在 v2rayN 里开 TUN，最稳妥的做法是先彻底退出 v2rayN，右键 `v2rayN.exe` → **以管理员身份运行**，然后在底部勾选 **启用 Tun**。v2rayN 底层会调用 sing-box 接管虚拟网卡。

---

## 七、开发者刚需：PowerShell、Git、npm、pip 与 WSL2 代理实战

不少 Windows 开发者平时习惯开“系统代理”而不想常驻 TUN（比如需要同时连公司内网 VPN），这时给开发工具精准配置代理是最干净的方案。以下假设你的客户端混合端口为 `7897`（v2rayN 默认一般为 `10808`，请以你软件状态栏实际显示的端口为准）。

### 1. PowerShell 快捷开关函数（写入 `$PROFILE`）
与其每次手动敲环境变量，不如把它写进 PowerShell 配置文件，随时一键开关：

```powershell
# 如果还没有配置文件，先创建它
if (!(Test-Path -Path $PROFILE)) { New-Item -ItemType File -Path $PROFILE -Force }
notepad $PROFILE
```

把下面两段函数粘进去保存，重开 PowerShell 即可生效：

```powershell
function proxy_on {
    $env:HTTP_PROXY  = "http://127.0.0.1:7897"
    $env:HTTPS_PROXY = "http://127.0.0.1:7897"
    $env:ALL_PROXY   = "socks5://127.0.0.1:7897"
    $env:NO_PROXY    = "localhost,127.0.0.1,::1,192.168.0.0/16,10.0.0.0/8"
    Write-Host "已开启当前终端代理 -> 127.0.0.1:7897" -ForegroundColor Green
}

function proxy_off {
    Remove-Item Env:HTTP_PROXY, Env:HTTPS_PROXY, Env:ALL_PROXY, Env:NO_PROXY -ErrorAction SilentlyContinue
    Write-Host "已关闭当前终端代理" -ForegroundColor Yellow
}

function proxy_check {
    curl.exe -s https://ipinfo.io/json
}
```

以后在终端里输入 `proxy_on`，当前窗口的 `git`、`pip`、`npm`、`uv`、`curl.exe` 以及 Claude Code / Codex CLI 立刻走代理；输 `proxy_check` 验证出口 IP；用完输 `proxy_off` 瞬间恢复直连，完全不污染系统环境。

### 2. Git 单独走代理（只代理 GitHub，不影响公司内网 GitLab）
如果你经常既推公司内网仓库又拉 GitHub，千万别给 Git 配全局代理，而是按域名精准绑定：

```powershell
# 仅对 github.com 走本地 7897 代理，内网仓库保持直连
git config --global http.https://github.com.proxy http://127.0.0.1:7897
git config --global https.https://github.com.proxy http://127.0.0.1:7897

# 如需撤销
# git config --global --unset http.https://github.com.proxy
# git config --global --unset https.https://github.com.proxy
```

### 3. Windows 11 WSL2 优雅复用宿主机代理
在老版本 WSL2 里，Linux 子系统拿不到宿主机的 `127.0.0.1`，还要写脚本去抓 `/etc/resolv.conf` 的宿主机 IP 并打开客户端的“允许局域网连接（Allow LAN）”，既麻烦又容易被 Windows 防火墙拦住。

在 Windows 11 22H2 及更新版本中，直接启用 **Mirrored（镜像）网络模式** 是最省心的解法：
1. 在 Windows 用户目录 `C:\Users\你的用户名\.wslconfig` 中写入（没有就新建）：

```ini
[wsl2]
networkingMode=mirrored
dnsTunneling=true
autoProxy=true
```

2. 在 PowerShell 中执行 `wsl --shutdown` 重启 WSL2。
3. 重启后，WSL2 会直接共享 Windows 宿主机的网络接口与 `autoProxy` 代理设置，宿主机开着 Clash Verge Rev 的系统代理或 TUN，WSL2 里的 Ubuntu 终端就能直接无缝联网，无需再维护第二套 Linux 客户端。如果你需要在独立 Linux 服务器上部署，则可移步 [Linux 机场客户端与服务器配置指南](/clients/linux-mihomo-singbox/)。

---

## 八、Windows 性能、内存优化与安全卫生习惯

代理客户端是开机即运行、全天挂在托盘里的后台常驻程序，下面几个细节能让它既省资源又安全：

### 1. 内存与 CPU 占用优化
* **关闭无意义的窗口常驻**：Clash Verge Rev 界面基于 WebView2 渲染，点击右上角 `X` 时让它**静默最小化到系统托盘**（不要让主界面一直开在后台），闲置时内存占用会明显下降。
* **慎用高频自动测速**：把机场订阅里自动测速组（`url-test` / `fallback`）的 `interval` 设在 `300` 秒以上，甚至改成手动选择（`select`）。每隔几十秒并发测几十个节点不仅白白耗电、吃 CPU，还会产生大量无意义探测请求。
* **关闭过度详细的调试日志**：日常使用把 `log-level` 保持在 `info` 或 `warning`，排查故障时再临时切到 `debug`，避免硬盘日志无限膨胀。
* **优先选择二进制规则集（`.mrs`）**：如前文所示，相比上万行纯文本规则，`.mrs` 格式在 Mihomo 里的加载速度和常驻内存优势非常明显。

### 2. 必须守住的四条安全底线
1. **严禁把 `external-controller` 暴露到公网**：确保客户端控制接口仅监听 `127.0.0.1:9097`（或默认本地回环地址），并且开启密钥校验（`secret`），防止同局域网其他设备或恶意网页通过本地接口窃取你的节点配置甚至篡改代理规则。
2. **平时关闭“允许局域网连接（Allow LAN）”**：除非你明确要让同一 Wi-Fi 下的手机、Switch、电视盒借用这台电脑的代理，否则不要打开 `Allow LAN`；就算临时打开，也不要在咖啡馆、酒店、机场等公共 Wi-Fi 下开启，避免同网段陌生人白嫖你的付费流量。
3. **保护订阅链接如同保护密码**：机场的订阅 URL 本身包含认证 Token。切勿在截图求助、发群聊或上传 GitHub 仓库时把订阅链接原封不动贴上去。如果怀疑泄露，立刻登录机场后台点击“重置订阅链接”，旧链接会立即失效。
4. **不要在代理客户端里安装来路不明的覆写脚本**：Mihomo 支持 JavaScript 覆写脚本（Script），虽然灵活，但绝对不要直接复制运行陌生人发来的混淆 JS 代码，只使用自己看得懂的纯 YAML Merge 或开源透明的社区规则。

---

## 九、Windows 高频故障排查速查手册

遇到连不上网不要慌，更不要第一时间把软件卸载重装，按下面 6 个典型症状对号入座，90% 的问题两分钟内能定位：

1. **退出客户端后，电脑彻底断网（国内网页也打不开）**
   * **根因**：非正常关机、蓝屏或用任务管理器强行杀死了客户端进程，导致软件没来得及清理 Windows 注册表里的 `127.0.0.1:7897` 代理残留。
   * **解决**：按 `Win + I` 打开 `Windows 设置 → 网络和 Internet → 代理`，点开“手动设置代理”右侧的编辑按钮，把“使用代理服务器”关掉并保存；或者重新启动一次客户端再从托盘右键正常退出。
2. **开了规则模式，但访问海外网站极慢、或者流媒体/AI 依然提示地区不支持**
   * **根因**：大概率是浏览器自带的 **安全 DNS（DoH）** 绕过了客户端的 Fake-IP 分流，或者节点本身不解锁目标服务。
   * **解决**：进入 Chrome / Edge 的 `设置 → 隐私和安全 → 安全 → 使用安全 DNS`，暂时关闭它或改为“使用当前服务提供商”，让 DNS 解析统一交由代理客户端处理；如果依然提示地区限制，确认你没有用香港节点去连 ChatGPT / Gemini / TikTok，换用美国、日本或新加坡节点后清理浏览器 Cookie 重试。更多流媒体与晚高峰排错可参考 [Netflix、Disney+ 与 TikTok 流媒体指南](/streaming/netflix-disney-youtube-tiktok-guide/) 及 [晚高峰卡顿与 DNS 排查手册](/faq/peak-hour-lag-and-dns-troubleshooting/)。
3. **开启 TUN 模式后，局域网打印机、SMB 共享文件夹、群晖 NAS 或路由器后台打不开**
   * **根因**：私有网段流量被吸进了虚拟网卡，或者 `fake-ip` 把 `.local` / 内网域名解析成了虚拟地址。
   * **解决**：对照本文第五节的 YAML 片段，在 `tun` 中加上 `route-exclude-address` 排除 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12`，并在规则最顶部加上 `GEOIP,PRIVATE,DIRECT,no-resolve`。
4. **所有节点测速全是 `Timeout`（超时），但宽带本身能打开国内网页**
   * **根因**：常见有三种——① 系统时间不准（误差超过 90 秒会导致 VMess/TLS 握手直接拒绝）；② 机场套餐已到期或流量耗尽；③ 机场更换了入口 IP，本地订阅太久没更新。
   * **解决**：右键任务栏右下角时间 → `调整日期和时间` → 点击“立即同步”；登录机场后台确认剩余流量与套餐状态，并手动更新一次订阅。
5. **同时安装了游戏加速器或公司 VPN，导致一开代理就断流**
   * **根因**：多张虚拟网卡抢夺 Windows 路由表默认出口。
   * **解决**：玩需要加速器的外服游戏或连公司 VPN 时，关闭机场客户端的 TUN 模式（可仅保留系统代理给浏览器用，或彻底关闭代理客户端），不要让两个 TUN/TAP 驱动同时接管默认路由。
6. **导入订阅时提示“配置文件格式错误”或节点列表为空**
   * **根因**：把纯 Base64 通用订阅贴进了只认 Clash YAML 的 Clash Verge Rev，或者把 Clash YAML 贴进了只认通用订阅的旧配置项；也可能是订阅链接里包含了未支持的旧版字段。
   * **解决**：核对机场面板复制的是对应客户端专属链接；确认客户端与内核已更新至最新版本。

把 Windows 端的客户端、分流规则、TUN 与终端环境一次性调顺之后，日常几乎可以做到“开机无感、国内飞快、海外秒开”。如果你手里还有苹果电脑、安卓手机或 iPhone，推荐接着阅读 [macOS 客户端教程](/clients/macos-clash-mihomo-singbox/)、[安卓客户端教程](/clients/android-v2rayng-flclash/) 与 [iOS 客户端教程](/clients/ios-shadowrocket-quantumultx-stash/)，把全设备体验统一起来。
