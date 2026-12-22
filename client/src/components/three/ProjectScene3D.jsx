import React, { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import SceneShell, { LIQUID_CHROME, SILVER_CHROME, DARK_CHROME, BRUSHED_STEEL, usePrefersReducedMotion } from './SceneShell.jsx';

function CalloutPill({ label, accent = '#7BC8EB', position = [0, 0.35, 0] }) {
  return (
    <Html position={position} center distanceFactor={9} zIndexRange={[10, 0]}>
      <div
        className="pointer-events-none select-none whitespace-nowrap px-2 py-0.5 text-[9px] font-mono font-semibold uppercase tracking-[0.14em] text-[#EAF6FC] bg-[#050608]/92 border backdrop-blur-sm shadow-lg"
        style={{ borderColor: accent }}
      >
        <span className="inline-block w-1.5 h-1.5 mr-1.5 align-middle" style={{ backgroundColor: accent }} />
        {label}
      </div>
    </Html>
  );
}

function ConduitTube({ from, to, color = '#7BC8EB', radius = 0.018, emissiveIntensity = 0.25 }) {
  const { position, quaternion, length } = useMemo(() => {
    const start = new THREE.Vector3(...from);
    const end = new THREE.Vector3(...to);
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = dir.length();
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize()
    );
    return { position: mid, quaternion: quat, length: len };
  }, [from, to]);

  return (
    <mesh position={position} quaternion={quaternion}>
      <cylinderGeometry args={[radius, radius, length, 8]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={emissiveIntensity}
        metalness={0.85}
        roughness={0.2}
      />
    </mesh>
  );
}

/* 1. RAILGUARD AI — Liquid-Chrome Locomotive, Brushed Steel Rails, Sleepers & Signal Gantry */
function RailGuardScene() {
  const groupRef = useRef();
  const trainRef = useRef();
  const pulseA = useRef();
  const pulseB = useRef();
  const reduced = usePrefersReducedMotion();
  const [hovered, setHovered] = useState(null);

  const sleepers = useMemo(() => Array.from({ length: 12 }, (_, i) => -2.475 + i * 0.45), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (!reduced && groupRef.current && !hovered) {
      groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.08;
    }
    if (!reduced && trainRef.current) {
      trainRef.current.position.x = Math.sin(t * 0.55) * 1.15 - 0.15;
    }
    if (!reduced && pulseA.current) {
      const s = 1 + Math.sin(t * 2.8) * 0.16;
      pulseA.current.scale.set(s, s, 1);
    }
    if (!reduced && pulseB.current) {
      const s = 1 + Math.sin(t * 2.8 + 1.5) * 0.16;
      pulseB.current.scale.set(s, s, 1);
    }
  });

  const markers = [
    { id: 'track', pos: [-1.05, 0.24, 0.48], color: '#F16B42', label: 'TRACK // INSPECTION POINT', ref: pulseA },
    { id: 'switch', pos: [0.3, 0.24, -0.48], color: '#7BC8EB', label: 'SWITCH // RISK MONITOR', ref: pulseB },
  ];

  return (
    <group ref={groupRef} rotation={[0.26, -0.52, 0]} position={[0, -0.25, 0]} scale={0.95}>
      {/* Clearly defined slate ballast embankment */}
      <mesh position={[0, -0.28, 0]}>
        <boxGeometry args={[5.5, 0.26, 2.05]} />
        <meshStandardMaterial color="#273A47" metalness={0.22} roughness={0.78} />
      </mesh>
      <mesh position={[0, -0.13, 0]}>
        <boxGeometry args={[5.35, 0.06, 1.72]} />
        <meshStandardMaterial color="#3A5161" metalness={0.28} roughness={0.72} />
      </mesh>

      {/* 12 Clearly visible concrete/timber sleepers */}
      {sleepers.map((x) => (
        <group key={x} position={[x, -0.04, 0]}>
          <mesh>
            <boxGeometry args={[0.17, 0.11, 1.48]} />
            <meshStandardMaterial color="#586C7A" metalness={0.18} roughness={0.74} />
          </mesh>
          {[-0.48, 0.48].map((z) => (
            <mesh key={z} position={[0, 0.06, z]}>
              <boxGeometry args={[0.2, 0.025, 0.18]} />
              <meshStandardMaterial color="#C8E0ED" metalness={0.72} roughness={0.28} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Twin Liquid-Chrome I-Profile Railway Rails */}
      {[-0.48, 0.48].map((z) => (
        <group key={z} position={[0, 0.09, z]}>
          <mesh position={[0, -0.02, 0]}>
            <boxGeometry args={[5.4, 0.028, 0.12]} />
            <meshPhysicalMaterial {...BRUSHED_STEEL} />
          </mesh>
          <mesh position={[0, 0.035, 0]}>
            <boxGeometry args={[5.4, 0.085, 0.04]} />
            <meshPhysicalMaterial {...DARK_CHROME} />
          </mesh>
          <mesh position={[0, 0.088, 0]}>
            <boxGeometry args={[5.4, 0.042, 0.085]} />
            <meshPhysicalMaterial {...SILVER_CHROME} />
          </mesh>
        </group>
      ))}

      {/* Sculpted Silver-Steel Locomotive with Crisp Windows, Wheels & Subtle Orange Detail */}
      <group ref={trainRef} position={[-0.2, 0.34, 0]}>
        <mesh position={[0, -0.04, 0]}>
          <boxGeometry args={[1.68, 0.14, 0.84]} />
          <meshStandardMaterial color="#2E4759" metalness={0.55} roughness={0.34} />
        </mesh>
        {[-0.56, 0.56].map((wx) =>
          [-0.45, 0.45].map((wz) => (
            <mesh key={`${wx}-${wz}`} position={[wx, -0.1, wz]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.11, 0.11, 0.065, 22]} />
              <meshStandardMaterial color="#DCEEF8" metalness={0.78} roughness={0.22} />
            </mesh>
          ))
        )}
        <mesh position={[0, 0.22, 0]}>
          <boxGeometry args={[1.64, 0.42, 0.82]} />
          <meshStandardMaterial color="#9EC8DE" metalness={0.58} roughness={0.26} />
        </mesh>
        {/* Subtle silver-blue livery band */}
        <mesh position={[0, 0.14, 0]}>
          <boxGeometry args={[1.66, 0.085, 0.84]} />
          <meshStandardMaterial color="#E6F6FD" metalness={0.65} roughness={0.22} />
        </mesh>
        {/* Thin orange safety trim line along front bumper */}
        <mesh position={[0.83, 0.0, 0]}>
          <boxGeometry args={[0.03, 0.06, 0.78]} />
          <meshStandardMaterial color="#F16B42" emissive="#F16B42" emissiveIntensity={0.65} />
        </mesh>
        <mesh position={[0, 0.47, 0]}>
          <boxGeometry args={[1.52, 0.1, 0.72]} />
          <meshStandardMaterial color="#3B5B70" metalness={0.52} roughness={0.32} />
        </mesh>
        <mesh position={[0.45, 0.54, 0]}>
          <boxGeometry args={[0.42, 0.05, 0.52]} />
          <meshStandardMaterial color="#B8EBFA" emissive="#7BC8EB" emissiveIntensity={0.65} />
        </mesh>
        <mesh position={[0.825, 0.29, 0]}>
          <boxGeometry args={[0.025, 0.2, 0.62]} />
          <meshStandardMaterial color="#102533" metalness={0.75} roughness={0.14} />
        </mesh>
        <mesh position={[-0.825, 0.29, 0]}>
          <boxGeometry args={[0.025, 0.2, 0.62]} />
          <meshStandardMaterial color="#102533" metalness={0.75} roughness={0.14} />
        </mesh>
        {[-0.24, 0.24].map((hz) => (
          <mesh key={hz} position={[0.835, 0.09, hz]}>
            <sphereGeometry args={[0.056, 14, 14]} />
            <meshStandardMaterial color="#FFFFFF" emissive="#FFF1D6" emissiveIntensity={2.2} />
          </mesh>
        ))}
        {[-0.45, 0, 0.45].map((wx) =>
          [-0.415, 0.415].map((wz) => (
            <mesh key={`win-${wx}-${wz}`} position={[wx, 0.3, wz]}>
              <boxGeometry args={[0.28, 0.14, 0.02]} />
              <meshStandardMaterial color="#0F2433" metalness={0.65} roughness={0.16} />
            </mesh>
          ))
        )}
      </group>

      {/* Railway Signal Gantry Mast with subtle orange alert signal */}
      <group position={[1.38, -0.08, -0.92]}>
        <mesh position={[0, 0.02, 0]}>
          <boxGeometry args={[0.36, 0.18, 0.36]} />
          <meshStandardMaterial color="#4D6678" metalness={0.45} roughness={0.48} />
        </mesh>
        <mesh position={[0, 0.85, 0]}>
          <cylinderGeometry args={[0.055, 0.072, 1.65, 16]} />
          <meshStandardMaterial color="#CBE3F0" metalness={0.72} roughness={0.26} />
        </mesh>
        <mesh position={[0, 1.56, 0.42]}>
          <boxGeometry args={[0.09, 0.09, 0.92]} />
          <meshStandardMaterial color="#B5D4E5" metalness={0.72} roughness={0.28} />
        </mesh>
        <ConduitTube from={[0, 1.15, 0.04]} to={[0, 1.54, 0.56]} color="#B8EBFA" radius={0.022} emissiveIntensity={0.08} />
        <mesh position={[0, 1.44, 0.78]}>
          <boxGeometry args={[0.2, 0.48, 0.2]} />
          <meshStandardMaterial color="#273D4D" metalness={0.48} roughness={0.38} />
        </mesh>
        <mesh position={[-0.105, 1.57, 0.78]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.055, 0.055, 0.03, 18]} />
          <meshStandardMaterial color="#F16B42" emissive="#F16B42" emissiveIntensity={2.0} />
        </mesh>
        <mesh position={[-0.105, 1.44, 0.78]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.048, 0.048, 0.03, 18]} />
          <meshStandardMaterial color="#7BC8EB" emissive="#7BC8EB" emissiveIntensity={0.85} />
        </mesh>
        <mesh position={[-0.105, 1.31, 0.78]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.048, 0.048, 0.03, 18]} />
          <meshStandardMaterial color="#58B78C" emissive="#58B78C" emissiveIntensity={0.55} />
        </mesh>
      </group>

      {/* Trackside Relay Cabinet */}
      <group position={[-1.65, 0.14, -0.92]}>
        <mesh>
          <boxGeometry args={[0.48, 0.56, 0.34]} />
          <meshPhysicalMaterial {...DARK_CHROME} />
        </mesh>
        <mesh position={[0, 0.31, 0]}>
          <boxGeometry args={[0.52, 0.05, 0.38]} />
          <meshPhysicalMaterial {...SILVER_CHROME} />
        </mesh>
        <mesh position={[0, 0.12, 0.175]}>
          <boxGeometry args={[0.14, 0.05, 0.02]} />
          <meshStandardMaterial color="#B8EBFA" emissive="#7BC8EB" emissiveIntensity={1.1} />
        </mesh>
      </group>

      <ConduitTube from={[-1.4, -0.04, -0.78]} to={[-1.05, 0.16, 0.48]} color="#B8EBFA" radius={0.015} emissiveIntensity={0.45} />

      {markers.map((m) => {
        const isHov = hovered === m.id;
        return (
          <group
            key={m.id}
            position={m.pos}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHovered(m.id);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              setHovered(null);
              document.body.style.cursor = 'auto';
            }}
          >
            <mesh position={[0, 0.18, 0]} scale={isHov ? 1.32 : 1}>
              <octahedronGeometry args={[0.14, 0]} />
              <meshPhysicalMaterial {...(isHov ? SILVER_CHROME : LIQUID_CHROME)} />
            </mesh>
            <mesh ref={m.ref} position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.24, 0.31, 48]} />
              <meshBasicMaterial color={m.color} transparent opacity={isHov ? 0.95 : 0.65} side={THREE.DoubleSide} />
            </mesh>
            {isHov && <CalloutPill label={m.label} accent={m.color} position={[0, 0.56, 0]} />}
          </group>
        );
      })}
    </group>
  );
}

