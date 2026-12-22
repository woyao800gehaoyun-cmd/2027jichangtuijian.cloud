---
title: "Shadowsocks、SSR、V2Ray（VMess）与Trojan协议全解析：演进逻辑与实用对比"
seoTitle: "V2Ray机场与SS、SSR、Trojan协议区别全解析：安全性与客户端兼容性｜2027机场推荐"
description: "系统梳理Shadowsocks（AEAD/SS-2022）、ShadowsocksR（SSR）、V2Ray（VMess）与Trojan四大经典TCP代理协议的加密原理、握手特征、抗DPI能力、专线适配度与淘汰现状，附客户端排错命令与选型指南。"
category: "代理协议"
cluster: "protocols"
primaryKeyword: "V2Ray机场"
secondaryKeywords:
  - "Shadowsocks协议"
  - "Trojan机场"
  - "VMess与Trojan区别"
  - "代理协议对比"
intent: "informational"
publishedAt: "2026-12-22"
updatedAt: "2026-12-22"
author: "2027机场推荐编辑部"
dataSource: "Shadowsocks / SIP022、Project V（V2Ray/Xray）与Trojan官方开源协议规范及编辑部整理，具体机场协议支持以各服务商实际下发订阅为准"
answerFirst: "在传统TCP系代理协议中，SSR与无AEAD认证的老旧SS已被明确淘汰；Shadowsocks（AEAD与SS-2022）凭借极低的协议头与加解密CPU开销，至今仍是IEPL/IPLC内网专线机场的绝对主力；V2Ray（VMess）曾以灵活的多传输层组合（WS/gRPC+TLS）占据半壁江山，如今在新建架构中正逐步向更轻量的VLESS迁移；Trojan则通过完整复用标准TLS 1.3通道与真实HTTPS回落，在公网中转与直连场景下依然保持着极佳的穿透力、隐蔽性与全平台兼容性。"
featured: true
faq:
  - question: "现在选择机场，还需要区分“V2Ray机场”和“Clash机场”吗？"
    answer: "这是最常见的概念混淆。V2Ray（VMess/VLESS）是代理协议与核心内核体系，而Clash（现已演进为Mihomo内核）是客户端与规则分流框架。如今绝大多数主流机场都会同时下发兼容Clash/Mihomo、sing-box、V2RayN、v2rayNG与Shadowrocket的通用订阅，消费者完全不需要把协议名称和客户端名称对立起来选。"
  - question: "为什么很多高端IEPL专线机场还在用Shadowsocks（SS），而不是全部换成V2Ray或Trojan？"
    answer: "因为专线跨境段走的是运营商点对点内网，不经过公网国际出口，不需要在公网层层套壳做复杂的TLS伪装。在这种环境下，Shadowsocks（尤其是AEAD加密或SS-2022）的协议头开销最小、服务端与家用软路由CPU占用最低、大吞吐传输效率最高，反而是最务实高效的工程选择。"
  - question: "SSR（ShadowsocksR）现在还能用吗？"
    answer: "不建议再作为主力协议使用。SSR早已停止官方安全维护，其自定义混淆特征在现代深度包检测（DPI）与主动探测面前缺乏优势，且新一代主流内核（如Mihomo、sing-box）对其支持优先级已大幅降低。如果某家服务商至今仍只提供SSR节点，通常说明其运维技术栈严重滞后。"
  - question: "VMess和Trojan在公网环境下哪个更稳？"
    answer: "在公网中转或直连场景下，标准配置的Trojan（基于真实TLS证书与正常HTTPS回落）通常协议开销更小、TLS握手特征更自然；而VMess必须搭配WS+TLS或gRPC+TLS等传输层才能具备较好的隐蔽性，且VMess对本地系统时间高度敏感，时间偏差超过约90秒就会握手失败。"
relatedLinks:
  - label: "新一代协议：VLESS、Hysteria2、TUIC与sing-box指南"
    href: "/protocols/vless-hysteria2-tuic-singbox/"
  - label: "IEPL与IPLC专线线路解析"
    href: "/routes/iepl-iplc-dedicated-lines/"
  - label: "Windows客户端：Clash Verge Rev与V2RayN教程"
    href: "/clients/windows-clash-verge-rev-v2rayn/"
  - label: "连接超时与订阅更新故障排查"
    href: "/faq/connection-timeout-and-subscription-fix/"
---

