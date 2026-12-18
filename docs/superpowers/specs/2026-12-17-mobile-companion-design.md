# 手机端 Harness 伴侣（dsh-mobile-companion）设计

日期：2026-12-17
状态：已确认（2026-12-18 的用户决定见下方部署变更记录）

## 1. 意图

在桌面端 DeepSeek Harness 布置任务后，人离开电脑时，用 iPhone 实时查看 Harness 会话、继续发消息、处理审批；同时能在同一个入口查看 ZCode 桌面会话，并从手机发起新的 ZCode 任务。不需要 App Store 上架，不需要 Apple 开发者账号，供本人一人使用。

## 2. 用户已经确认的决定

- 手机端直接复用 Harness 自带的网页界面；不另做一套聊天界面。手机通过 Safari 打开并“添加到主屏幕”，以 PWA 形态使用。
- 手机为 iPhone。
- 远程访问使用 Cloudflare Tunnel（2026-12-18 经用户批准改为示例服务器反向代理 + SSH 反向隧道，见下方变更记录）。
- ZCode 第一版：在 Harness 里只读查看 ZCode 桌面会话，并支持从手机发起新的 ZCode 命令行任务并实时查看输出。不向正在运行的 ZCode 桌面会话写入消息。
- 通知方式由我推荐：采用 Web Push（Harness PWA 系统通知）；如果 iPhone 上不稳定，再加 Bark 作为补充。

补充事实（只读检查得到，实施前仍以实际版本验证）：

- Harness 的 Web 界面已有手机/平板适配（窄屏抽屉、触屏输入等），并带有 `manifest.webmanifest` 和图标，可安装为 PWA。
- Harness 已有完整的远程登录机制（Token、扫码、配对审批），但 Desktop 窗口隐藏了“远程连接”设置，且服务只监听 `127.0.0.1`。远程登录的 Host 服务与浏览器 Remote 命名空间都在运行，可在自定义设置页中调用。
- Desktop 窗口加载的页面来源是 `dsh-app://app`；Electron 主进程会把非静态路径的请求转发到 Host 并附上桌面凭据。因此插件注册的同源 HTTP 路由在桌面窗口和手机浏览器上都能用；Service Worker 与 PWA 安装只在手机的 HTTPS 来源上启用。
- ZCode Desktop 3.15.3 的界面里带有“移动端远程控制”（Web Remote Control）：可生成二维码/链接，通过 relay 让手机控制当前桌面工作区。这属于 ZCode 官方能力，本项目不重复实现，并把它作为手机双向控制“运行中的 ZCode 桌面会话”的配套途径。本项目自己的 ZCode 页因此保持只读（桌面会话）和手机任务可交互。
- ZCode 在 `build` 等模式下修改文件前可能发起权限请求；手机任务若不能显示并回传这类请求，任务会卡住。本设计必须覆盖这一点。

## 2.1 部署变更记录（2026-12-18）

- 用户批准把固定公网入口从 Cloudflare Tunnel 改为 `example.com` 下的 `dsh.example.com`：示例服务器 `203.0.113.10` 上的 nginx 做 TLS 反向代理，Mac 通过 SSH 反向隧道把服务器 `127.0.0.1:17861` 接到本机 DSH 桥。这样不改动现有主站的 nameserver 和主域名解析。Cloudflare 脚本保留为备选。
- ZCode CLI 登录已由用户完成，但真实 `zcode app-server` 仍以 `Provider Registry 中不存在 Model` 拒绝 `session/create`，原因是 host-managed app-server 需要 ZCode Desktop Host 的账号运行时授权。用户已接受“ZCode 手机新建任务在本版本暂不可用”；只读桌面页和 ZCode 官方移动端远程控制仍可用。

## 2.2 ZCode 官方远程入口（2026-12-18，A 方案）

