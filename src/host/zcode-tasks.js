import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { createProtocolClient } from './zcode-protocol.js'

const ALLOWED_MODES = new Set(['build', 'edit', 'plan', 'guarded', 'yolo'])
const DEFAULT_MODE = 'build'
const TEXT_LIMIT = 20_000
const TOOL_LIMIT = 4_000
const ERROR_LIMIT = 4_000
const MESSAGE_LIMIT = 200
const MAX_CONTENT_LENGTH = 100_000
const READ_TIMEOUT_MS = 10_000
const REQUEST_TIMEOUT_MS = 60_000
const RUNTIME_PREFERENCES = Object.freeze({
  nativeSearchEnhancementsEnabled: true,
  memoryEnabled: false,
  askUserQuestionAutoResolutionEnabled: false,
  modelContextBudgetStrategy: 'preflight-v1',
})

function taskError(code, message, cause) {
  const error = new Error(message)
  error.code = code
  if (cause !== undefined) error.cause = cause
  return error
}

function rpcError(code, message) {
  const error = new Error(message)
  error.code = code
  return error
}

function messageText(value) {
  if (value === undefined || value === null) return ''
  if (typeof value === 'string') return value
  if (typeof value === 'object' && typeof value.message === 'string') return value.message
  try { return JSON.stringify(value) } catch { return String(value) }
}

function truncateMessage(value, limit = 600) {
  const text = messageText(value).trim()
  if (!text) return ''
  return text.length > limit ? `${text.slice(0, limit)}…` : text
}

function friendlyZcodeMessage(error, stage = 'task') {
  const text = truncateMessage(error)
  if (/Select a model/i.test(text)) {
    return 'ZCode 未选定模型。请先在 ZCode Desktop 打开一个任务以继承模型，或在 ZCode 中完成登录后重试。'
  }
  if (/Provider Registry 中不存在 Model/i.test(text)) {
    return 'ZCode app-server 无法使用当前账号模型。即使已完成 `zcode login`，它仍需要 ZCode Desktop Host 提供账号/运行时会话授权；当前手机任务协议无法提供该 Host 授权，手机新建任务暂不可用。ZCode 桌面会话仍可在本页只读查看。'
  }
  if (/Provider runtime headers|requestProviderRuntimeHeaders|ZCode 账号授权/i.test(text)) {
    return 'ZCode app-server 需要 ZCode Desktop Host 的账号运行时授权；当前插件无法提供，手机新建任务暂不可用。'
  }
  if (/not logged in|login required|请先登录|未登录/i.test(text)) {
    return 'ZCode 账号未登录。请先在 Mac 上运行 `zcode login` 完成 ZCode CLI 登录。'
  }
  if (/A prompt is already running/i.test(text)) {
    return '该 ZCode 任务仍在运行，请等待完成或先停止。'
  }
  if (stage === 'create') {
    return `无法创建 ZCode 任务：${text || 'ZCode App Server 不可用'}`
  }
  if (stage === 'read') {
    return `刷新会话失败：${text || '未知错误'}`
  }
  if (stage === 'send') {
    return text ? `无法发送消息：${text}` : '无法发送消息：ZCode 没有响应'
  }
  if (stage === 'turn') {
    return text || 'ZCode 回合失败'
  }
  return text || 'ZCode 错误'
}

function safeNotifyLogger(logger, error) {
  try {
    const message = error instanceof Error ? error.message : String(error)
    logger?.warn?.('ZCode phone notification failed', { error: message })
  } catch {
    // A logger failure must not break task state.
  }
}

function clampLimit(value, fallback, maximum) {
  const number = Number(value)
  if (!Number.isInteger(number) || number <= 0) return fallback
  return Math.min(number, maximum)
}

function toDisplayText(value, limit) {
  if (value === undefined || value === null) return { text: null, truncated: false }
  let text
  if (typeof value === 'string') {
    text = value
  } else {
    try {
      text = JSON.stringify(value, null, 2)
    } catch {
      text = String(value)
    }
  }
  if (typeof text !== 'string') text = String(value)
  if (text.length > limit) {
    return { text: `${text.slice(0, limit)}\n…`, truncated: true }
  }
  return { text, truncated: false }
}

function errorMessage(value) {
  if (typeof value === 'string') return value
  if (!value || typeof value !== 'object') return ''
  if (typeof value.message === 'string') return value.message
  if (typeof value.data === 'string') return value.data
  if (value.data && typeof value.data === 'object') {
    if (typeof value.data.message === 'string') return value.data.message
    if (typeof value.data.error?.message === 'string') return value.data.error.message
    try { return JSON.stringify(value.data, null, 2) } catch { return '' }
  }
  try { return JSON.stringify(value, null, 2) } catch { return '' }
}

function errorBlock(error) {
  if (!error) return null
  const type = error && typeof error === 'object' && typeof error.type === 'string' && error.type
    ? error.type
    : (error && typeof error === 'object' && typeof error.name === 'string' && error.name ? error.name : 'Error')
  const clipped = toDisplayText(errorMessage(error), ERROR_LIMIT)
  const block = { type: 'error', name: type, message: clipped.text ?? '' }
  if (clipped.truncated) block.truncated = true
  return block
}