第一次导入机场订阅时，绝大多数新手都会被节点详情里的一长串英文缩写劝退：`SS`、`SS-2022`、`SSR`、`VMess`、`WS+TLS`、`gRPC`、`Trojan`……贴吧里有人信誓旦旦说“V2Ray 机场才稳”，群里有老鸟反驳“高端专线只用 SS”，还有人坚称“Trojan 才是公网终极形态”。

到底该听谁的？

把话说明白一点：**脱离底层传输线路谈协议强弱，全是耍流氓。** 代理协议不是越复杂越高级，每一种经典协议的诞生，都是为了解决当时网络环境里最痛的那个具体问题——有的追求极致省 CPU 和低延迟，有的追求穿过企业防火墙与 CDN 保活，有的则为了把代理流量彻底融进正常 HTTPS 海洋里。

这篇文章从数据包结构、加解密机制、TLS 握手特征与抗主动探测原理切入，把 **Shadowsocks（含 AEAD 与 SS-2022）、SSR、V2Ray（VMess）、Trojan** 四大经典 TCP 协议的演进脉络一次讲透，再结合 2027 年的真实客户端生态与机场选型，告诉你什么时候该用哪一种、连不上时怎么一眼定位根因。

## 一、先理清一个最容易踩的概念坑：“V2Ray 机场”和“Clash 机场”不是一回事

在很多搜索结果和老教程里，你会频繁看到“V2Ray 机场推荐”“Clash 机场推荐”这两种说法，新手很容易以为买了 V2Ray 机场就不能用 Clash 客户端。

其实它们属于两个完全不同的维度：
- **协议（Protocol）**：规定客户端和服务器之间怎么加密、怎么认证、怎么封装数据包。比如 Shadowsocks、VMess、VLESS、Trojan、Hysteria2。
- **客户端与内核（Client / Core）**：装在你手机、电脑或软路由上的软件，负责解析订阅、执行分流规则，并调用底层内核（如 **Mihomo**、**sing-box**、**Xray-core**）去说这些协议的“语言”。

在 2027 年的成熟生态里，几乎所有主流品牌（例如我们 [机场品牌数据库](/brands/) 中收录的 [光年梯](/brands/guangnianti/)、[极连云](/brands/jilianyun/)、[快狸](/brands/kuaili/)、[边缘节点](/brands/bianyuanjiedian/)、[速界](/brands/sujie/) 等）都会提供标准订阅转换，同时兼容 **Clash Verge Rev、Mihomo、V2RayN、Shadowrocket、v2rayNG、sing-box** 等全平台客户端。所以你挑服务时，不需要纠结“是不是 V2Ray 机场”，而应该关注它**底层线路是否匹配协议、客户端内核是否原生支持**。

## 二、四大经典 TCP 协议的底层原理与演进脉络

过去十余年里，TCP 代理协议围绕着三个核心指标反复迭代：**加解密与协议头开销（性能）**、**流量统计与握手特征（隐蔽性）**、以及**抗主动探测与防重放攻击能力（安全性）**。

### 1. Shadowsocks（SS）：从流加密到 AEAD，再到 SS-2022 的长青树
Shadowsocks 的设计哲学极其克制——把加密代理做成一把极简、锋利的手术刀。它的核心工作是把本地 SOCKS5 流量做对称加密后直接通过 TCP/UDP 隧道转发给远端。

但很多人不知道，今天的 Shadowsocks 已经经历了三代彻底换血：
- **第一代（老旧流加密，如 RC4-MD5、AES-256-CFB）**：仅做加密、缺乏消息完整性认证，极易遭受篡改和主动重放探测，**早已彻底淘汰**，遇到仍在用流加密的节点请直接远离。
- **第二代（AEAD 加密，如 `aes-128-gcm`、`aes-256-gcm`、`chacha20-ietf-poly1305`）**：引入了带关联数据的认证加密（AEAD），每个数据块都附带认证标签（Tag），一旦数据包在传输中被篡改或伪造，服务端会立刻察觉并拒绝响应。
  - **硬件适配小细节**：带 AES-NI 指令集的现代 x86 电脑和高端 ARM 芯片跑 `aes-128-gcm` / `aes-256-gcm` 几乎零压力；而在没有 AES 硬件加速的廉价老旧路由器上，`chacha20-ietf-poly1305` 的软件加解密速度反而更快。
- **第三代（Shadowsocks 2022 / SIP022，如 `2022-blake3-aes-128-gcm`、`2022-blake3-aes-256-gcm`）**：针对传统 AEAD 在包长特征、重放过滤和单向握手上的历史弱点做了全面现代化重构——强制引入基于 Unix 时间戳的防重放校验、固定结构头部与 BLAKE3 密钥派生，大幅提升了抗主动探测与抗重放能力。

