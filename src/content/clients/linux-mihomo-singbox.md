---
title: "Linux机场客户端与无头服务器配置指南：Mihomo、sing-box与systemd持久化实战"
seoTitle: "Linux机场客户端教程｜Ubuntu/Debian/Arch部署Mihomo、sing-box与Clash Verge Rev｜2027机场推荐"
description: "覆盖Linux桌面发行版与无头服务器（Ubuntu/Debian/Fedora/Arch）的2027年代理配置实战手册，详解Clash Verge Rev图形版、Mihomo与sing-box原生二进制部署、systemd持久化与自动更新、geosite/geoip规则分流、TUN与本地端口取舍、DNS fake-ip、Docker/APT/Git代理及安全排错。"
category: "客户端教程"
cluster: "clients"
primaryKeyword: "Linux机场客户端"
secondaryKeywords:
  - "Linux Mihomo教程"
  - "Linux sing-box配置"
  - "Ubuntu机场客户端"
  - "Linux终端代理设置"
  - "systemd代理服务"
intent: "informational"
publishedAt: "2026-12-22"
updatedAt: "2026-12-22"
author: "2027机场推荐编辑部"
dataSource: "Mihomo、sing-box、Clash Verge Rev官方Linux发行说明与systemd规范及编辑部整理"
answerFirst: "在Linux桌面发行版（Ubuntu、Debian、Fedora、Arch等）上，日常首选Clash Verge Rev（.deb/.rpm/AppImage）或FlClash即可获得与Windows/macOS一致的图形分流体验；而在无图形界面的Linux服务器、开发机或树莓派上，最稳妥可控的方案是直接部署Mihomo或sing-box原生二进制内核，配合systemd守护进程与仅监听127.0.0.1的Web控制口（通过SSH端口转发管理），再通过按需环境变量或谨慎配置的TUN虚拟网卡接管流量。"
featured: false
faq:
  - question: "Linux无头服务器（没有图形界面）怎么直观选节点、测速和看实时日志？"
    answer: "在Mihomo或sing-box配置中开启External Controller（例如仅监听 `127.0.0.1:9090` 并配置 `secret` 密钥），然后在自己本地电脑终端执行SSH本地端口转发（`ssh -N -L 9090:127.0.0.1:9090 user@服务器IP`），随后在本机浏览器打开Metacubexd等Web面板连接 `http://127.0.0.1:9090`，就能像桌面软件一样点选节点、测速和查连接日志，完全无需把控制口暴露到公网。"
  - question: "在远程SSH连接的Linux服务器上开启全局TUN模式有什么风险？"
    answer: "远程服务器一旦开启配置不当的TUN模式，如果默认路由接管、策略路由或SSH入口流量回程未正确放行，会导致你当前的SSH连接瞬间失联且无法重连。因此生产服务器或云主机强烈建议优先采用“本地混合端口（7890）＋按需环境变量 / Docker独立代理”的方案；仅在有物理控制台（或充分验证了策略路由放行）的本机/内网开发机上再开启TUN。"
  - question: "WSL2（Windows Subsystem for Linux）需要在Linux里面单独装一套Mihomo或sing-box吗？"
    answer: "新版Windows 11的WSL2通常不需要。只要在Windows用户目录的 `.wslconfig` 中启用 `networkingMode=mirrored`、`dnsTunneling=true` 与 `autoProxy=true` 并重启WSL2，Linux子系统就能直接复用Windows宿主机的代理与TUN网络，省去在子系统里重复维护订阅的麻烦。"
  - question: "如何在Linux无头服务器上定期自动更新机场订阅，又不怕拉到损坏文件把服务搞挂？"
    answer: "编写一个带安全校验的Shell更新脚本：先用 `curl` 把最新订阅下载到临时文件，再调用 `mihomo -t`（或 `sing-box check`）做语法和字段校验，确认返回成功后再原子替换正式配置文件并执行 `systemctl restart`，最后交给 `systemd timer` 或 `crontab` 定时运行，避免坏订阅直接冲垮线上代理。"
