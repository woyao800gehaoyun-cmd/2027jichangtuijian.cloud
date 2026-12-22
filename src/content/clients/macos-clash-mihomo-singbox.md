---
title: "macOS机场客户端配置全指南：Clash Verge Rev、Mihomo与sing-box深度教程"
seoTitle: "macOS机场客户端推荐与教程｜Mac版Clash Verge Rev、FlClash与sing-box配置｜2027机场推荐"
description: "专为Apple Silicon（M1-M4）与Intel Mac打造的2027年macOS机场客户端实战指南，深度对比Clash Verge Rev、FlClash、sing-box（SFM）、Stash与Surge，详解Gatekeeper放行、订阅导入、geosite/geoip规则集、TUN与系统代理、DNS fake-ip、国内网银分流、zsh终端与Docker代理及休眠断连排查。"
category: "客户端教程"
cluster: "clients"
primaryKeyword: "macOS机场客户端"
secondaryKeywords:
  - "Mac机场客户端"
  - "Clash Verge Rev Mac"
  - "macOS sing-box教程"
  - "Mac科学上网设置"
  - "macOS TUN模式"
intent: "informational"
publishedAt: "2026-12-22"
updatedAt: "2026-12-22"
author: "2027机场推荐编辑部"
dataSource: "Clash Verge Rev、FlClash、sing-box（SFM）官方项目文档及编辑部实操整理"
answerFirst: "2027年macOS端免费开源主力首选Clash Verge Rev（Mihomo内核）或FlClash，两者均原生支持Apple Silicon与Intel Mac，提供完善的服务模式与TUN接管；若追求苹果原生Network Extension架构、极低后台内存与休眠无缝衔接，优先考虑免费开源的sing-box（SFM）或付费买断的Stash；有重度MITM抓包与脚本调试需求的工程师则可选Surge for Mac。"
featured: true
faq:
  - question: "在macOS上打开从GitHub下载的客户端提示“已损坏，无法打开”怎么办？"
    answer: "这并非安装包真的损坏，而是macOS的Gatekeeper安全隔离机制拦截了未经过苹果公证（Notarization）的开源应用。确认安装包来自官方GitHub Releases且校验无误后，打开终端运行 `xattr -cr \"/Applications/Clash Verge.app\"`（替换为实际应用名）移除隔离属性，即可正常启动。"
  - question: "Apple Silicon（M1/M2/M3/M4）芯片的Mac下载安装包时应该选哪个版本？"
    answer: "务必选择文件名中带有 `aarch64` 或 `arm64` 的 `.dmg` 安装包；老款Intel芯片Mac则选择 `x64` 或 `amd64`。装对原生架构不仅启动更快，还能彻底省掉Rosetta 2转译带来的额外CPU与电池消耗，对笔记本续航影响很直观。"
  - question: "macOS开启TUN模式后，Safari正常但Homebrew、Git、Docker或Claude Code依然连不上怎么回事？"
    answer: "先确认客户端的Service Mode（Helper服务）已输入开机密码完成授权、TUN状态显示真正运行中；其次检查是否开了iCloud专用代理或公司VPN导致路由冲突。对于开发者而言，也可以保留系统代理日常浏览，再在`~/.zshrc`里写两个快捷函数按需给终端注入HTTP/SOCKS代理，可控性更高。"
  - question: "MacBook合盖休眠再唤醒后，网络偶尔卡顿或断连几秒怎么解决？"
    answer: "休眠期间系统会挂起网络接口，路由器或远端节点会回收闲置TCP连接。原生Network Extension架构的sing-box（SFM）或Stash在唤醒重建连接上最平滑；使用Clash Verge Rev时，若唤醒后偶发网页转圈，在连接面板点一次“断开全部连接”或等待几秒自动重连即可恢复。"