- 用户希望在不只是查看历史的情况下，继续对已有 ZCode 会话输入任务并附加图片/文件。经过协议探测确认：官方 remote 的 Host 授权、provider 运行时和官方 MCP 都在 ZCode Desktop 内，CLI app-server 无法替代。
- 用户选择 A：不重复实现 ZCode 官方 remote。Harness 插件在 ZCode 页提供 ZCode 官方移动端远程控制的入口和二维码；用户在 ZCode Desktop 的“移动端远程控制”生成链接，粘贴到 Harness“设置 → 手机访问”；实际输入、附件和审批在 ZCode 官方 remote 中完成。
- 入口的实现约束：链接只能由用户提供，插件不读取 ZCode 私有 IPC；链接只保存在本机 owner-only 插件状态；插件不自动启动 ZCode remote，也不桥接 ZCode 凭据。ZCode Desktop 需保持运行。

## 2.3 无域名部署选项（2026-12-18）

- 为方便 fork 用户在不购买自有域名的情况下试用，新增 Tailscale Funnel 方案：`setup-tailscale-funnel.mjs` 读取 MagicDNS 名称并执行 `tailscale funnel --bg 17861`，再由 `configure-deployment.mjs <ts.net host>` 配置 DSH 公网地址和 trustedHosts。
- 该方案依赖 Tailscale 账号/tailnet、MagicDNS、HTTPS 证书和 Funnel node attribute；手机不需要安装 Tailscale。Funnel 只允许公网 443/8443/10000，脚本将本地 17861 映射到公网 443。
- 作者环境未安装 Tailscale，此路径未做端到端 Funnel 验证；自建服务器和 Cloudflare 路径不变。

## 3. 目标

1. 在 iPhone 上通过固定 HTTPS 地址打开 Harness，登录（PWA 内配对，或扫码/登录链接）后，拥有完整 owner 权限；可看会话、发消息、审批、停止，与桌面 Harness 一致。
2. 在 Harness 左侧边栏新增顶部级入口“ZCode”；页面内能看 ZCode 桌面会话列表和对话（只读、自动刷新），并能在选定工作区新建 ZCode 命令行任务、看输出、追加消息、停止。
3. 在需要用户处理或任务结束时（Harness 会话、ZCode 手机任务、ZCode 桌面任务的状态变化），手机收到系统推送通知；点击通知进入 Harness/伴侣。
4. 开启手机访问时阻止 Mac 空闲睡眠（可开关；合盖仍会睡眠）。这是让手机“随时能连上并下发新任务”的必要条件，建议第一版包含。
5. 所有访问都要求 Harness owner 登录；不新增任何匿名数据接口。

## 4. 非目标

- 不做原生 iOS App、不上架、不签名。
- 不做多用户、分享、同事协作访问。
- 不实现 ZCode 官方移动端远程控制；不向正在运行的 ZCode 桌面会话写数据。
- 不接管 Codex、Claude Code 等其他 agent（结构上为以后留适配器位）。
- 不改变 Harness 现有聊天界面布局，也不改 ZCode 桌面 App。
- 不自动替用户做审批决定；手机只是让用户本人做决定。
- 不把会话、ZCode 数据库或消息同步到自建云端；数据只在本机和经过隧道时传输。

## 5. 约束

- Harness 版本：当前安装的 `0.3.0-rc.2`，Desktop profile。插件必须遵循 `dsh-doc` 的插件开发规则：以 bundle 形式安装在 workspace，用 `plugin_manager install_bundle` 安装；不改 profile 的 `package.json`/`cordis.patch.yml`；Host 侧通过公开服务和事件接入，Client 侧通过 slot 接入。
- Desktop Host 的 Web 服务端口每次启动随机（`--port 0`）。因此不能直接把 Cloudflare Tunnel 指向该端口；需要固定端口的本地环路桥接。
- Cloudflare 域名和 `cloudflared tunnel login` 的浏览器授权需要用户在场完成一次。
- ZCode 的本地数据位于 `~/.zcode/v2/tasks-index.sqlite`（任务索引）和 `~/.zcode/cli/db/db.sqlite`（会话与消息）；读取必须只读，不能干扰 ZCode Desktop 的写入。
- ZCode 命令行 App Server（`zcode app-server`）协议无公开文档，必须从已安装版本验证；其版本升级可能改变行为，适配层要能失败降级为提示，不得崩溃整个插件。
- Web Push 在 iPhone 上要求：添加到主屏幕后打开、iOS 16.4+、HTTPS。若不可用，用户体验可能降级为 Bark 推送。
- 插件自己的持久化遵循 `dsh-doc`：静态部署值（公网主机名、桥端口、固定路径）放 bundle 配置；运行期开关（保持唤醒、通知开关）放插件状态；密钥/凭据用 `ctx.credentials` 或 0600 文件；运行时不得改写用户 profile 的 `cordis.patch.yml`。

