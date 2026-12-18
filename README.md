# 手机伴侣（dsh-mobile-companion）

DeepSeek Harness 的 iPhone 伴侣插件：在 Harness 内提供手机访问设置、Web Push 通知、ZCode 桌面会话只读页、手机 ZCode CLI 任务和保持 Mac 唤醒。ZCode 手机新建任务因 ZCode host-managed app-server 的账号授权限制暂不可用（见下文）。

## 功能位置

- **设置 > 手机访问**：公网地址、登录二维码/配对请求、Web Push、保持唤醒和通知开关。
- **侧边栏 ZCode**：`桌面会话`（只读）和 `手机任务`（ZCode CLI 新任务、实时消息、追加消息、停止、权限审批和用户输入）。
- 所有 `/mobile/api/*` 路由只接受 owner；未认证为 401，非 owner 为 403。

## 环境要求

- macOS。
- DeepSeek Harness `0.3.0-rc.2` 或兼容的 `0.3.x`（插件声明 `engines.dsh`）。
- 使用 ZCode 功能时：ZCode Desktop / CLI 已安装，且手机任务需要先在 Mac 上完成 ZCode CLI standalone 登录。
- 公网入口（当前部署）：一台有公网 IP 的 Ubuntu 服务器（云端服务 203.0.113.10）、域名 `example.com` 和 SSH 登录；使用 nginx + Let's Encrypt + SSH 反向隧道。Cloudflare Tunnel 脚本保留为备选。

## 安装

### 插件安装

在 Harness 的 **Plugins** 页面添加本目录，或由 Harness 的插件管理工具执行 `install_bundle` 指向本仓库。安装完成后刷新页面，确认：

1. **Plugins** 中有“手机伴侣”及其图标/标题。
2. **设置** 中出现“手机访问”分区。
3. 侧边栏出现 **ZCode** 入口。

修改 `cordis.patch.yml` 后，需要在插件管理中重新组合 bundle（`set_bundle` / `set_plugin`）让新的 bundle patch 生效。

### 当前部署

当前已部署 `https://dsh.example.com/`：

- 示例服务器 `203.0.113.10` 上的 nginx 将 `dsh.example.com` 反向代理到 `127.0.0.1:17861`，证书由 Let's Encrypt 提供；
- 本机 Mac 上的 `com.deepseek.dsh-mobile-companion.revtunnel` LaunchAgent 通过 `ssh -R 127.0.0.1:17861:127.0.0.1:17861 example-server` 把服务器的回环桥接到本机 DSH 桥；
- DSH `web-runtime.publicUrl` 已设为 `https://dsh.example.com/`，`connection.trustedHosts` 包含该主机；本仓库的 [`cordis.patch.yml`](cordis.patch.yml) 当前就是此公网模式。

公网入口已能提供 DSH 登录页（`/` 返回 401 登录页）、Service Worker（200）和 owner API（401）；iPhone 的配对登录、主屏 PWA 和 Web Push 验收步骤见下文。

### 本机模式

如果需要临时回到只插入插件 Host 行、不覆盖 DSH 公网配置的本机模式，运行：

```bash
node scripts/configure-deployment.mjs --local
```

本机模式下设置会显示 DSH 当前广播的地址和不可用原因（通常仍是仅回环地址，iPhone 不能通过公网连接）；用于本机调试插件、ZCode 只读页和本机 API。

### 公网 HTTPS（当前：示例服务器反向代理 + SSH 反向隧道）

1. 在域名 DNS 添加 `dsh` 的 A 记录，指向服务器公网 IP（当前为 `203.0.113.10`）。
2. 确认服务器现有 nginx 的 80 端口能为 `/.well-known/acme-challenge/` 提供 webroot（当前为 `/var/www/html`），然后申请证书：

   ```bash
   sudo certbot certonly --webroot -w /var/www/html \
     --cert-name dsh.example.com -d dsh.example.com \
     --agree-tos --non-interactive
   ```

3. 安装本仓库的 nginx 配置并加载：

   ```bash
   sudo cp deploy/nginx-dsh-mobile.conf /etc/nginx/sites-available/dsh-mobile
   sudo ln -sfn /etc/nginx/sites-available/dsh-mobile /etc/nginx/sites-enabled/dsh-mobile
   sudo nginx -t && sudo systemctl reload nginx
   ```

