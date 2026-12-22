import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Waves, CheckCircle2 } from 'lucide-react';

export default function FeaturedProjectPreview({ project }) {
  if (!project) return null;

  return (
    <div className="relative mt-16 sm:mt-24 p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-white/90 via-white/80 to-accentBlue/30 backdrop-blur-xl border border-borderSubtle shadow-glass overflow-hidden">
      
      {/* Decorative Ocean Bathymetric Contours (Inline SVG, calm & subtle) */}
      <svg
        className="absolute top-0 right-0 w-96 h-96 opacity-20 pointer-events-none -mr-16 -mt-16"
        viewBox="0 0 300 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="150" cy="150" r="140" stroke="#4A4BFF" strokeWidth="1" strokeDasharray="6 4" />
        <circle cx="150" cy="150" r="105" stroke="#17254B" strokeWidth="1" />
        <circle cx="150" cy="150" r="70" stroke="#4A4BFF" strokeWidth="1.5" />
        <circle cx="150" cy="150" r="35" stroke="#C6C7FF" strokeWidth="1" />
        <path d="M 0 150 Q 75 110 150 150 T 300 150" stroke="#4A4BFF" strokeWidth="1" opacity="0.6" />
      </svg>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left: Summary & Metadata */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="px-2.5 py-1 rounded-full bg-violet text-white font-medium flex items-center gap-1.5 shadow-sm">
              <Compass className="w-3.5 h-3.5" />
              FEATURED IDEA // FLAGSHIP
            </span>
            <span className="text-textSecondary px-2 py-0.5 border border-borderSubtle rounded-md bg-white/70">
              {project.badge}
            </span>
          </div>

          <div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-textPrimary tracking-tight">
              {project.title}
            </h2>
            <p className="text-sm font-medium text-violet mt-1">
              {project.subtitle}
            </p>
          </div>

          <p className="text-sm sm:text-base text-textSecondary leading-relaxed font-sans max-w-xl">
            {project.summary}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.stack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-white/80 border border-borderSubtle text-textSecondary text-xs font-mono"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Links */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet text-white font-medium text-xs sm:text-sm hover:bg-violet-hover transition-all shadow-md group"
            >
              <span>Explore Case Study</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-textSecondary hover:text-textPrimary transition-colors"
            >
              Source Code ({project.repoLabel}) ↗
            </a>
          </div>
        </div>

        {/* Right: Marine Visual Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-borderSubtle bg-white/90 p-4 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-borderSubtle font-mono text-[11px] text-textSecondary">
              <span className="flex items-center gap-1.5 text-violet font-semibold">
                <Waves className="w-3.5 h-3.5" />
                SONAR ACOUSTIC TELEMETRY
              </span>
              <span>GEOJSON / LEAFLET</span>
            </div>

            {/* Stylized Sonar Scan Visual */}
            <div className="relative aspect-[16/10] rounded-xl bg-gradient-to-b from-indigo to-indigo-dark text-white p-4 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between text-[10px] font-mono opacity-80">
                <span>SENSOR: TRANSDUCER 04A</span>
                <span className="text-lavender">LAT 18.52° N</span>
              </div>

              {/* Sonar Grid overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
                <div className="w-40 h-40 rounded-full border border-violet/70 animate-ping" />
                <div className="w-24 h-24 rounded-full border border-lavender" />
                <div className="w-8 h-8 rounded-full bg-violet" />
              </div>

              <div className="relative z-10 text-center my-auto">
                <span className="px-2.5 py-1 rounded bg-violet/40 backdrop-blur-sm border border-violet/50 text-white font-mono text-xs font-semibold">
                  DEBRIS TARGET DETECTED // 98.4%
                </span>
                <p className="text-[11px] text-lavender/90 font-mono mt-2">
                  ACOUSTIC REFLECTIVITY VERIFIED
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between text-[10px] font-mono opacity-80 border-t border-white/10 pt-2">
                <span>ROLE: FRONTEND ARCHITECTURE</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> SIH VERIFIED
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
