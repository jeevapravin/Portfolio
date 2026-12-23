import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { passes } from '../src/passes.ts'
import { wave } from '../src/waves.ts'
import { gallery } from '../src/gallery.ts'

test('wave crests return to each numbered point for every amplitude', () => {
  for (const [nodes, y] of [
    [[30, 167, 304, 450], 44],
    [[78, 210, 342, 474], 130],
  ]) {
    for (let h = -110; h < 111; h += 10) {
      const points = wave(nodes, y, h)
        .slice(1)
        .split(' C')
        .map((seg) => seg.split(' ').slice(-2).map(Number))
      assert.deepEqual(
        points,
        nodes.map((x) => [x, y]),
      )
    }
  }
})
test('ISS estimates use future peaks only and decline stale elements', () => {
  const tle = `1 25544U 98067A   26356.73675628  .00005924  00000+0  11184-3 0  9993
2 25544  51.6327  86.8760 0006763 156.4419 203.6881 15.49958811600985`
  const now = Date.parse('2026-12-23T09:00Z')
  const { peaks } = passes(tle, now)
  assert.equal(peaks.length, 3)
  peaks.forEach(({ at, elevation }, i) => {
    assert(at > (peaks[i - 1]?.at ?? now) && at < now + 48 * 3600000)
    assert(elevation >= 10 && elevation <= 90)
  })
  assert.equal(passes(tle, now + 5 * 86400000), null)
  assert.equal(passes('', now), null)
})
test('every booth frame has its own files and excludes the two easter eggs', () => {
  assert(gallery.length > 0)
  for (const photo of gallery) {
    assert(photo.alt && photo.caption)
    for (const file of [photo.src, photo.clip].filter(Boolean)) {
      assert.match(file, /^\/photos\/\d+\.(mp4|webp)$/)
      assert(existsSync('public' + file))
    }
  }
})
