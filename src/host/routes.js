import { URL } from 'node:url'

const MAX_BODY_BYTES = 256 * 1024
const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }

function sendJson(res, status, body, headers = {}) {
  if (res.writableEnded) return
  res.writeHead(status, { ...JSON_HEADERS, ...headers })
  res.end(JSON.stringify(body))
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > MAX_BODY_BYTES) {
        reject(new Error('request body too large'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

/**
 * Register the HTTP routes on Harness's web server. The API routes inherit
 * Connection's `required` auth policy and additionally check the owner kind
 * in api.js.
 */
export function registerRoutes(ctx, api, { serviceWorkerSource, logger = console } = {}) {
  const disposers = []

  disposers.push(ctx.webServer.register({
    kind: 'prefix',
    path: '/mobile/api',
    auth: 'required',
    handler: async (req, res, peer) => {
      try {
        const url = new URL(req.url ?? '/', 'http://mobile-companion.invalid')
        let body
        if (req.method === 'POST' || req.method === 'PATCH' || req.method === 'PUT') {
          const text = await readBody(req)
          if (text.trim() !== '') {
            try { body = JSON.parse(text) } catch {
              sendJson(res, 400, { error: 'invalid JSON body' })
              return
            }
          }
        }
        const result = await api.handle({
          method: req.method ?? 'GET',
          pathname: url.pathname,
          query: url.searchParams,
          body,
          peer,
        })
        sendJson(res, result.status, result.body, result.headers)
      } catch (error) {
        logger.error?.(`[mobile-companion] API error: ${error?.message ?? error}`)
        sendJson(res, 500, { error: 'internal error' })
      }
    },
  }))

  if (typeof serviceWorkerSource === 'string' && serviceWorkerSource.length > 0) {
    disposers.push(ctx.webServer.register({
      kind: 'exact',
      path: '/mobile-companion-sw.js',
      auth: 'anonymous',
      handler: (req, res) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          res.writeHead(405, { allow: 'GET, HEAD', 'cache-control': 'no-store' })
          res.end()
          return
        }
        res.writeHead(200, {
          'content-type': 'application/javascript; charset=utf-8',
          'cache-control': 'no-cache',
          'service-worker-allowed': '/',
        })
        res.end(req.method === 'HEAD' ? undefined : serviceWorkerSource)
      },
    }))
  }

  return () => {
    for (const dispose of disposers.splice(0)) {
      try { dispose() } catch {}
    }
  }
}