## 6. 总体架构

```text
iPhone（Safari / 主屏幕 PWA）
   │ HTTPS  https://<dsh-host>/
   ▼
Cloudflare 边缘
   │ Cloudflare Tunnel（named tunnel，TLS 终止）
   ▼
cloudflared（Mac 用户级 LaunchAgent）
   │ http://127.0.0.1:17861（固定端口，仅本机回环）
   ▼
dsh-mobile-companion 的本地桥（Host 插件内）
   │ HTTP + WebSocket Upgrade，保留 Host/Origin
   ▼
Harness Desktop Host Web Server（127.0.0.1:随机端口）
   ├─ Harness 原生 Web UI（手机端界面）
   ├─ dsh-mobile-companion Host 插件
   │    ├─ 手机访问设置区（二维码/登录链接/通知开关）
   │    ├─ /mobile/api/*（owner 鉴权）
   │    ├─ ZCode 只读适配器（SQLite）
   │    ├─ ZCode CLI 任务管理器（app-server stdio）
   │    ├─ Web Push 发送器 + 事件监听
   │    └─ 保持唤醒（caffeinate）
   └─ 现有认证、remoteConnection、会话、工具……

ZCode Desktop（独立 Electron 应用）
   ├─ 官方内置“移动端远程控制”（手机双向控制用）
   └─ 本地 SQLite（本项目只读）

Phone Web Push（Apple 推送服务） ◀── Host 发送加密推送
```

设计选择：隧道使用独立子域名（例如 `dsh.example.com`）根路径，不用路径前缀。这样 Harness 的 cookie、WebSocket、登录页和 QR 地址都不需要改写路径。

## 7. 组件与行为

### 7.1 dsh-mobile-companion bundle（Host + Client）

一个可在桌面上启用的 DSH bundle，包名 `dsh-mobile-companion`，用户可见名“手机伴侣”。

- `cordis.patch.yml` 插入 Host 行和 Client 行，并覆盖以下部署相关行：
  - `web-runtime.publicUrl = https://<dsh-host>/`
  - `connection.trustedHosts` 包含 `<dsh-host>`，并保留 profile 里已有的可信主机
  - 注意：bundle patch 的匹配覆盖会替换该行的完整 `config`。补丁必须完整保留 `web-runtime` 的 `surfaceContext`、`openBrowser`、`printUrl` 等现有字段，以及 `connection` 原有的可信主机列表；不能只写一个字段。若做不到干净覆盖，改用其它不破坏现有配置的接法，不要静默丢失字段。
  - 本插件的配置：桥端口（默认 `17861`）、公网主机名、ZCode 数据目录/可执行文件路径。
- Host 入口：ESM JS，负责桥、ZCode 适配、通知、事件监听。未安装 ZCode 或数据目录不可用时，仅禁用 ZCode 功能并给出说明，不影响 Harness。
- Client 入口：按 `dsh-doc` 模板注册 lazy client factory；使用 DSH 主题 token 和 locale 服务；不导入其他 Harness Client 包。

安装：用 `plugin_manager install_bundle` 从工作区目录安装；安装后按 Harness 提示重启/刷新，使其出现在 Plugins 列表。卸载/停用可在 Plugins 页面完成，桥随即关闭。安装前先在隔离 profile 验证启动不报错。

### 7.2 手机访问与登录

