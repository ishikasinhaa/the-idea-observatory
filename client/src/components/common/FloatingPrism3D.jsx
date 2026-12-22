import React from 'react';

/**
 * Floating 3D rotated architectural prism cube in Espresso, Terracotta & Brass.
 * Used as a sculptural accent on Achievements and Leadership pages.
 */
export default function FloatingPrism3D({ label = '2026', sublabel = 'OBSERVATORY', className = '' }) {
  return (
    <div className={`relative flex items-center justify-center perspective-1200 w-44 h-44 select-none ${className}`} aria-hidden="true">
      {/* Grounded warm shadow */}
      <div className="absolute bottom-2 w-24 h-5 rounded-full bg-[#2B1F1B]/18 blur-lg" />

      {/* Outer brass floating orbital ring */}
      <div className="absolute inset-1 rounded-full border border-[#B88A44]/55 animate-orbit-slow" />

      {/* Rotating 3D Cube */}
      <div className="relative w-24 h-24 preserve-3d animate-orbit-meridian">
        {/* Front */}
        <div
          style={{ transform: 'translateZ(48px)' }}
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#C45A3B] to-[#9E3F26] border border-[#F2E5D8]/40 flex flex-col items-center justify-center text-[#FAF7F2] shadow-inner"
        >
          <span className="font-display font-bold text-xl tracking-tight">{label}</span>
          <span className="font-mono text-[7px] tracking-[0.2em] opacity-80">{sublabel}</span>
        </div>
        {/* Back */}
        <div
          style={{ transform: 'rotateY(180deg) translateZ(48px)' }}
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#2B1F1B] to-[#1D1411] border border-[#B88A44]/40 flex items-center justify-center text-[#F2E5D8] font-display font-bold text-lg"
        >
          IS
        </div>
        {/* Right */}
        <div
          style={{ transform: 'rotateY(90deg) translateZ(48px)' }}
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#F2E5D8] to-[#E2CEB8] border border-[#FFFFFF]/80 flex items-center justify-center font-mono text-[9px] tracking-[0.2em] text-[#2B1F1B] font-semibold"
        >
          BUILD
        </div>
        {/* Left */}
        <div
          style={{ transform: 'rotateY(-90deg) translateZ(48px)' }}
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#B88A44] to-[#946C30] border border-[#FAF7F2]/40 flex items-center justify-center font-mono text-[9px] tracking-[0.2em] text-[#FAF7F2] font-semibold"
        >
          AI
        </div>
        {/* Top */}
        <div
          style={{ transform: 'rotateX(90deg) translateZ(48px)' }}
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#FAF7F2] to-[#EFE3D3] border border-[#E5DBD0]"
        />
        {/* Bottom */}
        <div
          style={{ transform: 'rotateX(-90deg) translateZ(48px)' }}
          className="absolute inset-0 rounded-xl bg-[#2B1F1B]"
        />
      </div>
    </div>
  );
}
