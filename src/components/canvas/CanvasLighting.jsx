import { ContactShadows, Environment, Lightformer } from '@react-three/drei'

/**
 * Local studio lighting and procedural Lightformer reflections (zero external HDR fetches).
 */
export function CanvasLighting() {
  return (
    <>
      <ambientLight intensity={0.62} color="#F7F4EF" />
      <directionalLight position={[4.5, 5.5, 4]} intensity={1.45} color="#FFF8EE" />
      <directionalLight position={[-4, -1.5, -3]} intensity={0.45} color="#D8E0D5" />
      <pointLight position={[2.2, -1.2, 2.8]} intensity={0.55} color="#C49A6C" />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#FFF7EC"
          position={[3, 4, 4]}
          scale={[5, 5, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="circle"
          intensity={0.9}
          color="#C97A63"
          position={[-4, 1, 2]}
          scale={3.5}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.7}
          color="#EFEAE1"
          position={[0, -4, 1]}
          scale={[6, 3, 1]}
          target={[0, 0, 0]}
        />
      </Environment>

      <ContactShadows
        position={[0, -1.55, 0]}
        opacity={0.26}
        scale={5.2}
        blur={2.5}
        far={3.2}
        resolution={256}
        color="#1C1A17"
      />
    </>
  )
}
