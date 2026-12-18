window.__ModuleLoader__.load({
  id: "dsh-mobile-companion",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.jsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// src/client/locales.js
var import_react = __toESM(require("react"), 1);
var NS = "mobileCompanion";
function useTranslator(localeFace) {
  import_react.default.useSyncExternalStore(localeFace.subscribe, localeFace.snapshot, localeFace.snapshot);
  return localeFace.bind(NS);
}
var zh = {
  "settings.nav": "手机访问",
  "settings.title": "手机访问",
  "settings.description": "让 iPhone 通过公网 HTTPS 使用 Harness。",
  "remote.card": "公网入口",
  "remote.current": "当前地址",
  "remote.none": "尚未配置公网地址",
  "remote.loading": "正在检查公网地址…",
  "remote.refresh": "刷新",
  "remote.available": "公网地址已就绪，可以配对登录。",
  "remote.unreachable": "需要先在 Harness 中配置可从手机访问的 HTTPS 公网地址。",
  "remote.untrusted": "公网地址尚未加入可信主机列表。",
  "remote.unknown": "公网状态尚未确认。",
  "remote.statusFailed": "读取公网状态失败，请重试。",
  "remote.createQr": "生成登录二维码",
  "remote.newQr": "刷新二维码",
  "remote.creating": "正在生成…",
  "remote.qrLabel": "登录二维码",
  "remote.expires": "二维码剩余",
  "remote.scanHint": "用 iPhone 相机或 Safari 扫码。二维码一次性有效。",
  "remote.copyLogin": "复制登录链接",
  "remote.loginLink": "登录链接",
  "remote.cancelQr": "取消二维码",
  "remote.cancelFailed": "取消二维码失败，请重试。",
  "remote.ticket.pending": "等待扫码…",
  "remote.ticket.none": "二维码状态不可用，请重新生成。",
  "remote.ticket.used": "二维码已使用。",
  "remote.ticket.expired": "二维码已过期。",
  "remote.ticket.cancelled": "二维码已取消。",
  "remote.ticket.replaced": "二维码已被新的替换。",
  "remote.copying": "正在复制…",
  "remote.copied": "已复制",
  "remote.copyLoginUnavailable": "当前部署未提供登录链接。",
  "remote.linkHint": "登录链接等同于本机启动凭据，只发送给你自己的手机。",
  "remote.pwaHint": "在 iPhone Safari 打开地址并添加到主屏幕。若主屏幕应用未继承登录，请在应用内重新配对。",
  "remote.createFailed": "无法生成二维码，请稍后重试。",
  "remote.copyFailed": "复制失败，请重试。",
  "pairing.card": "配对请求",
  "pairing.loading": "正在读取配对请求…",
  "pairing.empty": "没有待处理的配对请求。",
  "pairing.hint": "在手机登录页点击配对，这里会出现带配对码的请求。核对来源后允许。",
  "pairing.code": "配对码",
  "pairing.allow": "允许",
  "pairing.deny": "拒绝",
  "pairing.failed": "配对操作失败，请重试。",
  "pairing.readFailed": "读取配对请求失败。",
  "pairing.source": "来源",
  "mobile.card": "手机访问设置",
  "mobile.bridge": "本地桥接",
  "mobile.bridgeRunning": "正在监听",
  "mobile.bridgeStopped": "未启动",
  "mobile.bridgeError": "启动失败",
  "mobile.keepAwake": "保持 Mac 唤醒",
  "mobile.keepAwakeNote": "开启后，空闲时手机也能连接；合盖仍会睡眠。",
  "mobile.settingsLoading": "正在读取设置…",
  "mobile.settingsFailed": "读取设置失败。",
  "mobile.retry": "重试",
  "mobile.deviceNote": "已登录设备的管理与注销请在 Harness 的设备设置中完成。",
  "mobile.officialRemoteTitle": "ZCode 官方远程控制",
  "mobile.officialRemote": "官方 remote 链接",
  "mobile.officialRemoteNote": "从 ZCode Desktop 的“移动端远程控制”复制链接并粘贴。链接只保存在本机插件状态，用于在 ZCode 页显示官方 remote 入口和二维码；实际输入、附件和审批仍在 ZCode 官方 remote 中完成。",
  "mobile.officialRemotePlaceholder": "粘贴 ZCode 官方 remote 链接（https://…）",
  "mobile.officialRemoteSave": "保存链接",
  "mobile.officialRemoteSaving": "正在保存…",
  "mobile.officialRemoteClear": "清除",
  "mobile.officialRemoteInvalid": "请输入以 https:// 开头的有效 ZCode 官方 remote 链接。",
  "mobile.saveFailed": "保存设置失败。",
  "mobile.notifier": "接收通知",
  "mobile.notifierNote": "关闭后，Harness 与 ZCode 的审批、问答和任务提醒都会暂停。",
  "push.cardTitle": "系统通知",
  "push.hint": "任务结束、需要审批或回答时，在 iPhone 上提醒你。",
  "push.desktop": "请在 iPhone 主屏幕应用中开启通知。",
  "push.unsupported": "当前环境不支持 Web Push 通知。",
  "push.iosInstall": "请先将此页面添加到 iPhone 主屏幕，再从主屏幕应用内开启通知。",
  "push.loading": "正在检查通知状态…",
  "push.loadFailed": "无法读取通知配置，请稍后重试。",
  "push.retry": "重试",
  "push.denied": "通知权限已被拒绝。请在 iPhone 系统设置中重新允许。",
  "push.notSubscribed": "此设备尚未开启通知。",
  "push.enable": "开启通知",
  "push.enabling": "正在开启…",
  "push.enabled": "此设备已开启通知。",
  "push.needsRefresh": "通知配置已变化，请重新开启通知。",
  "push.reenable": "重新开启通知",
  "push.test": "发送测试通知",
  "push.testing": "正在发送…",
  "push.testSent": "测试通知已发送，请查看通知中心。",
  "push.testFailed": "发送失败，或当前没有可用的订阅设备。",
  "push.disable": "关闭此设备通知",
  "push.disabling": "正在关闭…",
  "push.disabled": "此设备通知已关闭。",
  "push.enableFailed": "开启通知失败，请稍后再试。",
  "push.disableFailed": "关闭通知失败，请稍后再试。",
  "push.masterOff": "接收通知的总开关当前已关闭，开启后才会收到提醒。",
  "push.syncFailed": "同步此设备订阅失败，请重新开启通知。",
  "zcode.nav": "ZCode",
  "zcode.title": "ZCode",
  "zcode.segment.desktop": "桌面会话",
  "zcode.segment.phone": "手机任务",
  "zcode.newTask": "新建手机任务",
  "zcode.phoneBadge": "CLI",
  "zcode.phoneNotice": "手机任务由 ZCode CLI 执行，不会写入 ZCode 桌面会话。",
  "zcode.desktopNotice": "桌面会话约每 2 秒刷新，不是逐 token；桌面审批请回到 ZCode Desktop 或官方远程控制处理。",
  "zcode.official.title": "ZCode 官方远程控制",
  "zcode.official.note": "已有会话的新消息、附件和审批请在 ZCode 官方移动端远程控制中完成。这个入口只负责打开官方 remote，不会在 Harness 中代替它发送。",
  "zcode.official.open": "打开 ZCode 官方远程",
  "zcode.official.notConfigured": "尚未配置官方 remote 链接。请在 Mac 的 ZCode Desktop 打开“移动端远程控制”，复制链接，再粘贴到 Harness 的“设置 → 手机访问”。",
  "zcode.official.desktopRunning": "需要 ZCode Desktop 保持运行。",
  "zcode.official.qrLabel": "ZCode 官方远程控制二维码",
  "zcode.phoneUnavailable": "ZCode 手机任务当前不可用。",
  "zcode.phoneEmpty": "还没有手机 ZCode 任务。",
  "zcode.phoneUntitled": "未命名任务",
  "zcode.phone.loading": "正在加载手机任务…",
  "zcode.phone.loadingDetail": "正在加载任务内容…",
  "zcode.phone.loadFailed": "读取手机任务失败。",
  "zcode.phone.detailFailed": "读取任务内容失败。",
  "zcode.phone.detailFallback": "ZCode 手机任务",
  "zcode.phone.emptyDetail": "这个任务还没有消息。",
  "zcode.phone.stop": "停止",
  "zcode.phone.stopping": "正在停止…",
  "zcode.phone.composerPlaceholder": "继续发送消息…",
  "zcode.phone.send": "发送",
  "zcode.phone.sending": "正在发送…",
  "zcode.phone.messageRequired": "请输入消息。",
  "zcode.phone.actionFailed": "操作失败，请重试。",
  "zcode.phone.firstMessageNotSent": "任务已创建，但首条内容尚未确认发送。你可以直接在这里重试。",
  "zcode.newTask.title": "新建 ZCode 任务",
  "zcode.newTask.workspace": "工作区",
  "zcode.newTask.workspacePlaceholder": "选择工作区",
  "zcode.newTask.mode": "模式",
  "zcode.newTask.modeHint": "构建/编辑可能修改工作区；受保护更谨慎；YOLO 可能不询问直接执行，请确认工作区。",
  "zcode.newTask.content": "任务内容",
  "zcode.newTask.contentPlaceholder": "描述要在这个工作区完成的任务…",
  "zcode.newTask.create": "创建并发送",
  "zcode.newTask.creating": "正在创建…",
  "zcode.newTask.createFailed": "创建任务失败，请重试。",
  "zcode.newTask.noWorkspaces": "没有可用的工作区。请先在 Harness 中创建或选择一个工作区。",
  "zcode.newTask.loadingWorkspaces": "正在读取工作区…",
  "zcode.newTask.workspacesFailed": "读取工作区失败。",
  "zcode.newTask.contentRequired": "请输入任务内容。",
  "zcode.permission.title": "需要审批",
  "zcode.permission.tool": "工具",
  "zcode.permission.risk": "风险",
  "zcode.risk.low": "低",
  "zcode.risk.medium": "中",
  "zcode.risk.high": "高",
  "zcode.permission.input": "输入",
  "zcode.permission.submitting": "正在提交…",
  "zcode.permission.failed": "提交审批失败，请重试。",
  "zcode.input.title": "需要你回答",
  "zcode.input.submitting": "正在提交…",
  "zcode.input.submit": "提交",
  "zcode.input.decline": "拒绝",
  "zcode.input.cancel": "取消",
  "zcode.input.other": "其他回答…",
  "zcode.input.freeTextPlaceholder": "输入回答…",
  "zcode.input.questionsRequired": "请回答所有问题，或选择拒绝。",
  "zcode.input.answerRequired": "请输入回答。",
  "zcode.input.planTitle": "计划审批",
  "zcode.input.planQuestion": "是否按此计划开始实现？",
  "zcode.input.planHint": "同意：开始按计划实现。要求修改：把意见发回给 ZCode。拒绝：不按此计划继续；取消：结束本次请求。",
  "zcode.input.approve": "同意",
  "zcode.input.requestChanges": "要求修改",
  "zcode.input.feedback": "修改意见…",
  "zcode.input.feedbackRequired": "请填写修改意见。",
  "zcode.input.mcpTitle": "需要补充信息",
  "zcode.input.mcpJson": "以 JSON 对象提交",
  "zcode.input.mcpSchema": "请求结构",
  "zcode.input.invalidJson": "请输入有效的 JSON 对象。",
  "zcode.input.failed": "提交回答失败，请重试。",
  "zcode.input.unknown": "无法显示这个输入请求，请选择拒绝或取消。",
  "zcode.refresh": "刷新",
  "zcode.retry": "重试",
  "zcode.back": "返回",
  "zcode.readOnly": "只读",
  "zcode.loading": "正在加载 ZCode 会话…",
  "zcode.loadingDetail": "正在加载会话内容…",
  "zcode.loadFailed": "读取 ZCode 数据失败。",
  "zcode.detailFailed": "读取会话内容失败。",
  "zcode.refreshFailed": "刷新失败，正在显示上次读取的内容。",
  "zcode.unavailable": "未找到 ZCode 数据。请确认已安装 ZCode Desktop 且至少运行过一次。",
  "zcode.empty": "还没有 ZCode 桌面会话。",
  "zcode.emptyDetail": "这个会话还没有可显示的消息。",
  "zcode.untitled": "未命名会话",
  "zcode.noWorkspace": "未知工作区",
  "zcode.detailFallback": "ZCode 会话",
  "zcode.truncated": "仅显示最近的一部分消息。",
  "zcode.truncatedBlock": "内容过长，已截断。",
  "zcode.jumpLatest": "跳到最新",
  "zcode.preview": "预览",
  "zcode.reasoning": "思考",
  "zcode.tool.input": "输入",
  "zcode.tool.output": "输出",
  "zcode.tool.fallback": "工具",
  "zcode.role.user": "你",
  "zcode.role.assistant": "ZCode",
  "zcode.role.unknown": "消息",
  "zcode.status.running": "运行中",
  "zcode.status.completed": "已完成",
  "zcode.status.error": "失败",
  "zcode.status.idle": "空闲",
  "zcode.status.waiting": "等待处理",
  "zcode.status.unknown": "未知",
  "zcode.status.cancelled": "已取消",
  "zcode.status.pending": "等待中",
  "zcode.mode.build": "构建",
  "zcode.mode.edit": "编辑",
  "zcode.mode.plan": "规划",
  "zcode.mode.guarded": "受保护",
  "zcode.mode.yolo": "YOLO"
};
var en = {
  "settings.nav": "Phone access",
  "settings.title": "Phone access",
  "settings.description": "Use Harness from your iPhone over HTTPS.",
  "remote.card": "Public endpoint",
  "remote.current": "Current address",
  "remote.none": "No public address configured",
  "remote.loading": "Checking the public endpoint…",
  "remote.refresh": "Refresh",
  "remote.available": "The public endpoint is ready for pairing.",
  "remote.unreachable": "Configure an HTTPS address reachable from your phone in Harness first.",
  "remote.untrusted": "The public address is not in the trusted host list.",
  "remote.unknown": "The public endpoint status is unknown.",
  "remote.statusFailed": "Could not read the public endpoint status. Try again.",
  "remote.createQr": "Create login QR code",
  "remote.newQr": "Refresh QR code",
  "remote.creating": "Creating…",
  "remote.qrLabel": "Login QR code",
  "remote.expires": "QR code expires in",
  "remote.scanHint": "Scan with the iPhone Camera or Safari. The code works once.",
  "remote.copyLogin": "Copy login link",
  "remote.loginLink": "Login link",
  "remote.cancelQr": "Cancel QR",
  "remote.cancelFailed": "Could not cancel the QR code. Try again.",
  "remote.ticket.pending": "Waiting for scan…",
  "remote.ticket.none": "QR status is unavailable. Create a new one.",
  "remote.ticket.used": "QR code used.",
  "remote.ticket.expired": "QR code expired.",
  "remote.ticket.cancelled": "QR code cancelled.",
  "remote.ticket.replaced": "QR code was replaced.",
  "remote.copying": "Copying…",
  "remote.copied": "Copied",
  "remote.copyLoginUnavailable": "This deployment does not offer a login link.",
  "remote.linkHint": "The login link is equivalent to this Host's launch credential. Send it only to your own phone.",
  "remote.pwaHint": "Open the address in iPhone Safari and add it to the Home Screen. If the home-screen app does not inherit the login, pair again inside it.",
  "remote.createFailed": "Could not create a QR code. Try again.",
  "remote.copyFailed": "Copy failed. Try again.",
  "pairing.card": "Pairing requests",
  "pairing.loading": "Loading pairing requests…",
  "pairing.empty": "No pending pairing requests.",
  "pairing.hint": "Request pairing from the phone login page, then compare the code shown here and allow it.",
  "pairing.code": "Pairing code",
  "pairing.allow": "Allow",
  "pairing.deny": "Deny",
  "pairing.failed": "Pairing action failed. Try again.",
  "pairing.readFailed": "Could not read pairing requests.",
  "pairing.source": "Source",
  "mobile.card": "Phone access settings",
  "mobile.bridge": "Local bridge",
  "mobile.bridgeRunning": "Listening on",
  "mobile.bridgeStopped": "Not running",
  "mobile.bridgeError": "Failed to start",
  "mobile.keepAwake": "Keep the Mac awake",
  "mobile.keepAwakeNote": "When enabled, the phone can connect while idle. Closing the lid still sleeps the Mac.",
  "mobile.settingsLoading": "Loading settings…",
  "mobile.settingsFailed": "Could not load settings.",
  "mobile.retry": "Retry",
  "mobile.deviceNote": "Manage or sign out signed-in devices in Harness device settings.",
  "mobile.officialRemoteTitle": "ZCode official remote control",
  "mobile.officialRemote": "Official remote link",
  "mobile.officialRemoteNote": "Copy the link from ZCode Desktop → Mobile remote control and paste it here. The link is stored only in this Mac plugin state and used for the official remote entry and QR in the ZCode page. Messages, attachments, and approvals still happen in the official ZCode remote.",
  "mobile.officialRemotePlaceholder": "Paste the ZCode official remote link (https://…)",
  "mobile.officialRemoteSave": "Save link",
  "mobile.officialRemoteSaving": "Saving…",
  "mobile.officialRemoteClear": "Clear",
  "mobile.officialRemoteInvalid": "Enter a valid ZCode official remote link starting with https://.",
  "mobile.saveFailed": "Could not save settings.",
  "mobile.notifier": "Receive notifications",
  "mobile.notifierNote": "When off, Harness and ZCode approval, question, and task notifications are paused.",
  "push.cardTitle": "Notifications",
  "push.hint": "Get notified on your iPhone when a turn finishes or needs approval or an answer.",
  "push.desktop": "Enable notifications inside the iPhone Home Screen app.",
  "push.unsupported": "This environment does not support Web Push notifications.",
  "push.iosInstall": "Add this page to your iPhone Home Screen first, then enable notifications inside the Home Screen app.",
  "push.loading": "Checking notification status…",
  "push.loadFailed": "Could not read the notification configuration. Try again later.",
  "push.retry": "Retry",
  "push.denied": "Notification permission is denied. Allow it again in iPhone Settings.",
  "push.notSubscribed": "Notifications are not enabled on this device.",
  "push.enable": "Enable notifications",
  "push.enabling": "Enabling…",
  "push.enabled": "Notifications are enabled on this device.",
  "push.needsRefresh": "The notification configuration changed. Enable notifications again.",
  "push.reenable": "Enable notifications again",
  "push.test": "Send test notification",
  "push.testing": "Sending…",
  "push.testSent": "Test notification sent. Check Notification Center.",
  "push.testFailed": "Sending failed, or there is no subscribed device.",
  "push.disable": "Disable notifications on this device",
  "push.disabling": "Disabling…",
  "push.disabled": "Notifications are disabled on this device.",
  "push.enableFailed": "Could not enable notifications. Try again.",
  "push.disableFailed": "Could not disable notifications. Try again.",
  "push.masterOff": "The master notification switch is off. Turn it on to receive reminders.",
  "push.syncFailed": "Could not sync this device subscription. Enable notifications again.",
  "zcode.nav": "ZCode",
  "zcode.title": "ZCode",
  "zcode.segment.desktop": "Desktop sessions",
  "zcode.segment.phone": "Phone tasks",
  "zcode.newTask": "New phone task",
  "zcode.phoneBadge": "CLI",
  "zcode.phoneNotice": "Phone tasks run through the ZCode CLI and never write to desktop sessions.",
  "zcode.desktopNotice": "Desktop sessions refresh about every 2 seconds, not token by token. Handle desktop approvals in ZCode Desktop or official remote control.",
  "zcode.official.title": "ZCode official remote control",
  "zcode.official.note": "New messages, attachments, and approvals for existing sessions are handled by the official ZCode mobile remote control. This entry only opens the official remote; it does not send in Harness.",
  "zcode.official.open": "Open ZCode official remote",
  "zcode.official.notConfigured": 'No official remote link is configured. In ZCode Desktop open "Mobile remote control", copy the link, then paste it in Harness Settings → Phone access.',
  "zcode.official.desktopRunning": "ZCode Desktop must stay running.",
  "zcode.official.qrLabel": "ZCode official remote QR code",
  "zcode.phoneUnavailable": "ZCode phone tasks are currently unavailable.",
  "zcode.phoneEmpty": "No phone ZCode tasks yet.",
  "zcode.phoneUntitled": "Untitled task",
  "zcode.phone.loading": "Loading phone tasks…",
  "zcode.phone.loadingDetail": "Loading task…",
  "zcode.phone.loadFailed": "Could not load phone tasks.",
  "zcode.phone.detailFailed": "Could not load this task.",
  "zcode.phone.detailFallback": "ZCode phone task",
  "zcode.phone.emptyDetail": "This task has no messages yet.",
  "zcode.phone.stop": "Stop",
  "zcode.phone.stopping": "Stopping…",
  "zcode.phone.composerPlaceholder": "Send another message…",
  "zcode.phone.send": "Send",
  "zcode.phone.sending": "Sending…",
  "zcode.phone.messageRequired": "Enter a message.",
  "zcode.phone.actionFailed": "Action failed. Try again.",
  "zcode.phone.firstMessageNotSent": "The task was created, but its first message was not confirmed as sent. Try again here.",
  "zcode.newTask.title": "New ZCode task",
  "zcode.newTask.workspace": "Workspace",
  "zcode.newTask.workspacePlaceholder": "Choose a workspace",
  "zcode.newTask.mode": "Mode",
  "zcode.newTask.modeHint": "Build and edit may change the workspace. Guarded asks more. YOLO may act without asking; check the workspace.",
  "zcode.newTask.content": "Task",
  "zcode.newTask.contentPlaceholder": "Describe what to do in this workspace…",
  "zcode.newTask.create": "Create and send",
  "zcode.newTask.creating": "Creating…",
  "zcode.newTask.createFailed": "Could not create the task. Try again.",
  "zcode.newTask.noWorkspaces": "No workspaces available. Create or choose a workspace in Harness first.",
  "zcode.newTask.loadingWorkspaces": "Loading workspaces…",
  "zcode.newTask.workspacesFailed": "Could not load workspaces.",
  "zcode.newTask.contentRequired": "Enter a task first.",
  "zcode.permission.title": "Approval needed",
  "zcode.permission.tool": "Tool",
  "zcode.permission.risk": "Risk",
  "zcode.risk.low": "Low",
  "zcode.risk.medium": "Medium",
  "zcode.risk.high": "High",
  "zcode.permission.input": "Input",
  "zcode.permission.submitting": "Submitting…",
  "zcode.permission.failed": "Could not submit approval. Try again.",
  "zcode.input.title": "Your input needed",
  "zcode.input.submitting": "Submitting…",
  "zcode.input.submit": "Submit",
  "zcode.input.decline": "Decline",
  "zcode.input.cancel": "Cancel",
  "zcode.input.other": "Other answer…",
  "zcode.input.freeTextPlaceholder": "Type an answer…",
  "zcode.input.questionsRequired": "Answer every question or decline.",
  "zcode.input.answerRequired": "Enter an answer.",
  "zcode.input.planTitle": "Plan approval",
  "zcode.input.planQuestion": "Start implementing this plan?",
  "zcode.input.planHint": "Approve starts the plan. Request changes sends your feedback to ZCode. Decline stops this plan; Cancel ends this request.",
  "zcode.input.approve": "Approve",
  "zcode.input.requestChanges": "Request changes",
  "zcode.input.feedback": "Feedback…",
  "zcode.input.feedbackRequired": "Enter feedback first.",
  "zcode.input.mcpTitle": "More information needed",
  "zcode.input.mcpJson": "Submit as a JSON object",
  "zcode.input.mcpSchema": "Request schema",
  "zcode.input.invalidJson": "Enter a valid JSON object.",
  "zcode.input.failed": "Could not submit your answer. Try again.",
  "zcode.input.unknown": "This request cannot be displayed. Decline or cancel it.",
  "zcode.refresh": "Refresh",
  "zcode.retry": "Retry",
  "zcode.back": "Back",
  "zcode.readOnly": "Read-only",
  "zcode.loading": "Loading ZCode sessions…",
  "zcode.loadingDetail": "Loading session…",
  "zcode.loadFailed": "Could not load ZCode data.",
  "zcode.detailFailed": "Could not load this session.",
  "zcode.refreshFailed": "Refresh failed. Showing the last loaded content.",
  "zcode.unavailable": "No ZCode data found. Make sure ZCode Desktop is installed and has been run at least once.",
  "zcode.empty": "No ZCode desktop sessions yet.",
  "zcode.emptyDetail": "This session has no displayable messages yet.",
  "zcode.untitled": "Untitled session",
  "zcode.noWorkspace": "Unknown workspace",
  "zcode.detailFallback": "ZCode session",
  "zcode.truncated": "Only recent messages are shown.",
  "zcode.truncatedBlock": "Content was truncated because it is long.",
  "zcode.jumpLatest": "Jump to latest",
  "zcode.preview": "Preview",
  "zcode.reasoning": "Reasoning",
  "zcode.tool.input": "Input",
  "zcode.tool.output": "Output",
  "zcode.tool.fallback": "Tool",
  "zcode.role.user": "You",
  "zcode.role.assistant": "ZCode",
  "zcode.role.unknown": "Message",
  "zcode.status.running": "Running",
  "zcode.status.completed": "Completed",
  "zcode.status.error": "Failed",
  "zcode.status.idle": "Idle",
  "zcode.status.waiting": "Waiting",
  "zcode.status.unknown": "Unknown",
  "zcode.status.cancelled": "Cancelled",
  "zcode.status.pending": "Pending",
  "zcode.mode.build": "Build",
  "zcode.mode.edit": "Edit",
  "zcode.mode.plan": "Plan",
  "zcode.mode.guarded": "Guarded",
  "zcode.mode.yolo": "YOLO"
};
function dictionaries() {
  return { zh, en, ja: en, es: en, fr: en, de: en, ru: en, pt: en };
}

// src/client/settings.jsx
var import_react4 = __toESM(require("react"), 1);

// src/client/api.js
var ZCODE_OFFICIAL_REMOTE_URL_MAX = 2048;
function normalizeZcodeOfficialRemoteUrl(value) {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  if (trimmed.length === 0 || trimmed.length > ZCODE_OFFICIAL_REMOTE_URL_MAX) return "";
  let url;
  try {
    url = new URL(trimmed);
  } catch {
    return "";
  }
  if (url.protocol !== "https:") return "";
  if (url.username || url.password) return "";
  return trimmed;
}
async function request(pathname, options = {}) {
  const url = new URL(pathname, document.baseURI);
  const init = {
    method: options.method ?? "GET",
    credentials: "same-origin",
    cache: "no-store",
    headers: { accept: "application/json" },
    signal: options.signal
  };
  if (options.body !== void 0) {
    init.headers["content-type"] = "application/json";
    init.body = JSON.stringify(options.body);
  }
  const response = await fetch(url, init);
  const text = await response.text();
  let data;
  try {
    data = text === "" ? void 0 : JSON.parse(text);
  } catch {
    data = void 0;
  }
  if (!response.ok) {
    const message = typeof data?.error === "string" ? data.error : `HTTP ${response.status}`;
    throw new Error(message);
  }
  return data;
}
var getSettings = () => request("/mobile/api/settings");
var updateSettings = (patch) => request("/mobile/api/settings", { method: "PATCH", body: patch });
var getPushKey = () => request("/mobile/api/push/key");
var subscribePush = (subscription) => request("/mobile/api/push/subscribe", { method: "POST", body: subscription });
var unsubscribePush = (endpoint) => request("/mobile/api/push/unsubscribe", { method: "POST", body: { endpoint } });
var sendTestNotification = (endpoint) => request("/mobile/api/push/test", {
  method: "POST",
  body: endpoint ? { endpoint } : {}
});
var getZcodeDesktopTasks = (limit = 20, signal) => request(
  `/mobile/api/zcode/desktop/tasks?limit=${encodeURIComponent(limit)}`,
  { signal }
);
var getZcodeDesktopTask = (id, limit = 200, signal) => request(
  `/mobile/api/zcode/desktop/tasks/${encodeURIComponent(id)}?limit=${encodeURIComponent(limit)}`,
  { signal }
);
var getZcodePhoneTasks = (signal) => request("/mobile/api/zcode/tasks", { signal });
var getZcodePhoneTask = (id, signal) => request(
  `/mobile/api/zcode/tasks/${encodeURIComponent(id)}`,
  { signal }
);
var getZcodePhoneWorkspaces = (signal) => request("/mobile/api/zcode/workspaces", { signal });
var createZcodePhoneTask = (draft) => request("/mobile/api/zcode/tasks", {
  method: "POST",
  body: draft
});
var sendZcodePhoneInput = (id, content) => request(
  `/mobile/api/zcode/tasks/${encodeURIComponent(id)}/input`,
  { method: "POST", body: { content } }
);
var stopZcodePhoneTask = (id) => request(
  `/mobile/api/zcode/tasks/${encodeURIComponent(id)}/stop`,
  { method: "POST", body: {} }
);
var answerZcodePhonePermission = (id, body) => request(
  `/mobile/api/zcode/tasks/${encodeURIComponent(id)}/permission`,
  { method: "POST", body }
);
var answerZcodePhoneUserInput = (id, body) => request(
  `/mobile/api/zcode/tasks/${encodeURIComponent(id)}/user-input`,
  { method: "POST", body }
);

// src/client/notification-card.jsx
var import_react2 = __toESM(require("react"), 1);

// src/client/push.js
var SERVICE_WORKER_PATH = "/mobile-companion-sw.js";
function pushError(code) {
  const error = new Error(code);
  error.code = code;
  return error;
}
function withTimeout(promise, timeoutMs, code) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(pushError(code)), timeoutMs);
    Promise.resolve(promise).then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}