/* 2. SMART WASTE ORGANIZER — Satin Metallic Sorting Bins + Liquid-Chrome Optical Scanner */
function WasteScene() {
  const scannerRef = useRef();
  const groupRef = useRef();
  const reduced = usePrefersReducedMotion();
  const [activeBin, setActiveBin] = useState(null);

  const bins = useMemo(
    () => [
      { id: 'yellow', x: -1.5, color: '#E4C25A', label: 'PLASTIC // RECYCLABLE', item: 'bottle' },
      { id: 'blue', x: -0.5, color: '#4BA3D9', label: 'PAPER // RECYCLABLE', item: 'carton' },
      { id: 'green', x: 0.5, color: '#4CB88A', label: 'ORGANIC // COMPOST', item: 'organic' },
      { id: 'red', x: 1.5, color: '#D96868', label: 'HAZARDOUS // ISOLATE', item: 'battery' },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (!reduced && groupRef.current && !activeBin) {
      groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.09;
    }
    if (!reduced && scannerRef.current) {
      scannerRef.current.position.x = Math.sin(t * 0.85) * 1.55;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.24, -0.22, 0]} position={[0, -0.35, 0]} scale={0.92}>
      <mesh position={[0, -0.14, 0]}>
        <boxGeometry args={[4.4, 0.16, 1.8]} />
        <meshPhysicalMaterial {...DARK_CHROME} />
      </mesh>
      <mesh position={[0, -0.05, 0.89]}>
        <boxGeometry args={[4.4, 0.03, 0.04]} />
        <meshStandardMaterial color="#B8EBFA" emissive="#7BC8EB" emissiveIntensity={0.85} />
      </mesh>

      {bins.map((bin) => {
        const isHov = activeBin === bin.id;
        return (
          <group
            key={bin.id}
            position={[bin.x, 0.48, 0]}
            onPointerOver={(e) => {
              e.stopPropagation();
              setActiveBin(bin.id);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              setActiveBin(null);
              document.body.style.cursor = 'auto';
            }}
            onClick={(e) => {
              e.stopPropagation();
              setActiveBin(activeBin === bin.id ? null : bin.id);
            }}
          >
            <mesh scale={isHov ? [1.05, 1.04, 1.05] : [1, 1, 1]}>
              <boxGeometry args={[0.74, 1.08, 0.72]} />
              <meshPhysicalMaterial
                color={bin.color}
                metalness={0.55}
                roughness={0.22}
                clearcoat={0.75}
                clearcoatRoughness={0.14}
              />
            </mesh>
            <mesh position={[0, 0.25, 0.365]}>
              <boxGeometry args={[0.48, 0.18, 0.04]} />
              <meshStandardMaterial color="#0A1219" roughness={0.5} />
            </mesh>
            <mesh position={[0, -0.1, 0.366]}>
              <boxGeometry args={[0.38, 0.2, 0.02]} />
              <meshPhysicalMaterial {...SILVER_CHROME} />
            </mesh>
            <mesh position={[0, 0.58, 0]}>
              <boxGeometry args={[0.8, 0.1, 0.78]} />
              <meshPhysicalMaterial {...SILVER_CHROME} />
            </mesh>
            <mesh position={[0, 0.66, -0.02]}>
              <boxGeometry args={[0.68, 0.08, 0.64]} />
              <meshPhysicalMaterial color={bin.color} metalness={0.62} roughness={0.2} clearcoat={0.7} />
            </mesh>

            <group position={[0, 1.12 + (isHov ? 0.12 : 0), 0]}>
              {bin.item === 'bottle' && (
                <group rotation={[0.25, 0.2, -0.35]}>
                  <mesh>
                    <cylinderGeometry args={[0.11, 0.11, 0.3, 18]} />
                    <meshPhysicalMaterial color="#CBE8F6" transparent opacity={0.82} roughness={0.12} metalness={0.35} />
                  </mesh>
                  <mesh position={[0, 0.19, 0]}>
                    <cylinderGeometry args={[0.045, 0.055, 0.09, 14]} />
                    <meshPhysicalMaterial color={bin.color} metalness={0.6} roughness={0.25} />
                  </mesh>
                </group>
              )}
              {bin.item === 'carton' && (
                <mesh rotation={[0.2, 0.45, 0.15]}>
                  <boxGeometry args={[0.28, 0.22, 0.2]} />
                  <meshPhysicalMaterial {...BRUSHED_STEEL} />
                </mesh>
              )}
              {bin.item === 'organic' && (
                <mesh rotation={[0.3, 0, 0.4]}>
                  <dodecahedronGeometry args={[0.14, 0]} />
                  <meshPhysicalMaterial color="#83C4AD" metalness={0.5} roughness={0.28} />
                </mesh>
              )}
              {bin.item === 'battery' && (
                <group rotation={[0.2, 0, 0.35]}>
                  <mesh>
                    <cylinderGeometry args={[0.095, 0.095, 0.28, 16]} />
                    <meshPhysicalMaterial color={bin.color} metalness={0.65} roughness={0.22} />
                  </mesh>
                  <mesh position={[0, 0.16, 0]}>
                    <cylinderGeometry args={[0.045, 0.045, 0.05, 14]} />
                    <meshPhysicalMaterial {...SILVER_CHROME} />
                  </mesh>
                </group>
              )}
            </group>

            {isHov && <CalloutPill label={bin.label} accent="#B8EBFA" position={[0, 1.62, 0]} />}
          </group>
        );
      })}

      {/* Icy-Cyan Optical Vision Scanner */}
      <group ref={scannerRef} position={[0, 0.85, 0]}>
        <mesh position={[0, 0.72, 0]}>
          <boxGeometry args={[0.14, 0.1, 1.48]} />
          <meshPhysicalMaterial {...SILVER_CHROME} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <planeGeometry args={[0.03, 1.55]} />
          <meshBasicMaterial color="#B8EBFA" transparent opacity={0.48} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.05, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[1.38, 1.55]} />
          <meshBasicMaterial color="#7BC8EB" transparent opacity={0.14} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.65, 0]}>
          <boxGeometry args={[0.06, 0.04, 1.32]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#B8EBFA" emissiveIntensity={1.8} />
        </mesh>
      </group>
    </group>
  );
}