relatedLinks:
  - label: "新一代协议：VLESS、Hysteria2与sing-box指南"
    href: "/protocols/vless-hysteria2-tuic-singbox/"
  - label: "Windows客户端：Clash Verge Rev与v2rayN教程"
    href: "/clients/windows-clash-verge-rev-v2rayn/"
  - label: "Claude与Codex开发终端代理配置"
    href: "/ai/claude-codex-network-guide/"
  - label: "连接超时与订阅失效修复指南"
    href: "/faq/connection-timeout-and-subscription-fix/"
---

在 Linux 世界里，谈“装个机场客户端”从来不是一刀切的事。用 Ubuntu / Arch / Fedora 当日常主力桌面的用户，希望点两下鼠标就能像在 Windows 或 macOS 上一样切节点、看流量；而每天挂在远程 SSH 里写代码、拉 Docker 镜像、跑 Python 模型权重或调 Claude Code / Codex CLI 的开发者，最想要的是一个安静跑在 `systemd` 后台、内存只有几十兆、绝对不会把服务器原有路由表和 SSH 会话搞失联的纯二进制内核。

这篇指南把 Linux 场景彻底拆成**桌面图形端**与**无头命令行/服务器端**两条实战路线，完整覆盖 **Clash Verge Rev**、**Mihomo（Clash.Meta）** 与 **sing-box** 的规范安装、安全校验、订阅导入与自动热更新、`geosite`/`geoip` 二进制规则集分流、本地端口与 TUN 模式的边界、DNS `fake-ip` 与 `systemd-resolved` 冲突化解、APT / Git / Docker / systemd 代理配置，以及服务器安全红线与排错清单。

如果你正准备为开发机挑选一套稳定、支持现代协议的订阅，可以先参考 [2027年度机场推荐总榜](/ranking/2027-airport-ranking/) 或 [边缘节点评测](/reviews/bianyuanjiedian-review/)（偏技术向、用码 `xk808` 享普通月/年付 8 折，极界·标准折后 ¥18.8/120G）。像 [光年梯](/reviews/guangnianti-review/)（用码 `GNT80` 折后 ¥14.4/120G，另提供 ¥89/200G 不限时流量包非常适合低频开发机）、[极连云](/reviews/jilianyun-review/)（¥96/年每月 60G 限时年付，或用码 `JLY888` 享 8 折）等服务商，都直接提供标准 Clash YAML 订阅，拿 `curl` 一行就能拉进 Linux 跑起来。

---

## 一、2027 年 Linux 主流客户端与内核方案选型

| 方案名称 | 运行形态 | 底层内核 | 适用环境 | 核心优势 | 需要注意的现实限制 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Clash Verge Rev** | GUI 图形客户端 | Mihomo | Ubuntu / Debian / Fedora / Arch 桌面版 | 官方提供 `.deb` / `.rpm` / `AppImage`，自带 Service Mode 与可视化覆写 | 依赖桌面环境（X11/Wayland），不适合纯终端无头机 |
| **FlClash** | GUI 图形客户端 | Mihomo | 主流 Linux 桌面发行版 | Flutter 现代 UI，和 Windows/macOS/Android 体验一致 | 依赖图形桌面环境 |
| **Mihomo 原生二进制** | CLI 守护进程 | Mihomo | 无头服务器、内网开发机、树莓派、旁路由 | 直接吃所有机场现成的 Clash YAML 订阅，配合 Web UI 管理极方便 | 需手写 `systemd` 服务与安全订阅更新脚本 |
| **sing-box 原生二进制** | CLI 守护进程 | sing-box | 无头服务器、容器宿主机、高性能软路由 | 官方提供 APT/RPM 仓库与原生 `systemd` 单元，内存控制与协议性能顶尖 | 原生配置为 JSON，若机场只提供 Clash YAML 需转换或自建配置 |