function isDesktopPage() {
  try {
    return typeof globalThis !== "undefined" && "dshDesktop" in globalThis;
  } catch {
    return false;
  }
}
function isAppleMobile() {
  try {
    const ua = navigator.userAgent || "";
    return /iPad|iPhone|iPod/.test(ua) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  } catch {
    return false;
  }
}
function isStandaloneApp() {
  try {
    if (typeof window.matchMedia === "function" && window.matchMedia("(display-mode: standalone)").matches) return true;
    return window.navigator.standalone === true;
  } catch {
    return false;
  }
}
function supportsWebPush() {
  try {
    return !isDesktopPage() && typeof window !== "undefined" && window.location.protocol === "https:" && window.isSecureContext === true && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  } catch {
    return false;
  }
}
function shouldRegisterServiceWorker() {
  try {
    return !isDesktopPage() && typeof window !== "undefined" && window.location.protocol === "https:" && "serviceWorker" in navigator;
  } catch {
    return false;
  }
}
async function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) throw pushError("unsupported");
  if (isDesktopPage()) throw pushError("desktop");
  return navigator.serviceWorker.register(SERVICE_WORKER_PATH, { scope: "/" });
}
async function ensureRegistration() {
  if (!("serviceWorker" in navigator)) throw pushError("unsupported");
  await withTimeout(registerServiceWorker(), 8e3, "registration-timeout");
  return withTimeout(navigator.serviceWorker.ready, 8e3, "registration-timeout");
}
function urlBase64ToUint8Array(value) {
  if (typeof value !== "string" || value.length === 0) throw pushError("push-key-missing");
  const padding = "=".repeat((4 - value.length % 4) % 4);
  const base64 = (value + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(base64);
  const bytes = new Uint8Array(raw.length);
  for (let index = 0; index < raw.length; index += 1) bytes[index] = raw.charCodeAt(index);
  return bytes;
}
function sameBytes(left, right) {
  if (!left || !right || left.length !== right.length) return false;
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) return false;
  }
  return true;
}
function subscriptionMatchesKey(subscription, publicKey) {
  try {
    const current = subscription?.options?.applicationServerKey;
    if (!current) return false;
    const actual = current instanceof ArrayBuffer ? new Uint8Array(current) : ArrayBuffer.isView(current) ? new Uint8Array(current.buffer, current.byteOffset, current.byteLength) : null;
    return sameBytes(actual, urlBase64ToUint8Array(publicKey));
  } catch {
    return false;
  }
}
async function getPushState() {
  if (isDesktopPage()) return { phase: "desktop" };
  if (isAppleMobile() && !isStandaloneApp()) return { phase: "ios-install" };
  if (!supportsWebPush()) return { phase: "unsupported" };
  const permission = window.Notification.permission;
  if (permission === "denied") {
    return { phase: "ready", permission, subscribed: false, keyMatches: true, publicKey: null, subscription: null };
  }
  const keyData = await getPushKey();
  const publicKey = keyData?.publicKey;
  if (typeof publicKey !== "string" || publicKey.length === 0) throw pushError("push-key-missing");
  const registration = await ensureRegistration();
  const subscription = await registration.pushManager.getSubscription();
  return {
    phase: "ready",
    permission,
    subscribed: subscription !== null,
    keyMatches: subscription ? subscriptionMatchesKey(subscription, publicKey) : true,
    publicKey,
    subscription
  };
}
async function requestPushPermission() {
  if (typeof window.Notification === "undefined") throw pushError("unsupported");
  if (window.Notification.permission === "granted") return "granted";
  if (window.Notification.permission === "denied") throw pushError("permission-denied");
  const result = await window.Notification.requestPermission();
  if (result !== "granted") throw pushError("permission-denied");
  return result;
}
async function enablePush(publicKeyOrGetter) {
  if (isDesktopPage()) throw pushError("desktop");
  if (isAppleMobile() && !isStandaloneApp()) throw pushError("ios-install");
  if (!supportsWebPush()) throw pushError("unsupported");
  await requestPushPermission();
  const publicKey = typeof publicKeyOrGetter === "function" ? await publicKeyOrGetter() : publicKeyOrGetter;
  if (typeof publicKey !== "string" || publicKey.length === 0) throw pushError("push-key-missing");
  const applicationServerKey = urlBase64ToUint8Array(publicKey);
  const registration = await ensureRegistration();
  let subscription = await registration.pushManager.getSubscription();
  if (subscription && !subscriptionMatchesKey(subscription, publicKey)) {
    await subscription.unsubscribe();
    subscription = null;
  }
  if (!subscription) {
    try {
      subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey });
    } catch (error) {
      if (error?.name === "NotAllowedError" || error?.name === "SecurityError") {
        throw pushError("permission-denied");
      }
      throw pushError("subscribe-failed");
    }
  }
  const json = subscription.toJSON();
  if (!json || !json.keys) throw pushError("subscription-incomplete");
  await subscribePush(json);
  return { subscription, publicKey };
}
async function disablePush() {
  if (!supportsWebPush()) throw pushError("unsupported");
  const registration = await navigator.serviceWorker.getRegistration();
  if (!registration) return false;
  const subscription = await registration.pushManager.getSubscription();
  if (!subscription) return false;
  try {
    await unsubscribePush(subscription.endpoint);
  } catch {
  }
  await subscription.unsubscribe();
  return true;
}

// src/client/notification-card.jsx
function enableErrorKey(error) {
  if (error?.code === "permission-denied") return "push.denied";
  if (error?.code === "ios-install") return "push.iosInstall";
  if (error?.code === "unsupported") return "push.unsupported";
  return "push.enableFailed";
}
function NotificationCard({ t, notifier, onToggleNotifier, saving }) {
  const desktop = isDesktopPage();
  const notifierOn = notifier !== false;
  const [state, setState] = import_react2.default.useState({ phase: "loading" });
  const [busy, setBusy] = import_react2.default.useState(null);
  const [message, setMessage] = import_react2.default.useState(null);
  const [reload, setReload] = import_react2.default.useState(0);
  const mounted = import_react2.default.useRef(true);
  import_react2.default.useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  import_react2.default.useEffect(() => {
    let alive = true;
    async function load() {
      if (desktop) {
        setState({ phase: "desktop" });
        return;
      }
      setMessage(null);
      try {
        const next = await getPushState();
        if (!alive) return;
        if (next.phase === "ready" && next.permission === "granted" && next.subscription && next.keyMatches) {
          try {
            await subscribePush(next.subscription.toJSON());
          } catch {
            if (!alive) return;
            next.keyMatches = false;
            setMessage({ type: "error", key: "push.syncFailed" });
          }
        }
        if (alive) setState(next);
      } catch {
        if (alive) setState({ phase: "error" });
      }
    }
    void load();
    return () => {
      alive = false;
    };
  }, [desktop, reload]);
  async function onEnable() {
    if (busy) return;
    setBusy("enable");
    setMessage(null);
    try {
      const result = await enablePush(state.publicKey);
      if (!mounted.current) return;
      setState({
        phase: "ready",
        permission: "granted",
        subscribed: true,
        keyMatches: true,
        publicKey: result.publicKey,
        subscription: result.subscription
      });
      setMessage({ type: "success", key: "push.enabled" });
    } catch (error) {
      if (!mounted.current) return;
      if (error?.code === "permission-denied") setReload((value) => value + 1);
      else setMessage({ type: "error", key: enableErrorKey(error) });
    } finally {
      if (mounted.current) setBusy(null);
    }
  }
  async function onTest() {
    if (busy || !state.subscription) return;
    setBusy("test");
    setMessage(null);
    try {
      const result = await sendTestNotification(state.subscription.endpoint);
      if (!mounted.current) return;
      if (result?.sent > 0) setMessage({ type: "success", key: "push.testSent" });
      else setMessage({ type: "error", key: "push.testFailed" });
    } catch {
      if (mounted.current) setMessage({ type: "error", key: "push.testFailed" });
    } finally {
      if (mounted.current) setBusy(null);
    }
  }
  async function onDisable() {
    if (busy) return;
    setBusy("disable");
    setMessage(null);
    try {
      await disablePush();
      if (!mounted.current) return;
      setState((current) => ({ ...current, subscribed: false, subscription: null, keyMatches: true }));
      setMessage({ type: "success", key: "push.disabled" });
    } catch {
      if (mounted.current) setMessage({ type: "error", key: "push.disableFailed" });
    } finally {
      if (mounted.current) setBusy(null);
    }
  }
  let content;
  if (state.phase === "desktop") {
    content = /* @__PURE__ */ import_react2.default.createElement("p", { className: "dshmc-note" }, t("push.desktop"));
  } else if (state.phase === "ios-install") {
    content = /* @__PURE__ */ import_react2.default.createElement("p", { className: "dshmc-note" }, t("push.iosInstall"));
  } else if (state.phase === "unsupported") {
    content = /* @__PURE__ */ import_react2.default.createElement("p", { className: "dshmc-note" }, t("push.unsupported"));
  } else if (state.phase === "loading") {
    content = /* @__PURE__ */ import_react2.default.createElement("p", { className: "dshmc-note" }, t("push.loading"));
  } else if (state.phase === "error") {
    content = /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("p", { className: "dshmc-note dshmc-error" }, t("push.loadFailed")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "dshmc-row" }, /* @__PURE__ */ import_react2.default.createElement(
      "button",
      {
        className: "dshmc-button dshmc-button-outline",
        type: "button",
        onClick: () => setReload((value) => value + 1)
      },
      t("push.retry")
    )));
  } else if (state.permission === "denied") {
    content = /* @__PURE__ */ import_react2.default.createElement("p", { className: "dshmc-note" }, t("push.denied"));
  } else {
    const deviceReady = state.permission === "granted" && state.subscribed && state.keyMatches;
    const canDeliver = deviceReady && notifierOn;
    const needsRefresh = state.permission === "granted" && state.subscribed && !state.keyMatches;
    const statusText = !notifierOn ? t("push.masterOff") : canDeliver ? t("push.enabled") : needsRefresh ? t("push.needsRefresh") : t("push.notSubscribed");
    content = /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("p", { className: `dshmc-note${canDeliver ? " dshmc-success" : !notifierOn ? " dshmc-warn" : ""}` }, statusText), /* @__PURE__ */ import_react2.default.createElement("div", { className: "dshmc-row" }, deviceReady ? /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement(
      "button",
      {
        className: "dshmc-button dshmc-button-outline",
        type: "button",
        onClick: onTest,
        disabled: busy !== null || !notifierOn
      },
      busy === "test" ? t("push.testing") : t("push.test")
    ), /* @__PURE__ */ import_react2.default.createElement(
      "button",
      {
        className: "dshmc-button dshmc-button-ghost",
        type: "button",
        onClick: onDisable,
        disabled: busy !== null
      },
      busy === "disable" ? t("push.disabling") : t("push.disable")
    )) : /* @__PURE__ */ import_react2.default.createElement(
      "button",
      {
        className: "dshmc-button dshmc-button-filled",
        type: "button",
        onClick: onEnable,
        disabled: busy !== null
      },
      busy === "enable" ? t("push.enabling") : needsRefresh ? t("push.reenable") : t("push.enable")
    )), message ? /* @__PURE__ */ import_react2.default.createElement("p", { className: `dshmc-note ${message.type === "success" ? "dshmc-success" : "dshmc-error"}` }, t(message.key)) : null);
  }
  return /* @__PURE__ */ import_react2.default.createElement("section", { className: "dshmc-card" }, /* @__PURE__ */ import_react2.default.createElement("h3", { className: "dshmc-card-title" }, t("push.cardTitle")), /* @__PURE__ */ import_react2.default.createElement("p", { className: "dshmc-note" }, t("push.hint")), content, typeof notifier === "boolean" ? /* @__PURE__ */ import_react2.default.createElement("div", { className: "dshmc-option" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "dshmc-option-text" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "dshmc-option-title" }, t("mobile.notifier")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "dshmc-option-note" }, t("mobile.notifierNote"))), /* @__PURE__ */ import_react2.default.createElement(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": notifier,
      "aria-label": t("mobile.notifier"),
      className: "dshmc-switch",
      onClick: onToggleNotifier,
      disabled: saving === true
    },
    /* @__PURE__ */ import_react2.default.createElement("span", { className: "dshmc-switch-knob" })
  )) : null);
}

// src/client/qr.jsx
var import_react3 = __toESM(require("react"), 1);

