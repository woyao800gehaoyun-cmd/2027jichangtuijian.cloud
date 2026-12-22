---
title: "iOS机场客户端完全指南：Shadowrocket（小火箭）、Quantumult X与Stash选型与配置"
seoTitle: "Shadowrocket机场教程｜iOS小火箭、Quantumult X、Stash下载配置与分流｜2027机场推荐"
description: "2027年iPhone与iPad机场客户端深度实用手册，全面对比Shadowrocket（小火箭）、Stash、Quantumult X与sing-box（SFI），详解外区Apple ID安全隔离原则、订阅导入、规则分流配置、DNS fake-ip、按需连接防断流、国内网银直连、续航优化与常见故障排查。"
category: "客户端教程"
cluster: "clients"
primaryKeyword: "Shadowrocket机场"
secondaryKeywords:
  - "小火箭配置教程"
  - "iOS机场客户端"
  - "Quantumult X教程"
  - "Stash客户端"
  - "iPhone科学上网"
intent: "informational"
publishedAt: "2026-12-22"
updatedAt: "2026-12-22"
author: "2027机场推荐编辑部"
dataSource: "Shadowrocket、Quantumult X、Stash、sing-box官方App Store说明与公开文档及编辑部整理"
answerFirst: "在iPhone和iPad上，Shadowrocket（小火箭）凭借亲民的一次性买断价格、极简的订阅导入流程以及对VLESS Reality、Hysteria2、TUIC、SS-2022等现代协议的全面支持，是绝大多数用户的首选；如果桌面端深度使用Clash YAML规则并想iCloud跨端同步，优先选Stash；喜欢折腾重写脚本、策略组与高度自定义分流的进阶玩家可选Quantumult X；预算零元且有sing-box订阅的用户则可用免费开源的sing-box（SFI）。"
featured: true
faq:
  - question: "为什么在中国大陆区App Store搜不到Shadowrocket（小火箭）？"
    answer: "受地区上架合规政策限制，主流代理客户端均未在中国大陆区App Store上架，必须使用非大陆地区（如美区、港区、日区或台区）的Apple ID登录App Store购买下载。务必牢记一条安全铁律：只允许在App Store应用内部切换账号下载，绝对禁止在iPhone的“设置 → Apple账户（iCloud）”中登录任何共享ID，否则极易遭遇远程锁机或隐私同步泄露。"
  - question: "Shadowrocket、Quantumult X和Stash三个软件需要全买吗？"
    answer: "完全不需要，按自己的使用习惯买一款当主力就够了。90%以上的普通用户和新手买Shadowrocket就能轻松覆盖全部日常、AI与流媒体需求；如果你在Windows/macOS用Clash Verge Rev且希望手机直接沿用同一套Clash YAML策略组，买Stash最省心；只有确实想玩MITM抓包、去广告重写脚本或复杂分流策略的进阶用户，才值得额外入手Quantumult X。"
  - question: "小火箭（Shadowrocket）里的全局路由应该选“配置”还是“代理”？"
    answer: "日常使用必须选择“配置”（即规则分流模式）。在该模式下，国内常用域名与大陆IP会自动直连本地网络，海外网站才走代理节点，既省机场流量又不影响微信、支付宝和国内网银速度；“代理”相当于强制全局，所有流量都会绕海外节点一圈，仅适合临时排查冷门网站是否漏在规则外。"
  - question: "iPhone锁屏后小火箭老是自动断开，或者从Wi-Fi走到5G时卡住怎么办？"
    answer: "进入Shadowrocket的“设置 → 按需连接”打开“按需连接（On Demand）”，iOS系统会在锁屏唤醒、Wi-Fi与5G蜂窝切换时自动拉起VPN隧道；同时建议在“设置 → 订阅”里开启“打开时更新”，并在“系统设置 → Apple账户 → iCloud”中关闭“专用代理（Private Relay）”，避免系统自带代理与小火箭路由冲突。"