### 一眼做决定
* **带 GNOME / KDE 桌面的笔记本或工作站**：直接装 **Clash Verge Rev**，上手逻辑和 [Windows 客户端教程](/clients/windows-clash-verge-rev-v2rayn/)、[macOS 客户端教程](/clients/macos-clash-mihomo-singbox/) 完全一致。
* **纯命令行开发机、实验室 GPU 服务器、树莓派**：机场给的是 Clash 订阅就部署 **Mihomo**；如果熟悉 JSON 配置或机场原生支持 sing-box 订阅，直接上 **sing-box**。

---

## 二、桌面端方案：Ubuntu / Debian / Fedora / Arch 图形化部署

如果你日常用 Linux 桌面版办公和写代码，装 **Clash Verge Rev** 是最省时间的路径：

1. 前往官方 GitHub Releases（`clash-verge-rev/clash-verge-rev`），按系统下载安装包并校验 SHA256（`sha256sum 文件名`）：
   * **Ubuntu / Debian / Linux Mint**：下载 `amd64.deb`（ARM 设备选 `arm64.deb`），执行：
     ```bash
     sudo apt update
     sudo apt install ./Clash.Verge_*_amd64.deb
     ```
   * **Fedora / Rocky / RHEL**：下载 `x86_64.rpm`，执行：
     ```bash
     sudo dnf install ./Clash.Verge-*.x86_64.rpm
     ```
   * **Arch Linux / Manjaro**：通过 AUR 安装活跃维护的 `clash-verge-rev-bin` 包。
   * **通用发行版**：下载 `.AppImage`，执行 `chmod +x Clash.Verge_*.AppImage` 运行（Ubuntu 24.04+ 如遇 FUSE 依赖提示，按需安装 `libfuse2t64`）。
2. 启动后切到左侧 **订阅（Profiles）**，粘贴机场的 Clash 订阅链接点击导入并高亮选中；切到 **代理（Proxies）** 确认处于 **规则（Rule）** 模式。
3. **系统代理 vs TUN**：
   * 仅浏览器和桌面软件联网，打开 **系统代理**（GNOME/KDE 会自动写入桌面环境代理）；
   * 若需要接管所有终端、IDE 插件、Docker 和不支持系统代理的软件，在设置里安装 **服务模式（Service Mode）** 后开启 **TUN 模式**。

---

## 三、命令行/服务器端方案：Mihomo + systemd 规范持久化实战

对于没有图形界面的 Linux 开发机或服务器，手把手按下面五步部署 **Mihomo**，既稳又干净。

### 步骤 1：确认架构并安装 Mihomo 二进制
先查清机器 CPU 架构，再前往 Mihomo 官方 GitHub Releases（`MetaCubeX/mihomo`）下载对应 `linux-amd64` 或 `linux-arm64` 的 `.gz` 压缩包（现代 x86_64 CPU 通常优先选 `mihomo-linux-amd64-compatible` 以获得最佳指令集兼容性）：

```bash
# 查看 CPU 架构（x86_64 -> amd64；aarch64 -> arm64）
uname -m

# 创建配置目录与数据目录
sudo mkdir -p /etc/mihomo /etc/mihomo/ruleset

# 解压并安装到系统路径（替换为实际下载的文件名）
gunzip mihomo-linux-amd64-compatible-*.gz
sudo mv mihomo-linux-amd64-compatible-* /usr/local/bin/mihomo
sudo chmod +x /usr/local/bin/mihomo

# 验证版本
mihomo -v
```

### 步骤 2：安全拉取订阅与校对核心监听参数
用 `curl` 拉取机场的 Clash YAML 订阅。**注意两个常见坑**：第一，订阅 URL 里常含 `&`、`?` 等特殊字符，必须用双引号包裹；第二，很多机场面板会根据 HTTP `User-Agent` 判断是否返回 Clash 格式，务必带上标准 Clash UA：