// node_modules/qrcode-generator/dist/qrcode.mjs
var qrcode = function(typeNumber, errorCorrectionLevel) {
  const PAD0 = 236;
  const PAD1 = 17;
  let _typeNumber = typeNumber;
  const _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
  let _modules = null;
  let _moduleCount = 0;
  let _dataCache = null;
  const _dataList = [];
  const _this = {};
  const makeImpl = function(test, maskPattern) {
    _moduleCount = _typeNumber * 4 + 17;
    _modules = (function(moduleCount) {
      const modules = new Array(moduleCount);
      for (let row = 0; row < moduleCount; row += 1) {
        modules[row] = new Array(moduleCount);
        for (let col = 0; col < moduleCount; col += 1) {
          modules[row][col] = null;
        }
      }
      return modules;
    })(_moduleCount);
    setupPositionProbePattern(0, 0);
    setupPositionProbePattern(_moduleCount - 7, 0);
    setupPositionProbePattern(0, _moduleCount - 7);
    setupPositionAdjustPattern();
    setupTimingPattern();
    setupTypeInfo(test, maskPattern);
    if (_typeNumber >= 7) {
      setupTypeNumber(test);
    }
    if (_dataCache == null) {
      _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
    }
    mapData(_dataCache, maskPattern);
  };
  const setupPositionProbePattern = function(row, col) {
    for (let r = -1; r <= 7; r += 1) {
      if (row + r <= -1 || _moduleCount <= row + r) continue;
      for (let c = -1; c <= 7; c += 1) {
        if (col + c <= -1 || _moduleCount <= col + c) continue;
        if (0 <= r && r <= 6 && (c == 0 || c == 6) || 0 <= c && c <= 6 && (r == 0 || r == 6) || 2 <= r && r <= 4 && 2 <= c && c <= 4) {
          _modules[row + r][col + c] = true;
        } else {
          _modules[row + r][col + c] = false;
        }
      }
    }
  };
  const getBestMaskPattern = function() {
    let minLostPoint = 0;
    let pattern = 0;
    for (let i = 0; i < 8; i += 1) {
      makeImpl(true, i);
      const lostPoint = QRUtil.getLostPoint(_this);
      if (i == 0 || minLostPoint > lostPoint) {
        minLostPoint = lostPoint;
        pattern = i;
      }
    }
    return pattern;
  };
  const setupTimingPattern = function() {
    for (let r = 8; r < _moduleCount - 8; r += 1) {
      if (_modules[r][6] != null) {
        continue;
      }
      _modules[r][6] = r % 2 == 0;
    }
    for (let c = 8; c < _moduleCount - 8; c += 1) {
      if (_modules[6][c] != null) {
        continue;
      }
      _modules[6][c] = c % 2 == 0;
    }
  };
  const setupPositionAdjustPattern = function() {
    const pos = QRUtil.getPatternPosition(_typeNumber);
    for (let i = 0; i < pos.length; i += 1) {
      for (let j = 0; j < pos.length; j += 1) {
        const row = pos[i];
        const col = pos[j];
        if (_modules[row][col] != null) {
          continue;
        }
        for (let r = -2; r <= 2; r += 1) {
          for (let c = -2; c <= 2; c += 1) {
            if (r == -2 || r == 2 || c == -2 || c == 2 || r == 0 && c == 0) {
              _modules[row + r][col + c] = true;
            } else {
              _modules[row + r][col + c] = false;
            }
          }
        }
      }
    }
  };
  const setupTypeNumber = function(test) {
    const bits = QRUtil.getBCHTypeNumber(_typeNumber);
    for (let i = 0; i < 18; i += 1) {
      const mod = !test && (bits >> i & 1) == 1;
      _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
    }
    for (let i = 0; i < 18; i += 1) {
      const mod = !test && (bits >> i & 1) == 1;
      _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
    }
  };
  const setupTypeInfo = function(test, maskPattern) {
    const data = _errorCorrectionLevel << 3 | maskPattern;
    const bits = QRUtil.getBCHTypeInfo(data);
    for (let i = 0; i < 15; i += 1) {
      const mod = !test && (bits >> i & 1) == 1;
      if (i < 6) {
        _modules[i][8] = mod;
      } else if (i < 8) {
        _modules[i + 1][8] = mod;
      } else {
        _modules[_moduleCount - 15 + i][8] = mod;
      }
    }
    for (let i = 0; i < 15; i += 1) {
      const mod = !test && (bits >> i & 1) == 1;
      if (i < 8) {
        _modules[8][_moduleCount - i - 1] = mod;
      } else if (i < 9) {
        _modules[8][15 - i - 1 + 1] = mod;
      } else {
        _modules[8][15 - i - 1] = mod;
      }
    }
    _modules[_moduleCount - 8][8] = !test;
  };
  const mapData = function(data, maskPattern) {
    let inc = -1;
    let row = _moduleCount - 1;
    let bitIndex = 7;
    let byteIndex = 0;
    const maskFunc = QRUtil.getMaskFunction(maskPattern);
    for (let col = _moduleCount - 1; col > 0; col -= 2) {
      if (col == 6) col -= 1;
      while (true) {
        for (let c = 0; c < 2; c += 1) {
          if (_modules[row][col - c] == null) {
            let dark = false;
            if (byteIndex < data.length) {
              dark = (data[byteIndex] >>> bitIndex & 1) == 1;
            }
            const mask = maskFunc(row, col - c);
            if (mask) {
              dark = !dark;
            }
            _modules[row][col - c] = dark;
            bitIndex -= 1;
            if (bitIndex == -1) {
              byteIndex += 1;
              bitIndex = 7;
            }
          }
        }
        row += inc;
        if (row < 0 || _moduleCount <= row) {
          row -= inc;
          inc = -inc;
          break;
        }
      }
    }
  };
  const createBytes = function(buffer, rsBlocks) {
    let offset = 0;
    let maxDcCount = 0;
    let maxEcCount = 0;
    const dcdata = new Array(rsBlocks.length);
    const ecdata = new Array(rsBlocks.length);
    for (let r = 0; r < rsBlocks.length; r += 1) {
      const dcCount = rsBlocks[r].dataCount;
      const ecCount = rsBlocks[r].totalCount - dcCount;
      maxDcCount = Math.max(maxDcCount, dcCount);
      maxEcCount = Math.max(maxEcCount, ecCount);
      dcdata[r] = new Array(dcCount);
      for (let i = 0; i < dcdata[r].length; i += 1) {
        dcdata[r][i] = 255 & buffer.getBuffer()[i + offset];
      }
      offset += dcCount;
      const rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
      const rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);
      const modPoly = rawPoly.mod(rsPoly);
      ecdata[r] = new Array(rsPoly.getLength() - 1);
      for (let i = 0; i < ecdata[r].length; i += 1) {
        const modIndex = i + modPoly.getLength() - ecdata[r].length;
        ecdata[r][i] = modIndex >= 0 ? modPoly.getAt(modIndex) : 0;
      }
    }
    let totalCodeCount = 0;
    for (let i = 0; i < rsBlocks.length; i += 1) {
      totalCodeCount += rsBlocks[i].totalCount;
    }
    const data = new Array(totalCodeCount);
    let index = 0;
    for (let i = 0; i < maxDcCount; i += 1) {
      for (let r = 0; r < rsBlocks.length; r += 1) {
        if (i < dcdata[r].length) {
          data[index] = dcdata[r][i];
          index += 1;
        }
      }
    }
    for (let i = 0; i < maxEcCount; i += 1) {
      for (let r = 0; r < rsBlocks.length; r += 1) {
        if (i < ecdata[r].length) {
          data[index] = ecdata[r][i];
          index += 1;
        }
      }
    }
    return data;
  };
  const createData = function(typeNumber2, errorCorrectionLevel2, dataList) {
    const rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, errorCorrectionLevel2);
    const buffer = qrBitBuffer();
    for (let i = 0; i < dataList.length; i += 1) {
      const data = dataList[i];
      buffer.put(data.getMode(), 4);
      buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
      data.write(buffer);
    }
    let totalDataCount = 0;
    for (let i = 0; i < rsBlocks.length; i += 1) {
      totalDataCount += rsBlocks[i].dataCount;
    }
    if (buffer.getLengthInBits() > totalDataCount * 8) {
      throw "code length overflow. (" + buffer.getLengthInBits() + ">" + totalDataCount * 8 + ")";
    }
    if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
      buffer.put(0, 4);
    }
    while (buffer.getLengthInBits() % 8 != 0) {
      buffer.putBit(false);
    }
    while (true) {
      if (buffer.getLengthInBits() >= totalDataCount * 8) {
        break;
      }
      buffer.put(PAD0, 8);
      if (buffer.getLengthInBits() >= totalDataCount * 8) {
        break;
      }
      buffer.put(PAD1, 8);
    }
    return createBytes(buffer, rsBlocks);
  };
  _this.addData = function(data, mode) {
    mode = mode || "Byte";
    let newData = null;
    switch (mode) {
      case "Numeric":
        newData = qrNumber(data);
        break;
      case "Alphanumeric":
        newData = qrAlphaNum(data);
        break;
      case "Byte":
        newData = qr8BitByte(data);
        break;
      case "Kanji":
        newData = qrKanji(data);
        break;
      default:
        throw "mode:" + mode;
    }
    _dataList.push(newData);
    _dataCache = null;
  };
  _this.isDark = function(row, col) {
    if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
      throw row + "," + col;
    }
    return _modules[row][col];
  };
  _this.getModuleCount = function() {
    return _moduleCount;
  };
  _this.make = function() {
    if (_typeNumber < 1) {
      let typeNumber2 = 1;
      for (; typeNumber2 < 40; typeNumber2++) {
        const rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, _errorCorrectionLevel);
        const buffer = qrBitBuffer();
        for (let i = 0; i < _dataList.length; i++) {
          const data = _dataList[i];
          buffer.put(data.getMode(), 4);
          buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
          data.write(buffer);
        }
        let totalDataCount = 0;
        for (let i = 0; i < rsBlocks.length; i++) {
          totalDataCount += rsBlocks[i].dataCount;
        }
        if (buffer.getLengthInBits() <= totalDataCount * 8) {
          break;
        }
      }
      _typeNumber = typeNumber2;
    }
    makeImpl(false, getBestMaskPattern());
  };
  _this.createTableTag = function(cellSize, margin) {
    cellSize = cellSize || 2;
    margin = typeof margin == "undefined" ? cellSize * 4 : margin;
    let qrHtml = "";
    qrHtml += '<table style="';
    qrHtml += " border-width: 0px; border-style: none;";
    qrHtml += " border-collapse: collapse;";
    qrHtml += " padding: 0px; margin: " + margin + "px;";
    qrHtml += '">';
    qrHtml += "<tbody>";
    for (let r = 0; r < _this.getModuleCount(); r += 1) {
      qrHtml += "<tr>";
      for (let c = 0; c < _this.getModuleCount(); c += 1) {
        qrHtml += '<td style="';
        qrHtml += " border-width: 0px; border-style: none;";
        qrHtml += " border-collapse: collapse;";
        qrHtml += " padding: 0px; margin: 0px;";
        qrHtml += " width: " + cellSize + "px;";
        qrHtml += " height: " + cellSize + "px;";
        qrHtml += " background-color: ";
        qrHtml += _this.isDark(r, c) ? "#000000" : "#ffffff";
        qrHtml += ";";
        qrHtml += '"/>';
      }
      qrHtml += "</tr>";
    }
    qrHtml += "</tbody>";
    qrHtml += "</table>";
    return qrHtml;
  };
  _this.createSvgTag = function(cellSize, margin, alt, title) {
    let opts = {};
    if (typeof arguments[0] == "object") {
      opts = arguments[0];
      cellSize = opts.cellSize;
      margin = opts.margin;
      alt = opts.alt;
      title = opts.title;
    }
    cellSize = cellSize || 2;
    margin = typeof margin == "undefined" ? cellSize * 4 : margin;
    alt = typeof alt === "string" ? { text: alt } : alt || {};
    alt.text = alt.text || null;
    alt.id = alt.text ? alt.id || "qrcode-description" : null;
    title = typeof title === "string" ? { text: title } : title || {};
    title.text = title.text || null;
    title.id = title.text ? title.id || "qrcode-title" : null;
    const size = _this.getModuleCount() * cellSize + margin * 2;
    let c, mc, r, mr, qrSvg = "", rect;
    rect = "l" + cellSize + ",0 0," + cellSize + " -" + cellSize + ",0 0,-" + cellSize + "z ";
    qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
    qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : "";
    qrSvg += ' viewBox="0 0 ' + size + " " + size + '" ';
    qrSvg += ' preserveAspectRatio="xMinYMin meet"';
    qrSvg += title.text || alt.text ? ' role="img" aria-labelledby="' + escapeXml([title.id, alt.id].join(" ").trim()) + '"' : "";
    qrSvg += ">";
    qrSvg += title.text ? '<title id="' + escapeXml(title.id) + '">' + escapeXml(title.text) + "</title>" : "";
    qrSvg += alt.text ? '<description id="' + escapeXml(alt.id) + '">' + escapeXml(alt.text) + "</description>" : "";
    qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
    qrSvg += '<path d="';
    for (r = 0; r < _this.getModuleCount(); r += 1) {
      mr = r * cellSize + margin;
      for (c = 0; c < _this.getModuleCount(); c += 1) {
        if (_this.isDark(r, c)) {
          mc = c * cellSize + margin;
          qrSvg += "M" + mc + "," + mr + rect;
        }
      }
    }
    qrSvg += '" stroke="transparent" fill="black"/>';
    qrSvg += "</svg>";
    return qrSvg;
  };
  _this.createDataURL = function(cellSize, margin) {
    cellSize = cellSize || 2;
    margin = typeof margin == "undefined" ? cellSize * 4 : margin;
    const size = _this.getModuleCount() * cellSize + margin * 2;
    const min = margin;
    const max = size - margin;
    return createDataURL(size, size, function(x, y) {
      if (min <= x && x < max && min <= y && y < max) {
        const c = Math.floor((x - min) / cellSize);
        const r = Math.floor((y - min) / cellSize);
        return _this.isDark(r, c) ? 0 : 1;
      } else {
        return 1;
      }
    });
  };
  _this.createImgTag = function(cellSize, margin, alt) {
    cellSize = cellSize || 2;
    margin = typeof margin == "undefined" ? cellSize * 4 : margin;
    const size = _this.getModuleCount() * cellSize + margin * 2;
    let img = "";
    img += "<img";
    img += ' src="';
    img += _this.createDataURL(cellSize, margin);
    img += '"';
    img += ' width="';
    img += size;
    img += '"';
    img += ' height="';
    img += size;
    img += '"';
    if (alt) {
      img += ' alt="';
      img += escapeXml(alt);
      img += '"';
    }
    img += "/>";
    return img;
  };
  const escapeXml = function(s) {
    let escaped = "";
    for (let i = 0; i < s.length; i += 1) {
      const c = s.charAt(i);
      switch (c) {
        case "<":
          escaped += "&lt;";
          break;
        case ">":
          escaped += "&gt;";
          break;
        case "&":
          escaped += "&amp;";
          break;
        case '"':
          escaped += "&quot;";
          break;
        default:
          escaped += c;
          break;
      }
    }
    return escaped;
  };
  const _createHalfASCII = function(margin) {
    const cellSize = 1;
    margin = typeof margin == "undefined" ? cellSize * 2 : margin;
    const size = _this.getModuleCount() * cellSize + margin * 2;
    const min = margin;
    const max = size - margin;
    let y, x, r1, r2, p;
    const blocks = {
      "██": "█",
      "█ ": "▀",
      " █": "▄",
      "  ": " "
    };
    const blocksLastLineNoMargin = {
      "██": "▀",
      "█ ": "▀",
      " █": " ",
      "  ": " "
    };
    let ascii = "";
    for (y = 0; y < size; y += 2) {
      r1 = Math.floor((y - min) / cellSize);
      r2 = Math.floor((y + 1 - min) / cellSize);
      for (x = 0; x < size; x += 1) {
        p = "█";
        if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
          p = " ";
        }
        if (min <= x && x < max && min <= y + 1 && y + 1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
          p += " ";
        } else {
          p += "█";
        }
        ascii += margin < 1 && y + 1 >= max ? blocksLastLineNoMargin[p] : blocks[p];
      }
      ascii += "\n";
    }
    if (size % 2 && margin > 0) {
      return ascii.substring(0, ascii.length - size - 1) + Array(size + 1).join("▀");
    }
    return ascii.substring(0, ascii.length - 1);
  };
  _this.createASCII = function(cellSize, margin) {
    cellSize = cellSize || 1;
    if (cellSize < 2) {
      return _createHalfASCII(margin);
    }
    cellSize -= 1;
    margin = typeof margin == "undefined" ? cellSize * 2 : margin;
    const size = _this.getModuleCount() * cellSize + margin * 2;
    const min = margin;
    const max = size - margin;
    let y, x, r, p;
    const white = Array(cellSize + 1).join("██");
    const black = Array(cellSize + 1).join("  ");
    let ascii = "";
    let line = "";
    for (y = 0; y < size; y += 1) {
      r = Math.floor((y - min) / cellSize);
      line = "";
      for (x = 0; x < size; x += 1) {
        p = 1;
        if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
          p = 0;
        }
        line += p ? white : black;
      }
      for (r = 0; r < cellSize; r += 1) {
        ascii += line + "\n";
      }
    }
    return ascii.substring(0, ascii.length - 1);
  };
  _this.renderTo2dContext = function(context, cellSize) {
    cellSize = cellSize || 2;
    const length = _this.getModuleCount();
    for (let row = 0; row < length; row++) {
      for (let col = 0; col < length; col++) {
        context.fillStyle = _this.isDark(row, col) ? "black" : "white";
        context.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
      }
    }
  };
  return _this;
};
qrcode.stringToBytes = function(s) {
  const bytes = [];
  for (let i = 0; i < s.length; i += 1) {
    const c = s.charCodeAt(i);
    bytes.push(c & 255);
  }
  return bytes;
};
qrcode.createStringToBytes = function(unicodeData, numChars) {
  const unicodeMap = (function() {
    const bin = base64DecodeInputStream(unicodeData);
    const read = function() {
      const b = bin.read();
      if (b == -1) throw "eof";
      return b;
    };
    let count = 0;
    const unicodeMap2 = {};
    while (true) {
      const b0 = bin.read();
      if (b0 == -1) break;
      const b1 = read();
      const b2 = read();
      const b3 = read();
      const k = String.fromCharCode(b0 << 8 | b1);
      const v = b2 << 8 | b3;
      unicodeMap2[k] = v;
      count += 1;
    }
    if (count != numChars) {
      throw count + " != " + numChars;
    }
    return unicodeMap2;
  })();
  const unknownChar = "?".charCodeAt(0);
  return function(s) {
    const bytes = [];
    for (let i = 0; i < s.length; i += 1) {
      const c = s.charCodeAt(i);
      if (c < 128) {
        bytes.push(c);
      } else {
        const b = unicodeMap[s.charAt(i)];
        if (typeof b == "number") {
          if ((b & 255) == b) {
            bytes.push(b);
          } else {
            bytes.push(b >>> 8);
            bytes.push(b & 255);
          }
        } else {
          bytes.push(unknownChar);
        }
      }
    }
    return bytes;
  };
};
var QRMode = {
  MODE_NUMBER: 1 << 0,
  MODE_ALPHA_NUM: 1 << 1,
  MODE_8BIT_BYTE: 1 << 2,
  MODE_KANJI: 1 << 3
};
var QRErrorCorrectionLevel = {
  L: 1,
  M: 0,
  Q: 3,
  H: 2
};
var QRMaskPattern = {
  PATTERN000: 0,
  PATTERN001: 1,
  PATTERN010: 2,
  PATTERN011: 3,
  PATTERN100: 4,
  PATTERN101: 5,
  PATTERN110: 6,
  PATTERN111: 7
};
var QRUtil = (function() {
  const PATTERN_POSITION_TABLE = [
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50],
    [6, 30, 54],
    [6, 32, 58],
    [6, 34, 62],
    [6, 26, 46, 66],
    [6, 26, 48, 70],
    [6, 26, 50, 74],
    [6, 30, 54, 78],
    [6, 30, 56, 82],
    [6, 30, 58, 86],
    [6, 34, 62, 90],
    [6, 28, 50, 72, 94],
    [6, 26, 50, 74, 98],
    [6, 30, 54, 78, 102],
    [6, 28, 54, 80, 106],
    [6, 32, 58, 84, 110],
    [6, 30, 58, 86, 114],
    [6, 34, 62, 90, 118],
    [6, 26, 50, 74, 98, 122],
    [6, 30, 54, 78, 102, 126],
    [6, 26, 52, 78, 104, 130],
    [6, 30, 56, 82, 108, 134],
    [6, 34, 60, 86, 112, 138],
    [6, 30, 58, 86, 114, 142],
    [6, 34, 62, 90, 118, 146],
    [6, 30, 54, 78, 102, 126, 150],
    [6, 24, 50, 76, 102, 128, 154],
    [6, 28, 54, 80, 106, 132, 158],
    [6, 32, 58, 84, 110, 136, 162],
    [6, 26, 54, 82, 110, 138, 166],
    [6, 30, 58, 86, 114, 142, 170]
  ];
  const G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
  const G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
  const G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
  const _this = {};
  const getBCHDigit = function(data) {
    let digit = 0;
    while (data != 0) {
      digit += 1;
      data >>>= 1;
    }
    return digit;
  };
  _this.getBCHTypeInfo = function(data) {
    let d = data << 10;
    while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
      d ^= G15 << getBCHDigit(d) - getBCHDigit(G15);
    }
    return (data << 10 | d) ^ G15_MASK;
  };
  _this.getBCHTypeNumber = function(data) {
    let d = data << 12;
    while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
      d ^= G18 << getBCHDigit(d) - getBCHDigit(G18);
    }
    return data << 12 | d;
  };
  _this.getPatternPosition = function(typeNumber) {
    return PATTERN_POSITION_TABLE[typeNumber - 1];
  };
  _this.getMaskFunction = function(maskPattern) {
    switch (maskPattern) {
      case QRMaskPattern.PATTERN000:
        return function(i, j) {
          return (i + j) % 2 == 0;
        };
      case QRMaskPattern.PATTERN001:
        return function(i, j) {
          return i % 2 == 0;
        };
      case QRMaskPattern.PATTERN010:
        return function(i, j) {
          return j % 3 == 0;
        };
      case QRMaskPattern.PATTERN011:
        return function(i, j) {
          return (i + j) % 3 == 0;
        };
      case QRMaskPattern.PATTERN100:
        return function(i, j) {
          return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 == 0;
        };
      case QRMaskPattern.PATTERN101:
        return function(i, j) {
          return i * j % 2 + i * j % 3 == 0;
        };
      case QRMaskPattern.PATTERN110:
        return function(i, j) {
          return (i * j % 2 + i * j % 3) % 2 == 0;
        };
      case QRMaskPattern.PATTERN111:
        return function(i, j) {
          return (i * j % 3 + (i + j) % 2) % 2 == 0;
        };
      default:
        throw "bad maskPattern:" + maskPattern;
    }
  };
  _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
    let a = qrPolynomial([1], 0);
    for (let i = 0; i < errorCorrectLength; i += 1) {
      a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0));
    }
    return a;
  };
  _this.getLengthInBits = function(mode, type) {
    if (1 <= type && type < 10) {
      switch (mode) {
        case QRMode.MODE_NUMBER:
          return 10;
        case QRMode.MODE_ALPHA_NUM:
          return 9;
        case QRMode.MODE_8BIT_BYTE:
          return 8;
        case QRMode.MODE_KANJI:
          return 8;
        default:
          throw "mode:" + mode;
      }
    } else if (type < 27) {
      switch (mode) {
        case QRMode.MODE_NUMBER:
          return 12;
        case QRMode.MODE_ALPHA_NUM:
          return 11;
        case QRMode.MODE_8BIT_BYTE:
          return 16;
        case QRMode.MODE_KANJI:
          return 10;
        default:
          throw "mode:" + mode;
      }
    } else if (type < 41) {
      switch (mode) {
        case QRMode.MODE_NUMBER:
          return 14;
        case QRMode.MODE_ALPHA_NUM:
          return 13;
        case QRMode.MODE_8BIT_BYTE:
          return 16;
        case QRMode.MODE_KANJI:
          return 12;
        default:
          throw "mode:" + mode;
      }
    } else {
      throw "type:" + type;
    }
  };
  _this.getLostPoint = function(qrcode2) {
    const moduleCount = qrcode2.getModuleCount();
    let lostPoint = 0;
    for (let row = 0; row < moduleCount; row += 1) {
      for (let col = 0; col < moduleCount; col += 1) {
        let sameCount = 0;
        const dark = qrcode2.isDark(row, col);
        for (let r = -1; r <= 1; r += 1) {
          if (row + r < 0 || moduleCount <= row + r) {
            continue;
          }
          for (let c = -1; c <= 1; c += 1) {
            if (col + c < 0 || moduleCount <= col + c) {
              continue;
            }
            if (r == 0 && c == 0) {
              continue;
            }
            if (dark == qrcode2.isDark(row + r, col + c)) {
              sameCount += 1;
            }
          }
        }
        if (sameCount > 5) {
          lostPoint += 3 + sameCount - 5;
        }
      }
    }
    ;
    for (let row = 0; row < moduleCount - 1; row += 1) {
      for (let col = 0; col < moduleCount - 1; col += 1) {
        let count = 0;
        if (qrcode2.isDark(row, col)) count += 1;
        if (qrcode2.isDark(row + 1, col)) count += 1;
        if (qrcode2.isDark(row, col + 1)) count += 1;
        if (qrcode2.isDark(row + 1, col + 1)) count += 1;
        if (count == 0 || count == 4) {
          lostPoint += 3;
        }
      }
    }
    for (let row = 0; row < moduleCount; row += 1) {
      for (let col = 0; col < moduleCount - 6; col += 1) {
        if (qrcode2.isDark(row, col) && !qrcode2.isDark(row, col + 1) && qrcode2.isDark(row, col + 2) && qrcode2.isDark(row, col + 3) && qrcode2.isDark(row, col + 4) && !qrcode2.isDark(row, col + 5) && qrcode2.isDark(row, col + 6)) {
          lostPoint += 40;
        }
      }
    }
    for (let col = 0; col < moduleCount; col += 1) {
      for (let row = 0; row < moduleCount - 6; row += 1) {
        if (qrcode2.isDark(row, col) && !qrcode2.isDark(row + 1, col) && qrcode2.isDark(row + 2, col) && qrcode2.isDark(row + 3, col) && qrcode2.isDark(row + 4, col) && !qrcode2.isDark(row + 5, col) && qrcode2.isDark(row + 6, col)) {
          lostPoint += 40;
        }
      }
    }
    let darkCount = 0;
    for (let col = 0; col < moduleCount; col += 1) {
      for (let row = 0; row < moduleCount; row += 1) {
        if (qrcode2.isDark(row, col)) {
          darkCount += 1;
        }
      }
    }
    const ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
    lostPoint += ratio * 10;
    return lostPoint;
  };
  return _this;
})();
var QRMath = (function() {
  const EXP_TABLE = new Array(256);
  const LOG_TABLE = new Array(256);
  for (let i = 0; i < 8; i += 1) {
    EXP_TABLE[i] = 1 << i;
  }
  for (let i = 8; i < 256; i += 1) {
    EXP_TABLE[i] = EXP_TABLE[i - 4] ^ EXP_TABLE[i - 5] ^ EXP_TABLE[i - 6] ^ EXP_TABLE[i - 8];
  }
  for (let i = 0; i < 255; i += 1) {
    LOG_TABLE[EXP_TABLE[i]] = i;
  }
  const _this = {};
  _this.glog = function(n) {
    if (n < 1) {
      throw "glog(" + n + ")";
    }
    return LOG_TABLE[n];
  };
  _this.gexp = function(n) {
    while (n < 0) {
      n += 255;
    }
    while (n >= 256) {
      n -= 255;
    }
    return EXP_TABLE[n];
  };
  return _this;
})();
var qrPolynomial = function(num, shift) {
  if (typeof num.length == "undefined") {
    throw num.length + "/" + shift;
  }
  const _num = (function() {
    let offset = 0;
    while (offset < num.length && num[offset] == 0) {
      offset += 1;
    }
    const _num2 = new Array(num.length - offset + shift);
    for (let i = 0; i < num.length - offset; i += 1) {
      _num2[i] = num[i + offset];
    }
    return _num2;
  })();
  const _this = {};
  _this.getAt = function(index) {
    return _num[index];
  };
  _this.getLength = function() {
    return _num.length;
  };
  _this.multiply = function(e) {
    const num2 = new Array(_this.getLength() + e.getLength() - 1);
    for (let i = 0; i < _this.getLength(); i += 1) {
      for (let j = 0; j < e.getLength(); j += 1) {
        num2[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i)) + QRMath.glog(e.getAt(j)));
      }
    }
    return qrPolynomial(num2, 0);
  };
  _this.mod = function(e) {
    if (_this.getLength() - e.getLength() < 0) {
      return _this;
    }
    const ratio = QRMath.glog(_this.getAt(0)) - QRMath.glog(e.getAt(0));
    const num2 = new Array(_this.getLength());
    for (let i = 0; i < _this.getLength(); i += 1) {
      num2[i] = _this.getAt(i);
    }
    for (let i = 0; i < e.getLength(); i += 1) {
      num2[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i)) + ratio);
    }
    return qrPolynomial(num2, 0).mod(e);
  };
  return _this;
};
var QRRSBlock = (function() {
  const RS_BLOCK_TABLE = [
    // L
    // M
    // Q
    // H
    // 1
    [1, 26, 19],
    [1, 26, 16],
    [1, 26, 13],
    [1, 26, 9],
    // 2
    [1, 44, 34],
    [1, 44, 28],
    [1, 44, 22],
    [1, 44, 16],
    // 3
    [1, 70, 55],
    [1, 70, 44],
    [2, 35, 17],
    [2, 35, 13],
    // 4
    [1, 100, 80],
    [2, 50, 32],
    [2, 50, 24],
    [4, 25, 9],
    // 5
    [1, 134, 108],
    [2, 67, 43],
    [2, 33, 15, 2, 34, 16],
    [2, 33, 11, 2, 34, 12],
    // 6
    [2, 86, 68],
    [4, 43, 27],
    [4, 43, 19],
    [4, 43, 15],
    // 7
    [2, 98, 78],
    [4, 49, 31],
    [2, 32, 14, 4, 33, 15],
    [4, 39, 13, 1, 40, 14],
    // 8
    [2, 121, 97],
    [2, 60, 38, 2, 61, 39],
    [4, 40, 18, 2, 41, 19],
    [4, 40, 14, 2, 41, 15],
    // 9
    [2, 146, 116],
    [3, 58, 36, 2, 59, 37],
    [4, 36, 16, 4, 37, 17],
    [4, 36, 12, 4, 37, 13],
    // 10
    [2, 86, 68, 2, 87, 69],
    [4, 69, 43, 1, 70, 44],
    [6, 43, 19, 2, 44, 20],
    [6, 43, 15, 2, 44, 16],
    // 11
    [4, 101, 81],
    [1, 80, 50, 4, 81, 51],
    [4, 50, 22, 4, 51, 23],
    [3, 36, 12, 8, 37, 13],
    // 12
    [2, 116, 92, 2, 117, 93],
    [6, 58, 36, 2, 59, 37],
    [4, 46, 20, 6, 47, 21],
    [7, 42, 14, 4, 43, 15],
    // 13
    [4, 133, 107],
    [8, 59, 37, 1, 60, 38],
    [8, 44, 20, 4, 45, 21],
    [12, 33, 11, 4, 34, 12],
    // 14
    [3, 145, 115, 1, 146, 116],
    [4, 64, 40, 5, 65, 41],
    [11, 36, 16, 5, 37, 17],
    [11, 36, 12, 5, 37, 13],
    // 15
    [5, 109, 87, 1, 110, 88],
    [5, 65, 41, 5, 66, 42],
    [5, 54, 24, 7, 55, 25],
    [11, 36, 12, 7, 37, 13],
    // 16
    [5, 122, 98, 1, 123, 99],
    [7, 73, 45, 3, 74, 46],
    [15, 43, 19, 2, 44, 20],
    [3, 45, 15, 13, 46, 16],
    // 17
    [1, 135, 107, 5, 136, 108],
    [10, 74, 46, 1, 75, 47],
    [1, 50, 22, 15, 51, 23],
    [2, 42, 14, 17, 43, 15],
    // 18
    [5, 150, 120, 1, 151, 121],
    [9, 69, 43, 4, 70, 44],
    [17, 50, 22, 1, 51, 23],
    [2, 42, 14, 19, 43, 15],
    // 19
    [3, 141, 113, 4, 142, 114],
    [3, 70, 44, 11, 71, 45],
    [17, 47, 21, 4, 48, 22],
    [9, 39, 13, 16, 40, 14],
    // 20
    [3, 135, 107, 5, 136, 108],
    [3, 67, 41, 13, 68, 42],
    [15, 54, 24, 5, 55, 25],
    [15, 43, 15, 10, 44, 16],
    // 21
    [4, 144, 116, 4, 145, 117],
    [17, 68, 42],
    [17, 50, 22, 6, 51, 23],
    [19, 46, 16, 6, 47, 17],
    // 22
    [2, 139, 111, 7, 140, 112],
    [17, 74, 46],
    [7, 54, 24, 16, 55, 25],
    [34, 37, 13],
    // 23
    [4, 151, 121, 5, 152, 122],
    [4, 75, 47, 14, 76, 48],
    [11, 54, 24, 14, 55, 25],
    [16, 45, 15, 14, 46, 16],
    // 24
    [6, 147, 117, 4, 148, 118],
    [6, 73, 45, 14, 74, 46],
    [11, 54, 24, 16, 55, 25],
    [30, 46, 16, 2, 47, 17],
    // 25
    [8, 132, 106, 4, 133, 107],
    [8, 75, 47, 13, 76, 48],
    [7, 54, 24, 22, 55, 25],
    [22, 45, 15, 13, 46, 16],
    // 26
    [10, 142, 114, 2, 143, 115],
    [19, 74, 46, 4, 75, 47],
    [28, 50, 22, 6, 51, 23],
    [33, 46, 16, 4, 47, 17],
    // 27
    [8, 152, 122, 4, 153, 123],
    [22, 73, 45, 3, 74, 46],
    [8, 53, 23, 26, 54, 24],
    [12, 45, 15, 28, 46, 16],
    // 28
    [3, 147, 117, 10, 148, 118],
    [3, 73, 45, 23, 74, 46],
    [4, 54, 24, 31, 55, 25],
    [11, 45, 15, 31, 46, 16],
    // 29
    [7, 146, 116, 7, 147, 117],
    [21, 73, 45, 7, 74, 46],
    [1, 53, 23, 37, 54, 24],
    [19, 45, 15, 26, 46, 16],
    // 30
    [5, 145, 115, 10, 146, 116],
    [19, 75, 47, 10, 76, 48],
    [15, 54, 24, 25, 55, 25],
    [23, 45, 15, 25, 46, 16],
    // 31
    [13, 145, 115, 3, 146, 116],
    [2, 74, 46, 29, 75, 47],
    [42, 54, 24, 1, 55, 25],
    [23, 45, 15, 28, 46, 16],
    // 32
    [17, 145, 115],
    [10, 74, 46, 23, 75, 47],
    [10, 54, 24, 35, 55, 25],
    [19, 45, 15, 35, 46, 16],
    // 33
    [17, 145, 115, 1, 146, 116],
    [14, 74, 46, 21, 75, 47],
    [29, 54, 24, 19, 55, 25],
    [11, 45, 15, 46, 46, 16],
    // 34
    [13, 145, 115, 6, 146, 116],
    [14, 74, 46, 23, 75, 47],
    [44, 54, 24, 7, 55, 25],
    [59, 46, 16, 1, 47, 17],
    // 35
    [12, 151, 121, 7, 152, 122],
    [12, 75, 47, 26, 76, 48],
    [39, 54, 24, 14, 55, 25],
    [22, 45, 15, 41, 46, 16],
    // 36
    [6, 151, 121, 14, 152, 122],
    [6, 75, 47, 34, 76, 48],
    [46, 54, 24, 10, 55, 25],
    [2, 45, 15, 64, 46, 16],
    // 37
    [17, 152, 122, 4, 153, 123],
    [29, 74, 46, 14, 75, 47],
    [49, 54, 24, 10, 55, 25],
    [24, 45, 15, 46, 46, 16],
    // 38
    [4, 152, 122, 18, 153, 123],
    [13, 74, 46, 32, 75, 47],
    [48, 54, 24, 14, 55, 25],
    [42, 45, 15, 32, 46, 16],
    // 39
    [20, 147, 117, 4, 148, 118],
    [40, 75, 47, 7, 76, 48],
    [43, 54, 24, 22, 55, 25],
    [10, 45, 15, 67, 46, 16],
    // 40
    [19, 148, 118, 6, 149, 119],
    [18, 75, 47, 31, 76, 48],
    [34, 54, 24, 34, 55, 25],
    [20, 45, 15, 61, 46, 16]
  ];
  const qrRSBlock = function(totalCount, dataCount) {
    const _this2 = {};
    _this2.totalCount = totalCount;
    _this2.dataCount = dataCount;
    return _this2;
  };
  const _this = {};
  const getRsBlockTable = function(typeNumber, errorCorrectionLevel) {
    switch (errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L:
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M:
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q:
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H:
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default:
        return void 0;
    }
  };
  _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {
    const rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);
    if (typeof rsBlock == "undefined") {
      throw "bad rs block @ typeNumber:" + typeNumber + "/errorCorrectionLevel:" + errorCorrectionLevel;
    }
    const length = rsBlock.length / 3;
    const list = [];
    for (let i = 0; i < length; i += 1) {
      const count = rsBlock[i * 3 + 0];
      const totalCount = rsBlock[i * 3 + 1];
      const dataCount = rsBlock[i * 3 + 2];
      for (let j = 0; j < count; j += 1) {
        list.push(qrRSBlock(totalCount, dataCount));
      }
    }
    return list;
  };
  return _this;
})();
var qrBitBuffer = function() {
  const _buffer = [];
  let _length = 0;
  const _this = {};
  _this.getBuffer = function() {
    return _buffer;
  };
  _this.getAt = function(index) {
    const bufIndex = Math.floor(index / 8);
    return (_buffer[bufIndex] >>> 7 - index % 8 & 1) == 1;
  };
  _this.put = function(num, length) {
    for (let i = 0; i < length; i += 1) {
      _this.putBit((num >>> length - i - 1 & 1) == 1);
    }
  };
  _this.getLengthInBits = function() {
    return _length;
  };
  _this.putBit = function(bit) {
    const bufIndex = Math.floor(_length / 8);
    if (_buffer.length <= bufIndex) {
      _buffer.push(0);
    }
    if (bit) {
      _buffer[bufIndex] |= 128 >>> _length % 8;
    }
    _length += 1;
  };
  return _this;
};
var qrNumber = function(data) {
  const _mode = QRMode.MODE_NUMBER;
  const _data = data;
  const _this = {};
  _this.getMode = function() {
    return _mode;
  };
  _this.getLength = function(buffer) {
    return _data.length;
  };
  _this.write = function(buffer) {
    const data2 = _data;
    let i = 0;
    while (i + 2 < data2.length) {
      buffer.put(strToNum(data2.substring(i, i + 3)), 10);
      i += 3;
    }
    if (i < data2.length) {
      if (data2.length - i == 1) {
        buffer.put(strToNum(data2.substring(i, i + 1)), 4);
      } else if (data2.length - i == 2) {
        buffer.put(strToNum(data2.substring(i, i + 2)), 7);
      }
    }
  };
  const strToNum = function(s) {
    let num = 0;
    for (let i = 0; i < s.length; i += 1) {
      num = num * 10 + chatToNum(s.charAt(i));
    }
    return num;
  };
  const chatToNum = function(c) {
    if ("0" <= c && c <= "9") {
      return c.charCodeAt(0) - "0".charCodeAt(0);
    }
    throw "illegal char :" + c;
  };
  return _this;
};
var qrAlphaNum = function(data) {
  const _mode = QRMode.MODE_ALPHA_NUM;
  const _data = data;
  const _this = {};
  _this.getMode = function() {
    return _mode;
  };
  _this.getLength = function(buffer) {
    return _data.length;
  };
  _this.write = function(buffer) {
    const s = _data;
    let i = 0;
    while (i + 1 < s.length) {
      buffer.put(
        getCode(s.charAt(i)) * 45 + getCode(s.charAt(i + 1)),
        11
      );
      i += 2;
    }
    if (i < s.length) {
      buffer.put(getCode(s.charAt(i)), 6);
    }
  };
  const getCode = function(c) {
    if ("0" <= c && c <= "9") {
      return c.charCodeAt(0) - "0".charCodeAt(0);
    } else if ("A" <= c && c <= "Z") {
      return c.charCodeAt(0) - "A".charCodeAt(0) + 10;
    } else {
      switch (c) {
        case " ":
          return 36;
        case "$":
          return 37;
        case "%":
          return 38;
        case "*":
          return 39;
        case "+":
          return 40;
        case "-":
          return 41;
        case ".":
          return 42;
        case "/":
          return 43;
        case ":":
          return 44;
        default:
          throw "illegal char :" + c;
      }
    }
  };
  return _this;
};
var qr8BitByte = function(data) {
  const _mode = QRMode.MODE_8BIT_BYTE;
  const _data = data;
  const _bytes = qrcode.stringToBytes(data);
  const _this = {};
  _this.getMode = function() {
    return _mode;
  };
  _this.getLength = function(buffer) {
    return _bytes.length;
  };
  _this.write = function(buffer) {
    for (let i = 0; i < _bytes.length; i += 1) {
      buffer.put(_bytes[i], 8);
    }
  };
  return _this;
};
var qrKanji = function(data) {
  const _mode = QRMode.MODE_KANJI;
  const _data = data;
  const stringToBytes2 = qrcode.stringToBytes;
  !(function(c, code) {
    const test = stringToBytes2(c);
    if (test.length != 2 || (test[0] << 8 | test[1]) != code) {
      throw "sjis not supported.";
    }
  })("友", 38726);
  const _bytes = stringToBytes2(data);
  const _this = {};
  _this.getMode = function() {
    return _mode;
  };
  _this.getLength = function(buffer) {
    return ~~(_bytes.length / 2);
  };
  _this.write = function(buffer) {
    const data2 = _bytes;
    let i = 0;
    while (i + 1 < data2.length) {
      let c = (255 & data2[i]) << 8 | 255 & data2[i + 1];
      if (33088 <= c && c <= 40956) {
        c -= 33088;
      } else if (57408 <= c && c <= 60351) {
        c -= 49472;
      } else {
        throw "illegal char at " + (i + 1) + "/" + c;
      }
      c = (c >>> 8 & 255) * 192 + (c & 255);
      buffer.put(c, 13);
      i += 2;
    }
    if (i < data2.length) {
      throw "illegal char at " + (i + 1);
    }
  };
  return _this;
};
var byteArrayOutputStream = function() {
  const _bytes = [];
  const _this = {};
  _this.writeByte = function(b) {
    _bytes.push(b & 255);
  };
  _this.writeShort = function(i) {
    _this.writeByte(i);
    _this.writeByte(i >>> 8);
  };
  _this.writeBytes = function(b, off, len) {
    off = off || 0;
    len = len || b.length;
    for (let i = 0; i < len; i += 1) {
      _this.writeByte(b[i + off]);
    }
  };
  _this.writeString = function(s) {
    for (let i = 0; i < s.length; i += 1) {
      _this.writeByte(s.charCodeAt(i));
    }
  };
  _this.toByteArray = function() {
    return _bytes;
  };
  _this.toString = function() {
    let s = "";
    s += "[";
    for (let i = 0; i < _bytes.length; i += 1) {
      if (i > 0) {
        s += ",";
      }
      s += _bytes[i];
    }
    s += "]";
    return s;
  };
  return _this;
};
var base64EncodeOutputStream = function() {
  let _buffer = 0;
  let _buflen = 0;
  let _length = 0;
  let _base64 = "";
  const _this = {};
  const writeEncoded = function(b) {
    _base64 += String.fromCharCode(encode(b & 63));
  };
  const encode = function(n) {
    if (n < 0) {
      throw "n:" + n;
    } else if (n < 26) {
      return 65 + n;
    } else if (n < 52) {
      return 97 + (n - 26);
    } else if (n < 62) {
      return 48 + (n - 52);
    } else if (n == 62) {
      return 43;
    } else if (n == 63) {
      return 47;
    } else {
      throw "n:" + n;
    }
  };
  _this.writeByte = function(n) {
    _buffer = _buffer << 8 | n & 255;
    _buflen += 8;
    _length += 1;
    while (_buflen >= 6) {
      writeEncoded(_buffer >>> _buflen - 6);
      _buflen -= 6;
    }
  };
  _this.flush = function() {
    if (_buflen > 0) {
      writeEncoded(_buffer << 6 - _buflen);
      _buffer = 0;
      _buflen = 0;
    }
    if (_length % 3 != 0) {
      const padlen = 3 - _length % 3;
      for (let i = 0; i < padlen; i += 1) {
        _base64 += "=";
      }
    }
  };
  _this.toString = function() {
    return _base64;
  };
  return _this;
};
var base64DecodeInputStream = function(str) {
  const _str = str;
  let _pos = 0;
  let _buffer = 0;
  let _buflen = 0;
  const _this = {};
  _this.read = function() {
    while (_buflen < 8) {
      if (_pos >= _str.length) {
        if (_buflen == 0) {
          return -1;
        }
        throw "unexpected end of file./" + _buflen;
      }
      const c = _str.charAt(_pos);
      _pos += 1;
      if (c == "=") {
        _buflen = 0;
        return -1;
      } else if (c.match(/^\s$/)) {
        continue;
      }
      _buffer = _buffer << 6 | decode(c.charCodeAt(0));
      _buflen += 6;
    }
    const n = _buffer >>> _buflen - 8 & 255;
    _buflen -= 8;
    return n;
  };
  const decode = function(c) {
    if (65 <= c && c <= 90) {
      return c - 65;
    } else if (97 <= c && c <= 122) {
      return c - 97 + 26;
    } else if (48 <= c && c <= 57) {
      return c - 48 + 52;
    } else if (c == 43) {
      return 62;
    } else if (c == 47) {
      return 63;
    } else {
      throw "c:" + c;
    }
  };
  return _this;
};
var gifImage = function(width, height) {
  const _width = width;
  const _height = height;
  const _data = new Array(width * height);
  const _this = {};
  _this.setPixel = function(x, y, pixel) {
    _data[y * _width + x] = pixel;
  };
  _this.write = function(out) {
    out.writeString("GIF87a");
    out.writeShort(_width);
    out.writeShort(_height);
    out.writeByte(128);
    out.writeByte(0);
    out.writeByte(0);
    out.writeByte(0);
    out.writeByte(0);
    out.writeByte(0);
    out.writeByte(255);
    out.writeByte(255);
    out.writeByte(255);
    out.writeString(",");
    out.writeShort(0);
    out.writeShort(0);
    out.writeShort(_width);
    out.writeShort(_height);
    out.writeByte(0);
    const lzwMinCodeSize = 2;
    const raster = getLZWRaster(lzwMinCodeSize);
    out.writeByte(lzwMinCodeSize);
    let offset = 0;
    while (raster.length - offset > 255) {
      out.writeByte(255);
      out.writeBytes(raster, offset, 255);
      offset += 255;
    }
    out.writeByte(raster.length - offset);
    out.writeBytes(raster, offset, raster.length - offset);
    out.writeByte(0);
    out.writeString(";");
  };
  const bitOutputStream = function(out) {
    const _out = out;
    let _bitLength = 0;
    let _bitBuffer = 0;
    const _this2 = {};
    _this2.write = function(data, length) {
      if (data >>> length != 0) {
        throw "length over";
      }
      while (_bitLength + length >= 8) {
        _out.writeByte(255 & (data << _bitLength | _bitBuffer));
        length -= 8 - _bitLength;
        data >>>= 8 - _bitLength;
        _bitBuffer = 0;
        _bitLength = 0;
      }
      _bitBuffer = data << _bitLength | _bitBuffer;
      _bitLength = _bitLength + length;
    };
    _this2.flush = function() {
      if (_bitLength > 0) {
        _out.writeByte(_bitBuffer);
      }
    };
    return _this2;
  };
  const getLZWRaster = function(lzwMinCodeSize) {
    const clearCode = 1 << lzwMinCodeSize;
    const endCode = (1 << lzwMinCodeSize) + 1;
    let bitLength = lzwMinCodeSize + 1;
    const table = lzwTable();
    for (let i = 0; i < clearCode; i += 1) {
      table.add(String.fromCharCode(i));
    }
    table.add(String.fromCharCode(clearCode));
    table.add(String.fromCharCode(endCode));
    const byteOut = byteArrayOutputStream();
    const bitOut = bitOutputStream(byteOut);
    bitOut.write(clearCode, bitLength);
    let dataIndex = 0;
    let s = String.fromCharCode(_data[dataIndex]);
    dataIndex += 1;
    while (dataIndex < _data.length) {
      const c = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;
      if (table.contains(s + c)) {
        s = s + c;
      } else {
        bitOut.write(table.indexOf(s), bitLength);
        if (table.size() < 4095) {
          if (table.size() == 1 << bitLength) {
            bitLength += 1;
          }
          table.add(s + c);
        }
        s = c;
      }
    }
    bitOut.write(table.indexOf(s), bitLength);
    bitOut.write(endCode, bitLength);
    bitOut.flush();
    return byteOut.toByteArray();
  };
  const lzwTable = function() {
    const _map = {};
    let _size = 0;
    const _this2 = {};
    _this2.add = function(key) {
      if (_this2.contains(key)) {
        throw "dup key:" + key;
      }
      _map[key] = _size;
      _size += 1;
    };
    _this2.size = function() {
      return _size;
    };
    _this2.indexOf = function(key) {
      return _map[key];
    };
    _this2.contains = function(key) {
      return typeof _map[key] != "undefined";
    };
    return _this2;
  };
  return _this;
};
var createDataURL = function(width, height, getPixel) {
  const gif = gifImage(width, height);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      gif.setPixel(x, y, getPixel(x, y));
    }
  }
  const b = byteArrayOutputStream();
  gif.write(b);
  const base64 = base64EncodeOutputStream();
  const bytes = b.toByteArray();
  for (let i = 0; i < bytes.length; i += 1) {
    base64.writeByte(bytes[i]);
  }
  base64.flush();
  return "data:image/gif;base64," + base64;
};
var qrcode_default = qrcode;
var stringToBytes = qrcode.stringToBytes;