**为什么 2027 年顶级专线机场依然偏爱 SS（AEAD / 2022）？**
因为在 [IEPL / IPLC 内网专线](/routes/iepl-iplc-dedicated-lines/) 上，跨境传输段走的是运营商私有内网，不经过公网国际出口的深度包检测（DPI）。这时候你根本不需要套一层 WebSocket 再套一层 TLS 去伪装成网页——**协议越轻，单核 CPU 能扛住的并发带宽越高，手机挂一整天越省电，家用软路由跑满千兆越轻松**。

但在纯公网直连环境下，裸奔的纯随机高熵字节流（Fully Encrypted Traffic）容易被公网检测模型识别特征，因此公网直连或普通中转通常会改用 Trojan 或新一代 [VLESS + Reality](/protocols/vless-hysteria2-tuic-singbox/)。

### 2. ShadowsocksR（SSR）：已经退出历史舞台的过渡分支
SSR 诞生于 SS 尚未普及 AEAD 的早期年代。作者试图在原版 SS 之外加上两层插件：
- **Protocol（协议插件）**：修改数据包头部结构；
- **Obfs（混淆插件）**：例如 `http_simple`、`tls1.2_ticket_auth`，试图把代理流量表面伪装成普通 HTTP 或 TLS 报文。

然而随着原项目长期停更以及网络检测技术从“简单关键字匹配”进化到“全流统计、TLS 指纹与主动探测”，SSR 那套硬编码的伪装头部反而成了极其明显的特征指纹。再加上现代内核（Mihomo、sing-box）对 SSR 的维护优先级持续下降，**在 2027 年，SSR 已经明确属于历史淘汰协议**。如果某家服务商的教程和订阅里至今仍把 SSR 当主力，基本可以直接判定其技术栈停留在七八年前。

### 3. V2Ray（VMess）：模块化革命与“多传输层套壳”的开端
**V2Ray（Project V）** 并不是单一协议，而是一套高度模块化的代理平台内核；大家口中的“V2Ray 协议”，特指的是它原生设计的 **VMess** 协议。

VMess 在当年带来了一场架构革命：
1. **基于 UUID 的身份认证与动态时间戳**：客户端与服务端共享一个 UUID，每次建立连接时都会用当前 UTC 时间戳参与认证密钥派生（早期还带 `alterId`，现代已统一规范为 `alterId = 0` 的 AEAD 模式）。
2. **传输层解耦（Transport Pluggability）**：VMess 可以把自己的加密数据流，像寄快递装纸箱一样，塞进 **WebSocket（WS）**、**gRPC**、**HTTP/2** 等标准互联网传输层里，再在最外层包裹一层 **真实 TLS 加密**。

最经典的组合莫过于 **`VMess + WS + TLS`**（甚至在前面套一层 Cloudflare CDN）：
- **不可替代的优势**：在极端封锁或某个海外机房 IP 被直接阻断时，借助 `WS + TLS + CDN` 可以把被封 IP“救活”（虽然走 CDN 会带来一定延迟上升）；同时全平台客户端生态极其成熟，几乎没有不认 VMess 的软件。
- **无法回避的工程短板**：
  - **双重加密开销（TLS-in-TLS / Encrypt-over-Encrypt）**：外层 TLS 已经把所有流量加密了一遍，内层 VMess 默认还会再做一次对称加密，白白消耗手机和路由器的 CPU 算力（尽管客户端可设为 `auto` 或 `none` 减负，但协议头仍比轻量协议复杂）。
  - **严格的时间同步依赖**：VMess 认证机制要求客户端与服务器的 UTC 时间偏差不能超过约 **90 秒**。无数新手遇到“节点全红连不上，重装客户端也没用”，最后发现仅仅是 Windows 电脑主板电池没电导致系统时间慢了两分钟。

正因为 VMess 的设计略显沉重，V2Ray/Xray 社区后来推出了彻底移除冗余加密的 **VLESS** 协议来接班。想看 VLESS 如何配合 Reality 彻底革了自建证书的命，可以接着读 [VLESS、Hysteria2、TUIC与sing-box深度指南](/protocols/vless-hysteria2-tuic-singbox/)。

### 4. Trojan：反其道而行之的“真实 HTTPS 伪装”
早期协议一直在纠结“怎么把我的自定义加密流伪装得像 TLS”，而 **Trojan** 的作者换了一个极其高明的思路：**与其费尽心思模仿 TLS，不如直接用全世界最标准的真实 TLS 1.2 / 1.3 加密通道！**