/* 3. SAGARA / COGNITIA — Liquid Chrome Sonar Sweep & Bathymetric Relief */
function SagaraScene() {
  const sweepRef = useRef();
  const pingRef = useRef();
  const groupRef = useRef();
  const reduced = usePrefersReducedMotion();
  const [hoveredId, setHoveredId] = useState(null);

  const terrainGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(4.4, 4.4, 24, 24);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const h = Math.sin(x * 1.15) * Math.cos(y * 1.15) * 0.16 + Math.sin((x + y) * 0.7) * 0.08;
      pos.setZ(i, h);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const anomalies = useMemo(
    () => [
      { id: 'A1', pos: [0.95, 0.16, -0.62], label: 'DEBRIS A1', color: '#FFFFFF' },
      { id: 'B2', pos: [-1.05, 0.12, 0.48], label: 'ANOMALY B2', color: '#7BC8EB' },
      { id: 'C3', pos: [0.22, 0.1, 1.05], label: 'CLUSTER C3', color: '#B8EBFA' },
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (!reduced && sweepRef.current) sweepRef.current.rotation.z -= dt * 0.9;
    if (!reduced && pingRef.current) {
      const p = (t * 0.48) % 1;
      const s = 0.25 + p * 1.7;
      pingRef.current.scale.set(s, s, 1);
      pingRef.current.material.opacity = 0.72 * (1 - p);
    }
    if (!reduced && groupRef.current && !hoveredId) groupRef.current.rotation.y += dt * 0.06;
  });

  return (
    <group ref={groupRef} rotation={[0.42, 0.25, 0]} position={[0, -0.15, 0]} scale={0.95}>
      <mesh geometry={terrainGeo} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.45, 0]}>
        <meshStandardMaterial color="#1B3E54" metalness={0.35} roughness={0.62} />
      </mesh>
      <mesh geometry={terrainGeo} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.43, 0]}>
        <meshBasicMaterial color="#7BC8EB" wireframe transparent opacity={0.45} />
      </mesh>

      {[0.65, 1.25, 1.88].map((r, i) => (
        <mesh key={r} rotation={[Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
          <torusGeometry args={[r, i === 2 ? 0.02 : 0.014, 12, 96]} />
          <meshBasicMaterial color={i === 1 ? '#B8EBFA' : '#7BC8EB'} transparent opacity={i === 2 ? 0.72 : 0.48} />
        </mesh>
      ))}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[3.8, 0.012]} />
        <meshBasicMaterial color="#B8EBFA" transparent opacity={0.32} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[0, -0.01, 0]}>
        <planeGeometry args={[3.8, 0.012]} />
        <meshBasicMaterial color="#B8EBFA" transparent opacity={0.32} />
      </mesh>

      <group ref={sweepRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <mesh>
          <circleGeometry args={[1.88, 36, 0, 0.72]} />
          <meshBasicMaterial color="#7BC8EB" transparent opacity={0.28} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.94, 0, 0.01]}>
          <planeGeometry args={[1.88, 0.032]} />
          <meshBasicMaterial color="#FFFFFF" side={THREE.DoubleSide} />
        </mesh>
      </group>

      <mesh ref={pingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[1.0, 1.05, 64]} />
        <meshBasicMaterial color="#B8EBFA" transparent opacity={0.6} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.14, 0.18, 0.18, 24]} />
        <meshPhysicalMaterial {...SILVER_CHROME} />
      </mesh>
      <mesh position={[0, 0.16, 0]}>
        <sphereGeometry args={[0.075, 20, 20]} />
        <meshStandardMaterial color="#FFFFFF" emissive="#B8EBFA" emissiveIntensity={1.6} />
      </mesh>

      {anomalies.map((a) => {
        const isHov = hoveredId === a.id;
        return (
          <group
            key={a.id}
            position={a.pos}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredId(a.id);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              setHoveredId(null);
              document.body.style.cursor = 'auto';
            }}
          >
            <mesh position={[0, -0.45, 0]} rotation={[0.4, 0.8, 0.2]}>
              <boxGeometry args={[0.3, 0.16, 0.22]} />
              <meshPhysicalMaterial {...DARK_CHROME} />
            </mesh>
            <mesh position={[0, -0.1, 0]}>
              <cylinderGeometry args={[0.014, 0.014, 0.56, 8]} />
              <meshBasicMaterial color={a.color} />
            </mesh>
            <mesh position={[0, 0.22, 0]} scale={isHov ? 1.35 : 1}>
              <octahedronGeometry args={[0.13, 0]} />
              <meshPhysicalMaterial {...SILVER_CHROME} />
            </mesh>
            <mesh position={[0, -0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.2, 0.26, 32]} />
              <meshBasicMaterial color={a.color} transparent opacity={0.75} side={THREE.DoubleSide} />
            </mesh>
            {isHov && <CalloutPill label={a.label} accent={a.color} position={[0, 0.58, 0]} />}
          </group>
        );
      })}
    </group>
  );
}