// src/client/qr-matrix.js
function qrMatrix(text, errorCorrection = "M") {
  const qr = qrcode_default(0, errorCorrection);
  qr.addData(text);
  qr.make();
  const count = qr.getModuleCount();
  const rows = [];
  for (let row = 0; row < count; row += 1) {
    const cells = [];
    for (let col = 0; col < count; col += 1) cells.push(qr.isDark(row, col));
    rows.push(cells);
  }
  return rows;
}
function qrPathData(rows) {
  let path = "";
  for (let row = 0; row < rows.length; row += 1) {
    let col = 0;
    while (col < rows[row].length) {
      if (!rows[row][col]) {
        col += 1;
        continue;
      }
      const start = col;
      while (col < rows[row].length && rows[row][col]) col += 1;
      const length = col - start;
      path += `M${start} ${row}h${length}v1h-${length}z`;
    }
  }
  return path;
}

// src/client/qr.jsx
function QrCode({ value, label }) {
  const { path, count } = import_react3.default.useMemo(() => {
    const rows = qrMatrix(value);
    return { path: qrPathData(rows), count: rows.length };
  }, [value]);
  const margin = 4;
  const side = count + margin * 2;
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "dshmc-qr-frame" }, /* @__PURE__ */ import_react3.default.createElement(
    "svg",
    {
      className: "dshmc-qr",
      viewBox: `0 0 ${side} ${side}`,
      role: "img",
      "aria-label": label,
      shapeRendering: "crispEdges"
    },
    /* @__PURE__ */ import_react3.default.createElement("rect", { x: "0", y: "0", width: side, height: side, fill: "#ffffff" }),
    /* @__PURE__ */ import_react3.default.createElement("path", { d: path, fill: "#000000", transform: `translate(${margin} ${margin})` })
  ));
}