relatedLinks:
  - label: "Windows客户端：Clash Verge Rev与v2rayN教程"
    href: "/clients/windows-clash-verge-rev-v2rayn/"
  - label: "iOS客户端：Shadowrocket、Quantumult X与Stash"
    href: "/clients/ios-shadowrocket-quantumultx-stash/"
  - label: "Claude与Codex开发终端代理配置"
    href: "/ai/claude-codex-network-guide/"
  - label: "VLESS、Hysteria2与sing-box协议指南"
    href: "/protocols/vless-hysteria2-tuic-singbox/"
---

在 macOS 上用代理软件，挑剔的点和 Windows 完全不一样。MacBook 用户通常习惯几周不关机、合盖就走、开盖即写代码，同时开着 Safari、Chrome、VS Code、Cursor、Docker Desktop 和一堆 iTerm2 终端窗口。一款不称职的客户端，往往不是“完全连不上”，而是悄悄在后台把电池耗光、合盖唤醒后连接假死半分钟、让 AirDrop 和接力功能莫名其妙失灵，或者在跑 `brew install` 与 `git clone` 时怎么折腾都不走代理。

在 2027 年的 macOS 生态里，早年大家熟悉的原版 ClashX 和 ClashX Pro 已经停止维护，无法兼容现代主流的 VLESS Reality、Hysteria2、TUIC 与 Shadowsocks 2022 协议。如今真正能打的，是以 **Mihomo（Clash.Meta）** 与 **sing-box** 为核心的新一代客户端，以及深度贴合苹果 Network Extension 框架的商业精品。

本篇教程面向 Apple Silicon（M1/M2/M3/M4）与 Intel Mac 用户，从选型对比、Gatekeeper 安全放行、订阅导入、`geosite`/`geoip` 规则集分流、系统代理与 TUN 增强模式、DNS `fake-ip` 与 `redir-host` 取舍、国内网银与苹果生态防冲突、终端与 Docker 代理，到续航优化与排错，给出一份可以直接照着落地的实战手册。

---

## 一、2027 年 macOS 主流机场客户端横向对比

选 Mac 客户端，核心是在**“免费开源跨平台一致”**与**“苹果原生 Network Extension 极致省电体验”**之间做权衡：

| 客户端名称 | 底层内核 / 架构 | 费用与获取渠道 | 现代协议覆盖度 | 休眠唤醒与续航表现 | 核心优势与短板 | 推荐人群 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Clash Verge Rev** | Mihomo（Tauri 桌面应用 + Helper 服务） | 免费开源（GitHub Releases） | 全覆盖（SS/2022、Trojan、VMess、VLESS Reality、Hy2、TUIC） | 良好（最小化后常驻内存克制） | 跨平台一致、可视化规则覆写极方便；依赖 Helper 提权开 TUN | **大多数 Mac 用户的免费默认主力** |
| **FlClash** | Mihomo（Flutter 跨平台） | 免费开源（GitHub Releases） | 全覆盖 | 良好 | 颜值高、界面流畅，与 Windows/Android 体验高度一致 | 追求现代 UI 与多端统一习惯的用户 |
| **sing-box（SFM）** | sing-box（原生苹果 Network Extension） | 免费开源（外区 App Store / GitHub） | 全覆盖，原生协议性能顶尖 | **极佳**（系统级托管，休眠衔接丝滑、极省内存） | 原生 JSON 规则集（`.srs`）性能强；对纯 Clash 订阅需转换 | 熟悉 sing-box 配置或追求原生低占用的极客 |
| **Stash** | 兼容 Clash/Mihomo 协议生态（原生 Network Extension） | 付费买断（外区 App Store） | 极全 | **极佳** | 原生支持 Clash YAML 订阅，且支持 iCloud 同步 iOS/macOS 配置 | 已有 iOS Stash、看重苹果全家桶同步的用户 |
| **Surge for Mac** | 自研高性能网络引擎 | 高端付费 | 极强（MITM、抓包、重写、网关模式） | **极佳** | 网络调试与抓包能力天花板，支持把 Mac 当局域网软路由 | 专业开发者、移动端抓包与网络工程师 |

