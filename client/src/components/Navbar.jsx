import React, { useState } from 'react';

export default function Navbar({ isQuickView, setIsQuickView }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: '01 About', href: '#about' },
    { label: '02 Skills', href: '#skills' },
    { label: '03 Projects', href: '#projects' },
    { label: '04 Leadership', href: '#leadership' },
    { label: 'Seabed Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-abyss/95 border-b border-kelp backdrop-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Brand / Coordinate Monogram */}
        <div className="flex items-center gap-3">
          <a href="#" className="flex items-center gap-2 group">
            <span className="w-2.5 h-2.5 border border-signal bg-trench group-hover:bg-signal transition-colors inline-block" />
            <span className="font-mono text-xs tracking-wider text-sand uppercase font-semibold">
              ISHIKA SINHA
            </span>
          </a>
          <span className="hidden md:inline font-mono text-[11px] text-mist/70 border-l border-kelp pl-3">
            SONAR EXPEDITION // PUNE, IN
          </span>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 font-mono text-xs text-mist">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-signal transition-colors tracking-wide py-1 border-b border-transparent hover:border-signal"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Quick View Toggle & CV Button */}
        <div className="flex items-center gap-3">
          {/* Quick View Toggle */}
          <button
            onClick={() => setIsQuickView(!isQuickView)}
            className={`font-mono text-[11px] px-2.5 py-1 border transition-colors flex items-center gap-1.5 ${
              isQuickView
                ? 'bg-signal text-abyss border-signal font-semibold'
                : 'border-kelp text-mist hover:text-sand hover:border-mist'
            }`}
            title="Toggle between Sonar Survey expedition mode and fast plain text Quick View"
            aria-pressed={isQuickView}
          >
            <span className={`w-1.5 h-1.5 ${isQuickView ? 'bg-abyss' : 'bg-signal'} inline-block`} />
            <span>{isQuickView ? 'QUICK VIEW: ON' : 'QUICK VIEW'}</span>
          </button>

          {/* Download CV CTA */}
          <a
            href="/Ishika_Sinha_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] px-3 py-1 bg-trench border border-signal text-sand hover:bg-signal hover:text-abyss transition-colors font-medium flex items-center gap-1.5"
          >
            <span>CV</span>
            <span className="text-signal group-hover:text-abyss">↓</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 border border-kelp text-mist hover:text-sand"
            aria-label="Toggle navigation stations"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="square" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="square" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Flat fill, hairline borders, zero blur/glass) */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-kelp bg-trench px-4 py-4 font-mono text-xs space-y-3">
          <div className="text-[10px] uppercase text-mist/60 tracking-wider pb-1 border-b border-kelp">
            NAVIGATE STATIONS
          </div>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-sand hover:text-signal transition-colors border-l-2 border-transparent hover:border-signal pl-2"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-kelp flex items-center justify-between text-[11px]">
            <span className="text-mist">CURRENT LOCATION</span>
            <span className="text-sand">PUNE, INDIA</span>
          </div>
        </div>
      )}
    </header>
  );
}
