import { build } from 'esbuild'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const lib = path.join(root, 'lib')
const clientId = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8')).name

await mkdir(lib, { recursive: true })

await build({
  entryPoints: [path.join(root, 'src/host/index.js')],
  outfile: path.join(lib, 'index.js'),
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node24',
  sourcemap: false,
  legalComments: 'inline',
  logLevel: 'info',
  banner: {
    js: "import { createRequire as __dshmcCreateRequire } from 'node:module';\nconst require = __dshmcCreateRequire(import.meta.url);",
  },
})

const result = await build({
  entryPoints: [path.join(root, 'src/client/index.jsx')],
  bundle: true,
  write: false,
  platform: 'browser',
  format: 'cjs',
  target: 'es2022',
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  external: ['react'],
  define: { 'process.env.NODE_ENV': '"production"' },
  legalComments: 'inline',
  charset: 'utf8',
  logLevel: 'silent',
})

const body = result.outputFiles[0].text
const wrapped = `window.__ModuleLoader__.load({
  id: ${JSON.stringify(clientId)},
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
${body}
    return module.exports;
  },
});
`
await writeFile(path.join(lib, 'client.js'), wrapped, 'utf8')
console.log('built lib/index.js and lib/client.js')
