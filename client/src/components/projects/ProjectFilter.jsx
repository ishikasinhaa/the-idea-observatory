import React from 'react';
import { motion } from 'framer-motion';

export default function ProjectFilter({ options, active, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by category">
      {options.map((option) => {
        const isActive = active === option;
        return (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option)}
            className={`relative px-4 py-2 text-xs font-mono uppercase tracking-[0.12em] border transition-colors ${
              isActive
                ? 'text-[#050608] border-[#7BC8EB] font-semibold'
                : 'text-[#7C92A1] border-[#EAF6FC]/16 hover:border-[#7BC8EB]/60 hover:text-[#FFFFFF] bg-[#0B1117]/60'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="project-filter-active"
                className="absolute inset-0 bg-[#7BC8EB] -z-10"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            {option}
          </button>
        );
      })}
    </div>
  );
}