```bash
# 首次拉取订阅配置（将 URL 替换为你自己的机场 Clash 订阅链接）
sudo curl -fsSL -A "clash-verge/v2.0.0" -o /etc/mihomo/config.yaml "你的机场Clash订阅链接"

# 检查前 30 行确认下载的是合法 YAML 而不是 HTML 报错页
head -n 30 /etc/mihomo/config.yaml
```

检查并确保 `/etc/mihomo/config.yaml` 顶部的基础监听与安全字段符合服务器规范（**严禁把 `external-controller` 绑定到 `0.0.0.0` 且不设密码**）：

```yaml
# /etc/mihomo/config.yaml 顶部核心安全与基础配置示例
mixed-port: 7890
allow-lan: false
bind-address: 127.0.0.1
mode: rule
log-level: info
ipv6: false

# 仅监听本地回环 + 强随机密钥，杜绝公网未授权访问风险
external-controller: 127.0.0.1:9090
secret: "请替换为你的高强度随机字符串"

# 启用高性能二进制规则集与标准 DNS（按需启用）
dns:
  enable: true
  listen: 127.0.0.1:1053
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "+.ntp.org"
    - "time.*.com"
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
```

在交给 `systemd` 运行前，**必须先用 `-t` 参数做语法与完整性测试**：

```bash
sudo /usr/local/bin/mihomo -t -d /etc/mihomo
```

终端输出 `configuration file /etc/mihomo/config.yaml test is successful` 才说明配置无误。

### 步骤 3：配置 systemd 守护进程（最小权限 + 开机自启）
为了让服务更安全，建议创建专用低权限系统用户（如果只开本地 7890 端口代理而不开 TUN，完全无需 root 运行；若需要开 TUN，则需赋予 `CAP_NET_ADMIN` 能力）：

```bash
# 创建无登录 Shell 的专用系统用户并授权配置目录
sudo useradd --system --no-create-home --shell /usr/sbin/nologin mihomo
sudo chown -R mihomo:mihomo /etc/mihomo
```

创建 `/etc/systemd/system/mihomo.service`：

```ini
[Unit]
Description=Mihomo Proxy Daemon
Documentation=https://wiki.metacubex.one/
After=network-online.target nss-lookup.target
Wants=network-online.target

[Service]
Type=simple
User=mihomo
Group=mihomo
# 若未来需要开启 TUN 模式，取消下面两行注释以授予网卡能力而非直接跑 root
# AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE CAP_NET_RAW
# CapabilityBoundingSet=CAP_NET_ADMIN CAP_NET_BIND_SERVICE CAP_NET_RAW
ExecStart=/usr/local/bin/mihomo -d /etc/mihomo
ExecReload=/bin/kill -HUP $MAINPID
Restart=on-failure
RestartSec=5s
LimitNOFILE=1048576

[Install]
WantedBy=multi-user.target
```

重载并启动服务：

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now mihomo
sudo systemctl status mihomo
# 查看实时日志排错
sudo journalctl -u mihomo -n 50 --no-pager
```

### 步骤 4：通过 SSH 端口转发安全使用 Web 控制面板
不需要在服务器防火墙开放 9090 端口，更不要把管理端口裸奔在公网上。在**你自己本地电脑**的终端执行：

```bash
ssh -N -L 9090:127.0.0.1:9090 你的用户名@你的Linux服务器IP
```

保持该窗口运行，然后在本地电脑浏览器打开在线开源面板（如 `metacubexd` 或 `yacd`），后端地址填 `http://127.0.0.1:9090`，Secret 填你刚才设的随机密钥。连接成功后，就能可视化切换节点、一键测速、查看实时规则命中与流量统计。

