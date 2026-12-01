import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import { sep } from 'node:path'
import test from 'node:test'
import { moduleCatalog } from '../src/data/modules.ts'

const dist = new URL('../dist/', import.meta.url)
const readArtifact = path => readFileSync(new URL(path.replace(/^\//, ''), dist))
const manifest = JSON.parse(readArtifact('manifest.webmanifest'))
const html = readArtifact('index.html').toString()

test('the built document links to real scripts, styles, and install assets', () => {
  const assets = [...html.matchAll(/\b(?:src|href)="(\/[^"]+)"/g)].map(match => match[1])
  assert.ok(assets.some(path => path.endsWith('.js')))
  assert.ok(assets.some(path => path.endsWith('.css')))
  assert.ok(assets.includes('/manifest.webmanifest'))
  for (const path of assets) assert.ok(readArtifact(path).length > 0, path)
  assert.ok(readArtifact('sw.js').length > 0)
})

test('install icons exist at the sizes the manifest advertises', () => {
  assert.equal(manifest.start_url, '/')
  assert.equal(manifest.scope, '/')
  for (const size of ['192x192', '512x512']) {
    assert.ok(manifest.icons.some(icon => icon.sizes === size && icon.type === 'image/png'), size)
  }
  for (const icon of manifest.icons) {
    const image = readArtifact(icon.src)
    assert.deepEqual(image.subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), icon.src)
    assert.equal(image.readUInt32BE(16) + 'x' + image.readUInt32BE(20), icon.sizes, icon.src)
  }
})

test('the offline precache includes startup assets, fonts, and lesson media', () => {
  const worker = readArtifact('sw.js').toString()
  const paths = globSync('**/*.{html,webmanifest,css,png,svg,webp,jpg,jpeg,avif,woff,woff2}', { cwd: dist })
  const appScripts = globSync('assets/**/*.js', { cwd: dist })
  assert.ok(paths.length && appScripts.length)
  for (const path of [...paths, ...appScripts]) {
    assert.ok(worker.includes(path.split(sep).join('/')), 'Missing from precache: ' + path)
  }
})

test('Vercel serves the app shell for lesson bookmarks and preserves missing-file responses', () => {
  const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url)))
  const [filesystem, fallback] = config.routes
  assert.equal(filesystem.handle, 'filesystem')
  assert.equal(fallback.dest, '/index.html')
  const pattern = new RegExp('^(?:' + fallback.src + ')$')
  for (const path of [...moduleCatalog.map(module => '/' + module.id), '/assessment', '/cases', '/settings']) {
    assert.match(path, pattern)
  }
  for (const path of ['/assets/missing.js', '/missing.png']) assert.doesNotMatch(path, pattern)
})
