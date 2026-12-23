import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

export function optic(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.03
  const scene = new T.Scene()
  const pmrem = new T.PMREMGenerator(renderer)
  const studio = new RoomEnvironment()
  const lighting = pmrem.fromScene(studio, 0.025)
  scene.environment = lighting.texture
  studio.dispose()
  pmrem.dispose()
  const camera = new T.PerspectiveCamera(27, 1, 0.1, 70)
  const rig = new T.Group()
  scene.add(rig)
  const key = new T.DirectionalLight(0xfff4dc, 2.15)
  key.position.set(-3, 5, 5)
  const rim = new T.DirectionalLight(0xffffff, 2.7)
  rim.position.set(1, 4, -4)
  const low = new T.DirectionalLight(0xff5820, 0)
  low.position.set(-1, -1, 1)
  scene.add(key, rim, low)
  function finish(color: number, metalness = 0.2, roughness = 0.45) {
    return new T.MeshStandardMaterial({ color, metalness, roughness })
  }
  const shell = finish(0x7eaeca, 0.27, 0.35),
    enamel = finish(0xe4dfd3, 0.23, 0.35),
    titanium = finish(0x999c9a, 0.83, 0.23),
    steel = finish(0xe1e4e3, 0.96, 0.17),
    charcoal = finish(0x252727, 0.42, 0.45),
    rubber = finish(0x101111, 0.02, 0.65),
    black = finish(0x040607, 0.32, 0.31),
    paint = finish(0xe93904, 0.32, 0.31),
    brass = finish(0xc18e48, 0.85, 0.26),
    board = finish(0x22362d, 0.22, 0.52)
  paint.emissive.set(0xe43200)
  paint.emissiveIntensity = 0.12
  const lamp = finish(0xff6622)
  lamp.emissive.set(0xff3e00)
  lamp.emissiveIntensity = 1.7
  function group(root: T.Group, x = 0, y = 0, z = 0) {
    const g = new T.Group()
    root.add(g)
    g.position.set(x, y, z)
    return g
  }
  const head = group(rig)
  const aerial = group(head, -0.82, 0.975, -0.32)
  const main = group(head),
    front = group(head),
    back = group(head),
    foot = group(rig),
    chip = group(head),
    eye = group(head)
  function add(g: T.Group, geo: T.BufferGeometry, m: T.Material, x = 0, y = 0, z = 0) {
    const mesh = new T.Mesh(geo, m)
    mesh.position.set(x, y, z)
    g.add(mesh)
    return mesh
  }
  function block(
    g: T.Group,
    m: T.Material,
    w: number,
    h: number,
    d: number,
    r: number,
    x = 0,
    y = 0,
    z = 0,
  ) {
    return add(g, new RoundedBoxGeometry(w, h, d, r > 0.18 ? 6 : 2, r), m, x, y, z)
  }
  function barrel(
    g: T.Group,
    m: T.Material,
    r: number,
    d: number,
    x: number,
    y: number,
    z: number,
    n = 64,
  ) {
    const mesh = add(g, new T.CylinderGeometry(r, r, d, n), m, x, y, z)
    mesh.rotation.x = Math.PI / 2
    return mesh
  }
  function ring(g: T.Group, m: T.Material, r: number, s: number, x: number, y: number, z: number) {
    return add(g, new T.TorusGeometry(r, s, 12, 96), m, x, y, z)
  }
  function cord(g: T.Group, m: T.Material, r: number, points: number[][]) {
    const line = new T.CatmullRomCurve3(points.map(([x, y, z]) => new T.Vector3(x, y, z)))
    add(g, new T.TubeGeometry(line, 60, r, 12, false), m)
  }
  function label(
    g: T.Group,
    text: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    ink = '#232323',
  ) {
    const c = document.createElement('canvas')
    c.width = 768
    c.height = 128
    const pen = c.getContext('2d')!
    pen.fillStyle = ink
    pen.font = 'bold 99px Arial'
    pen.textAlign = 'center'
    pen.textBaseline = 'middle'
    pen.scale(744 / pen.measureText(text).width, 1)
    pen.fillText(text, 384 / (744 / pen.measureText(text).width), 68)
    const map = new T.CanvasTexture(c)
    map.colorSpace = T.SRGBColorSpace
    map.anisotropy = 4
    const mat = new T.MeshBasicMaterial({
      map,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    })
    return add(g, new T.PlaneGeometry(w, h), mat, x, y, z)
  }
  function bolt(g: T.Group, x: number, y: number, z: number, r = 0.05) {
    barrel(g, rubber, r * 1.2, 0.014, x, y, z)
    barrel(g, titanium, r, 0.023, x, y, z + 0.005)
    barrel(g, rubber, r * 0.52, 0.012, x, y, z + 0.015, 6)
  }
  // Die-cast body, peripheral seam, gasket and removable optical plate.
  block(main, shell, 2.68, 2.04, 1.56, 0.35)
  block(main, charcoal, 2.62, 2.0, 0.089, 0.04, 0, 0, 0.33).scale.set(0.967, 0.96, 1)
  block(main, rubber, 2.6, 1.98, 0.72, 0.3, 0, 0, 0.485)
  block(front, shell, 2.69, 2.05, 0.67, 0.32, 0, 0, 0.556)
  block(front, rubber, 2.42, 1.76, 0.11, 0.055, 0, 0, 0.872)
  block(front, enamel, 2.399, 1.74, 0.105, 0.05, 0, 0, 0.892)
  for (const i of [-1, 1]) for (const j of [-1, 1]) bolt(front, i * 1.07, j * 0.735, 0.945, 0.047)
  // Side handwheel, telemetry connector and milled heat sink.
  for (const side of [-1, 1]) {
    const wheel = group(main, side * 1.307, 0.02, -0.019)
    wheel.rotation.y = (side * Math.PI) / 2
    barrel(wheel, rubber, 0.63, 0.12, 0, 0, 0)
    barrel(wheel, titanium, 0.57, 0.17, 0, 0, 0.09)
    barrel(wheel, paint, 0.532, 0.2, 0, 0, 0.2)
    for (let i = 0; i < 48; i++) {
      const a = (i * Math.PI) / 24
      const ridge = block(
        wheel,
        paint,
        0.033,
        0.04,
        0.16,
        0.008,
        0.534 * Math.sin(a),
        0.534 * Math.cos(a),
        0.195,
      )
      ridge.rotation.z = -a
    }
    barrel(wheel, charcoal, 0.433, 0.035, 0, 0, 0.308)
    ring(wheel, steel, 0.377, 0.014, 0, 0, 0.329)
    barrel(wheel, black, 0.298, 0.04, 0, 0, 0.32)
    barrel(wheel, titanium, 0.191, 0.07, 0, 0, 0.34, 8)
    bolt(wheel, 0, 0, 0.371, 0.088)
    for (let i = 0; i < 6; i++)
      bolt(wheel, 0.34 * Math.cos(i * 1.047), 0.34 * Math.sin(i * 1.047), 0.335, 0.024)
  }
  block(back, rubber, 2.41, 1.91, 0.53, 0.23, 0, 0, -0.65)
  block(back, titanium, 2.33, 1.82, 0.52, 0.2, 0, 0, -0.76)
  for (let i = 0; i < 16; i++)
    block(back, charcoal, 0.059, 1.37, 0.24, 0.027, -0.91 + i * 0.121, 0, -1.08)
  block(chip, board, 2.01, 1.39, 0.094, 0.046, 0, 0, -0.825)
  block(chip, charcoal, 0.92, 0.98, 0.09, 0.04, 0, 0, -0.91)
  for (let i = 0; i < 16; i++)
    block(chip, brass, 0.06, 0.16, 0.025, 0.01, -0.82 + i * 0.107, -0.55, -0.885)
  // Copper bus and controller on the front of the board.
  block(chip, black, 0.74, 0.69, 0.058, 0.024, -0.13, 0, -0.757)
  label(chip, 'JP   /   01', -0.13, 0, -0.725, 0.46, 0.082, '#eeeeec')
  for (let i = 0; i < 11; i++) {
    for (const sign of [-1, 1]) {
      block(chip, brass, 0.36, 0.017, 0.012, 0.004, -0.13 + sign * 0.54, -0.27 + i * 0.054, -0.765)
      block(chip, steel, 0.024, 0.16, 0.019, 0.003, -0.42 + i * 0.056, 0.39 * sign, -0.763)
    }
  }
  for (let j = 0; j < 4; j++)
    block(chip, charcoal, 0.16, 0.23, 0.054, 0.01, 0.759, -0.47 + 0.31 * j, -0.754)
  // External power jumper with strain relief boots.
  cord(back, paint, 0.062, [
    [1.04, -0.36, -0.83],
    [1.58, -0.52, -0.95],
    [1.87, 0.02, -1.09],
    [1.79, 0.78, -1.05],
    [1.25, 1.09, -0.84],
    [0.88, 0.95, -0.64],
    [0.8, 0.74, -0.54],
  ])
  for (const i of [-1, 1]) {
    const pin = i < 0 ? group(aerial) : group(main, 0.82 * i, 0.975, -0.32)
    pin.rotation.x = -Math.PI / 2
    barrel(pin, charcoal, 0.158, 0.11, 0, 0, 0)
    barrel(pin, steel, 0.116, 0.098, 0, 0, 0.083, 8)
    if (i < 0) {
      barrel(pin, charcoal, 0.071, 0.21, 0, 0, 0.22)
      barrel(pin, steel, 0.034, 0.63, 0, 0, 0.58)
      barrel(pin, charcoal, 0.022, 0.45, 0, 0, 1.09)
      barrel(pin, lamp, 0.06, 0.14, 0, 0, 1.29)
    } else barrel(pin, rubber, 0.088, 0.16, 0, 0, 0.16)
  }
  for (let i = 0; i < 8; i++)
    block(main, charcoal, 0.041, 0.024, 0.48, 0.01, -0.33 + 0.095 * i, 1.02, -0.145)
  // Lens mount, knurled focus ring, aperture and coated glass.
  const lens = group(eye, -0.223, 0.004, 0.943)
  barrel(lens, rubber, 0.792, 0.045, 0, 0, 0)
  barrel(lens, titanium, 0.754, 0.105, 0, 0, 0.07)
  ring(lens, steel, 0.735, 0.019, 0, 0, 0.121)
  barrel(lens, charcoal, 0.706, 0.24, 0, 0, 0.218)
  ring(lens, paint, 0.692, 0.023, 0, 0, 0.159)
  for (let i = 0; i < 90; i++) {
    const a = (i * Math.PI) / 45
    block(
      lens,
      charcoal,
      0.021,
      0.035,
      0.132,
      0.006,
      0.703 * Math.sin(a),
      0.703 * Math.cos(a),
      0.261,
    ).rotation.z = -a
  }
  barrel(lens, rubber, 0.681, 0.041, 0, 0, 0.339)
  ring(lens, titanium, 0.661, 0.011, 0, 0, 0.357)
  barrel(lens, black, 0.56, 0.025, 0, 0, 0.36)
  for (let i = 0; i < 6; i++)
    ring(lens, i === 3 ? titanium : charcoal, 0.549 - 0.019 * i, 0.008, 0, 0, 0.37)
  const glass = finish(0x102438, 0.62, 0.09)
  const convex = add(lens, new T.SphereGeometry(0.45, 64, 42), glass, 0, 0, 0.361)
  convex.scale.z = 0.35
  ring(lens, black, 0.446, 0.026, 0, 0, 0.375)
  for (const side of [-1, 1])
    label(
      lens,
      side > 0 ? 'O P T I C     /    0 1' : 'J P    •    S Y S T E M S',
      0,
      side * 0.606,
      0.364,
      0.384,
      0.046,
      '#d5d5cc',
    )
  // Front face diagnostics.
  label(front, 'JP—01', 0.812, 0.563, 0.948, 0.403, 0.105)
  label(front, 'OBSERVER', 0.807, 0.445, 0.948, 0.386, 0.075)
  block(front, rubber, 0.4, 0.166, 0.036, 0.017, 0.806, 0.205, 0.961)
  for (let i = 0; i < 3; i++)
    barrel(front, i === 0 ? lamp : titanium, 0.039, 0.02, 0.7 + 0.108 * i, 0.205, 0.983)
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 6; j++)
      barrel(front, black, 0.021, 0.011, 0.65 + i * 0.079, -0.117 - 0.078 * j, 0.946, 12)
  block(front, paint, 0.236, 0.074, 0.012, 0.005, 0.805, -0.677, 0.946)
  // Dual lower stabilizers on articulated pivots.
  block(foot, charcoal, 1.96, 0.32, 0.94, 0.15, 0, -1.05, -0.04)
  for (let i of [-1, 1]) {
    const pod = group(foot, 0.786 * i, -1.14, 0)
    pod.rotation.z = i * 0.045
    barrel(pod, black, 0.308, 0.864, 0, 0, 0)
    barrel(pod, titanium, 0.242, 0.092, 0, 0, 0.452)
    bolt(pod, 0, 0, 0.501, 0.13)
    block(pod, charcoal, 0.375, 0.52, 0.5, 0.084, 0, -0.22, 0)
    block(pod, paint, 0.58, 0.373, 0.97, 0.128, 0, -0.501, 0.107)
    block(pod, rubber, 0.56, 0.17, 0.93, 0.062, 0, -0.68, 0.106)
    for (let j = 0; j < 3; j++)
      block(pod, charcoal, 0.053, 0.122, 0.02, 0.01, -0.1 + 0.1 * j, -0.51, 0.589)
  }
  // Physical turntable. Keep markings attached to the rotating dial.
  const base = new T.Group()
  scene.add(base)
  base.position.y = -1.918
  const slate = finish(0x415561, 0.58, 0.4),
    mint = finish(0xa4b79f, 0.16, 0.6)
  function disc(mat: T.Material, r: number, y: number, h: number) {
    add(base, new T.CylinderGeometry(r, r, h, 120), mat, 0, y, 0)
  }
  disc(slate, 2.25, -0.158, 0.095)
  disc(rubber, 2.17, -0.104, 0.048)
  disc(enamel, 2.235, -0.063, 0.07)
  disc(mint, 2.19, -0.018, 0.03)
  disc(enamel, 1.73, -0.005, 0.01)
  for (const r of [1.73, 1.77, 2.17, 2.2]) {
    ring(base, r > 2 ? steel : slate, r, 0.009, 0, 0, 0).rotation.x = Math.PI / 2
  }
  for (let i = 0; i < 120; i++) {
    const angle = (i * Math.PI) / 60,
      major = i % 10 === 0
    const tab = add(
      base,
      new T.BoxGeometry(major ? 0.056 : 0.016, 0.009, major ? 0.244 : 0.108),
      major ? paint : slate,
      2 * Math.sin(angle),
      0.003,
      2 * Math.cos(angle),
    )
    tab.rotation.y = angle
    if (major) {
      const band = add(
        base,
        new T.BoxGeometry(0.32, 0.047, 0.015),
        i % 30 ? slate : paint,
        2.236 * Math.sin(angle),
        -0.066,
        2.236 * Math.cos(angle),
      )
      band.rotation.y = angle
    }
  }
  const pen = document.createElement('canvas')
  pen.width = pen.height = 128
  const ctx = pen.getContext('2d')!
  const blur = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  blur.addColorStop(0, '#17191bee')
  blur.addColorStop(0.42, '#17191b96')
  blur.addColorStop(1, '#17191b00')
  ctx.fillStyle = blur
  ctx.fillRect(0, 0, 128, 128)
  const patch = new T.CanvasTexture(pen)
  const shade = new T.Group()
  scene.add(shade)
  function contact(x: number, z: number, w: number, h: number, a: number) {
    const m = new T.MeshBasicMaterial({
      transparent: true,
      opacity: a,
      map: patch,
      depthWrite: false,
    })
    const tile = add(shade, new T.PlaneGeometry(w, h), m, x, -1.902, z)
    tile.rotation.x = -Math.PI / 2
  }
  for (const sign of [-1, 1]) {
    contact(0.78 * sign, 0.11, 1.23, 1.74, 0.96)
    contact(0.78 * sign, 0.11, 0.88, 1.22, 0.92)
  }
  contact(0.18, -0.18, 3.96, 2.94, 0.63)
  // Optical glints and a blue iris visible through the focus stroke.
  const catchLight = new T.MeshBasicMaterial({ color: 0xdaf6ff })
  const iris = group(head, -0.223, 0.004, 1.46)
  ring(iris, finish(0x255776, 0.58, 0.33), 0.269, 0.01, 0, 0, -0.028)
  add(iris, new T.SphereGeometry(0.041, 14, 9), catchLight, -0.121, 0.122, -0.006)
  add(iris, new T.SphereGeometry(0.018, 12, 8), catchLight, -0.051, 0.163, -0.003)
  const v = new T.Vector3()
  let resolution = 0
  const blue = new T.Color(0x99b6cb)
  // Each moving subassembly keeps its own origin. Bake only its rigid details.
  for (const part of [main, front, back, foot, chip, eye, aerial, base]) {
    part.updateWorldMatrix(true, true)
    const inverse = part.matrixWorld.clone().invert()
    const buckets = new Map<T.Material, T.BufferGeometry[]>()
    part.traverse((mesh) => {
      if (!(mesh instanceof T.Mesh)) return
      const geo = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone()
      geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse, mesh.matrixWorld))
      const shapes = buckets.get(mesh.material) ?? []
      shapes.push(geo)
      buckets.set(mesh.material, shapes)
      mesh.geometry.dispose()
    })
    part.clear()
    buckets.forEach((shapes, m) => {
      part.add(new T.Mesh(mergeGeometries(shapes), m))
      shapes.forEach((g) => g.dispose())
    })
  }
  function dispose() {
    scene.traverse((mesh) => {
      if (mesh instanceof T.Mesh) {
        mesh.material.map?.dispose()
        mesh.material.dispose()
        mesh.geometry.dispose()
      }
    })
    lighting.dispose()
    renderer.dispose()
  }
  return {
    dispose,
    render(t: number, n: number, px: number, py: number, side: number, time = 0) {
      if (side !== resolution) {
        renderer.setSize(side, side, false)
        resolution = side
      }
      const ease = (a: number, b: number) => {
        const q = T.MathUtils.clamp((t - a) / (b - a), 0, 1)
        return q * q * (3 - 2 * q)
      }
      const u = Math.sin(t * Math.PI),
        flight = ease(0.03, 0.43),
        open = ease(0.09, 0.66),
        exit = ease(0.73, 1),
        idle = 1 - flight
      const bob = 0.032 * Math.sin(time * 1.8) * idle
      const focus =
        (Math.pow((1 + Math.sin(time * 1.45)) / 2, 6) * 0.105 + Math.abs(px) * 0.095) * idle
      const signal = canvas.closest<HTMLElement>('.observer')?.dataset.response
      const elapsed = (performance.now() - Number(signal || -10000)) / 1000
      const response = elapsed < 1.55 ? Math.sin((Math.PI * elapsed) / 1.55) ** 2 : 0
      const blink = [0.45, 0.86].some((t) => Math.abs(elapsed - t) < 0.09)
      px += (-0.94 - px) * response
      py += (-0.44 - py) * response
      const yaw = -0.39 + 0.28 * px
      rig.rotation.y = yaw
      head.rotation.order = 'YXZ'
      head.rotation.set(
        0.052 + py * 0.24 + u * 0.21,
        -1.41 * flight + exit * 0.38 + px * 0.18 + bob,
        -0.07 + 0.26 * flight + px * 0.09 + bob,
      )
      head.position.set(bob * 0.82, 0.042 + bob + 0.32 * flight, 0)
      aerial.rotation.z =
        0.13 * response * Math.sin(elapsed * 14) + -0.04 * idle + 0.14 * px + 3 * bob
      foot.position.y = -open * 0.58
      foot.rotation.x = -0.175 * open
      const retract = ease(0.025, 0.285)
      base.scale.setScalar(1 - 0.999 * retract)
      base.position.y = -1.918 + 0.44 * retract
      base.rotation.y = -0.32 + flight * 1.6
      base.visible = t < 0.285
      shade.rotation.y = yaw
      shade.visible = t < 0.27
      shade.scale.setScalar(1 - 0.999 * retract)
      camera.position.set(
        0.54 * u,
        2.41 + 2.4 * u,
        12.16 - 0.32 * Math.sin(2 * Math.PI * t) + 4.85 * open,
      )
      camera.lookAt(v.set(0, -0.144 + 0.42 * u, 0))
      front.position.z = open * 0.72
      eye.position.z = open * 2.14 + focus + 0.14 * response
      eye.rotation.z = t * 1.72
      iris.position.copy(eye.position)
      iris.position.x -= 0.223 * Math.cos(eye.rotation.z)
      iris.position.y += 0.004 - 0.223 * Math.sin(eye.rotation.z)
      iris.position.z += 1.46
      back.position.z = -open * 2.14
      chip.position.z = -open * 0.89
      chip.rotation.y = -exit * 0.24
      scene.environmentIntensity = 0.79 - 0.62 * n
      key.intensity = 1.53 - 1.21 * n
      rim.color.setRGB(1 - n * 0.64, 1 - n * 0.38, 1)
      rim.intensity = 2.45 + n * 3.5
      low.intensity = 0.14 + n * 0.92
      key.position.x = -4 + u * 4
      rim.position.x = 1 - 3 * t
      rim.color.lerp(blue, t * 0.48)
      lamp.emissiveIntensity = blink ? 9 : 1.15 + n + u * 0.7
      renderer.render(scene, camera)
    },
  }
}
