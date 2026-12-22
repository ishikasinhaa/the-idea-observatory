import React from 'react';
import {
  TrainFront,
  Shield,
  Waves,
  ScanEye,
  Radio,
  Stethoscope,
} from 'lucide-react';

/**
 * Refined Warm Ivory, Terracotta, Espresso & Brass technical schematics
 * for all 6 projects — zero blue tones, zero fake screenshots/metrics.
 */
export default function ProjectVisuals({ type, compact = false }) {
  const heightClass = compact ? 'h-full min-h-[210px]' : 'h-full min-h-[280px] sm:min-h-[360px]';

  switch (type) {
    case 'railguard':
      return (
        <div className={`relative w-full ${heightClass} overflow-hidden bg-gradient-to-br from-[#2B1F1B] via-[#3A2721] to-[#1D1411] text-[#FAF7F2] p-5 sm:p-7 flex flex-col justify-between`}>
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(242,229,216,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,229,216,0.22) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <svg className="absolute inset-0 w-full h-full opacity-60" viewBox="0 0 600 320" preserveAspectRatio="xMidYMid slice">
            <path d="M 40 240 L 180 180 L 340 165 L 560 90" stroke="#F2E5D8" strokeWidth="1.5" fill="none" />
            <path d="M 40 256 L 184 196 L 344 181 L 560 106" stroke="#C45A3B" strokeWidth="2.2" fill="none" />
            <path d="M 250 173 L 320 220 L 450 220" stroke="#B88A44" strokeWidth="1.3" strokeDasharray="4 4" fill="none" />
            <circle cx="180" cy="180" r="6" fill="#2B1F1B" stroke="#EFE3D3" strokeWidth="2" />
            <circle cx="340" cy="165" r="8" fill="#C45A3B" stroke="#FAF7F2" strokeWidth="2" />
            <circle cx="450" cy="220" r="5" fill="#2B1F1B" stroke="#B88A44" strokeWidth="1.6" />
            <circle cx="520" cy="105" r="5" fill="#F2E5D8" />
            <circle cx="340" cy="165" r="24" stroke="#C45A3B" strokeOpacity="0.65" strokeWidth="1" strokeDasharray="3 4" fill="none" />
            <circle cx="340" cy="165" r="42" stroke="#B88A44" strokeOpacity="0.35" strokeWidth="1" fill="none" />
          </svg>

          <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#F2E5D8]">
            <span className="inline-flex items-center gap-1.5">
              <TrainFront className="w-3.5 h-3.5 text-[#E07A57]" />
              Schematic // Predictive Rail Maintenance
            </span>
            <span className="px-2 py-0.5 rounded bg-white/10 border border-[#F2E5D8]/20">GEMINI API</span>
          </div>

          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-auto pt-8">
            {['Tracks', 'Signals', 'Switches', 'Electrical'].map((asset, i) => (
              <div
                key={asset}
                className="px-3 py-2 rounded-lg bg-white/8 backdrop-blur-sm border border-[#F2E5D8]/20 font-mono text-[10px]"
              >
                <span className="text-[#E0B97C] block">NODE 0{i + 1}</span>
                <span className="text-[#FAF7F2] font-medium">{asset}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'saarthi':
      return (
        <div className={`relative w-full ${heightClass} overflow-hidden bg-[#F5EDE3] text-[#241C18] p-5 sm:p-7 flex flex-col justify-between`}>
          <div className="absolute inset-0 bg-tech-grid opacity-60" />
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 320" preserveAspectRatio="xMidYMid slice">
            <path d="M 100 160 L 240 100 L 380 160 L 240 220 Z" stroke="#DECBB5" strokeWidth="1.5" fill="none" />
            <path d="M 100 160 L 500 160" stroke="#C45A3B" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="5 5" />
            <path d="M 380 160 L 500 160" stroke="#2B1F1B" strokeOpacity="0.4" strokeWidth="1.2" />
            <circle cx="240" cy="100" r="5" fill="#C45A3B" />
            <circle cx="240" cy="220" r="5" fill="#2B1F1B" />
            <circle cx="380" cy="160" r="7" fill="#FAF7F2" stroke="#C45A3B" strokeWidth="2" />
          </svg>

          <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#6B5D54]">
            <span className="inline-flex items-center gap-1.5 text-[#2B1F1B] font-semibold">
              <Shield className="w-3.5 h-3.5 text-[#C45A3B]" />
              RBAC &amp; Audit Architecture
            </span>
            <span className="px-2 py-0.5 rounded bg-white border border-[#E5DBD0] text-[#C45A3B]">PS 26264</span>
          </div>

          <div className="relative z-10 mt-auto pt-6 space-y-2.5">
            <div className="flex flex-wrap gap-2">
              {['Admin', 'Bureau Head', 'Bureau Officer', 'Auditor'].map((role) => (
                <span
                  key={role}
                  className="px-2.5 py-1 rounded-md bg-white border border-[#E5DBD0] font-mono text-[10px] font-medium text-[#2B1F1B]"
                >
                  {role}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2 font-mono text-[10px] text-[#6B5D54]">
              <span className="px-2 py-0.5 rounded bg-[#2B1F1B] text-[#F2E5D8]">PostgreSQL</span>
              <span>→</span>
              <span>Unique ID</span>
              <span>→</span>
              <span>Transfer</span>
              <span>→</span>
              <span>Audit Log</span>
            </div>
          </div>
        </div>
      );

    case 'sagara':
      return (
        <div className={`relative w-full ${heightClass} overflow-hidden bg-gradient-to-br from-[#3D251E] via-[#6B3A2C] to-[#2B1F1B] text-[#FAF7F2] p-5 sm:p-7 flex flex-col justify-between`}>
          <svg className="absolute inset-0 w-full h-full opacity-55" viewBox="0 0 600 320" preserveAspectRatio="xMidYMid slice">
            <circle cx="300" cy="160" r="140" stroke="#F2E5D8" strokeOpacity="0.28" strokeWidth="1" fill="none" />
            <circle cx="300" cy="160" r="98" stroke="#E07A57" strokeOpacity="0.65" strokeWidth="1.3" strokeDasharray="4 5" fill="none" />
            <circle cx="300" cy="160" r="56" stroke="#B88A44" strokeOpacity="0.7" strokeWidth="1.3" fill="none" />
            <line x1="120" y1="160" x2="480" y2="160" stroke="#F2E5D8" strokeOpacity="0.2" strokeWidth="1" />
            <line x1="300" y1="20" x2="300" y2="300" stroke="#F2E5D8" strokeOpacity="0.2" strokeWidth="1" />
            <path d="M 0 245 Q 150 205 300 230 T 600 210" stroke="#F2E5D8" strokeOpacity="0.38" strokeWidth="1.2" fill="none" />
            <path d="M 0 272 Q 180 240 360 264 T 600 242" stroke="#B88A44" strokeOpacity="0.35" strokeWidth="1" fill="none" />
            <circle cx="242" cy="126" r="4.5" fill="#F2E5D8" />
            <circle cx="368" cy="196" r="5" fill="#C45A3B" stroke="#FAF7F2" strokeWidth="1.5" />
            <rect x="352" y="180" width="32" height="32" stroke="#F2E5D8" strokeWidth="1" strokeDasharray="3 3" fill="none" />
          </svg>

          <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#F2E5D8]">
            <span className="inline-flex items-center gap-1.5">
              <Waves className="w-3.5 h-3.5 text-[#E0B97C]" />
              Sonar Visualization // GeoJSON + Leaflet
            </span>
            <span className="px-2 py-0.5 rounded bg-white/10 border border-[#F2E5D8]/20">SIH INTERNAL</span>
          </div>

          <div className="relative z-10 mt-auto pt-8 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] text-[#F2E5D8]/90">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-white/10 border border-[#F2E5D8]/20">Sonar Upload</span>
              <span className="px-2.5 py-1 rounded bg-white/10 border border-[#F2E5D8]/20">CSV / GeoJSON</span>
            </div>
            <span className="text-[#E0B97C]">MAP LAYER // INTERACTIVE</span>
          </div>
        </div>
      );

    case 'waste':
      return (
        <div className={`relative w-full ${heightClass} overflow-hidden bg-[#F7F1E8] text-[#241C18] p-5 sm:p-7 flex flex-col justify-between`}>
          <div className="absolute inset-0 bg-editorial-dots opacity-85" />
          <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#6B5D54]">
            <span className="inline-flex items-center gap-1.5 text-[#2B1F1B] font-semibold">
              <ScanEye className="w-3.5 h-3.5 text-[#C45A3B]" />
              OpenCV Frame Pipeline
            </span>
            <span className="px-2 py-0.5 rounded bg-white border border-[#E5DBD0] text-[#C45A3B]">GEMINI VISION</span>
          </div>

          <div className="relative z-10 my-auto py-5 grid grid-cols-3 gap-3 max-w-md w-full mx-auto">
            {[
              { label: 'Recyclable', border: 'border-[#B88A44]', tagBg: 'bg-[#B88A44] text-white', code: 'CLASS 01' },
              { label: 'Non-Recyclable', border: 'border-[#2B1F1B]', tagBg: 'bg-[#2B1F1B] text-[#FAF7F2]', code: 'CLASS 02' },
              { label: 'Hazardous', border: 'border-[#C45A3B]', tagBg: 'bg-[#C45A3B] text-white', code: 'CLASS 03' },
            ].map((box) => (
              <div key={box.label} className={`relative border-2 border-dashed ${box.border} rounded-lg p-2.5 bg-white/80 flex flex-col justify-between min-h-[78px]`}>
                <span className={`self-start font-mono text-[8px] uppercase tracking-wider px-1.5 py-0.5 rounded ${box.tagBg}`}>
                  {box.code}
                </span>
                <span className="font-mono text-[10px] font-semibold text-[#241C18] leading-tight mt-2">
                  {box.label}
                </span>
              </div>
            ))}
          </div>

          <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-[#6B5D54]">
            <span>Frame Capture → Preprocess → Label</span>
            <span className="text-[#2B1F1B]">Disposal Guidance</span>
          </div>
        </div>
      );

    case 'panicpatch':
      return (
        <div className={`relative w-full ${heightClass} overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#FAF7F2] to-[#F2E5D8]/80 text-[#241C18] p-5 sm:p-7 flex flex-col justify-between`}>
          <svg className="absolute inset-0 w-full h-full opacity-60" viewBox="0 0 600 320" preserveAspectRatio="xMidYMid slice">
            <circle cx="300" cy="160" r="120" stroke="#DECBB5" strokeWidth="1" fill="none" />
            <circle cx="300" cy="160" r="78" stroke="#C45A3B" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 6" fill="none" />
            <line x1="120" y1="160" x2="480" y2="160" stroke="#B88A44" strokeOpacity="0.45" strokeWidth="1.2" />
          </svg>

          <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#6B5D54]">
            <span className="inline-flex items-center gap-1.5 text-[#2B1F1B] font-semibold">
              <Radio className="w-3.5 h-3.5 text-[#C45A3B]" />
              Team System Concept
            </span>
            <span className="px-2 py-0.5 rounded bg-white border border-[#E5DBD0] text-[#C45A3B]">JAN 2026</span>
          </div>

          <div className="relative z-10 my-auto py-5 flex items-center justify-center gap-2 sm:gap-4 max-w-md w-full mx-auto">
            {['Wearable Badge', 'Mobile App', 'Command Centre'].map((node, i) => (
              <React.Fragment key={node}>
                <div className="flex-1 text-center px-2.5 py-3.5 rounded-xl bg-white/95 border border-[#E5DBD0] shadow-sm">
                  <span className="block font-mono text-[9px] text-[#C45A3B] mb-1">0{i + 1}</span>
                  <span className="block font-display text-[11px] sm:text-xs font-semibold text-[#241C18] leading-tight">
                    {node}
                  </span>
                </div>
                {i < 2 && <span className="text-[#C45A3B] font-mono text-xs shrink-0">→</span>}
              </React.Fragment>
            ))}
          </div>

          <div className="relative z-10 font-mono text-[10px] text-[#6B5D54] flex justify-between">
            <span>OpenAI Academy × NxtWave Buildathon</span>
            <span className="text-[#2B1F1B]">Personal Safety</span>
          </div>
        </div>
      );

    case 'upchaar':
    default:
      return (
        <div className={`relative w-full ${heightClass} overflow-hidden bg-gradient-to-br from-[#2B1F1B] to-[#4A3229] text-[#FAF7F2] p-5 sm:p-7 flex flex-col justify-between`}>
          <div className="absolute inset-0 bg-tech-grid opacity-15" />
          <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 600 320" preserveAspectRatio="xMidYMid slice">
            <path d="M 0 170 L 180 170 L 210 120 L 245 215 L 275 150 L 305 170 L 600 170" stroke="#E0B97C" strokeWidth="1.6" fill="none" />
          </svg>

          <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#F2E5D8]">
            <span className="inline-flex items-center gap-1.5">
              <Stethoscope className="w-3.5 h-3.5 text-[#E07A57]" />
              Clinic Workflow System
            </span>
            <span className="px-2 py-0.5 rounded bg-white/10 border border-[#F2E5D8]/20">TEAM PROJECT</span>
          </div>

          <div className="relative z-10 mt-auto pt-8 grid grid-cols-2 gap-2.5">
            {['4-Role Access Control', 'Appointment Booking', 'Live Token Queue', 'Multilingual Chatbot'].map((item) => (
              <div
                key={item}
                className="px-3 py-2 rounded-lg bg-white/8 backdrop-blur-sm border border-[#F2E5D8]/20 font-mono text-[10px] text-[#F2E5D8]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      );
  }
}