relatedLinks:
  - label: "macOS客户端：Clash Verge Rev与sing-box教程"
    href: "/clients/macos-clash-mihomo-singbox/"
  - label: "安卓客户端：v2rayNG与FlClash教程"
    href: "/clients/android-v2rayng-flclash/"
  - label: "Netflix、Disney+与TikTok流媒体解锁指南"
    href: "/streaming/netflix-disney-youtube-tiktok-guide/"
  - label: "连接超时与订阅失效修复指南"
    href: "/faq/connection-timeout-and-subscription-fix/"
---

用 iPhone 和 iPad 挂机场，体验和安卓完全是两个世界。一方面，你根本不用像折腾国产安卓机那样天天和后台杀进程斗智斗勇——苹果原生的 **Network Extension（NEPacketTunnelProvider）** 框架把代理隧道托管在系统底层，只要规则干净、节点稳定，锁屏待机一整晚几乎感觉不到额外掉电；但另一方面，iOS 也有它自己独有的“三道坎”：第一道坎是**外区 App Store 账号安全**，每年都有新手不小心在系统 iCloud 里登了来路不明的共享 ID 导致手机被锁；第二道坎是**选软件容易花冤枉钱**，小火箭、圈 X、Stash、Loon、Surge 名字一大堆，到底该买哪一个；第三道坎是**路由与系统功能冲突**，比如开了小火箭却忘了把全局路由改成“配置”，或者没关 iCloud 专用代理导致 Safari 死活打不开网页。

这篇手册面向 2027 年的 iOS / iPadOS 用户，把主流客户端对比、外区账号安全红线、Shadowrocket（小火箭）从零到精细分流的完整实操、Stash / Quantumult X / sing-box（SFI）核心配置要点、DNS `fake-ip` 与国内网银直连防风控、按需连接防断流、续航优化以及排错清单一次性讲透。

如果你还没选好搭配手机使用的机场套餐，可以先看看 [2027年度机场推荐总榜](/ranking/2027-airport-ranking/) 或 [新手购买与挑选机场全流程指南](/guides/what-is-airport-and-buying-guide/)。像编辑部核实过的 [光年梯](/reviews/guangnianti-review/)（基础月付 ¥18/120G 用码 `GNT80` 折后 ¥14.4，或 ¥89 限时年付小包每月 50G / ¥89 不限时 200G）、[极连云](/reviews/jilianyun-review/)（¥96 年付限时套餐每月 60G，或普通月付用码 `JLY888` 享 8 折）、[快狸](/reviews/kuaili-review/)（基础 ¥15/50G 用码 `kl888` 折后 ¥12）以及 [速界](/reviews/sujie-review/)（用码 `sujie888` 折后 ¥12 起），在面板后台都原生提供小火箭一键导入或 Clash 订阅链接。

---

## 一、2027 年 iOS 主流机场客户端横向对比

iOS 端由于 App Store 审核与开发维护成本，最成熟的主力客户端大多采用外区一次性买断制（外加一款免费开源的 sing-box）。买之前先看清定位，切忌盲目跟风全买：

| 客户端名称 | 获取与收费模式（外区商店） | 现代协议覆盖度 | 订阅与规则分流体验 | 跨端同步与进阶能力 | 最适合哪类人 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Shadowrocket（小火箭）** | 一次性买断（低价亲民档） | **极全**（SS/2022、Trojan、VMess、VLESS Reality、Hysteria2、TUIC、WireGuard） | 通吃通用订阅、Clash 订阅与扫码导入；自带开箱即用的基础分流配置 | 更新极勤快、支持模块与规则集、上手几乎零门槛 | **绝大多数 iPhone / iPad 用户的默认首选** |
| **Stash** | 一次性买断（中价档） | **极全**（紧跟 Mihomo / Clash 协议演进） | 原生完整解析标准 Clash YAML 订阅、策略组与 `.mrs`/rule-providers | 支持 iCloud 自动同步 iPhone / iPad / Mac 配置，与桌面 Clash 生态无缝衔接 | **桌面端用 Clash Verge Rev、希望手机直接沿用全套策略组的用户** |
| **Quantumult X（圈 X）** | 一次性买断（中高价档） | 丰富（主流核心协议齐全，部分前沿新协议跟进节奏需看版本） | 需配合分流规则与策略组模板，机场通常提供专属配置 | 界面精致、MITM 重写脚本与插件玩法丰富 | **热衷精细分流、去广告脚本与高度自定义玩法的进阶玩家** |
| **sing-box（SFI）** | **免费开源**（外区 App Store） | **极全**（原生 sing-box 引擎，新协议性能第一梯队） | 需机场提供 sing-box JSON 订阅或自行转换配置 | 零费用、极轻量、原生 `.srs` 规则集内存控制顶尖 | **预算零元、熟悉 sing-box 或自建节点的极客用户** |
| **Loon / Surge iOS** | 中高价买断 / 高阶订阅 | 极全 | 高度可定制的专业网络工具 | 插件生态完善或具备顶级抓包调试、网络网关能力 | 开发者与重度网络工程师 |

