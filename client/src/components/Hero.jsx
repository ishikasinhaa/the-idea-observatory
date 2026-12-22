import React from 'react';

export default function Hero({ aboutMe }) {
  return (
    <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 border-b border-kelp">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Top Eyebrow & Instrument Sounding */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6 font-mono text-xs text-mist">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-signal inline-block" />
            <span className="text-sand font-medium tracking-widest uppercase">{aboutMe.eyebrow}</span>
            <span className="text-mist/70">• {aboutMe.coordinates}</span>
          </div>
          <div className="text-mist/80 tracking-wider">
            SURFACE LEVEL // DEPTH: 0.0 M
          </div>
        </div>

        {/* Huge Name in Detection Box */}
        <div className="mb-8">
          <div className="relative inline-block border border-signal p-3 sm:p-5 bg-trench/40 max-w-full">
            {/* CV Corner Crosshairs */}
            <div className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-signal" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-signal" />
            <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-signal" />
            <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-signal" />

            {/* Monospace CV Confidence Tag */}
            <div className="font-mono text-[10px] sm:text-xs text-signal tracking-widest mb-1.5 uppercase font-medium flex items-center justify-between gap-4">
              <span>TARGET // ISHIKA_SINHA</span>
              <span className="text-mist">CONF: 0.985</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display text-sand tracking-tight leading-none uppercase">
              {aboutMe.name}
            </h1>
          </div>
        </div>

        {/* Tagline: Building AI that finds signal in the noise */}
        <div className="max-w-3xl mb-8">
          <p className="text-2xl sm:text-3xl md:text-4xl font-display text-sand leading-snug">
            {aboutMe.tagline.lead}
            <span className="italic text-signal font-normal">{aboutMe.tagline.signal}</span>
            {aboutMe.tagline.mid}
            <span className="italic text-signal font-normal">{aboutMe.tagline.noise}</span>
            {aboutMe.tagline.end}
          </p>
          <p className="mt-3 text-base sm:text-lg text-mist font-sans font-normal leading-relaxed max-w-2xl">
            {aboutMe.headline}. Computer science student at NIAT x ADYPU Pune specializing in AI systems, geospatial interfaces, and full-stack software engineering.
          </p>
        </div>

        {/* Action Row & Station Descent Prompt */}
        <div className="flex flex-wrap items-center gap-4 mb-12">
          <a
            href="#projects"
            className="font-mono text-xs px-4 py-2.5 bg-signal text-abyss font-semibold hover:bg-sand transition-colors tracking-wide flex items-center gap-2"
          >
            <span>DIVE TO PROJECTS</span>
            <span>↓</span>
          </a>
          <a
            href={aboutMe.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs px-4 py-2.5 bg-trench border border-kelp text-sand hover:border-signal transition-colors tracking-wide"
          >
            DOWNLOAD RESUME (PDF)
          </a>
          <a
            href="#contact"
            className="font-mono text-xs px-4 py-2.5 text-mist hover:text-signal transition-colors tracking-wide"
          >
            CONTACT SEABED →
          </a>
        </div>

        {/* Tech Strip: React, Tailwind, Node.js, Supabase, OpenCV, Leaflet, Gemini */}
        <div className="border-t border-kelp pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
            <span className="text-mist tracking-wider uppercase text-[11px]">
              CORE INSTRUMENTATION STRIP //
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {aboutMe.techStrip.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 bg-trench border border-kelp text-sand text-[11px] tracking-wide"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
