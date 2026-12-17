# 手机端 Harness 伴侣实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 实现并验证 `dsh-mobile-companion`：在 Harness Desktop 内提供手机远程访问、Web Push、ZCode 只读页与手机 ZCode 任务，并通过 Cloudflare Tunnel 让 iPhone 使用。

**Architecture:** 一个 DSH bundle（Host 插件 + Client 插件）。Host 在 Desktop Host 进程内运行：固定端口回环桥把 Cloudflare Tunnel 转到随机端口的 DSH Web 服务；自定义 `/mobile/api/*` 只接受 owner；SQLite 只读适配 ZCode；ZCode CLI `app-server` 子进程承载手机新任务；`caffeinate` 保持唤醒。Client 通过 Harness slots 增加“手机访问”设置区和“ZCode”顶部入口。

**Tech Stack:** Node 24 ESM、`node:sqlite`、esbuild + React（由 Harness 提供）、web-push（打入 Host 产物）、qrcode-generator（打入 Client 产物）、`node:test`、cloudflared、macOS caffeinate/launchctl。

**Spec:** `docs/superpowers/specs/2026-12-17-mobile-companion-design.md`

## Global Constraints

- 目标是当前安装的 Harness `0.3.0-rc.2` Desktop profile 与 iPhone iOS 18.7.8；复用 Harness Web UI 作为手机界面。
- 不改原生 Harness 界面；不向用户 profile 手写 `package.json`/`cordis.patch.yml`；插件只用 `plugin_manager install_bundle` 安装。
- `/mobile/api/*` 全部 `required` 鉴权并在 handler 里校验 `peer.principal.kind === 'owner'`；唯一匿名的插件路由是 Service Worker 脚本，且其中无个人数据。
- 不在日志、错误信息、提交的测试里出现二维码登录凭据、token、ZCode 凭据。
- ZCode 只读查看绝不写 `~/.zcode` 下的数据库；手机 ZCode 任务只通过 ZCode CLI 自身能力执行；权限请求必须由用户在手机点选，绝不自动批准/拒绝。
- 生产构建产物提交到 `lib/`（Host 与 Client）；运行时不需要 npm 安装依赖；esbuild/qrcode-generator/web-push 只是开发依赖。
- bundle patch 覆盖 `web-runtime`/`connection` 时保留它们现有 config 字段。
- 默认设置：手机访问配置存在时保持唤醒开启，通知开启；用户可在设置区关闭。
- 每一轮验证只使用已经连接的 Harness 页面、`cordis_inspect` 和用户手机；不为了截图另起浏览器、不改 HOME 或读取 token。

## Review Focus

- **dsh-app://app 与 HTTPS 双来源**：Desktop 窗口的同源请求会经 Electron 转发到 Host；手机请求走 Cloudflare。两端都必须能访问 `/mobile/api/*`，且 `fetch` 的 URL 都从当前 origin 相对解析。
- **桥的升级与信任**：Cloudflare 经隧道到桥再透传到 Host 的 WebSocket 必须保留 `Host` 与 `Origin`，否则登录后 API/流会被 403。桥测试覆盖 Upgrade 与 HTTP 请求头的原样透传。
- **认证失败路径**：无/非 owner peer 访问 API 必须 401/403；不可仅依赖前端隐藏按钮。测试直接调用 API handler 验证。
- **PWA 与 Safari 的分离存储**：主屏 PWA 可能未继承 Safari 登录；设置区必须提供配对审批，手机端能在 PWA 内部配对登录。
- **ZCode 服务端发起请求**：App Server 会发 `interaction/requestPermission`（以及 user input）请求；客户端必须保留请求 id、用原 id 回响应，并在子进程退出/取消时清理等待中的请求。测试用假 app-server 覆盖。
- **只读并发、进程清理**：SQLite 只在只读连接下查询；ZCode app-server/caffeinate 子进程在插件卸载或任务取消时必须结束，避免孤儿进程和数据库锁。

---

### Task 1: Bundle 骨架与构建流水线