// src/client/styles.js
var styles = `
.dshmc-settings { display: flex; flex-direction: column; gap: 24px; min-width: 0; padding: 8px 0; color: var(--dsw-alias-label-primary); }
.dshmc-heading { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.dshmc-title { margin: 0; font-size: 18px; line-height: 28px; font-weight: 500; }
.dshmc-description { margin: 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); }
.dshmc-card { display: flex; flex-direction: column; gap: 12px; min-width: 0; padding: 16px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); }
.dshmc-card-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-width: 0; }
.dshmc-card-title { margin: 0; font-size: 14px; line-height: 22px; font-weight: 500; }
.dshmc-note { margin: 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); }
.dshmc-code { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 12px; line-height: 18px; overflow-wrap: anywhere; }
.dshmc-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; }
.dshmc-row-between { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; min-width: 0; }
.dshmc-button { appearance: none; display: inline-flex; align-items: center; justify-content: center; min-height: 32px; padding: 5px 12px; border: 1px solid transparent; border-radius: 8px; font: inherit; font-size: 13px; line-height: 20px; cursor: pointer; background: transparent; color: var(--dsw-alias-label-primary); }
.dshmc-button:disabled { opacity: 0.5; cursor: default; }
.dshmc-button:focus-visible, .dshmc-switch:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.dshmc-button-filled { background: var(--dsw-alias-label-primary); color: var(--dsw-alias-bg-base); }
.dshmc-button-outline { border-color: var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-1); }
.dshmc-button-ghost { color: var(--dsw-alias-label-secondary); }
.dshmc-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; min-width: 0; }
.dshmc-qr-frame { display: inline-flex; padding: 10px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: #ffffff; }
.dshmc-qr { display: block; width: 220px; max-width: 100%; height: auto; }
.dshmc-error { color: var(--dsw-alias-state-error-primary); }
.dshmc-success { color: var(--dsw-alias-state-success-primary); }
.dshmc-warn { color: var(--dsw-alias-state-warn-primary); }
.dshmc-pairs { display: flex; flex-direction: column; gap: 0; min-width: 0; }
.dshmc-pair { display: flex; flex-direction: column; gap: 8px; padding: 12px 0; border-top: 0.5px solid var(--dsw-alias-border-l1); }
.dshmc-pair:first-child { padding-top: 0; border-top: 0; }
.dshmc-pair-code { font-size: 20px; line-height: 28px; font-weight: 600; letter-spacing: 0.12em; font-variant-numeric: tabular-nums; }
.dshmc-option { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; min-width: 0; }
.dshmc-option-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.dshmc-option-title { font-size: 13px; line-height: 20px; }
.dshmc-option-note { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
.dshmc-switch { appearance: none; position: relative; flex: none; width: 40px; height: 24px; padding: 2px; border: 0; border-radius: 999px; background: var(--dsw-alias-border-l2); cursor: pointer; transition: background 0.15s ease; }
.dshmc-switch[aria-checked="true"] { background: var(--dsw-alias-brand-primary); }
.dshmc-switch:disabled { opacity: 0.5; cursor: default; }
.dshmc-switch-knob { display: block; width: 20px; height: 20px; border-radius: 50%; background: var(--dsw-alias-bg-base); transform: translateX(0); transition: transform 0.15s ease; }
.dshmc-switch[aria-checked="true"] .dshmc-switch-knob { transform: translateX(16px); }
.dshmc-zpage { display: flex; flex-direction: column; box-sizing: border-box; height: 100%; min-height: 0; padding: 28px clamp(20px, 4vw, 48px) 0; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); }
.dshmc-zstack { display: flex; flex-direction: column; flex: 1; min-height: 0; width: 100%; max-width: 900px; margin: 0 auto; }
.dshmc-zhead { display: flex; align-items: center; justify-content: space-between; flex: none; gap: 12px; min-width: 0; padding-top: 4px; }
.dshmc-ztitle { margin: 0; font-size: 20px; line-height: 28px; font-weight: 600; letter-spacing: -0.01em; }
.dshmc-ztabs { display: flex; align-items: center; flex: none; gap: 3px; box-sizing: border-box; width: 100%; margin-top: 14px; margin-bottom: 12px; padding: 3px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 999px; background: var(--dsw-alias-bg-layer-1); }
.dshmc-ztab { appearance: none; flex: 1; min-width: 0; min-height: 32px; padding: 4px 12px; border: 0; border-radius: 999px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 13px; line-height: 20px; cursor: pointer; }
.dshmc-ztab[aria-pressed="true"] { background: var(--dsw-alias-label-primary); color: var(--dsw-alias-bg-base); font-weight: 500; }
.dshmc-ztab:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.dshmc-zscroll { display: flex; flex-direction: column; flex: 1; min-height: 0; overflow-y: auto; padding: 2px 0 calc(28px + env(safe-area-inset-bottom, 0px)); overscroll-behavior: contain; }
.dshmc-zscroll-wrap { position: relative; display: flex; flex: 1; flex-direction: column; min-height: 0; }
.dshmc-zjump { position: absolute; left: 50%; bottom: 12px; z-index: 1; transform: translateX(-50%); box-shadow: 0 2px 8px color-mix(in srgb, var(--dsw-alias-bg-base) 55%, transparent); }
.dshmc-ztoolbar { display: flex; align-items: center; justify-content: space-between; flex: none; gap: 12px; margin-bottom: 10px; }
.dshmc-zbadge { display: inline-flex; align-items: center; min-height: 22px; padding: 1px 9px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 999px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; white-space: nowrap; }
.dshmc-zstatus { display: inline-flex; align-items: center; flex: none; gap: 5px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; white-space: nowrap; }
.dshmc-zstatus-subtle { font-size: 11px; line-height: 16px; }
.dshmc-zdot { display: inline-block; flex: none; width: 6px; height: 6px; border-radius: 50%; background: var(--dsw-alias-state-idle-primary); }
.dshmc-zstatus-running .dshmc-zdot { background: var(--dsw-alias-brand-primary); }
.dshmc-zstatus-completed .dshmc-zdot { background: var(--dsw-alias-state-success-primary); }
.dshmc-zstatus-error .dshmc-zdot { background: var(--dsw-alias-state-error-primary); }
.dshmc-zstatus-waiting .dshmc-zdot { background: var(--dsw-alias-state-warn-primary); }
.dshmc-zstatus-idle .dshmc-zdot, .dshmc-zstatus-unknown .dshmc-zdot { background: var(--dsw-alias-state-idle-primary); }
.dshmc-zlist { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.dshmc-zrow { appearance: none; display: flex; flex-direction: column; gap: 8px; width: 100%; min-width: 0; padding: 12px 14px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; text-align: left; cursor: pointer; }
.dshmc-zrow:active { background: var(--dsw-alias-bg-layer-2); }
.dshmc-zrow:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
@media (hover: hover) { .dshmc-zrow:hover { background: var(--dsw-alias-bg-layer-2); } }
.dshmc-zrow-top, .dshmc-zrow-bottom { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-width: 0; }
.dshmc-zrow-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 14px; line-height: 22px; font-weight: 500; }
.dshmc-zrow-workspace { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
.dshmc-zrow-time { flex: none; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; white-space: nowrap; }
.dshmc-zstate { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; padding: 24px 0; color: var(--dsw-alias-label-secondary); font-size: 13px; line-height: 20px; }
.dshmc-zstate p { margin: 0; }
.dshmc-zbanner { margin: 0 0 10px; padding: 8px 10px; border: 0.5px solid var(--dsw-alias-state-error-primary); border-radius: 8px; color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 18px; }
.dshmc-ztruncated { margin: 0 0 8px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
.dshmc-zmessages { display: flex; flex-direction: column; min-width: 0; }
.dshmc-zmessage { display: flex; flex-direction: column; gap: 8px; min-width: 0; padding: 14px 0; border-top: 0.5px solid var(--dsw-alias-border-l1); }
.dshmc-zmessage:first-child { border-top: 0; padding-top: 2px; }
.dshmc-zmsg-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.dshmc-zrole { font-size: 12px; line-height: 18px; font-weight: 600; letter-spacing: 0.02em; }
.dshmc-zrole-user { color: var(--dsw-alias-brand-primary); }
.dshmc-zrole-assistant { color: var(--dsw-alias-label-primary); }
.dshmc-zrole-unknown { color: var(--dsw-alias-label-secondary); }
.dshmc-zmsg-time { flex: none; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px; white-space: nowrap; }
.dshmc-zmsg-blocks { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.dshmc-ztext { white-space: pre-wrap; overflow-wrap: anywhere; color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 21px; }
.dshmc-zreason { padding: 8px 10px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); }
.dshmc-zreason > summary { cursor: pointer; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; font-weight: 500; }
.dshmc-zreason > .dshmc-ztext { margin-top: 8px; color: var(--dsw-alias-label-secondary); }
.dshmc-ztool { display: flex; flex-direction: column; gap: 6px; min-width: 0; padding: 10px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); }
.dshmc-ztool-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-width: 0; }
.dshmc-ztool-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; line-height: 18px; font-weight: 600; }
.dshmc-ztool-title { color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; overflow-wrap: anywhere; }
.dshmc-ztool-detail { min-width: 0; }
.dshmc-ztool-detail > summary { cursor: pointer; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
.dshmc-ztool-pre { margin: 6px 0 0; box-sizing: border-box; max-height: 280px; overflow: auto; padding: 8px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 11px; line-height: 17px; white-space: pre-wrap; overflow-wrap: anywhere; }
.dshmc-zerror { display: flex; flex-direction: column; gap: 4px; padding: 10px; border: 0.5px solid var(--dsw-alias-state-error-primary); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-state-error-primary); }
.dshmc-zerror-name { font-size: 12px; line-height: 18px; font-weight: 600; }
.dshmc-zerror-message { font-size: 12px; line-height: 18px; white-space: pre-wrap; overflow-wrap: anywhere; }
.dshmc-zhint { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
.dshmc-zdetail-head { display: flex; flex-direction: column; flex: none; gap: 6px; min-width: 0; padding-top: 4px; padding-bottom: 14px; border-bottom: 0.5px solid var(--dsw-alias-border-l1); }
.dshmc-zdetail-errors { display: flex; flex: none; flex-direction: column; gap: 8px; min-width: 0; padding: 10px 0 0; }
.dshmc-zdetail-errors .dshmc-zbanner { margin: 0; }
.dshmc-zdetail-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.dshmc-zback { appearance: none; display: inline-flex; align-items: center; gap: 4px; min-height: 32px; margin-left: -8px; padding: 4px 8px; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; line-height: 20px; cursor: pointer; }
.dshmc-zback:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.dshmc-zdetail-title-row { display: flex; align-items: flex-start; flex-wrap: wrap; gap: 8px; min-width: 0; }
.dshmc-zdetail-title { flex: 1; min-width: 0; margin: 0; font-size: 18px; line-height: 26px; font-weight: 600; overflow-wrap: anywhere; }
.dshmc-zmeta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; min-width: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
.dshmc-zmeta-item { overflow-wrap: anywhere; }
.dshmc-zworkspace { color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 17px; overflow-wrap: anywhere; }
.dshmc-button-danger { color: var(--dsw-alias-state-error-primary); }
.dshmc-zdetail-actions { display: flex; align-items: center; flex: none; gap: 6px; min-width: 0; }
.dshmc-zphone-notice { margin: 0 0 12px; }
.dshmc-zstatus-cancelled .dshmc-zdot { background: var(--dsw-alias-state-idle-primary); }
.dshmc-zform { display: flex; flex-direction: column; gap: 16px; min-width: 0; max-width: 680px; padding: 6px 0 24px; }
.dshmc-zfield { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.dshmc-zlabel { color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; font-weight: 500; }
.dshmc-zinput, .dshmc-zselect, .dshmc-ztextarea { box-sizing: border-box; width: 100%; min-width: 0; padding: 8px 10px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; line-height: 20px; }
.dshmc-zselect { min-height: 36px; }
.dshmc-ztextarea { min-height: 96px; resize: vertical; }
.dshmc-zinput:focus-visible, .dshmc-zselect:focus-visible, .dshmc-ztextarea:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.dshmc-zinput:disabled, .dshmc-zselect:disabled, .dshmc-ztextarea:disabled { opacity: 0.5; }
.dshmc-zform-actions { display: flex; align-items: center; justify-content: flex-end; gap: 8px; flex-wrap: wrap; }
.dshmc-zcard { display: flex; flex-direction: column; gap: 10px; min-width: 0; padding: 14px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); }
.dshmc-zcard-attention { border-color: var(--dsw-alias-state-warn-primary); }
.dshmc-zcard-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; min-width: 0; }
.dshmc-zcard-head > div { min-width: 0; }
.dshmc-zcard-kicker { display: block; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px; font-weight: 500; letter-spacing: 0.04em; }
.dshmc-zcard-title { margin: 0; font-size: 14px; line-height: 22px; font-weight: 600; overflow-wrap: anywhere; }
.dshmc-zcard-text { margin: 0; color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 20px; white-space: pre-wrap; overflow-wrap: anywhere; }
.dshmc-zcard-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; }
.dshmc-zoptions { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.dshmc-zoption-button { appearance: none; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; width: 100%; min-width: 0; padding: 10px 12px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 10px; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font: inherit; text-align: left; cursor: pointer; }
.dshmc-zoption-button:disabled { opacity: 0.5; cursor: default; }
.dshmc-zoption-button:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
@media (hover: hover) { .dshmc-zoption-button:not(:disabled):hover { background: var(--dsw-alias-bg-layer-2); } }
.dshmc-zoption-label { font-size: 13px; line-height: 20px; font-weight: 500; }
.dshmc-zoption-note { color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; overflow-wrap: anywhere; }
.dshmc-zoption-deny .dshmc-zoption-label { color: var(--dsw-alias-state-error-primary); }
.dshmc-zquestion { display: flex; flex-direction: column; gap: 8px; min-width: 0; margin: 0; padding: 10px 0; border: 0; border-top: 0.5px solid var(--dsw-alias-border-l1); }
.dshmc-zquestion:first-child { padding-top: 0; border-top: 0; }
.dshmc-zquestion-head { display: flex; flex-direction: column; gap: 2px; width: 100%; min-width: 0; padding: 0; }
.dshmc-zquestion-title { font-size: 13px; line-height: 20px; font-weight: 600; overflow-wrap: anywhere; }
.dshmc-zquestion-option { display: flex; align-items: flex-start; gap: 8px; min-width: 0; padding: 8px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-base); }
.dshmc-zquestion-option input { flex: none; margin: 2px 0 0; accent-color: var(--dsw-alias-brand-primary); }
.dshmc-zquestion-option-text { display: flex; flex: 1; flex-direction: column; gap: 2px; min-width: 0; }
.dshmc-zquestion-option-label { cursor: pointer; font-size: 13px; line-height: 20px; overflow-wrap: anywhere; }
.dshmc-zerrnote { margin: 0; color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 18px; }
.dshmc-zscroll > .dshmc-zcard { margin-bottom: 12px; }
.dshmc-zcomposer { display: flex; flex: none; flex-direction: column; gap: 8px; min-width: 0; padding: 10px 0 calc(10px + env(safe-area-inset-bottom, 0px)); border-top: 0.5px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-base); }
.dshmc-zcomposer .dshmc-zbanner { margin: 0; }
.dshmc-zcomposer-row { display: flex; align-items: flex-end; gap: 8px; min-width: 0; }
.dshmc-zcomposer .dshmc-ztextarea { flex: 1; min-height: 40px; max-height: 140px; resize: none; }
.dshmc-zcomposer .dshmc-button { flex: none; }
@media (max-width: 767px) { .dshmc-zpage { padding-left: 18px; padding-right: 18px; } .dshmc-ztitle { font-size: 19px; } }
@media (pointer: coarse) {
  .dshmc-button, .dshmc-zback, .dshmc-ztab { min-height: 44px; }
  .dshmc-zoption-button, .dshmc-zquestion-option { min-height: 44px; }
  .dshmc-switch::before { content: ""; position: absolute; inset: -10px -6px; }
  .dshmc-zinput, .dshmc-zselect, .dshmc-ztextarea { font-size: 16px; line-height: 24px; }
}
`;

