import React, { useState } from 'react';

export default function DeviceFrame({ title, accent = '#8FC1B0', screenSrc, alt, slug }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="border border-kelp bg-trench/90 p-2 sm:p-3 relative font-mono text-xs">
      {/* Top Survey Header */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-kelp text-mist text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 inline-block" style={{ backgroundColor: accent }} />
          <span className="tracking-wider uppercase text-sand/80 font-medium">{slug}.instrument.view</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline text-mist/70">REC // 24FPS</span>
          <span className="text-[10px] px-1.5 py-0.5 border border-kelp text-mist">STATUS: ACTIVE</span>
        </div>
      </div>

      {/* Screen Slot / Generated Fallback */}
      <div className="relative w-full aspect-[16/10] bg-abyss border border-kelp/60 overflow-hidden flex items-center justify-center">
        {!imgError && screenSrc ? (
          <img
            src={screenSrc}
            alt={alt || title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
        ) : (
          /* Tasteful Generated Bathymetric Chart Placeholder */
          <div className="w-full h-full p-4 flex flex-col justify-between relative bg-abyss select-none">
            {/* SVG Bathymetric Contour grid */}
            <svg
              className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 400 250"
              preserveAspectRatio="none"
            >
              <line x1="0" y1="50" x2="400" y2="50" stroke="#1C3B38" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="0" y1="125" x2="400" y2="125" stroke="#1C3B38" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="0" y1="200" x2="400" y2="200" stroke="#1C3B38" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="100" y1="0" x2="100" y2="250" stroke="#1C3B38" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="200" y1="0" x2="200" y2="250" stroke="#1C3B38" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="300" y1="0" x2="300" y2="250" stroke="#1C3B38" strokeWidth="1" strokeDasharray="4 4" />
              
              {/* Bathymetric depth wave */}
              <path
                d="M 0,160 Q 100,110 200,170 T 400,130"
                fill="none"
                stroke={accent}
                strokeWidth="1.5"
                opacity="0.7"
              />
              <path
                d="M 0,190 Q 120,150 240,210 T 400,170"
                fill="none"
                stroke="#1C3B38"
                strokeWidth="1"
              />
            </svg>

            <div className="relative z-10 flex justify-between items-start">
              <span className="text-[10px] tracking-widest text-mist uppercase">BATHYMETRIC SCAN // 0x48A</span>
              <span className="text-[10px] px-1.5 py-0.5 border" style={{ borderColor: accent, color: accent }}>
                LIVE FEED
              </span>
            </div>

            <div className="relative z-10 text-center my-auto">
              <div className="inline-block border border-dashed border-kelp p-3 mb-2 bg-trench/40">
                <div className="text-sand font-display italic text-lg sm:text-xl tracking-wide">{title}</div>
                <div className="text-mist text-[10px] tracking-wider uppercase mt-1">Interface Telemetry &amp; Detection Feed</div>
              </div>
            </div>

            <div className="relative z-10 flex justify-between items-end text-[10px] text-mist/80">
              <span>LAT: 18°31' N // LON: 73°51' E</span>
              <span className="text-signal/90 font-mono">CALIBRATING SONAR...</span>
            </div>
          </div>
        )}
      </div>

      {/* Frame Bottom Bar */}
      <div className="mt-2 pt-1 flex justify-between items-center text-[10px] text-mist">
        <span className="truncate">{title}</span>
        <span className="text-sand/70 font-mono uppercase">FEED OK</span>
      </div>
    </div>
  );
}