Trojan 的握手与回落（Fallback）流程非常优雅：
1. 服务器像一台正规网站一样，绑定真实域名、申请正规 CA 签发的 TLS 证书，并监听标准 HTTPS 的 **443 端口**；
2. 客户端发起完全标准的 TLS 握手（在中间链路的眼里，它和 Chrome 打开一个普通 HTTPS 网站毫无二致）；
3. TLS 隧道建立后，合法客户端在首包里发送由预共享密码计算出的 SHA-224 哈希值 + 目标地址，服务端校验通过即静默接管并转发代理流量；
4. **核心护城河——真实回落（Fallback）**：如果外部主动探测程序（或者普通路人）直接用浏览器或探测脚本访问这个 443 端口，服务端发现首包里没有合法的密码哈希，不会直接断连报错，而是把请求无缝转交给后端挂着的真实 Nginx / Caddy 网页服务器，返回一个货真价实的正常网站页面！

**Trojan 的工程优势极其突出**：
- 没有 VMess 那种双重加密负担，全靠标准 TLS 完成加密，性能损耗低、吞吐高；
- 协议逻辑简单干净，既不挑客户端（Clash/Mihomo、V2RayN、Shadowrocket、Quantumult X、sing-box 全部原生完美支持），也不存在 VMess 那种 90 秒时间偏差就断连的娇气毛病（只要本地时间在证书有效期内即可）；
- 在 [BGP 公网中转](/routes/bgp-relay-vs-direct/) 与公网直连环境下，只要域名和证书维护得当，穿透力和长期可用性一直处于第一梯队。

**Trojan 的局限在哪里？**
一是运维部署必须准备域名、有效 TLS 证书和后端伪装站点（稍微增加了机场维护节点的工作量）；二是它底层依然跑在 TCP 之上，如果遇到跨国公网高丢包弱网，同样会受限于 TCP 队头阻塞与丢包降速（这正是后来基于 QUIC/UDP 的 Hysteria2 和 TUIC 崛起的背景）。

## 三、四大经典协议工程维度全景对比表

| 对比维度 | Shadowsocks (AEAD / SS-2022) | ShadowsocksR (SSR) | V2Ray (VMess + WS/gRPC + TLS) | Trojan (TCP + TLS) |
| --- | --- | --- | --- | --- |
| 2027 年协议状态 | **活跃主力**（专线首选） | **已淘汰**（不建议使用） | 成熟维护中（逐步向 VLESS 迁移） | **活跃主力**（中转/直连常青树） |
| 核心加密方式 | AEAD 对称加密 / SIP022 | 老旧流加密 + 自定义混淆 | UUID 认证 + 内层加密 + 外层 TLS | 直接复用标准 TLS 1.2 / 1.3 |
| 客户端/路由器 CPU 开销 | **极低**（软路由千兆友好） | 低 | 中等（叠加 TLS 时开销偏高） | **低**（无冗余双重加密） |
| 公网抗 DPI 与主动探测 | 裸连偏弱（SS-2022 显著增强） | 弱（混淆特征易暴露） | 较强（须配 WS/gRPC + TLS） | **强**（真实 TLS + 正常网站回落） |
| 专线 / BGP 中转适配度 | **极佳**（专线最优选） | 不推荐 | 良好（支持套 CDN 保活） | **极佳**（中转/专线通吃） |
| 对本地系统时间敏感度 | AEAD 低；**SS-2022 需同步** | 低 | **极高**（偏差超 90 秒即失败） | 低（仅需在证书有效期内） |
| 弱网高丢包恢复能力 | 一般（受限于 TCP） | 一般（受限于 TCP） | 一般（受限于 TCP） | 一般（受限于 TCP） |
| 现代客户端内核兼容性 | 全平台通吃（SS-2022 需新内核） | 新内核逐步边缘化 | 全平台通吃 | 全平台通吃 |

## 四、消费者实战指南：拿到混合协议订阅，到底该怎么选节点？

现在很多机场为了照顾不同地区宽带和不同设备，会在同一份订阅里同时下发 SS、Trojan、VMess 甚至 VLESS/Hysteria2 节点。普通消费者不需要懂密码学，记住下面四条“线路 × 协议”匹配铁律就行：

1. **如果你连的是内网专线或高质量 BGP 中转节点**：
   优先直接用服务商默认下发的 **Shadowsocks（AEAD / SS-2022）** 或 **Trojan**。它们开销最小、连接最稳，在手机端开一整天也不会让机身发热掉电。