function PacketPulse({ from, to, color, offset = 0 }) {
  const ref = useRef();
  const reduced = usePrefersReducedMotion();
  const start = useMemo(() => new THREE.Vector3(...from), [from]);
  const end = useMemo(() => new THREE.Vector3(...to), [to]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = reduced ? 0.5 : (state.clock.elapsedTime * 0.55 + offset) % 1;
    ref.current.position.lerpVectors(start, end, t);
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.052, 12, 12]} />
      <meshStandardMaterial color="#FFFFFF" emissive={color} emissiveIntensity={1.8} />
    </mesh>
  );
}

/* 4. SAARTHI — Liquid-Chrome Database Vault, Processing Core & Animated Pathways */
function SaarthiScene() {
  const groupRef = useRef();
  const reduced = usePrefersReducedMotion();
  const [hoveredRole, setHoveredRole] = useState(null);

  const roles = useMemo(
    () => [
      { id: 'admin', label: 'ADMIN', pos: [-1.58, 0.58, 0.62], color: '#FFFFFF' },
      { id: 'head', label: 'BUREAU HEAD', pos: [1.58, 0.58, 0.62], color: '#B8EBFA' },
      { id: 'officer', label: 'OFFICER', pos: [1.58, 0.58, -0.62], color: '#7BC8EB' },
      { id: 'auditor', label: 'AUDITOR', pos: [-1.58, 0.58, -0.62], color: '#9EC2D6' },
    ],
    []
  );

  useFrame((_, delta) => {
    if (!reduced && groupRef.current && !hoveredRole) {
      groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.12;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]} scale={0.94}>
      {[-0.58, -0.32, -0.06].map((y, i) => (
        <group key={y} position={[0, y, 0]}>
          <mesh>
            <cylinderGeometry args={[0.72, 0.72, 0.18, 36]} />
            <meshPhysicalMaterial {...(i === 1 ? DARK_CHROME : BRUSHED_STEEL)} />
          </mesh>
          <mesh position={[0, 0.095, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.68, 0.018, 12, 48]} />
            <meshPhysicalMaterial {...SILVER_CHROME} />
          </mesh>
        </group>
      ))}

      <ConduitTube from={[0, 0.04, 0]} to={[0, 0.78, 0]} color="#B8EBFA" radius={0.04} emissiveIntensity={0.4} />

      <group position={[0, 0.85, 0]}>
        <mesh>
          <sphereGeometry args={[0.38, 36, 36]} />
          <meshPhysicalMaterial {...LIQUID_CHROME} />
        </mesh>
      </group>

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.58, 0]}>
        <torusGeometry args={[1.72, 0.018, 12, 96]} />
        <meshPhysicalMaterial {...SILVER_CHROME} />
      </mesh>

      {roles.map((r, idx) => {
        const isHov = hoveredRole === r.id;
        return (
          <group key={r.id}>
            <ConduitTube from={[0, 0.85, 0]} to={r.pos} color={r.color} radius={0.022} emissiveIntensity={isHov ? 0.9 : 0.35} />
            <PacketPulse from={[0, 0.85, 0]} to={r.pos} color="#B8EBFA" offset={idx * 0.25} />
            <ConduitTube from={[0, -0.06, 0]} to={[r.pos[0], r.pos[1] - 0.14, r.pos[2]]} color="#3D6E8A" radius={0.012} emissiveIntensity={0.15} />
            <group
              position={r.pos}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredRole(r.id);
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                setHoveredRole(null);
                document.body.style.cursor = 'auto';
              }}
            >
              <mesh scale={isHov ? 1.18 : 1}>
                <cylinderGeometry args={[0.26, 0.3, 0.22, 6]} />
                <meshPhysicalMaterial {...DARK_CHROME} />
              </mesh>
              <mesh position={[0, 0.16, 0]}>
                <sphereGeometry args={[0.12, 24, 24]} />
                <meshPhysicalMaterial {...(isHov ? SILVER_CHROME : LIQUID_CHROME)} />
              </mesh>
              {isHov && <CalloutPill label={r.label} accent="#B8EBFA" position={[0, 0.48, 0]} />}
            </group>
          </group>
        );
      })}
    </group>
  );
}

