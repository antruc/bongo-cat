// A wrong name in the HTML or CSS fails silently in the app:
// no sound, no image, or a blank section. Catch it here.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { expect, test } from 'vitest'
import instruments from '../src/scripts/instruments.js'

const html = readFileSync('index.html', 'utf8')
const css = readFileSync('src/app.css', 'utf8')
const all = (text, regex) => [
  ...new Set([...text.matchAll(regex)].map((m) => m[1]))
]

const gradle = readFileSync('android/app/build.gradle', 'utf8')
const capacitor = JSON.parse(readFileSync('capacitor.config.json', 'utf8'))

const loaded = Object.entries(instruments).flatMap(([name, last]) =>
  Array.from({ length: last + 1 }, (_, i) => name + i)
)

test('loaded sounds are exactly the mp3 files', () => {
  const files = readdirSync('public/mp3').map((f) => f.replace('.mp3', ''))
  expect(loaded.toSorted()).toEqual(files.toSorted())
})

test('every button plays a loaded sound', () => {
  const sounds = all(html, /data-sound="([^"]+)"/g)
  expect(sounds.length).toBeGreaterThan(0)
  expect(sounds.filter((s) => !loaded.includes(s))).toEqual([])
})

test('every button moves an existing paw', () => {
  const classes = all(html, /class="([^"]+)"/g).flatMap((c) => c.split(' '))
  const paws = all(html, /data-paw="([^"]+)"/g)
  expect(paws.length).toBeGreaterThan(0)
  expect(paws.filter((p) => !classes.includes(p))).toEqual([])
})

test('every menu entry opens an existing section', () => {
  const sections = all(html, /<section id="([^"]+)"/g)
  const entries = all(html, /data-menu="([^"]+)"/g)
  expect(entries.toSorted()).toEqual(sections.toSorted())
})

test('every image exists', () => {
  const images = [
    ...all(html, /<img[^>]* src="([^"]+)"/g),
    ...all(css, /url\('([^']+)'\)/g)
  ]
  expect(images.length).toBeGreaterThan(0)
  expect(images.filter((i) => !existsSync(`public${i}`))).toEqual([])
})

// Google Play treats a different id as a different app.
test('the Android id matches capacitor.config.json', () => {
  expect(capacitor.appId).toBe('bmf.bongo.cat')
  expect(gradle).toContain(`applicationId "${capacitor.appId}"`)
  expect(gradle).toContain(`namespace = "${capacitor.appId}"`)
})
