/**
 * Scroll-controlled film. Frames are WebP stills drawn to a canvas, so any frame can be shown
 * instantly in either direction (seeking a video backwards stutters; this does not).
 *
 * - Compressed frames load coarse-to-fine (every 16th, 8th, 4th …), so the whole film is scrubbable early.
 * - Only frames near the playhead are kept decoded, which keeps memory flat.
 * - The playhead eases towards the scroll position and always shows one whole frame, so the picture stays crisp.
 */
export function createFrameEngine(canvas, { dir, count, keys = [], ease = 0.16, onFrame, onReady, onProgress }) {
  const ctx = canvas.getContext('2d', { alpha: false })
  const blobs = new Array(count)
  const bitmaps = new Map()
  const decoding = new Set()
  const WINDOW = 22
  let target = 0, head = 0, raf = 0, running = false, dead = false, dirty = true, lastKey = ''
  let w = 0, h = 0, seenTarget = -1, movedAt = 0

  const url = (i) => `${dir}/${String(i).padStart(3, '0')}.webp`

  const order = []
  const seen = new Set()
  for (let step = 16; step >= 1; step /= 2)
    for (let i = 0; i < count; i += step) if (!seen.has(i)) { seen.add(i); order.push(i) }
  if (!seen.has(count - 1)) order.splice(1, 0, count - 1)

  // Loading bar: full once every 8th frame is here, enough to scroll the whole film.
  const need = Math.ceil(count / 8)
  const tell = () => onProgress?.(Math.min(1, blobs.reduce((n, b, i) => n + (b && i % 8 === 0 ? 1 : 0), 0) / need))

  let next = 0
  async function worker() {
    while (!dead && next < order.length) {
      const i = order[next++]
      for (let attempt = 0; attempt < 3 && !dead; attempt++) {
        try {
          const r = await fetch(url(i))
          if (!r.ok) throw new Error(r.status)
          blobs[i] = await r.blob(); tell()
          dirty = true
          if (i === 0) { await decode(0); onReady?.() }
          break
        } catch { await new Promise((res) => setTimeout(res, 300 * (attempt + 1))) }
      }
    }
  }

  async function decode(i) {
    if (i < 0 || i >= count || !blobs[i] || bitmaps.has(i) || decoding.has(i)) return
    decoding.add(i)
    try {
      const b = await createImageBitmap(blobs[i])
      if (dead) return b.close()
      bitmaps.set(i, b); dirty = true
    } catch { /* a frame that fails to decode is simply skipped */ } finally { decoding.delete(i) }
  }

  function nearest(i) {
    for (let d = 0; d < count; d++) {
      if (bitmaps.has(i - d)) return i - d
      if (bitmaps.has(i + d)) return i + d
    }
    return -1
  }

  function paint(i) {
    const b = bitmaps.get(i); if (!b) return
    const s = Math.max(w / b.width, h / b.height), dw = b.width * s, dh = b.height * s
    ctx.drawImage(b, (w - dw) / 2, (h - dh) / 2, dw, dh)
  }

  function tick() {
    if (!running) return
    let goal = target * (count - 1)
    if (target !== seenTarget) { seenTarget = target; movedAt = performance.now() }
    // once scrolling stops, drift to the closest original frame: the sharpest picture nearby
    else if (keys.length && performance.now() - movedAt > 140) {
      const rest = keys.reduce((m, k) => (Math.abs(k - goal) < Math.abs(m - goal) ? k : m), keys[0])
      if (Math.abs(rest - goal) <= 2.5) goal = rest
    }
    const d = goal - head
    if (Math.abs(d) > 0.01) head += d * ease
    else head = goal
    const a = Math.round(head)

    for (let k = 0; k <= WINDOW; k++) { decode(a + k); if (k < 10) decode(a - k) }
    if (!blobs[a]) for (let d = 1; d < count; d++) { const n = blobs[a - d] ? a - d : blobs[a + d] ? a + d : -1; if (n >= 0) { decode(n); break } }
    if (bitmaps.size > WINDOW * 3) for (const [i, b] of bitmaps) if (Math.abs(i - a) > WINDOW + 6 && i % 16) { b.close(); bitmaps.delete(i) }

    const key = `${a}`
    if (key !== lastKey || dirty) {
      const base = bitmaps.has(a) ? a : nearest(a)
      if (base >= 0) {
        paint(base)
      }
      lastKey = key; dirty = false
    }
    onFrame?.(head / (count - 1))
    raf = requestAnimationFrame(tick)
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const nw = Math.round(canvas.clientWidth * dpr), nh = Math.round(canvas.clientHeight * dpr)
    if (nw === w && nh === h) return
    w = canvas.width = nw; h = canvas.height = nh
    ctx.imageSmoothingQuality = 'high'; dirty = true
  }
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize()
  for (let i = 0; i < 6; i++) worker()

  return {
    set(p) { target = Math.min(1, Math.max(0, p)) },
    jump(p) { this.set(p); head = target * (count - 1); dirty = true },
    play() { if (!running) { running = true; raf = requestAnimationFrame(tick) } },
    pause() { running = false; cancelAnimationFrame(raf) },
    destroy() { dead = true; this.pause(); ro.disconnect(); bitmaps.forEach((b) => b.close()); bitmaps.clear() },
  }
}