4. 在 Mac 上安装反向 SSH LaunchAgent（按实际用户名和 SSH 别名调整 `deploy/com.deepseek.dsh-mobile-companion.revtunnel.plist`）。它运行 `revtunnel-loop.sh`，在 SSH 因网络变化或睡眠断开后自动重连。脚本放在 `~/Library/Application Support`，避免 macOS 限制 launchd 读取 `~/Documents`：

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

   服务器上 `curl http://127.0.0.1:17861/mobile/api/settings` 应返回 401（说明反向隧道已通到 DSH，且 owner 鉴权生效）。

5. 生成 DSH 公网 patch 并重新组合 bundle：

   ```bash
   DSH_PROFILE_DIR="$HOME/.dsh/profiles/desktop" \
     node scripts/configure-deployment.mjs dsh.example.com
   ```

   然后在 Harness 插件管理中重新组合 `dsh-mobile-companion`。

6. 验证：`https://dsh.example.com/` 返回 DSH 登录页（未登录 401），`/mobile-companion-sw.js` 返回 200，`/mobile/api/settings` 返回 401。

### 备选：Cloudflare 固定隧道

在 Cloudflare 账号中准备一个域名，并先完成一次浏览器登录：

```bash
cloudflared tunnel login
```

然后：

```bash
node scripts/configure-deployment.mjs dsh.example.com
node scripts/setup-cloudflare.mjs example.com dsh.example.com
```

- 第一个命令把 `cordis.patch.yml` 更新为公网模式：插入插件、将 DSH `web-runtime.publicUrl` 设为 `https://dsh.example.com/`、保留 `surfaceContext` / `openBrowser` / `printUrl`，并把该主机追加到 `connection.trustedHosts`（保留启动参数中的 trusted host，以及当前 profile patch 中 `connection` 覆盖里的静态 trusted host）。
- 第二个命令确认 Cloudflare 登录，创建或复用名为 `dsh-mobile-companion` 的 named tunnel，写入专用 DNS 路由和配置文件，并安装/加载用户级 LaunchAgent，将 `https://dsh.example.com` 指向本机固定桥 `http://127.0.0.1:17861`。
- 两个命令都是幂等的。修改部署后，需要重新安装或让插件 bundle 重新组合（插件管理工具 `set_bundle` / `set_plugin` 可触发 recompose），使新的 bundle patch 生效。
- 如果网络访问 Cloudflare API 需要代理，请先让 `cloudflared` 在能访问 Cloudflare 的网络环境中完成登录；登录失败时脚本不会创建隧道或 LaunchAgent。
- 公网配置会替换 `web-runtime` 和 `connection` 的完整 `config`，脚本已按当前 DSH 版本重述常量字段；升级 DSH 后请先核对这两个字段再重新生成。profile 自己的 patch 层在 bundle 层之后应用；若其中也有 `connection.trustedHosts`，脚本会提示你把公网主机也加入该层，避免 profile 层覆盖后丢失公网信任。

公众端监听仍由 DSH 自身的 Web 服务处理；本插件只提供固定回环桥，不改变 DSH 的监听地址。当前云端服务方案另需服务器 nginx 与反向 SSH，见上文。

### iPhone 验收

1. 在 Mac 的 Harness **设置 > 手机访问** 中确认公网状态为可用，生成登录二维码或登录链接。
2. 用 iPhone Safari 打开二维码或 `https://dsh.example.com/`，完成“Connect to this Host”登录或配对。
3. 分享 → 添加到主屏幕；如果主屏幕 PWA 没有继承登录，在 PWA 的登录页发起配对，并在 Mac 的“配对请求”中批准。
4. 在 PWA 内打开通知并发送测试；确认锁屏/后台后仍能收到。
5. 用蜂窝网络访问一次，并确认 Mac 的保持唤醒和反向 SSH 在空闲时仍可连接。

## ZCode 配置

### 桌面会话（只读）

页面从 `~/.zcode/v2/tasks-index.sqlite` 和 `~/.zcode/cli/db/db.sqlite` 只读读取，仅当页面可见时轮询（约 2 秒），不写入 ZCode 数据库。ZCode 的落盘粒度可能导致非逐 token 显示。

ZCode Desktop 内置“移动端远程控制”用于双向控制运行中的桌面会话；本插件的桌面会话页保持只读，不重复实现该官方能力。

### 手机任务（ZCode CLI）

插件通过 ZCode.app 自带的 Node 运行时和 CLI 启动 `zcode app-server --stdio --surface terminal` 子进程，每个任务一个进程。它使用真实 HOME 和 ZCode 现有 provider 配置，不复制、不写入任何 ZCode 凭据到项目或 Harness 状态。

手机任务前需要：