- 本地桥（Host 插件内）：绑定 `127.0.0.1:<桥端口>`，把 HTTP 和 WebSocket Upgrade 原样转发到 `ctx.webServer.port`。必须保留客户端发来的 `Host` 与 `Origin`（DSH 需要它们通过信任检查），并把 101 响应的双向流透传。桥只监听回环地址，不额外做鉴权；鉴权由 Harness 自己的 Connection/令牌/Cookie 机制负责。
- Cloudflare Tunnel：named tunnel，本地 ingress 指向 `http://127.0.0.1:17861`，DNS 指向对应子域名。通过用户级 LaunchAgent 常驻（避免依赖 DSH 进程拉起）。
- 登录入口：Client 注册一个 Settings 区“手机访问”（`settings.section`）。因为 built-in Remote connection 设置区在 Desktop 窗口被跳过，这个区由本插件提供，并调用已经挂载的 `ctx.remote.remoteConnection`：
  - 显示 advertised URL 和 availability。
  - “生成登录二维码/链接”：调用 `remoteConnection.create()`（一次性，2 分钟）或 `loginUrl()`（进程重启前有效，携带启动 token），在主人浏览器里显示二维码和链接、复制按钮。
  - 配对审批：列出待处理配对请求，允许批准/拒绝（`remoteConnection.pairingRequests()` / `decidePairing()`）。这是手机安装成主屏幕 PWA 后保证能登录的兜底路径。
  - 加载失败、未配置公网 URL、主机不可信时给出明确原因和重试。
  - 不在日志、服务器日志或持久存储中记录邀请凭据；只存在页面内存中。
  - 设置区可包含“手机已登录设备/注销”入口：通过 `ctx.remote.deviceHub` 提供的 Remote 方法实现；若其 UI 接入会让第一版过重，则留待后续，并在界面说明可在 Harness 设置中管理设备。
- 手机登录流程：Safari 打开公网地址，登录成功后 Share → “添加到主屏幕”；若主屏幕 PWA 与 Safari 不共享登录 Cookie，则在 PWA 自己的登录页发起配对请求，再从 Harness 设置 → 手机访问批准一次。二维码/登录链接用于快速登录；PWA 内配对是保证“装到主屏幕后仍已登录”的兜底路径。DSH 的 manifest 已支持 standalone；如需，可通过 `webserver/index-inject` 补 apple-mobile-web-app 相关 meta。
- 不需要改动 Desktop 的 Web 服务端口；桥在 Host 启动时读取 `ctx.webServer.port`，因此在随机端口下也能工作。实现时先在隔离 profile 中验证桥接，再装入真实 Desktop profile。

### 7.3 Web Push 通知（推荐方式）

- Host 生成一对 VAPID 密钥；私钥存放在 `$DSH_HOME` 下本插件专属状态目录（0600），公钥通过受保护的 `/mobile/api/push/key` 提供给已登录页面。订阅记录（endpoint、keys）存入同一目录、同样限制权限。
- Host 注册 `GET /mobile-companion-sw.js`（匿名，仅作为 Service Worker 脚本；含 `Service-Worker-Allowed: /`，不包含数据或密钥）。客户端在页面中以 `navigator.serviceWorker.register('/mobile-companion-sw.js', { scope: '/' })` 注册；SW 只处理 `push` 和 `notificationclick`，不拦截 fetch，不缓存页面。
- “手机访问”设置区提供“开启通知”按钮：请求 Notification 权限，创建 `pushManager.subscribe`，把订阅 POST 到 `/mobile/api/push/subscribe`。失败（未安装到主屏幕、非 HTTPS、权限拒绝）显示解释。
- 推送触发（Host 事件）：
  - `approval/request`：需要用户审批工具调用时。
  - `user-questions/request`：需要用户回答问题/选择时。
  - `session/event` 的 `turn/end`：任务结束（completed / error / max-tokens）；排除主动中止和 fork 这种用户已知的情况，并做去重。
  - `agent/error`：步骤或回合报错。
  - ZCode 手机任务的结束/出错（由任务管理器触发）。
  - ZCode 桌面任务完成/失败/等待交互：当通知开启且 ZCode 可用时，以低频率（约 10 秒）只读轮询 `tasks-index.sqlite`，只在状态变化时推送并去重。桌面会话的权限请求不能用本项目回答，通知里需提示需用 ZCode 官方移动端远程控制或回到桌面处理。