### 实话实说的选型建议
* **预算零元、想直接吃标准 Clash 订阅**：装 **Clash Verge Rev**。不管是 [光年梯](/reviews/guangnianti-review/)、[极连云](/reviews/jilianyun-review/)、[快狸](/reviews/kuaili-review/) 还是 [边缘节点](/reviews/bianyuanjiedian-review/)、[速界](/reviews/sujie-review/)，复制 Clash 订阅链接粘贴进去三步就能用，文档和排错资源最全。
* **平时重度用 MacBook 电池办公、讨厌频繁输密码装 Helper**：如果机场原生提供 sing-box 订阅，装免费开源的 **sing-box（SFM）**；如果机场只给 Clash YAML 订阅且你愿意花一笔买断费换省心，外区 App Store 买 **Stash** 体验非常顺滑（搭配 [iOS 客户端教程](/clients/ios-shadowrocket-quantumultx-stash/) 还能 iCloud 跨端同步）。

---

## 二、安全下载、架构选择与 Gatekeeper 放行

macOS 对非 App Store 来源的开源软件管控非常严格，新手第一次装客户端最常被系统弹窗吓一跳。

### 1. 选对芯片架构（别让 Rosetta 白耗电）
点击屏幕左上角苹果图标 → **关于本机**，看“芯片”或“处理器”一栏：
* 显示 **Apple M1 / M2 / M3 / M4** 系列：前往官方 GitHub Releases（如 `clash-verge-rev/clash-verge-rev`）下载文件名包含 **`aarch64.dmg`** 或 **`arm64.dmg`** 的原生安装包。
* 显示 **Intel Core i5/i7/i9**：下载文件名包含 **`x64.dmg`** 或 **`amd64.dmg`** 的安装包。

下载完成后，顺手在终端核对一次文件哈希值（与官方 Release 页面的 SHA256 比对）：

```bash
shasum -a 256 ~/Downloads/Clash.Verge_*_aarch64.dmg
```

### 2. 彻底解决“应用已损坏，无法打开”提示
打开 `.dmg` 文件把图标拖进 `Applications（应用程序）` 文件夹后，首次双击时 macOS 往往会弹窗提示“Clash Verge 已损坏，无法打开。你应该将它移到废纸篓”——这并不是下载坏了，而是苹果 Gatekeeper 给未经公证的开源软件打上了 `com.apple.quarantine` 隔离标签。

只要确认安装包来自官方 GitHub Releases，打开系统自带的 **终端（Terminal）** 执行一行命令移除隔离属性即可：

```bash
# 移除 Gatekeeper 隔离属性（注意路径与实际 .app 名称一致）
xattr -cr "/Applications/Clash Verge.app"
```

如果系统仍提示“无法验证开发者”，前往 `系统设置 → 隐私与安全性`，往下拉到“安全性”区域，点击“仍要打开”并验证 Touch ID 即可。

---

## 三、主力方案：Clash Verge Rev（macOS）完整配置流程

### 步骤 1：导入订阅与激活配置
1. 登录你的机场用户面板，复制 **Clash 订阅链接**。比如你刚用优惠码 `GNT80` 入手了光年梯基础月付（折后 ¥14.4/120G）或 ¥89 限时年付小包（每月 50G），或者用 `JLY888` 买了极连云月付 / ¥96 年付限时套餐，在后台点击复制 Clash 订阅即可。
2. 打开 Clash Verge Rev，进入左侧 **订阅（Profiles）**，粘贴链接并点击 **导入**。
3. **点击新导入的订阅卡片使其高亮激活**，再右键进入订阅设置，把自动更新周期设为 `1440` 分钟（每天自动同步最新节点与入口 IP）。

