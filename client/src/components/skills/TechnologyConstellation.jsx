import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Tilt3D from '../common/Tilt3D.jsx';

const NODE_POSITIONS = [
  { x: 50, y: 12 },
  { x: 84, y: 31 },
  { x: 84, y: 69 },
  { x: 50, y: 88 },
  { x: 16, y: 69 },
  { x: 16, y: 31 },
];

export default function TechnologyConstellation({ categories, projects }) {
  const [activeCatId, setActiveCatId] = useState(categories[0].id);
  const [activeSkillName, setActiveSkillName] = useState(categories[0].items[0].name);

  const activeCategory = categories.find((c) => c.id === activeCatId) || categories[0];
  const activeSkill =
    activeCategory.items.find((s) => s.name === activeSkillName) || activeCategory.items[0];
  const linkedProject = activeSkill?.linkedProject
    ? projects.find((p) => p.slug === activeSkill.linkedProject)
    : null;

  const handleSelectCategory = (cat) => {
    setActiveCatId(cat.id);
    setActiveSkillName(cat.items[0].name);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      <div className="lg:col-span-7">
        {/* Desktop Interactive 3D Constellation Stage */}
        <Tilt3D maxTilt={3.5} scale={1.005} glare={false} className="hidden md:block rounded-3xl">
          <div className="relative w-full aspect-[16/13] rounded-3xl bg-white/80 backdrop-blur-md border border-[#E5DBD0] overflow-hidden shadow-[0_18px_48px_rgba(43,31,27,0.07)]">
            <div className="absolute inset-0 bg-tech-grid opacity-40 [mask-image:radial-gradient(circle_at_center,black_35%,transparent_88%)]" />

            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <circle cx="50" cy="50" r="22" fill="none" stroke="#E5DBD0" strokeWidth="0.32" />
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="#B88A44"
                strokeOpacity="0.45"
                strokeWidth="0.35"
                strokeDasharray="1.5 1.8"
              />

              {categories.map((cat, idx) => {
                const pos = NODE_POSITIONS[idx] || { x: 50, y: 50 };
                const isActive = cat.id === activeCatId;
                return (
                  <g key={cat.id}>
                    <line
                      x1="50"
                      y1="50"
                      x2={pos.x}
                      y2={pos.y}
                      stroke={isActive ? '#C45A3B' : '#E5DBD0'}
                      strokeWidth={isActive ? '0.68' : '0.35'}
                      strokeDasharray={isActive ? '1.8 1.2' : 'none'}
                      className={isActive ? 'signal-path-pulse' : ''}
                      style={{ transition: 'stroke 0.25s ease, stroke-width 0.25s ease' }}
                    />
                    <line
                      x1={pos.x}
                      y1={pos.y}
                      x2={NODE_POSITIONS[(idx + 1) % categories.length].x}
                      y2={NODE_POSITIONS[(idx + 1) % categories.length].y}
                      stroke="#E5DBD0"
                      strokeOpacity="0.7"
                      strokeWidth="0.22"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Central 3D Gyroscope Orb with IS Monogram */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 perspective-1200">
              <div className="relative w-32 h-32 flex items-center justify-center preserve-3d">
                {/* Dual 3D tilted brass/terracotta orbital rings */}
                <div className="absolute inset-0 rounded-full border border-[#B88A44]/75 animate-orbit-slow" />
                <div className="absolute inset-1.5 rounded-full border border-dashed border-[#C45A3B]/65 animate-orbit-tilt" />

                {/* 3D shaded Espresso/Terracotta Sphere */}
                <div
                  className="w-24 h-24 rounded-full flex flex-col items-center justify-center text-[#FAF7F2] select-none border border-[#F2E5D8]/45"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 26%, #D66A48 0%, #8C3B24 38%, #2B1F1B 82%)',
                    boxShadow:
                      'inset -8px -10px 20px rgba(20,13,11,0.6), inset 5px 5px 14px rgba(255,244,230,0.3), 0 18px 40px rgba(43,31,27,0.28)',
                  }}
                >
                  <span className="font-display font-bold text-2xl tracking-wider text-white leading-none">
                    IS
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#F2E5D8] mt-1">
                    Core Orb
                  </span>
                </div>
              </div>
            </div>

            {categories.map((cat, idx) => {
              const pos = NODE_POSITIONS[idx] || { x: 50, y: 50 };
              const isActive = cat.id === activeCatId;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  onMouseEnter={() => handleSelectCategory(cat)}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 px-4 py-2.5 rounded-full border text-left transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-[#C45A3B] ${
                    isActive
                      ? 'bg-[#C45A3B] text-white border-[#C45A3B] shadow-[0_12px_28px_rgba(196,90,59,0.32)]'
                      : 'bg-white/95 text-[#241C18] border-[#E5DBD0] hover:border-[#C45A3B] shadow-sm'
                  }`}
                  aria-pressed={isActive}
                >
                  <span className={`block font-mono text-[9px] uppercase tracking-[0.16em] ${isActive ? 'text-[#FBF0EA]' : 'text-[#6B5D54]'}`}>
                    0{idx + 1} • {cat.items.length} nodes
                  </span>
                  <span className="block font-display text-xs font-bold whitespace-nowrap">
                    {cat.shortLabel}
                  </span>
                </motion.button>
              );
            })}

            <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-[#6B5D54] pointer-events-none">
              <span>Hover or select a category node</span>
              <span>Interactive 3D Stage</span>
            </div>
          </div>
        </Tilt3D>

        {/* Mobile Touch-Friendly Node Selector */}
        <div className="md:hidden space-y-4">
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#2B1F1B] text-[#FAF7F2]">
            <div className="w-11 h-11 rounded-full bg-[#C45A3B] border border-[#F2E5D8]/40 flex items-center justify-center font-display font-bold text-lg shrink-0">
              IS
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E0B97C] block">
                Technology Constellation
              </span>
              <span className="text-xs text-[#F2E5D8]">
                Tap a category below to inspect technologies
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {categories.map((cat, idx) => {
              const isActive = cat.id === activeCatId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    isActive
                      ? 'bg-[#C45A3B] text-white border-[#C45A3B]'
                      : 'bg-white border-[#E5DBD0] text-[#241C18]'
                  }`}
                  aria-pressed={isActive}
                >
                  <span className={`block font-mono text-[9px] uppercase tracking-wider ${isActive ? 'text-[#FBF0EA]' : 'text-[#6B5D54]'}`}>
                    0{idx + 1}
                  </span>
                  <span className="block font-display text-xs font-bold mt-0.5 leading-snug">
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Inspector Panel */}
      <div className="lg:col-span-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="p-6 sm:p-8 rounded-2xl bg-white/95 border border-[#E5DBD0] space-y-6 shadow-[0_12px_32px_rgba(43,31,27,0.05)]"
          >
            <div className="space-y-2 pb-5 border-b border-[#E5DBD0]">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C45A3B] block">
                Active Category
              </span>
              <h2 className="font-display font-bold text-2xl text-[#241C18] tracking-tight">
                {activeCategory.label}
              </h2>
              <p className="text-sm text-[#6B5D54] leading-relaxed">
                {activeCategory.description}
              </p>
            </div>

            <div className="space-y-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B5D54] block">
                Select Technology
              </span>
              <div className="flex flex-wrap gap-2">
                {activeCategory.items.map((item) => {
                  const isSelected = activeSkill?.name === item.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setActiveSkillName(item.name)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                        isSelected
                          ? 'bg-[#2B1F1B] text-[#FAF7F2] border-[#2B1F1B]'
                          : 'bg-[#FAF7F2] text-[#241C18] border-[#E5DBD0] hover:border-[#C45A3B]'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeSkill && (
              <div className="pt-5 border-t border-[#E5DBD0] space-y-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C45A3B] font-semibold">
                  Technical Context
                </div>
                <h3 className="font-display font-bold text-lg text-[#241C18]">
                  {activeSkill.name}
                </h3>
                <p className="text-sm text-[#6B5D54] leading-relaxed">
                  {activeSkill.note}
                </p>

                {linkedProject && (
                  <Link
                    to={`/projects/${linkedProject.slug}`}
                    className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#C45A3B] hover:text-[#2B1F1B] transition-colors"
                  >
                    <span>Applied in {linkedProject.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