/* 5. UPCHAAR — Liquid-Chrome Medical Token + Patient & Doctor Portals */
function UpchaarScene() {
  const groupRef = useRef();
  const tokenRef = useRef();
  const reduced = usePrefersReducedMotion();

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!reduced && groupRef.current) {
      groupRef.current.rotation.y = -0.22 + Math.sin(state.clock.elapsedTime * 0.45) * 0.16;
    }
    if (!reduced && tokenRef.current) tokenRef.current.rotation.y += dt * 0.65;
  });

  return (
    <group ref={groupRef} position={[0, -0.08, 0]} scale={0.94}>
      <mesh position={[0, -0.92, 0]}>
        <boxGeometry args={[4.1, 0.12, 1.35]} />
        <meshPhysicalMaterial {...DARK_CHROME} />
      </mesh>
      <ConduitTube from={[-1.35, -0.82, 0]} to={[0, -0.22, 0]} color="#7BC8EB" radius={0.018} emissiveIntensity={0.45} />
      <ConduitTube from={[1.35, -0.82, 0]} to={[0, -0.22, 0]} color="#B8EBFA" radius={0.018} emissiveIntensity={0.45} />

      <group position={[-1.45, 0.08, 0.15]} rotation={[0, 0.28, 0]}>
        <CalloutPill label="PATIENT" accent="#7BC8EB" position={[0, 0.98, 0]} />
        <mesh>
          <boxGeometry args={[1.25, 1.55, 0.07]} />
          <meshPhysicalMaterial {...SILVER_CHROME} />
        </mesh>
        <mesh position={[0, 0.56, 0.045]}>
          <boxGeometry args={[1.05, 0.18, 0.02]} />
          <meshStandardMaterial color="#132B3B" />
        </mesh>
        <mesh position={[-0.12, 0.18, 0.045]}>
          <boxGeometry args={[0.8, 0.12, 0.02]} />
          <meshStandardMaterial color="#3D6E8A" />
        </mesh>
        <mesh position={[-0.02, -0.06, 0.045]}>
          <boxGeometry args={[1.0, 0.12, 0.02]} />
          <meshStandardMaterial color="#7BC8EB" />
        </mesh>
        <mesh position={[0, -0.44, 0.045]}>
          <boxGeometry args={[1.0, 0.34, 0.02]} />
          <meshStandardMaterial color="#0B1A24" />
        </mesh>
      </group>

      <group ref={tokenRef} position={[0, 0.22, 0.28]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.62, 0.62, 0.14, 48]} />
          <meshPhysicalMaterial {...LIQUID_CHROME} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.62, 0.04, 16, 64]} />
          <meshPhysicalMaterial {...SILVER_CHROME} />
        </mesh>
        {[-0.085, 0.085].map((z) => (
          <group key={z} position={[0, 0, z]}>
            <mesh>
              <boxGeometry args={[0.16, 0.48, 0.04]} />
              <meshStandardMaterial color="#FFFFFF" emissive="#B8EBFA" emissiveIntensity={0.8} />
            </mesh>
            <mesh>
              <boxGeometry args={[0.48, 0.16, 0.04]} />
              <meshStandardMaterial color="#FFFFFF" emissive="#B8EBFA" emissiveIntensity={0.8} />
            </mesh>
          </group>
        ))}
      </group>

      <group position={[1.45, 0.08, 0.15]} rotation={[0, -0.28, 0]}>
        <CalloutPill label="DOCTOR" accent="#B8EBFA" position={[0, 0.98, 0]} />
        <mesh>
          <boxGeometry args={[1.25, 1.55, 0.07]} />
          <meshStandardMaterial color="#26495E" metalness={0.42} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.56, 0.045]}>
          <boxGeometry args={[1.05, 0.18, 0.02]} />
          <meshStandardMaterial color="#B8EBFA" emissive="#7BC8EB" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[0, 0.18, 0.045]}>
          <boxGeometry args={[1.0, 0.1, 0.02]} />
          <meshStandardMaterial color="#7C92A1" />
        </mesh>
        <mesh position={[-0.1, -0.06, 0.045]}>
          <boxGeometry args={[0.8, 0.1, 0.02]} />
          <meshStandardMaterial color="#7BC8EB" />
        </mesh>
        <mesh position={[0, -0.44, 0.045]}>
          <boxGeometry args={[1.0, 0.34, 0.02]} />
          <meshStandardMaterial color="#132B3B" />
        </mesh>
      </group>
    </group>
  );
}

