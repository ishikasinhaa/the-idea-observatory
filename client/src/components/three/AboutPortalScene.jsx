import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import SceneShell, { LIQUID_CHROME, SILVER_CHROME, DARK_CHROME, usePrefersReducedMotion } from './SceneShell.jsx';

function PortalArchitecture({ progress = 0 }) {
  const groupRef = useRef();
  const frameARef = useRef();
  const frameBRef = useRef();
  const knotRef = useRef();
  const reduced = usePrefersReducedMotion();
  const edgesGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(2.0, 2.45, 0.05)), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const px = state.pointer.x;
    const py = state.pointer.y;

    if (groupRef.current) {
      const targetY = -0.25 + progress * 0.65 + px * 0.22;
      const targetX = 0.08 - py * 0.14;
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.06;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.06;
    }

    if (frameARef.current) {
      const zA = -0.58 - progress * 0.5;
      frameARef.current.position.z += (zA - frameARef.current.position.z) * 0.08;
    }
    if (frameBRef.current) {
      const zB = 0.58 + progress * 0.5;
      frameBRef.current.position.z += (zB - frameBRef.current.position.z) * 0.08;
    }
    if (!reduced && knotRef.current) {
      knotRef.current.rotation.y += dt * 0.22;
      knotRef.current.rotation.z += dt * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Back dark liquid-chrome monolith */}
      <group ref={frameARef} position={[0, 0, -0.58]}>
        <mesh>
          <boxGeometry args={[2.45, 3.0, 0.1]} />
          <meshPhysicalMaterial {...DARK_CHROME} />
        </mesh>
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[2.12, 2.66, 0.025]} />
          <meshStandardMaterial color="#132B3B" metalness={0.75} roughness={0.22} />
        </mesh>
      </group>

      {/* Center smooth sculpted liquid-chrome ring */}
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[0.68, 0.18, 160, 28, 2, 3]} />
        <meshPhysicalMaterial {...LIQUID_CHROME} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[1.18, 0.024, 14, 72]} />
        <meshPhysicalMaterial {...SILVER_CHROME} />
      </mesh>

      {/* Front floating smoked icy-cyan glass portal */}
      <group ref={frameBRef} position={[0, 0, 0.58]}>
        <mesh>
          <boxGeometry args={[2.0, 2.45, 0.05]} />
          <meshPhysicalMaterial
            color="#B8EBFA"
            transparent
            opacity={0.14}
            roughness={0.06}
            metalness={0.35}
          />
        </mesh>
        <lineSegments geometry={edgesGeo}>
          <lineBasicMaterial color="#B8EBFA" transparent opacity={0.62} />
        </lineSegments>
      </group>
    </group>
  );
}

export default function AboutPortalScene({ progress = 0 }) {
  return (
    <div className="w-full h-[360px] sm:h-[440px]">
      <SceneShell camera={{ position: [0, 0, 5.4], fov: 40 }} fallbackLabel="3D Liquid Chrome Portal">
        <PortalArchitecture progress={progress} />
      </SceneShell>
    </div>
  );
}