function toolBlock(part) {
  const state = part.state && typeof part.state === 'object' ? part.state : {}
  const name = typeof part.tool === 'string' && part.tool
    ? part.tool
    : (typeof part.name === 'string' && part.name ? part.name : 'tool')
  const callId = typeof part.callID === 'string'
    ? part.callID
    : (typeof part.callId === 'string' ? part.callId : null)
  const status = typeof state.status === 'string' ? state.status : 'unknown'
  const title = typeof state.title === 'string' && state.title ? state.title : null
  const input = toDisplayText(state.input, TOOL_LIMIT)
  const outputSource = state.output !== undefined
    ? state.output
    : (state.status === 'error' ? state.error : undefined)
  const output = toDisplayText(outputSource, TOOL_LIMIT)
  const block = { type: 'tool', name, callId, status, title, input: input.text, output: output.text }
  if (input.truncated || output.truncated) block.truncated = true
  return block
}

/**
 * Translate the app-server's message snapshot into the same small block shape
 * used by the desktop ZCode reader. Rendering limits are shared with mobile.
 */
export function normalizeSessionMessages(messages) {
  const list = Array.isArray(messages) ? messages : []
  const normalized = []
  for (const message of list) {
    if (!message || typeof message !== 'object') continue
    const info = message.info && typeof message.info === 'object' ? message.info : null
    if (!info) continue
    const id = typeof info.messageId === 'string' && info.messageId
      ? info.messageId
      : (typeof message.id === 'string' && message.id ? message.id : null)
    if (!id) continue
    const blocks = []
    const parts = Array.isArray(message.parts) ? message.parts : []
    for (const part of parts) {
      if (!part || typeof part !== 'object') continue
      if (part.type === 'text') {
        if (typeof part.text !== 'string' || part.text.length === 0) continue
        const clipped = toDisplayText(part.text, TEXT_LIMIT)
        const block = { type: 'text', text: clipped.text }
        if (clipped.truncated) block.truncated = true
        blocks.push(block)
      } else if (part.type === 'reasoning') {
        if (typeof part.text !== 'string' || part.text.length === 0) continue
        const clipped = toDisplayText(part.text, TEXT_LIMIT)
        const block = { type: 'reasoning', text: clipped.text }
        if (clipped.truncated) block.truncated = true
        blocks.push(block)
      } else if (part.type === 'tool') {
        blocks.push(toolBlock(part))
      }
    }
    const error = errorBlock(info.error)
    if (error) blocks.push(error)
    if (blocks.length === 0) continue
    const time = info.time && typeof info.time === 'object' ? info.time : {}
    const ts = Number.isFinite(time.created) ? time.created : (Number.isFinite(time.start) ? time.start : null)
    normalized.push({
      id,
      role: typeof info.role === 'string' && info.role ? info.role : 'unknown',
      ts,
      blocks,
    })
  }
  return normalized
}

function parseModelSelection(value) {
  if (typeof value === 'string') {
    const trimmed = value.trim()
    const slash = trimmed.lastIndexOf('/')
    if (slash <= 0 || slash === trimmed.length - 1) return null
    return { providerId: trimmed.slice(0, slash), modelId: trimmed.slice(slash + 1) }
  }
  if (!value || typeof value !== 'object') return null
  if (typeof value.providerId !== 'string' || !value.providerId) return null
  if (typeof value.modelId !== 'string' || !value.modelId) return null
  const selection = { providerId: value.providerId, modelId: value.modelId }
  if (value.options && typeof value.options === 'object' && !Array.isArray(value.options)) {
    selection.options = value.options
  }
  return selection
}

function modelName(selection) {
  return selection ? `${selection.providerId}/${selection.modelId}` : null
}

function normalizeWorkspaces(value) {
  const list = Array.isArray(value) ? value : []
  const workspaces = []
  const seen = new Set()
  for (const entry of list) {
    if (!entry || typeof entry !== 'object') continue
    const workspacePath = typeof entry.path === 'string'
      ? entry.path
      : (typeof entry.workspacePath === 'string' ? entry.workspacePath : '')
    if (!workspacePath || seen.has(workspacePath)) continue
    seen.add(workspacePath)
    const label = (typeof entry.label === 'string' && entry.label)
      || (typeof entry.title === 'string' && entry.title)
      || (typeof entry.name === 'string' && entry.name)
      || path.basename(workspacePath)
      || workspacePath
    const source = typeof entry.source === 'string' && entry.source ? entry.source : 'dsh'
    workspaces.push({ label, path: workspacePath, source })
  }
  return workspaces
}

function provisionalTitle(content) {
  const line = content.trim().split(/\r?\n/, 1)[0].trim()
  return (line || 'ZCode 任务').slice(0, 80)
}

function isFile(file) {
  try {
    return fs.statSync(file).isFile()
  } catch {
    return false
  }
}

function expandPath(value, env) {
  if (value === '~') return env.HOME || os.homedir()
  if (value.startsWith('~/')) return path.join(env.HOME || os.homedir(), value.slice(2))
  return path.resolve(value)
}

function findActiveProviderConfig(zcodeRoot) {
  const root = path.join(zcodeRoot, 'v2', 'runtime', 'provider')
  const stack = [{ dir: root, depth: 0 }]
  let newest = null
  while (stack.length > 0) {
    const { dir, depth } = stack.pop()
    let entries
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true })
    } catch {
      continue
    }
    for (const entry of entries) {
      const file = path.join(dir, entry.name)
      if (entry.isFile() && entry.name === 'zcode-builtin.json') {
        try {
          const mtime = fs.statSync(file).mtimeMs
          if (!newest || mtime > newest.mtime) newest = { file, mtime }
        } catch {
          // An unreadable candidate can be skipped; the CLI will report a clear error.
        }
      } else if (entry.isDirectory() && depth < 5) {
        stack.push({ dir: file, depth: depth + 1 })
      }
    }
  }
  return newest ? newest.file : null
}

