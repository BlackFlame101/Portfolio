import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import * as T from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { assetUrl } from '../lib/assetUrl'

const files = ['figure-a', 'figure-b', 'mug']
type Action = 'left' | 'right' | 'closer' | 'farther' | 'reset'
function release(root: T.Object3D) {
  root.traverse((o) => {
    if (o instanceof T.Mesh) {
      o.geometry.dispose()
      const material: T.MeshStandardMaterial = o.material
      material.map?.dispose()
      material.dispose()
    }
  })
}

export default function Viewer() {
  const { t } = useTranslation()
  const [index, select] = useState(0)
  const [mode, show] = useState(0)
  const [playing, play] = useState(
    () => !matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [status, setStatus] = useState('load')
  const canvas = useRef<HTMLCanvasElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const command = useRef<(key: Action) => void>(() => {})
  const sync = useRef<(m: number, p: boolean) => void>(() => {})
  const [photo, setPhoto] = useState<number | null>(null)
  const shots =
    index === 2
      ? ['000', '090', '180', '225', '315']
      : ['front', 'right', 'left', 'back', 'overhead']
  const views = t(index === 2 ? 'orbit.angles' : 'orbit.sides').split(';')
  const labels = t('orbit.models').split(';')
  useEffect(() => {
    const target = canvas.current
    if (!target) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    function stop() {
      play(false)
    }
    motion.addEventListener('change', stop)
    const controller = new AbortController()
    let cleanup = () => {}
    async function mount(el: HTMLCanvasElement) {
      const response = await fetch(assetUrl('media/' + files[index] + '.glb'), {
        signal: controller.signal,
      })
      if (!response.ok) throw Error('GLB')
      const { scene: model } = await new GLTFLoader()
        .setMeshoptDecoder(MeshoptDecoder)
        .parseAsync(await response.arrayBuffer(), '')
      if (controller.signal.aborted) {
        release(model)
        return
      }
      const renderer = new T.WebGLRenderer({
        canvas: el,
        antialias: true,
        alpha: true,
      })
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))
      const camera = new T.PerspectiveCamera(36, 1, 0.05, 40)
      const scene = new T.Scene()
      const group = new T.Group()
      const bounds = new T.Box3().setFromObject(model)
      model.position.sub(bounds.getCenter(new T.Vector3()))
      const size = bounds.getSize(new T.Vector3())
      const distance = Math.max(size.y, size.z * 0.8) * 2.28
      camera.position.set(
        index === 2 ? -distance : distance * 0.49,
        distance * 0.24,
        index === 2 ? distance * 0.12 : distance * 0.68,
      )
      const controls = new OrbitControls(camera, el)
      el.style.touchAction = 'pan-y'
      controls.enablePan = false
      controls.enableZoom = false
      controls.minDistance = distance * 0.45
      controls.maxDistance = distance * 2
      controls.autoRotateSpeed = 1.35
      controls.update()
      controls.saveState()
      const key = new T.DirectionalLight(0xffebd4, 2.1)
      key.position.set(3, 5, 3)
      const rim = new T.DirectionalLight(0xcbddff, 2)
      rim.position.set(-4, 2, -4)
      scene.add(
        group,
        key,
        rim,
        new T.HemisphereLight(0xffffff, 0xbfcddd, 1.65),
      )
      group.add(model)
      const pointMaterial = new T.PointsMaterial({
        size: 1.4,
        sizeAttenuation: false,
        color: 0x99efda,
      })
      const clay = new T.MeshStandardMaterial({
        color: 0xd5ddd9,
        roughness: 0.68,
        side: T.DoubleSide,
      })
      const wire = new T.MeshBasicMaterial({
        color: 0x8beacc,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      })
      const meshes: {
        mesh: T.Mesh
        original: T.MeshStandardMaterial
        points: T.Points
      }[] = []
      model.updateMatrixWorld(true)
      model.traverse((o) => {
        if (!(o instanceof T.Mesh)) return
        const mat: T.MeshStandardMaterial = o.material
        if (mat.map) {
          mat.map.anisotropy = Math.min(
            4,
            renderer.capabilities.getMaxAnisotropy(),
          )
        }
        mat.metalness = 0
        mat.roughness = 0.95
        o.geometry.computeVertexNormals()
        const points = new T.Points(o.geometry, pointMaterial)
        points.applyMatrix4(o.matrixWorld)
        group.add(points)
        meshes.push({ mesh: o, original: mat, points })
      })
      let frame = 0,
        last = 0,
        visible = false
      const render = () => renderer.render(scene, camera)
      function tick(now: number) {
        if (!visible || !controls.autoRotate) return
        controls.update(Math.min((now - last) / 1000, 0.05))
        last = now
        frame = requestAnimationFrame(tick)
      }
      function refresh() {
        cancelAnimationFrame(frame)
        if (visible && controls.autoRotate) {
          last = performance.now()
          frame = requestAnimationFrame(tick)
        }
        render()
      }
      controls.addEventListener('change', render)
      controls.addEventListener('start', stop)
      sync.current = (m, p) => {
        for (const { mesh, original, points } of meshes) {
          mesh.visible = m !== 2
          points.visible = m === 2
          mesh.material =
            m === 3 ? wire : m === 1 && original.map ? original : clay
        }
        controls.autoRotate = p
        refresh()
      }
      command.current = (op) => {
        setPhoto(null)
        stop()
        controls.autoRotate = false
        if (op === 'reset') controls.reset()
        else if (op === 'left' || op === 'right')
          camera.position.applyAxisAngle(
            camera.up,
            op === 'left' ? -0.32 : 0.32,
          )
        else camera.position.multiplyScalar(op === 'closer' ? 0.8 : 1.25)
        controls.update()
        render()
      }
      const resize = new ResizeObserver(() => {
        const { clientWidth: w, clientHeight: h } = el
        if (!w || !h) return
        renderer.setSize(w, h, false)
        camera.aspect = w / h
        camera.fov = camera.aspect > 1.45 ? 35 : 36
        camera.updateProjectionMatrix()
        render()
      })
      resize.observe(el)
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        refresh()
      })
      observer.observe(el)
      sync.current(Number(el.dataset.mode), el.dataset.play === 'true')
      setStatus('')
      cleanup = () => {
        cancelAnimationFrame(frame)
        observer.disconnect()
        resize.disconnect()
        controls.dispose()
        meshes.forEach(({ mesh, original }) => {
          mesh.material = original
        })
        release(model)
        pointMaterial.dispose()
        clay.dispose()
        wire.dispose()
        renderer.dispose()
      }
    }
    mount(target).catch(() => {
      if (!controller.signal.aborted) setStatus('orbit.fallback')
    })
    return () => {
      motion.removeEventListener('change', stop)
      controller.abort()
      cleanup()
      sync.current = () => {}
      command.current = () => {}
    }
  }, [index])
  useEffect(() => sync.current(mode, playing), [mode, playing])
  return (
    <div className="reconstruction" ref={panel}>
      <div className="model-heading">
        <b>Hunyuan3D-2mv</b>
        <button
          onClick={() => {
            if (document.fullscreenElement) void document.exitFullscreen()
            else void panel.current?.requestFullscreen?.()
          }}
          aria-label={t('orbit.full')}
        >
          ⛶
        </button>
      </div>
      <div className="switch">
        {labels.map((name, i) => (
          <button
            key={name}
            aria-pressed={index === i}
            onClick={() => {
              if (index !== i) {
                setPhoto(null)
                setStatus('load')
                select(i)
                show(0)
              }
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="stage">
        {photo !== null && (
          <button
            className="lightbox"
            aria-label={t('orbit.return')}
            onClick={() => setPhoto(null)}
          >
            <img
              src={assetUrl('media/' + shots[photo] + '.webp')}
              alt={views[photo]}
            />
            <span>{t('orbit.return')} ×</span>
          </button>
        )}
        <canvas
          ref={canvas}
          data-mode={mode}
          data-play={playing}
          aria-label={labels[index]}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
              e.preventDefault()
              command.current(e.key === 'ArrowLeft' ? 'left' : 'right')
            }
          }}
        />
        {status && (
          <div role="status">
            {status === 'orbit.fallback' && (
              <img
                className="fallback"
                src={assetUrl('media/' + shots[0] + '.webp')}
                alt={views[0]}
              />
            )}
            {t(status)}
          </div>
        )}
      </div>
      <div className="shots">
        <small>{t('orbit.references')}</small>
        {shots.map((n, i) => (
          <button
            key={n}
            aria-pressed={photo === i}
            onClick={() => {
              setPhoto(photo === i ? null : i)
              play(false)
            }}
          >
            <img src={assetUrl('media/' + n + '.webp')} alt={views[i]} />
          </button>
        ))}
      </div>
      {status !== 'orbit.fallback' && (
        <div className="model-controls">
          <div className="switch">
            {t('orbit.modes')
              .split(';')
              .map((name, i) =>
                index === 2 && i === 1 ? null : (
                  <button
                    key={name}
                    aria-pressed={photo === null && mode === i}
                    onClick={() => {
                      setPhoto(null)
                      show(i)
                    }}
                  >
                    {name}
                  </button>
                ),
              )}
          </div>
          <div>
            <button
              aria-label={t(playing ? 'orbit.pause' : 'orbit.play')}
              onClick={() => {
                setPhoto(null)
                play(!playing)
              }}
            >
              {playing ? 'Ⅱ' : '▶'}
            </button>
            <button
              aria-label={t('orbit.farther')}
              onClick={() => command.current('farther')}
            >
              −
            </button>
            <button
              aria-label={t('orbit.closer')}
              onClick={() => command.current('closer')}
            >
              +
            </button>
            <button
              aria-label={t('orbit.reset')}
              onClick={() => command.current('reset')}
            >
              ↺
            </button>
          </div>
        </div>
      )}
      {!status && <small>{t('orbit.drag')}</small>}
    </div>
  )
}
