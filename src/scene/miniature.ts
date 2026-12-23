import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// All models share one turntable coordinate system. Y=0 is the work surface.
type G = T.Group
const tau = 2 * Math.PI
export function miniature(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(28, 1, 0.1, 40)
  const room = new RoomEnvironment(),
    pm = new T.PMREMGenerator(renderer)
  const env = pm.fromScene(room, 0.04)
  scene.environment = env.texture
  room.dispose()
  pm.dispose()
  const key = new T.DirectionalLight(0xfff2da, 2.1),
    rim = new T.DirectionalLight(0xbfdfff, 3)
  key.position.set(-4, 7, 4)
  rim.position.set(3, 4, -5)
  key.castShadow = true
  Object.assign(key.shadow.camera, { top: 3, bottom: -3, right: 3, left: -3, near: 0.5, far: 16 })
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.mapSize.set(512, 512)
  key.shadow.bias = -0.0004
  key.shadow.normalBias = 0.009
  const bulb = new T.PointLight(0xff9e4a, 1, 5)
  bulb.position.set(-1, 2, 1)
  const stage = new T.Group()
  scene.add(stage, key, rim, bulb)
  const paint = (color: number, metalness = 0.27, roughness = 0.36) =>
    new T.MeshStandardMaterial({ color, metalness, roughness })
  const blue = paint(0x79adca),
    ivory = paint(0xf6eed9),
    black = paint(0x141c24, 0.21, 0.52),
    steel = paint(0xb4c4cb, 0.86, 0.25),
    red = paint(0xf14815),
    green = paint(0x76a798),
    pine = paint(0x245653),
    gold = paint(0xe3aa55, 0.66),
    glass = paint(0x102434, 0.48, 0.14),
    lavender = paint(0xc2aacf),
    light = paint(0xffb95d),
    white = paint(0xf9fcff),
    rubber = paint(0x171719, 0.01, 0.7)
  light.emissive.set(0xff7626)
  white.emissive.set(0xb9eaff)
  white.emissiveIntensity = 0.55
  const materials = [
    blue,
    ivory,
    black,
    steel,
    red,
    green,
    pine,
    gold,
    glass,
    lavender,
    light,
    white,
    rubber,
  ]
  function group(parent: G, x = 0, y = 0, z = 0) {
    const g = new T.Group()
    g.position.set(x, y, z)
    parent.add(g)
    return g
  }
  function mesh(g: G, m: T.Material, geo: T.BufferGeometry, x: number, y: number, z: number) {
    const obj = new T.Mesh(geo, m)
    obj.position.set(x, y, z)
    obj.castShadow = obj.receiveShadow = true
    g.add(obj)
    return obj
  }
  const box = (
    g: G,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0.035,
  ) => mesh(g, m, new RoundedBoxGeometry(w, h, d, r > 0.08 ? 3 : 1, r), x, y, z)
  const cyl = (
    g: G,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    top = r,
    n = 40,
  ) => mesh(g, m, new T.CylinderGeometry(top, r, h, n), x, y, z)
  const ball = (g: G, m: T.Material, x: number, y: number, z: number, r: number) =>
    mesh(g, m, new T.SphereGeometry(r, 32, 20), x, y, z)
  function disc(g: G, m: T.Material, x: number, y: number, z: number, r: number, h: number) {
    const a = cyl(g, m, x, y, z, r, h)
    a.rotation.x = Math.PI / 2
    return a
  }
  function rod(g: G, m: T.Material, a: number[], b: number[], r: number) {
    const start = new T.Vector3(...a),
      end = new T.Vector3(...b),
      mid = start.clone().lerp(end, 0.5)
    const bar = cyl(g, m, mid.x, mid.y, mid.z, r, start.distanceTo(end), r, 12)
    bar.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), end.sub(start).normalize())
  }
  function dial(g: G, m: T.Material, x: number, y: number, z: number, r: number) {
    disc(g, black, x, y, z, r, 0.12)
    disc(g, m, x, y, z + 0.078, r * 0.85, 0.06)
    disc(g, glass, x, y, z + 0.115, r * 0.6, 0.03)
    disc(g, white, x - r * 0.18, y + r * 0.2, z + 0.14, 0.12 * r, 0.01)
  }
  function pal(g: G, x: number, y: number, z: number) {
    const a = group(g, x, y, z)
    box(a, blue, 0, 0.35, 0, 0.76, 0.5, 0.41, 0.1)
    box(a, ivory, 0, 0.35, 0.19, 0.7, 0.43, 0.08)
    dial(a, steel, -0.072, 0.35, 0.25, 0.198)
    for (const j of [-1, 1]) {
      box(a, red, 0.19 * j, 0.045, 0.04, 0.175, 0.09, 0.24)
      disc(a, j > 0 ? light : red, 0.22, 0.37 + j * 0.06, 0.23, 0.036, 0.043)
    }
    rod(a, steel, [-0.24, 0.48, 0], [-0.28, 0.8, 0], 0.018)
    ball(a, red, -0.28, 0.8, 0, 0.05)
    return a
  }
  function tower(g: G, x: number, z: number, s: number) {
    cyl(g, black, x, 0.18 * s, z, 0.045 * s, 0.36 * s)
    for (let i = 0; i < 3; i++)
      cyl(
        g,
        i === 1 ? pine : green,
        x,
        (0.36 + i * 0.19) * s,
        z,
        (0.26 - i * 0.035) * s,
        0.52 * s,
        0,
        9,
      )
  }
  // Merge rigid siblings only. Articulated pivots stay independent.
  function batch(g: G) {
    const buckets = new Map<T.Material, T.Mesh[]>()
    for (const o of g.children) {
      if (o instanceof T.Group) batch(o)
      if (!(o instanceof T.Mesh)) continue
      if (!buckets.has(o.material)) buckets.set(o.material, [])
      buckets.get(o.material)!.push(o)
    }
    buckets.forEach((items, m) => {
      if (items.length < 2) return
      const parts = items.map((o) => {
        o.updateMatrix()
        const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry
        geo.applyMatrix4(o.matrix)
        g.remove(o)
        o.geometry.dispose()
        return geo
      })
      mesh(g, m, mergeGeometries(parts), 0, 0, 0)
      parts.forEach((part) => part.dispose())
    })
  }
  function clear() {
    stage.traverse((o) => {
      if (o instanceof T.Mesh) o.geometry.dispose()
    })
    stage.clear()
  }
  let pose = -1,
    start = -1
  const motions: ((t: number, x: number, y: number) => void)[] = []
  let screen: G | undefined,
    art: HTMLElement | null = null
  const mvp = new T.Matrix4(),
    screenScale = new T.Matrix4().makeScale(1.64 / 360, -1.11 / 240, 1)
  // Transform a 360 × 240 drawing on the glass through the same lens as the TV cabinet.
  function projectScreen() {
    if (!screen || !art) return
    const half = canvas.clientWidth / 2
    mvp
      .multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
      .multiply(screen.matrixWorld)
      .multiply(screenScale)
    const values = mvp.elements.map((v, i) =>
      i % 4 === 0 ? v * half : i % 4 === 1 ? -v * half : i % 4 === 2 ? 0 : v,
    )
    values[10] = 1
    art.style.transform = 'matrix3d(' + values.join(',') + ')'
  }
  function make(id: number, previous: number) {
    const assembling = previous >= 8 && (id === previous + 1 || id === 0)

    screen = undefined
    art = null
    clear()
    motions.length = 0
    const work = id < 3 || id >= 8
    const platform = group(stage)
    cyl(platform, black, 0, -0.25, 0, 2.01, 0.16)
    cyl(platform, steel, 0, -0.15, 0, 2.06, 0.105)
    cyl(platform, work ? green : id === 3 ? pine : blue, 0, -0.055, 0, 2.04, 0.11)
    cyl(platform, work ? pine : id === 3 ? green : ivory, 0, -0.013, 0, 1.82, 0.03)
    for (let i = 0; i < 80; i++) {
      const a = (i * tau) / 80
      box(
        platform,
        i % 10 === 0 ? red : ivory,
        1.934 * Math.sin(a),
        0.005,
        1.934 * Math.cos(a),
        i % 5 ? 0.012 : 0.044,
        0.01,
        i % 5 ? 0.07 : 0.148,
        0,
      ).rotation.y = a
    }
    for (let j = -2; j <= 2; j++)
      disc(platform, j === -2 ? light : black, j * 0.095, -0.16, 2.053, 0.027, 0.022)
    if (work) {
      for (let j = -6; j <= 6; j++) {
        const d = 2 * Math.sqrt(3.25 - j * j * 0.065)
        box(platform, green, 0, 0.006, j * 0.25, d, 0.005, 0.009, 0)
        box(platform, green, j * 0.25, 0.006, 0, 0.009, 0.005, d, 0)
      }
      // A counterbalanced lamp above a cutting mat.
      cyl(platform, black, -1.24, 0.1, -0.75, 0.31, 0.19)
      for (const z of [-0.84, -0.66]) {
        rod(platform, steel, [-1.24, 0.16, z], [-1.72, 1.43, z], 0.047)
        rod(platform, red, [-1.72, 1.43, z], [-0.91, 2.29, z], 0.06)
      }
      disc(platform, black, -1.72, 1.43, -0.75, 0.13, 0.34)
      disc(platform, gold, -1.72, 1.43, -0.55, 0.076, 0.06)
      const shade = group(stage, -0.91, 2.29, -0.75)
      cyl(shade, red, 0, -0.22, 0, 0.435, 0.42, 0.2)
      cyl(shade, ivory, 0, -0.43, 0, 0.42, 0.025)
      cyl(shade, light, 0, -0.455, 0, 0.336, 0.04)
      cyl(shade, black, 0, 0.05, 0, 0.14, 0.129)
      shade.rotation.z = 0.57
      motions.push((t, x) => {
        shade.rotation.x = -0.35 + x * 0.3 + Math.sin(t) * 0.045
      })
      for (let i = 0; i < 3; i++) {
        box(
          platform,
          i === 2 ? red : ivory,
          1.16,
          0.055 + i * 0.096,
          -0.89,
          0.66,
          0.083,
          0.66,
        ).rotation.y = i * 0.14
      }
      const buddy = pal(stage, 1.16, 0.305, -0.89)
      buddy.rotation.y = -0.32
      motions.push((t, x) => {
        buddy.rotation.z = Math.sin(t * 1.3) * 0.08
        buddy.rotation.y = -0.34 + x * 0.57
      })
      for (const x of [-1.16, -0.94, -0.72]) cyl(platform, steel, x, 0.055, 1, 0.075, 0.1, 0.075, 6)
    }
    if (id === 0 || id >= 8) {
      const truck = group(stage, 0.11, 0, 0.38)
      truck.rotation.y = -0.22
      const chassis = group(truck),
        tank = group(truck),
        sensor = group(truck)
      box(chassis, black, 0, 0.36, 0, 1.91, 0.24, 0.93)
      box(chassis, red, 0, 0.509, 0, 1.92, 0.135, 0.95)
      for (const x of [-0.64, 0.64])
        for (const z of [-0.56, 0.56]) {
          const wheel = group(chassis, x, 0.352, z)
          disc(wheel, rubber, 0, 0, 0, 0.32, 0.244)
          for (let j = 0; j < 18; j++) {
            const a = (tau * j) / 18
            box(
              wheel,
              black,
              0.32 * Math.sin(a),
              0.32 * Math.cos(a),
              0,
              0.067,
              0.052,
              0.26,
              0.009,
            ).rotation.z = -a
          }
          disc(wheel, ivory, 0, 0, 0, 0.215, 0.272)
          disc(wheel, red, 0, 0, 0, 0.159, 0.3)
          disc(wheel, steel, 0, 0, 0, 0.075, 0.32)
          motions.push((t) => {
            wheel.rotation.z = -0.44 * Math.sin(t * 1.6)
          })
        }
      cyl(tank, blue, -0.42, 0.883, 0, 0.34, 0.61)
      for (const y of [0.63, 1.11]) cyl(tank, steel, -0.42, y, 0, 0.35, 0.053)
      cyl(tank, ivory, -0.42, 1.21, 0, 0.31, 0.09, 0.23)
      cyl(tank, red, -0.42, 1.31, 0, 0.17, 0.1)
      rod(tank, gold, [-0.16, 0.77, 0], [0.98, 0.77, 0], 0.05)
      cyl(tank, red, 0.99, 0.69, 0, 0.105, 0.18, 0.05)
      box(sensor, ivory, 0.39, 0.81, 0.02, 0.7, 0.47, 0.67, 0.085)
      for (const x of [0.24, 0.55]) dial(sensor, steel, x, 0.84, 0.375, 0.125)
      rod(sensor, black, [0.65, 1, 0], [0.69, 1.42, 0], 0.021)
      ball(sensor, light, 0.69, 1.42, 0, 0.065)
      for (let i = 0; i < 4; i++) {
        const drop = group(truck, 1.03, 0.6, 0)
        ball(drop, white, 0, 0, 0, 0.035)
        motions.push((t) => {
          const k = (i / 4 + t * 1.65) % 1
          drop.position.set(1.03 + k * 0.38, 0.6 - 0.5 * k * k, 0.08 * Math.sin(i * 4))
          drop.visible = id === 0 && Math.sin(t * 1.6) > 0.4
        })
      }
      if (assembling)
        motions.push((t) => {
          const blend = Math.pow(1 - Math.min(t / 0.58, 1), 3)
          chassis.position.y = id === 9 ? 0.32 * blend : 0
          tank.position.y = id === 9 ? 0.72 : id === 10 ? 0.72 * blend : 0
          sensor.position.y = id === 9 ? 0.9 : id === 10 ? 0.64 + 0.26 * blend : 0.64 * blend
        })
      if (id >= 8) {
        // A parts tray becomes a complete model as the correct modules are installed.
        chassis.position.y = id === 8 ? 0.32 : 0
        sensor.position.y = id < 10 ? 0.9 : 0.64
        tank.position.y = id < 10 ? 0.72 : 0
      } else
        motions.push((t) => {
          truck.position.x = 0.11 + Math.sin(t * 1.6) * 0.145
        })
    } else if (id === 1) {
      const bin = group(stage, 0, 0, 0.3)
      cyl(bin, blue, 0, 0.74, 0, 0.54, 1.46, 0.745)
      cyl(bin, black, 0, 1.43, 0, 0.754, 0.09)
      cyl(bin, ivory, 0, 0.09, 0, 0.58, 0.155)
      const lid = group(bin, 0, 1.495, -0.71)
      cyl(lid, red, 0, 0.063, 0.71, 0.78, 0.138, 0.736)
      box(lid, steel, 0, 0.175, 0.67, 0.45, 0.1, 0.11)
      for (const x of [-0.15, 0.15]) dial(bin, steel, x, 1.155, 0.643, 0.132)
      motions.push((t) => {
        lid.rotation.x = -0.83 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.6), 2)
      })
    } else if (id === 2) {
      box(stage, ivory, 0, 0.22, 0.35, 2, 0.43, 1.59, 0.096)
      for (const x of [-0.64, 0.64]) disc(stage, red, x, 0.24, 1.17, 0.13, 0.142)
      box(stage, glass, 0, 0.448, 0.35, 1.89, 0.04, 1.49)
      for (let j = 0; j < 4; j++)
        cyl(stage, j % 2 ? black : light, 0, 0.491 + 0.008 * j, 0.35, 0.67 - 0.093 * j, 0.02)
      cyl(stage, blue, 0, 0.85, 0.35, 0.49, 0.64, 0.61)
      for (const x of [-0.7, 0.7]) box(stage, black, x, 1, 0.35, 0.43, 0.11, 0.18)
      cyl(stage, steel, 0, 1.2, 0.35, 0.62, 0.1, 0.39)
      cyl(stage, black, 0, 1.29, 0.35, 0.134, 0.112)
      for (let j = 0; j < 4; j++) {
        const steam = group(stage)
        ball(steam, ivory, 0, 0, 0, 0.08)
        motions.push((t) => {
          const phase = (t * 0.6 + j * 0.25) % 1
          steam.position.set(0.24 + 0.13 * Math.sin(phase * 7), 1.26 + 0.81 * phase, 0.35)
          steam.scale.setScalar(Math.sin(phase * Math.PI))
        })
      }
    } else if (id === 3) {
      // A rotating slit dome and telescope on the ridge.
      cyl(stage, ivory, 0, 0.46, 0, 1.06, 0.91)
      cyl(stage, steel, 0, 0.94, 0, 1.115, 0.095)
      cyl(stage, red, 0, 0.18, 0, 1.076, 0.064)
      for (let j = 0; j < 12; j++) {
        const a = (tau * j) / 12
        box(
          stage,
          j === 0 ? black : light,
          1.056 * Math.sin(a),
          j === 0 ? 0.32 : 0.66,
          1.056 * Math.cos(a),
          j === 0 ? 0.34 : 0.238,
          j === 0 ? 0.61 : 0.24,
          0.06,
        ).rotation.y = a
      }
      const dome = group(stage, 0, 1, 0)
      for (const sign of [-1, 1]) {
        const shell = mesh(
          dome,
          blue,
          new T.SphereGeometry(1.064, 48, 24, 0, Math.PI, 0, Math.PI / 2),
          sign * 0.077,
          0,
          0,
        )
        shell.rotation.y = (sign * Math.PI) / 2
      }
      ball(dome, black, 0, 0, 0, 1.042)
      const tube = group(dome, 0, 0.2, 0)
      tube.rotation.x = -0.54
      for (const [z, r, h, m] of [
        [1.3, 0.225, 1.42, ivory],
        [1.12, 0.27, 0.174, black],
        [1.82, 0.257, 0.078, red],
        [2, 0.27, 0.18, steel],
        [2.11, 0.21, 0.08, glass],
      ] as const)
        disc(tube, m, 0, 0, z, r, h)
      motions.push((t, x, y) => {
        dome.rotation.y = -0.58 + 0.16 * Math.sin(t * 0.48) + x * 0.48
        tube.rotation.x = -0.59 + y * 0.28
      })
      for (const [x, z, s] of [
        [-1.28, 0.5, 0.87],
        [-1.41, -0.34, 1.36],
        [1.31, 0.47, 1.14],
        [1.46, -0.27, 1.59],
        [0.89, 1.23, 0.72],
      ])
        tower(stage, x, z, s)
      const saturn = group(stage, 0.74, 2.35, -0.78)
      saturn.rotation.z = 0.32
      saturn.rotation.x = 0.38
      ball(saturn, gold, 0, 0, 0, 0.362)
      for (const r of [0.49, 0.54, 0.64]) {
        const ring = mesh(
          saturn,
          r === 0.54 ? red : ivory,
          new T.RingGeometry(r - 0.043, r, 64),
          0,
          0,
          0,
        )
        ring.rotation.x = -Math.PI / 2
      }
      motions.push((t) => {
        saturn.position.y = 2.32 + 0.064 * Math.sin(t)
      })
      pal(stage, -0.54, 0.01, 1.36).scale.setScalar(0.54)
    } else if (id === 4) {
      for (let i = -1; i <= 1; i++)
        for (let j = -1; j <= 1; j++)
          box(stage, (i + j) % 2 ? blue : lavender, i * 0.73, 0.041, j * 0.73, 0.705, 0.08, 0.705)
      for (let i of [-1, 1]) {
        box(stage, black, i * 1.27, 0.72, -0.51, 0.64, 1.41, 0.71, 0.084)
        for (const y of [0.45, 1.07])
          dial(stage, y > 1 ? steel : red, i * 1.27, y, -0.145, y > 1 ? 0.189 : 0.268)
      }
      const dancer = pal(stage, 0, 0.1, 0.33)
      motions.push((t) => {
        const beat = t * 5
        dancer.position.set(0.42 * Math.sin(beat / 2), 0.09 + 0.33 * Math.abs(Math.sin(beat)), 0.33)
        dancer.rotation.z = 0.32 * Math.cos(beat)
        dancer.scale.setScalar(1.51)
      })
      const disco = group(stage, 0, 2.26, 0)
      mesh(disco, steel, new T.IcosahedronGeometry(0.48, 2), 0, 0, 0)
      rod(stage, steel, [0, 2.7, 0], [0, 3, 0], 0.012)
      motions.push((t) => {
        disco.rotation.y = t
      })
    } else if (id === 5) {
      for (const x of [-0.77, 0.77]) rod(stage, black, [x, 0.02, 0.25], [0, 1, 0], 0.089)
      box(stage, green, 0, 1.14, 0, 1.9, 1, 0.74, 0.16)
      dial(stage, steel, -0.46, 1.14, 0.4, 0.226)
      for (let j = 0; j < 6; j++)
        box(stage, black, 0.082 + j * 0.114, 1.14, 0.38, 0.045, 0.5, 0.044)
      const lens = group(stage, 0.98, 1.15, 0)
      lens.rotation.y = Math.PI / 2
      dial(lens, red, 0, 0, 0, 0.37)
      disc(lens, light, 0, 0, 0.15, 0.183, 0.04)
      for (const x of [-0.556, 0.556]) {
        const reel = group(stage, x, 2, 0)
        disc(reel, black, 0, 0, -0.01, 0.514, 0.24)
        disc(reel, x < 0 ? red : gold, 0, 0, 0.14, 0.543, 0.066)
        for (let j = 0; j < 6; j++)
          disc(
            reel,
            black,
            0.35 * Math.sin((tau * j) / 6),
            0.35 * Math.cos((tau * j) / 6),
            0.18,
            0.131,
            0.025,
          )
        disc(reel, steel, 0, 0, 0.2, 0.098, 0.08)
        motions.push((t) => {
          reel.rotation.z = t
        })
      }
    } else if (id === 6) {
      box(stage, red, 0, 1, 0, 2.55, 1.68, 1.28, 0.22)
      box(stage, black, -0.19, 1, 0.62, 1.86, 1.377, 0.28, 0.19)
      box(stage, glass, -0.19, 1, 0.75, 1.72, 1.244, 0.165, 0.21)
      for (const y of [1.48, 1.13]) dial(stage, steel, 0.968, y, 0.67, 0.139)
      for (let j = 0; j < 6; j++) box(stage, black, 0.978, 0.42 + j * 0.08, 0.64, 0.27, 0.032, 0.03)
      for (const s of [-1, 1]) {
        rod(stage, steel, [0, 1.77, 0], [s * 0.61, 2.54, 0], 0.03)
        ball(stage, red, s * 0.61, 2.54, 0, 0.057)
        box(stage, black, s * 0.82, 0.11, 0, 0.24, 0.22, 0.61)
      }
      screen = group(stage, -0.19, 1, 0.842)
      art = canvas.parentElement!.querySelector<HTMLElement>('.glass-art')
    } else {
      cyl(stage, black, 0, 0.105, 0, 0.82, 0.205)
      cyl(stage, gold, 0, 0.255, 0, 0.44, 0.165)
      const axis = group(stage, 0, 1.425, 0)
      axis.rotation.z = -0.38
      mesh(axis, gold, new T.TorusGeometry(1.25, 0.06, 12, 72), 0, 0, 0)
      const globe = group(axis)
      ball(globe, blue, 0, 0, 0, 1.1)
      for (let j = 0; j < 12; j++) {
        const arc = mesh(globe, ivory, new T.TorusGeometry(1.1, 0.012, 6, 64), 0, 0, 0)
        arc.rotation.y = (Math.PI * j) / 12
      }
      for (let j = -3; j <= 3; j++)
        mesh(
          globe,
          green,
          new T.TorusGeometry(Math.sqrt(1.21 - (j * 0.263) ** 2), 0.016, 6, 64),
          0,
          j * 0.263,
          0,
        ).rotation.x = Math.PI / 2
      // The topographic marker comes to rest under the arriving aircraft.
      const marker = group(globe, 0, 0.48, 0.99)
      ball(marker, red, 0, 0, 0, 0.09)
      motions.push((t) => {
        globe.rotation.y = -0.24 - 1.8 * Math.pow(1 - Math.min(1, t / 3.4), 2)
      })
    }
    if (previous >= 0 && previous !== id && !assembling) {
      const display = group(stage)
      for (const child of stage.children.slice(1, -1)) display.add(child)
      motions.push((t) => {
        const remaining = Math.pow(1 - Math.min(t / 0.62, 1), 4)
        display.position.y = 0.26 * remaining
        display.rotation.y = (previous > id ? -1 : 1) * 0.61 * remaining
        display.scale.setScalar(1 - 0.21 * remaining)
      })
    }
    batch(stage)
  }
  return {
    choose(id: number) {
      if (id !== pose) {
        const previous = pose
        pose = id
        start = -1
        make(id, previous)
      }
    },
    render(
      progress: number,
      n: number,
      x: number,
      y: number,
      size: number,
      time: number,
      still = false,
    ) {
      if (canvas.width !== size) renderer.setSize(size, size, false)
      if (start < 0) start = time
      const rot = (progress - 0.5) * 0.95
      stage.rotation.y = -0.32 + rot + x * 0.42 + 0.034 * Math.sin(time * 0.84)
      camera.position.set(
        0,
        4.63 + rot * 1.55 - y * 0.95,
        8.71 - 0.45 * Math.sin(progress * Math.PI),
      )
      camera.lookAt(0, 0.89, 0)
      key.intensity = 2.04 - 1.62 * n
      rim.color.setRGB(0.52 + 0.22 * n, 0.74 - 0.22 * n, 1)
      rim.intensity = 2.6 + 2.6 * n
      light.emissiveIntensity = 1.5 + n * 2
      scene.environmentIntensity = 0.76 - 0.54 * n
      bulb.intensity = 0.25 + n * 5.25
      for (const motion of motions) motion(still ? 1 : time - start, x, y)
      renderer.render(scene, camera)
      projectScreen()
    },
    dispose() {
      clear()
      materials.forEach((m) => m.dispose())
      env.dispose()
      key.shadow.dispose()
      renderer.dispose()
    },
  }
}
