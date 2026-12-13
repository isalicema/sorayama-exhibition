import { useEffect, useRef, useState } from 'react'
import * as T from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
export default function Model({
  light,
  rough,
  change,
}: {
  light: number
  rough: number
  change: (n: number) => void
}) {
  const ref = useRef<HTMLDivElement>(null),
    render = useRef<((l: number, r: number) => void) | null>(null)
  const [flat, setFlat] = useState(false)
  useEffect(() => {
    const host = ref.current!
    let renderer: T.WebGLRenderer
    try {
      renderer = new T.WebGLRenderer({ alpha: true, antialias: true })
    } catch {
      setFlat(true)
      return
    }
    host.appendChild(renderer.domElement)
    const scene = new T.Scene(),
      cam = new T.PerspectiveCamera(35, 1, 0.1, 100)
    cam.position.z = 5.6
    const gen = new T.PMREMGenerator(renderer),
      env = new RoomEnvironment()
    env.traverse((item) => {
      if (item instanceof T.PointLight) item.intensity = 105
      if (item instanceof T.Mesh && item.material instanceof T.MeshStandardMaterial)
        item.material.color.setHex(0x565b66)
    })
    for (const [x, y, z, w, h, r, g, b] of [
      [-7, 0, -5, 3, 16, 4, 5, 6],
      [9, 0, -6, 2, 17, 6, 0.09, 0.28],
      [0, 3, -8, 12, 1, 6, 6, 6],
      [-6, 1, 7, 8, 4, 2, 2.2, 3],
      [0, -6, 0, 17, 0.1, 1, 1, 1.1],
    ]) {
      const softbox = new T.Mesh(
        new T.BoxGeometry(w, h, z === 0 ? 20 : 0.13),
        new T.MeshBasicMaterial({ color: new T.Color(r, g, b) }),
      )
      softbox.position.set(x, y + 3.5, z)
      env.add(softbox)
    }
    const target = gen.fromScene(env, 0.01)
    scene.environment = target.texture
    const mat = new T.MeshStandardMaterial({ color: 0xdbe1ef })
    const mesh = new T.Mesh(new T.TorusKnotGeometry(0.9, 0.32, 230, 64, 2, 3), mat)
    mesh.rotation.set(0.4, 0.32, 0.29)
    scene.add(mesh)
    const key = new T.PointLight(0xffcab1, 55)
    scene.add(key)
    renderer.toneMapping = T.ACESFilmicToneMapping
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    let x = light,
      y = rough
    function paint(l = x, r = y) {
      x = l
      y = r
      const a = (l * Math.PI) / 180
      scene.environmentRotation.y = a
      key.position.set(3.6 * Math.sin(a), 1.5, 3.6 * Math.cos(a))
      mat.metalness = Math.min(1, Math.max(0, 1 - (r - 12) / 28))
      mat.roughness = r / 100
      renderer.render(scene, cam)
    }
    render.current = paint
    const observer = new ResizeObserver(() => {
      const w = host.clientWidth,
        h = host.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h)
      cam.aspect = w / h
      cam.position.z = 5.6 * Math.max(1, h / w)
      cam.updateProjectionMatrix()
      paint()
    })
    observer.observe(host)
    return () => {
      observer.disconnect()
      mesh.geometry.dispose()
      mat.dispose()
      env.dispose()
      target.dispose()
      gen.dispose()
      renderer.dispose()
      renderer.domElement.remove()
      render.current = null
    }
  }, [])
  useEffect(() => {
    render.current?.(light, rough)
  }, [light, rough])
  return (
    <div
      className="model"
      ref={ref}
      role="img"
      aria-label="可拖动光照方向的金属曲面"
      onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          const b = e.currentTarget.getBoundingClientRect()
          change(Math.round(Math.min(90, Math.max(-90, ((e.clientX - b.x) / b.width) * 180 - 90))))
        }
      }}
    >
      {flat && (
        <div
          className="ball"
          style={{
            background:
              'radial-gradient(circle at ' +
              (50 + light * 0.33) +
              '% 32%,white 0%,#aeb5c4 ' +
              rough * 0.32 +
              '%,#333744 47%,#0e0e12 48%,#eabbaa 55%,#151921 80%)',
            filter: 'blur(' + rough * 0.04 + 'px)',
          }}
        />
      )}
    </div>
  )
}