**Files:**
- Create: `package.json`, `.gitignore`, `scripts/build.mjs`, `scripts/configure-deployment.mjs`, `cordis.patch.template.yml`, `src/host/index.js`, `src/client/index.jsx`, `locale/en.json`, `locale/zh.json`, `icon.svg`, `test/manifest.test.js`
- Create after build: `lib/index.js`, `lib/client.js`

**Interfaces:**
- `package.json` name `dsh-mobile-companion`，`exports`: `.` → `lib/index.js`，`./client` → `lib/client.js`，`./locale/*.json`，`./icon`；`dsh.client = { platform: 'web', immediately: true, inject: ['@deepseek-ai/dsh-client-connection','@deepseek-ai/dsh-api-remotes','@deepseek-ai/dsh-client-locale','@deepseek-ai/dsh-client-ui-layout','@deepseek-ai/dsh-client-ui-sidebar','@deepseek-ai/dsh-client-ui-settings','@deepseek-ai/dsh-client-ui-settings-general','@deepseek-ai/dsh-client-remote-connection'] }`。
- Host 构建产物导出 `inject = ['webServer']` 与 `apply(ctx, config)`。
- Client 构建产物是 `window.__ModuleLoader__.load({ id:'dsh-mobile-companion', factory() { ... return { inject, apply } } })`。
- `npm run build` 生成 Host 与 Client；`npm test` 运行 `node --test test`。

- [ ] **Step 1: 写 manifest/build 测试**

```js
// test/manifest.test.js
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
test('manifest and built artifacts', () => {
  const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url)))
  assert.equal(pkg.name, 'dsh-mobile-companion')
  assert.equal(pkg.dsh.client.platform, 'web')
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-remote-connection'))
  assert.ok(fs.existsSync(new URL('../lib/index.js', import.meta.url)))
  assert.match(fs.readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8'), /dsh-mobile-companion/)
})
```

- [ ] **Step 2: 运行测试确认失败**

Run: `npm test -- test/manifest.test.js`，Expected: FAIL（缺少 package.json/产物）。

- [ ] **Step 3: 创建 package、构建脚本和最小 Host/Client**

Host 入口先做空 `apply`。Client 入口先做空 `apply`、`inject = ['slots','locale']`。`scripts/build.mjs` 用 esbuild：Host `platform=node, format=esm, bundle=true, external=node:*`，Client `platform=browser, format=cjs, jsx=automatic, external=react`，并包上 module-loader wrapper。安装 `esbuild`、`qrcode-generator`、`web-push` 作为 devDependencies，加入 `.gitignore`（`node_modules/`、`cordis.patch.yml`）。

- [ ] **Step 4: 构建并运行测试**

