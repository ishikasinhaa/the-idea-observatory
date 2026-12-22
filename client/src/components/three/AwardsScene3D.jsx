import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import SceneShell, { LIQUID_CHROME, SILVER_CHROME, DARK_CHROME, usePrefersReducedMotion } from './SceneShell.jsx';

function AwardSculpture() {
  const sculptRef = useRef();
  const ringARef = useRef();
  const ringBRef = useRef();
  const reduced = usePrefersReducedMotion();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (reduced) return;
    if (sculptRef.current) sculptRef.current.rotation.y += dt * 0.28;
    if (ringARef.current) ringARef.current.rotation.z += dt * 0.2;
    if (ringBRef.current) ringBRef.current.rotation.z -= dt * 0.14;
  });

  return (
    <group>
      <Float speed={reduced ? 0 : 1.2} floatIntensity={0.22}>
        <group ref={sculptRef}>
          {/* Sculptural liquid-chrome award knot */}
          <mesh position={[0, 0.26, 0]}>
            <torusKnotGeometry args={[0.58, 0.19, 160, 28, 2, 3]} />
            <meshPhysicalMaterial {...LIQUID_CHROME} />
          </mesh>
          {/* Machined dark-chrome hexagonal base */}
          <mesh position={[0, -0.96, 0]}>
            <cylinderGeometry args={[0.72, 0.94, 0.22, 6]} />
            <meshPhysicalMaterial {...DARK_CHROME} />
          </mesh>
          <mesh position={[0, -0.84, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.72, 0.018, 12, 48]} />
            <meshPhysicalMaterial {...SILVER_CHROME} />
          </mesh>
        </group>

        <mesh ref={ringARef} position={[0, 0.26, 0]} rotation={[1.25, 0.25, 0]}>
          <torusGeometry args={[1.45, 0.022, 16, 96]} />
          <meshPhysicalMaterial {...SILVER_CHROME} />
        </mesh>
        <mesh ref={ringBRef} position={[0, 0.26, 0]} rotation={[0.45, 0.95, 0]}>
          <torusGeometry args={[1.68, 0.015, 12, 96]} />
          <meshPhysicalMaterial {...DARK_CHROME} />
        </mesh>
      </Float>
    </group>
  );
}

export default function AwardsScene3D() {
  return (
    <div className="w-full h-[260px] sm:h-[310px] bg-gradient-to-br from-[#0B141C] via-[#050608] to-[#0E202C]">
      <SceneShell camera={{ position: [0, 0.12, 4.65], fov: 40 }} contactShadow shadowY={-1.15} fallbackLabel="3D Liquid Chrome Award">
        <AwardSculpture />
      </SceneShell>
    </div>
  );
}
