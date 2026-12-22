---
title: "iOS机场客户端完全指南：Shadowrocket（小火箭）、Quantumult X与Stash选型与配置"
seoTitle: "Shadowrocket机场教程｜iOS小火箭、Quantumult X、Stash下载与配置｜2027机场推荐"
description: "全面解析iPhone与iPad主流代理客户端Shadowrocket（小火箭）、Quantumult X、Stash与sing-box的差异，提供外区App Store合规获取思路、订阅导入、分流配置与防断流排查。"
category: "客户端教程"
cluster: "clients"
primaryKeyword: "Shadowrocket机场"
secondaryKeywords:
  - "小火箭配置教程"
  - "iOS机场客户端"
  - "Quantumult X教程"
  - "Stash客户端"
intent: "informational"
publishedAt: "2026-12-22"
updatedAt: "2026-12-22"
author: "2027机场推荐编辑部"
dataSource: "Shadowrocket、Quantumult X、Stash、sing-box官方App Store说明与公开文档及编辑部整理"
answerFirst: "在iPhone和iPad上，Shadowrocket（小火箭）凭借亲民的价格、极简的订阅导入流程和几乎全覆盖的现代协议（VLESS Reality、Hysteria2、TUIC、SS-2022等），是绝大多数用户的首选；熟悉Clash YAML配置并想与macOS同步规则的推荐Stash；热衷于重写脚本与深度自定义分流的进阶用户可选Quantumult X；若追求免费开源则可使用外区App Store上架的sing-box（SFI）。"
featured: true
faq:
  - question: "为什么在中国大陆区App Store搜不到Shadowrocket（小火箭）？"
    answer: "根据地区上架政策，主流代理类客户端均未在中国大陆区App Store提供，需要在非大陆地区（如美区、港区、日区等）的Apple ID登录App Store后购买下载。请务必仅在App Store内切换账号下载，切勿在iPhone的“系统设置 → iCloud”中登录来源不明的共享账号，以免造成锁机或隐私泄露风险。"
  - question: "Shadowrocket、Quantumult X和Stash三个都需要买吗？"
    answer: "完全不需要，买一款适合自己的主力客户端即可。新手和日常使用买Shadowrocket就足够覆盖95%以上的需求；如果你已经在Windows或macOS深度使用Clash规则集，选Stash会更省心；只有需要玩MITM、重写脚本或自定义策略组的进阶玩家才值得额外入手Quantumult X。"
  - question: "小火箭（Shadowrocket）里的全局路由选“配置”还是“代理”？"
    answer: "日常使用强烈建议选择“配置”（即规则分流模式），国内网站直连、海外网站走代理，既省流量又不拖慢国内App；“代理”相当于全局强制走节点，仅在测试特定冷门站点或排查规则失效时临时切换。"
  - question: "iPhone锁屏后小火箭老是自动断开，或者切Wi-Fi/5G时卡住怎么办？"
    answer: "可以在Shadowrocket的“设置 → 按需连接”中开启按需连接（On Demand），系统会在网络环境切换或休眠唤醒时自动拉起VPN隧道；同时在“设置 → 订阅”中开启打开时自动更新，确保节点信息始终最新。"
relatedLinks:
  - label: "macOS客户端：Clash Verge Rev与sing-box教程"
    href: "/clients/macos-clash-mihomo-singbox/"
  - label: "安卓客户端：v2rayNG与FlClash教程"
    href: "/clients/android-v2rayng-flclash/"
  - label: "Netflix、Disney+与TikTok流媒体解锁指南"
    href: "/streaming/netflix-disney-youtube-tiktok-guide/"
  - label: "机场连接超时与DNS故障排查"
    href: "/faq/"
---

iPhone 和 iPad 的系统封闭性，决定了 iOS 端的代理体验与安卓完全不同：它没有繁琐的后台杀进程烦恼，依托苹果原生的 **Network Extension** 框架，只要配置得当，待机耗电和稳定性都非常出色；但前置门槛也同样明确——你必须通过非大陆区 App Store 获取正版客户端，并在几款知名付费工具里做出不踩坑的选择。

这篇指南结合 2027 年的协议演进与 iOS 使用习惯，横向对比 **Shadowrocket（小火箭）**、**Stash**、**Quantumult X** 与 **sing-box（SFI）**，并重点给出小火箭的完整落地配置教程。

## 一、iOS 主流机场客户端对比

| 客户端名称 | 收费模式（外区商店） | 协议支持（含现代新协议） | 订阅与规则体验 | 核心优势 | 推荐人群 |
| --- | --- | --- | --- | --- | --- |
| **Shadowrocket（小火箭）** | 一次性买断（低价档） | 极全（SS/2022、Trojan、VMess、VLESS Reality、Hy2、TUIC、WireGuard） | 支持通用订阅与一键扫码，自带基础分流配置 | 价格亲民、更新勤快、小白最易上手 | 绝大多数 iPhone/iPad 用户的首选 |
| **Stash** | 一次性买断（中价档） | 极全（紧跟 Mihomo/Clash 生态） | 原生支持 Clash YAML 订阅与规则集，支持 iCloud 同步 | 与桌面端 Clash/Mihomo 规则无缝一致 | 习惯 Clash 规则、追求双端同步的用户 |
| **Quantumult X（圈X）** | 一次性买断（中高价档） | 丰富（主流协议完备） | 需搭配分流与策略组配置，支持强大脚本与重写 | 界面精致、可玩性与自定义能力极高 | 愿意花时间折腾分流与重写脚本的进阶玩家 |
| **sing-box (SFI)** | 免费开源 | 极全（原生 sing-box 引擎） | 需机场提供 sing-box 订阅或自行转换 JSON | 零费用、轻量、现代协议性能优秀 | 熟悉 sing-box 配置的免费党与极客 |
| **Loon / Surge iOS** | 买断 / 高阶订阅 | 极全 | 高度可定制，专业网络工具 | 插件生态或抓包调试能力顶尖 | 重度专业玩家 |