/**
 * Resolve the ZCode app's Node runtime, CLI bundle, and provider-config
 * environment without copying or reading any account credentials.
 */
export function resolveZcodeRuntime({ config = {}, zcodeRoot, env = process.env } = {}) {
  const baseEnv = env && typeof env === 'object' ? env : process.env
  const home = baseEnv.HOME || os.homedir()
  const rootSetting = typeof zcodeRoot === 'string' && zcodeRoot
    ? zcodeRoot
    : (typeof config.zcodeRoot === 'string' && config.zcodeRoot ? config.zcodeRoot : path.join(home, '.zcode'))
  const zcodeRootPath = expandPath(rootSetting, baseEnv)
  const appPath = expandPath(
    typeof config.zcodeApp === 'string' && config.zcodeApp ? config.zcodeApp : '/Applications/ZCode.app',
    baseEnv,
  )
  const cliPath = expandPath(
    typeof config.zcodeCli === 'string' && config.zcodeCli
      ? config.zcodeCli
      : path.join(appPath, 'Contents', 'Resources', 'glm', 'zcode.cjs'),
    baseEnv,
  )
  const runtimePath = expandPath(
    typeof config.zcodeRuntime === 'string' && config.zcodeRuntime
      ? config.zcodeRuntime
      : path.join(appPath, 'Contents', 'Frameworks', 'ZCode Helper.app', 'Contents', 'MacOS', 'ZCode Helper'),
    baseEnv,
  )
  const base = {
    appPath,
    cliPath,
    runtimePath,
    zcodeRoot: zcodeRootPath,
    activeProviderConfigPath: null,
    bundledProviderConfigPath: null,
    appVersion: null,
    env: {},
  }
  if (!isFile(cliPath)) {
    return {
      ...base,
      available: false,
      unavailableReason: '未找到 ZCode CLI。请确认已安装 ZCode，或在手机访问插件配置中设置 zcodeApp/zcodeCli。',
    }
  }
  if (!isFile(runtimePath)) {
    return {
      ...base,
      available: false,
      unavailableReason: '未找到 ZCode 的 Node 运行时。请确认已安装 ZCode，或在手机访问插件配置中设置 zcodeRuntime。',
    }
  }

  const activeProviderConfigPath = typeof config.zcodeActiveProviderConfig === 'string' && config.zcodeActiveProviderConfig
    ? expandPath(config.zcodeActiveProviderConfig, baseEnv)
    : findActiveProviderConfig(zcodeRootPath)
  const bundledCandidates = [
    typeof config.zcodeProviderConfig === 'string' && config.zcodeProviderConfig
      ? expandPath(config.zcodeProviderConfig, baseEnv)
      : null,
    path.join(appPath, 'Contents', 'Resources', 'config', 'provider', 'zcode-builtin.json'),
    path.join(appPath, 'Contents', 'Resources', 'glm', 'provider', 'zcode-builtin.json'),
  ].filter(Boolean)
  const bundledProviderConfigPath = bundledCandidates.find(isFile) || null
  const appVersion = typeof config.zcodeVersion === 'string' && config.zcodeVersion
    ? config.zcodeVersion
    : (activeProviderConfigPath
      ? path.basename(path.dirname(path.dirname(activeProviderConfigPath)))
      : (typeof baseEnv.ZCODE_APP_VERSION === 'string' && baseEnv.ZCODE_APP_VERSION
        ? baseEnv.ZCODE_APP_VERSION
        : null))
  const baseUrl = typeof config.zcodeBaseUrl === 'string' && config.zcodeBaseUrl
    ? config.zcodeBaseUrl
    : (typeof baseEnv.ZCODE_BASE_URL === 'string' && baseEnv.ZCODE_BASE_URL
      ? baseEnv.ZCODE_BASE_URL
      : 'https://zcode.z.ai')
  const personalProviderConfigPath = path.join(zcodeRootPath, 'v2', 'provider_config.json')
  const providerEnv = {
    ZCODE_BASE_URL: baseUrl,
    ZCODE_ENV: typeof config.zcodeEnv === 'string' && config.zcodeEnv
      ? config.zcodeEnv
      : (baseEnv.ZCODE_ENV || 'production'),
    ZCODE_RUNTIME_ENV: typeof config.zcodeRuntimeEnv === 'string' && config.zcodeRuntimeEnv
      ? config.zcodeRuntimeEnv
      : (baseEnv.ZCODE_RUNTIME_ENV || 'production'),
    ZCODE_PERSONAL_PROVIDER_CONFIG_FILE: personalProviderConfigPath,
    ...(appVersion ? { ZCODE_APP_VERSION: appVersion } : {}),
    ...(activeProviderConfigPath ? { ZCODE_BUILTIN_PROVIDER_CONFIG_FILE: activeProviderConfigPath } : {}),
    ...(bundledProviderConfigPath ? { ZCODE_BUILTIN_PROVIDER_BUNDLED_CONFIG_FILE: bundledProviderConfigPath } : {}),
  }
  return {
    ...base,
    available: true,
    unavailableReason: null,
    activeProviderConfigPath,
    bundledProviderConfigPath,
    appVersion,
    env: providerEnv,
  }
}

/**
 * Build the app-server protocol factory for one phone task.
 */
