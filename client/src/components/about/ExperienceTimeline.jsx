import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function ExperienceTimeline({ items }) {
  const [activeIndex, setActiveIndex] = useState(2);

  return (
    <div className="relative pl-7 sm:pl-9">
      <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-[#EAF6FC]/16" aria-hidden="true">
        <div
          className="w-[1.5px] bg-[#7BC8EB] transition-all duration-500"
          style={{ height: `${((activeIndex + 1) / items.length) * 100}%` }}
        />
      </div>

      <ol className="space-y-8">
        {items.map((item, idx) => {
          const isActive = activeIndex === idx;
          return (
            <motion.li
              key={item.period}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="w-full text-left group focus:outline-none"
                aria-expanded={isActive}
              >
                <span
                  className={`absolute -left-[28px] sm:-left-[34px] top-1.5 w-3 h-3 border transition-all ${
                    isActive
                      ? 'bg-[#7BC8EB] border-[#7BC8EB] ring-4 ring-[#7BC8EB]/20 scale-110'
                      : 'bg-[#050608] border-[#7C92A1] group-hover:border-[#7BC8EB]'
                  }`}
                  aria-hidden="true"
                />

                <div className={`pb-6 border-b transition-colors ${isActive ? 'border-[#7BC8EB]/45' : 'border-[#EAF6FC]/12'}`}>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] mb-1.5">
                    <span className="font-semibold text-[#7BC8EB]">{item.period}</span>
                    <span className="text-[#7C92A1] uppercase tracking-[0.16em] text-[10px]">{item.phase}</span>
                  </div>

                  <h3 className={`font-display font-bold text-lg sm:text-xl tracking-tight transition-colors ${isActive ? 'text-[#FFFFFF]' : 'text-[#EAF6FC]/80 group-hover:text-[#7BC8EB]'}`}>
                    {item.title}
                  </h3>

                  <p className="text-xs font-mono text-[#7C92A1] mt-0.5">{item.organization}</p>

                  {isActive && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.25 }}
                      className="text-sm text-[#7C92A1] leading-relaxed mt-3 max-w-2xl overflow-hidden"
                    >
                      {item.detail}
                    </motion.p>
                  )}
                </div>
              </button>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