/* 6. PANICPATCH — Liquid-Chrome Wearable Safety Badge + Interactive SOS + Mobile Device */
function PanicPatchScene() {
  const badgeRef = useRef();
  const ringRef = useRef();
  const reduced = usePrefersReducedMotion();
  const [sosActive, setSosActive] = useState(false);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const speed = sosActive ? 1.45 : 0.6;
    if (!reduced && badgeRef.current) {
      badgeRef.current.rotation.y = Math.sin(t * 0.55) * 0.25;
      badgeRef.current.position.y = Math.sin(t * 1.1) * 0.08;
    }
    if (!reduced && ringRef.current) {
      const p = (t * speed) % 1;
      const s = 1 + p * (sosActive ? 1.35 : 0.95);
      ringRef.current.scale.set(s, s, 1);
      ringRef.current.material.opacity = (sosActive ? 0.9 : 0.65) * (1 - p);
    }
  });

  return (
    <group position={[0, -0.05, 0]} scale={0.94}>
      <group ref={badgeRef} position={[-0.95, 0.08, 0.1]}>
        <mesh position={[0, 1.05, 0]}>
          <torusGeometry args={[0.18, 0.045, 16, 36]} />
          <meshPhysicalMaterial {...SILVER_CHROME} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.92, 0.92, 0.24, 48]} />
          <meshStandardMaterial color="#94BDD3" metalness={0.78} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0, 0.08]}>
          <torusGeometry args={[0.88, 0.052, 18, 64]} />
          <meshPhysicalMaterial {...SILVER_CHROME} />
        </mesh>
        <mesh position={[0, 0, 0.11]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.58, 0.62, 0.08, 36]} />
          <meshPhysicalMaterial {...DARK_CHROME} />
        </mesh>
        <mesh
          position={[0, 0, sosActive ? 0.13 : 0.16]}
          rotation={[Math.PI / 2, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            setSosActive((prev) => !prev);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
          }}
        >
          <cylinderGeometry args={[0.45, 0.47, 0.09, 36]} />
          <meshStandardMaterial
            color={sosActive ? '#FFFFFF' : '#7BC8EB'}
            emissive={sosActive ? '#B8EBFA' : '#4FA3CC'}
            emissiveIntensity={sosActive ? 1.85 : 0.72}
            roughness={0.14}
            metalness={0.7}
          />
        </mesh>
        {sosActive && <CalloutPill label="SOS SIGNAL ACTIVE" accent="#FFFFFF" position={[0, 1.38, 0.2]} />}
        <mesh position={[0, 0.71, 0.13]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#B8EBFA" emissiveIntensity={sosActive ? 2.2 : 1.5} />
        </mesh>
        <mesh ref={ringRef} position={[0, 0, 0.15]}>
          <ringGeometry args={[0.96, 1.02, 64]} />
          <meshBasicMaterial color={sosActive ? '#FFFFFF' : '#7BC8EB'} transparent opacity={0.6} side={THREE.DoubleSide} />
        </mesh>
      </group>

      <ConduitTube from={[-0.08, 0.25, 0.1]} to={[1.05, 0.25, 0.05]} color="#B8EBFA" radius={0.018} emissiveIntensity={0.65} />
      <ConduitTube from={[-0.08, -0.05, 0.1]} to={[1.05, -0.05, 0.05]} color="#7BC8EB" radius={0.015} emissiveIntensity={0.55} />

      <group position={[1.45, 0.04, 0]} rotation={[0, -0.35, 0]}>
        <mesh>
          <boxGeometry args={[0.96, 1.72, 0.1]} />
          <meshPhysicalMaterial {...SILVER_CHROME} />
        </mesh>
        <mesh position={[0, 0, 0.056]}>
          <boxGeometry args={[0.84, 1.56, 0.015]} />
          <meshStandardMaterial color="#06121A" roughness={0.12} metalness={0.75} />
        </mesh>
        <mesh position={[0, 0.44, 0.068]}>
          <boxGeometry args={[0.68, 0.24, 0.015]} />
          <meshStandardMaterial color="#B8EBFA" emissive="#7BC8EB" emissiveIntensity={sosActive ? 1.5 : 0.7} />
        </mesh>
        <mesh position={[0, 0.06, 0.068]}>
          <boxGeometry args={[0.68, 0.12, 0.015]} />
          <meshStandardMaterial color="#7BC8EB" emissive="#7BC8EB" emissiveIntensity={0.45} />
        </mesh>
        <mesh position={[0, -0.22, 0.068]}>
          <boxGeometry args={[0.68, 0.22, 0.015]} />
          <meshStandardMaterial color="#132B3B" />
        </mesh>
      </group>
    </group>
  );
}