### 给纠结党的一句大实话
* **第一次买 iOS 代理软件**：闭眼买 **Shadowrocket（小火箭）**。价格最亲民、几乎所有机场面板的“一键导入”按钮第一个就是它、新协议（VLESS Reality / Hysteria2 / TUIC）跟进速度在 iOS 上常年名列前茅。
* **电脑端重度使用 Clash Verge Rev 且讨厌在手机上重新折腾分流**：直接选 **Stash**，复制机场的 Clash 订阅链接贴进去，AI 组、流媒体组、直连组全部原封不动同步过来。

---

## 二、铁律必读：外区 Apple ID 获取与账号安全隔离

在下载软件前，请花 30 秒把这条安全红线刻在脑子里——每年都有人因为贪图省事登错位置，导致整台 iPhone 被陌生人通过“查找我的 iPhone”远程抹除勒索。

### 必须严格遵守的“只登商店，不登设置”原则
1. **绝对禁止在手机 `设置` 最顶部的 Apple 账户（iCloud）处登录任何非本人注册的共享账号**。一旦在系统设置里登录，你的照片、通讯录、备忘录不仅可能被同步泄露，对方还能直接开启丢失模式锁死你的手机。
2. **正确切换位置**：打开蓝色图标的 **App Store** 应用 → 点击右上角个人头像 → 一直滑到页面最底部点击 **退出登录** → 再滑回顶部输入外区 Apple ID 登录购买/下载 → 下载完成后立即退出，切回自己的国区 Apple ID。
3. **长期最稳妥的做法**：自己用常用邮箱注册一个**完全属于自己、绑定自己手机号二次验证**的美区（或港区/日区）Apple ID，需要买付费软件时通过正规官方渠道（如苹果美国官网或亚马逊官方电子礼品卡）充值对应面额，彻底远离黑卡和来路不明的共享号。
4. **认准正版图标与开发者**：外区商店里也有不少名字叫 `Shadowrocket Pro`、`小火箭加速器` 的高仿山寨软件。正版 Shadowrocket 图标是蓝白背景的简约白色火箭，开发者为 **Shadow Launch Technology Limited**，下载前务必核对开发者名称。

---

## 三、主力实战：Shadowrocket（小火箭）从零到精细分流全流程

装好正版 Shadowrocket 后，按下面五个步骤走完，你就能得到一套既稳又省电、国内零干扰的 iOS 网络环境。

### 步骤 1：导入机场订阅（两种最稳的方式）
* **方式 A：机场面板一键导入（最省事）**
  * 用 Safari 打开机场用户面板（如光年梯、极连云、快狸、边缘节点或速界后台），找到“一键订阅 → 导入到 Shadowrocket”，点击后系统弹窗提示“在 Shadowrocket 中打开”，点允许即可自动完成订阅拉取。
* **方式 B：手动粘贴订阅链接（最通用）**
  1. 在机场后台点击复制 **通用订阅链接**（或 Shadowrocket 专用链接）。
  2. 打开 Shadowrocket，点首页右上角 `+` 号：
     * **类型（Type）**：点击切换为 `Subscribe`；
     * **URL**：粘贴刚才复制的订阅链接；
     * **备注（Remark）**：填机场名称（如 `光年梯主力` 或 `极连云年付`）；
     * 点击右上角 **完成**，稍等片刻节点列表就会自动加载出来。

