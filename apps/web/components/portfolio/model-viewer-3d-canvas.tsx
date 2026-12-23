"use client"

import { useEffect, useRef, useState } from "react"
import type { PortfolioModel3D } from "@workspace/data/web/portfolio"

export type ModelViewer3DCanvasProps = {
  model: PortfolioModel3D
  className?: string
  onReady?: () => void
  onError?: (message: string) => void
  resetToken?: number
}

function disposeObject3D(root: import("three").Object3D) {
  root.traverse((obj) => {
    const mesh = obj as import("three").Mesh
    if (mesh.geometry) {
      mesh.geometry.dispose()
    }
    const material = mesh.material
    if (!material) return
    const materials = Array.isArray(material) ? material : [material]
    for (const mat of materials) {
      for (const value of Object.values(mat)) {
        if (
          value &&
          typeof value === "object" &&
          "dispose" in value &&
          typeof (value as { dispose?: unknown }).dispose === "function"
        ) {
          ;(value as { dispose: () => void }).dispose()
        }
      }
      mat.dispose()
    }
  })
}

export default function ModelViewer3DCanvas({
  model,
  className,
  onReady,
  onError,
  resetToken = 0,
}: ModelViewer3DCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const resetViewRef = useRef<(() => void) | null>(null)
  const onReadyRef = useRef(onReady)
  const onErrorRef = useRef(onError)
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  onReadyRef.current = onReady
  onErrorRef.current = onError

  useEffect(() => {
    resetViewRef.current?.()
  }, [resetToken])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let cancelled = false
    let renderer: import("three").WebGLRenderer | null = null
    let scene: import("three").Scene | null = null
    let camera: import("three").PerspectiveCamera | null = null
    let controls: import("three/examples/jsm/controls/OrbitControls.js").OrbitControls | null =
      null
    let envTexture: import("three").Texture | null = null
    let modelRoot: import("three").Object3D | null = null
    let grid: import("three").GridHelper | null = null
    let animationFrame = 0
    let resizeObserver: ResizeObserver | null = null

    const reportError = (message: string) => {
      if (cancelled) return
      setStatus("error")
      setErrorMessage(message)
      onErrorRef.current?.(message)
    }

    const boot = async () => {
      setStatus("loading")
      setErrorMessage(null)

      try {
        const THREE = await import("three")
        const { OrbitControls } = await import(
          "three/examples/jsm/controls/OrbitControls.js"
        )
        const { RoomEnvironment } = await import(
          "three/examples/jsm/environments/RoomEnvironment.js"
        )

        if (cancelled || !hostRef.current) return

        const canvasHost = hostRef.current
        const width = Math.max(canvasHost.clientWidth, 1)
        const height = Math.max(canvasHost.clientHeight, 1)

        try {
          renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          })
        } catch {
          reportError("WebGL is unavailable in this browser.")
          return
        }

        if (!renderer.getContext()) {
          renderer.dispose()
          renderer = null
          reportError("WebGL is unavailable in this browser.")
          return
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        renderer.setSize(width, height, false)
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.05
        canvasHost.replaceChildren(renderer.domElement)
        renderer.domElement.style.width = "100%"
        renderer.domElement.style.height = "100%"
        renderer.domElement.style.display = "block"
        renderer.domElement.setAttribute("aria-label", `${model.label} 3D model`)

        scene = new THREE.Scene()
        scene.background = new THREE.Color(0x0f172a)

        const pmrem = new THREE.PMREMGenerator(renderer)
        envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
        scene.environment = envTexture
        pmrem.dispose()

        const hemi = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.55)
        scene.add(hemi)
        const key = new THREE.DirectionalLight(0xffffff, 1.15)
        key.position.set(2.4, 4.2, 3.1)
        scene.add(key)
        const rim = new THREE.DirectionalLight(0x93c5fd, 0.45)
        rim.position.set(-2.8, 2.2, -2.4)
        scene.add(rim)

        camera = new THREE.PerspectiveCamera(35, width / height, 0.01, 100)
        camera.position.set(0.45, 0.35, 0.75)

        controls = new OrbitControls(camera, renderer.domElement)
        controls.enableDamping = true
        controls.dampingFactor = 0.08
        controls.minDistance = 0.12
        controls.maxDistance = 8
        controls.target.set(0, 0.2, 0)

        grid = new THREE.GridHelper(1.6, 16, 0x64748b, 0x334155)
        grid.position.y = 0
        const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material]
        for (const mat of gridMats) {
          mat.transparent = true
          mat.opacity = 0.35
        }
        scene.add(grid)

        const format = (model.format ?? inferFormat(model.src)).toLowerCase()
        if (format === "stl") {
          const { STLLoader } = await import("three/examples/jsm/loaders/STLLoader.js")
          const geometry = await new STLLoader().loadAsync(model.src)
          if (cancelled) {
            geometry.dispose()
            return
          }
          geometry.computeVertexNormals()
          const material = new THREE.MeshStandardMaterial({
            color: 0xc0c0c0,
            metalness: 0.35,
            roughness: 0.45,
          })
          modelRoot = new THREE.Mesh(geometry, material)
        } else if (format === "glb" || format === "gltf") {
          const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js")
          const gltf = await new GLTFLoader().loadAsync(model.src)
          if (cancelled) {
            disposeObject3D(gltf.scene)
            return
          }
          modelRoot = gltf.scene
        } else {
          reportError(`Unsupported 3D format: ${format}`)
          return
        }

        if (!modelRoot || cancelled || !scene || !camera || !controls || !renderer) return

        scene.add(modelRoot)

        const box = new THREE.Box3().setFromObject(modelRoot)
        const size = box.getSize(new THREE.Vector3())
        const center = box.getCenter(new THREE.Vector3())
        modelRoot.position.sub(center)
        modelRoot.position.y += size.y / 2

        const framed = new THREE.Box3().setFromObject(modelRoot)
        const framedSize = framed.getSize(new THREE.Vector3())
        const framedCenter = framed.getCenter(new THREE.Vector3())
        const maxDim = Math.max(framedSize.x, framedSize.y, framedSize.z, 0.001)
        const fitDistance = maxDim / (2 * Math.tan((camera.fov * Math.PI) / 360))
        const distance = fitDistance * 1.55

        const applyDefaultView = () => {
          if (!camera || !controls) return
          camera.near = Math.max(distance / 100, 0.001)
          camera.far = Math.max(distance * 40, 10)
          camera.updateProjectionMatrix()
          camera.position.set(
            framedCenter.x + distance * 0.72,
            framedCenter.y + distance * 0.38,
            framedCenter.z + distance * 0.86,
          )
          controls.target.copy(framedCenter)
          controls.update()
        }

        applyDefaultView()
        resetViewRef.current = applyDefaultView

        const gridScale = Math.max(maxDim * 2.2, 0.4)
        if (grid) {
          grid.scale.setScalar(gridScale / 1.6)
        }

        const renderFrame = () => {
          if (cancelled || !renderer || !scene || !camera || !controls) return
          controls.update()
          renderer.render(scene, camera)
          animationFrame = window.requestAnimationFrame(renderFrame)
        }
        renderFrame()

        const resize = () => {
          if (!renderer || !camera || !hostRef.current) return
          const nextWidth = Math.max(hostRef.current.clientWidth, 1)
          const nextHeight = Math.max(hostRef.current.clientHeight, 1)
          camera.aspect = nextWidth / nextHeight
          camera.updateProjectionMatrix()
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
          renderer.setSize(nextWidth, nextHeight, false)
        }

        resizeObserver = new ResizeObserver(resize)
        resizeObserver.observe(canvasHost)

        if (!cancelled) {
          setStatus("ready")
          onReadyRef.current?.()
        }
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Failed to load the 3D model."
        reportError(message)
      }
    }

    void boot()

    return () => {
      cancelled = true
      resetViewRef.current = null
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
      resizeObserver?.disconnect()
      controls?.dispose()
      if (modelRoot) {
        scene?.remove(modelRoot)
        disposeObject3D(modelRoot)
      }
      if (grid) {
        scene?.remove(grid)
        grid.geometry.dispose()
        const mats = Array.isArray(grid.material) ? grid.material : [grid.material]
        for (const mat of mats) mat.dispose()
      }
      if (envTexture) {
        envTexture.dispose()
      }
      if (scene) {
        scene.environment = null
        scene.clear()
      }
      if (renderer) {
        renderer.dispose()
        renderer.forceContextLoss()
        renderer.domElement.remove()
      }
      host.replaceChildren()
    }
  }, [model.src, model.format, model.label])

  return (
    <div className={`relative h-full w-full ${className ?? ""}`}>
      <div ref={hostRef} className="absolute inset-0" />
      {status === "loading" ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <p className="rounded-full border border-white/15 bg-black/45 px-4 py-2 text-sm text-sky-100">
            Loading 3D model...
          </p>
        </div>
      ) : null}
      {status === "error" && errorMessage ? (
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <p className="max-w-md rounded-2xl border border-rose-400/30 bg-rose-950/50 px-4 py-3 text-center text-sm text-rose-100">
            {errorMessage}
          </p>
        </div>
      ) : null}
    </div>
  )
}

function inferFormat(src: string): "glb" | "gltf" | "stl" {
  const clean = src.split("?")[0]?.toLowerCase() ?? ""
  if (clean.endsWith(".stl")) return "stl"
  if (clean.endsWith(".gltf")) return "gltf"
  return "glb"
}