### 步骤 2：确认规则模式与 AI / 流媒体固定节点
1. 切到左侧 **代理（Proxies）**，顶部必须选中 **规则（Rule）** 模式。这样在国内打开微信、支付宝、招商银行网银、淘宝、飞书、钉钉时全部走本地直连，不会绕路也不会白扣流量。
2. 点右上角测速按钮测试各节点延迟。
3. **强烈建议分场景选节点**：
   * 日常查文档、刷 GitHub、看 YouTube：选香港、日本、新加坡等近距离 `1x` 基础倍率节点；
   * 使用 ChatGPT、Claude、Codex、Gemini：在对应的 AI 策略组里**手动锁定单一纯净地区节点（美/日/新）**，避开香港节点，也不要挂在“自动选择”组里频繁切 IP。更多细节可参考 [ChatGPT 与 OpenAI 网络指南](/ai/chatgpt-openai-network-guide/) 与 [Gemini 网络故障排查](/ai/gemini-network-troubleshooting/)。

### 步骤 3：系统代理 vs TUN 增强模式怎么选？
进入左侧 **设置（Settings） → 系统设置**：
* **方案 A：仅开系统代理（System Proxy）**
  * **原理**：自动修改 macOS `网络 → Wi-Fi/以太网 → 代理` 里的 HTTP/HTTPS/SOCKS 端口（默认混合端口一般为 `7897`）。
  * **适合**：以浏览器（Safari / Chrome / Arc）、Telegram、Slack 为主，偶尔用终端时自己手动敲命令开代理的用户。优点是几乎不干扰公司 VPN、AirDrop、局域网投屏和国内银行安全控件。
* **方案 B：安装服务模式 + 开启 TUN 虚拟网卡（全系统接管）**
  * **操作**：先点 **服务模式（Service Mode）** 旁的安装按钮，输入 macOS 开机密码授权安装系统 Helper；状态变绿后打开 **虚拟网卡模式（TUN Mode）** 开关，并顺手关闭上方的“系统代理”开关避免双重代理。
  * **适合**：每天重度使用 Terminal、iTerm2、Homebrew、VS Code、Cursor、Docker、Claude Code 等命令行/开发工具的用户，开一次 TUN 后全系统 TCP/UDP 自动进入 Mihomo 分流引擎。

---

## 四、进阶实战：macOS 上的规则集（geosite/geoip）、DNS fake-ip 与苹果生态防冲突

macOS 开启 TUN 模式后，最容易踩的三个隐形坑是：**AirDrop / 隔空播放失灵**、**国内网银/企业内网被误代理**、以及 **iCloud 专用代理或系统 mDNS 冲突**。

### 1. DNS 选择：`fake-ip` vs `redir-host`
在 macOS 上配合 TUN 模式，同样首选 **`fake-ip`**：
* 它能在本地毫秒级返回 `198.18.0.0/16` 虚拟 IP，彻底绕开国内宽带运营商对海外域名的 DNS 污染，也不会向本地 DNS 泄露你正在访问的海外站点。
* 唯独需要注意把苹果生态的局域网发现域名（`*.local`、`*.lan`）、时间同步（`time.apple.com`）、网络连通性检测（`captive.apple.com`）以及国内银行/微信域名写进 `fake-ip-filter`，确保它们拿到真实 IP 直接直连。
* 如果你的工作环境必须用公司内网自建 DNS 解析大量私有后缀（比如 `*.corp.internal`），则可以在 `nameserver-policy` 中把公司内网域名定向交给内网 DNS，或者退回 `redir-host` 模式。

### 2. macOS 专属 Mihomo 覆写配置片段（YAML）
在 Clash Verge Rev 的 **全局扩展配置（Merge）** 中参考以下模板，重点加入了对 macOS 进程名、苹果局域网服务与国内高频软件的精准直连：