Run: `npm install && npm run build && npm test`，Expected: PASS。

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json .gitignore scripts src locale icon.svg test/manifest.test.js
git commit -m "chore: scaffold mobile companion bundle"
```

### Task 2: 状态存储与本地桥

**Files:**
- Create: `src/host/state.js`, `src/host/bridge.js`, `test/state.test.js`, `test/bridge.test.js`
- Modify: `src/host/index.js`

**Interfaces:**
- `createStore({ dir, logger })` → `{ get(), update(mutator), path }`；状态 `{ version:1, settings:{keepAwake:true, notifier:true}, vapid:null, subscriptions:[] }` 保存在 `dir/state.json`（目录 0700，文件 0600）。
- `createBridge({ targetPort: () => number, port = 17861, host = '127.0.0.1', logger })` → `{ start(): Promise<number>, stop(): Promise<void>, status(): { listening:boolean, port:number, error?:string } }`。HTTP 与 Upgrade 均原样转发，保留 `Host`/`Origin`/Cookie，只绑定回环。

- [ ] **Step 1: 写失败测试**

`test/state.test.js` 断言首次 `get()` 返回默认值、`update` 后重开文件持久化且 mode 为 0o600。`test/bridge.test.js` 起一个带自定义响应头和 Upgrade echo 的临时 HTTP 服务器，经桥请求并断言响应、Host/Origin 头与 WebSocket 升级数据均保留。

- [ ] **Step 2: 跑测试确认失败**

Run: `npm test -- test/state.test.js test/bridge.test.js`，Expected: FAIL（模块不存在）。

- [ ] **Step 3: 实现 state 与 bridge**

桥的 HTTP 路径用 `http.request` 转发；`server.on('upgrade')` 用原始请求行/头连接到目标并用 `net` 双向 pipe。所有 socket 在 `stop()` 时销毁。

- [ ] **Step 4: 跑测试确认通过**

Run: `npm test`，Expected: PASS。

- [ ] **Step 5: Commit**

```bash
git add src/host/state.js src/host/bridge.js test/state.test.js test/bridge.test.js
git commit -m "feat: add host state store and loopback bridge"
```

### Task 3: Host API 与鉴权骨架

**Files:**
- Create: `src/host/api.js`, `src/host/routes.js`, `test/api.test.js`
- Modify: `src/host/index.js`

**Interfaces:**
- `createApi({ store, bridge, publicHost, config, logger, push?, zcode?, power? })` → `{ handle({ method, pathname, query, body, peer }) }`，返回 `{ status, body }`；peer 缺失 → 401，非 owner → 403。
- `registerRoutes(ctx, api, { serviceWorkerSource, logger })`：`webServer.register({ kind:'prefix', path:'/mobile/api', auth:'required', handler })`；HTTP adapter 只做 JSON 解析/响应，不绕过鉴权。
- 本轮端点：`GET /mobile/api/settings`、`POST /mobile/api/settings`（`{ keepAwake?, notifier? }`）。

- [ ] **Step 1: 写 API 测试**

```js
// test/api.test.js 关键断言
assert.equal((await api.handle({ ...req, peer: undefined })).status, 401)
assert.equal((await api.handle({ ...req, peer: { principal: { kind: 'guest' } } })).status, 403)
const out = await api.handle({ ...req, peer: ownerPeer, method: 'GET' })
assert.deepEqual(out.body.settings, { keepAwake: true, notifier: true })
```

- [ ] **Step 2: 跑测试确认失败**；Run: `npm test -- test/api.test.js`。

- [ ] **Step 3: 实现 API、路由适配器；Host apply 组装 state/bridge/api，并在 `ctx.effect` 中 start/stop 桥**

桥变量在 `apply` 时创建；`start()` 失败只记日志并把错误放进 status，不影响 Host 启动；路由的 `peer` 传给 API。

- [ ] **Step 4: 跑测试确认通过**；Run: `npm test`。

- [ ] **Step 5: Commit**

```bash
git add src/host/api.js src/host/routes.js src/host/index.js test/api.test.js
git commit -m "feat: add owner-only mobile API and route adapter"
```

### Task 4: Client 设置区（手机访问、二维码、配对）

**Files:**
- Create: `src/client/index.jsx`、`src/client/settings.jsx`、`src/client/qr.jsx`、`src/client/api.js`、`src/client/locales.js`、`src/client/styles.js`
- Modify: `src/client/index.jsx`、`src/client/locales.js`
- Test: `test/client-helpers.test.js`

**Interfaces:**
- `src/client/index.jsx` 的 `apply(ctx)` 注册 locale、slot；在非 Desktop 的 HTTPS 页面注册 Service Worker。
- Settings section：`ctx.slots.register({ name:'settings.section', id:'mobile-companion', order:30, label: () => t('settings.title'), inject: () => ({ remote: remoteConnection, localeFace }) }, MobileCompanionSettings)`。
- 组件从 `ctx.remote.remoteConnection` 调 `status(null)`、`create()`、`loginUrl()`、`pairingRequests()`、`decidePairing()`；处理 `RemoteResult` 的 ok/error；二维码在页面内存中。

- [ ] **Step 1: 写 helper 测试**：导入 `src/client/qr.js` 的 `buildQrSvg(url, size)`（或矩阵函数），断言生成的大小与二维码库输出一致；`test/client-helpers.test.js` 在 Node 运行。

- [ ] **Step 2: 跑测试确认失败**。

- [ ] **Step 3: 实现设置组件**

需要：生成二维码/登录链接按钮、倒计时/过期、复制、配对请求列表（批准/拒绝）、当前公网地址/可用性、桥状态（GET settings）、保持唤醒开关（POST settings）、通知开启/测试（Task 5 完成后接入）。桌面窗口不显示通知按钮，显示“在 iPhone 上开启”提示。加载/错误/空态都可见。

- [ ] **Step 4: 构建并跑测试**；Run: `npm run build && npm test`，Expected: PASS；检查 `lib/client.js` 含 `settings.section` 和 `mobile-companion`。

- [ ] **Step 5: Commit**

```bash
git add src/client test/client-helpers.test.js lib/client.js
git commit -m "feat: add phone access settings panel"
```

### Task 5: Web Push、通知事件与保持唤醒

**Files:**
- Create: `src/host/push.js`、`src/host/notifications.js`、`src/host/power.js`、`src/host/service-worker.js`
- Modify: `src/host/api.js`、`src/host/routes.js`、`src/host/index.js`、`src/client/settings.jsx`、`src/client/index.jsx`
- Test: `test/push.test.js`、`test/power.test.js`、`test/notifications.test.js`

**Interfaces:**
- `createPush({ store, publicHost, logger, sender? })` → `{ publicKey(), addSubscription(sub), removeSubscription(endpoint), notifyAll(payload), notifyTest(endpoint?) }`；默认 sender 用 `web-push`，注入 sender 用于测试。订阅失效（404/410）从 store 移除。
- `installNotifications({ ctx, push, store, logger, resolveTitle })`：监听 `approval/request`、`user-questions/request`、`session/event`（`turn/end`）、`agent/error`；waterfall 事件必须 `return next()`；仅在 `notifier` 开启且有订阅时发送。ZCode watcher 通过 `push.notifyAll` 使用同一通道。
- `createPower({ enabled, logger, spawn })` → `{ start(), stop(), refresh() }`；启用时 spawn `caffeinate -i -s -w <pid>`，关闭/卸载时 kill。
- API 增加：`GET /mobile/api/push/key`、`POST /mobile/api/push/subscribe`、`POST /mobile/api/push/unsubscribe`、`POST /mobile/api/push/test`；`PATCH/POST /mobile/api/settings` 修改后调用 `power.refresh()`。
- `GET /mobile-companion-sw.js`：anonymous 路由，`Service-Worker-Allowed: /`，只含 push/notificationclick 处理。

- [ ] **Step 1: 写测试**：注入 fake sender 验证 `notifyAll` 在成功、404、410 时的行为；spawn 依赖注入验证 power 在 enabled 变化时启动/停止；`approval/request` 测试保证 handler 调用 next。 
- [ ] **Step 2: 跑测试确认失败**。
- [ ] **Step 3: 实现**。VAPID 首次生成并写入 store；SW 注册在 client apply 中，非 Desktop/HTTPS 才做；Server 端订阅接口用 owner 鉴权。通知正文只含标题/原因/session id。
- [ ] **Step 4: 构建 + 测试**；Run: `npm run build && npm test`。
- [ ] **Step 5: Commit**

```bash
git add src/host src/client test lib/index.js lib/client.js
git commit -m "feat: add web push notifications and keep-awake"
```

### Task 6: ZCode 桌面会话只读后端与状态通知

**Files:**
- Create: `src/host/zcode-read.js`、`src/host/zcode-watch.js`、`test/zcode-read.test.js`、`test/zcode-watch.test.js`
- Modify: `src/host/api.js`、`src/host/index.js`

**Interfaces:**
- `createZcodeReader({ root, logger })` → `{ available(), listDesktopTasks({ limit=20 }), getDesktopTask({ id, limit=200 }) }`；`normalizeTranscript(messages, parts)` 可按 `message_id` 聚合。
- Task summary `{ id,title,workspacePath,status,mode,model,updatedAt }`；detail 加 `{ messages: [{ id, role, ts, blocks }] }`，blocks 为 text / reasoning / tool / error。
- API：`GET /mobile/api/zcode/desktop/tasks`、`GET /mobile/api/zcode/desktop/tasks/:id`。只读 SQLite，`busy_timeout`，不写库。
- `createDesktopTaskWatcher({ reader, notify, intervalMs=10000, logger })`：首次快照不通知；状态从运行中/等待变为 completed/error 时调用 notify；`stop()` 清 timer。

- [ ] **Step 1: 写测试**：用 `node:sqlite` 创建临时 ZCode 形状数据库（`tasks`、`message`、`part` 表），插入合成行，断言列表/详情/状态排序与 block 归一化；对真实风格的 JSON 做解析。watcher 用 fake reader 断言只在状态变化时通知。断言查询前后 SQLite 文件内容/mtime 不变。
- [ ] **Step 2: 跑测试确认失败**。
- [ ] **Step 3: 实现只读适配器、路由、watcher；在 Host apply 中按间隔启动**。ZCode 不可用时 `available()` false 且 API 返回空列表/错误说明，不抛异常。
- [ ] **Step 4: 跑测试确认通过**。
- [ ] **Step 5: Commit**

```bash
git add src/host/zcode-read.js src/host/zcode-watch.js test/zcode-read.test.js test/zcode-watch.test.js
git commit -m "feat: add read-only ZCode desktop view backend"
```

### Task 7: ZCode 页面（桌面会话查看）

**Files:**
- Create: `src/client/zcode.jsx`
- Modify: `src/client/index.jsx`、`src/client/styles.js`、`src/client/api.js`

**Interfaces:**
- 注册 `sidebar.panellist`（id `zcode`, label `ZCode`）与 `main`（key `zcode`）；组件主导航 `ctx.layout.selectPanel` 由 sidebar 处理。
- 列表/详情使用 `GET /mobile/api/zcode/desktop/tasks` 和 `.../:id`；仅页面可见时轮询列表（3s）；请求失败/空/加载状态完整。

- [ ] **Step 1: 写构建冒烟测试**：构建后 `lib/client.js` 包含 `sidebar.panellist` 和 `main` 注册字符串（或导入 source 检查导出）；测试先失败。
- [ ] **Step 2: 实现组件**：手机优先的列表/详情、只读标识、返回按钮、刷新按钮/自动刷新；使用 `--dsw-alias-*` token 与自建样式。
- [ ] **Step 3: 构建 + 测试**；Run: `npm run build && npm test`。
- [ ] **Step 4: Commit**

```bash
git add src/client/zcode.jsx src/client/index.jsx src/client/styles.js src/client/api.js
git commit -m "feat: add ZCode mobile page for desktop sessions"
```

### Task 8: ZCode 手机任务（App Server 协议 + 权限审批）

**Files:**
- Create: `src/host/zcode-protocol.js`、`src/host/zcode-tasks.js`、`test/zcode-protocol.test.js`、`test/zcode-tasks.test.js`
- Modify: `src/host/api.js`、`src/host/index.js`、`src/client/zcode.jsx`、`src/client/styles.js`

**Interfaces:**
- `createProtocolClient({ spawnChild, logger })` → `{ request(method, params), onRequest(handler), onNotification(handler), dispose() }`。NDJSON：请求 `{id,method,params}`，响应 `{id,result|error}`，通知 `{method,params}`，服务端请求 `{id,method,params}`，客户端响应 `{id,result|error}`。
- 通过 `runtime/capabilities` 探活；`session/create` 创建任务、`session/send` 续发、`session/stop` 停止、按实际协议订阅事件；`interaction/requestPermission` 与 `interaction/requestUserInput` 服务端请求转成 task.pendingPermission / pendingUserInput，并等待用户回应。权限响应使用 options[i].response（`decision`、`reason?`、`modifiedInput?`）作为 result；用户输入使用 `{action:'accept'|'decline'|'cancel', content?}`。绝不自动回应。
- `createTaskManager({ protocolFactory, workspaces, logger, notify })` → task list/detail/create/send/stop/answerPermission/answerUserInput；子进程退出/错误清理等待请求并标记失败。
- API：`GET/POST /mobile/api/zcode/tasks`、`GET /mobile/api/zcode/tasks/:id`、`POST .../:id/input`、`POST .../:id/stop`、`POST .../:id/permission`、`POST .../:id/user-input`、`GET /mobile/api/zcode/workspaces`。
- 手机任务界面：新建表单（工作区、模式默认 build、输入）、详情对话、停止按钮、权限卡和用户输入卡。

- [ ] **Step 1: 写协议单测**：用 PassThrough 假子进程模拟 NDJSON 响应、服务端 permission request，断言客户端只在用户回应后才发送带相同 id 的 result，且请求超时/退出时待处理项被清理；用假 task manager 验证任务状态迁移。
- [ ] **Step 2: 跑测试确认失败**。
- [ ] **Step 3: 实现协议客户端与任务管理器**。先用隔离 ZCode data 目录探活并核对 `session/create`/`send` 参数与事件流；确认 provider 配置 env；不得把 provider token 写入仓库。权限只在用户动作后回应。
- [ ] **Step 4: 构建 + 测试**；Run: `npm run build && npm test`。
- [ ] **Step 5: Commit**

```bash
git add src/host/zcode-protocol.js src/host/zcode-tasks.js src/host/api.js src/host/index.js src/client/zcode.jsx src/client/styles.js test
git commit -m "feat: add ZCode mobile tasks with permission approval"
```

### Task 9: 部署、安装、验收

**Files:**
- Create/Modify: `cordis.patch.yml`（由 `scripts/configure-deployment.mjs` 生成）、`scripts/setup-cloudflare.mjs`、`docs/DETAIL.md`、`locale/*.json`、`icon.svg`、`README.md`

**Interfaces:**
- `node scripts/configure-deployment.mjs <public-host>` 用固定桥端口 17861 生成 bundle patch，覆盖 `web-runtime.publicUrl`、`connection.trustedHosts` 并保留其现有常量字段。
- `node scripts/setup-cloudflare.mjs <zone> <hostname>`：确认已登录，创建/复用 named tunnel，设置 DNS，写专用 config，安装/加载用户级 LaunchAgent；重复运行保持幂等。
- 安装：通过 `plugin_manager` `install_bundle` 指向仓库根目录；不直接写 profile 文件。

- [ ] **Step 1: 写部署配置测试**：传入 `example.com` 断言生成的 patch 含 `publicUrl: https://example.com/`、`trustedHosts: [example.com]`、保留 `surfaceContext` 等字段。
- [ ] **Step 2: 完成 Cloudflare 登录（用户唯一交互步骤），取得 zone 名；运行部署脚本并验证 `https://<host>` 在无 cookie 时返回 DSH 登录页/401；验证桥仅监听 127.0.0.1:17861。**
- [ ] **Step 3: 安装 bundle，确认 Host 行、设置区 slot、ZCode 入口已注册（`cordis_inspect`），检查日志无错误；让用户完成 iPhone 主屏 PWA 登录/配对。**
- [ ] **Step 4: 按设计文档第 10 节逐条验收**：手机蜂窝访问、实时看 Harness/发消息/审批、推送、ZCode 只读页、手机 ZCode 任务（含一个权限请求）、保持唤醒；用测试和用户设备证据记录结果。
- [ ] **Step 5: 写清安装/卸载/回滚说明并 commit；更新设计文档中的验证范围限制。**
- [ ] **Step 6: 完成 UI/UX 审查与最终验证；只报告实际验证过的内容，未验证项明确写出。**

```bash
git add cordis.patch.yml scripts/setup-cloudflare.mjs docs locale icon.svg README.md
git commit -m "feat: add deployment automation and user docs"
```
