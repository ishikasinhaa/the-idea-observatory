import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import SceneShell, { LIQUID_CHROME, SILVER_CHROME, usePrefersReducedMotion } from './SceneShell.jsx';

function CommunicationBeacon() {
  const pulseA = useRef();
  const pulseB = useRef();
  const dishRef = useRef();
  const reduced = usePrefersReducedMotion();

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (dishRef.current && !reduced) {
      dishRef.current.rotation.y += dt * 0.22;
      dishRef.current.rotation.x = 0.22 + state.pointer.y * 0.15;
    }
    if (!reduced && pulseA.current) {
      const p1 = (t * 0.45) % 1;
      const s1 = 1 + p1 * 1.15;
      pulseA.current.scale.set(s1, s1, 1);
      pulseA.current.material.opacity = 0.65 * (1 - p1);
    }
    if (!reduced && pulseB.current) {
      const p2 = (t * 0.45 + 0.5) % 1;
      const s2 = 1 + p2 * 1.15;
      pulseB.current.scale.set(s2, s2, 1);
      pulseB.current.material.opacity = 0.55 * (1 - p2);
    }
  });

  return (
    <group>
      <Float speed={reduced ? 0 : 1.1} floatIntensity={0.22}>
        <group ref={dishRef}>
          {/* Smooth liquid-chrome core sphere */}
          <mesh>
            <sphereGeometry args={[0.56, 48, 48]} />
            <meshPhysicalMaterial {...LIQUID_CHROME} />
          </mesh>

          {/* Equatorial reflective silver-chrome ring */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.96, 0.036, 18, 72]} />
            <meshPhysicalMaterial {...SILVER_CHROME} />
          </mesh>

          {/* Antenna needle */}
          <mesh position={[0, 0.96, 0]}>
            <cylinderGeometry args={[0.018, 0.03, 1.0, 12]} />
            <meshPhysicalMaterial {...SILVER_CHROME} />
          </mesh>
          <mesh position={[0, 1.48, 0]}>
            <sphereGeometry args={[0.09, 24, 24]} />
            <meshStandardMaterial color="#FFFFFF" emissive="#B8EBFA" emissiveIntensity={1.2} />
          </mesh>
        </group>

        <mesh ref={pulseA} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.98, 1.02, 64]} />
          <meshBasicMaterial color="#B8EBFA" transparent opacity={0.55} side={2} />
        </mesh>
        <mesh ref={pulseB} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.98, 1.02, 64]} />
          <meshBasicMaterial color="#7BC8EB" transparent opacity={0.45} side={2} />
        </mesh>
      </Float>
    </group>
  );
}

export default function ContactBeaconScene() {
  return (
    <div className="w-full h-[250px] sm:h-[290px] bg-gradient-to-br from-[#0B141C] via-[#050608] to-[#0E202C]">
      <SceneShell camera={{ position: [0, 0.42, 4.45], fov: 40 }} fallbackLabel="3D Liquid Chrome Beacon">
        <CommunicationBeacon />
      </SceneShell>
    </div>
  );
}
