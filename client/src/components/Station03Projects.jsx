import React from 'react';
import StationSignpost from './common/StationSignpost.jsx';
import DeviceFrame from './common/DeviceFrame.jsx';

export default function Station03Projects({ projects, onSelectProject }) {
  const flagship = projects.find(p => p.flagship) || projects[0];
  const secondaryProjects = projects.filter(p => !p.flagship);

  return (
    <section id="projects" className="py-16 md:py-24 border-b border-kelp scroll-mt-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <StationSignpost
          station="STATION 03"
          depth="480 M"
          title="Projects &amp; Flagship Expeditions"
          subtitle="SONAR TELEMETRY // AI &amp; FULL-STACK WORK"
        />

        {/* 1. Flagship Project: Cognitia (First and Largest) */}
        {flagship && (
          <div className="mb-12 border border-kelp bg-trench p-5 sm:p-8 relative">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-kelp">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-seafoam inline-block" />
                <span className="font-mono text-xs text-seafoam font-semibold uppercase tracking-wider">
                  FLAGSHIP EXPEDITION // {flagship.badge}
                </span>
              </div>
              <span className="font-mono text-xs text-mist">
                {flagship.period}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Text Specs */}
              <div className="lg:col-span-6 space-y-4">
                <div>
                  <h3 className="text-3xl sm:text-4xl font-display text-sand uppercase">
                    {flagship.title}
                  </h3>
                  <p className="text-base font-serif italic text-seafoam">
                    {flagship.subtitle}
                  </p>
                </div>

                <div className="font-mono text-xs text-sand/80 border-l-2 border-seafoam pl-3 py-1 bg-abyss/40">
                  <span className="text-mist block text-[10px]">ROLE:</span>
                  {flagship.myRole}
                </div>

                <p className="text-sm sm:text-base text-sand/90 font-sans leading-relaxed">
                  {flagship.whatIBuilt}
                </p>

                {/* Tech Stack badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {flagship.stack.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[11px] px-2 py-0.5 bg-abyss border border-kelp text-mist"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <button
                    onClick={() => onSelectProject(flagship)}
                    className="font-mono text-xs px-4 py-2 bg-seafoam text-abyss font-semibold hover:bg-sand transition-colors"
                  >
                    INSPECT CASE STUDY →
                  </button>
                  <a
                    href={flagship.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs px-3 py-2 border border-kelp text-mist hover:text-sand hover:border-mist transition-colors"
                  >
                    {flagship.repoLabel} ↗
                  </a>
                </div>
              </div>

              {/* Device Frame */}
              <div className="lg:col-span-6">
                <DeviceFrame
                  title={flagship.title}
                  accent={flagship.accent}
                  screenSrc={flagship.screens?.[0]}
                  alt={`${flagship.title} live interface`}
                  slug={flagship.slug}
                />
              </div>
            </div>
          </div>
        )}

        {/* 2 & 3. Secondary Projects Grid (RailGuard AI & Smart Waste Sorter) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {secondaryProjects.map((project) => (
            <div
              key={project.slug}
              className="border border-kelp bg-trench p-5 sm:p-6 flex flex-col justify-between relative"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-kelp">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 inline-block"
                      style={{ backgroundColor: project.accent }}
                    />
                    <span
                      className="font-mono text-xs font-semibold uppercase tracking-wider"
                      style={{ color: project.accent }}
                    >
                      {project.slug} // {project.badge}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-mist">
                    {project.period}
                  </span>
                </div>

                {/* Device Frame Preview */}
                <div className="mb-4">
                  <DeviceFrame
                    title={project.title}
                    accent={project.accent}
                    screenSrc={project.screens?.[0]}
                    alt={`${project.title} preview`}
                    slug={project.slug}
                  />
                </div>

                {/* Titles */}
                <h4 className="text-2xl font-display text-sand uppercase">
                  {project.title}
                </h4>
                <p className="text-sm font-serif italic text-mist mb-2">
                  {project.subtitle}
                </p>

                <div className="font-mono text-xs text-mist border-l border-kelp pl-2.5 py-0.5 mb-3">
                  <span className="text-[10px] block uppercase">ROLE:</span>
                  <span className="text-sand">{project.role}</span>
                </div>

                <p className="text-sm text-sand/80 font-sans leading-relaxed mb-4">
                  {project.whatIBuilt}
                </p>

                {/* Stack */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[10px] px-2 py-0.5 bg-abyss border border-kelp text-mist"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Buttons */}
              <div className="flex items-center justify-between pt-3 border-t border-kelp">
                <button
                  onClick={() => onSelectProject(project)}
                  className="font-mono text-xs text-sand hover:text-signal transition-colors font-medium"
                >
                  Inspect Case Study →
                </button>
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-mist hover:text-sand"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
