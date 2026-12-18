# 手机伴侣（dsh-mobile-companion）

![预览](docs/preview.svg)

DeepSeek Harness 的 **iPhone 伴侣插件**：把 Harness 自带 Web UI 变成可安装的 HTTPS PWA，并补齐手机访问所需的固定入口、扫码/配对登录、Web Push 通知、ZCode 桌面只读页、ZCode 官方远程入口和保持 Mac 唤醒；支持在手机上创建 ZCode CLI 任务、查看实时输出并审批权限（当前 ZCode host-managed 授权限制下暂不可用，详见下文）。

> **它不是独立的 iOS 原生 App。** 手机端直接复用 DeepSeek Harness 自带的 Web UI（安装到主屏幕后以 PWA 运行），本仓库提供的是 DSH 插件和配套部署配置。没有 App Store 上架、没有 Apple 开发者账号，也不需要另写一套手机聊天界面。

## 目录

- [功能](#功能)
- [架构](#架构)
- [环境要求](#环境要求)
- [安装](#安装)
- [公网 HTTPS 部署](#公网-https-部署)
- [iPhone 验收步骤](#iphone-验收步骤)
- [ZCode 配置](#zcode-配置)
- [安全与隐私](#安全与隐私)
- [验收状态与限制](#验收状态与限制)
- [卸载与回滚](#卸载与回滚)
- [开发与测试](#开发与测试)
- [实现说明与致谢](#实现说明与致谢)
- [许可证](#许可证)

## 功能

- **设置 → 手机访问**：显示 DSH 当前公网地址和可用性、生成登录二维码、处理配对请求、开关 Web Push、配置保持唤醒和 ZCode 官方 remote 链接。
- **手机端完整 DSH 能力**：在手机上打开并登录后获得 owner 权限，能查看会话、发消息、处理审批、停止任务，与桌面 Harness 基本一致。
- **Web Push 系统通知**：Harness 会话和 ZCode 手机任务的状态变化可推送；通知包含会话/任务标题、事件类型、id 和时间，不包含消息正文。支持通知总开关和设备级开关。
- **ZCode 桌面会话（只读）**：在 Harness 侧边栏的 ZCode 页面只读查看 ZCode 桌面会话列表和对话，页面可见时约 2 秒轮询；不写 ZCode 数据库。
- **ZCode 官方远程控制入口**：在 ZCode 页显示官方 remote 的打开按钮和二维码；链接由 ZCode Desktop 生成并粘贴到手机访问设置，实际输入、附件和审批在 ZCode 官方 remote 中完成。
- **ZCode 手机任务（当前受限）**：手机新建 ZCode CLI 任务、查看消息、追加消息、停止、权限审批、用户输入卡；因 ZCode 账号运行时授权限制暂不可用，见[验收状态与限制](#验收状态与限制)。
- **保持唤醒**：使用 macOS `caffeinate` 避免 Mac 在服务期间空闲休眠。
- **固定回环桥**：在 Mac 本机监听 `127.0.0.1:17861`，手机流量经 HTTPS 隧道进入；所有 `/mobile/api/*` 需要 owner 鉴权，未认证返回 401，非 owner 返回 403。

## 架构

```text
iPhone Safari / PWA
        │  https://dsh.example.com
        ▼
公网入口（二选一）
  A. 自建：nginx TLS 终止 ── SSH 反向隧道 ──┐
  B. 备选：Cloudflare named tunnel ─────────┤
                                             ▼
                           Mac 本机 127.0.0.1:17861
                           dsh-mobile-companion 固定回环桥
                                             │
                    ┌────────────────────────┼───────────────────────┐
                    ▼                        ▼                       ▼
             DSH Web/API 与        ZCode 只读 SQLite 读取        Web Push 状态
             owner 鉴权            与 ZCode app-server          与 caffeinate
```

- 手机端不需要安装任何 npm 包，直接加载 DSH 自己的 Web 前端；Service Worker、PWA manifest 和 Web Push 在 HTTPS 来源启用。
- 插件 Host 端只在 `127.0.0.1:17861` 上提供桥接、静态 Service Worker、鉴权后的手机 API、ZCode 只读读取、任务管理、通知和电源状态；不改变 DSH 自身的监听地址。
- 公网配置只替换 DSH 的 `web-runtime.publicUrl` 和 `connection.trustedHosts`，让手机来源被信任；桌面端本机访问保持不变。

## 环境要求

- macOS。
- DeepSeek Harness `0.3.0-rc.2` 或兼容的 `0.3.x`（插件声明 `engines.dsh`）。
- 使用 ZCode 功能时：ZCode Desktop / CLI 已安装；手机任务需要先完成 ZCode CLI standalone 登录（当前协议版本下仍受 host-managed 授权限制）。
- 公网入口：一台有公网 IP 的 Ubuntu 服务器 + 域名 + SSH，或 Cloudflare 账号中的域名和已登录的 `cloudflared`，或 Tailscale 账号（Funnel 无需自有域名）。
- Node.js（开发/测试/生成配置需要；运行插件本身使用 DSH 自带环境）。

## 安装

### 插件安装

在 Harness 的 **Plugins** 页面添加本目录，或由 Harness 的插件管理工具执行 `install_bundle` 指向本仓库。安装完成后刷新页面，确认：

1. **Plugins** 中有“手机伴侣”及其图标/标题。
2. **设置** 中出现“手机访问”分区。
3. 侧边栏出现 **ZCode** 入口。

修改 [`cordis.patch.yml`](cordis.patch.yml) 后，需要在插件管理中重新组合 bundle（`set_bundle` / `set_plugin`）让新的 bundle patch 生效。

### 本机模式

仓库默认的 [`cordis.patch.yml`](cordis.patch.yml) 是本机模式：只插入插件 Host 行，不覆盖 DSH 的 `web-runtime.publicUrl` 或 `connection.trustedHosts`。重新生成：

```bash
node scripts/configure-deployment.mjs --local
```

本机模式下设置会显示 DSH 当前广播的地址和不可用原因（通常是仅回环地址，iPhone 不能通过公网连接）；用于本机调试插件、ZCode 只读页和本机 API。

### 公网模式

公网模式会把 `cordis.patch.yml` 更新为：

- 插入插件并设置 `publicHost`；
- 将 DSH `web-runtime.publicUrl` 设为 `https://dsh.example.com/`；
- 把该主机追加到 `connection.trustedHosts`（保留启动参数中的 trusted host，以及 profile patch 中 `connection` 覆盖里的静态 trusted host）。

```bash
node scripts/configure-deployment.mjs dsh.example.com
```

公网配置会替换 `web-runtime` 和 `connection` 的完整 `config`，脚本已按当前 DSH 版本重述常量字段；升级 DSH 后请先核对这两个字段再重新生成。profile 自己的 patch 层在 bundle 层之后应用；若其中也有 `connection.trustedHosts`，脚本会提示你把公网主机也加入该层，避免 profile 层覆盖后丢失公网信任。

## 公网 HTTPS 部署

三种固定公网入口可选。示例使用 `dsh.example.com`、服务器 `203.0.113.10`、本机用户 `youruser` 和 SSH 别名 `example-server`，请替换成你自己的值。

### 方案 A：自建服务器反向代理 + SSH 反向隧道（推荐，无需 Cloudflare）

适用：已有公网服务器和域名，希望把子域名复用到现有服务器，且不想改动主域名的 nameserver。

1. 在 DNS 添加 `dsh` 的 A 记录，指向服务器公网 IP。
2. 确认服务器 nginx 的 80 端口能为 `/.well-known/acme-challenge/` 提供 webroot（下面是 `/var/www/html`，按实际修改），申请证书：

   ```bash
   sudo certbot certonly --webroot -w /var/www/html \
     --cert-name dsh.example.com -d dsh.example.com \
     --agree-tos --non-interactive
   ```

3. 安装仓库里的 nginx 配置并加载：

   ```bash
   sudo cp deploy/nginx-dsh-mobile.conf /etc/nginx/sites-available/dsh-mobile
   sudo ln -sfn /etc/nginx/sites-available/dsh-mobile /etc/nginx/sites-enabled/dsh-mobile
   sudo nginx -t && sudo systemctl reload nginx
   ```

   该配置只新增 `dsh.example.com` 虚拟主机，不修改现有主站配置；需要把 `server_name`、证书路径和现有站点一致地替换。

4. 在 Mac 上安装反向 SSH LaunchAgent。它运行 supervisor 脚本，在 SSH 因网络变化或睡眠断开后自动重连：

   ```bash
   mkdir -p "$HOME/Library/Application Support/dsh-mobile-companion"
   cp deploy/revtunnel-loop.sh \
     "$HOME/Library/Application Support/dsh-mobile-companion/revtunnel-loop.sh"
   cp deploy/com.deepseek.dsh-mobile-companion.revtunnel.plist \
     ~/Library/LaunchAgents/com.deepseek.dsh-mobile-companion.revtunnel.plist
   plutil -lint ~/Library/LaunchAgents/com.deepseek.dsh-mobile-companion.revtunnel.plist
   launchctl bootstrap "gui/$(id -u)" \
     ~/Library/LaunchAgents/com.deepseek.dsh-mobile-companion.revtunnel.plist
   ```

   先按实际用户名、SSH 别名和仓库路径调整 `deploy/revtunnel-loop.sh` 和 plist。脚本放在 `~/Library/Application Support` 是为了避免 macOS 限制 launchd 读取 `~/Documents`。

   服务器上 `curl http://127.0.0.1:17861/mobile/api/settings` 应返回 401（说明反向隧道已通到 DSH，且 owner 鉴权生效）。

5. 生成 DSH 公网 patch 并重新组合 bundle：

   ```bash
   DSH_PROFILE_DIR="$HOME/.dsh/profiles/desktop" \
     node scripts/configure-deployment.mjs dsh.example.com
   ```

   然后在 Harness 插件管理中重新组合 `dsh-mobile-companion`。

6. 验证：

   ```bash
   # 未登录应为 401，页面标题为 Connect to this Host
   curl -o /dev/null -w '%{http_code}\n' https://dsh.example.com/
   # 200
   curl -o /dev/null -w '%{http_code}\n' https://dsh.example.com/mobile-companion-sw.js
   # 401
   curl -o /dev/null -w '%{http_code}\n' https://dsh.example.com/mobile/api/settings
   ```

### 方案 B：Cloudflare 固定隧道（备选）

在 Cloudflare 账号中准备一个域名，并先完成一次浏览器登录：

```bash
cloudflared tunnel login
```

然后：

```bash
node scripts/configure-deployment.mjs dsh.example.com
node scripts/setup-cloudflare.mjs example.com dsh.example.com
```

- 第二个命令确认 Cloudflare 登录，创建或复用名为 `dsh-mobile-companion` 的 named tunnel，写入专用 DNS 路由和配置文件，并安装/加载用户级 LaunchAgent，将 `https://dsh.example.com` 指向本机固定桥 `http://127.0.0.1:17861`。
- 如果网络访问 Cloudflare API 需要代理，请先让 `cloudflared` 在能访问 Cloudflare 的网络环境中完成登录；登录失败时脚本不会创建隧道或 LaunchAgent。
- Cloudflare 免费版的 named tunnel 需要整个域名使用 Cloudflare 的 nameserver；CNAME/partial 或纯子域名接入通常要求 Enterprise。若域名还在被其他项目使用，优先考虑方案 A。

### 方案 C：Tailscale Funnel（无需自有域名）

如果不想购买域名，可以用 [Tailscale Funnel](https://tailscale.com/docs/features/tailscale-funnel) 提供固定、受信证书保护的 `https://<machine>.<tailnet>.ts.net/` 公网地址。**手机不需要安装 Tailscale**；Mac 必须保持 Tailscale 在线和唤醒。

前提：

- Tailscale 账号/tailnet；Mac 安装官方直接下载版的 Tailscale（带 CLI）；在 Tailscale 管理台启用 MagicDNS、HTTPS certificates，并允许该节点的 Funnel（默认关闭，需要 node attribute）。
- 本插件固定桥监听 `127.0.0.1:17861`。

步骤：

```bash
node scripts/setup-tailscale-funnel.mjs
```

该脚本读取 `tailscale status --json` 的 MagicDNS 名称，检查 `.ts.net` 和在线状态，执行 `tailscale funnel --bg 17861`，并打印类似 `https://my-mac.tail1234.ts.net/` 的地址。也可以手动执行：

```bash
tailscale funnel --bg 17861
```

然后使用打印的 `*.ts.net` 主机名生成 Harness 公网配置并重新组合 bundle：

```bash
node scripts/configure-deployment.mjs my-mac.tail1234.ts.net
```

最后用 iPhone Safari 打开该地址，登录、添加到主屏幕并测试通知。ZCode 官方 remote 链接仍在 Harness 的“设置 → 手机访问”里粘贴。

说明：

- Tailscale 的 Funnel 只允许公网 443/8443/10000；本方案把本地 `17861` 映射到公网 443，不需要额外端口。
- Funnel 默认关闭；如果脚本报 Funnel 无法启用，请到 Tailscale 管理台的 ACL/policy 为该节点添加 `funnel` 属性，并确认 MagicDNS/HTTPS 已启用。
- 停止 Funnel：`tailscale funnel reset`。
- Funnel 会把 Harness 暴露到公网；本插件 owner 鉴权、Service Worker 无个人数据等约束不变。Tailscale Funnel 的可用性/配额取决于 tailnet 与地区。
- **本仓库提供脚本和文档；作者环境未安装 Tailscale，因此这条路径尚未做端到端 Funnel 验证。** 自建服务器与 Cloudflare 方案保持原样。

## iPhone 验收步骤

1. 在 Mac 的 Harness **设置 → 手机访问** 中确认公网状态为可用，生成登录二维码或登录链接。
2. 用 iPhone Safari 打开二维码或 `https://dsh.example.com/`，完成 DSH 的 **“Connect to this Host”** 登录或配对；如果出现配对请求，在 Mac 的“配对请求”中批准。
3. 分享 → **添加到主屏幕**。
4. 如果主屏幕 PWA 没有继承登录，在 PWA 的登录页发起配对，并在 Mac 上批准。
5. 在 PWA 内打开通知并发送测试通知；确认锁屏/后台、浏览器关闭后仍能收到。
6. 用蜂窝网络访问一次，并确认 Mac 的保持唤醒和反向 SSH 在空闲时仍可连接。

> 2026-12-18：作者环境的 iPhone 已通过公网 HTTPS 打开并登录，并完成主屏幕 PWA 安装与 Web Push 测试。

## ZCode 配置

### 桌面会话（只读）

页面从 `~/.zcode/v2/tasks-index.sqlite` 和 `~/.zcode/cli/db/db.sqlite` 只读读取，仅当页面可见时轮询（约 2 秒），不写入 ZCode 数据库。ZCode 的落盘粒度可能导致非逐 token 显示。

ZCode Desktop 内置“移动端远程控制”用于双向控制运行中的桌面会话；本插件的桌面会话页保持只读，不重复实现该官方能力，但在 ZCode 页提供它的入口。

### ZCode 官方移动端远程控制入口（A 方案）

已有的 ZCode 会话如果要在手机上继续输入新任务、添加图片/文件附件或处理审批，使用的是 **ZCode 官方移动端远程控制**；Harness 插件只负责提供入口，不会在 Harness 中代替官方 remote 发送。

配置步骤：

1. 保持 ZCode Desktop 运行，打开它的“移动端远程控制”，生成二维码/复制链接。
2. 在 Harness 的 **设置 → 手机访问** 中，把该链接粘贴到“官方 remote 链接”并保存。
3. 打开 Harness 的 ZCode 页面，顶部会显示“ZCode 官方远程控制”卡片、打开按钮和二维码。
4. 扫码或点按钮进入 ZCode 官方 remote，在官方界面中选择已有会话继续输入、添加附件和审批。

约束：

- ZCode Desktop 必须保持运行；实际会话数据、provider/MCP 授权、附件和审批都留在 ZCode Desktop Host 和官方 remote 中。
- 链接只保存在本机插件状态（`~/.dsh/state/dsh-mobile-companion`，仅 owner 可读），不写入仓库、日志或公开内容；可在“手机访问”里清除或更新。
- 如果 ZCode 账号没有可用额度，官方 remote 可以打开，但模型任务仍会失败；这是 ZCode 账号状态，不是 Harness 插件状态。
- 该入口不改变本插件 ZCode 桌面会话页的只读性质，也不会自动启动 ZCode Desktop 的官方 remote；链接需要用户从 ZCode Desktop 复制一次。

### ZCode 日常使用

推荐把 **Harness PWA** 作为手机主屏幕上唯一的固定入口；ZCode 官方 remote 不需要另外添加主屏幕。日常从 Harness PWA → **ZCode** 进入：

1. **只看历史或桌面会话**：进入“桌面会话”（只读，约 2 秒刷新）。
2. **继续已有会话、输入任务、添加图片/文件、处理审批**：点 ZCode 页顶部“ZCode 官方远程控制”卡片里的 **“打开 ZCode 官方远程”**，在官方页面选择设备/会话后操作。
3. **Harness 内的“手机任务”**：仍然是新建 ZCode CLI 任务的入口，目前因 host-managed 授权限制不可用；继续已有会话请走第 2 步的官方 remote。
4. **链接失效或重新配对**：在 ZCode Desktop 的“移动端远程控制”重新生成并复制链接，再到 Harness 的 **设置 → 手机访问** 中替换“官方 remote 链接”。
5. **主机前提**：ZCode Desktop 保持运行；Mac 保持在线且 Harness 的公网入口/反向 SSH 隧道正常；ZCode 账号有可用套餐、额度或已配置 API Key；手机已登录 ZCode 账号。

主屏幕注意：Harness PWA 已经安装即可满足日常入口。不要把**一次性配对链接**当作长期主屏幕应用；即使把 ZCode 官方 remote 页面单独加到主屏幕，链接过期后该快捷方式也需要重新配对/更新。

### 手机任务（ZCode CLI）

插件通过 ZCode.app 自带的 Node 运行时和 CLI 启动 `zcode app-server --stdio --surface terminal` 子进程，每个任务一个进程。它使用真实 HOME 和 ZCode 现有 provider 配置，不复制、不写入任何 ZCode 凭据到项目或 Harness 状态。

手机任务前需要：

1. 安装 ZCode Desktop（默认路径 `/Applications/ZCode.app`）并至少启动过一次。
2. 在 Mac 终端完成 ZCode CLI 登录，例如：

   ```bash
   zcode login bigmodel
   ```

3. 若当前 ZCode 版本仍要求 ZCode Desktop Host 的账号运行时授权，创建任务会显示可读的 Host 授权错误。

**实测限制（2026-12-18，ZCode Desktop 3.15.3 / CLI 0.16.9）：** 即使 CLI 登录成功（`credentials.json` 出现 `account-provider` 身份、`provider_config.json` 选择 GLM-5.4），插件启动的 `zcode app-server` 仍以 `Provider Registry 中不存在 Model` 拒绝 `session/create`。该 app-server 是 host-managed 的，会向 Host 发送 ZCode 账号运行时/MCP 授权请求；手机任务协议无法提供 ZCode Desktop Host 的账号运行时授权，按照设计要求也不桥接或复制 ZCode 凭据。因此本版本手机新建任务暂不可用（设计中的已知风险），真实模型任务和真实权限审批未通过验收。

默认使用最近一个 ZCode 桌面会话的模型；表单提供工作区（优先 DSH Workspaces，回退到最近 ZCode 工作区）和模式（build / edit / plan / guarded / yolo，默认 build）。

权限审批和用户输入卡必须由用户点选；插件不会自动批准或拒绝。任务结束/出错会发 Web Push；用户主动停止不发送完成通知。

若 ZCode 升级后协议变化，手机任务会以可读错误失败，但 ZCode 只读页和 Harness 主体功能仍可使用。协议形状来自 ZCode Desktop 3.15.3 / CLI 0.16.9 的探测；升级后必须重新验证。

### 可选配置

插件 Host 行支持以下配置（默认值通常足够）：

- `publicHost`：公网主机名（由部署脚本设置）。
- `bridgePort`：固定回环桥端口，默认 `17861`。
- `zcodeRoot`：ZCode 数据目录，默认 `~/.zcode`。
- `zcodeApp` / `zcodeCli` / `zcodeRuntime`：ZCode.app 或 CLI/Node 运行时路径；默认从 `/Applications/ZCode.app` 推导。
- `zcodeVersion`、`zcodeBaseUrl`、`zcodeProviderConfig`、`zcodeActiveProviderConfig`：ZCode 升级或非默认安装时覆盖。

## 安全与隐私

- `/mobile/api/*` 始终经过 DSH owner 鉴权；Service Worker 脚本匿名可读但不含个人数据。
- 桥只监听 `127.0.0.1:17861`；公网流量经 nginx TLS 终止和 SSH 反向隧道，或备选的 Cloudflare 固定隧道进入本机。
- ZCode 桌面读取使用只读 SQLite 连接；手机任务的 app-server 可能按 ZCode 自身权限修改工作区文件，请通过模式与审批卡控制。
- ZCode 官方 remote 链接只保存在本机插件状态，仅通过 owner API 返回；不写入日志、仓库或公开内容。它只是打开官方 remote 的入口，不包含 ZCode 凭据，也不会让插件代替官方 remote 发送。
- Web Push 内容包含会话或任务标题、事件类型、会话或任务 id 和时间，不包含消息正文；VAPID 密钥与订阅保存在 `~/.dsh/state/dsh-mobile-companion`。
- 插件不把 ZCode 桌面会话内容写入 Harness 会话日志。
- 通知总开关关闭后，Harness 与 ZCode 提醒都会暂停；手机访问设置也提供 Web Push 的设备级开关。
- 不要把服务器私钥、`.ssh`、Web Push 私钥、ZCode 凭据或 `~/.dsh/state` 提交到仓库。

## 验收状态与限制

| 项目 | 状态 |
| --- | --- |
| 本机插件、设置页、固定回环桥、Service Worker、owner 鉴权 | 已实现，自动测试通过 |
| ZCode 桌面只读页 | 已实现，SQLite 只读测试通过 |
| ZCode 官方 remote 入口 | 已实现：链接保存在 owner-only 设置中，ZCode 页显示打开按钮和二维码；实际会话仍在官方 remote |
| Web Push 服务端、通知卡片、Vapid/订阅持久化 | 已实现，单元测试通过 |
| 公网 HTTPS（自建 nginx + SSH 反向隧道） | 已部署并验证 TLS、登录页、SW 200、API 401 |
| iPhone 打开公网地址并登录 | 已验证 |
| 主屏幕 PWA 安装 | 已验证 |
| 浏览器/主屏关闭后的 Web Push 实际通知 | 已验证 |
| Tailscale Funnel（无自有域名）部署 | 脚本与文档已提供；作者环境未安装 Tailscale，未端到端验证 |
| ZCode 手机新建任务、真实模型任务、真实权限审批 | **暂不可用**（host-managed 账号运行时授权限制） |

自动测试：81 项，`npm test` 全部通过（2026-12-18）。

## 卸载与回滚

1. 在 Harness 的 **Plugins** 中移除“手机伴侣”，或使用插件管理工具对精确的 bundle 标识执行 `remove_bundle`。这会移除插件行、客户端注册和本机 API。
2. 若使用自建服务器方案，移除反向隧道、nginx 站点和证书（按需保留或删除 DNS）：

   ```bash
   launchctl bootout "gui/$(id -u)" \
     "$HOME/Library/LaunchAgents/com.deepseek.dsh-mobile-companion.revtunnel.plist"
   ```

   ```bash
   sudo rm /etc/nginx/sites-enabled/dsh-mobile
   sudo rm /etc/nginx/sites-available/dsh-mobile
   sudo certbot delete --cert-name dsh.example.com
   sudo nginx -t && sudo systemctl reload nginx
   ```

   同时在 DNS 删除 `dsh` 的 A 记录。

3. 若曾使用 Cloudflare 备选方案，移除其启动代理与云隧道：

   ```bash
   launchctl bootout "gui/$(id -u)" \
     "$HOME/Library/LaunchAgents/com.deepseek.dsh-mobile-companion.cloudflared.plist"
   cloudflared tunnel delete dsh-mobile-companion
   ```

   同时删除对应 LaunchAgent、`~/.cloudflared/dsh-mobile-companion.yml` 和 Cloudflare 控制台中的 CNAME。
4. 本机模式没有 DSH Web 配置覆盖；移除 bundle 后 DSH 自动回到 base 配置。
5. 如需清除本机状态，删除 `~/.dsh/state/dsh-mobile-companion`。不要删除 `~/.zcode`，那是 ZCode 自己的数据。

## 开发与测试

```bash
npm ci
npm run build
npm test
node scripts/configure-deployment.mjs --local
```

- 设计文档：[`docs/superpowers/specs/2026-12-17-mobile-companion-design.md`](docs/superpowers/specs/2026-12-17-mobile-companion-design.md)
- 实现计划：[`docs/superpowers/plans/2026-12-17-mobile-companion.md`](docs/superpowers/plans/2026-12-17-mobile-companion.md)
- 项目细节图：[`docs/preview.svg`](docs/preview.svg)

### 测试范围

- 固定回环桥、API 路由、owner 鉴权、状态持久化、大小限制；
- Web Push 订阅、通知内容、静默/总开关；
- ZCode SQLite 只读、ZCode app-server 协议解析、任务生命周期、权限/用户输入、停止/退出清理；
- 客户端 bundle、清单、部署脚本和文档元数据。

## 实现说明与致谢

- 本项目由作者与 AI 编程助手在 2026-12-17/18 的开发会话中，根据设计文档从零实现。插件代码为原创实现，**不是其他手机端应用的复制或 fork**。
- 手机端不是独立的 iOS App，复用了 DeepSeek Harness 自带的 Web UI；Web Push 使用浏览器标准，公网入口使用 Let's Encrypt / nginx / SSH 或可选的 Cloudflare Tunnel。
- ZCode 桌面页和手机任务协议参考了 ZCode Desktop 3.15.3 / CLI 0.16.9 的实际协议与官方能力；桌面会话的双向远程控制直接使用 ZCode 官方“移动端远程控制”，本项目只实现只读页和官方 remote 的入口。
- 感谢 DeepSeek Harness、ZCode 和 Web Push 生态提供的公开能力。

## 许可证

[MIT](LICENSE) © 2026 kohl7614
