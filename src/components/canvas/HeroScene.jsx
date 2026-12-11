import { Canvas } from '@react-three/fiber'
import { CanvasLighting } from './CanvasLighting.jsx'
import { SculpturalMesh } from './SculpturalMesh.jsx'

/**
 * Lazy-loaded Three.js / React Three Fiber sculptural canvas.
 * Kept lightweight (dpr capped [1, 2], zero external HDR fetches).
 */
export default function HeroScene({ pointerRef, onContextLost }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.15, 4.65], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          'webglcontextlost',
          (event) => {
            event.preventDefault()
            onContextLost?.()
          },
          { once: true },
        )
      }}
      className="h-full w-full"
    >
      <CanvasLighting />
      <SculpturalMesh pointerRef={pointerRef} />
    </Canvas>
  )
}
