import React from 'react';

export default function SurveyFooter() {
  return (
    <footer className="pt-12 pb-16 bg-abyss border-t border-kelp relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Survey-Map SVG Pipeline: Idea > Build > Detect > Ship */}
        <div className="mb-10 p-6 border border-kelp bg-trench/60 relative">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-kelp font-mono text-xs text-mist">
            <span className="text-signal uppercase tracking-wider font-medium">
              SURVEY MAP TRANSIT // METHODOLOGY
            </span>
            <span>BATHYMETRIC VECTOR: 001-A</span>
          </div>

          {/* Inline SVG Map */}
          <div className="w-full py-4 overflow-x-auto">
            <svg
              className="w-full min-w-[560px] h-24"
              viewBox="0 0 800 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Background Hairline Gridlines */}
              <line x1="50" y1="50" x2="750" y2="50" stroke="#1C3B38" strokeWidth="1" strokeDasharray="6 4" />
              
              {/* Station 1: IDEA */}
              <g transform="translate(100, 50)">
                <circle cx="0" cy="0" r="16" fill="#0B1A1B" stroke="#8FC1B0" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="4" fill="#8FC1B0" />
                <text x="0" y="32" fill="#ECE5D3" fontSize="12" fontFamily="IBM Plex Mono" textAnchor="middle" fontWeight="500">
                  01 // IDEA
                </text>
                <text x="0" y="-22" fill="#9DB0A6" fontSize="10" fontFamily="IBM Plex Mono" textAnchor="middle">
                  SURVEY
                </text>
              </g>

              {/* Connecting Vector 1 -> 2 */}
              <path d="M 125 50 L 275 50" stroke="#8FC1B0" strokeWidth="1" markerEnd="url(#arrow)" />

              {/* Station 2: BUILD */}
              <g transform="translate(300, 50)">
                <circle cx="0" cy="0" r="16" fill="#0B1A1B" stroke="#C9A24B" strokeWidth="1.5" />
                <rect x="-3" y="-3" width="6" height="6" fill="#C9A24B" />
                <text x="0" y="32" fill="#ECE5D3" fontSize="12" fontFamily="IBM Plex Mono" textAnchor="middle" fontWeight="500">
                  02 // BUILD
                </text>
                <text x="0" y="-22" fill="#9DB0A6" fontSize="10" fontFamily="IBM Plex Mono" textAnchor="middle">
                  REACT + NODE
                </text>
              </g>

              {/* Connecting Vector 2 -> 3 */}
              <path d="M 325 50 L 475 50" stroke="#C9A24B" strokeWidth="1" />

              {/* Station 3: DETECT */}
              <g transform="translate(500, 50)">
                <circle cx="0" cy="0" r="16" fill="#0B1A1B" stroke="#FF6A2B" strokeWidth="1.5" />
                <polygon points="0,-4 4,4 -4,4" fill="#FF6A2B" />
                <text x="0" y="32" fill="#ECE5D3" fontSize="12" fontFamily="IBM Plex Mono" textAnchor="middle" fontWeight="500">
                  03 // DETECT
                </text>
                <text x="0" y="-22" fill="#FF6A2B" fontSize="10" fontFamily="IBM Plex Mono" textAnchor="middle">
                  CV / SONAR
                </text>
              </g>

              {/* Connecting Vector 3 -> 4 */}
              <path d="M 525 50 L 675 50" stroke="#FF6A2B" strokeWidth="1" />

              {/* Station 4: SHIP */}
              <g transform="translate(700, 50)">
                <circle cx="0" cy="0" r="16" fill="#0B1A1B" stroke="#8FC1B0" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="5" fill="#8FC1B0" />
                <text x="0" y="32" fill="#ECE5D3" fontSize="12" fontFamily="IBM Plex Mono" textAnchor="middle" fontWeight="500">
                  04 // SHIP
                </text>
                <text x="0" y="-22" fill="#9DB0A6" fontSize="10" fontFamily="IBM Plex Mono" textAnchor="middle">
                  VERCEL / PROD
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Bottom Colophon & Soundings */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-mist pt-4 border-t border-kelp">
          <div>
            <span className="text-sand font-medium uppercase">ISHIKA SINHA</span> • 2026 EXPEDITION
            <div className="text-[11px] text-mist/70 mt-0.5">
              NIAT x ADYPU Pune, India • No tracking cookies • WCAG AA
            </div>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <a href="#about" className="hover:text-signal transition-colors">
              SURFACE [TOP] ↑
            </a>
            <span className="text-kelp">|</span>
            <span className="text-brass">DEPTH: 1200 M (SEABED REACHED)</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
