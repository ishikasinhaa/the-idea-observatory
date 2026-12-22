import React, { useState } from 'react';

/**
 * Interactive 3D isometric layered glass/terracotta/espresso stack
 * representing Code, AI & Vision, and Product Design.
 * Expands along Z-depth on hover or focus.
 */
export default function IsometricStack3D() {
  const [expanded, setExpanded] = useState(false);

  const layers = [
    {
      id: 'design',
      label: '03 // Product Design',
      sub: 'Editorial UI & Systems',
      bg: 'bg-gradient-to-br from-[#FFFFFF] to-[#F2E5D8]',
      border: 'border-[#E5DBD0]',
      text: 'text-[#2B1F1B]',
      subText: 'text-[#6B5D54]',
      zBase: 54,
      zExpanded: 96,
      edge: '#DECBB5',
    },
    {
      id: 'ai',
      label: '02 // AI & Vision',
      sub: 'Gemini • OpenCV • LLMs',
      bg: 'bg-gradient-to-br from-[#D66A48] to-[#A8482D]',
      border: 'border-[#E59B82]/60',
      text: 'text-[#FAF7F2]',
      subText: 'text-[#FBF0EA]/85',
      zBase: 26,
      zExpanded: 44,
      edge: '#823620',
    },
    {
      id: 'code',
      label: '01 // Full-Stack Code',
      sub: 'React • Node.js • PostgreSQL',
      bg: 'bg-gradient-to-br from-[#3A2B26] to-[#1D1411]',
      border: 'border-[#B88A44]/40',
      text: 'text-[#FAF7F2]',
      subText: 'text-[#F2E5D8]/80',
      zBase: -4,
      zExpanded: -10,
      edge: '#140D0B',
    },
  ];

  return (
    <div
      className="relative w-full min-h-[340px] sm:min-h-[390px] flex flex-col items-center justify-center perspective-1200 select-none cursor-pointer"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      onClick={() => setExpanded((prev) => !prev)}
      role="button"
      tabIndex={0}
      aria-label="Interactive 3D stack of Code, AI and Vision, and Product Design layers"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setExpanded((prev) => !prev);
        }
      }}
    >
      {/* Ambient base glow */}
      <div className="absolute bottom-8 w-52 h-16 rounded-full bg-[#C45A3B]/15 blur-2xl pointer-events-none" />

      <div
        className="relative w-52 h-52 sm:w-60 sm:h-60 preserve-3d"
        style={{
          transform: expanded
            ? 'rotateX(56deg) rotateZ(-36deg) translateY(8px)'
            : 'rotateX(58deg) rotateZ(-32deg) translateY(16px)',
          transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {layers.map((layer) => {
          const z = expanded ? layer.zExpanded : layer.zBase;
          return (
            <div
              key={layer.id}
              style={{
                transform: `translateZ(${z}px)`,
                boxShadow: `0 18px 34px rgba(43,31,27,0.18), 0 6px 0 ${layer.edge}`,
                transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className={`absolute inset-0 rounded-2xl border p-5 flex flex-col justify-between ${layer.bg} ${layer.border}`}
            >
              <div className="flex items-center justify-between">
                <span className={`font-mono text-[9px] uppercase tracking-[0.18em] font-semibold ${layer.subText}`}>
                  {layer.label}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#B88A44]" />
              </div>
              <div className={`font-display font-bold text-sm tracking-tight ${layer.text}`}>
                {layer.sub}
              </div>
            </div>
          );
        })}
      </div>

      <span className="mt-10 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B5D54]">
        {expanded ? 'Expanded 3D Stack — Click or Leave' : 'Hover or Tap to Separate 3D Layers'}
      </span>
    </div>
  );
}