> **小提示**：如果导入后节点列表是空的，先核对两点：① 你是不是把纯 Clash YAML 专用链接粘到了不支持解析的老版本里（更新小火箭到最新版可更好兼容，或改复制通用订阅）；② 检查机场官网是否提供了备用订阅域名。排查细节见 [连接超时与订阅失效修复指南](/faq/connection-timeout-and-subscription-fix/)。

### 步骤 2：把“全局路由”设为“配置”（最关键的一步！）
很多新手装完小火箭连上就能上网，于是直接不管了，结果用了一周发现微信图片半天发不出去、支付宝弹异地安全验证、50GB 流量刷几个抖音就掉了一大半——根源几乎都是**全局路由选错了**。

1. 在 Shadowrocket 首页找到 **全局路由（Global Routing）** 一栏，点进去。
2. 一共有四个选项：
   * **配置（Config）**：**日常必须选它！** 按照规则文件自动分流——国内域名与大陆 IP 走 `DIRECT` 直连，海外域名走你选的节点。
   * **代理（Proxy）**：强制全局走代理，所有国内外 App 流量全塞进海外节点。仅在临时测试冷门海外网站时切过去，用完立刻切回“配置”。
   * **直连（Direct）**：全部直连，等同于旁路代理。
   * **场景（Scene）**：高级用户按不同 Wi-Fi SSID 自动切换策略时使用。
3. 切到底部 **配置（Config）** 标签页，确认当前已选中默认配置（`default.conf`）或你信赖的规则配置。点击配置右侧的 `i` 图标，你可以看到它内置了大陆域名直连、私有网段直连与海外代理兜底规则。

### 步骤 3：规则集分流与国内网银/游戏防踩坑（`.conf` 实战配置）
小火箭自带的 `default.conf` 已经能覆盖大部分国内直连，但如果你经常在 iPhone 上用国内手机银行、券商 App、玩国服手游，同时还要给 ChatGPT、Claude、Netflix 做更精准的分流，可以在底部 **配置（Config）** 页点击当前配置右侧的 `i` → **编辑纯文本**，检查或补充下面这段核心规则结构（`[General]` 中的 `bypass-tun` 与 `skip-proxy` 对避免局域网和苹果服务冲突尤其重要）：

```ini
# Shadowrocket 实用规则与防冲突核心片段（仅展示关键区块）
[General]
# 跳过代理的局域网与苹果本地服务，确保 AirDrop、隔空播放、HomeKit 与路由器后台直连正常
skip-proxy = 192.168.0.0/16, 10.0.0.0/8, 172.16.0.0/12, 127.0.0.1, localhost, *.local, captive.apple.com
# 虚拟网卡绕过私有网段与广播地址
tun-excluded-routes = 10.0.0.0/8, 100.64.0.0/10, 127.0.0.0/8, 169.254.0.0/16, 172.16.0.0/12, 192.168.0.0/16, 224.0.0.0/4, 255.255.255.255/32
# 启用系统兼容的 DNS 与 IPv6 控制（多数场景保持 ipv6 = false 更稳）
dns-server = 223.5.5.5, 119.29.29.29, https://doh.pub/dns-query
fallback-dns-server = system
ipv6 = false
prefer-ipv6 = false
# 防止中国域名解析被污染，同时让海外域名交由远端节点解析

[Rule]
# 1. 国内高频网银、支付与高频生活 App 核心域名强制直连
DOMAIN-SUFFIX,icbc.com.cn,DIRECT
DOMAIN-SUFFIX,ccb.com,DIRECT
DOMAIN-SUFFIX,abchina.com,DIRECT
DOMAIN-SUFFIX,boc.cn,DIRECT
DOMAIN-SUFFIX,cmbchina.com,DIRECT
DOMAIN-SUFFIX,alipay.com,DIRECT
DOMAIN-SUFFIX,weixin.qq.com,DIRECT
DOMAIN-SUFFIX,qq.com,DIRECT
DOMAIN-SUFFIX,12306.cn,DIRECT

# 2. 苹果国区加速与局域网直连（避免更新 iOS / 下载 App 消耗机场流量）
DOMAIN-SUFFIX,ls.apple.com,DIRECT
DOMAIN-SUFFIX,mzstatic.com,DIRECT
DOMAIN-SUFFIX,icloud-content.com,DIRECT
IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
IP-CIDR,172.16.0.0/12,DIRECT,no-resolve

# 3. 常见 AI 与海外服务明确走代理（也可在支持多策略的配置中指向指定地区节点）
DOMAIN-SUFFIX,openai.com,PROXY
DOMAIN-SUFFIX,chatgpt.com,PROXY
DOMAIN-SUFFIX,claude.ai,PROXY
DOMAIN-SUFFIX,anthropic.com,PROXY
DOMAIN-SUFFIX,gemini.google.com,PROXY
DOMAIN-SUFFIX,github.com,PROXY

# 4. 大陆 IP 兜底直连，其余未命中流量走代理
GEOIP,CN,DIRECT
FINAL,PROXY
```