```yaml
# Mihomo (Clash.Meta) macOS 生产级覆写配置片段
dns:
  enable: true
  listen: 127.0.0.1:1053
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  # 放行苹果生态基础服务、局域网 mDNS、时间同步及国内高频网银/支付域名
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "captive.apple.com"
    - "time.apple.com"
    - "time.*.apple.com"
    - "*.ntp.org"
    - "swscan.apple.com"
    - "mesu.apple.com"
    - "localhost.ptlogin2.qq.com"
    - "+.qq.com"
    - "+.wechat.com"
    - "+.alipay.com"
    - "+.cmbchina.com"
    - "+.icbc.com.cn"
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query

tun:
  enable: true
  stack: system           # macOS 上 system 或 mixed 均可，system 通常吞吐更稳
  auto-route: true
  auto-detect-interface: true
  dns-hijack:
    - any:53
    - tcp://any:53
  strict-route: true
  # 保留私有网段与链路本地地址，确保 AirDrop、Sidecar（随航）、NAS 与路由器直连正常
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
    - 169.254.0.0/16
    - fe80::/10

rule-providers:
  apple_cn:
    type: http
    behavior: domain
    format: mrs
    url: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/apple-cn.mrs"
    path: ./ruleset/apple_cn.mrs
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

prepend-rules:
  # 1. 局域网与苹果国区 CDN（如 App Store 下载加速、iCloud 云上贵州同步）直连
  - GEOIP,PRIVATE,DIRECT,no-resolve
  - RULE-SET,apple_cn,DIRECT
  # 2. macOS 高频国内应用按进程名强制直连，彻底省流量防风控
  - PROCESS-NAME,WeChat,DIRECT
  - PROCESS-NAME,QQ,DIRECT
  - PROCESS-NAME,DingTalk,DIRECT
  - PROCESS-NAME,Feishu,DIRECT
  - PROCESS-NAME,NeteaseMusic,DIRECT
  # 3. 国内主流网银与证券站点直连
  - DOMAIN-SUFFIX,cmbchina.com,DIRECT
  - DOMAIN-SUFFIX,icbc.com.cn,DIRECT
  - DOMAIN-SUFFIX,ccb.com,DIRECT
  - DOMAIN-SUFFIX,abchina.com,DIRECT
  - DOMAIN-SUFFIX,boc.cn,DIRECT
  - DOMAIN-SUFFIX,alipay.com,DIRECT
```

加入 `apple_cn` 规则集后，你在 macOS 上更新系统、下载几 GB 的 Xcode 或同步 iCloud 照片时，都会直接走苹果国内 CDN，不会傻傻消耗你的机场流量。

---

## 五、原生轻量方案：sing-box（SFM）在 macOS 上的落地配置

如果你更看重苹果原生 **Network Extension** 带来的低功耗与极速休眠唤醒，且手头有 sing-box 订阅（或自建 VLESS Reality / Hysteria2 节点），免费开源的 **sing-box for macOS（SFM）** 是非常优雅的选择。

### 1. 安装与导入订阅
1. 通过非国区 App Store 搜索安装官方 `sing-box`（或从官方 GitHub Releases 获取独立版）。
2. 打开应用 → 进入 **Profiles** → 点 `+` 新建配置：
   * **Type** 选 `Remote`；
   * **URL** 填入机场提供的 sing-box JSON 订阅地址；
   * 勾选 **Auto Update** 自动更新。
3. 切回 **Dashboard** 打开开关，首次启动会提示“sing-box 想添加 VPN 配置”，点允许并按 Touch ID 授权。

### 2. sing-box 核心规则集与 DNS JSON 结构示例
如果你想自己微调 sing-box 配置，了解它简洁的 `route.rule_set`（`.srs` 二进制规则集）与 `fakeip` 写法会很有帮助：

```json
{
  "dns": {
    "servers": [
      { "tag": "dns_proxy", "address": "https://1.1.1.1/dns-query", "detour": "Proxy" },
      { "tag": "dns_direct", "address": "https://223.5.5.5/dns-query", "detour": "Direct" },
      { "tag": "dns_fakeip", "address": "fakeip" }
    ],
    "rules": [
      { "outbound": "any", "server": "dns_direct" },
      { "rule_set": ["geosite-cn", "geosite-apple-cn"], "server": "dns_direct" },
      { "query_type": ["A", "AAAA"], "server": "dns_fakeip" }
    ],
    "fakeip": {
      "enabled": true,
      "inet4_range": "198.18.0.0/15"
    },
    "strategy": "ipv4_only"
  },
  "inbounds": [
    {
      "type": "tun",
      "tag": "tun-in",
      "inet4_address": "172.19.0.1/30",
      "auto_route": true,
      "strict_route": true,
      "stack": "system",
      "sniff": true
    }
  ],
  "route": {
    "auto_detect_interface": true,
    "rules": [
      { "protocol": "dns", "outbound": "dns-out" },
      { "ip_is_private": true, "outbound": "Direct" },
      { "rule_set": ["geosite-cn", "geoip-cn", "geosite-apple-cn"], "outbound": "Direct" }
    ],
    "rule_set": [
      {
        "tag": "geosite-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite-cn.srs",
        "download_detour": "Proxy"
      },
      {
        "tag": "geoip-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geoip/rule-set/geoip-cn.srs",
        "download_detour": "Proxy"
      },
      {
        "tag": "geosite-apple-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite-apple-cn.srs",
        "download_detour": "Proxy"
      }
    ]
  }
}
```

