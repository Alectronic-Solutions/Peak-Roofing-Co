/*
  Plays a rendered 3D scene by position instead of by time. The pictures were made in Blender, one per step.
  `to(0..count-1)` glides to a picture. In-between positions mix the two nearest, so movement stays smooth.
  The first picture is an ordinary <img> under the canvas, so the page looks right before this runs.
  The rest load after the page has finished, coarse steps first. Reduced motion and data saver only fetch
  the pictures that are asked for.
*/
export type FramePlayer = { to: (n: number, jump?: boolean) => void; stop: () => void }

export function framePlayer(canvas: HTMLCanvasElement, url: (n: number) => string, count: number, glide = 0.2): FramePlayer {
  const ctx = canvas.getContext('2d')
  const got: (HTMLImageElement | undefined)[] = []
  const asked = new Set<number>()
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const lean = still || !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
  let at = -1
  let goal = 0
  let raf = 0
  let drawn = ''
  let dead = false

  function load(n: number) {
    if (n < 0 || n >= count || asked.has(n)) return Promise.resolve()
    asked.add(n)
    const im = new Image()
    im.decoding = 'async'
    im.src = url(n)
    return im.decode().then(() => { got[n] = im; wake() }, () => { asked.delete(n) })
  }
  function near(n: number) {
    for (let d = 0; d < count; d++) {
      if (got[n - d]) return n - d
      if (got[n + d]) return n + d
    }
    return -1
  }
  function draw() {
    raf = 0
    if (dead || !ctx) return
    const d = goal - at
    at = still || at < 0 || Math.abs(d) < 0.02 ? goal : at + d * glide
    let a = Math.floor(at)
    let b = Math.ceil(at)
    let t = at - a
    if (!got[a] || !got[b]) { a = b = near(Math.round(at)); t = 0 }
    const key = `${a} ${t.toFixed(2)}`
    if (a >= 0 && key !== drawn) {
      const A = got[a]!
      if (canvas.width !== A.naturalWidth) { canvas.width = A.naturalWidth; canvas.height = A.naturalHeight }
      ctx.globalCompositeOperation = 'source-over'
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.globalAlpha = 1 - t
      ctx.drawImage(A, 0, 0)
      if (t > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = t; ctx.drawImage(got[b]!, 0, 0) }
      drawn = key
      canvas.dataset.on = 'true'
    }
    if (at !== goal) wake()
  }
  function wake() { if (!raf && !dead) raf = requestAnimationFrame(draw) }

  async function loadAll() {
    const order: number[] = []
    for (const step of [8, 4, 2, 1]) for (let n = 0; n < count; n += step) if (!order.includes(n)) order.push(n)
    order.sort((x, y) => (x % 8 ? 1 : 0) - (y % 8 ? 1 : 0))
    while (order.length && !dead) await Promise.all(order.splice(0, 4).map(load))
  }
  const begin = () => { if (!lean && !dead) loadAll() }
  if (document.readyState === 'complete') setTimeout(begin, 150)
  else window.addEventListener('load', begin, { once: true })

  return {
    to(n, jump) {
      goal = Math.max(0, Math.min(count - 1, still ? Math.round(n) : n))
      if (jump || at < 0) at = goal
      if (lean) { load(Math.floor(goal)); load(Math.ceil(goal)) }
      wake()
    },
    stop() { dead = true; cancelAnimationFrame(raf); window.removeEventListener('load', begin) },
  }
}