1. 安装 ZCode Desktop（默认路径 `/Applications/ZCode.app`）并至少启动过一次。
2. 在 Mac 终端完成 ZCode CLI 登录，例如：

   ```bash
   zcode login bigmodel
   ```

   **实测限制（2026-12-18，ZCode Desktop 3.15.3 / CLI 0.16.9）：** 即使 CLI 登录成功（`credentials.json` 出现 `account-provider` 身份、`provider_config.json` 选择 GLM-5.4），插件启动的 `zcode app-server` 仍以 `Provider Registry 中不存在 Model` 拒绝 `session/create`。该 app-server 是 host-managed 的，会向 Host 发送 ZCode 账号运行时/MCP 授权请求；手机任务协议无法提供 ZCode Desktop Host 的账号运行时授权，按照设计要求也不桥接或复制 ZCode 凭据。因此本版本手机新建任务暂不可用（设计中的已知风险），真实模型任务和真实权限审批未通过验收。ZCode 桌面会话的只读页仍可用；桌面会话的双向控制请使用 ZCode 官方移动端远程控制。

3. 在上述限制解决前，创建手机任务会显示可读的 Host 授权错误。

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
- 桥只监听 `127.0.0.1:17861`；公网流量经 nginx TLS 终止和 SSH 反向隧道进入本机，或备选的 Cloudflare 固定隧道。
- ZCode 桌面读取使用只读 SQLite 连接；手机任务的 app-server 可能按 ZCode 自身权限修改工作区文件，请通过模式与审批卡控制。
- Web Push 内容包含会话或任务标题、事件类型、会话或任务 id 和时间，不包含消息正文；VAPID 密钥与订阅保存在 `~/.dsh/state/dsh-mobile-companion`。
- 插件不把 ZCode 桌面会话内容写入 Harness 会话日志。
- 通知总开关关闭后，Harness 与 ZCode 提醒都会暂停；手机访问设置也提供 Web Push 的设备级开关。

## 卸载与回滚

1. 在 Harness 的 **Plugins** 中移除“手机伴侣”，或使用插件管理工具对精确的 bundle 标识执行 `remove_bundle`。这会移除插件行、客户端注册和本机 API。
2. 若使用当前示例服务器方案，移除反向隧道、nginx 站点和证书（按需保留或删除 DNS）：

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

   同时在云端服务 DNS 删除 `dsh` 的 A 记录。

   若曾使用公网 Cloudflare 备选方案，则移除其启动代理与云隧道：

   ```bash
   launchctl bootout "gui/$(id -u)" "$HOME/Library/LaunchAgents/com.deepseek.dsh-mobile-companion.cloudflared.plist"
   cloudflared tunnel delete dsh-mobile-companion
   ```

   同时删除 `~/Library/LaunchAgents/com.deepseek.dsh-mobile-companion.cloudflared.plist` 和 `~/.cloudflared/dsh-mobile-companion.yml`（如不再需要），并在 Cloudflare 控制台删除对应 CNAME。
3. 本机模式没有 DSH Web 配置覆盖；移除 bundle 后 DSH 自动回到 base 配置。
4. 如需清除本机状态，删除 `~/.dsh/state/dsh-mobile-companion`。不要删除 `~/.zcode`，那是 ZCode 自己的数据。

## 验证与限制

- 自动测试：`npm test`；构建：`npm run build`。
- ZCode 桌面只读路径通过 SQLite 只读测试验证不写数据库。
- ZCode 手机任务的协议、权限等待、用户输入、停止、退出清理和错误映射由假协议客户端单测覆盖。2026-12-18 完成真实 ZCode CLI 登录后，真实 app-server 仍因 host-managed 账号授权拒绝模型请求（`Provider Registry 中不存在 Model`），真实模型任务与真实权限审批尚未通过验收；当前版本手机新建任务不可用。
- 当前公网入口已配置并验证 TLS、DSH 登录页、Service Worker 和 owner 鉴权；iPhone 蜂窝访问、PWA 安装、配对登录和浏览器关闭后的 Web Push 仍需在实际 iPhone 上验证。
- 页面视觉和主屏 PWA 的最终检查需要在实际 iPhone/桌面浏览器中完成；仅有服务端测试不等于界面验收。

## 开发

```bash
npm test
npm run build
node scripts/configure-deployment.mjs --local
```

设计文档见 [`docs/superpowers/specs/2026-12-17-mobile-companion-design.md`](docs/superpowers/specs/2026-12-17-mobile-companion-design.md)，实现计划见 [`docs/superpowers/plans/2026-12-17-mobile-companion.md`](docs/superpowers/plans/2026-12-17-mobile-companion.md)。
