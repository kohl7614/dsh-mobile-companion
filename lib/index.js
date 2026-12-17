// src/host/index.js
import os from "node:os";
import path2 from "node:path";

// src/host/bridge.js
import http from "node:http";
import net from "node:net";
var HOP_BY_HOP = /* @__PURE__ */ new Set([
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade"
]);
function forwardable(headers) {
  const out = {};
  for (const [name, value] of Object.entries(headers)) {
    if (value === void 0) continue;
    if (HOP_BY_HOP.has(name.toLowerCase())) continue;
    out[name] = value;
  }
  return out;
}
function createBridge({ targetPort, port = 17861, host = "127.0.0.1", logger = console }) {
  let server = null;
  let listening = false;
  let actualPort = port;
  let lastError;
  const sockets = /* @__PURE__ */ new Set();
  const upstreams = /* @__PURE__ */ new Set();
  function upstreamPort() {
    const current = targetPort();
    if (!Number.isInteger(current) || current <= 0) throw new Error("Harness web port is not ready");
    return current;
  }
  function proxyHttp(req, res) {
    let upstream;
    try {
      upstream = http.request({
        host: "127.0.0.1",
        port: upstreamPort(),
        method: req.method,
        path: req.url,
        headers: forwardable(req.headers),
        agent: false
      });
    } catch (error) {
      res.writeHead(502, { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" });
      res.end("Bad gateway");
      logger.warn?.(`[mobile-companion] bridge: ${error.message}`);
      return;
    }
    upstream.on("response", (upRes) => {
      res.writeHead(upRes.statusCode ?? 502, forwardable(upRes.headers));
      upRes.pipe(res);
    });
    upstream.on("error", (error) => {
      if (!res.headersSent) {
        res.writeHead(502, { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" });
        res.end("Bad gateway");
      } else {
        res.destroy(error);
      }
      logger.warn?.(`[mobile-companion] bridge upstream error: ${error.message}`);
    });
    req.on("aborted", () => upstream.destroy());
    req.pipe(upstream);
  }
  function proxyUpgrade(req, socket, head) {
    const fail = (message) => {
      logger.warn?.(`[mobile-companion] bridge upgrade failed: ${message}`);
      try {
        socket.end("HTTP/1.1 502 Bad Gateway\r\nContent-Length: 0\r\n\r\n");
      } catch {
      }
    };
    let portNumber;
    try {
      portNumber = upstreamPort();
    } catch (error) {
      fail(error.message);
      return;
    }
    const upstream = net.connect({ host: "127.0.0.1", port: portNumber });
    sockets.add(upstream);
    upstreams.add(upstream);
    const cleanup = () => {
      sockets.delete(upstream);
      upstreams.delete(upstream);
      socket.destroy();
      upstream.destroy();
    };
    upstream.once("connect", () => {
      let headText = "";
      for (let i = 0; i < req.rawHeaders.length; i += 2) {
        headText += `${req.rawHeaders[i]}: ${req.rawHeaders[i + 1]}\r
`;
      }
      upstream.write(`${req.method} ${req.url} HTTP/1.1\r
${headText}\r
`);
      if (head.length > 0) upstream.write(head);
      upstream.pipe(socket);
      socket.pipe(upstream);
    });
    upstream.once("error", (error) => {
      fail(error.message);
      cleanup();
    });
    socket.once("error", cleanup);
    socket.once("end", cleanup);
    upstream.once("end", cleanup);
    upstream.once("close", cleanup);
    socket.once("close", cleanup);
  }
  async function start() {
    if (server !== null) return actualPort;
    lastError = void 0;
    await new Promise((resolve, reject) => {
      const next = http.createServer();
      next.on("request", proxyHttp);
      next.on("upgrade", proxyUpgrade);
      next.on("connection", (socket) => {
        sockets.add(socket);
        socket.once("close", () => sockets.delete(socket));
      });
      next.on("clientError", (_error, socket) => {
        try {
          socket.end("HTTP/1.1 400 Bad Request\r\n\r\n");
        } catch {
        }
      });
      next.on("error", (error) => {
        lastError = error.message;
        if (!listening) reject(error);
        else logger.warn?.(`[mobile-companion] bridge error: ${error.message}`);
      });
      next.listen(port, host, () => {
        server = next;
        listening = true;
        actualPort = next.address().port;
        resolve();
      });
    });
    return actualPort;
  }
  async function stop() {
    if (server === null) return;
    const closing = server;
    server = null;
    listening = false;
    await new Promise((resolve) => {
      closing.close(() => resolve());
      for (const socket of [...sockets, ...upstreams]) socket.destroy();
    });
  }
  return {
    start,
    stop,
    status() {
      return { listening, port: actualPort, host, ...lastError ? { error: lastError } : {} };
    }
  };
}

// src/host/api.js
function settingsResult({ store, bridge, publicHost }) {
  return {
    settings: store.get().settings,
    bridge: typeof bridge?.status === "function" ? bridge.status() : null,
    publicHost: publicHost ?? null
  };
}
function readSettingsUpdate(body) {
  if (body === void 0 || body === null) return {};
  if (typeof body !== "object" || Array.isArray(body)) throw new Error("Body must be a JSON object");
  const update = {};
  for (const key of Object.keys(body)) {
    if (key !== "keepAwake" && key !== "notifier") throw new Error(`Unknown setting: ${key}`);
    if (typeof body[key] !== "boolean") throw new Error(`${key} must be a boolean`);
    update[key] = body[key];
  }
  return update;
}
function createApi({ store, bridge, publicHost = null, power, push, zcode, config = {}, logger = console }) {
  async function handle({ method, pathname, query, body, peer }) {
    if (peer === void 0 || peer === null) {
      return { status: 401, body: { error: "authentication required" } };
    }
    if (peer.principal?.kind !== "owner") {
      return { status: 403, body: { error: "owner only" } };
    }
    if (pathname === "/mobile/api/settings") {
      if (method === "GET") {
        return { status: 200, body: settingsResult({ store, bridge, publicHost }) };
      }
      if (method === "POST" || method === "PATCH") {
        let update;
        try {
          update = readSettingsUpdate(body);
        } catch (error) {
          return { status: 400, body: { error: error.message } };
        }
        if (Object.keys(update).length > 0) {
          store.update((state) => {
            Object.assign(state.settings, update);
          });
          power?.refresh?.();
        }
        return { status: 200, body: settingsResult({ store, bridge, publicHost }) };
      }
      return { status: 405, headers: { allow: "GET, POST, PATCH" }, body: { error: "method not allowed" } };
    }
    return { status: 404, body: { error: "not found" } };
  }
  return { handle };
}

// src/host/routes.js
import { URL } from "node:url";
var MAX_BODY_BYTES = 256 * 1024;
var JSON_HEADERS = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
function sendJson(res, status, body, headers = {}) {
  if (res.writableEnded) return;
  res.writeHead(status, { ...JSON_HEADERS, ...headers });
  res.end(JSON.stringify(body));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error("request body too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}
function registerRoutes(ctx, api, { serviceWorkerSource, logger = console } = {}) {
  const disposers = [];
  disposers.push(ctx.webServer.register({
    kind: "prefix",
    path: "/mobile/api",
    auth: "required",
    handler: async (req, res, peer) => {
      try {
        const url = new URL(req.url ?? "/", "http://mobile-companion.invalid");
        let body;
        if (req.method === "POST" || req.method === "PATCH" || req.method === "PUT") {
          const text = await readBody(req);
          if (text.trim() !== "") {
            try {
              body = JSON.parse(text);
            } catch {
              sendJson(res, 400, { error: "invalid JSON body" });
              return;
            }
          }
        }
        const result = await api.handle({
          method: req.method ?? "GET",
          pathname: url.pathname,
          query: url.searchParams,
          body,
          peer
        });
        sendJson(res, result.status, result.body, result.headers);
      } catch (error) {
        logger.error?.(`[mobile-companion] API error: ${error?.message ?? error}`);
        sendJson(res, 500, { error: "internal error" });
      }
    }
  }));
  if (typeof serviceWorkerSource === "string" && serviceWorkerSource.length > 0) {
    disposers.push(ctx.webServer.register({
      kind: "exact",
      path: "/mobile-companion-sw.js",
      auth: "anonymous",
      handler: (req, res) => {
        if (req.method !== "GET" && req.method !== "HEAD") {
          res.writeHead(405, { allow: "GET, HEAD", "cache-control": "no-store" });
          res.end();
          return;
        }
        res.writeHead(200, {
          "content-type": "application/javascript; charset=utf-8",
          "cache-control": "no-cache",
          "service-worker-allowed": "/"
        });
        res.end(req.method === "HEAD" ? void 0 : serviceWorkerSource);
      }
    }));
  }
  return () => {
    for (const dispose of disposers.splice(0)) {
      try {
        dispose();
      } catch {
      }
    }
  };
}

// src/host/state.js
import fs from "node:fs";
import path from "node:path";
function defaults() {
  return {
    version: 1,
    settings: { keepAwake: true, notifier: true },
    vapid: null,
    subscriptions: []
  };
}
function normalize(input) {
  const base = defaults();
  if (!input || typeof input !== "object" || Array.isArray(input)) return base;
  const state = { ...base, ...input };
  state.version = 1;
  state.settings = { ...base.settings, ...input.settings && typeof input.settings === "object" ? input.settings : {} };
  state.settings.keepAwake = state.settings.keepAwake !== false;
  state.settings.notifier = state.settings.notifier !== false;
  if (input.vapid && typeof input.vapid === "object" && typeof input.vapid.publicKey === "string" && typeof input.vapid.privateKey === "string") {
    state.vapid = { publicKey: input.vapid.publicKey, privateKey: input.vapid.privateKey };
  } else {
    state.vapid = null;
  }
  state.subscriptions = Array.isArray(input.subscriptions) ? input.subscriptions.filter((sub) => sub && typeof sub.endpoint === "string" && sub.keys && typeof sub.keys.p256dh === "string" && typeof sub.keys.auth === "string") : [];
  return state;
}
function createStore({ dir, logger = console }) {
  fs.mkdirSync(dir, { recursive: true, mode: 448 });
  try {
    fs.chmodSync(dir, 448);
  } catch {
  }
  const file = path.join(dir, "state.json");
  let saved = 0;
  let state = load();
  function load() {
    if (!fs.existsSync(file)) {
      const fresh = defaults();
      write(fresh);
      return fresh;
    }
    try {
      return normalize(JSON.parse(fs.readFileSync(file, "utf8")));
    } catch (error) {
      try {
        const backup = `${file}.corrupt-${Date.now()}`;
        fs.renameSync(file, backup);
        logger.warn?.(`[mobile-companion] state file was unreadable; moved it to ${backup}`);
      } catch {
      }
      const fresh = defaults();
      write(fresh);
      return fresh;
    }
  }
  function write(next) {
    const tmp = `${file}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, `${JSON.stringify(next, null, 2)}
`, { mode: 384 });
    fs.renameSync(tmp, file);
    fs.chmodSync(file, 384);
    saved += 1;
  }
  return {
    path: file,
    /** @returns {ReturnType<typeof defaults>} a defensive copy */
    get() {
      return structuredClone(state);
    },
    /** Mutate a copy, persist it, and return the new copy. */
    update(mutator) {
      if (typeof mutator !== "function") throw new TypeError("store.update requires a function");
      const draft = structuredClone(state);
      mutator(draft);
      state = normalize(draft);
      write(state);
      return structuredClone(state);
    },
    get saved() {
      return saved;
    }
  };
}

// src/host/index.js
var inject = ["webServer"];
function dshHome() {
  return process.env.DSH_HOME || path2.join(os.homedir(), ".dsh");
}
function apply(ctx, config = {}) {
  const logger = ctx.logger ?? console;
  const publicHost = typeof config.publicHost === "string" && config.publicHost.trim() !== "" ? config.publicHost.trim() : null;
  const bridgePort = Number.isInteger(config.bridgePort) && config.bridgePort > 0 ? config.bridgePort : 17861;
  const store = createStore({
    dir: path2.join(dshHome(), "state", "dsh-mobile-companion"),
    logger
  });
  const bridge = createBridge({
    port: bridgePort,
    targetPort: () => ctx.webServer.port,
    logger
  });
  const api = createApi({ store, bridge, publicHost, config, logger });
  const disposeRoutes = registerRoutes(ctx, api, { logger });
  ctx.effect(() => () => {
    disposeRoutes();
  }, "mobile-companion: routes");
  ctx.effect(() => {
    void bridge.start().then(
      (port) => logger.info?.(`[mobile-companion] loopback bridge listening on 127.0.0.1:${port} -> Harness web server`),
      (error) => logger.warn?.(`[mobile-companion] bridge did not start: ${error?.message ?? error}`)
    );
    return () => {
      void bridge.stop();
    };
  }, "mobile-companion: bridge");
}
export {
  apply,
  inject
};
