import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

export default function CertificationArchive({ certifications }) {
  const groups = ['All', ...new Set(certifications.map((c) => c.issuerGroup))];
  const [activeGroup, setActiveGroup] = useState('All');

  const visible = activeGroup === 'All'
    ? certifications
    : certifications.filter((c) => c.issuerGroup === activeGroup);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#EAF6FC]/14" role="tablist" aria-label="Filter certifications by issuer">
        {groups.map((group) => {
          const isActive = activeGroup === group;
          return (
            <button
              key={group}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveGroup(group)}
              className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-[0.12em] border transition-colors ${
                isActive
                  ? 'bg-[#EAF6FC] text-[#050608] border-[#EAF6FC] font-semibold'
                  : 'bg-[#0B1117] text-[#7C92A1] border-[#EAF6FC]/14 hover:border-[#7BC8EB] hover:text-[#FFFFFF]'
              }`}
            >
              {group}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-[#EAF6FC]/12 border-y border-[#EAF6FC]/12">
        {visible.map((cert, idx) => (
          <motion.article
            key={cert.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.03 }}
            className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center hover:bg-[#0B1117]/60 px-2 sm:px-4 -mx-2 sm:-mx-4 transition-colors"
          >
            <div className="md:col-span-1 font-condensed text-2xl font-semibold text-[#7BC8EB]">
              {String(idx + 1).padStart(2, '0')}
            </div>

            <div className="md:col-span-6 space-y-1">
              <h2 className="font-display font-bold text-lg sm:text-xl text-[#FFFFFF] tracking-tight leading-snug">
                {cert.title}
              </h2>
              <p className="text-sm text-[#7C92A1]">{cert.issuer}</p>
            </div>

            <div className="md:col-span-3 flex items-center md:justify-center">
              {cert.distinction ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#7BC8EB]/14 border border-[#7BC8EB]/50 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7BC8EB]">
                  <Award className="w-3 h-3" />
                  {cert.distinction}
                </span>
              ) : (
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7C92A1]">
                  Completed
                </span>
              )}
            </div>

            <div className="md:col-span-2 md:text-right font-mono text-xs text-[#EAF6FC]">
              {cert.date || 'â€”'}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