> **账号安全红线**：切换外区 Apple ID 下载软件时，**只允许在 App Store 右上角头像处退出并登录**，绝对不要在手机 `设置` 顶部的 Apple 账户（iCloud）处登录任何来路不明的共享 ID，以防设备被远程锁定或个人照片、通讯录同步泄露。最稳妥的长期方式是自己注册一个专属的外区 Apple ID 并通过正规礼品卡购买正版软件。

## 二、Shadowrocket（小火箭）从零到精通配置教程

### 步骤 1：导入机场订阅链接
1. 打开机场官网用户面板，复制 **通用订阅链接**（或直接点击面板提供的“一键导入 Shadowrocket”按钮）。
2. 打开 Shadowrocket，点击首页右上角的 `+` 号：
   - **类型（Type）**：选择 `Subscribe`；
   - **URL**：粘贴刚才复制的订阅链接；
   - **备注（Remark）**：填写便于识别的机场名称；
   - 点击右上角 **完成**，软件会自动拉取并展示全部节点。

### 步骤 2：配置规则分流（关键一步）
许多新手装好小火箭后直接点连接，发现国内 App 也变慢、流量掉得飞快，原因就是没调好路由模式：
1. 在首页找到 **全局路由（Global Routing）**，点击并选择 **配置（Config）**。
2. 底部切换到 **配置（Config）** 标签页，确保当前激活的是默认配置（`default.conf`）或你信赖的规则配置文件。在“配置”模式下，中国大陆常见域名与 IP 会自动直连，海外域名自动走代理。
3. 如果需要针对 AI 工具（如 ChatGPT、Claude）或流媒体（如 Netflix、Disney+）做细粒度分流，可以在配置中启用对应策略或直接切换至支持地区节点。

### 步骤 3：连通性测试与开启连接
1. 回到 **首页**，点击 **连通性测试（Connectivity Test）**。建议先在 `设置 → 延迟测试方法` 中将测速方式设为 **CONNECT**（真实连接测试，避免纯 ICMP Ping 失真）。
2. 挑选一个响应正常、延迟较低的节点点击选中（左侧出现橙色/蓝色圆点）。
3. 打开顶部的主开关。首次连接时，iOS 会提示“Shadowrocket 想添加 VPN 配置”，点击 **允许** 并通过 Face ID / Touch ID 验证。

### 步骤 4：三个提升幸福感的进阶设置
进入底部 **设置（Settings）**：
- **订阅 → 打开时更新**：开启后每次打开小火箭都会自动同步机场最新节点与入口 IP，避免节点过期失效。
- **按需连接（On Demand）**：开启后，当你从家里的 Wi-Fi 走到室外切到 5G 蜂窝网络时，系统会自动重建隧道，不再需要手动开关。
- **UDP 转发**：如需使用 Hysteria2、TUIC、语音通话或联机游戏，确保 **UDP 转发** 保持开启状态。

## 三、Stash 与 Quantumult X 简明上手要点

### 1. Stash（Clash 用户的 iOS 最佳搭档）
- 直接复制机场的 **Clash 订阅链接**；
- 打开 Stash → 点击首页 **配置文件** → 选择 **从 URL 下载** 并粘贴链接；
- 激活配置文件后，将出站模式设为 **规则模式**，开启顶部主开关即可直接沿用机场现成的策略组（如 AI、流媒体、自动选择、故障转移等），几乎零额外学习成本。

### 2. Quantumult X（圈X）
- 进入底部右下角“风车”设置页 → 在 **节点（节点资源）** 中添加机场的 Quantumult X 专用订阅链接；
- 在 **分流（分流规则）** 与 **策略组** 中按需配置规则（多数主流机场面板都会直接提供一键导入圈X配置或现成模板）；
- 点击主界面右上角彩色开关并选择 **分流模式** 启动。

## 四、iOS 端常见问题排查清单

1. **连上小火箭后，Safari 网页打不开但 App 正常（或反之）**：
   - 检查是否开启了 **iCloud 专用代理**（`设置 → Apple 账户 → iCloud → 专用代理`），建议关闭以防与本地 VPN 路由冲突。
   - 检查“全局路由”是否误选了“直连”或“场景”。
2. **订阅更新失败，提示无法解析主机或超时**：
   - 先临时关闭小火箭顶部主开关，用本地网络重试更新订阅；若依然失败，在机场官网获取备用订阅域名，或检查套餐是否到期，更多步骤参考 [故障排查手册](/faq/)。
3. **小火箭节点列表里看不到机场宣传的 Hysteria2 / VLESS 节点**：
   - 检查 App Store 中 Shadowrocket 是否已更新到最新版本；部分老旧版本不支持最新协议字段。
4. **开启连接后耗电明显增加**：
   - 检查是否误选了频繁断连重连的不稳定直连节点，或开启了高频率的后台测速；切换至稳定的 [BGP 中转](/routes/bgp-relay-vs-direct/) 或 [IEPL 专线](/routes/iepl-iplc-dedicated-lines/) 节点通常能显著改善移动端续航。
5. **ChatGPT / Gemini / TikTok App 提示地区受限**：
   - 切勿使用香港节点访问上述服务；先切换至美国、日本或新加坡的纯净节点，再彻底上滑杀掉目标 App 后台后重新打开。

选好并配妥 iOS 客户端，配合桌面端的 [Windows 客户端教程](/clients/windows-clash-verge-rev-v2rayn/) 或 [macOS 客户端教程](/clients/macos-clash-mihomo-singbox/)，你的全设备网络环境就基本成型了。
