import React, { useState, useEffect, useRef } from 'react';
import { Compass } from 'lucide-react';

/**
 * PRESERVED 3D DIGITAL IDENTITY CARD
 * Exact structure, dimensions, proportions, typography, lanyard, swivel clip,
 * optical rings, interactive keywords, acrylic bevel, backing card, chip, barcode,
 * and smooth spring-damped tilt/float — finished in Liquid Chrome Blue.
 */
export default function IdentityPass() {
  const containerRef = useRef(null);
  const badgeRef = useRef(null);
  const glareWarmRef = useRef(null);
  const glareCoolRef = useRef(null);
  const targetRotRef = useRef({ x: 2, y: -3 });
  const currentRotRef = useRef({ x: 2, y: -3 });
  const scrollYRef = useRef(0);
  const [activeKeyword, setActiveKeyword] = useState(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const ny = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

    targetRotRef.current = { x: -ny * 10, y: nx * 12 };

    const glareX = ((e.clientX - rect.left) / rect.width) * 100;
    const glareY = ((e.clientY - rect.top) / rect.height) * 100;

    if (glareWarmRef.current) {
      glareWarmRef.current.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.48) 0%, rgba(184,235,250,0.22) 32%, transparent 66%)`;
    }
    if (glareCoolRef.current) {
      glareCoolRef.current.style.background = `radial-gradient(circle at ${100 - glareX}% ${100 - glareY}%, rgba(123,200,235,0.28) 0%, rgba(36,82,110,0.16) 40%, transparent 72%)`;
    }
  };

  const handleMouseLeave = () => {
    targetRotRef.current = { x: 2, y: -3 };
    if (glareWarmRef.current) {
      glareWarmRef.current.style.background =
        'radial-gradient(circle at 40% 30%, rgba(255,255,255,0.36) 0%, rgba(184,235,250,0.16) 38%, transparent 70%)';
    }
    if (glareCoolRef.current) {
      glareCoolRef.current.style.background =
        'radial-gradient(circle at 75% 80%, rgba(123,200,235,0.22) 0%, transparent 65%)';
    }
    setActiveKeyword(null);
  };

  useEffect(() => {
    const onScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId;
    const animate = (time) => {
      const target = targetRotRef.current;
      const cur = currentRotRef.current;
      cur.x += (target.x - cur.x) * 0.09;
      cur.y += (target.y - cur.y) * 0.09;

      const scrollOffset = Math.min(scrollYRef.current * 0.15, 60);
      const scrollRotate = Math.min(scrollYRef.current * 0.02, 5);
      const floatY = reduced ? 0 : Math.sin(time * 0.0014) * 5.5;

      if (badgeRef.current) {
        badgeRef.current.style.transform = `translate3d(0, ${-scrollOffset + floatY}px, 0) rotateZ(${-1.8 + scrollRotate}deg) rotateX(${cur.x.toFixed(2)}deg) rotateY(${cur.y.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center pt-24 pb-12 select-none perspective-1200"
    >
      {/* 1. LANYARD STRAP */}
      <div className="absolute -top-36 sm:-top-44 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-20">
        <div className="w-8 sm:w-9 h-40 sm:h-48 rounded-b-sm lanyard-band flex flex-col justify-end items-center pb-2 relative">
          <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-black/75 to-transparent" />
        </div>

        {/* Machined Liquid-Chrome Swivel Clip */}
        <div className="relative -mt-1 flex flex-col items-center">
          <div className="w-6 h-3 rounded-t-sm metallic-chrome border border-[#B8EBFA]/60" />
          <div className="w-4 h-4 rounded-full metallic-chrome border border-[#7BC8EB] shadow-sm flex items-center justify-center -my-0.5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#050608]" />
          </div>
          <div className="w-5 h-8 metallic-chrome rounded-b-md border border-[#7BC8EB] shadow-md relative flex justify-center items-end pb-1">
            <div className="w-2.5 h-1.5 rounded-full bg-[#050608]/80" />
          </div>
        </div>
      </div>

      {/* 2. RESTRAINED OPTICAL LENS & ORBITAL RAYS (card geometry unchanged) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[340px] h-[340px] sm:w-[410px] sm:h-[410px] rounded-full border border-[#B8EBFA]/14 shadow-[0_0_70px_rgba(19,64,92,0.32)] relative flex items-center justify-center">
          <div className="w-[290px] h-[290px] sm:w-[355px] sm:h-[355px] rounded-full border border-dashed border-[#7BC8EB]/22 animate-[spin_120s_linear_infinite]" />
          <div className="w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] rounded-full bg-gradient-to-tr from-[#132B3B]/45 via-[#7BC8EB]/12 to-transparent blur-xl" />

          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#B8EBFA]/16 to-transparent" />
          <div className="absolute inset-y-0 w-px bg-gradient-to-b from-transparent via-[#B8EBFA]/16 to-transparent" />
        </div>

        <div className="absolute inset-0 pointer-events-auto flex items-center justify-center">
          <button
            onMouseEnter={() => setActiveKeyword('code')}
            onMouseLeave={() => setActiveKeyword(null)}
            className={`absolute top-4 sm:top-2 left-2 sm:left-4 font-mono text-[11px] font-semibold tracking-wider px-3 py-1 rounded-full border transition-all ${
              activeKeyword === 'code'
                ? 'bg-[#EAF6FC] text-[#050608] border-[#FFFFFF] shadow-chrome scale-110'
                : 'bg-[#0B1117]/90 text-[#B8EBFA] border-[#B8EBFA]/22 hover:border-[#FFFFFF]'
            }`}
          >
            // 01. CODE
          </button>

          <button
            onMouseEnter={() => setActiveKeyword('design')}
            onMouseLeave={() => setActiveKeyword(null)}
            className={`absolute bottom-4 sm:bottom-2 left-6 sm:left-8 font-mono text-[11px] font-semibold tracking-wider px-3 py-1 rounded-full border transition-all ${
              activeKeyword === 'design'
                ? 'bg-[#7BC8EB] text-[#050608] border-[#B8EBFA] shadow-md scale-110'
                : 'bg-[#0B1117]/90 text-[#EAF6FC] border-[#B8EBFA]/22 hover:border-[#7BC8EB]'
            }`}
          >
            // 02. DESIGN
          </button>

          <button
            onMouseEnter={() => setActiveKeyword('impact')}
            onMouseLeave={() => setActiveKeyword(null)}
            className={`absolute top-10 sm:top-8 right-2 sm:right-4 font-mono text-[11px] font-semibold tracking-wider px-3 py-1 rounded-full border transition-all ${
              activeKeyword === 'impact'
                ? 'bg-[#FFFFFF] text-[#050608] border-[#FFFFFF] shadow-md scale-110'
                : 'bg-[#0B1117]/90 text-[#7C92A1] border-[#B8EBFA]/20 hover:border-[#B8EBFA] hover:text-[#FFFFFF]'
            }`}
          >
            // 03. IMPACT
          </button>
        </div>
      </div>

      {/* 3. SUSPENDED LAYERED 3D IDENTITY BADGE */}
      <div
        ref={badgeRef}
        style={{
          transform: 'translate3d(0, 0, 0) rotateZ(-1.8deg) rotateX(2deg) rotateY(-3deg)',
        }}
        className="relative z-10 w-full max-w-[340px] sm:max-w-[365px] preserve-3d cursor-grab active:cursor-grabbing will-change-transform"
      >
        <div
          style={{ transform: 'translateZ(-16px) translateY(5px)' }}
          className="absolute inset-0 rounded-3xl acrylic-backing-card pointer-events-none"
        />

        <div
          style={{ transform: 'translateZ(0px)' }}
          className="relative rounded-3xl acrylic-badge-shell p-6 sm:p-7 overflow-hidden preserve-3d"
        >
          {/* Elongated Mercury-White Specular Reflection */}
          <div
            ref={glareWarmRef}
            className="absolute inset-0 pointer-events-none opacity-45 mix-blend-screen"
            style={{
              background:
                'radial-gradient(circle at 40% 30%, rgba(255,255,255,0.36) 0%, rgba(184,235,250,0.16) 38%, transparent 70%)',
            }}
          />
          {/* Secondary Steel-Cyan Fresnel Edge Reflection */}
          <div
            ref={glareCoolRef}
            className="absolute inset-0 pointer-events-none opacity-55 mix-blend-screen"
            style={{
              background:
                'radial-gradient(circle at 75% 80%, rgba(123,200,235,0.22) 0%, transparent 65%)',
            }}
          />

          <div className="absolute inset-0 rounded-3xl pointer-events-none border border-[#B8EBFA]/22" />

          {/* Slot Punch */}
          <div className="flex justify-center -mt-3 mb-5">
            <div className="w-14 h-3.5 rounded-full bg-[#050608] border border-[#B8EBFA]/28 shadow-inner flex items-center justify-center">
              <div className="w-8 h-1.5 rounded-full bg-[#7BC8EB]/45" />
            </div>
          </div>

          {/* Header */}
          <div className="flex items-start justify-between pb-4 mb-5 border-b border-[#B8EBFA]/14 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FFFFFF] via-[#9CD9F5] to-[#1E4B66] flex items-center justify-center text-[#050608] font-display font-bold text-lg shadow-sm border border-[#FFFFFF]/60">
                IS
              </div>
              <div>
                <div className="font-mono text-[10px] text-[#B8EBFA] font-bold tracking-widest uppercase flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7BC8EB]" />
                  PORTFOLIO PASS
                </div>
                <div className="font-mono text-xs text-[#7C92A1] font-medium">
                  ID // IS-2025-29
                </div>
              </div>
            </div>

            <div className="px-2 py-0.5 rounded bg-[#132B3B]/80 border border-[#B8EBFA]/20 font-mono text-[10px] text-[#EAF6FC] font-semibold">
              FS &bull; AI
            </div>
          </div>

          {/* Core Identity Information */}
          <div className="space-y-4 relative z-10">
            <div>
              <h3 className="font-display font-bold text-3xl tracking-tight liquid-chrome-accent">
                ISHIKA SINHA
              </h3>
              <p className="text-sm font-semibold text-[#B8EBFA] mt-0.5">
                Full-Stack &amp; AI Developer
              </p>
              <p className="text-xs text-[#7C92A1] font-sans">
                Computer Science Undergraduate
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-[#B8EBFA]/14 text-[11px] font-mono">
              <div className="p-2 rounded-lg bg-[#050608]/75 border border-[#B8EBFA]/14">
                <span className="text-[#7C92A1] block uppercase text-[9px]">INSTITUTION</span>
                <span className="text-[#EAF6FC] font-semibold">NIAT × ADYPU</span>
              </div>
              <div className="p-2 rounded-lg bg-[#050608]/75 border border-[#B8EBFA]/14">
                <span className="text-[#7C92A1] block uppercase text-[9px]">LOCATION</span>
                <span className="text-[#EAF6FC] font-semibold">PUNE, INDIA</span>
              </div>
              <div className="p-2 rounded-lg bg-[#050608]/75 border border-[#B8EBFA]/14">
                <span className="text-[#7C92A1] block uppercase text-[9px]">CGPA</span>
                <span className="text-[#B8EBFA] font-bold">8.7 / 10</span>
              </div>
              <div className="p-2 rounded-lg bg-[#050608]/75 border border-[#B8EBFA]/14">
                <span className="text-[#7C92A1] block uppercase text-[9px]">TERM</span>
                <span className="text-[#EAF6FC] font-semibold">2025–2029</span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#B8EBFA]/14 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-9 h-7 rounded-md bg-gradient-to-br from-[#FFFFFF] via-[#7BC8EB] to-[#1B4159] border border-[#B8EBFA]/70 p-1 shadow-xs flex flex-col justify-between">
                  <div className="h-0.5 w-full bg-[#050608]/50" />
                  <div className="h-0.5 w-full bg-[#050608]/50" />
                </div>
                <div className="font-mono text-[9px] text-[#7C92A1] uppercase">
                  B.TECH CS<br />PUNE, INDIA
                </div>
              </div>

              <div className="flex items-center gap-0.5 h-6 opacity-85">
                <span className="w-1 h-full bg-[#EAF6FC] inline-block" />
                <span className="w-0.5 h-full bg-[#7C92A1] inline-block" />
                <span className="w-1.5 h-full bg-[#7BC8EB] inline-block" />
                <span className="w-0.5 h-full bg-[#EAF6FC] inline-block" />
                <span className="w-2 h-full bg-[#B8EBFA] inline-block" />
                <span className="w-0.5 h-full bg-[#7C92A1] inline-block" />
                <span className="w-1 h-full bg-[#EAF6FC] inline-block" />
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-[#B8EBFA]/14 flex items-center justify-between text-[10px] font-mono text-[#7C92A1] relative z-10">
            <span className="flex items-center gap-1 font-semibold text-[#EAF6FC]">
              <Compass className="w-3.5 h-3.5 text-[#7BC8EB]" />
              THE IDEA OBSERVATORY
            </span>
            <span className="text-[#B8EBFA] font-bold">PUNE // 2026</span>
          </div>
        </div>
      </div>
    </div>
  );
}