### 步骤 5：带校验的安全自动更新脚本（防止坏订阅搞挂服务）
直接用 `curl` 覆盖 `/etc/mihomo/config.yaml` 非常危险——万一某天机场面板维护返回了 502 HTML 页面，你的代理服务就会瞬间崩溃。正确的生产级写法是**“先下到临时文件 → 校验通过 → 备份旧版 → 原子替换 → 重载服务”**：

```bash
#!/usr/bin/env bash
set -euo pipefail

SUB_URL="你的机场Clash订阅链接"
WORK_DIR="/etc/mihomo"
TMP_CFG="/tmp/mihomo_sub_new.yaml"

# 1. 下载到临时文件（若本机已跑代理，可按需加上 -x http://127.0.0.1:7890）
curl -fsSL --max-time 20 -A "clash-verge/v2.0.0" -o "$TMP_CFG" "$SUB_URL"

# 2. 用 mihomo -t 校验语法是否合法，不合法直接中止
/usr/local/bin/mihomo -t -d "$WORK_DIR" -f "$TMP_CFG"

# 3. 备份旧配置并原子替换
cp "$WORK_DIR/config.yaml" "$WORK_DIR/config.yaml.bak"
install -o mihomo -g mihomo -m 640 "$TMP_CFG" "$WORK_DIR/config.yaml"
rm -f "$TMP_CFG"

# 4. 重启服务生效
systemctl restart mihomo
echo "[$(date)] Mihomo 订阅校验通过并已更新重启。"
```

把这个脚本保存为 `/usr/local/sbin/update-mihomo-sub.sh`（注意 `chmod 700`，仅 root 可读以防订阅 URL 泄露给其他本地用户），再通过 `sudo crontab -e` 加入每周定时任务（如每周日凌晨 4 点更新）即可。

---

## 四、sing-box 原生 Linux 部署与规则集配置要点

如果你偏向极简统一的现代内核，或者在容器宿主机、低内存 ARM 设备上追求极致轻量化，**sing-box** 官方对 Linux 的打包支持堪称典范。

### 1. 安装与服务校验
你可以直接按照官方仓库说明通过 APT（Debian/Ubuntu）或 DNF（Fedora）安装 `sing-box` 包，安装包会自动创建 `/etc/sing-box/config.json` 与标准的 `sing-box.service`：

```bash
# 检查配置语法是否完全合法
sing-box check -c /etc/sing-box/config.json

# 启用并启动守护进程
sudo systemctl enable --now sing-box
sudo systemctl status sing-box
```

### 2. 无头服务器推荐的 sing-box 混合端口 + 规则集片段（JSON）
在远程服务器上，只开放本地 `127.0.0.1:7890` 的 `mixed` 入站，搭配二进制 `.srs` 规则集（`geosite-cn` / `geoip-cn`），既安全又极省内存：

```json
{
  "log": { "level": "info", "timestamp": true },
  "dns": {
    "servers": [
      { "tag": "dns_direct", "address": "https://223.5.5.5/dns-query", "detour": "Direct" },
      { "tag": "dns_proxy", "address": "https://1.1.1.1/dns-query", "detour": "Proxy" }
    ],
    "rules": [
      { "rule_set": ["geosite-cn"], "server": "dns_direct" }
    ],
    "final": "dns_proxy"
  },
  "inbounds": [
    {
      "type": "mixed",
      "tag": "mixed-in",
      "listen": "127.0.0.1",
      "listen_port": 7890,
      "sniff": true
    }
  ],
  "route": {
    "rules": [
      { "ip_is_private": true, "outbound": "Direct" },
      { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "Direct" }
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
      }
    ],
    "final": "Proxy"
  }
}
```

关于 sing-box 对 VLESS Reality、Hysteria2 和 TUIC 的原生特性解析，详见 [VLESS、Hysteria2 与 sing-box 协议指南](/protocols/vless-hysteria2-tuic-singbox/)。

---

## 五、Linux 开发者全栈代理配置：Shell、APT、Git、Python 与 Docker

