import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import SceneShell, { LIQUID_CHROME, SILVER_CHROME, usePrefersReducedMotion } from './SceneShell.jsx';

/**
 * Controlled Hero Backdrop Sculpture:
 * Confined strictly to the RIGHT side behind the preserved 3D Identity Card
 * so the left headline ("Turning Ideas Into Meaningful Solutions.") sits on
 * clean, unobstructed #050608 negative space.
 */
function LiquidChromeSculpture({ scrollFactor = 0 }) {
  const knotRef = useRef();
  const ribbonRef = useRef();
  const ringRef = useRef();
  const keyLightRef = useRef();
  const reduced = usePrefersReducedMotion();

  // Ribbon strictly anchored on the right edge / behind the ID card (x >= 1.3)
  const ribbonGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.55, -2.15, -1.9),
      new THREE.Vector3(2.9, -0.75, -1.5),
      new THREE.Vector3(2.15, 0.85, -1.3),
      new THREE.Vector3(3.45, 2.0, -1.75),
      new THREE.Vector3(4.6, 0.9, -2.4),
    ]);
    return new THREE.TubeGeometry(curve, 112, 0.085, 20, false);
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const px = state.pointer.x;
    const py = state.pointer.y;

    if (keyLightRef.current) {
      keyLightRef.current.position.x += (px * 3.0 + 3.0 - keyLightRef.current.position.x) * 0.06;
      keyLightRef.current.position.y += (py * 2.4 + 1.4 - keyLightRef.current.position.y) * 0.06;
    }

    if (reduced) return;

    if (knotRef.current) {
      knotRef.current.rotation.y += dt * 0.14;
      knotRef.current.rotation.x = 0.25 + py * 0.14 + scrollFactor * 0.4;
      knotRef.current.rotation.z = -0.15 + px * 0.1;
    }
    if (ribbonRef.current) {
      ribbonRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.06 + scrollFactor * 0.16;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += dt * 0.1;
    }
  });

  return (
    <>
      <pointLight ref={keyLightRef} position={[3.0, 1.4, 3.8]} intensity={3.8} color="#E6F8FF" distance={15} decay={1.8} />

      {/* Right-edge sculptural liquid-chrome ribbon */}
      <mesh ref={ribbonRef} geometry={ribbonGeo}>
        <meshPhysicalMaterial {...LIQUID_CHROME} />
      </mesh>

      {/* Subtle liquid-chrome sculpture tucked behind the Identity Card */}
      <group position={[2.65, -0.08, -1.85]} scale={0.82}>
        <Float speed={reduced ? 0 : 0.9} rotationIntensity={0.06} floatIntensity={0.2}>
          <mesh ref={knotRef}>
            <torusKnotGeometry args={[0.98, 0.24, 180, 32, 2, 3]} />
            <meshPhysicalMaterial {...LIQUID_CHROME} />
          </mesh>
        </Float>

        {/* Single restrained halo ring */}
        <mesh ref={ringRef} rotation={[1.12, -0.35, 0]}>
          <torusGeometry args={[2.15, 0.018, 14, 112]} />
          <meshPhysicalMaterial {...SILVER_CHROME} />
        </mesh>
      </group>
    </>
  );
}

export default function HeroBackdropScene({ scrollFactor = 0 }) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden" aria-hidden="true">
      <SceneShell
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        alwaysActive
        fallbackLabel="Liquid Chrome Optics"
      >
        <LiquidChromeSculpture scrollFactor={scrollFactor} />
      </SceneShell>
    </div>
  );
}