2. **如果你身处公司内网、高校校园网、酒店 Wi-Fi 等严格防火墙环境**：
   企业防火墙常常封禁非常规端口或阻断 UDP 流量，但几乎永远放行 **TCP 443 端口（标准 HTTPS）**。此时走 443 端口的 **Trojan**、`VMess + WS/gRPC + TLS` 或 `VLESS + Reality` 往往是最稳妥的穿透方案。
3. **如果你在用老旧 OpenWrt 软路由或低功耗 ARM 设备**：
   优先检查设备是否支持 AES 硬件加速；在纯专线节点上优先选 `SS (chacha20-ietf-poly1305 / aes-128-gcm)` 或 `Trojan`，尽量避开既开外层 TLS 又开内层加密的沉重 VMess 组合，否则单核 CPU 跑满 100% 会把你家千兆宽带卡成 50 Mbps。
4. **如果你还在用好几年前装的老版 Clash / 老版 v2rayNG**：
   一旦机场升级到 `Shadowsocks 2022`（例如 `2022-blake3-aes-128-gcm`）或新协议，老内核会直接跳过这些节点甚至导入报错。请立刻按 [Windows 客户端教程](/clients/windows-clash-verge-rev-v2rayn/)、[macOS 客户端教程](/clients/macos-clash-mihomo-singbox/)、[iOS 客户端教程](/clients/ios-shadowrocket-quantumultx-stash/) 或 [Android 客户端教程](/clients/android-v2rayng-flclash/) 迁移到 **Mihomo（Clash.Meta）** 或 **sing-box** 现代内核。

顺便提醒一句：在挑机场品牌时，像 [2027年度机场推荐排行榜](/ranking/2027-airport-ranking/) 前列的 [光年梯](/brands/guangnianti/)（基础月付 ¥18/120G，用码 `GNT80` 折后 ¥14.40，另有 ¥89 年付小包与 ¥89/200G 不限时）、[极连云](/brands/jilianyun/)（基础月付 ¥18/100G，用码 `JLY888` 折后 ¥14.40，首推 ¥96/年每月 60G）、[快狸](/brands/kuaili/)（¥15/50G，用码 `kl888` 折后 ¥12）以及偏技术向、全兼容 Mihomo/sing-box 生态的 [边缘节点](/brands/bianyuanjiedian/)（极界·标准 ¥23.5/120G，用码 `xk808` 折后 ¥18.8），都已经全面覆盖主流标准订阅协议与现代多端客户端。消费者完全不必再为了某个单一协议名称去迁就小众老旧服务商。

### 4. 硬件加速与加密套件匹配：为什么软路由跑不满千兆？
很多家庭用户升级了千兆宽带和专线订阅，在台式电脑上能跑出极高速率，但一旦把代理部署到几百元的入门级 ARM 软路由或老旧路由器上，速度立刻卡死在 80–150 Mbps。这往往不是线路限速，而是**路由器的单核 CPU 被加解密算力打满了**。

排查和选型的核心逻辑非常直接：
- **带 AES-NI / ARMv8 Crypto 指令集的处理器**（如现代 Intel N100/N5105 软路由、Apple Silicon Mac、中高端安卓/iPhone）：跑 `aes-128-gcm`、`2022-blake3-aes-128-gcm` 或 Trojan 的 TLS AES-GCM 几乎不占 CPU，吞吐极高；
- **缺乏 AES 硬件指令集的低功耗老旧路由器（如部分 MIPS / 老 ARM 路由器）**：软件模拟 AES 会极度吃力，此时优先选择 `chacha20-ietf-poly1305` 或 `2022-blake3-chacha20-poly1305` 算法，性能通常会翻倍以上。
- 无论什么硬件，都尽量避免在低算力路由器上叠加运行“VMess 内层加密 + 外层 TLS + 庞大未编译正则规则集”，把重负载协议留给桌面端或升级到支持 Mihomo / sing-box 的现代软路由硬件。

## 五、工程级排错：经典 TCP 协议连不上时，四步精准定位

当你手里的 SS、VMess 或 Trojan 节点突然罢工时，别急着重启电脑或骂机场跑路，按这四个硬核步骤查一遍，绝大多数故障当场就能修好。

### 排错步骤 1：先查系统时间（专治 VMess 与 SS-2022 神秘失联）
VMess（偏差 > 90 秒）和 Shadowsocks 2022（带时间戳防重放窗口）对本地系统时钟极为敏感。双系统（Windows + Linux）切换后尤其容易出现时钟偏移。

