import React, { useRef, useState } from 'react';

/**
 * Sculptural 3D Observatory Orrery (Armillary Sphere)
 * Pure CSS preserve-3d brass & terracotta gyroscope with pointer-responsive tilt.
 */
export default function ObservatoryOrrery3D({ size = 'md', className = '' }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 8, y: -12 });

  const dimensions =
    size === 'sm'
      ? 'w-44 h-44 sm:w-52 sm:h-52'
      : size === 'lg'
      ? 'w-64 h-64 sm:w-80 sm:h-80'
      : 'w-56 h-56 sm:w-64 sm:h-64';

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: 8 - py * 26, y: -12 + px * 32 });
  };

  const handleLeave = () => {
    setTilt({ x: 8, y: -12 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative flex items-center justify-center perspective-1200 select-none ${dimensions} ${className}`}
      aria-hidden="true"
    >
      {/* Soft grounded shadow */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-3/5 h-5 rounded-full bg-[#2B1F1B]/12 blur-xl" />

      {/* Interactive 3D gimbal group */}
      <div
        className="relative w-full h-full preserve-3d"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Outer Brass Horizon Ring */}
        <div
          className="absolute inset-0 rounded-full border-[2px] border-[#B88A44]/75 animate-orbit-slow preserve-3d shadow-[0_0_24px_rgba(184,138,68,0.16)]"
        >
          <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#C45A3B] shadow-[0_4px_12px_rgba(196,90,59,0.5)] border border-[#FAF7F2]" />
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#B88A44] border border-white" />
        </div>

        {/* Tilted Terracotta Orbit Ring */}
        <div
          className="absolute inset-[10%] rounded-full border-[1.5px] border-dashed border-[#C45A3B]/65 animate-orbit-tilt preserve-3d"
        >
          <span className="absolute top-1/2 -right-2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#2B1F1B] border border-[#F2E5D8] shadow-md" />
        </div>

        {/* Meridian Ivory Acrylic Ring */}
        <div
          className="absolute inset-[18%] rounded-full border-[1.5px] border-[#E5DBD0] bg-gradient-to-tr from-[#F2E5D8]/15 via-transparent to-[#FFFFFF]/25 animate-orbit-meridian preserve-3d"
        >
          <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#B88A44]" />
        </div>

        {/* Central Sculpted Espresso & Terracotta Core Sphere */}
        <div className="absolute inset-[31%] rounded-full preserve-3d animate-float-gentle">
          <div
            className="w-full h-full rounded-full flex items-center justify-center border border-[#F2E5D8]/50"
            style={{
              background:
                'radial-gradient(circle at 32% 28%, #E07A57 0%, #C45A3B 34%, #5C2F23 72%, #2B1F1B 100%)',
              boxShadow:
                'inset -8px -10px 22px rgba(29,20,17,0.55), inset 6px 6px 16px rgba(255,244,230,0.38), 0 18px 36px rgba(43,31,27,0.22)',
            }}
          >
            <span className="font-mono text-[9px] font-semibold tracking-[0.22em] text-[#FAF7F2]/90 uppercase">
              IS
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