在服务器上最稳妥的哲学是**“按需代理、边界清晰”**——不要动不动就给生产机开全局 TUN，而是让需要出海的工具精准走 `127.0.0.1:7890`，内网数据库、监控、国内镜像源全部保持直连。

### 1. Bash / Zsh 快捷开关（覆盖 curl、wget、pip、uv、npm、Claude/Codex CLI）
写入 `~/.bashrc` 或 `~/.zshrc`：

```bash
proxy_on() {
  export http_proxy="http://127.0.0.1:7890"
  export https_proxy="http://127.0.0.1:7890"
  export all_proxy="socks5://127.0.0.1:7890"
  export HTTP_PROXY="$http_proxy"
  export HTTPS_PROXY="$https_proxy"
  export ALL_PROXY="$all_proxy"
  export no_proxy="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
  export NO_PROXY="$no_proxy"
  echo "Shell 代理已开启 -> 127.0.0.1:7890"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY no_proxy NO_PROXY
  echo "Shell 代理已关闭"
}
```

如果你在 Linux 开发机上运行 AI 编程代理工具（如 Claude Code、Codex CLI、OpenAI SDK），建议搭配阅读 [Claude 与 Codex 开发终端代理配置](/ai/claude-codex-network-guide/) 与 [ChatGPT 与 OpenAI 网络指南](/ai/chatgpt-openai-network-guide/)，避免节点地区不支持导致 API 返回 403。

### 2. 解决 `sudo apt update` 不走代理
`sudo` 出于安全考虑默认会清空用户的 `http_proxy` 环境变量，所以开了 `proxy_on` 后直接敲 `sudo apt update` 依然是直连。两种优雅解法：
* **临时使用**：`sudo -E apt update`（`-E` 保留当前用户环境变量）；
* **持久化配置**：创建 `/etc/apt/apt.conf.d/99proxy`（注意仅在需要代理拉海外源时配置，国内清华/阿里镜像源无需代理）：
  ```text
  Acquire::http::Proxy "http://127.0.0.1:7890";
  Acquire::https::Proxy "http://127.0.0.1:7890";
  ```

### 3. Docker 守护进程拉取镜像代理（systemd drop-in）
`docker pull` 是由后台 `dockerd` 进程发起的，完全不读取你的终端环境变量。必须给 `docker.service` 单独加 systemd 覆盖文件：

```bash
sudo mkdir -p /etc/systemd/system/docker.service.d
sudo tee /etc/systemd/system/docker.service.d/http-proxy.conf <<'EOF'
[Service]
Environment="HTTP_PROXY=http://127.0.0.1:7890"
Environment="HTTPS_PROXY=http://127.0.0.1:7890"
Environment="NO_PROXY=localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
EOF

sudo systemctl daemon-reload
sudo systemctl restart docker
# 验证配置已加载
sudo systemctl show --property=Environment docker
```

> **注意区分**：上面的配置只影响宿主机 `docker pull` 拉取镜像；如果你希望**容器内部**运行时也能访问海外 API，可在 `docker run` 时传入 `--network host` 并配合 `-e HTTPS_PROXY=http://127.0.0.1:7890`，或者在 Mihomo 里谨慎放行 `docker0` 网桥 IP。

### 4. Git 仅针对 GitHub 走代理（不影响公司内网 GitLab）
```bash
git config --global http.https://github.com.proxy http://127.0.0.1:7890
git config --global https.https://github.com.proxy http://127.0.0.1:7890
```

---

## 六、Linux 内存优化、TUN 注意事项与服务器安全红线

### 1. 压低内存占用与避免连接数打满
* **放开文件描述符限制**：在 `systemd` 单元里保留 `LimitNOFILE=1048576`（或至少 `65536`），防止高并发拉取依赖或跑爬虫时触发 `too many open files`。
* **使用 `.mrs` / `.srs` 二进制规则集**：在 1GB 或 2GB 内存的小型开发机/树莓派上，把传统文本规则换成二进制规则集能立竿见影地减少常驻内存与启动耗时。
* **切忌在无头机里保留高频并发 `url-test`**：间隔设为 `300` 秒以上或直接用手动选择组（`select`），省流量也省 CPU。

