import React from 'react';

/**
 * Pure near-black studio backdrop with restrained petrol-blue washes,
 * quiet grid texture, and clean negative space behind hero typography.
 */
export default function OrbitalBackground({ variant = 'home' }) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {variant === 'home' && (
        <>
          <div className="absolute -top-40 right-[-6%] h-[620px] w-[620px] rounded-full bg-gradient-to-bl from-[#163A50]/42 via-[#0B1A24]/22 to-transparent blur-3xl" />
          <div className="absolute bottom-0 left-[-10%] h-[360px] w-[360px] rounded-full bg-gradient-to-tr from-[#0F2432]/20 to-transparent blur-3xl" />
        </>
      )}

      {variant !== 'home' && (
        <>
          <div className="absolute -top-28 right-0 h-[500px] w-[500px] rounded-full bg-gradient-to-bl from-[#163A50]/34 to-transparent blur-3xl" />
          <div className="absolute bottom-0 left-10 h-[340px] w-[340px] rounded-full bg-gradient-to-tr from-[#132B3B]/20 to-transparent blur-3xl" />
        </>
      )}

      {/* Quiet technical coordinate grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_32%,transparent_88%)]" />

      {/* Subtle framing hairlines at outer viewport margins only */}
      <svg className="absolute inset-0 w-full h-full opacity-18" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
        <line x1="56" y1="0" x2="56" y2="900" stroke="#B8EBFA" strokeOpacity="0.14" strokeWidth="0.6" />
        <line x1="1384" y1="0" x2="1384" y2="900" stroke="#B8EBFA" strokeOpacity="0.14" strokeWidth="0.6" />
      </svg>

      <div className="absolute inset-0 studio-grain" />
    </div>
  );
}