const CAMERA_PRESETS = {
  railguard: { position: [-0.25, 1.65, 5.2], fov: 39 },
  waste: { position: [0.15, 1.45, 5.1], fov: 40 },
  sagara: { position: [0, 1.75, 4.9], fov: 40 },
  saarthi: { position: [0, 1.45, 5.15], fov: 39 },
  upchaar: { position: [0, 0.65, 4.95], fov: 40 },
  panicpatch: { position: [0.15, 0.4, 4.85], fov: 39 },
};

export default function ProjectScene3D({ type, interactive = true, className = '' }) {
  const cam = CAMERA_PRESETS[type] || { position: [0, 1.25, 5.0], fov: 40 };

  const renderScene = () => {
    switch (type) {
      case 'railguard': return <RailGuardScene />;
      case 'saarthi': return <SaarthiScene />;
      case 'sagara': return <SagaraScene />;
      case 'waste': return <WasteScene />;
      case 'panicpatch': return <PanicPatchScene />;
      case 'upchaar':
      default: return <UpchaarScene />;
    }
  };

  return (
    <div className={`w-full h-full min-h-[240px] bg-gradient-to-br from-[#0F1E29] via-[#070B10] to-[#132A3A] ${className}`}>
      <SceneShell
        camera={cam}
        interactive={interactive}
        contactShadow
        shadowY={-0.78}
        fallbackLabel={`${type.toUpperCase()} // 3D MODEL`}
      >
        {renderScene()}
        {interactive && (
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.08}
            maxPolarAngle={Math.PI * 0.72}
            minPolarAngle={Math.PI * 0.2}
          />
        )}
      </SceneShell>
    </div>
  );
}