### 2. 如果必须在内网 Linux 机器上开 TUN，避开这两个大坑
1. **`systemd-resolved` 占用 53 端口冲突**：Ubuntu / Debian 新版默认由 `systemd-resolved` 监听 `127.0.0.53:53`。不要强行让 Mihomo 监听 `0.0.0.0:53` 去抢端口，而是让 Mihomo 的 DNS 监听在 `127.0.0.1:1053`，依靠 TUN 的 `dns-hijack: [any:53]` 透明劫持解析请求即可和平共处。
2. **远程 SSH 机开 TUN 前务必先配 `auto-detect-interface: true` 并验证内网/管理网段排除**（`route-exclude-address`），最好在具备带外控制台（VNC / 物理键盘）的环境下测试，避免一次手误把 SSH 锁死在外面。

### 3. 四条服务器安全红线
1. **`allow-lan: false` 与 `bind-address: 127.0.0.1`**：绝对不要把代理端口（7890）和控制端口（9090）直接暴露在公网 IP 上！公网扫描器几分钟内就会扫到你的开放代理，轻则把你机场流量一夜刷空，重则被人拿来做恶意跳板引发合规风险。
2. **配置文件权限最小化**：`/etc/mihomo/config.yaml` 与自动更新脚本里包含机场订阅 Token 和节点密码，权限应设为 `640` 或 `600`，避免同机其他普通用户 `cat` 读取。
3. **验证内核下载来源**：只从官方 GitHub Releases 或官方软件源拉取二进制文件，拒绝来源不明的一键安装脚本。
4. **切勿把包含订阅链接的配置提交到 Git 仓库**：团队共享配置模板时，把订阅 URL 和 `secret` 抽成环境变量或 `.gitignore` 忽略文件。

---

## 七、Linux 高频故障排查清单

1. **`systemctl status mihomo` 报错 `bind: address already in use`**
   * 说明 `7890` 或 `9090` 端口已被占用。执行 `sudo ss -tulnp | grep -E '7890|9090'` 找到占用进程，要么停掉旧进程，要么在 `config.yaml` 中换一个未占用端口。
2. **`curl` 测试返回 `TLS handshake timeout` 或 `Connection reset by peer`**
   * 先用 `date` 检查服务器系统时间（若时间偏差大，执行 `sudo timedatectl set-ntp true` 同步 NTP）；再确认所选节点本身未超时，具体排错步骤见 [连接超时与订阅失效修复指南](/faq/connection-timeout-and-subscription-fix/) 与 [晚高峰卡顿与 DNS 排查手册](/faq/peak-hour-lag-and-dns-troubleshooting/)。
3. **订阅拉下来是空的或者启动报 YAML 解析失败**
   * 检查 `curl` 是否忘记加 `-L`（跟随 301/302 重定向）或 `-A "clash-verge/v2.0.0"`；用 `head -n 20 /etc/mihomo/config.yaml` 确认内容不是机场官网的 403/502 网页代码。
4. **Docker 拉镜像依然超时，但宿主机 `curl` 正常**
   * 检查 `sudo systemctl show --property=Environment docker` 是否真的输出了 `HTTPS_PROXY`；确认修改 drop-in 文件后执行过 `daemon-reload` 和 `restart docker`。

把 Linux 桌面端或无头服务器调顺后，你的主力开发工作流就已经完全打通。如果你平时在多系统之间切换，也可以顺路参考 [Windows 客户端教程](/clients/windows-clash-verge-rev-v2rayn/)、[macOS 客户端教程](/clients/macos-clash-mihomo-singbox/) 与 [新手购买与挑选机场全流程指南](/guides/what-is-airport-and-buying-guide/)，让所有终端保持统一的使用习惯。