```powershell
# Windows PowerShell（管理员权限）：查看时间同步状态并强制校准
w32tm /query /status
w32tm /resync
```

```bash
# Linux 终端：检查 NTP 时间同步状态
timedatectl status
```

macOS 用户打开“系统设置 → 通用 → 日期与时间”，把“自动设定日期与时间”关闭再重新打开即可强制校准。

### 排错步骤 2：核查 TCP 端口连通性与 TLS 握手状态
如果时间正常但节点依然超时，直接用命令行测一下节点服务器端口通不通，区分是“网络根本连不到入口”还是“协议认证失败”：

```powershell
# Windows PowerShell：测试节点入口服务器的 TCP 端口是否可达（以 443 为例）
Test-NetConnection -ComputerName <节点服务器域名或IP> -Port 443
```

```bash
# macOS / Linux：测试 TCP 连通性，并针对 Trojan/VMess+TLS 检查真实 TLS 握手证书
nc -zv -w 5 <节点服务器域名或IP> 443
openssl s_client -connect <节点服务器域名或IP>:443 -servername <节点SNI域名> </dev/null 2>&1 | head -n 20
```

- 如果 `TcpTestSucceeded : False` 或 `nc` 超时：说明本地到该入口 IP/端口的物理网络不通，大概率是入口 IP 维护更换、本地防火墙拦了该端口，或需要更新订阅拉取新地址（详见 [连接超时与订阅更新修复](/faq/connection-timeout-and-subscription-fix/)）。
- 如果端口通，但 `openssl` 报证书过期或域名不匹配：说明服务商该节点的 TLS 证书过期未续签，切到同机场其他节点并提交工单即可，**不要为了图省事全局打开 `skip-cert-verify: true`**（关闭证书校验会让你完全暴露在中间人劫持风险下）。

### 排错步骤 3：读懂客户端日志里的三类常见报错
打开 Clash Verge Rev / V2RayN / sing-box 的实时日志面板，盯住红色报错关键词：
- `unsupported cipher` / `unsupported proxy type`：客户端内核版本太老，不认识 `2022-blake3-aes-128-gcm` 或新字段，升级内核即可。
- `i/o timeout` / `connection reset by peer`：典型的链路阻断、端口超时或晚高峰严重丢包。尝试切换同机场其他入口、更换协议或排查本地网络。
- 日志显示 `connect` 全部成功，但浏览器一直转圈打不开网页：这根本不是协议问题，而是**本地 DNS 污染、Fake-IP 异常或浏览器 DoH 冲突**，请直接对照 [晚高峰卡顿与DNS故障排查](/faq/peak-hour-lag-and-dns-troubleshooting/) 处理。

### 排错步骤 4：检查是否误开“多重代理”或杀毒软件劫持
很多 Windows 用户在电脑里同时装了某些国产安全卫士、游戏加速器或公司 VPN，它们会修改系统代理或注入 HTTPS 流量扫描（MITM 根证书），直接把 Trojan 和 VMess+TLS 的握手特征破坏掉。排查时先彻底退出冲突的网络工具，再单独测试代理客户端。

## 六、总结：经典 TCP 协议在 2027 年的真实生态位

回头看 Shadowsocks、SSR、VMess 和 Trojan 走过的这十几年，你会发现技术淘汰的规律极其残酷又极其清晰：
- **SSR 与无 AEAD 的老旧 SS**：已经完成历史使命，彻底退出舞台；
- **VMess**：作为承前启后的功勋协议，靠着 `WS + TLS + CDN` 依然保有极强的保活价值，但在新建高并发节点中正逐步把接力棒交给更轻量的 VLESS；
- **Shadowsocks（AEAD / 2022）**：在 [IEPL / IPLC 专线](/routes/iepl-iplc-dedicated-lines/) 内网赛道里依然是效率之王，短期内无可替代；
- **Trojan**：凭借“真 TLS + 正常网站回落”的优雅设计，至今仍是公网中转与企业网穿透最让人省心的 TCP 基石之一。

如果你想知道 2027 年正在接管弱网提速与无域名伪装的下一代技术——**VLESS + Reality、Hysteria2、TUIC 以及 sing-box / Mihomo 双内核**到底强在哪里、又有哪些运营商 UDP QoS 坑，请立刻继续阅读姊妹篇：[VLESS、Hysteria2、TUIC与sing-box深度指南](/protocols/vless-hysteria2-tuic-singbox/)。