> **关于 iOS 上的 DNS 与 Fake-IP**：Shadowrocket 默认采用高效兼容的规则与本地解析机制（在设置 → 隧道/DNS 中可按需调整），配合上面的 `GEOIP,CN,DIRECT` 与 `FINAL,PROXY`，国内域名优先走阿里/腾讯公共 DoH 拿到就近 CDN IP，海外域名直接交给远端节点做远端 DNS 解析，几乎不会发生 DNS 泄露。

### 步骤 4：测速方式调优与开启连接
1. 先点底部 **设置（Settings） → 延迟测试方法**，把默认的 `TCP` 改成 **`CONNECT`**。原因很简单：纯 TCP 握手只测你到中转入口的距离，哪怕后端落地机挂了也会显示几十毫秒；而 `CONNECT` 会真实发起 HTTPS 连通性测试，绿字数字才是真正能通的节点。
2. 回到 **首页**，点击 **连通性测试**，挑选一个响应干脆、倍率为 `1x` 的常用地区节点选中（左侧出现圆点）。如果你想搞清楚为什么有的节点标注 `2x`、`3x`，强烈建议抽空读一下 [机场订阅、节点与倍率全解析](/guides/subscription-nodes-and-multiplier/)。
3. 打开顶部主开关。首次启动时，iOS 会弹出“Shadowrocket 想添加 VPN 配置”，点击 **允许** 并通过 Face ID / Touch ID 验证。状态栏右上角（或下拉控制中心）出现 `VPN` 标识，即代表配置成功。

### 步骤 5：四个显著提升 iOS 幸福感的进阶开关
点进底部 **设置（Settings）**，把下面四项一次性调好：
1. **订阅 → 打开时更新**：开启。每次打开小火箭都会自动同步机场最新入口和节点列表，再也不用担心机场换 IP 后自己还在连失效旧节点。
2. **按需连接（On Demand）**：开启。这是 iPhone 防断流的神器——当你锁屏很久、从家里 Wi-Fi 走出电梯切到 5G 蜂窝网络时，iOS 会自动帮你把 VPN 隧道无缝拉起，不用手动开关。
3. **UDP 转发**：保持开启。如果你订阅的节点包含 **Hysteria2**、**TUIC**，或者平时要用 Telegram 语音、Discord 通话、联机手游，必须开着 UDP 转发（协议差异可看 [VLESS、Hysteria2 与 sing-box 协议指南](/protocols/vless-hysteria2-tuic-singbox/)）。
4. **隧道 → 包含所有网络**：保持默认关闭，确保本地局域网广播（AirDrop、无线投屏、智能家居控制）不受干扰。

---

## 四、进阶三强：Stash、Quantumult X 与 sing-box（SFI）上手要点

如果你没选小火箭，而是买了 Stash / Quantumult X，或者想用免费的 sing-box，核心配置逻辑如下：

