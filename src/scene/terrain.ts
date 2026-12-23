// Project a sampled height field onto the canvas. Ground coordinates are shared
// by the contours, the three transmitters, and the illustrative receiver path.
type Point = [number, number]
const tau = 2 * Math.PI
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const ease = (t: number) => t * t * (3 - 2 * t)
const cap = (t: number) => Math.min(1, Math.max(0, t))
function hill(x: number, y: number) {
  const wave = (a: number, b: number, c: number) => Math.exp(-((x - a) ** 2 + (y - b) ** 2) / c)
  const range =
    0.63 * wave(0.19, -0.39, 0.145) +
    0.44 * wave(-0.62, -0.36, 0.14) +
    0.45 * wave(0.91, -0.19, 0.22) +
    0.49 * wave(0.6, 0.68, 0.12) +
    0.42 * wave(-0.92, 0.46, 0.18) +
    0.2 * wave(-1.58, -0.29, 0.35)
  const fold =
    0.47 * Math.sin(11 * x + 7 * y) +
    0.32 * Math.cos(13 * y - 1.7 * Math.sin(x * 9)) +
    0.14 * Math.sin(27 * x - 7 * y) +
    0.07 * Math.sin(65 * y + 33 * x) +
    0.03 * Math.cos(121 * x - 9 * y)
  return range * (0.79 + fold * 0.255) + 0.022 * Math.sin(x * 6 + y * 4)
}
const sites: Point[] = [
  [-0.53, 0.03],
  [0.18, -0.32],
  [0.46, 0.35],
]
const hue = (rgb: number[], day: number[], t: number, a = 1) =>
  'rgba(' + rgb.map((v, i) => Math.round(mix(v, day[i], t))).join(',') + ',' + a + ')'
