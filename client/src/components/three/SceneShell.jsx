import React, { Component, Suspense, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';

/**
 * Shared physical material presets calibrated to the Liquid Chrome Blue reference:
 * Pure near-black reflections contrasted with icy cyan (#B8EBFA), steel-blue (#7BC8EB),
 * deep petrol shadows (#132B3B), and sharp silver-white (#FFFFFF) specular ribbons.
 */
export const LIQUID_CHROME = {
  color: '#A7DCF2',
  metalness: 0.9,
  roughness: 0.14,
  clearcoat: 1.0,
  clearcoatRoughness: 0.05,
  envMapIntensity: 1.65,
  reflectivity: 1.0,
};

export const SILVER_CHROME = {
  color: '#E2F5FD',
  metalness: 0.86,
  roughness: 0.16,
  clearcoat: 0.85,
  clearcoatRoughness: 0.06,
  envMapIntensity: 1.55,
};

export const DARK_CHROME = {
  color: '#34586E',
  metalness: 0.78,
  roughness: 0.24,
  clearcoat: 0.7,
  clearcoatRoughness: 0.1,
  envMapIntensity: 1.45,
};

export const BRUSHED_STEEL = {
  color: '#B5D4E5',
  metalness: 0.76,
  roughness: 0.28,
  envMapIntensity: 1.4,
};

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return reduced;
}

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

/**
 * High-contrast Liquid Chrome Blue procedural softbox environment:
 * Dark petrol/black negative space between sharp elongated white & icy-cyan
 * Lightformer strips creates realistic molten mercury reflection ribbons.
 */
function LiquidChromeLightRig({ contactShadow = false, shadowY = -1.15 }) {
  return (
    <>
      <ambientLight intensity={0.62} color="#D8EDF8" />
      <hemisphereLight args={['#C6EDFC', '#173142', 1.15]} />

      {/* Soft white front-top key light to reveal forms clearly */}
      <directionalLight position={[5.5, 8.0, 6.5]} intensity={2.6} color="#F7FBFE" />
      {/* Cool cyan fill light from opposite angle for clean material separation */}
      <directionalLight position={[-6.0, 3.0, 2.5]} intensity={1.55} color="#84D1F2" />
      {/* Subtle cool blue rear rim light separating silhouettes from black void */}
      <pointLight position={[4.0, 2.0, -4.5]} intensity={4.2} color="#A6E3FC" distance={18} decay={1.7} />
      <pointLight position={[-3.5, -2.5, 4.0]} intensity={2.8} color="#5BB3DC" distance={16} decay={1.8} />

      <Environment resolution={256} frames={1}>
        {/* Cool petrol-slate studio cyclorama dome (NOT pure black — prevents crushed flat metal faces!) */}
        <mesh scale={50}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshBasicMaterial color="#142C3B" side={THREE.BackSide} />
        </mesh>

        {/* Overhead elongated pure-white specular ribbon */}
        <Lightformer
          form="rect"
          intensity={5.2}
          color="#FFFFFF"
          scale={[18, 2.2, 1]}
          position={[0, 7, 1.5]}
          rotation={[Math.PI / 2.2, 0, 0.25]}
        />
        {/* Upper-left sharp silver-white streak */}
        <Lightformer
          form="rect"
          intensity={4.6}
          color="#F2FBFF"
          scale={[14, 1.4, 1]}
          position={[-6, 3.5, 4]}
          rotation={[0.3, Math.PI / 2.6, -0.4]}
        />
        {/* Right cool icy-cyan strip */}
        <Lightformer
          form="rect"
          intensity={4.2}
          color="#80D4F7"
          scale={[5.5, 14, 1]}
          position={[8, 0.5, 1.5]}
          rotation={[0, -Math.PI / 2.2, 0.15]}
        />
        {/* Front soft fill bounce so front-facing flat panels stay readable */}
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#CDEBF9"
          scale={[16, 8, 1]}
          position={[0, 1.5, 9]}
          rotation={[0, Math.PI, 0]}
        />
        {/* Underside petrol-cyan reflection */}
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#46A6D4"
          scale={[16, 3.0, 1]}
          position={[0, -6.5, 2]}
          rotation={[-Math.PI / 2.1, 0, -0.2]}
        />
        {/* Rear halo carving crisp edge silhouettes */}
        <Lightformer
          form="ring"
          intensity={3.6}
          color="#B8EBFA"
          scale={8.5}
          position={[0, 0.5, -7]}
        />
      </Environment>

      {contactShadow && (
        <ContactShadows
          position={[0, shadowY, 0]}
          opacity={0.55}
          scale={8.5}
          blur={2.6}
          far={4.5}
          resolution={256}
          color="#020406"
          frames={1}
        />
      )}
    </>
  );
}

export default function SceneShell({
  children,
  className = '',
  camera = { position: [0, 0, 5.2], fov: 42 },
  fallbackLabel = '3D Studio View',
  alwaysActive = false,
  interactive = false,
  studioLights = true,
  contactShadow = false,
  shadowY = -1.15,
}) {
  const wrapRef = useRef(null);
  const [inView, setInView] = useState(alwaysActive);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    if (alwaysActive || !wrapRef.current || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '140px 0px' }
    );
    observer.observe(wrapRef.current);
    return () => observer.disconnect();
  }, [alwaysActive]);

  const fallback = (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0B141C] via-[#050608] to-[#132B3B]/45 border border-[#B8EBFA]/14 text-[#7C92A1] font-mono text-[10px] uppercase tracking-[0.2em]">
      <div className="w-12 h-12 rounded-full border border-[#7BC8EB]/50 mb-3 flex items-center justify-center">
        <span className="w-2 h-2 rounded-full bg-[#B8EBFA]" />
      </div>
      <span>{fallbackLabel}</span>
    </div>
  );

  return (
    <div
      ref={wrapRef}
      className={`relative w-full h-full ${interactive ? 'cursor-grab active:cursor-grabbing' : ''} ${className}`}
    >
      {contextLost ? (
        fallback
      ) : (
        <WebGLErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Canvas
              dpr={[1, 1.75]}
              camera={camera}
              frameloop={inView ? 'always' : 'demand'}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: 'high-performance',
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.28,
                outputColorSpace: THREE.SRGBColorSpace,
              }}
              onCreated={({ gl }) => {
                gl.domElement.addEventListener('webglcontextlost', (e) => {
                  e.preventDefault();
                  setContextLost(true);
                });
              }}
            >
              {studioLights && (
                <LiquidChromeLightRig contactShadow={contactShadow} shadowY={shadowY} />
              )}
              {children}
            </Canvas>
          </Suspense>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