### 1. Stash（Clash 生态用户的 iOS 最佳拍档）
* 复制机场的 **Clash 订阅链接**；
* 打开 Stash → 首页点 **配置文件** → **从 URL 下载** → 粘贴链接并设为当前激活配置；
* 确认出站模式为 **规则模式（Rule）**，打开顶部主开关并授权 VPN；
* **亮点**：如果你在 Mac 上也买了 Stash，在设置中开启 **iCloud 同步**，电脑改完规则手机自动生效；同时它原生支持 Mihomo 的 `rule-providers` 与 `fake-ip`，对多策略组（如单独给 ChatGPT 指定美国节点、给 Netflix 指定新加坡节点、给日常刷网页指定香港节点）支持最省心。

### 2. Quantumult X（圈 X：高度自定义与重写玩家）
* 进入底部右下角“风车”设置页 → 在 **节点（节点资源）** 里填入机场的 Quantumult X 专用订阅链接；
* 在 **分流（分流规则）** 与 **策略组** 中导入机场提供的一键配置或社区成熟模板（注意不要盲目开启不了解内容的第三方 MITM 重写脚本，防止隐私风险）；
* 回到主界面长按右上角彩色开关，务必选择 **分流模式**（中间图标）而非全部代理或全部直连。

### 3. sing-box for iOS（SFI：免费开源轻量之选）
* 外区 App Store 免费下载官方 `sing-box`；
* 进入 **Profiles** → 点 `+` 新建 → Type 选 **Remote** → 填入机场提供的 **sing-box JSON 订阅链接** 并勾选 Auto Update；
* 回到 Dashboard 点 Enable 授权 VPN 即可。SFI 在 iPhone 上极度省电，而且对 Hysteria2、TUIC、VLESS Reality 拥有原生满血性能。

### 4. 实战技巧：Stash 覆写配置与 iPhone 局域网共享代理
如果你在 iPhone 上用 **Stash**，不想修改机场原订阅、但又想强制把国内银行、苹果国区下载和局域网设备加入直连，可以在 Stash 首页的 **覆写（Overrides）** 中新建一段极简 YAML 覆写：

```yaml
# Stash iOS 轻量覆写配置（防止网银风控与系统更新偷跑机场流量）
dns:
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "captive.apple.com"
    - "time.apple.com"
    - "+.cmbchina.com"
    - "+.icbc.com.cn"
    - "+.alipay.com"

prepend-rules:
  - GEOIP,PRIVATE,DIRECT,no-resolve
  - DOMAIN-SUFFIX,ls.apple.com,DIRECT
  - DOMAIN-SUFFIX,mzstatic.com,DIRECT
  - DOMAIN-SUFFIX,cmbchina.com,DIRECT
  - DOMAIN-SUFFIX,icbc.com.cn,DIRECT
  - DOMAIN-SUFFIX,ccb.com,DIRECT
  - DOMAIN-SUFFIX,abchina.com,DIRECT
  - DOMAIN-SUFFIX,alipay.com,DIRECT
```

另外，iPhone 上的 Shadowrocket 也支持把代理临时共享给同一家庭 Wi-Fi 下的 **Apple TV、Switch 或 PS5**：进入小火箭 **设置 → 代理 → 代理共享**，开启“启用共享”后页面会直接显示你 iPhone 的局域网 IP 和端口号（例如 `192.168.1.18:1082`），在游戏机或电视的网络设置里填入 HTTP 代理即可临时加速更新或登录商店；同样记住**用完立即关闭代理共享**，并避免在酒店、机场等公共 Wi-Fi 开启。

---

## 五、iOS 续航、内存限制与安全卫生实操细节