// src/client/settings.jsx
var DEFAULT_POLL_MS = 2e3;
function resultOf(result) {
  if (result && typeof result === "object" && "ok" in result) {
    if (result.ok) return { ok: true, value: result.value };
    return { ok: false, code: result.error?.code };
  }
  return { ok: true, value: result };
}
function availabilityKey(availability) {
  if (availability === "available") return "remote.available";
  if (availability === "unreachable-host") return "remote.unreachable";
  if (availability === "untrusted-host") return "remote.untrusted";
  return "remote.unknown";
}
async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    return copied;
  } catch {
    return false;
  }
}
function MobileCompanionSettings({ remote, locale }) {
  const t = useTranslator(locale);
  const mounted = import_react4.default.useRef(true);
  import_react4.default.useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const [deployment, setDeployment] = import_react4.default.useState(null);
  const [deploymentPhase, setDeploymentPhase] = import_react4.default.useState("loading");
  const [refreshToken, setRefreshToken] = import_react4.default.useState(0);
  const available = deploymentPhase === "ready" && deployment?.availability === "available";
  import_react4.default.useEffect(() => {
    let alive = true;
    setDeploymentPhase("loading");
    (async () => {
      try {
        const result = resultOf(await remote.status(null));
        if (!alive) return;
        if (result.ok) {
          setDeployment(result.value);
          setDeploymentPhase("ready");
        } else {
          setDeploymentPhase("error");
        }
      } catch {
        if (alive) {
          setDeploymentPhase("error");
        }
      }
    })();
    return () => {
      alive = false;
    };
  }, [remote, refreshToken]);
  const [loginUrl, setLoginUrl] = import_react4.default.useState(null);
  const loginUrlRef = import_react4.default.useRef(null);
  import_react4.default.useEffect(() => {
    let alive = true;
    if (!available || deployment?.loginUrlAllowed === false) {
      setLoginUrl(null);
      loginUrlRef.current = null;
      return void 0;
    }
    ;
    (async () => {
      try {
        const result = resultOf(await remote.loginUrl());
        if (alive && result.ok) {
          setLoginUrl(result.value);
          loginUrlRef.current = result.value;
        }
      } catch {
      }
    })();
    return () => {
      alive = false;
    };
  }, [available, deployment?.loginUrlAllowed, remote]);
  const [ticket, setTicket] = import_react4.default.useState(null);
  const [ticketState, setTicketState] = import_react4.default.useState(null);
  const [cancelError, setCancelError] = import_react4.default.useState(false);
  const [creating, setCreating] = import_react4.default.useState(false);
  const [createError, setCreateError] = import_react4.default.useState(false);
  const ticketIdRef = import_react4.default.useRef(null);
  import_react4.default.useEffect(() => {
    ticketIdRef.current = ticket?.id ?? null;
  }, [ticket]);
  import_react4.default.useEffect(() => () => {
    const id = ticketIdRef.current;
    if (id !== null && id !== void 0) {
      void Promise.resolve(remote.cancel(id)).catch(() => {
      });
    }
  }, [remote]);
  import_react4.default.useEffect(() => {
    if (available) return;
    const id = ticketIdRef.current;
    setTicket(null);
    setTicketState(null);
    ticketIdRef.current = null;
    if (id !== null && id !== void 0) {
      void Promise.resolve(remote.cancel(id)).catch(() => {
      });
    }
  }, [available, remote]);
  async function createTicket() {
    if (!available || creating) return;
    setCreateError(false);
    setTicketState(null);
    setCreating(true);
    try {
      const result = resultOf(await remote.create());
      if (!mounted.current) return;
      if (result.ok) setTicket(result.value);
      else setCreateError(true);
    } catch {
      if (mounted.current) setCreateError(true);
    } finally {
      if (mounted.current) setCreating(false);
    }
  }
  import_react4.default.useEffect(() => {
    if (!ticket || !available) return void 0;
    let alive = true;
    let timer = null;
    let interval = DEFAULT_POLL_MS;
    async function poll() {
      try {
        const result = resultOf(await remote.status(ticket.id));
        if (!alive) return;
        if (result.ok) {
          const value = result.value;
          if (Number.isFinite(value?.pollIntervalMs)) interval = Math.max(500, value.pollIntervalMs);
          if (value?.ticket && value.ticket !== "pending") {
            setTicketState(value.ticket);
            setTicket(null);
            return;
          }
        }
      } catch {
      }
      if (alive) timer = setTimeout(poll, interval);
    }
    void poll();
    return () => {
      alive = false;
      if (timer !== null) clearTimeout(timer);
    };
  }, [ticket, available, remote]);
  const [remaining, setRemaining] = import_react4.default.useState(0);
  import_react4.default.useEffect(() => {
    if (!ticket) {
      setRemaining(0);
      return void 0;
    }
    const ticketId = ticket.id;
    const deadline = Date.now() + ticket.lifetimeMs;
    const tick = () => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1e3));
      setRemaining(left);
      if (left <= 0) {
        setTicketState("expired");
        setTicket((current) => current?.id === ticketId ? null : current);
      }
    };
    tick();
    const timer = setInterval(tick, 500);
    return () => clearInterval(timer);
  }, [ticket]);
  async function cancelTicket() {
    if (!ticket) return;
    setCancelError(false);
    try {
      const result = resultOf(await remote.cancel(ticket.id));
      if (!mounted.current) return;
      setTicketState(result.ok ? result.value : "cancelled");
    } catch {
      if (mounted.current) {
        setCancelError(true);
        return;
      }
    }
    if (mounted.current) setTicket(null);
  }
  const [copyState, setCopyState] = import_react4.default.useState("idle");
  const [copyError, setCopyError] = import_react4.default.useState(false);
  const copyTimer = import_react4.default.useRef(null);
  import_react4.default.useEffect(() => () => {
    if (copyTimer.current !== null) clearTimeout(copyTimer.current);
  }, []);
  async function copyLoginLink() {
    if (copyState === "working") return;
    setCopyError(false);
    setCopyState("working");
    try {
      let value = loginUrlRef.current;
      if (!value) {
        const result = resultOf(await remote.loginUrl());
        if (!mounted.current) return;
        if (!result.ok) {
          setCopyState("idle");
          setCopyError(true);
          return;
        }
        value = result.value;
        loginUrlRef.current = value;
        setLoginUrl(value);
      }
      const copied = await copyText(value);
      if (!mounted.current) return;
      if (!copied) {
        setCopyState("idle");
        setCopyError(true);
        return;
      }
      setCopyState("copied");
      if (copyTimer.current !== null) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => {
        if (mounted.current) setCopyState("idle");
      }, 2500);
    } catch {
      if (mounted.current) {
        setCopyState("idle");
        setCopyError(true);
      }
    }
  }
  const [pairing, setPairing] = import_react4.default.useState({ phase: "loading", requests: [], error: false });
  const [pairingRefresh, setPairingRefresh] = import_react4.default.useState(0);
  const [deciding, setDeciding] = import_react4.default.useState(null);
  const [pairingActionError, setPairingActionError] = import_react4.default.useState(false);
  import_react4.default.useEffect(() => {
    let alive = true;
    let timer = null;
    let interval = DEFAULT_POLL_MS;
    const controller = new AbortController();
    setPairing((current) => ({ ...current, phase: "loading", error: false }));
    async function poll() {
      if (typeof document === "undefined" || document.visibilityState !== "hidden") {
        try {
          const result = resultOf(await remote.pairingRequests(controller.signal));
          if (!alive) return;
          if (result.ok) {
            const value = result.value;
            setPairing({
              phase: "ready",
              requests: Array.isArray(value?.requests) ? value.requests : [],
              error: false
            });
            if (Number.isFinite(value?.pollIntervalMs)) interval = Math.max(1e3, value.pollIntervalMs);
          } else if (!controller.signal.aborted) {
            setPairing((current) => ({ ...current, phase: "ready", error: true }));
          }
        } catch {
          if (alive && !controller.signal.aborted) {
            setPairing((current) => ({ ...current, phase: "ready", error: true }));
          }
        }
      }
      if (alive) timer = setTimeout(poll, interval);
    }
    void poll();
    return () => {
      alive = false;
      if (timer !== null) clearTimeout(timer);
      controller.abort();
    };
  }, [remote, pairingRefresh]);
  async function decide(id, decision) {
    if (deciding !== null) return;
    setPairingActionError(false);
    setDeciding(id);
    try {
      const controller = new AbortController();
      const result = resultOf(await remote.decidePairing(id, decision, controller.signal));
      if (!mounted.current) return;
      if (result.ok && (result.value === "approved" || result.value === "denied")) {
        setPairing((current) => ({ ...current, requests: current.requests.filter((item) => item.id !== id) }));
      } else if (!result.ok) {
        setPairingActionError(true);
      }
      setPairingRefresh((value) => value + 1);
    } catch {
      if (mounted.current) setPairingActionError(true);
    } finally {
      if (mounted.current) setDeciding(null);
    }
  }
  const [phoneSettings, setPhoneSettings] = import_react4.default.useState({ phase: "loading", data: null, error: false });
  const [phoneSettingsRefresh, setPhoneSettingsRefresh] = import_react4.default.useState(0);
  const [saving, setSaving] = import_react4.default.useState(false);
  const [saveError, setSaveError] = import_react4.default.useState(false);
  const [officialRemoteDraft, setOfficialRemoteDraft] = import_react4.default.useState("");
  const [officialRemoteError, setOfficialRemoteError] = import_react4.default.useState(false);
  import_react4.default.useEffect(() => {
    let alive = true;
    setPhoneSettings({ phase: "loading", data: null, error: false });
    (async () => {
      try {
        const data = await getSettings();
        if (alive) setPhoneSettings({ phase: "ready", data, error: false });
      } catch {
        if (alive) setPhoneSettings({ phase: "ready", data: null, error: true });
      }
    })();
    return () => {
      alive = false;
    };
  }, [phoneSettingsRefresh]);
  import_react4.default.useEffect(() => {
    if (phoneSettings.phase !== "ready" || !phoneSettings.data) return;
    setOfficialRemoteDraft(phoneSettings.data.settings?.zcodeOfficialRemoteUrl || "");
    setOfficialRemoteError(false);
  }, [phoneSettings.phase, phoneSettings.data]);
  async function saveSetting(key, value) {
    if (saving || !phoneSettings.data) return;
    setSaving(true);
    setSaveError(false);
    try {
      const data = await updateSettings({ [key]: value });
      if (!mounted.current) return;
      setPhoneSettings({ phase: "ready", data, error: false });
    } catch {
      if (mounted.current) setSaveError(true);
    } finally {
      if (mounted.current) setSaving(false);
    }
  }
  async function toggleKeepAwake() {
    if (!phoneSettings.data) return;
    await saveSetting("keepAwake", !phoneSettings.data.settings.keepAwake);
  }
  async function toggleNotifier() {
    if (!phoneSettings.data) return;
    await saveSetting("notifier", !phoneSettings.data.settings.notifier);
  }
  async function saveOfficialRemote() {
    if (saving || !phoneSettings.data) return;
    const trimmed = officialRemoteDraft.trim();
    const normalized = normalizeZcodeOfficialRemoteUrl(trimmed);
    if (trimmed && !normalized) {
      setOfficialRemoteError(true);
      return;
    }
    setOfficialRemoteError(false);
    await saveSetting("zcodeOfficialRemoteUrl", normalized);
  }
  async function clearOfficialRemote() {
    if (saving || !phoneSettings.data) return;
    setOfficialRemoteDraft("");
    setOfficialRemoteError(false);
    await saveSetting("zcodeOfficialRemoteUrl", "");
  }
  const deploymentUrl = deployment?.url;
  const bridge = phoneSettings.data?.bridge;
  const bridgeText = bridge?.listening ? `${t("mobile.bridgeRunning")} 127.0.0.1:${bridge.port}` : bridge?.error ? `${t("mobile.bridgeError")} (${bridge.error})` : t("mobile.bridgeStopped");
  return /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-settings" }, /* @__PURE__ */ import_react4.default.createElement("style", null, styles), /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-heading" }, /* @__PURE__ */ import_react4.default.createElement("h2", { className: "dshmc-title" }, t("settings.title")), /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-description" }, t("settings.description"))), /* @__PURE__ */ import_react4.default.createElement("section", { className: "dshmc-card" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-card-head" }, /* @__PURE__ */ import_react4.default.createElement("h3", { className: "dshmc-card-title" }, t("remote.card")), /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      className: "dshmc-button dshmc-button-ghost",
      type: "button",
      onClick: () => setRefreshToken((value) => value + 1)
    },
    t("remote.refresh")
  )), deploymentPhase === "loading" ? /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note", role: "status" }, t("remote.loading")) : deploymentPhase === "error" ? /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note dshmc-error", role: "alert" }, t("remote.statusFailed")) : /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, deploymentUrl ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-code" }, deploymentUrl) : /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note" }, t("remote.none")), /* @__PURE__ */ import_react4.default.createElement("p", { className: `dshmc-note${available ? " dshmc-success" : ""}` }, t(availabilityKey(deployment?.availability))), ticket && available ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-stack" }, /* @__PURE__ */ import_react4.default.createElement(QrCode, { value: ticket.url, label: t("remote.qrLabel") }), /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note" }, t("remote.scanHint")), /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note" }, t("remote.expires"), " ", remaining, "s")) : null, ticketState ? /* @__PURE__ */ import_react4.default.createElement("p", { className: `dshmc-note ${ticketState === "used" ? "dshmc-success" : "dshmc-warn"}` }, t(`remote.ticket.${ticketState}`)) : null, available && loginUrl ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-stack" }, /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note" }, t("remote.loginLink")), /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-code" }, loginUrl)) : null, /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-row" }, /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      className: "dshmc-button dshmc-button-filled",
      type: "button",
      onClick: createTicket,
      disabled: !available || creating
    },
    creating ? t("remote.creating") : ticket ? t("remote.newQr") : t("remote.createQr")
  ), /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      className: "dshmc-button dshmc-button-outline",
      type: "button",
      onClick: copyLoginLink,
      disabled: !available || !deployment?.loginUrlAllowed || copyState === "working"
    },
    copyState === "copied" ? t("remote.copied") : copyState === "working" ? t("remote.copying") : t("remote.copyLogin")
  ), ticket ? /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      className: "dshmc-button dshmc-button-ghost",
      type: "button",
      onClick: cancelTicket,
      disabled: creating
    },
    t("remote.cancelQr")
  ) : null), available && deployment?.loginUrlAllowed === false ? /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note dshmc-warn" }, t("remote.copyLoginUnavailable")) : null, createError ? /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note dshmc-error", role: "alert" }, t("remote.createFailed")) : null, cancelError ? /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note dshmc-error", role: "alert" }, t("remote.cancelFailed")) : null, copyError ? /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note dshmc-error", role: "alert" }, deployment?.loginUrlAllowed === false ? t("remote.copyLoginUnavailable") : t("remote.copyFailed")) : null, /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note" }, t("remote.linkHint")), /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note" }, t("remote.pwaHint")))), /* @__PURE__ */ import_react4.default.createElement(
    NotificationCard,
    {
      t,
      notifier: phoneSettings.data?.settings?.notifier,
      onToggleNotifier: toggleNotifier,
      saving
    }
  ), /* @__PURE__ */ import_react4.default.createElement("section", { className: "dshmc-card" }, /* @__PURE__ */ import_react4.default.createElement("h3", { className: "dshmc-card-title" }, t("pairing.card")), /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note" }, t("pairing.hint")), pairing.phase === "loading" ? /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note", role: "status" }, t("pairing.loading")) : pairing.requests.length === 0 ? /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note" }, t("pairing.empty")) : /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-pairs" }, pairing.requests.map((request2) => /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-pair", key: request2.id }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-row-between" }, /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-note" }, t("pairing.code")), /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-pair-code" }, request2.code), request2.sourceIp || request2.authority ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-note dshmc-code" }, t("pairing.source"), ": ", request2.sourceIp ?? "", request2.authority ? ` · ${request2.authority}` : "") : null), /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-row" }, /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      className: "dshmc-button dshmc-button-outline",
      type: "button",
      onClick: () => decide(request2.id, "deny"),
      disabled: deciding !== null
    },
    t("pairing.deny")
  ), /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      className: "dshmc-button dshmc-button-filled",
      type: "button",
      onClick: () => decide(request2.id, "allow"),
      disabled: deciding !== null
    },
    t("pairing.allow")
  )))))), pairing.error ? /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note dshmc-error", role: "alert" }, t("pairing.readFailed")) : null, pairingActionError ? /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note dshmc-error", role: "alert" }, t("pairing.failed")) : null), /* @__PURE__ */ import_react4.default.createElement("section", { className: "dshmc-card" }, /* @__PURE__ */ import_react4.default.createElement("h3", { className: "dshmc-card-title" }, t("mobile.card")), phoneSettings.phase === "loading" ? /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note", role: "status" }, t("mobile.settingsLoading")) : phoneSettings.error || !phoneSettings.data ? /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note dshmc-error", role: "alert" }, t("mobile.settingsFailed")), /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-row" }, /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      className: "dshmc-button dshmc-button-outline",
      type: "button",
      onClick: () => setPhoneSettingsRefresh((value) => value + 1)
    },
    t("mobile.retry")
  ))) : /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-option" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-option-text" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-option-title" }, t("mobile.keepAwake")), /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-option-note" }, t("mobile.keepAwakeNote"))), /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": phoneSettings.data.settings.keepAwake,
      "aria-label": t("mobile.keepAwake"),
      className: "dshmc-switch",
      onClick: toggleKeepAwake,
      disabled: saving
    },
    /* @__PURE__ */ import_react4.default.createElement("span", { className: "dshmc-switch-knob" })
  )), /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-row dshmc-note" }, /* @__PURE__ */ import_react4.default.createElement("span", null, t("mobile.bridge"), ":"), /* @__PURE__ */ import_react4.default.createElement("span", { className: bridge?.error ? "dshmc-error" : "dshmc-code" }, bridgeText)), saveError ? /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note dshmc-error", role: "alert" }, t("mobile.saveFailed")) : null, /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note" }, t("mobile.deviceNote")))), /* @__PURE__ */ import_react4.default.createElement("section", { className: "dshmc-card" }, /* @__PURE__ */ import_react4.default.createElement("h3", { className: "dshmc-card-title" }, t("mobile.officialRemoteTitle")), /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note" }, t("mobile.officialRemoteNote")), phoneSettings.phase === "loading" ? /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note", role: "status" }, t("mobile.settingsLoading")) : phoneSettings.error || !phoneSettings.data ? /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note dshmc-error", role: "alert" }, t("mobile.settingsFailed")) : /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("label", { className: "dshmc-zlabel", htmlFor: "dshmc-official-remote-url" }, t("mobile.officialRemote")), /* @__PURE__ */ import_react4.default.createElement(
    "input",
    {
      id: "dshmc-official-remote-url",
      className: "dshmc-zinput",
      type: "url",
      inputMode: "url",
      autoComplete: "off",
      spellCheck: false,
      value: officialRemoteDraft,
      placeholder: t("mobile.officialRemotePlaceholder"),
      onChange: (event) => {
        setOfficialRemoteDraft(event.target.value);
        setOfficialRemoteError(false);
      },
      disabled: saving
    }
  ), officialRemoteError ? /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note dshmc-error", role: "alert" }, t("mobile.officialRemoteInvalid")) : null, saveError ? /* @__PURE__ */ import_react4.default.createElement("p", { className: "dshmc-note dshmc-error", role: "alert" }, t("mobile.saveFailed")) : null, /* @__PURE__ */ import_react4.default.createElement("div", { className: "dshmc-row" }, /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      className: "dshmc-button dshmc-button-outline",
      type: "button",
      onClick: saveOfficialRemote,
      disabled: saving
    },
    saving ? t("mobile.officialRemoteSaving") : t("mobile.officialRemoteSave")
  ), phoneSettings.data.settings.zcodeOfficialRemoteUrl ? /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      className: "dshmc-button dshmc-button-ghost",
      type: "button",
      onClick: clearOfficialRemote,
      disabled: saving
    },
    t("mobile.officialRemoteClear")
  ) : null))));
}