- 推送载荷只有“会话标题 + 已结束/需要审批/需要回答 + 会话 id + 时间”，不包含消息正文；同一会话使用 `tag` 合并；点击通知聚焦或打开 PWA（如 Harness 客户端支持会话深链则带 sessionId，否则打开应用）。
- 订阅失效（404/410）自动移除。提供“发送测试通知”按钮和通知总开关。
- 为什么推荐 Web Push：不需要再装一个通知 App，数据不经第三方 bot；代价是 iPhone 上必须安装 PWA 才能用。若 iPhone 实测不可用或延迟明显，再加 Bark（HTTP 推送，仅用外部 App 接收，不改变 Host 事件层，只新增一个通知 sink）。

### 7.4 ZCode 页面（只读桌面会话 + 手机任务）

入口与布局：

- 通过 `sidebar.panellist` 注册一个顶部级入口“ZCode”，通过 `main` 注册 key 为 `zcode` 的主面板（与 Plugins 页相同模式，用 `ctx.layout.selectPanel('zcode')` 打开）。
- 手机优先的列表/详情布局：顶部标题与“新建任务”，两个分段：“桌面会话”和“手机任务”；使用 DSH 的 `--dsw-alias-*` 主题 token 和现有页面间距/字号。
- 列表行：标题（截断）、工作区名、状态（运行/完成/失败/空闲）、更新时间。点开进入对话详情。桌面会话详情有“只读”标识；手机任务详情有输入框与停止按钮。

ZCode 桌面会话（只读）：

- 数据源：`~/.zcode/v2/tasks-index.sqlite` 的 `tasks` 表（task_id、title、workspace_path、task_status、mode、model、updated_at、unread_at），以及 `~/.zcode/cli/db/db.sqlite` 的 `message` 表（session_id、sequence、data JSON）。`data` 大致包含 role、time、内容块、模型与工具信息；需要一个健壮的投影器把文本、工具调用/结果、错误映射为可读块，对未知字段安全降级。
- 只读打开（SQLite read-only/WAL）；绝不写 ZCode 数据库。页面可见时轮询（约 1.5–2 秒）；隐藏时停止。数据库繁忙时短重试，不打断 ZCode。
- 任务索引与消息库的更新粒度可能只在消息/回合落盘时可见，因此 ZCode 桌面会话的“实时”是近实时，不承诺逐 token。此限制在页面说明中注明。
- 任务列表可排除 subagent_child 或不展示其详情，只显示主任务；按最近更新时间排序；默认显示最近若干条。

手机任务（ZCode CLI）：

- Host 任务管理器用真实 HOME 和工作区目录启动 `zcode app-server --stdio --surface terminal`（经 ZCode.app 自带的 Node/CLI 路径；如 ZCode 不在默认位置，可在配置中指定）。沿用 ZCode CLI 现有的账号/provider 配置；不携带或写入任何凭据到本项目工作区。
- 协议为换行分隔 JSON，无 jsonrpc 字段：请求 `{id, method, params}`，响应 `{id, result}` / `{id, error}`，服务器通知为 `{method, params}`。已确认存在 `session/create`、`session/send`、`session/stop`、`session/events`、`session/messages`、`session/list`、`session/subscribe` 等方法以及 `runtime/capabilities` 探活；实现前用隔离数据目录验证握手与事件格式。
- 新建任务表单：从 DSH 的 Workspaces 列表中选择工作区（也可回退到 ZCode recentProjects）；输入任务文本；模式选择（build/edit/plan/guarded/yolo），默认 `build`；不预填或绕过权限。手机任务只在 Harness 内可见、可交互；不依赖也不再写入 ZCode 桌面会话。
- 任务状态仅保存在 Host 内存中：DSH 退出时任务中止，重启后标记为已中断。这适合“离开前布置、在手机上跟进”的使用方式；第一版不做跨重启恢复。任务管理器会向通知层报告结束/失败。
- 失败时（未登录、模型不可用、协议不兼容、ZCode 升级）在详情区域给出可读错误，不伪造结果。
- 权限审批：ZCode 可能在修改前向客户端发权限请求。手机任务详情必须显示审批卡（选项以 ZCode 协议给出的为准，如允许/拒绝/记住选择），用户点选后由 Host 按协议回传；项目绝不自动批准或拒绝。实现前必须用隔离数据目录验证服务端发起的权限请求在 App Server 协议中的方向、请求 id 与响应格式。若验证发现不能可靠处理，则把手机任务的模式限制为不会触发审批的模式（如只读规划），并在界面明确说明，不能留一个会卡死的任务。