const frac = (n: number) => n - Math.floor(n)
export function terrain(canvas: HTMLCanvasElement) {
  const display = canvas.getContext('2d', { alpha: false })!
  let lastTime = -1,
    lastDay = -1,
    lastT = -1
  const layer = document.createElement('canvas')
  const paper = layer.getContext('2d', { alpha: false })!
  let previous = ''
  const rows = 152,
    cols = 372
  const xx = new Float32Array(cols + 1),
    yy = new Float32Array(cols + 1)
  const landscape = new Float32Array((rows + 1) * (cols + 1))
  const brightness = new Float32Array(landscape.length)
  const spacing = 4.55 / cols
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i <= cols; i++) {
      const u = -2.7 + i * spacing,
        v = -1.08 + j * 0.012
      const at = j * (cols + 1) + i
      landscape[at] = hill(u, v)
      brightness[at] = cap(
        0.54 +
          4.5 * (hill(u - 0.022, v - 0.019) - landscape[at]) +
          Math.sin(i * 31 + j * 24) * 0.07,
      )
    }
  return (progress: number, day: number, mx: number, my: number, _size: number, clock: number) => {
    const w = canvas.offsetWidth,
      h = canvas.offsetHeight
    if (
      clock - lastTime < 1 / 32 &&
      clock !== 0 &&
      lastT === progress &&
      lastDay === day &&
      (day === 1 || day === 0) &&
      canvas.width === Math.round(w * Math.min(devicePixelRatio, 1.65)) &&
      canvas.height === Math.round(h * Math.min(devicePixelRatio, 1.65))
    )
      return
    const moving = lastT !== progress
    lastTime = clock
    lastDay = day
    lastT = progress
    const mobile = w < 740 || w < h * 0.92
    const dpr = Math.min(devicePixelRatio, 1.65)
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
    }
    display.setTransform(dpr, 0, 0, dpr, 0, 0)
    const t = ease(progress)
    const ink = hue([220, 237, 230], [17, 48, 49], day),
      lime = hue([211, 243, 128], [158, 54, 8], day)
    const ocean = hue([5, 13, 16], [221, 233, 233], day)
    let ctx = display
    const cx = w * ((mobile ? 0.538 : 0.723) + (mobile ? -0.035 : 0.009) * t + mx * 0.018)
    const cy = h * ((mobile ? 0.492 : 0.61) - (mobile ? 0.051 : 0.085) * t + my * 0.018)
    const scale =
      (mobile ? Math.min(w * 0.62, h * 0.262) : Math.min(w * 0.412, h * 0.68)) *
      (1 - 0.38 * t + 0.15 * Math.sin(t * Math.PI))
    const angle = 0.052 + 0.38 * Math.sin(t * Math.PI) + t * 0.07 + mx * 0.036
    const cos = Math.cos(angle),
      sin = Math.sin(angle)
    const pitch = 0.46 + 0.54 * t + my * 0.05 * (1 - t)
    const base = 0.67 * (1 - t)
    function project(x: number, y: number, z: number): Point {
      const u = x * cos - y * sin,
        v = x * sin + y * cos
      const perspective = 1 / (1 - v * 0.21 * (1 - t))
      return [cx + u * scale * perspective, cy + (v * pitch - z * base) * scale * perspective]
    }
    const darken = (x: number, y: number, a: number, b: number, stops: number[]) => {
      const g = ctx.createLinearGradient(x, y, a, b)
      stops.forEach((n, i) =>
        g.addColorStop(i / (stops.length - 1), hue([5, 13, 16], [221, 233, 233], day, n)),
      )
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
    }
    const view = [
      w,
      h,
      Math.round(100 * day),
      Math.round(cx),
      Math.round(cy),
      Math.round(t * 1000),
      Math.round(pitch * 300),
      moving,
      dpr,
    ].join(',')
    if (view !== previous) {
      previous = view
      if (layer.width !== canvas.width || layer.height !== canvas.height) {
        layer.width = canvas.width
        layer.height = canvas.height
      }
      ctx = paper
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = ocean
      ctx.fillRect(0, 0, w, h)
      const aerial = ctx.createRadialGradient(cx, cy - scale * 0.35, 0, cx, cy, scale * 1.29)
      aerial.addColorStop(0, hue([32, 77, 83], [159, 195, 198], day, 0.65))
      aerial.addColorStop(0.52, hue([16, 46, 48], [189, 210, 210], day, 0.43))
      aerial.addColorStop(1, ocean)
      ctx.fillStyle = aerial
      ctx.fillRect(0, 0, w, h)
      // Sparse sky references for the orbit.
      ctx.fillStyle = ink
      for (let j = 0; j < 310; j++) {
        ctx.globalAlpha = frac(Math.sin(36.2 * j) * 327.511) * 0.52 * (1 - t)
        const x = frac(Math.sin(j * 0.97) * 549.33),
          y = frac(Math.cos(j * 0.5) * 242.27)
        ctx.fillRect(x * w + mx * y * 12, y * h * 0.77 + my * x * 8, 1.15, 1.15)
      }
      ctx.globalAlpha = 1
      const shades = Array.from({ length: 24 }, (_, i) =>
        hue([92, 200, 207], [19, 82, 89], day, i / 25),
      )
      const elevations = Array.from({ length: 20 }, (_, i) =>
        hue([163, 228, 224], [18, 80, 76], day, (i + 1) / 22),
      )
      const [far, near] = mobile ? [0.04, 0.78] : [0.09, 0.94]
      // Rows occlude distant ridges. A second rhythm of larger samples picks up the light.
      const first = mobile ? 75 : 0
      for (let j = 0; j <= rows; j++) {
        const v = -1.08 + j * 0.012
        const f = cap(j / 40) * (0.98 - 0.63 * t)
        ctx.beginPath()
        for (let i = first; i <= cols; i++) {
          const k = j * (cols + 1) + i
          const [x, y] = project(-2.7 + i * spacing, v, landscape[k])
          xx[i] = x
          yy[i] = y
          ctx.lineTo(x, y)
        }
        if (j % 3 === 0 && t < 0.87) {
          ctx.lineTo(xx[cols], h * 1.35)
          ctx.lineTo(xx[first], h * 1.35)
          ctx.fillStyle = hue([6, 17, 20], [213, 229, 228], day, 0.48 * f)
          ctx.fill()
        }
        ctx.lineWidth = j % 9 === 0 ? 1.12 : 0.65
        ctx.strokeStyle = shades[Math.floor((j % 9 === 0 ? 10 : 4) * f)]
        ctx.stroke()
        for (let i = first; i <= cols; i += moving && mobile ? 2 : 1) {
          const x = xx[i],
            y = yy[i]
          if (x < 0 || x > w || y < 0 || y > h) continue
          const k = j * (cols + 1) + i
          const density = cap((x / w - far) / (near - far))
          const lit =
            (0.35 + brightness[k] * 0.84 + landscape[k] * 0.47) * f * (0.46 + density * 0.65)
          const dot = (j % 4 === 0 && i % 4 === 0 ? 1.86 : 1.04) * (0.66 + j / 232)
          ctx.fillStyle = elevations[Math.min(19, Math.floor(lit * 18))]
          ctx.fillRect(x, y, dot, dot)
        }
      }
      // Soften the limits of the terrain and keep the editorial margin quiet.
      if (!mobile) darken(0, 0, w, 0, [0.96, 0.84, 0.19, 0, 0])
      darken(
        0,
        0,
        0,
        h,
        mobile ? [0.97, 0.16, 0.05, mix(0.32, 0.97, t), 0.99] : [0.94, 0.1, 0, 0.24, 0.96],
      )
    }
    ctx = display
    ctx.drawImage(layer, 0, 0, w, h)
    function line(path: Point[], color: string, width = 1, dash: number[] = []) {
      ctx.beginPath()
      for (const [x, y] of path) ctx.lineTo(x, y)
      ctx.lineWidth = width
      ctx.strokeStyle = color
      ctx.setLineDash(dash)
      ctx.stroke()
      ctx.setLineDash([])
    }
    function circle(x: number, y: number, r: number, fill: string) {
      ctx.beginPath()
      ctx.arc(x, y, r, 0, tau)
      ctx.fillStyle = fill
      ctx.fill()
    }
    const rover: Point = [
      -0.056 + 0.08 * Math.sin(clock * 0.45),
      0.107 + Math.cos(clock * 0.43) * 0.085,
    ]
    const receiver = project(...rover, hill(...rover))
    const map = cap((t - 0.35) * 1.65)
    const k = mobile ? 0.71 : 1
    if (map > 0) {
      ctx.globalAlpha = map * 0.6
      for (let i = -8; i <= 8; i++)
        for (let j = -8; j <= 8; j++) {
          const [x, y] = project(i * 0.1, j * 0.1, 0)
          ctx.fillStyle = ink
          ctx.fillRect(x, y, 1.5, 1.5)
        }
      ctx.globalAlpha = 1
    }
    sites.forEach(([u, v], j) => {
      const [x, y] = project(u, v, hill(u, v))
      const height = (1 - map) * (j === 1 ? 0.134 : 0.078) * scale + 7
      const radius = Math.hypot(rover[0] - u, rover[1] - v)
      const tip: Point = [x, y - height]
      const waves = map > 0.95 ? 1 : 3
      for (let q = 0; q < waves; q++) {
        const f = frac(clock * 0.22 + q / 3 + j * 0.087)
        const r = mix(0.027 + f * 0.49, radius, map)
        const path: Point[] = []
        for (let i = 0; i <= 130; i++) {
          const a = (i * tau) / 130,
            xx = u + r * Math.cos(a),
            yy = v + r * Math.sin(a)
          path.push(project(xx, yy, hill(xx, yy)))
        }
        ctx.globalAlpha = mix(0.95 * (1 - f) ** 1.15, 0.85, map)
        line(path, lime, map > 0.9 ? 1.45 : 1.15)
      }
      ctx.globalAlpha = 0.76
      line([tip, receiver], lime, 0.95, [3, 5])
      ctx.globalAlpha = 1
      const post = 3 + height * 0.052
      line([[x - post, y], tip, [x + post, y]], ink, 1.4)
      line([[x, y], tip], lime, 0.9)
      for (let i = 1; i < 7; i++) {
        const a = i / 7,
          b = (i + 1) / 7
        line(
          [
            [x - post * a, y - height * (1 - a)],
            [x + post * b, y - height * (1 - b)],
          ],
          ink,
          0.7,
        )
      }
      circle(x, y, 4 * k, lime)
      ctx.shadowColor = lime
      ctx.shadowBlur = 16
      circle(...tip, 3.6 * k, lime)
      ctx.shadowBlur = 0
      ctx.strokeStyle = lime
      ctx.lineWidth = 0.9
      ctx.beginPath()
      ctx.arc(...tip, 8 * k, 0, tau)
      ctx.stroke()
      ctx.fillStyle = ink
      ctx.font = (mobile ? 10 : 12) + 'px monospace'
      ctx.fillText('B0' + (j + 1), x + (x > w * 0.9 ? -36 : 12) * k, y - height - 8 * k)
    })
    if (t > 0.4 || !mobile) {
      ctx.globalAlpha = mobile ? cap((t - 0.4) * 4) : 1
      if (mobile) {
        darken(0, h * 0.59, 0, h * 0.69, [0, 0.85, 0.98])
        darken(0, h * 0.21, 0, h * 0.31, [0.99, 0.5, 0])
      } else darken(w * 0.36, 0, w * 0.5, 0, [0.99, 0.74, 0])
      ctx.globalAlpha = 1
    }
    const [rx, ry] = receiver
    ctx.shadowColor = lime
    ctx.shadowBlur = 15
    circle(rx, ry, 6 * k, lime)
    ctx.shadowBlur = 0
    if (t < 0.7) {
      // A miniature two-wheel signal rover. The chassis follows the moving receiver.
      ctx.save()
      ctx.translate(rx, ry)
      ctx.rotate(0.25)
      ctx.scale(k, k)
      ctx.fillStyle = ink
      ctx.fillRect(-12, -9, 24, 12)
      for (const i of [-1, 1]) {
        ctx.fillStyle = ocean
        ctx.fillRect(i * 11 - 3, -9, 6, 14)
        ctx.fillStyle = lime
        ctx.fillRect(i * 11 - 2, -8, 4, 10)
      }
      ctx.fillStyle = lime
      ctx.fillRect(-8, -14, 16, 12)
      ctx.fillStyle = ocean
      ctx.fillRect(-6, -11, 12, 5)
      ctx.fillStyle = lime
      ctx.fillRect(-4, -10, 2, 2)
      ctx.fillRect(2, -10, 2, 2)
      ctx.restore()
    } else {
      line(
        [
          [rx - 10, ry],
          [rx + 10, ry],
        ],
        ink,
      )
      line(
        [
          [rx, ry - 10],
          [rx, ry + 10],
        ],
        ink,
      )
      ctx.fillStyle = ink
      ctx.font = (mobile ? 10 : 12) + 'px monospace'
      ctx.fillText('BOT', rx + 14, ry - 8)
    }
  }
}