// src/client/zcode.jsx
var import_react5 = __toESM(require("react"), 1);
var ZCODE_PANEL_ID = "zcode";
var POLL_MS = 2e3;
var LIST_LIMIT = 20;
var MESSAGE_LIMIT = 200;
var WAITING_RE = /waiting|needs?[-_ ]?(?:input|approval|permission|user)|permission[-_ ]?required/i;
var MODES = ["build", "edit", "plan", "guarded", "yolo"];
var timeFormatter;
function formatTime(value) {
  if (!Number.isFinite(value)) return "";
  try {
    timeFormatter ??= new Intl.DateTimeFormat(void 0, {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
    return timeFormatter.format(new Date(value));
  } catch {
    return "";
  }
}
function workspaceName(value) {
  if (typeof value !== "string" || value.trim() === "") return "";
  const clean = value.replace(/[\\/]+$/, "");
  const parts = clean.split(/[\\/]/);
  return parts[parts.length - 1] || clean;
}
function modelName(value) {
  if (typeof value !== "string") return "";
  const slash = value.lastIndexOf("/");
  return slash >= 0 ? value.slice(slash + 1) : value;
}
function modeLabel(mode, t) {
  if (typeof mode !== "string" || !mode) return "";
  return MODES.includes(mode) ? t(`zcode.mode.${mode}`) : mode;
}
function waitingStatus(status) {
  return typeof status === "string" && WAITING_RE.test(status);
}
function statusLabel(status, t) {
  if (status === "running") return t("zcode.status.running");
  if (status === "completed") return t("zcode.status.completed");
  if (status === "error") return t("zcode.status.error");
  if (status === "cancelled") return t("zcode.status.cancelled");
  if (status === "pending") return t("zcode.status.pending");
  if (status === "idle" || !status) return t("zcode.status.idle");
  if (waitingStatus(status)) return t("zcode.status.waiting");
  if (status === "success" || status === "done") return t("zcode.status.completed");
  if (status === "failed" || status === "failure") return t("zcode.status.error");
  if (status === "active" || status === "in_progress") return t("zcode.status.running");
  return t("zcode.status.unknown");
}
function statusClass(status) {
  if (status === "running") return "dshmc-zstatus-running";
  if (status === "completed") return "dshmc-zstatus-completed";
  if (status === "error") return "dshmc-zstatus-error";
  if (status === "cancelled") return "dshmc-zstatus-cancelled";
  if (status === "pending") return "dshmc-zstatus-waiting";
  if (status === "idle" || !status) return "dshmc-zstatus-idle";
  if (waitingStatus(status)) return "dshmc-zstatus-waiting";
  if (status === "success" || status === "done") return "dshmc-zstatus-completed";
  if (status === "failed" || status === "failure") return "dshmc-zstatus-error";
  if (status === "active" || status === "in_progress") return "dshmc-zstatus-running";
  return "dshmc-zstatus-unknown";
}
function riskLabel(value, t) {
  if (value === "low") return t("zcode.risk.low");
  if (value === "medium") return t("zcode.risk.medium");
  if (value === "high") return t("zcode.risk.high");
  return value || "";
}
function roleLabel(role, t) {
  if (role === "user") return t("zcode.role.user");
  if (role === "assistant") return t("zcode.role.assistant");
  return role || t("zcode.role.unknown");
}
function roleKind(role) {
  if (role === "user") return "user";
  if (role === "assistant") return "assistant";
  return "unknown";
}
function usePageActive(panelInfo) {
  const [active, setActive] = import_react5.default.useState(false);
  import_react5.default.useEffect(() => {
    if (!panelInfo || typeof document === "undefined") return void 0;
    const update = () => {
      let snapshot;
      try {
        snapshot = panelInfo.getSnapshot?.();
      } catch {
        snapshot = void 0;
      }
      setActive(Boolean(document.visibilityState === "visible" && snapshot?.activePanelId === ZCODE_PANEL_ID));
    };
    update();
    const unsubscribe = panelInfo.subscribe?.(update);
    document.addEventListener("visibilitychange", update);
    return () => {
      if (typeof unsubscribe === "function") unsubscribe();
      else if (typeof unsubscribe?.dispose === "function") unsubscribe.dispose();
      document.removeEventListener("visibilitychange", update);
    };
  }, [panelInfo]);
  return active;
}
function usePolling(active, fetcher, intervalMs = POLL_MS) {
  const [state, setState] = import_react5.default.useState({ phase: "loading", data: null, error: false });
  const [reload, setReload] = import_react5.default.useState(0);
  import_react5.default.useEffect(() => {
    if (!active) return void 0;
    let alive = true;
    let timer = null;
    let controller = null;
    async function tick() {
      controller = new AbortController();
      try {
        const data = await fetcher(controller.signal);
        if (!alive) return;
        setState({ phase: "ready", data, error: false });
      } catch {
        if (!alive || controller.signal.aborted) return;
        setState((current) => ({
          ...current,
          phase: current.data ? "ready" : "error",
          error: true
        }));
      }
      if (alive) timer = setTimeout(tick, intervalMs);
    }
    void tick();
    return () => {
      alive = false;
      if (timer !== null) clearTimeout(timer);
      controller?.abort();
    };
  }, [active, fetcher, intervalMs, reload]);
  const refresh = import_react5.default.useCallback(() => setReload((value) => value + 1), []);
  return { state, refresh };
}
function useResource(active, fetcher) {
  const [state, setState] = import_react5.default.useState({ phase: "loading", data: null, error: false });
  const [reload, setReload] = import_react5.default.useState(0);
  import_react5.default.useEffect(() => {
    if (!active) return void 0;
    let alive = true;
    const controller = new AbortController();
    setState((current) => ({ ...current, phase: current.data ? "ready" : "loading", error: false }));
    Promise.resolve().then(() => fetcher(controller.signal)).then((data) => {
      if (alive) setState({ phase: "ready", data, error: false });
    }).catch(() => {
      if (alive && !controller.signal.aborted) {
        setState((current) => ({
          ...current,
          phase: current.data ? "ready" : "error",
          error: true
        }));
      }
    });
    return () => {
      alive = false;
      controller.abort();
    };
  }, [active, fetcher, reload]);
  const refresh = import_react5.default.useCallback(() => setReload((value) => value + 1), []);
  return { state, refresh };
}
function messagesSignature(messages) {
  if (!Array.isArray(messages) || messages.length === 0) return "0";
  const last = messages[messages.length - 1];
  const blocks = Array.isArray(last?.blocks) ? last.blocks : [];
  let size = 0;
  for (const block of blocks) {
    if (typeof block.text === "string") size += block.text.length;
    if (typeof block.output === "string") size += block.output.length;
    if (typeof block.message === "string") size += block.message.length;
    if (typeof block.input === "string") size += block.input.length;
  }
  return `${messages.length}:${last?.id || ""}:${blocks.length}:${size}`;
}
function useFollowLatest(active, signature, pendingKey) {
  const scrollerRef = import_react5.default.useRef(null);
  const pinned = import_react5.default.useRef(true);
  const lastSignature = import_react5.default.useRef(null);
  const lastPending = import_react5.default.useRef(null);
  const [showJump, setShowJump] = import_react5.default.useState(false);
  const jumpToLatest = import_react5.default.useCallback(() => {
    const element = scrollerRef.current;
    if (!element) return;
    element.scrollTop = element.scrollHeight;
    pinned.current = true;
    setShowJump(false);
  }, []);
  const onScroll = import_react5.default.useCallback(() => {
    const element = scrollerRef.current;
    if (!element) return;
    const atBottom = element.scrollHeight - element.scrollTop - element.clientHeight <= 80;
    pinned.current = atBottom;
    if (atBottom) setShowJump(false);
  }, []);
  import_react5.default.useEffect(() => {
    if (!active) return;
    const element = scrollerRef.current;
    if (!element) return;
    if (pendingKey !== lastPending.current) {
      lastPending.current = pendingKey;
      if (pendingKey) {
        element.scrollTop = 0;
        pinned.current = false;
        setShowJump(false);
        lastSignature.current = signature;
        return;
      }
      pinned.current = true;
    }
    if (signature !== lastSignature.current) {
      if (lastSignature.current === null || pinned.current) {
        element.scrollTop = element.scrollHeight;
        setShowJump(false);
      } else {
        setShowJump(true);
      }
      lastSignature.current = signature;
    }
  }, [active, signature, pendingKey]);
  return { scrollerRef, onScroll, showJump, jumpToLatest };
}
function StateBlock({ text, error = false, action, onAction }) {
  return /* @__PURE__ */ import_react5.default.createElement(
    "div",
    {
      className: `dshmc-zstate${error ? " dshmc-error" : ""}`,
      role: error ? "alert" : "status"
    },
    /* @__PURE__ */ import_react5.default.createElement("p", null, text),
    action ? /* @__PURE__ */ import_react5.default.createElement("button", { className: "dshmc-button dshmc-button-outline", type: "button", onClick: onAction }, action) : null
  );
}
function StatusBadge({ status, t, subtle = false }) {
  const normalized = typeof status === "string" && status ? status : "idle";
  return /* @__PURE__ */ import_react5.default.createElement("span", { className: `dshmc-zstatus ${statusClass(normalized)}${subtle ? " dshmc-zstatus-subtle" : ""}` }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zdot", "aria-hidden": "true" }), /* @__PURE__ */ import_react5.default.createElement("span", null, statusLabel(normalized, t)));
}
function DesktopList({ active, t, onOpen }) {
  const fetcher = import_react5.default.useCallback((signal) => getZcodeDesktopTasks(LIST_LIMIT, signal), []);
  const { state, refresh } = usePolling(active, fetcher);
  const data = state.data;
  const unavailable = data?.available === false;
  const tasks = Array.isArray(data?.tasks) ? data.tasks : [];
  return /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zscroll" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-ztoolbar" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zbadge" }, t("zcode.readOnly")), /* @__PURE__ */ import_react5.default.createElement("button", { className: "dshmc-button dshmc-button-ghost", type: "button", onClick: refresh }, t("zcode.refresh"))), /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zhint dshmc-zphone-notice" }, t("zcode.desktopNotice")), state.phase === "loading" ? /* @__PURE__ */ import_react5.default.createElement(StateBlock, { text: t("zcode.loading") }) : null, state.phase === "error" ? /* @__PURE__ */ import_react5.default.createElement(
    StateBlock,
    {
      text: t("zcode.loadFailed"),
      error: true,
      action: t("zcode.retry"),
      onAction: refresh
    }
  ) : null, state.phase === "ready" && state.error ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zbanner" }, t("zcode.refreshFailed")) : null, state.phase === "ready" && unavailable ? /* @__PURE__ */ import_react5.default.createElement(StateBlock, { text: t("zcode.unavailable") }) : null, state.phase === "ready" && !unavailable && tasks.length === 0 ? /* @__PURE__ */ import_react5.default.createElement(StateBlock, { text: t("zcode.empty") }) : null, state.phase === "ready" && !unavailable && tasks.length > 0 ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zlist" }, tasks.map((task) => /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      key: task.id,
      type: "button",
      className: "dshmc-zrow",
      onClick: () => onOpen(task.id)
    },
    /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zrow-top" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zrow-title" }, task.title || t("zcode.untitled")), /* @__PURE__ */ import_react5.default.createElement(StatusBadge, { status: task.status, t })),
    /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zrow-bottom" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zrow-workspace" }, workspaceName(task.workspacePath) || t("zcode.noWorkspace")), /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zrow-time" }, formatTime(task.updatedAt)))
  ))) : null);
}
function ToolBlock({ block, t }) {
  return /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-ztool" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-ztool-head" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-ztool-name dshmc-code" }, block.name || t("zcode.tool.fallback")), /* @__PURE__ */ import_react5.default.createElement(StatusBadge, { status: block.status, t, subtle: true })), block.title ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-ztool-title" }, block.title) : null, block.input != null ? /* @__PURE__ */ import_react5.default.createElement("details", { className: "dshmc-ztool-detail" }, /* @__PURE__ */ import_react5.default.createElement("summary", null, t("zcode.tool.input")), /* @__PURE__ */ import_react5.default.createElement("pre", { className: "dshmc-ztool-pre" }, block.input)) : null, block.output != null ? /* @__PURE__ */ import_react5.default.createElement("details", { className: "dshmc-ztool-detail" }, /* @__PURE__ */ import_react5.default.createElement("summary", null, t("zcode.tool.output")), /* @__PURE__ */ import_react5.default.createElement("pre", { className: "dshmc-ztool-pre" }, block.output)) : null, block.truncated ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zhint" }, t("zcode.truncatedBlock")) : null);
}
function Block({ block, t }) {
  if (block.type === "text") {
    return /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-ztext" }, block.text, block.truncated ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zhint" }, t("zcode.truncatedBlock")) : null);
  }
  if (block.type === "reasoning") {
    return /* @__PURE__ */ import_react5.default.createElement("details", { className: "dshmc-zreason" }, /* @__PURE__ */ import_react5.default.createElement("summary", null, t("zcode.reasoning")), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-ztext" }, block.text, block.truncated ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zhint" }, t("zcode.truncatedBlock")) : null));
  }
  if (block.type === "tool") return /* @__PURE__ */ import_react5.default.createElement(ToolBlock, { block, t });
  if (block.type === "error") {
    return /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zerror" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zerror-name" }, block.name), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zerror-message" }, block.message), block.truncated ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zhint" }, t("zcode.truncatedBlock")) : null);
  }
  return null;
}
function Message({ message, t }) {
  const kind = roleKind(message.role);
  const blocks = Array.isArray(message.blocks) ? message.blocks : [];
  return /* @__PURE__ */ import_react5.default.createElement("article", { className: "dshmc-zmessage" }, /* @__PURE__ */ import_react5.default.createElement("header", { className: "dshmc-zmsg-head" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: `dshmc-zrole dshmc-zrole-${kind}` }, roleLabel(message.role, t)), Number.isFinite(message.ts) ? /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zmsg-time" }, formatTime(message.ts)) : null), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zmsg-blocks" }, blocks.map((block, index) => /* @__PURE__ */ import_react5.default.createElement(Block, { key: index, block, t }))));
}
function InputDetails({ text, label, open = false }) {
  if (text === null || text === void 0 || text === "") return null;
  return /* @__PURE__ */ import_react5.default.createElement("details", { className: "dshmc-ztool-detail", open }, /* @__PURE__ */ import_react5.default.createElement("summary", null, label), /* @__PURE__ */ import_react5.default.createElement("pre", { className: "dshmc-ztool-pre" }, text));
}
function PermissionCard({ permission, t, busy, submitting, onAnswer }) {
  const options = Array.isArray(permission.options) ? permission.options : [];
  return /* @__PURE__ */ import_react5.default.createElement("section", { className: "dshmc-zcard dshmc-zcard-attention", "aria-label": t("zcode.permission.title") }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zcard-head" }, /* @__PURE__ */ import_react5.default.createElement("div", null, /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zcard-kicker" }, t("zcode.permission.title")), /* @__PURE__ */ import_react5.default.createElement("h2", { className: "dshmc-zcard-title" }, permission.toolName || t("zcode.tool.fallback"))), permission.riskLevel ? /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zbadge" }, `${t("zcode.permission.risk")}: ${riskLabel(permission.riskLevel, t)}`) : null), permission.reason ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zcard-text" }, permission.reason) : null, /* @__PURE__ */ import_react5.default.createElement(InputDetails, { text: permission.input, label: t("zcode.permission.input"), open: true }), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zoptions" }, options.map((option) => /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      key: option.optionId,
      type: "button",
      className: `dshmc-zoption-button${option.kind === "deny" ? " dshmc-zoption-deny" : ""}`,
      disabled: busy,
      onClick: () => onAnswer(option.optionId)
    },
    /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zoption-label" }, option.name || option.optionId),
    option.description ? /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zoption-note" }, option.description) : null
  ))), submitting ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zhint" }, t("zcode.permission.submitting")) : null);
}
function PlanApprovalCard({ pending, t, busy, submitting, onAnswer }) {
  const [feedback, setFeedback] = import_react5.default.useState("");
  const [localError, setLocalError] = import_react5.default.useState(null);
  const questions = Array.isArray(pending.questions) ? pending.questions : [];
  const questionText = questions[0]?.question || t("zcode.input.planQuestion");
  function approve() {
    setLocalError(null);
    onAnswer({ action: "accept", content: { answer: "approve" } });
  }
  function requestChanges() {
    const value = feedback.trim();
    if (!value) {
      setLocalError(t("zcode.input.feedbackRequired"));
      return;
    }
    setLocalError(null);
    onAnswer({ action: "accept", content: { answer: value } });
  }
  return /* @__PURE__ */ import_react5.default.createElement("section", { className: "dshmc-zcard dshmc-zcard-attention", "aria-label": t("zcode.input.planTitle") }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zcard-head" }, /* @__PURE__ */ import_react5.default.createElement("div", null, /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zcard-kicker" }, t("zcode.input.title")), /* @__PURE__ */ import_react5.default.createElement("h2", { className: "dshmc-zcard-title" }, t("zcode.input.planTitle")))), pending.prompt ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zcard-text" }, pending.prompt) : null, /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zcard-text" }, questionText), /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zhint" }, t("zcode.input.planHint")), /* @__PURE__ */ import_react5.default.createElement(InputDetails, { text: pending.input, label: t("zcode.permission.input") }), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zcard-actions" }, /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", className: "dshmc-button dshmc-button-filled", disabled: busy, onClick: approve }, t("zcode.input.approve")), /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "dshmc-button dshmc-button-outline",
      disabled: busy,
      onClick: () => onAnswer({ action: "decline" })
    },
    t("zcode.input.decline")
  ), /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "dshmc-button dshmc-button-ghost",
      disabled: busy,
      onClick: () => onAnswer({ action: "cancel" })
    },
    t("zcode.input.cancel")
  )), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zfield" }, /* @__PURE__ */ import_react5.default.createElement("label", { className: "dshmc-zlabel", htmlFor: `dshmc-plan-feedback-${pending.requestId}` }, t("zcode.input.feedback")), /* @__PURE__ */ import_react5.default.createElement(
    "textarea",
    {
      id: `dshmc-plan-feedback-${pending.requestId}`,
      className: "dshmc-ztextarea",
      value: feedback,
      disabled: busy,
      onChange: (event) => {
        setFeedback(event.target.value);
        setLocalError(null);
      },
      placeholder: t("zcode.input.feedback"),
      rows: 3
    }
  ), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zcard-actions" }, /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", className: "dshmc-button dshmc-button-outline", disabled: busy, onClick: requestChanges }, t("zcode.input.requestChanges")))), localError ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zerrnote", role: "alert" }, localError) : null, submitting ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zhint" }, t("zcode.input.submitting")) : null);
}
function QuestionInputCard({ pending, t, busy, submitting, onAnswer }) {
  const questions = Array.isArray(pending.questions) ? pending.questions : [];
  const [selected, setSelected] = import_react5.default.useState({});
  const [other, setOther] = import_react5.default.useState({});
  const [localError, setLocalError] = import_react5.default.useState(null);
  function selectSingle(index, value) {
    setSelected((current) => ({ ...current, [index]: value }));
    setOther((current) => ({ ...current, [index]: "" }));
    setLocalError(null);
  }
  function toggleMulti(index, value, checked) {
    setSelected((current) => {
      const values = Array.isArray(current[index]) ? current[index] : [];
      const next = checked ? [...values, value] : values.filter((item) => item !== value);
      return { ...current, [index]: next };
    });
    setLocalError(null);
  }
  function setOtherValue(index, value, multi) {
    setOther((current) => ({ ...current, [index]: value }));
    if (!multi && value.trim()) setSelected((current) => ({ ...current, [index]: "" }));
    setLocalError(null);
  }
  function answerFor(index) {
    const typed = (other[index] || "").trim();
    const current = selected[index];
    if (Array.isArray(current)) {
      const values = current.filter(Boolean);
      if (typed) values.push(typed);
      return values.length > 0 ? values : null;
    }
    if (typeof current === "string" && current) return current;
    return typed || null;
  }
  function submit() {
    const answers = {};
    for (let index = 0; index < questions.length; index += 1) {
      const question = questions[index];
      const answer = answerFor(index);
      if (answer === null || Array.isArray(answer) && answer.length === 0) {
        setLocalError(t("zcode.input.questionsRequired"));
        return;
      }
      const key = typeof question.question === "string" && question.question ? question.question : `question_${index}`;
      answers[key] = answer;
    }
    setLocalError(null);
    onAnswer({ action: "accept", content: { answers } });
  }
  return /* @__PURE__ */ import_react5.default.createElement("section", { className: "dshmc-zcard dshmc-zcard-attention", "aria-label": t("zcode.input.title") }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zcard-head" }, /* @__PURE__ */ import_react5.default.createElement("div", null, /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zcard-kicker" }, t("zcode.input.title")), /* @__PURE__ */ import_react5.default.createElement("h2", { className: "dshmc-zcard-title" }, pending.prompt || t("zcode.input.title")))), /* @__PURE__ */ import_react5.default.createElement(InputDetails, { text: pending.input, label: t("zcode.permission.input") }), /* @__PURE__ */ import_react5.default.createElement("div", null, questions.map((question, index) => {
    const multi = question.multiSelect === true;
    const options = Array.isArray(question.options) ? question.options : [];
    const selectedValue = selected[index];
    return /* @__PURE__ */ import_react5.default.createElement(
      "fieldset",
      {
        className: "dshmc-zquestion",
        key: `${question.question || "question"}-${index}`,
        "aria-required": "true"
      },
      /* @__PURE__ */ import_react5.default.createElement("legend", { className: "dshmc-zquestion-head" }, question.header ? /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zcard-kicker" }, question.header) : null, /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zquestion-title" }, question.question || "")),
      options.map((option, optionIndex) => {
        const value = option.value ?? option.label ?? "";
        const checked = multi ? Array.isArray(selectedValue) && selectedValue.includes(value) : selectedValue === value;
        const id = `dshmc-question-${pending.requestId}-${index}-${optionIndex}`;
        return /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zquestion-option", key: `${value}-${optionIndex}` }, /* @__PURE__ */ import_react5.default.createElement(
          "input",
          {
            id,
            type: multi ? "checkbox" : "radio",
            name: `dshmc-question-${pending.requestId}-${index}`,
            checked,
            disabled: busy,
            onChange: (event) => {
              if (multi) toggleMulti(index, value, event.target.checked);
              else selectSingle(index, value);
            }
          }
        ), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zquestion-option-text" }, /* @__PURE__ */ import_react5.default.createElement("label", { className: "dshmc-zquestion-option-label", htmlFor: id }, option.label || value), option.description ? /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zoption-note" }, option.description) : null, option.preview ? /* @__PURE__ */ import_react5.default.createElement("details", { className: "dshmc-ztool-detail" }, /* @__PURE__ */ import_react5.default.createElement("summary", null, t("zcode.preview")), /* @__PURE__ */ import_react5.default.createElement("pre", { className: "dshmc-ztool-pre" }, option.preview)) : null));
      }),
      /* @__PURE__ */ import_react5.default.createElement(
        "input",
        {
          className: "dshmc-zinput",
          type: "text",
          value: other[index] || "",
          disabled: busy,
          onChange: (event) => setOtherValue(index, event.target.value, multi),
          placeholder: t("zcode.input.other"),
          "aria-label": `${t("zcode.input.other")}: ${question.question || t("zcode.input.title")}`
        }
      )
    );
  })), localError ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zerrnote", role: "alert" }, localError) : null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zcard-actions" }, /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", className: "dshmc-button dshmc-button-filled", disabled: busy, onClick: submit }, submitting ? t("zcode.input.submitting") : t("zcode.input.submit")), /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "dshmc-button dshmc-button-outline",
      disabled: busy,
      onClick: () => onAnswer({ action: "decline" })
    },
    t("zcode.input.decline")
  ), /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "dshmc-button dshmc-button-ghost",
      disabled: busy,
      onClick: () => onAnswer({ action: "cancel" })
    },
    t("zcode.input.cancel")
  )));
}
function McpInputCard({ pending, t, busy, submitting, onAnswer }) {
  const [text, setText] = import_react5.default.useState("");
  const [localError, setLocalError] = import_react5.default.useState(null);
  const schema = pending.schema?.requestedSchema;
  function submit() {
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      setLocalError(t("zcode.input.invalidJson"));
      return;
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      setLocalError(t("zcode.input.invalidJson"));
      return;
    }
    setLocalError(null);
    onAnswer({ action: "accept", content: parsed });
  }
  return /* @__PURE__ */ import_react5.default.createElement("section", { className: "dshmc-zcard dshmc-zcard-attention", "aria-label": t("zcode.input.mcpTitle") }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zcard-head" }, /* @__PURE__ */ import_react5.default.createElement("div", null, /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zcard-kicker" }, t("zcode.input.title")), /* @__PURE__ */ import_react5.default.createElement("h2", { className: "dshmc-zcard-title" }, pending.prompt || t("zcode.input.mcpTitle")))), /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zcard-text" }, t("zcode.input.mcpJson")), /* @__PURE__ */ import_react5.default.createElement(InputDetails, { text: pending.input, label: t("zcode.permission.input") }), schema ? /* @__PURE__ */ import_react5.default.createElement(InputDetails, { text: JSON.stringify(schema, null, 2), label: t("zcode.input.mcpSchema") }) : null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zfield" }, /* @__PURE__ */ import_react5.default.createElement("label", { className: "dshmc-zlabel", htmlFor: `dshmc-mcp-json-${pending.requestId}` }, t("zcode.input.mcpJson")), /* @__PURE__ */ import_react5.default.createElement(
    "textarea",
    {
      id: `dshmc-mcp-json-${pending.requestId}`,
      className: "dshmc-ztextarea",
      value: text,
      disabled: busy,
      onChange: (event) => {
        setText(event.target.value);
        setLocalError(null);
      },
      placeholder: "{}",
      rows: 4
    }
  )), localError ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zerrnote", role: "alert" }, localError) : null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zcard-actions" }, /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", className: "dshmc-button dshmc-button-filled", disabled: busy, onClick: submit }, submitting ? t("zcode.input.submitting") : t("zcode.input.submit")), /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "dshmc-button dshmc-button-outline",
      disabled: busy,
      onClick: () => onAnswer({ action: "decline" })
    },
    t("zcode.input.decline")
  ), /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "dshmc-button dshmc-button-ghost",
      disabled: busy,
      onClick: () => onAnswer({ action: "cancel" })
    },
    t("zcode.input.cancel")
  )));
}
function GenericInputCard({ pending, t, busy, submitting, onAnswer }) {
  const [text, setText] = import_react5.default.useState("");
  const [localError, setLocalError] = import_react5.default.useState(null);
  function submit() {
    const value = text.trim();
    if (!value) {
      setLocalError(t("zcode.input.answerRequired"));
      return;
    }
    setLocalError(null);
    onAnswer({ action: "accept", content: { answer: value } });
  }
  return /* @__PURE__ */ import_react5.default.createElement("section", { className: "dshmc-zcard dshmc-zcard-attention", "aria-label": t("zcode.input.title") }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zcard-head" }, /* @__PURE__ */ import_react5.default.createElement("div", null, /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zcard-kicker" }, t("zcode.input.title")), /* @__PURE__ */ import_react5.default.createElement("h2", { className: "dshmc-zcard-title" }, pending.prompt || t("zcode.input.title")))), !pending.prompt ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zcard-text" }, t("zcode.input.unknown")) : null, /* @__PURE__ */ import_react5.default.createElement(InputDetails, { text: pending.input, label: t("zcode.permission.input") }), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zfield" }, /* @__PURE__ */ import_react5.default.createElement("label", { className: "dshmc-zlabel", htmlFor: `dshmc-generic-answer-${pending.requestId}` }, t("zcode.input.freeTextPlaceholder")), /* @__PURE__ */ import_react5.default.createElement(
    "textarea",
    {
      id: `dshmc-generic-answer-${pending.requestId}`,
      className: "dshmc-ztextarea",
      value: text,
      disabled: busy,
      onChange: (event) => {
        setText(event.target.value);
        setLocalError(null);
      },
      placeholder: t("zcode.input.freeTextPlaceholder"),
      rows: 3
    }
  )), localError ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zerrnote", role: "alert" }, localError) : null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zcard-actions" }, /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", className: "dshmc-button dshmc-button-filled", disabled: busy, onClick: submit }, submitting ? t("zcode.input.submitting") : t("zcode.input.submit")), /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "dshmc-button dshmc-button-outline",
      disabled: busy,
      onClick: () => onAnswer({ action: "decline" })
    },
    t("zcode.input.decline")
  ), /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "dshmc-button dshmc-button-ghost",
      disabled: busy,
      onClick: () => onAnswer({ action: "cancel" })
    },
    t("zcode.input.cancel")
  )));
}
function UserInputCard({ pending, t, busy, submitting, onAnswer }) {
  const questions = Array.isArray(pending.questions) ? pending.questions : [];
  if (pending.schema?.interaction === "plan_approval") {
    return /* @__PURE__ */ import_react5.default.createElement(
      PlanApprovalCard,
      {
        pending,
        t,
        busy,
        submitting,
        onAnswer
      }
    );
  }
  if (pending.schema?.interaction === "mcp_elicitation") {
    return /* @__PURE__ */ import_react5.default.createElement(
      McpInputCard,
      {
        pending,
        t,
        busy,
        submitting,
        onAnswer
      }
    );
  }
  if (questions.length > 0) {
    return /* @__PURE__ */ import_react5.default.createElement(
      QuestionInputCard,
      {
        pending,
        t,
        busy,
        submitting,
        onAnswer
      }
    );
  }
  return /* @__PURE__ */ import_react5.default.createElement(
    GenericInputCard,
    {
      pending,
      t,
      busy,
      submitting,
      onAnswer
    }
  );
}
function DesktopDetail({ id, active, t, onBack }) {
  const fetcher = import_react5.default.useCallback(
    (signal) => getZcodeDesktopTask(id, MESSAGE_LIMIT, signal),
    [id]
  );
  const { state, refresh } = usePolling(active, fetcher);
  const data = state.data;
  const task = data?.available ? data.task : null;
  const unavailable = data?.available === false;
  const title = task?.title || t("zcode.detailFallback");
  const messages = Array.isArray(task?.messages) ? task.messages : [];
  const follow = useFollowLatest(active, messagesSignature(messages), "");
  return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("header", { className: "dshmc-zdetail-head" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zdetail-top" }, /* @__PURE__ */ import_react5.default.createElement("button", { className: "dshmc-zback", type: "button", onClick: onBack, "aria-label": t("zcode.back") }, /* @__PURE__ */ import_react5.default.createElement(
    "svg",
    {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true"
    },
    /* @__PURE__ */ import_react5.default.createElement("path", { d: "m15 18-6-6 6-6" })
  ), /* @__PURE__ */ import_react5.default.createElement("span", null, t("zcode.back"))), /* @__PURE__ */ import_react5.default.createElement("button", { className: "dshmc-button dshmc-button-ghost", type: "button", onClick: refresh }, t("zcode.refresh"))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zdetail-title-row" }, /* @__PURE__ */ import_react5.default.createElement("h1", { className: "dshmc-zdetail-title" }, title), /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zbadge" }, t("zcode.readOnly"))), task ? /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zmeta" }, /* @__PURE__ */ import_react5.default.createElement(StatusBadge, { status: task.status, t }), Number.isFinite(task.updatedAt) ? /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zmeta-item" }, formatTime(task.updatedAt)) : null, task.mode ? /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zmeta-item" }, modeLabel(task.mode, t)) : null, task.model ? /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zmeta-item" }, modelName(task.model)) : null), task.workspacePath ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zworkspace dshmc-code" }, task.workspacePath) : null) : null), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zscroll-wrap" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zscroll", ref: follow.scrollerRef, onScroll: follow.onScroll }, state.phase === "loading" ? /* @__PURE__ */ import_react5.default.createElement(StateBlock, { text: t("zcode.loadingDetail") }) : null, state.phase === "error" ? /* @__PURE__ */ import_react5.default.createElement(
    StateBlock,
    {
      text: t("zcode.detailFailed"),
      error: true,
      action: t("zcode.retry"),
      onAction: refresh
    }
  ) : null, state.phase === "ready" && state.error ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zbanner" }, t("zcode.refreshFailed")) : null, state.phase === "ready" && unavailable ? /* @__PURE__ */ import_react5.default.createElement(StateBlock, { text: t("zcode.unavailable") }) : null, state.phase === "ready" && task ? /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, task.truncated ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-ztruncated" }, t("zcode.truncated")) : null, messages.length === 0 ? /* @__PURE__ */ import_react5.default.createElement(StateBlock, { text: t("zcode.emptyDetail") }) : /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zmessages" }, messages.map((message) => /* @__PURE__ */ import_react5.default.createElement(Message, { key: message.id, message, t })))) : null), follow.showJump ? /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "dshmc-button dshmc-button-filled dshmc-zjump",
      onClick: follow.jumpToLatest
    },
    t("zcode.jumpLatest")
  ) : null));
}
function PhoneList({ active, t, onOpen, onNew }) {
  const fetcher = import_react5.default.useCallback((signal) => getZcodePhoneTasks(signal), []);
  const { state, refresh } = usePolling(active, fetcher);
  const data = state.data;
  const unavailable = data?.available === false;
  const tasks = Array.isArray(data?.tasks) ? data.tasks : [];
  return /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zscroll" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-ztoolbar" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zbadge" }, t("zcode.phoneBadge")), /* @__PURE__ */ import_react5.default.createElement("button", { className: "dshmc-button dshmc-button-ghost", type: "button", onClick: refresh }, t("zcode.refresh"))), /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zhint dshmc-zphone-notice" }, t("zcode.phoneNotice")), state.phase === "loading" ? /* @__PURE__ */ import_react5.default.createElement(StateBlock, { text: t("zcode.phone.loading") }) : null, state.phase === "error" ? /* @__PURE__ */ import_react5.default.createElement(
    StateBlock,
    {
      text: t("zcode.phone.loadFailed"),
      error: true,
      action: t("zcode.retry"),
      onAction: refresh
    }
  ) : null, state.phase === "ready" && state.error ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zbanner" }, t("zcode.refreshFailed")) : null, state.phase === "ready" && unavailable ? /* @__PURE__ */ import_react5.default.createElement(StateBlock, { text: data?.error || t("zcode.phoneUnavailable") }) : null, state.phase === "ready" && !unavailable && tasks.length === 0 ? /* @__PURE__ */ import_react5.default.createElement(
    StateBlock,
    {
      text: t("zcode.phoneEmpty"),
      action: t("zcode.newTask"),
      onAction: onNew
    }
  ) : null, state.phase === "ready" && !unavailable && tasks.length > 0 ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zlist" }, tasks.map((task) => /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      key: task.id,
      type: "button",
      className: "dshmc-zrow",
      onClick: () => onOpen(task.id)
    },
    /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zrow-top" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zrow-title" }, task.title || t("zcode.phoneUntitled")), /* @__PURE__ */ import_react5.default.createElement(StatusBadge, { status: task.status, t })),
    /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zrow-bottom" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zrow-workspace" }, workspaceName(task.workspacePath) || t("zcode.noWorkspace")), /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zrow-time" }, formatTime(task.updatedAt)))
  ))) : null);
}
function NewPhoneTask({ active, t, onBack, onCreated }) {
  const fetcher = import_react5.default.useCallback((signal) => getZcodePhoneWorkspaces(signal), []);
  const { state, refresh } = useResource(active, fetcher);
  const data = state.data;
  const workspaces = import_react5.default.useMemo(
    () => Array.isArray(data?.workspaces) ? data.workspaces : [],
    [data]
  );
  const unavailable = data?.available === false;
  const [workspacePath, setWorkspacePath] = import_react5.default.useState("");
  const [mode, setMode] = import_react5.default.useState("build");
  const [content, setContent] = import_react5.default.useState("");
  const [busy, setBusy] = import_react5.default.useState(false);
  const [error, setError] = import_react5.default.useState(null);
  import_react5.default.useEffect(() => {
    if (workspaces.length === 0) {
      if (workspacePath) setWorkspacePath("");
      return;
    }
    if (!workspaces.some((workspace) => workspace.path === workspacePath)) {
      setWorkspacePath(workspaces[0].path);
    }
  }, [workspaces, workspacePath]);
  const selectedWorkspace = workspacePath || workspaces[0]?.path || "";
  async function submit(event) {
    event?.preventDefault?.();
    if (busy) return;
    if (!selectedWorkspace) {
      setError(t("zcode.newTask.noWorkspaces"));
      return;
    }
    if (!content.trim()) {
      setError(t("zcode.newTask.contentRequired"));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const created = await createZcodePhoneTask({ workspacePath: selectedWorkspace, mode });
      const task = created?.task;
      if (!task?.id) throw new Error(t("zcode.phone.loadFailed"));
      let sendError = null;
      try {
        await sendZcodePhoneInput(task.id, content);
      } catch (sendFailure) {
        sendError = sendFailure?.message || t("zcode.phone.actionFailed");
      }
      onCreated(task.id, sendError, sendError ? content : "");
    } catch (failure) {
      setError(failure?.message || t("zcode.newTask.createFailed"));
      setBusy(false);
    }
  }
  function handleKeyDown(event) {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      void submit();
    }
  }
  return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("header", { className: "dshmc-zdetail-head" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zdetail-top" }, /* @__PURE__ */ import_react5.default.createElement("button", { className: "dshmc-zback", type: "button", onClick: onBack, "aria-label": t("zcode.back") }, /* @__PURE__ */ import_react5.default.createElement(
    "svg",
    {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true"
    },
    /* @__PURE__ */ import_react5.default.createElement("path", { d: "m15 18-6-6 6-6" })
  ), /* @__PURE__ */ import_react5.default.createElement("span", null, t("zcode.back"))), /* @__PURE__ */ import_react5.default.createElement("button", { className: "dshmc-button dshmc-button-ghost", type: "button", onClick: refresh }, t("zcode.refresh"))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zdetail-title-row" }, /* @__PURE__ */ import_react5.default.createElement("h1", { className: "dshmc-zdetail-title" }, t("zcode.newTask.title")), /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zbadge" }, t("zcode.phoneBadge")))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zscroll" }, state.phase === "loading" ? /* @__PURE__ */ import_react5.default.createElement(StateBlock, { text: t("zcode.newTask.loadingWorkspaces") }) : null, state.phase === "error" ? /* @__PURE__ */ import_react5.default.createElement(
    StateBlock,
    {
      text: t("zcode.newTask.workspacesFailed"),
      error: true,
      action: t("zcode.retry"),
      onAction: refresh
    }
  ) : null, state.phase === "ready" && state.error ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zbanner" }, t("zcode.refreshFailed")) : null, state.phase === "ready" && unavailable ? /* @__PURE__ */ import_react5.default.createElement(StateBlock, { text: data?.error || t("zcode.phoneUnavailable") }) : null, state.phase === "ready" && !unavailable && workspaces.length === 0 ? /* @__PURE__ */ import_react5.default.createElement(
    StateBlock,
    {
      text: t("zcode.newTask.noWorkspaces"),
      action: t("zcode.retry"),
      onAction: refresh
    }
  ) : null, state.phase === "ready" && !unavailable && workspaces.length > 0 ? /* @__PURE__ */ import_react5.default.createElement("form", { className: "dshmc-zform", onSubmit: submit }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zfield" }, /* @__PURE__ */ import_react5.default.createElement("label", { className: "dshmc-zlabel", htmlFor: "dshmc-new-workspace" }, t("zcode.newTask.workspace")), /* @__PURE__ */ import_react5.default.createElement(
    "select",
    {
      id: "dshmc-new-workspace",
      className: "dshmc-zselect",
      value: selectedWorkspace,
      disabled: busy,
      onChange: (event) => setWorkspacePath(event.target.value)
    },
    !selectedWorkspace ? /* @__PURE__ */ import_react5.default.createElement("option", { value: "", disabled: true }, t("zcode.newTask.workspacePlaceholder")) : null,
    workspaces.map((workspace) => /* @__PURE__ */ import_react5.default.createElement("option", { key: workspace.path, value: workspace.path }, workspace.label || workspaceName(workspace.path)))
  )), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zfield" }, /* @__PURE__ */ import_react5.default.createElement("label", { className: "dshmc-zlabel", htmlFor: "dshmc-new-mode" }, t("zcode.newTask.mode")), /* @__PURE__ */ import_react5.default.createElement(
    "select",
    {
      id: "dshmc-new-mode",
      className: "dshmc-zselect",
      value: mode,
      disabled: busy,
      onChange: (event) => setMode(event.target.value)
    },
    MODES.map((value) => /* @__PURE__ */ import_react5.default.createElement("option", { key: value, value }, modeLabel(value, t)))
  ), /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zhint" }, t("zcode.newTask.modeHint"))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zfield" }, /* @__PURE__ */ import_react5.default.createElement("label", { className: "dshmc-zlabel", htmlFor: "dshmc-new-content" }, t("zcode.newTask.content")), /* @__PURE__ */ import_react5.default.createElement(
    "textarea",
    {
      id: "dshmc-new-content",
      className: "dshmc-ztextarea",
      value: content,
      disabled: busy,
      onChange: (event) => {
        setContent(event.target.value);
        setError(null);
      },
      onKeyDown: handleKeyDown,
      placeholder: t("zcode.newTask.contentPlaceholder"),
      rows: 5
    }
  )), error ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zbanner", role: "alert" }, error) : null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zform-actions" }, /* @__PURE__ */ import_react5.default.createElement("button", { type: "submit", className: "dshmc-button dshmc-button-filled", disabled: busy }, busy ? t("zcode.newTask.creating") : t("zcode.newTask.create")))) : null));
}
function PhoneTaskDetail({ id, active, t, onBack, initialError, initialDraft }) {
  const fetcher = import_react5.default.useCallback((signal) => getZcodePhoneTask(id, signal), [id]);
  const { state, refresh } = usePolling(active, fetcher);
  const data = state.data;
  const task = data?.available ? data.task : null;
  const unavailable = data?.available === false;
  const [draft, setDraft] = import_react5.default.useState(initialDraft || "");
  const [firstDraftPending, setFirstDraftPending] = import_react5.default.useState(Boolean(initialDraft));
  const composerRef = import_react5.default.useRef(null);
  const [busy, setBusy] = import_react5.default.useState(null);
  const [sendError, setSendError] = import_react5.default.useState(initialError || null);
  const [actionError, setActionError] = import_react5.default.useState(null);
  async function stopTask() {
    if (busy) return;
    setBusy("stop");
    setActionError(null);
    try {
      await stopZcodePhoneTask(id);
      refresh();
    } catch (failure) {
      setActionError(failure?.message || t("zcode.phone.actionFailed"));
    } finally {
      setBusy(null);
    }
  }
  async function answerPermission(requestId, optionId) {
    if (busy) return;
    setBusy(`permission:${requestId}`);
    setActionError(null);
    try {
      await answerZcodePhonePermission(id, { requestId, optionId });
      refresh();
    } catch (failure) {
      setActionError(failure?.message || t("zcode.permission.failed"));
    } finally {
      setBusy(null);
    }
  }
  async function answerUserInput(pending, answer) {
    if (busy) return;
    setBusy(`input:${pending.requestId}`);
    setActionError(null);
    try {
      await answerZcodePhoneUserInput(id, { requestId: pending.requestId, ...answer });
      refresh();
    } catch (failure) {
      setActionError(failure?.message || t("zcode.input.failed"));
    } finally {
      setBusy(null);
    }
  }
  async function sendMessage(event) {
    event?.preventDefault?.();
    if (busy) return;
    if (!draft.trim()) {
      setSendError(t("zcode.phone.messageRequired"));
      return;
    }
    setBusy("send");
    setSendError(null);
    try {
      await sendZcodePhoneInput(id, draft);
      setDraft("");
      setFirstDraftPending(false);
      refresh();
    } catch (failure) {
      setSendError(failure?.message || t("zcode.phone.actionFailed"));
    } finally {
      setBusy(null);
    }
  }
  function handleDraftKeyDown(event) {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      void sendMessage();
    }
  }
  const title = task?.title || t("zcode.phone.detailFallback");
  const messages = Array.isArray(task?.messages) ? task.messages : [];
  const pendingPermissions = Array.isArray(task?.pendingPermissions) ? task.pendingPermissions : [];
  const pendingUserInputs = Array.isArray(task?.pendingUserInputs) ? task.pendingUserInputs : [];
  const pendingKey = [
    ...pendingPermissions.map((item) => item.requestId),
    ...pendingUserInputs.map((item) => item.requestId)
  ].join("|");
  const follow = useFollowLatest(active, messagesSignature(messages), pendingKey);
  import_react5.default.useEffect(() => {
    const element = composerRef.current;
    if (!element) return;
    element.style.height = "auto";
    element.style.height = `${Math.min(element.scrollHeight, 140)}px`;
  }, [draft]);
  return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("header", { className: "dshmc-zdetail-head" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zdetail-top" }, /* @__PURE__ */ import_react5.default.createElement("button", { className: "dshmc-zback", type: "button", onClick: onBack, "aria-label": t("zcode.back") }, /* @__PURE__ */ import_react5.default.createElement(
    "svg",
    {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true"
    },
    /* @__PURE__ */ import_react5.default.createElement("path", { d: "m15 18-6-6 6-6" })
  ), /* @__PURE__ */ import_react5.default.createElement("span", null, t("zcode.back"))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zdetail-actions" }, task?.canStop ? /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "dshmc-button dshmc-button-outline dshmc-button-danger",
      disabled: busy !== null,
      onClick: stopTask
    },
    busy === "stop" ? t("zcode.phone.stopping") : t("zcode.phone.stop")
  ) : null, /* @__PURE__ */ import_react5.default.createElement("button", { className: "dshmc-button dshmc-button-ghost", type: "button", onClick: refresh }, t("zcode.refresh")))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zdetail-title-row" }, /* @__PURE__ */ import_react5.default.createElement("h1", { className: "dshmc-zdetail-title" }, title), /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zbadge" }, t("zcode.phoneBadge"))), task ? /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zmeta" }, /* @__PURE__ */ import_react5.default.createElement(StatusBadge, { status: task.status, t }), Number.isFinite(task.updatedAt) ? /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zmeta-item" }, formatTime(task.updatedAt)) : null, task.mode ? /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zmeta-item" }, modeLabel(task.mode, t)) : null, task.model ? /* @__PURE__ */ import_react5.default.createElement("span", { className: "dshmc-zmeta-item" }, modelName(task.model)) : null), task.workspacePath ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zworkspace dshmc-code" }, task.workspacePath) : null) : null), task && (task.error || task.syncError || actionError || state.phase === "ready" && state.error) ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zdetail-errors" }, task.error ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zbanner", role: "alert" }, task.error) : null, task.syncError ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zbanner", role: "alert" }, task.syncError) : null, actionError ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zbanner", role: "alert" }, actionError) : null, state.phase === "ready" && state.error ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zbanner" }, t("zcode.refreshFailed")) : null) : null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zscroll-wrap" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zscroll", ref: follow.scrollerRef, onScroll: follow.onScroll }, state.phase === "loading" ? /* @__PURE__ */ import_react5.default.createElement(StateBlock, { text: t("zcode.phone.loadingDetail") }) : null, state.phase === "error" ? /* @__PURE__ */ import_react5.default.createElement(
    StateBlock,
    {
      text: t("zcode.phone.detailFailed"),
      error: true,
      action: t("zcode.retry"),
      onAction: refresh
    }
  ) : null, state.phase === "ready" && unavailable ? /* @__PURE__ */ import_react5.default.createElement(StateBlock, { text: data?.error || t("zcode.phoneUnavailable") }) : null, state.phase === "ready" && task ? /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, pendingPermissions.map((permission) => /* @__PURE__ */ import_react5.default.createElement(
    PermissionCard,
    {
      key: permission.requestId,
      permission,
      t,
      busy: busy !== null,
      submitting: busy === `permission:${permission.requestId}`,
      onAnswer: (optionId) => answerPermission(permission.requestId, optionId)
    }
  )), pendingUserInputs.map((pending) => /* @__PURE__ */ import_react5.default.createElement(
    UserInputCard,
    {
      key: pending.requestId,
      pending,
      t,
      busy: busy !== null,
      submitting: busy === `input:${pending.requestId}`,
      onAnswer: (answer) => answerUserInput(pending, answer)
    }
  )), messages.length === 0 && pendingPermissions.length === 0 && pendingUserInputs.length === 0 ? /* @__PURE__ */ import_react5.default.createElement(StateBlock, { text: t("zcode.phone.emptyDetail") }) : null, messages.length > 0 ? /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zmessages" }, messages.map((message) => /* @__PURE__ */ import_react5.default.createElement(Message, { key: message.id, message, t }))) : null) : null), follow.showJump ? /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "dshmc-button dshmc-button-filled dshmc-zjump",
      onClick: follow.jumpToLatest
    },
    t("zcode.jumpLatest")
  ) : null), task ? /* @__PURE__ */ import_react5.default.createElement("form", { className: "dshmc-zcomposer", onSubmit: sendMessage }, firstDraftPending ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-note dshmc-warn" }, t("zcode.phone.firstMessageNotSent")) : null, sendError ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-zbanner", role: "alert" }, sendError) : null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zcomposer-row" }, /* @__PURE__ */ import_react5.default.createElement(
    "textarea",
    {
      ref: composerRef,
      className: "dshmc-ztextarea",
      value: draft,
      disabled: !task.canSend || busy !== null,
      onChange: (event) => {
        setDraft(event.target.value);
        setSendError(null);
      },
      onKeyDown: handleDraftKeyDown,
      placeholder: t("zcode.phone.composerPlaceholder"),
      "aria-label": t("zcode.phone.composerPlaceholder"),
      rows: 1
    }
  ), /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "submit",
      className: "dshmc-button dshmc-button-filled",
      disabled: !task.canSend || busy !== null
    },
    busy === "send" ? t("zcode.phone.sending") : t("zcode.phone.send")
  ))) : null);
}
function OfficialRemoteCard({ t, value }) {
  return /* @__PURE__ */ import_react5.default.createElement("section", { className: "dshmc-card" }, /* @__PURE__ */ import_react5.default.createElement("h3", { className: "dshmc-card-title" }, t("zcode.official.title")), /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-note" }, t("zcode.official.note")), value ? /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-row" }, /* @__PURE__ */ import_react5.default.createElement(
    "a",
    {
      className: "dshmc-button dshmc-button-outline",
      href: value,
      target: "_blank",
      rel: "noopener noreferrer",
      style: { textDecoration: "none" }
    },
    t("zcode.official.open")
  )), /* @__PURE__ */ import_react5.default.createElement(QrCode, { value, label: t("zcode.official.qrLabel") }), /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-note" }, t("zcode.official.desktopRunning"))) : /* @__PURE__ */ import_react5.default.createElement("p", { className: "dshmc-note dshmc-warn" }, t("zcode.official.notConfigured")));
}
function ZCodePage({ locale, panelInfo }) {
  const t = useTranslator(locale);
  const active = usePageActive(panelInfo);
  const [tab, setTab] = import_react5.default.useState("desktop");
  const [selectedId, setSelectedId] = import_react5.default.useState(null);
  const [phoneId, setPhoneId] = import_react5.default.useState(null);
  const [creating, setCreating] = import_react5.default.useState(false);
  const [phoneFlash, setPhoneFlash] = import_react5.default.useState(null);
  const [phoneDraft, setPhoneDraft] = import_react5.default.useState("");
  const settingsResource = useResource(active, getSettings);
  const officialRemote = normalizeZcodeOfficialRemoteUrl(
    settingsResource.state.data?.settings?.zcodeOfficialRemoteUrl
  );
  function openNewTask() {
    setSelectedId(null);
    setPhoneId(null);
    setPhoneFlash(null);
    setPhoneDraft("");
    setTab("phone");
    setCreating(true);
  }
  function openPhoneTask(id) {
    setSelectedId(null);
    setCreating(false);
    setPhoneFlash(null);
    setPhoneDraft("");
    setPhoneId(id);
    setTab("phone");
  }
  function handleCreated(id, sendError, draft) {
    setCreating(false);
    setPhoneFlash(typeof sendError === "string" && sendError ? sendError : null);
    setPhoneDraft(typeof draft === "string" ? draft : "");
    setPhoneId(id);
    setTab("phone");
  }
  function closePhoneTask() {
    setPhoneId(null);
    setPhoneFlash(null);
    setPhoneDraft("");
    setTab("phone");
  }
  return /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zpage" }, /* @__PURE__ */ import_react5.default.createElement("style", null, styles), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-zstack" }, selectedId !== null ? /* @__PURE__ */ import_react5.default.createElement(
    DesktopDetail,
    {
      id: selectedId,
      active,
      t,
      onBack: () => setSelectedId(null)
    }
  ) : phoneId !== null ? /* @__PURE__ */ import_react5.default.createElement(
    PhoneTaskDetail,
    {
      key: phoneId,
      id: phoneId,
      active,
      t,
      onBack: closePhoneTask,
      initialError: phoneFlash,
      initialDraft: phoneDraft
    }
  ) : creating ? /* @__PURE__ */ import_react5.default.createElement(
    NewPhoneTask,
    {
      active,
      t,
      onBack: () => {
        setCreating(false);
        setTab("phone");
      },
      onCreated: handleCreated
    }
  ) : /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("header", { className: "dshmc-zhead" }, /* @__PURE__ */ import_react5.default.createElement("h1", { className: "dshmc-ztitle" }, t("zcode.title")), /* @__PURE__ */ import_react5.default.createElement("button", { className: "dshmc-button dshmc-button-outline", type: "button", onClick: openNewTask }, t("zcode.newTask"))), /* @__PURE__ */ import_react5.default.createElement(OfficialRemoteCard, { t, value: officialRemote }), /* @__PURE__ */ import_react5.default.createElement("div", { className: "dshmc-ztabs", role: "group", "aria-label": t("zcode.title") }, /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "dshmc-ztab",
      "aria-pressed": tab === "desktop",
      onClick: () => setTab("desktop")
    },
    t("zcode.segment.desktop")
  ), /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "dshmc-ztab",
      "aria-pressed": tab === "phone",
      onClick: () => setTab("phone")
    },
    t("zcode.segment.phone")
  )), tab === "desktop" ? /* @__PURE__ */ import_react5.default.createElement(DesktopList, { active, t, onOpen: setSelectedId }) : /* @__PURE__ */ import_react5.default.createElement(PhoneList, { active, t, onOpen: openPhoneTask, onNew: openNewTask }))));
}
function ZCodePanelIcon({ size = 16, active = false }) {
  return /* @__PURE__ */ import_react5.default.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: active ? 1.9 : 1.6,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true"
    },
    /* @__PURE__ */ import_react5.default.createElement("path", { d: "M8.5 7.5 4 12l4.5 4.5" }),
    /* @__PURE__ */ import_react5.default.createElement("path", { d: "M15.5 7.5 20 12l-4.5 4.5" }),
    /* @__PURE__ */ import_react5.default.createElement("path", { d: "M13.6 5.5 10.4 18.5" })
  );
}