sing-box 在内存和待机能耗上的控制非常克制，特别适合轻薄本用户全天挂载。关于它与 Mihomo、Xray 的生态对比，可延伸阅读 [VLESS、Hysteria2 与 sing-box 协议指南](/protocols/vless-hysteria2-tuic-singbox/)。

---

## 六、Mac 开发者必备：zsh 终端、Homebrew、Git 与 Docker 代理实战

如果你平时不想全天开 TUN，只想在需要跑命令行时精准走代理，把下面这套配置写进环境，效率会高很多（以混合端口 `7897` 为例，请按客户端实际端口替换）。

### 1. `~/.zshrc` 一键开关与验证函数
```bash
# 编辑 ~/.zshrc，在文件末尾追加
proxy_on() {
  export http_proxy="http://127.0.0.1:7897"
  export https_proxy="http://127.0.0.1:7897"
  export all_proxy="socks5://127.0.0.1:7897"
  export HTTP_PROXY="$http_proxy"
  export HTTPS_PROXY="$https_proxy"
  export ALL_PROXY="$all_proxy"
  export no_proxy="localhost,127.0.0.1,::1,.local,192.168.0.0/16,10.0.0.0/8"
  echo "终端代理已开启 -> 127.0.0.1:7897"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY no_proxy
  echo "终端代理已关闭"
}

proxy_ip() {
  curl -s --max-time 8 https://ipinfo.io/json
}
```

保存后执行 `source ~/.zshrc`。以后在 iTerm2 或 Warp 里输入 `proxy_on`，`brew install`、`git clone`、`pip`、`npm`、`uv`、`claude`、`codex` 立刻走代理；输 `proxy_ip` 核实出口地区；不用了输 `proxy_off` 干干净净退出。

### 2. SSH 协议走代理连接 GitHub（解决 22 端口被阻断）
如果平时习惯用 `git@github.com:...` 而不是 HTTPS，遇到公司网或本地宽带拦截 22 端口时，可以在 `~/.ssh/config` 中让 GitHub 走本地代理的 443 端口转发（macOS 自带 `nc`，无需额外装工具）：

```sshconfig
Host github.com
  Hostname ssh.github.com
  Port 443
  User git
  ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p
```

### 3. Docker Desktop / OrbStack 拉取镜像代理
* **OrbStack（Mac 上极受欢迎的轻量 Docker 替代品）**：原生自动跟随 macOS 系统代理设置，一般开着系统代理就能直接拉取 Docker Hub 镜像。
* **Docker Desktop**：如果未开启 TUN，可进入 Docker Desktop 的 `Settings → Resources → Proxies`，开启 Manual proxy configuration，在 HTTP 与 HTTPS 栏均填入 `http://127.0.0.1:7897`，Bypass 栏填 `localhost,127.0.0.1,.local`，点击 Apply & Restart 即可。

---

## 七、MacBook 续航、内存优化与安全卫生清单