### 7.5 保持 Mac 唤醒（建议纳入，范围待确认）

- Harness Desktop 当前未阻止空闲睡眠；ZCode 桌面有 `keepAwakeWhileRunning` 设置，Harness 没有。若只在有任务运行时保持唤醒，任务结束/等待审批后 Mac 可能睡着，用户收到通知却连不上；手机也无法在空闲时下发新任务。
- 建议：手机访问处于启用状态时就持续保持唤醒（`caffeinate -i -s`，按实际参数调整），并提供一个显式开关；默认可开。用户可在桌前关闭。合盖睡眠无法由该机制阻止，界面需说明。
- 如果用户更在意电量，可改为只覆盖“有运行中/等待审批任务 + 宽限期”，但要接受空闲时手机连不上。这个取舍需要用户确认。

## 8. 鉴权与安全

- 所有 `/mobile/api/*` 路由使用 Harness WebServer 的 `required` 鉴权策略；未登录请求返回 401，不返回任何 ZCode 数据。Service Worker 脚本本身匿名可读，但不含任何个人数据。
- 公网唯一入口是 Cloudflare Tunnel；DSH 的 Host/Origin 信任列表只增加该子域；不使用通配符主机。桥只绑定回环。
- 登录二维码/Token 只给已登录 owner 的页面显示，不写日志、不持久化。二维码一次性有效；进程重启会使 token 链接失效；远程 cookie 默认 30 天。手机丢失时，第一版可通过停用插件/关闭隧道/重启 Host 并重新配对，以及后续接入 deviceHub 的注销操作来处置。
- 生成二维码/登录链接、批准配对、开启手机访问属于授予远程权限的操作，只由用户在 UI 中执行，不暴露为 agent 工具；保持唤醒和通知开关同理不由 agent 自动修改。
- 推荐使用 Cloudflare 的 HTTPS；不额外强制 Cloudflare Access，因为 Harness 已有 owner 鉴权。可选的 Cloudflare Access 作为额外门禁在文档中说明，不作为必需依赖。
- 使用的第三方服务：Cloudflare（流量转发，TLS 终止）、Apple 推送服务（Web Push，内容加密）、ZCode 官方移动端远程控制（如果用户启用，走其 relay，不属于本项目流量）。
- ZCode 读取永远只读；手机任务只通过 ZCode CLI 自身能力执行，不跨越 `--mode`/权限设置。
- ZCode 手机任务的权限请求由用户在手机页面决定；ZCode 桌面会话的权限请求在本项目内无法回应，只读视图只展示，交互走 ZCode 官方移动端远程控制或桌面。
- 不将 ZCode 桌面会话内容写入 Harness Session 日志（避免个人记录被再次持久化到别处）；只作为页面展示。

## 9. 安装与运维