// src/client/index.jsx
var inject = ["slots", "locale", "remote", "layout"];
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, dictionaries()), "mobile-companion: dictionaries");
  if (shouldRegisterServiceWorker()) {
    void registerServiceWorker().catch(() => {
    });
  }
  const t = ctx.locale.bind(NS);
  const localeFace = {
    subscribe: (listener) => ctx.locale.subscribe(listener),
    snapshot: () => ctx.locale.getSnapshot(),
    bind: (namespace) => ctx.locale.bind(namespace)
  };
  const panelInfo = ctx.layout.panelInfo;
  ctx.slots.inject("main", () => ctx.slots.register({
    name: "main",
    key: ZCODE_PANEL_ID,
    locale: NS,
    inject: () => ({ locale: localeFace, panelInfo })
  }, ZCodePage));
  ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
    name: "sidebar.panellist",
    id: ZCODE_PANEL_ID,
    order: 1,
    label: () => t("zcode.nav"),
    locale: NS
  }, ZCodePanelIcon));
  ctx.inject(["remote.remoteConnection"], (scope) => {
    scope.slots.inject("settings.section", () => scope.slots.register({
      name: "settings.section",
      id: "mobile-companion",
      order: 30,
      label: () => t("settings.nav"),
      inject: () => ({ remote: scope.remote.remoteConnection, locale: localeFace })
    }, MobileCompanionSettings));
  });
}

    return module.exports;
  },
});
