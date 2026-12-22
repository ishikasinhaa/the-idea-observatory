import React, { useRef, useState } from 'react';

/**
 * Lightweight, GPU-accelerated pointer-responsive 3D tilt wrapper
 * with a warm porcelain specular sheen sweep.
 */
export default function Tilt3D({
  children,
  className = '',
  maxTilt = 6,
  glare = true,
  scale = 1.01,
}) {
  const ref = useRef(null);
  const [transform, setTransform] = useState({ rx: 0, ry: 0, active: false });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * maxTilt * 2;
    const rx = -(py - 0.5) * maxTilt * 2;
    setTransform({ rx, ry, active: true });
    setGlarePos({ x: px * 100, y: py * 100 });
  };

  const handleLeave = () => {
    setTransform({ rx: 0, ry: 0, active: false });
  };

  return (
    <div className="perspective-1200">
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          transform: `rotateX(${transform.rx}deg) rotateY(${transform.ry}deg) scale(${transform.active ? scale : 1})`,
          transition: transform.active
            ? 'transform 0.12s cubic-bezier(0.2, 0, 0.2, 1)'
            : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={`relative preserve-3d will-change-transform ${className}`}
      >
        {children}
        {glare && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{
              opacity: transform.active ? 0.55 : 0,
              background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,250,242,0.55) 0%, rgba(242,229,216,0.18) 38%, transparent 68%)`,
            }}
          />
        )}
      </div>
    </div>
  );
}
