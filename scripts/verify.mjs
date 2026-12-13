// Run after building. These tests never contact a reader's browser or any third-party site.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { photos, images, licenses, plateSrc, isPhoto } from '../src/images.ts'
import { works, photographs } from '../src/works.ts'
import { rooms } from '../src/rooms.ts'
import { refs } from '../src/references.ts'
import { credits, reader } from './guide.mjs'

const read = (f) => readFileSync(f, 'utf8')
const manifest = JSON.parse(read('scripts/media-sha256.json'))
const url = JSON.parse(read('package.json')).homepage
const files = readdirSync('dist', { recursive: true }).filter((f) => statSync('dist/' + f).isFile())
const hash = (file) => createHash('sha256').update(readFileSync(file)).digest('hex')
const installed = new Set([...Array(16).keys()].map((i) => 'audio/' + i + '.mp3'))
for (const [key, m] of Object.entries(photos)) {
  assert.ok(
    m.by && licenses[m.license] && m.page.startsWith('https://commons.wikimedia.org/wiki/File:'),
    key,
  )
  for (const small of [true, false]) installed.add(plateSrc(key, small).replace(/^\.\//, ''))
}
assert.deepEqual(installed, new Set(Object.keys(manifest)))
assert.deepEqual(new Set(files.filter((f) => /^(art|audio)\//.test(f))), installed)
for (const path of installed) {
  for (const root of ['dist', 'public']) assert.equal(hash(root + '/' + path), manifest[path], path)
}
const allowed =
  /^(?:\.nojekyll|star\.svg|grain\.svg|llms\.txt|share\.png|software-licenses\.txt|index\.html|fonts\/(?:title\.woff2|[a-zA-Z-]+-OFL\.txt)|assets\/[\w-]+\.(?:js|css|woff2?))$/
for (const p of files) {
  assert.ok(installed.has(p) || allowed.test(p), 'Unexpected site file: ' + p)
  if (/\.(html|js|css|txt)$/.test(p))
    assert.doesNotMatch(
      read('dist/' + p),
      /\/Users\/|192\.168\.|127\.0\.0\.1|localhost:\d|\/study\/|\.m4a\b|混音版|研究版|\.local\/|project\.md/i,
      p,
    )
}
for (const f of [
  '.nojekyll',
  'index.html',
  'star.svg',
  'share.png',
  'llms.txt',
  'software-licenses.txt',
])
  assert.ok(files.includes(f), f)
const html = read('dist/index.html')
const schema = JSON.parse(html.split('type="application/ld+json">')[1].split('</script>')[0])
assert.equal(schema.url, url)
assert.ok(schema.hasPart.some((o) => o['@type'] === 'Article' && o['@id'] === '#note'))
assert.ok(
  schema.hasPart.some((o) => o['@type'] === 'MusicRecording' && o.duration === 'PT8M' && !o.isBasedOn),
)
assert.ok(html.includes(url + 'share.png'))
assert.doesNotMatch(html, /(?:src|href)="\//)
for (const [, file] of html.matchAll(/(?:src|href)="\.\/([^"]+)"/g))
  assert.ok(files.includes(file), file)
const share = readFileSync('dist/share.png')
assert.equal(share.readUInt32BE(16), 1200)
assert.equal(share.readUInt32BE(20), 630)
assert.equal(rooms.length, 7)
assert.equal(works.length, 24)
assert.equal(new Set(works.map((w) => w.id)).size, works.length)
const used = new Set()
for (const w of works) {
  assert.ok(w.copy && w.plates.length && rooms[w.room - 1], w.id)
  for (const id of [...w.plates, ...(w.compare ?? [])]) {
    assert.ok(images[id].caption && images[id].by && new URL(images[id].page).protocol === 'https:', id)
    used.add(id)
  }
  if (w.compare) assert.ok(w.plates.every((k) => !isPhoto(k)) && w.compare.every(isPhoto))
  if (!photographs(w).length) assert.ok(w.prompt, w.id)
  for (const id of w.refs) assert.ok(refs[id], id)
}
assert.deepEqual(used, new Set(Object.keys(images)))
const llms = read('dist/llms.txt')
for (const [i, r] of rooms.entries()) {
  assert.equal(works.filter((w) => w.room === i + 1 && photographs(w)[0] === r.plate).length, 1, r.slug)
  assert.ok(llms.includes('./#' + r.slug), r.slug)
}
assert.ok(llms.includes('./#note') && llms.includes('./#colophon'))
assert.ok(Object.values(refs).every(([name, link]) => name && new URL(link).protocol === 'https:'))
assert.ok(
  read('GUIDE.md') === reader() && read('CREDITS.md') === credits(),
  'Run npm run guide to rebuild the reading notes and credits',
)
console.log(
  'Verified',
  rooms.length,
  'rooms,',
  works.length,
  'readings,',
  Object.keys(photos).length,
  'photos,',
  used.size - Object.keys(photos).length,
  'image references and 16 instrumental sections.',
)
