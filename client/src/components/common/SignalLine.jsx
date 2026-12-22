import React from 'react';
import { motion } from 'framer-motion';

/**
 * Restrained Liquid-Chrome hairline technical divider.
 */
export default function SignalLine({ label, index, className = '' }) {
  return (
    <div className={`relative flex items-center gap-4 ${className}`}>
      {index && (
        <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#7BC8EB] shrink-0">
          {index}
        </span>
      )}
      <div className="relative flex-1 h-px bg-[#B8EBFA]/14 overflow-visible">
        <motion.div
          className="absolute inset-y-0 left-0 origin-left"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{
            width: '48%',
            height: '1px',
            background: 'linear-gradient(90deg, #B8EBFA 0%, #3D6E8A 60%, transparent 100%)',
          }}
        />
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[5px] h-[5px] bg-[#B8EBFA]" aria-hidden="true" />
        <span className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-2.5 bg-[#B8EBFA]/28" aria-hidden="true" />
      </div>
      {label && (
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7C92A1] shrink-0">
          {label}
        </span>
      )}
    </div>
  );
}