### 1. 警惕 iOS Network Extension 的 50MB 内存硬上限！
这是很多 iOS 老玩家都踩过的隐形坑：苹果系统对 VPN 后台扩展进程（Network Extension）设置了极其严格的内存上限（通常在 50MB 左右）。一旦进程内存超标，iOS 会瞬间把你的代理隧道强行杀掉，表现就是“刷着刷着突然断网，过两秒又自己重连”。
**怎么避免触发内存超标断流？**
* **不要导入动辄几万条规则的臃肿“大而全去广告规则集”**：尤其是那种同时塞了几十万条屏蔽域名的纯文本规则，在小火箭、Stash 或圈 X 里极易把扩展内存撑爆。保持精简规则集（国内直连 + 常用 AI/流媒体分流 + 轻量广告拦截）最稳。
* **关闭不需要的后台抓包与 HTTPS 解密（MITM）**：日常不用调试时关闭日志记录与 MITM，既能把内存压在安全线以内，又能显著延长电池续航。
* **选稳态线路减少重连耗电**：在高铁、地铁等信号波动场景下，直连劣质节点反复断连会让 iPhone 基带持续高功耗重传；换成稳定的 [BGP 中转](/routes/bgp-relay-vs-direct/) 或 [IEPL/IPLC 专线](/routes/iepl-iplc-dedicated-lines/) 节点，续航和体验都会明显更稳。

### 2. iOS 安全卫生四条清单
1. **牢记 Apple ID 隔离原则**：只登 App Store、绝不登 iCloud，用完即退。
2. **谨慎对待来路不明的 MITM 根证书**：Quantumult X、Stash、Shadowrocket 都支持安装自签名 CA 证书做 HTTPS 重写，除非你非常清楚脚本代码在做什么，否则**不要轻易安装和信任第三方远程脚本要求的 CA 证书**，更不要把网银、支付、Apple ID 域名放进 MITM 主机名列表。
3. **关闭代理客户端的局域网共享开关**：外出连接酒店、咖啡馆 Wi-Fi 时，确认小火箭设置里的“代理共享”处于关闭状态，防止同局域网设备蹭用你的流量。
4. **妥善保管订阅链接**：分享教程截图时注意给订阅 URL 打码；一旦误泄，马上登录机场官网点击重置订阅。

---

## 六、iOS 高频故障排查速查手册

1. **小火箭明明显示已连接，但 Safari 打不开海外网页、或者流媒体解锁失败（Chrome 却正常）**
   * **90% 是 iCloud 专用代理在捣乱**！进入 `设置 → Apple 账户 → iCloud → 专用代理`，彻底关闭它。另外检查 `设置 → Safari 浏览器 → 隐藏 IP 地址`，排查是否对特定网站产生了干扰。
2. **打开 ChatGPT / Gemini / TikTok App 提示“地区受限”或“无网络”**
   * 避开香港节点，在小火箭里切到美国、日本或新加坡等支持地区的纯净节点；
   * 切换完节点后，务必**上滑彻底关闭目标 App 后台**再重新打开，让 App 重新探测当前出口地区。详情可查阅 [ChatGPT 与 OpenAI 网络配置](/ai/chatgpt-openai-network-guide/)、[Gemini 故障排查](/ai/gemini-network-troubleshooting/) 与 [流媒体解锁指南](/streaming/netflix-disney-youtube-tiktok-guide/)。
3. **订阅一直更新失败，提示超时或无法解析主机**
   * 先把小火箭顶部主开关**关掉**，用手机本地 5G/Wi-Fi 重试更新（避免走已失效的旧节点去拉新订阅）；若依然不行，登录机场面板换备用订阅域名，更多排错步骤见 [连接超时与订阅失效修复指南](/faq/connection-timeout-and-subscription-fix/)。
4. **节点列表里看不到机场宣传的 Hysteria2 或 VLESS Reality 节点**
   * 切回购买该软件的外区 Apple ID，打开 App Store 检查 Shadowrocket / Stash 是否已更新至最新版本；老旧版本客户端会自动过滤掉它不认识的新协议节点。
5. **连上之后国内网银打不开、微信发消息延迟高**
   * 立刻检查首页 **全局路由** 是否被误切成了“代理”，改回 **配置**；如果依然异常，打开配置纯文本确认顶部包含国内银行域名直连和 `GEOIP,CN,DIRECT`。

配妥 iPhone / iPad 客户端后，建议把电脑端也一并配齐——如果你用 Mac，接着看 [macOS 客户端教程](/clients/macos-clash-mihomo-singbox/)；如果用 Windows，移步 [Windows 客户端教程](/clients/windows-clash-verge-rev-v2rayn/)，一套订阅就能在所有设备上无缝流转。