export function createZcodeProtocolFactory({ runtime, env = process.env, logger = console } = {}) {
  if (!runtime || runtime.available !== true) {
    throw new Error(runtime?.unavailableReason || 'ZCode runtime is unavailable')
  }
  return function protocolFactory(context) {
    const workspacePath = context && context.workspace && typeof context.workspace.path === 'string'
      ? context.workspace.path
      : ''
    if (!workspacePath) throw new Error('ZCode task requires a workspace directory')
    return createProtocolClient({
      spawnChild: () => spawn(
        runtime.runtimePath,
        [runtime.cliPath, 'app-server', '--stdio', '--surface', 'terminal', '--cwd', workspacePath],
        {
          cwd: workspacePath,
          env: {
            ...env,
            ...runtime.env,
            ELECTRON_RUN_AS_NODE: '1',
          },
          stdio: ['pipe', 'pipe', 'pipe'],
        },
      ),
      logger,
    })
  }
}

function sessionOf(snapshot) {
  const session = snapshot && typeof snapshot === 'object' && snapshot.session
  return session && typeof session === 'object' ? session : null
}

function publicPermission(pending) {
  return {
    requestId: pending.requestId,
    toolCallId: pending.toolCallId,
    toolName: pending.toolName,
    reason: pending.reason,
    riskLevel: pending.riskLevel,
    input: pending.input,
    options: pending.options,
  }
}

function publicUserInput(pending) {
  return {
    requestId: pending.requestId,
    prompt: pending.prompt,
    questions: pending.questions,
    input: pending.input,
    schema: pending.schema,
  }
}