1. 用户提供公网子域名（在 Cloudflare 账号内）。
2. 运行 `cloudflared tunnel login`（用户浏览器授权一次），创建 named tunnel、设置 DNS、写入 cloudflared 配置；安装用户级 LaunchAgent 运行隧道（不要求 sudo；若系统策略要求则提示用户操作）。
3. 构建插件 bundle（本仓库根目录），通过 Harness 的 Plugins 页或 `plugin_manager install_bundle` 安装到 Desktop profile；重启/刷新 Harness。bundle 的补丁会加入 `publicUrl`/`trustedHosts` 和插件配置。
4. 在 Harness 设置 → 手机访问 生成二维码/登录链接；iPhone Safari 登录；添加到主屏幕；如主屏幕 PWA 未继承登录，则在该 PWA 的登录页请求配对并在设置里批准；开启通知。
5. 验证 ZCode 只读页；测试新建一个手机 ZCode 任务；测试手机与桌面同步。
6. 回滚：Plugins 停用/卸载本 bundle；卸载 cloudflared LaunchAgent；从 Cloudflare 删除 DNS/隧道（可选）。停用插件后 Harness 仍可正常启动，公网地址返回 401/502，不泄露数据。

## 10. 验收标准

- iPhone 使用蜂窝网络（不连家庭 Wi-Fi）打开 `https://<dsh-host>/`，能通过二维码/链接或配对登录，看到 Harness 已有会话列表。
- 选择一个会话，实时看到新输出，能发送一条新指令并看到后续，能处理一次审批/问题，能停止一次运行。
- 手机可添加到主屏幕，重启 PWA 后仍已登录（必要时通过 PWA 内配对）；浏览器关闭时仍能收到 Web Push（至少：审批/提问和回合结束；ZCode 桌面任务状态变化如启用则一并验证）。
- Harness 设置中存在“手机访问”，能生成二维码/链接；未登录请求 `/mobile/api/*` 返回 401；无任何未鉴权的 ZCode 数据响应。
- ZCode 页显示最近 ZCode 桌面任务及其只读对话；只读查看路径不写入 ZCode 数据库（测试中校验该路径的数据库写入为 0；手机新建任务由 ZCode CLI 自身写入新会话，另行验证）；页面不可见时停止轮询。
- 从 ZCode 页新建一个手机任务，能实时看到输出、追加消息、停止；ZCode 发起权限请求时能在手机上看到并回应；任务失败时错误可读；不干扰正在运行的 ZCode 桌面会话。
- 开启手机访问并启用保持唤醒时，Mac 不因空闲进入睡眠；关闭开关后 caffeinate 结束；合盖睡眠的说明在界面可见。
- 插件停用后 Harness 正常启动；Cloudflare 隧道停止后本地 Harness 不受影响。
- 浏览器控制台/服务日志中不出现二维码登录凭据或 token。

## 11. 风险与对策

| 风险 | 影响 | 对策 |
|---|---|---|
| ZCode 内置移动端远程控制已经能满足要求 | 自建“只读 + CLI 任务”可能重复 | 第一版仍按用户选择交付；文档指出官方路径用于双向控制运行中的桌面会话；如果用户试用后认为重复，可缩减此处范围 |
| ZCode App Server 协议无文档，升级可能变动 | 手机任务失败 | 用版本探测与 `runtime/capabilities`；失败降级为清晰错误；只读浏览不受影响 |
| ZCode 桌面会话数据落盘滞后 | 只读页不是逐 token 实时 | 轮询+合并刷新；界面注明粒度；不承诺实时流 |
| 读取 SQLite 与 ZCode 写入并发 | 锁/损坏风险 | 严格只读连接；短超时与重试；绝不写入；在测试中校验无写入 |
| 端口固定被占用 | 手机访问不可用 | 桥端口可配置；启动失败给出日志与设置提示；本地 Harness 照常可用 |
| Desktop 升级改动插件 API/slot | 插件失效 | 只用公开服务/事件与已记录的 slot 注册方式；在隔离 profile 先验证；在文档中注明适用版本 |
| iPhone Web Push 不稳定/需安装主屏幕 | 收不到提醒 | 提供开关与测试按钮；准备 Bark 作为备用 sink；不把推送作为唯一入口 |
| 主屏幕 PWA 与 Safari 的登录 Cookie 不共享 | 安装后要求重新登录 | 桌面设置区支持配对请求审批；手机端在 PWA 内配对登录；端到端实测主屏幕 PWA |
| ZCode 权限请求协议处理不可靠 | 手机任务在需要审批时卡死 | 先隔离验证；UI 提供审批卡；无法验证时限制为不触发审批的模式并在界面说明 |
| 桌面任务权限请求无法在本项目里回应 | 用户能在通知里看到但无法操作 | 通过 ZCode 官方移动端远程控制处理；通知文案明确提示 |
| bundle patch 覆盖既有配置丢字段 | DSH 行为异常 | 补丁完整重写所需行并保留其它字段；安装前在隔离 profile 检查组合配置；不运行时改写用户 patch |
| Cloudflare 登录/域名配置需要人工步骤 | 部署延迟 | 设计时给出明确步骤；若暂时没有域名，可先以临时隧道验证本地桥，但固定地址仍依赖域名 |
| 安全暴露 | 未授权访问 | HTTPS + owner 鉴权 + 受信主机限制；不记录凭据；建议后续加 Cloudflare Access 或设备注销 |
| Mac 睡眠/合盖 | 手机查看时任务停止 | 保持唤醒设置覆盖空闲睡眠；在界面与文档明确合盖除外 |
| 只有一个 Mac 进程拥有 live 会话 | 无法通过其他 Harness 进程代理 | 采用插件运行在 Desktop Host 内，直接访问 live 服务；不通过单独的 web profile |