### 1. 让 MacBook 续航更稳的四个细节
1. **务必装原生 ARM64 客户端**：在“活动监视器”的“种类”一栏核对你的客户端显示的是 `Apple` 而不是 `Intel`。
2. **不要把自动测速频率调太高**：节点数量动辄五六十个，如果 `url-test` 间隔设成 60 秒，后台网卡每隔一分钟就要唤醒发一轮并发握手，直接拖累合盖待机续航。建议把自动测速间隔拉长到 300–600 秒，或干脆用 `select` 手动选定最稳的 [IEPL/IPLC 专线](/routes/iepl-iplc-dedicated-lines/) 或 [BGP 中转](/routes/bgp-relay-vs-direct/) 节点。
3. **关闭界面常驻渲染**：Clash Verge Rev 调好节点后直接关掉主窗口，留菜单栏图标运行即可。
4. **Hysteria2 / UDP 节点在弱网下的取舍**：在信号极差、丢包严重的咖啡馆 Wi-Fi 下，Hysteria2 往往比 TCP 更抗丢包；但在对 UDP 限速严厉的公司内网，UDP 节点反复重传反而更费电且卡顿，这时切回 VLESS Reality 或 Trojan（TCP）体验会稳得多。

### 2. macOS 安全卫生四条红线
1. **永远从官方仓库或正规外区 App Store 获取安装包**，切忌运行来路不明的“一键配置脚本”或来历不明的 `.pkg` 安装包。
2. **`external-controller` 仅绑定 `127.0.0.1`**，不要设为 `0.0.0.0`，避免在公共 Wi-Fi 下被同网段设备控制你的代理内核。
3. **外出连公共 Wi-Fi 时关闭“允许局域网连接”**，防止流量被蹭。
4. **订阅链接妥善保密**，若在终端截屏、写博客或求助排错时不小心露出订阅 URL，立刻回机场官网重置订阅链接。

---

## 八、macOS 高频故障排查速查手册

1. **菜单栏显示已连上，但 Safari 打不开网页、Chrome 却正常（或流媒体解锁失效）**
   * **90% 的元凶是 iCloud 专用代理（iCloud Private Relay）**。它会强行劫持 Safari 流量并与本地代理形成冲突。打开 `系统设置 → Apple 账户 → iCloud → 专用代理`，将其彻底关闭。
2. **开启 TUN 模式后，隔空投送（AirDrop）、随航（Sidecar）或通用控制（Universal Control）失效**
   * 检查 TUN 配置里的 `route-exclude-address` 是否排除了 `192.168.0.0/16`、`10.0.0.0/8`、`169.254.0.0/16` 与 `fe80::/10`，并且 `fake-ip-filter` 放行了 `*.local`。
3. **彻底退出客户端后，Safari / Chrome 依然报错“无法连接到代理服务器”**
   * 打开 `系统设置 → 网络 → 当前连接的 Wi-Fi/以太网 → 详细信息 → 代理`，手动关闭网页代理（HTTP）、安全网页代理（HTTPS）与 SOCKS 代理三个开关并点“好”。
4. **订阅更新一直失败或超时**
   * 常见原因是陷入了“旧节点已失效 → 客户端却走旧节点去拉新订阅 → 拉取失败”的死循环。先暂时关闭系统代理和 TUN，用纯本地网络重试更新订阅；若仍失败，切换机场备用订阅域名。详细排错流程见 [连接超时与订阅失效修复指南](/faq/connection-timeout-and-subscription-fix/)。
5. **同时开着公司 VPN（Cisco AnyConnect / WireGuard / Tailscale）导致两边都断网**
   * 避免两个 TUN 虚拟网卡同时争抢默认路由。连公司内网时，关闭机场客户端的 TUN 模式，只保留系统代理给浏览器使用，或者在客户端里为公司内网网段配置 `route-exclude-address`。

配置好 macOS 之后，如果你手里还有 Windows 台式机、Linux 开发机或 iPhone/安卓手机，可以顺路查阅 [Windows 客户端教程](/clients/windows-clash-verge-rev-v2rayn/)、[Linux 服务器配置指南](/clients/linux-mihomo-singbox/) 与 [iOS 客户端教程](/clients/ios-shadowrocket-quantumultx-stash/)，把全平台的分流习惯和规则拉齐。