export function createTaskManager(options = {}) {
  const {
    protocolFactory,
    workspaces = async () => [],
    logger = console,
    notify = async () => ({ sent: 0 }),
    available = true,
    unavailableReason = null,
    resolveModel = null,
    messageLimit = MESSAGE_LIMIT,
    maxContentLength = MAX_CONTENT_LENGTH,
    readTimeoutMs = READ_TIMEOUT_MS,
  } = options
  const tasks = new Map()
  let disposed = false
  const activeMessageLimit = clampLimit(messageLimit, MESSAGE_LIMIT, 500)

  function isAvailable() {
    return available !== false && !disposed
  }

  async function loadWorkspaces() {
    const value = typeof workspaces === 'function' ? await workspaces() : workspaces
    return normalizeWorkspaces(value)
  }

  function deliverNotify(payload) {
    if (typeof notify !== 'function') return
    try {
      const result = notify(payload)
      if (result && typeof result.catch === 'function') {
        result.catch(error => safeNotifyLogger(logger, error))
      }
    } catch (error) {
      safeNotifyLogger(logger, error)
    }
  }

  function fireNotify(task, status) {
    deliverNotify({
      title: task.title && task.title.trim() ? task.title.trim() : 'ZCode',
      body: status === 'completed' ? 'ZCode 手机任务已完成' : 'ZCode 手机任务出错',
      tag: `zcode-phone-${task.id}`,
      data: {
        kind: 'zcode-phone',
        taskId: task.id,
        status,
        at: Date.now(),
      },
    })
  }

  function fireAttention(task, kind) {
    deliverNotify({
      title: task.title && task.title.trim() ? task.title.trim() : 'ZCode',
      body: kind === 'permission' ? 'ZCode 手机任务需要审批' : 'ZCode 手机任务需要你回答',
      tag: `zcode-phone-${task.id}`,
      data: {
        kind: 'zcode-phone',
        taskId: task.id,
        status: 'waiting',
        attention: kind,
        at: Date.now(),
      },
    })
  }

  function clearPending(task) {
    // Deliberately drop the deferred references without resolving them.
    // A permission/user-input request must only be answered by a user action.
    task.pendingPermissions = []
    task.pendingUserInputs = []
  }

  function canSendTask(task) {
    return isAvailable()
      && task.ready
      && !task.protocolClosed
      && !task.turnActive
      && task.pendingPermissions.length === 0
      && task.pendingUserInputs.length === 0
  }

  function canStopTask(task) {
    return isAvailable()
      && task.ready
      && !task.protocolClosed
      && (task.turnActive
        || task.pendingPermissions.length > 0
        || task.pendingUserInputs.length > 0
        || task.status === 'running'
        || task.status === 'waiting')
  }

  function detailFor(task) {
    return {
      id: task.id,
      status: task.status,
      title: task.title,
      workspacePath: task.workspacePath,
      workspaceLabel: task.workspaceLabel,
      mode: task.mode,
      model: task.model,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
      error: task.error,
      syncError: task.syncError,
      messages: task.messages,
      pendingPermissions: task.pendingPermissions.map(publicPermission),
      pendingUserInputs: task.pendingUserInputs.map(publicUserInput),
      canSend: canSendTask(task),
      canStop: canStopTask(task),
      protocolClosed: task.protocolClosed,
    }
  }

  function summaryFor(task) {
    return {
      id: task.id,
      status: task.status,
      title: task.title,
      workspacePath: task.workspacePath,
      workspaceLabel: task.workspaceLabel,
      mode: task.mode,
      model: task.model,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
      pendingPermissionCount: task.pendingPermissions.length,
      pendingUserInputCount: task.pendingUserInputs.length,
    }
  }

  function applySnapshot(task, snapshot) {
    if (!snapshot || typeof snapshot !== 'object') return
    const session = sessionOf(snapshot)
    if (session) {
      if (typeof session.title === 'string' && session.title) {
        task.title = session.title
      }
      if (typeof session.mode === 'string' && session.mode) task.mode = session.mode
      if (session.workspace && typeof session.workspace.workspacePath === 'string' && session.workspace.workspacePath) {
        task.workspacePath = session.workspace.workspacePath
      }
      const selection = parseModelSelection(session.model)
      if (selection) {
        task.modelSelection = selection
        task.model = modelName(selection)
      }
      if (Number.isFinite(session.createdAt)) task.createdAt = session.createdAt
      if (Number.isFinite(session.updatedAt) && session.updatedAt > task.updatedAt) {
        task.updatedAt = session.updatedAt
      }
    }
    if (Array.isArray(snapshot.messages)) {
      task.messages = normalizeSessionMessages(snapshot.messages)
    }
  }

  function updateWaitingStatus(task) {
    if (task.pendingPermissions.length > 0 || task.pendingUserInputs.length > 0) {
      task.status = 'waiting'
    } else if (task.turnActive) {
      task.status = 'running'
    } else if (task.status === 'waiting') {
      task.status = 'idle'
    }
  }

  async function handleServerRequest(context, message) {
    const method = message && typeof message.method === 'string' ? message.method : ''
    const params = message && message.params && typeof message.params === 'object' ? message.params : {}
    if (method === 'session/requestRuntimePreferences') {
      return { ...RUNTIME_PREFERENCES }
    }
    if (method === 'interaction/requestProviderRuntimeHeaders') {
      return {
        headersApplied: false,
        errorMessage: 'ZCode app-server 需要 ZCode Desktop Host 的账号运行时授权；当前插件无法提供，手机新建任务暂不可用。',
      }
    }
    if (method === 'interaction/requestOfficialMcpAuthHeaders') {
      return { ok: false, reason: 'official_auth_unavailable' }
    }
    if (method !== 'interaction/requestPermission' && method !== 'interaction/requestUserInput') {
      throw rpcError(-32601, `Unsupported ZCode server request: ${method || 'unknown'}`)
    }
    const task = context.task
    if (!task) throw rpcError(-32000, 'ZCode task is not ready for an interaction')
    const requestId = String(params.requestId ?? message.id ?? '')
    if (!requestId) throw rpcError(-32602, 'ZCode interaction is missing a request id')
    if (task.pendingPermissions.some(item => item.requestId === requestId)
      || task.pendingUserInputs.some(item => item.requestId === requestId)) {
      throw rpcError(-32602, 'ZCode interaction request id is already pending')
    }

    if (method === 'interaction/requestPermission') {
      if (!Array.isArray(params.options) || params.options.length === 0) {
        throw rpcError(-32602, 'ZCode permission request has no options')
      }
      const rawOptions = []
      const optionsView = []
      for (const option of params.options) {
        if (!option || typeof option !== 'object' || typeof option.optionId !== 'string' || !option.optionId) {
          throw rpcError(-32602, 'ZCode permission option is invalid')
        }
        if (!option.response || typeof option.response !== 'object') {
          throw rpcError(-32602, 'ZCode permission option has no response')
        }
        rawOptions.push(option)
        optionsView.push({
          optionId: option.optionId,
          kind: typeof option.kind === 'string' ? option.kind : '',
          name: typeof option.name === 'string' && option.name ? option.name : option.optionId,
          description: typeof option.description === 'string' ? option.description : '',
        })
      }
      const clipped = toDisplayText(params.input, TOOL_LIMIT)
      let resolve
      const promise = new Promise(done => { resolve = done })
      const pending = {
        requestId,
        envelopeId: message.id,
        toolCallId: typeof params.toolCallId === 'string' ? params.toolCallId : null,
        toolName: typeof params.toolName === 'string' && params.toolName ? params.toolName : 'tool',
        reason: typeof params.reason === 'string' ? params.reason : '',
        riskLevel: typeof params.riskLevel === 'string' ? params.riskLevel : '',
        input: clipped.text,
        options: optionsView,
        rawOptions,
        resolve,
      }
      task.pendingPermissions.push(pending)
      task.status = 'waiting'
      task.updatedAt = Date.now()
      if (!task.notifiedInteractions.has(requestId)) {
        task.notifiedInteractions.add(requestId)
        fireAttention(task, 'permission')
      }
      return promise
    }

    const clippedInput = toDisplayText(params.input, TOOL_LIMIT)
    let resolve
    const promise = new Promise(done => { resolve = done })
    const questions = Array.isArray(params.questions) ? params.questions : []
    const pending = {
      requestId,
      envelopeId: message.id,
      prompt: typeof params.prompt === 'string' ? params.prompt : '',
      questions,
      input: clippedInput.text,
      schema: params.schema,
      resolve,
    }
    task.pendingUserInputs.push(pending)
    task.status = 'waiting'
    task.updatedAt = Date.now()
    if (!task.notifiedInteractions.has(requestId)) {
      task.notifiedInteractions.add(requestId)
      fireAttention(task, 'question')
    }
    return promise
  }

  function resolveInteraction(task, requestId, action) {
    const permissionIndex = task.pendingPermissions.findIndex(item => item.requestId === requestId)
    if (permissionIndex !== -1) {
      const [pending] = task.pendingPermissions.splice(permissionIndex, 1)
      pending.resolve(action)
      updateWaitingStatus(task)
      task.updatedAt = Date.now()
      return true
    }
    const inputIndex = task.pendingUserInputs.findIndex(item => item.requestId === requestId)
    if (inputIndex !== -1) {
      const [pending] = task.pendingUserInputs.splice(inputIndex, 1)
      pending.resolve(action)
      updateWaitingStatus(task)
      task.updatedAt = Date.now()
      return true
    }
    return false
  }

  function dropInteraction(task, requestId) {
    let changed = false
    if (typeof requestId === 'string' && requestId) {
      const permissionBefore = task.pendingPermissions.length
      task.pendingPermissions = task.pendingPermissions.filter(item => item.requestId !== requestId)
      const inputBefore = task.pendingUserInputs.length
      task.pendingUserInputs = task.pendingUserInputs.filter(item => item.requestId !== requestId)
      changed = permissionBefore !== task.pendingPermissions.length || inputBefore !== task.pendingUserInputs.length
    }
    if (changed) {
      updateWaitingStatus(task)
      task.updatedAt = Date.now()
    }
  }

  function handleTaskEvent(task, event) {
    if (!event || typeof event.type !== 'string') return
    if (Number.isFinite(event.timestamp)) task.updatedAt = event.timestamp
    else task.updatedAt = Date.now()
    if (event.type === 'turn.started') {
      task.turnActive = true
      task.activeTurnId = typeof event.turnId === 'string' ? event.turnId : null
      task.hadTurn = true
      task.terminalNotified = false
      task.error = null
      updateWaitingStatus(task)
    } else if (event.type === 'session.titleUpdated') {
      const title = event.payload && event.payload.title
      if (typeof title === 'string' && title) {
        task.title = title
      }
    } else if (event.type === 'turn.completed') {
      const resultType = event.payload && typeof event.payload.resultType === 'string'
        ? event.payload.resultType
        : 'success'
      task.turnActive = false
      task.activeTurnId = null
      clearPending(task)
      if (resultType === 'cancelled' || task.stopRequested) {
        task.status = 'cancelled'
      } else if (resultType === 'success') {
        task.status = 'completed'
        if (!task.terminalNotified) fireNotify(task, 'completed')
      } else {
        task.status = 'error'
        task.error = `ZCode 回合未正常完成（${resultType}）`
        if (!task.terminalNotified) fireNotify(task, 'error')
      }
      task.terminalNotified = true
    } else if (event.type === 'turn.failed') {
      task.turnActive = false
      task.activeTurnId = null
      clearPending(task)
      if (task.stopRequested) {
        task.status = 'cancelled'
        task.error = null
      } else {
        task.status = 'error'
        task.error = friendlyZcodeMessage(event.payload?.error, 'turn')
        if (!task.terminalNotified) fireNotify(task, 'error')
      }
      task.terminalNotified = true
    } else if (event.type === 'permission.resolved' || event.type === 'userInput.resolved') {
      const requestId = event.payload && typeof event.payload.requestId === 'string'
        ? event.payload.requestId
        : null
      if (requestId) dropInteraction(task, requestId)
    } else if (event.type === 'session.closed') {
      if (!task.protocolClosed) {
        task.protocolClosed = true
        task.turnActive = false
        task.activeTurnId = null
        clearPending(task)
        const stopped = task.stopRequested
        const reason = event.payload && typeof event.payload.reason === 'string'
          ? event.payload.reason
          : ''
        task.status = stopped ? 'cancelled' : 'error'
        task.error = stopped ? null : reason ? `ZCode 会话已关闭：${reason}` : 'ZCode 会话已关闭。'
        if (!stopped && !task.terminalNotified && task.hadTurn) {
          fireNotify(task, 'error')
          task.terminalNotified = true
        }
        if (stopped) task.terminalNotified = true
        if (task.context) {
          task.context.disposing = true
          try { task.context.client?.dispose?.() } catch { /* Best effort. */ }
        }
      }
    }
  }

  function handleNotification(context, message) {
    if (!message || message.method !== 'session/event') return
    if (context.disposing) return
    const task = context.task
    if (!task) return
    const params = message.params && typeof message.params === 'object' ? message.params : {}
    if (typeof params.sessionId === 'string' && params.sessionId && params.sessionId !== task.sessionId) return
    handleTaskEvent(task, params)
  }

  function handleExit(context, info) {
    if (context.disposing) return
    if (context.creating) {
      context.exitInfo = info
      return
    }
    const task = context.task
    if (!task || task.protocolClosed || disposed) return
    const wasActive = task.turnActive || task.pendingPermissions.length > 0 || task.pendingUserInputs.length > 0
    clearPending(task)
    task.protocolClosed = true
    task.turnActive = false
    task.activeTurnId = null
    const stopped = task.stopRequested
    task.status = stopped ? 'cancelled' : 'error'
    const code = info && info.code !== undefined && info.code !== null ? `（exit ${info.code}）` : ''
    task.error = stopped ? null : `ZCode App Server 进程已退出${code}。`
    task.updatedAt = Date.now()
    if (!stopped && !task.terminalNotified && (wasActive || task.hadTurn)) {
      fireNotify(task, 'error')
      task.terminalNotified = true
    }
    if (stopped) task.terminalNotified = true
  }

  async function getTask(id) {
    const task = tasks.get(id)
    if (!task) throw taskError('ZCODE_TASK_NOT_FOUND', 'ZCode 任务不存在或已过期。')
    if (!task.protocolClosed && task.context && !task.context.disposing && !disposed) {
      if (!task.readInFlight) {
        task.readInFlight = (async () => {
          try {
            const snapshot = await task.context.client.request('session/read', {
              sessionId: task.sessionId,
              deliveryKind: 'web-remote-replayable',
              messageLimit: activeMessageLimit,
            }, { timeoutMs: readTimeoutMs })
            if (task.context.task === task && !task.protocolClosed) {
              applySnapshot(task, snapshot)
              task.syncError = null
            }
          } catch (error) {
            if (task.context.task === task && !task.protocolClosed) {
              task.syncError = friendlyZcodeMessage(error, 'read')
            }
          } finally {
            task.readInFlight = null
          }
        })()
      }
      await task.readInFlight
    }
    return detailFor(task)
  }

  async function create(input) {
    if (!isAvailable()) {
      throw taskError('ZCODE_TASK_UNAVAILABLE', unavailableReason || 'ZCode 手机任务不可用。')
    }
    if (typeof protocolFactory !== 'function') {
      throw taskError('ZCODE_TASK_UNAVAILABLE', 'ZCode 手机任务未配置。')
    }
    const request = input && typeof input === 'object' ? input : {}
    const mode = request.mode === undefined || request.mode === null || request.mode === ''
      ? DEFAULT_MODE
      : request.mode
    if (typeof mode !== 'string' || !ALLOWED_MODES.has(mode)) {
      throw taskError('ZCODE_TASK_INVALID', 'ZCode 任务模式无效。')
    }
    if (typeof request.workspacePath !== 'string' || !request.workspacePath) {
      throw taskError('ZCODE_TASK_INVALID', '请选择工作区。')
    }
    let workspaceList
    try {
      workspaceList = await loadWorkspaces()
    } catch (error) {
      throw taskError('ZCODE_TASK_BACKEND', `读取工作区失败：${truncateMessage(error) || '未知错误'}`, error)
    }
    const workspace = workspaceList.find(item => item.path === request.workspacePath)
    if (!workspace) {
      throw taskError('ZCODE_TASK_INVALID', '所选工作区已不存在，请刷新后重试。')
    }

    let modelSelection = parseModelSelection(options.model)
    if (typeof resolveModel === 'function') {
      try {
        const resolved = await resolveModel()
        const parsed = parseModelSelection(resolved)
        if (parsed) modelSelection = parsed
      } catch (error) {
        logger?.warn?.('ZCode phone model resolution failed', { error: truncateMessage(error) })
      }
    }
    if (!modelSelection) {
      throw taskError(
        'ZCODE_TASK_MODEL_REQUIRED',
        '未找到可用的 ZCode 模型。请先在 ZCode Desktop 打开一个任务以继承模型，或在 ZCode 中完成登录并选择模型后重试。',
      )
    }

    let client
    try {
      client = await protocolFactory({ workspace: { ...workspace }, mode, model: modelSelection })
    } catch (error) {
      throw taskError('ZCODE_TASK_BACKEND', friendlyZcodeMessage(error, 'create'), error)
    }
    if (!client) {
      throw taskError('ZCODE_TASK_BACKEND', '无法启动 ZCode App Server。')
    }
    const context = {
      client,
      task: null,
      creating: true,
      disposing: false,
      exitInfo: null,
    }
    client.onRequest(message => handleServerRequest(context, message))
    client.onNotification(message => handleNotification(context, message))
    client.onExit(info => handleExit(context, info))

    try {
      const capabilities = await client.request('runtime/capabilities', {}, { timeoutMs: REQUEST_TIMEOUT_MS })
      if (!capabilities || typeof capabilities !== 'object') {
        throw new Error('ZCode App Server did not report runtime capabilities')
      }
      const createParams = {
        workspace: { workspacePath: workspace.path, workspaceKey: workspace.path },
        mode,
        ...(modelSelection ? { model: modelSelection } : {}),
      }
      const created = await client.request('session/create', createParams, { timeoutMs: REQUEST_TIMEOUT_MS })
      const session = sessionOf(created)
      if (!session || typeof session.sessionId !== 'string' || !session.sessionId) {
        throw new Error('ZCode App Server did not return a session id')
      }
      const createdAt = Number.isFinite(session.createdAt) ? session.createdAt : Date.now()
      const task = {
        id: session.sessionId,
        sessionId: session.sessionId,
        context,
        workspacePath: workspace.path,
        workspaceLabel: workspace.label,
        mode,
        modelSelection,
        model: modelName(modelSelection),
        title: '',
        status: 'idle',
        error: null,
        syncError: null,
        createdAt,
        updatedAt: Number.isFinite(session.updatedAt) ? session.updatedAt : createdAt,
        messages: [],
        pendingPermissions: [],
        pendingUserInputs: [],
        notifiedInteractions: new Set(),
        turnActive: false,
        activeTurnId: null,
        stopRequested: false,
        terminalNotified: false,
        hadTurn: false,
        protocolClosed: false,
        ready: false,
        readInFlight: null,
      }
      applySnapshot(task, created)
      context.task = task
      tasks.set(task.id, task)
      const subscribed = await client.request('session/subscribe', {
        sessionId: task.sessionId,
        deliveryKind: 'web-remote-replayable',
        includeSnapshot: true,
      }, { timeoutMs: REQUEST_TIMEOUT_MS })
      if (subscribed && subscribed.snapshot) applySnapshot(task, subscribed.snapshot)
      task.ready = true
      context.creating = false
      return detailFor(task)
    } catch (error) {
      context.creating = false
      context.disposing = true
      if (context.task) tasks.delete(context.task.id)
      try { client.dispose() } catch { /* The server may already be gone. */ }
      throw taskError('ZCODE_TASK_BACKEND', friendlyZcodeMessage(error, 'create'), error)
    }
  }

  async function send(id, content) {
    const task = tasks.get(id)
    if (!task) throw taskError('ZCODE_TASK_NOT_FOUND', 'ZCode 任务不存在或已过期。')
    if (typeof content !== 'string' || content.trim().length === 0) {
      throw taskError('ZCODE_TASK_INVALID', '消息不能为空。')
    }
    if (content.length > maxContentLength) {
      throw taskError('ZCODE_TASK_INVALID', '消息过长，请缩短后重试。')
    }
    if (task.protocolClosed) {
      throw taskError('ZCODE_TASK_CONFLICT', 'ZCode 会话已结束，请创建新任务。')
    }
    if (!task.ready) throw taskError('ZCODE_TASK_CONFLICT', 'ZCode 任务仍在启动，请稍后再试。')
    if (task.turnActive || task.pendingPermissions.length > 0 || task.pendingUserInputs.length > 0
      || task.status === 'running' || task.status === 'waiting') {
      throw taskError('ZCODE_TASK_CONFLICT', '该 ZCode 任务仍在运行或等待处理，请等待完成或先停止。')
    }
    if (!task.title) {
      task.title = provisionalTitle(content)
    }
    task.stopRequested = false
    task.terminalNotified = false
    task.hadTurn = true
    task.turnActive = true
    task.activeTurnId = null
    task.status = 'running'
    task.error = null
    task.updatedAt = Date.now()
    const params = {
      sessionId: task.sessionId,
      content,
      ...(task.modelSelection ? { modelSelection: task.modelSelection } : {}),
    }
    try {
      await task.context.client.request('session/send', params, { timeoutMs: REQUEST_TIMEOUT_MS })
    } catch (error) {
      const message = friendlyZcodeMessage(error, 'send')
      if (task.turnActive) {
        task.turnActive = false
        task.status = 'error'
        task.error = message
      }
      task.updatedAt = Date.now()
      throw taskError('ZCODE_TASK_BACKEND', message, error)
    }
    task.updatedAt = Date.now()
    return getTask(id)
  }

  async function stop(id) {
    const task = tasks.get(id)
    if (!task) throw taskError('ZCODE_TASK_NOT_FOUND', 'ZCode 任务不存在或已过期。')
    if (task.protocolClosed) throw taskError('ZCODE_TASK_CONFLICT', 'ZCode 会话已结束。')
    if (!task.ready) throw taskError('ZCODE_TASK_CONFLICT', 'ZCode 任务仍在启动。')
    if (!canStopTask(task)) throw taskError('ZCODE_TASK_CONFLICT', '该 ZCode 任务没有在运行。')
    const previousStopRequested = task.stopRequested
    task.stopRequested = true
    try {
      await task.context.client.request('session/stop', { sessionId: task.sessionId }, { timeoutMs: REQUEST_TIMEOUT_MS })
    } catch (error) {
      if (!task.protocolClosed && task.turnActive && !task.terminalNotified) {
        task.stopRequested = previousStopRequested
      }
      throw taskError('ZCODE_TASK_BACKEND', friendlyZcodeMessage(error, 'stop'), error)
    }
    task.updatedAt = Date.now()
    return getTask(id)
  }

  async function answerPermission(id, body = {}) {
    const task = tasks.get(id)
    if (!task) throw taskError('ZCODE_TASK_NOT_FOUND', 'ZCode 任务不存在或已过期。')
    const requestId = body && typeof body.requestId === 'string' ? body.requestId : ''
    const optionId = body && typeof body.optionId === 'string' ? body.optionId : ''
    if (!requestId || !optionId) throw taskError('ZCODE_TASK_INVALID', '审批参数不完整。')
    const pending = task.pendingPermissions.find(item => item.requestId === requestId)
    if (!pending) throw taskError('ZCODE_TASK_NOT_FOUND', '该审批请求已失效。')
    const option = pending.rawOptions.find(item => item.optionId === optionId)
    if (!option) throw taskError('ZCODE_TASK_INVALID', '所选审批选项无效。')
    resolveInteraction(task, requestId, option.response)
    return getTask(id)
  }

  async function answerUserInput(id, body = {}) {
    const task = tasks.get(id)
    if (!task) throw taskError('ZCODE_TASK_NOT_FOUND', 'ZCode 任务不存在或已过期。')
    const requestId = body && typeof body.requestId === 'string' ? body.requestId : ''
    const action = body && typeof body.action === 'string' ? body.action : ''
    if (!requestId || !['accept', 'decline', 'cancel'].includes(action)) {
      throw taskError('ZCODE_TASK_INVALID', '用户输入响应无效。')
    }
    if (!task.pendingUserInputs.some(item => item.requestId === requestId)) {
      throw taskError('ZCODE_TASK_NOT_FOUND', '该用户输入请求已失效。')
    }
    const result = { action }
    if (body.content !== undefined) result.content = body.content
    resolveInteraction(task, requestId, result)
    return getTask(id)
  }

  function dispose() {
    if (disposed) return
    disposed = true
    for (const task of tasks.values()) {
      if (task.context) task.context.disposing = true
      clearPending(task)
      task.protocolClosed = true
      try { task.context?.client?.dispose?.() } catch { /* Best effort. */ }
    }
    tasks.clear()
  }

  return {
    available: isAvailable,
    unavailableReason,
    list() {
      return [...tasks.values()]
        .sort((left, right) => right.updatedAt - left.updatedAt)
        .map(summaryFor)
    },
    get: getTask,
    create,
    send,
    stop,
    answerPermission,
    answerUserInput,
    async listWorkspaces() {
      if (disposed) throw taskError('ZCODE_TASK_UNAVAILABLE', unavailableReason || 'ZCode 手机任务不可用。')
      return loadWorkspaces()
    },
    dispose,
  }
}
