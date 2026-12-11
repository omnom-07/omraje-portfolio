import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

/**
 * Organic travertine monolith nested inside brushed terracotta and raw-ochre orbital arcs.
 * Updates strictly in useFrame via damped pointer interpolation (zero React setState).
 */
export function SculpturalMesh({ pointerRef }) {
  const rootRef = useRef(null)
  const terracottaRingRef = useRef(null)
  const ochreRingRef = useRef(null)

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const targetX = pointerRef?.current?.x ?? 0
    const targetY = pointerRef?.current?.y ?? 0
    const elapsed = state.clock.elapsedTime

    if (rootRef.current) {
      const desiredRotY = elapsed * 0.14 + targetX * 0.42
      const desiredRotX = -targetY * 0.26
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        desiredRotY,
        4.2,
        dt,
      )
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        desiredRotX,
        4.2,
        dt,
      )
    }

    if (terracottaRingRef.current) {
      terracottaRingRef.current.rotation.z = elapsed * 0.11
    }

    if (ochreRingRef.current) {
      ochreRingRef.current.rotation.z = -elapsed * 0.08
    }
  })

  return (
    <group ref={rootRef} position={[0, 0.08, 0]}>
      <Float speed={1.25} rotationIntensity={0.16} floatIntensity={0.32}>
        {/* Organic sculpted travertine core */}
        <mesh castShadow receiveShadow>
          <icosahedronGeometry args={[0.92, 6]} />
          <MeshDistortMaterial
            color="#EAE1D3"
            roughness={0.38}
            metalness={0.04}
            distort={0.25}
            speed={1.1}
          />
        </mesh>

        {/* Brushed terracotta inner ring */}
        <group rotation={[0.92, 0.34, 0]}>
          <mesh ref={terracottaRingRef}>
            <torusGeometry args={[1.28, 0.022, 24, 96]} />
            <meshStandardMaterial color="#B35C44" roughness={0.34} metalness={0.36} />
          </mesh>
        </group>

        {/* Raw ochre outer balance ring + charcoal counterweight */}
        <group rotation={[-0.68, 0.84, 0.28]}>
          <group ref={ochreRingRef}>
            <mesh>
              <torusGeometry args={[1.54, 0.012, 16, 96]} />
              <meshStandardMaterial color="#C49A6C" roughness={0.28} metalness={0.62} />
            </mesh>
            <mesh position={[1.54, 0, 0]}>
              <sphereGeometry args={[0.072, 24, 24]} />
              <meshStandardMaterial color="#1C1A17" roughness={0.45} metalness={0.15} />
            </mesh>
          </group>
        </group>
      </Float>
    </group>
  )
}
