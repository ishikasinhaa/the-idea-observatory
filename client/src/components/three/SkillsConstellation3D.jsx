import React, { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import SceneShell, { LIQUID_CHROME, SILVER_CHROME, DARK_CHROME, usePrefersReducedMotion } from './SceneShell.jsx';

const NODE_COORDS = [
  [0, 1.82, 0.28],
  [1.72, 0.85, 0.42],
  [1.62, -0.92, -0.28],
  [0, -1.74, 0.36],
  [-1.68, -0.88, 0.22],
  [-1.72, 0.88, -0.32],
];

function ConstellationNodes({ categories, activeCatId, onSelect }) {
  const groupRef = useRef();
  const ringRef = useRef();
  const reduced = usePrefersReducedMotion();
  const [hoveredId, setHoveredId] = useState(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!reduced && groupRef.current) {
      groupRef.current.rotation.y += dt * 0.065;
    }
    if (!reduced && ringRef.current) {
      ringRef.current.rotation.z -= dt * 0.14;
    }
  });

  const connections = useMemo(() => {
    return categories.map((cat, idx) => {
      const target = NODE_COORDS[idx] || [0, 0, 0];
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(target[0] * 0.5, target[1] * 0.5, target[2] * 0.5 + 0.34),
        new THREE.Vector3(...target)
      );
      const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(28));
      return { id: cat.id, geo };
    });
  }, [categories]);

  return (
    <group ref={groupRef}>
      {/* Guide Orbital Rings */}
      <mesh rotation={[Math.PI / 2, 0.2, 0]}>
        <torusGeometry args={[1.95, 0.018, 12, 96]} />
        <meshPhysicalMaterial {...DARK_CHROME} />
      </mesh>
      <mesh ref={ringRef} rotation={[1.1, 0.45, 0]}>
        <torusGeometry args={[1.38, 0.02, 12, 80]} />
        <meshPhysicalMaterial {...LIQUID_CHROME} />
      </mesh>

      {/* Central Liquid-Chrome IS Core */}
      <mesh>
        <sphereGeometry args={[0.56, 48, 48]} />
        <meshPhysicalMaterial {...LIQUID_CHROME} />
      </mesh>
      <Html center distanceFactor={8} zIndexRange={[10, 0]}>
        <div className="pointer-events-none select-none font-display font-bold text-sm tracking-widest text-[#050608] drop-shadow">
          IS
        </div>
      </Html>

      {/* Clean chrome connection curves */}
      {connections.map((conn) => {
        const isActive = conn.id === activeCatId || conn.id === hoveredId;
        return (
          <line key={conn.id} geometry={conn.geo}>
            <lineBasicMaterial
              color={isActive ? '#FFFFFF' : '#7BC8EB'}
              transparent
              opacity={isActive ? 0.95 : 0.38}
            />
          </line>
        );
      })}

      {/* Orbiting Metallic Category Spheres */}
      {categories.map((cat, idx) => {
        const pos = NODE_COORDS[idx] || [0, 0, 0];
        const isActive = cat.id === activeCatId;
        const isHovered = cat.id === hoveredId;

        return (
          <group key={cat.id} position={pos}>
            <mesh
              scale={isActive ? 1.32 : isHovered ? 1.18 : 1}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(cat);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredId(cat.id);
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                setHoveredId(null);
                document.body.style.cursor = 'auto';
              }}
            >
              <sphereGeometry args={[0.25, 32, 32]} />
              <meshPhysicalMaterial
                {...(isActive ? SILVER_CHROME : isHovered ? LIQUID_CHROME : DARK_CHROME)}
              />
            </mesh>
            <Html position={[0, -0.46, 0]} center distanceFactor={9} zIndexRange={[5, 0]}>
              <button
                type="button"
                onClick={() => onSelect(cat)}
                className={`whitespace-nowrap px-2.5 py-0.5 border font-mono text-[9px] uppercase tracking-[0.14em] transition-all ${
                  isActive
                    ? 'bg-[#EAF6FC] text-[#050608] border-[#FFFFFF] font-semibold'
                    : 'bg-[#050608]/90 text-[#EAF6FC] border-[#B8EBFA]/24 hover:border-[#B8EBFA]'
                }`}
              >
                {cat.shortLabel}
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

export default function SkillsConstellation3D({ categories, activeCatId, onSelect }) {
  return (
    <div className="relative w-full h-[380px] sm:h-[480px] bg-gradient-to-br from-[#0B141C] via-[#050608] to-[#0D1E2A] border border-[#B8EBFA]/14 overflow-hidden">
      <div className="pointer-events-none absolute top-3.5 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7C92A1] z-10">
        CONSTELLATION // DRAG TO ORBIT • CLICK NODE
      </div>
      <div className="pointer-events-none absolute bottom-3.5 right-4 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7C92A1] z-10">
        06 CLUSTERS • CENTRAL IS CORE
      </div>
      <SceneShell
        camera={{ position: [0, 0.25, 5.45], fov: 44 }}
        interactive
        fallbackLabel="3D Liquid Chrome Constellation"
      >
        <ConstellationNodes categories={categories} activeCatId={activeCatId} onSelect={onSelect} />
        <OrbitControls enableZoom={false} enablePan={false} dampingFactor={0.08} enableDamping />
      </SceneShell>
    </div>
  );
}
