import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import * as THREE from 'three'
import { assetUrl } from '../lib/assetUrl'

function geometry(data: Float32Array) {
  const g = new THREE.BufferGeometry()
  const buffer = new THREE.InterleavedBuffer(data, 6)
  g.setAttribute('position', new THREE.InterleavedBufferAttribute(buffer, 3, 0))
  g.setAttribute('color', new THREE.InterleavedBufferAttribute(buffer, 3, 3))
  return g
}
function voxels(data: Float32Array) {
  const cells = new Map<string, number>()
  const step = 0.055
  for (let i = 0; i < data.length; i += 6) {
    const key = [0, 1, 2].map((j) => Math.round(data[i + j] / step)).join(',')
    cells.set(key, i)
  }
  const boxes = new THREE.InstancedMesh(
    new THREE.BoxGeometry(step, step, step),
    new THREE.MeshLambertMaterial(),
    cells.size,
  )
  let j = 0
  cells.forEach((i, key) => {
    const [x, y, z] = key.split(',').map(Number)
    boxes.setMatrixAt(
      j,
      new THREE.Matrix4().makeTranslation(x * step, y * step, z * step),
    )
    boxes.setColorAt(j++, new THREE.Color().fromArray(data, i + 3))
  })
  return boxes
}
export default function Viewer() {
  const { t } = useTranslation()
  const ref = useRef<HTMLCanvasElement>(null)
  const [mode, setMode] = useState(0)
  const [angle, setAngle] = useState(20)
  const [error, setError] = useState(false)
  const draw = useRef<(m: number, a: number) => void>(() => {})
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const controller = new AbortController()
    let dispose = () => {}
    async function start(target: HTMLCanvasElement) {
      const [surface, faces, points] = await Promise.all(
        ['surface', 'faces', 'points'].map(async (key) => {
          const response = await fetch(assetUrl('media/' + key + '.bin'), {
            signal: controller.signal,
          })
          if (!response.ok) throw Error(key)
          return response.arrayBuffer()
        }),
      )
      if (controller.signal.aborted) return
      const renderer = new THREE.WebGLRenderer({
        canvas: target,
        antialias: true,
      })
      renderer.setSize(840, 600, false)
      renderer.setClearColor(0x14212b)
      const scene = new THREE.Scene()
      const camera = new THREE.OrthographicCamera(
        -1.65,
        1.65,
        1.18,
        -1.18,
        0.1,
        12,
      )
      camera.position.set(0, 0.65, 4)
      camera.lookAt(0, 0, 0)
      const mesh = geometry(new Float32Array(surface))
      mesh.setIndex(new THREE.BufferAttribute(new Uint16Array(faces), 1))
      mesh.computeVertexNormals()
      const data = new Float32Array(points)
      const objects = [
        new THREE.Mesh(
          mesh,
          new THREE.MeshStandardMaterial({
            vertexColors: true,
            side: THREE.DoubleSide,
            roughness: 0.55,
          }),
        ),
        new THREE.Points(
          geometry(data),
          new THREE.PointsMaterial({ size: 2.5, vertexColors: true }),
        ),
        voxels(data),
      ]
      const light = new THREE.DirectionalLight(0xfff4e4, 2.1)
      light.position.set(3, 4, 3)
      scene.add(...objects, light, new THREE.AmbientLight(0xffffff, 1.1))
      draw.current = (selected, rotation) => {
        objects.forEach((obj, i) => {
          obj.visible = i === selected
          obj.rotation.y = (rotation * Math.PI) / 180
        })
        renderer.render(scene, camera)
      }
      dispose = () => {
        objects.forEach((o) => {
          o.geometry.dispose()
          o.material.dispose()
          if (o instanceof THREE.InstancedMesh) o.dispose()
        })
        renderer.dispose()
      }
      draw.current(Number(target.dataset.mode), Number(target.dataset.angle))
    }
    start(canvas).catch(() => {
      if (!controller.signal.aborted) setError(true)
    })
    return () => {
      controller.abort()
      dispose()
      draw.current = () => {}
    }
  }, [])
  useEffect(() => draw.current(mode, angle), [mode, angle])
  if (error) return <p>{t('orbit.fallback')}</p>
  return (
    <div className="viewer">
      <div className="switch">
        {t('orbit.modes')
          .split(';')
          .map((v, i) => (
            <button
              key={v}
              aria-pressed={mode === i}
              onClick={() => setMode(i)}
            >
              {v}
            </button>
          ))}
      </div>
      <canvas
        ref={ref}
        data-mode={mode}
        data-angle={angle}
        aria-label={t('orbit.modes').split(';')[mode]}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            setAngle((a) => (a + e.movementX + 360) % 360)
        }}
      />
      <label>
        {t('orbit.rotate')}
        <input
          type="range"
          min="0"
          max="360"
          value={angle}
          onChange={(e) => setAngle(+e.target.value)}
        />
        {angle}°
      </label>
    </div>
  )
}