## 12. 实施顺序（里程碑）

1. **远程通路**：bundle 骨架（含图标/locale/详情文档）+ Host 桥 + Client 设置区（显示 URL、生成二维码/链接、配对审批）；Cloudflare named tunnel 与 LaunchAgent；iPhone 蜂窝登录并添加到主屏幕成功；验证主屏幕 PWA 的登录方式。先完成并实际验证这一条，再向下走。
2. **通知**：Service Worker、VAPID、订阅接口、事件触发与设置区按钮；在 iPhone 上实测（如不可用则接 Bark）。
3. **ZCode 只读页**：Host 路由、SQLite 只读投影、Client 列表/详情；用现有 ZCode 数据验证；同时验证可选的 ZCode 桌面任务低频率状态轮询。
4. **ZCode 手机任务**：CLI app-server 协议验证（含服务端权限请求）、任务管理器、表单/对话/停止/审批；用真实 ZCode 账号做一次最小任务测试。
5. **保持唤醒**（范围按用户确认）。
6. 完善异常与回滚文档，跑完验收与安全检查。

每个里程碑都要在测试后保留可用状态；如果第 4 步失败，前三步仍是完整可用的“看 Harness + 看 ZCode 桌面会话 + 手机通知”。

## 13. 需要用户补充/确认

1. 公网子域名（例如 `dsh.example.com`），以及 Cloudflare 账号可用性和域名所在 zone；需要用户配合一次 `cloudflared tunnel login` 浏览器授权。
2. 保持唤醒的范围：是否同意“手机访问启用期间保持 Mac 唤醒，默认开、可手动关闭”（建议）；或者只允许“有任务运行时 + 宽限期”。
3. iPhone 的 iOS 版本（设置 → 通用 → 关于本机）。Web Push 需要 iOS 16.4+ 且在添加到主屏幕后使用；如果更老，通知方案要改成 Bark 优先。
4. ZCode 的官方“移动端远程控制”可以现在就在 ZCode 里试一下；如果它已经能覆盖你给运行中桌面会话发消息的需求，本项目 ZCode 页可以只保留“看”和“手机新建任务”，不再扩展。
5. ZCode 桌面任务的状态变化（完成/失败/等待交互）也走本项目的手机推送吗？我建议默认开启，并允许在通知开关里关闭。
6. 如果 iPhone Web Push 实测不可用，是否同意加 Bark 作为通知备选。

---

附：工作目录将作为本项目的仓库根目录；插件 bundle 放在根目录，文档在 `docs/`，Cloudflare 辅助脚本在 `scripts/`。设计文档本身不改动任何已安装的 Harness 配置；安装步骤在实施阶段才执行。
