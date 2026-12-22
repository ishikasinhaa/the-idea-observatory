import React, { useEffect } from 'react';
import DeviceFrame from './common/DeviceFrame.jsx';

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-abyss/85 backdrop-none overflow-y-auto"
    >
      <div
        className="relative w-full max-w-4xl bg-trench border border-signal p-5 sm:p-8 my-auto shadow-none text-sand max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* CV Detection Corners on Modal */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-signal" />
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-signal" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-signal" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-signal" />

        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-kelp pb-4 mb-6">
          <div>
            <div className="font-mono text-xs text-signal tracking-widest uppercase mb-1">
              EXPEDITION CASE STUDY // {project.slug}
            </div>
            <h2 id="case-study-title" className="text-2xl sm:text-4xl font-display text-sand uppercase">
              {project.title}
            </h2>
            <div className="text-sm font-sans text-mist mt-1">
              {project.subtitle} • <span className="text-brass font-mono">{project.period}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="font-mono text-xs px-3 py-1.5 border border-kelp text-mist hover:text-signal hover:border-signal transition-colors uppercase"
            aria-label="Close case study modal"
          >
            [CLOSE ESC]
          </button>
        </div>

        {/* Modal Body Grid */}
        <div className="space-y-6">
          
          {/* Device Frame View */}
          <div>
            <DeviceFrame
              title={project.title}
              accent={project.accent}
              screenSrc={project.screens?.[0]}
              alt={`${project.title} interface preview`}
              slug={project.slug}
            />
          </div>

          {/* Metadata Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-y border-kelp py-4 font-mono text-xs">
            <div>
              <span className="text-mist block text-[10px] uppercase">PROJECT ROLE</span>
              <span className="text-sand font-medium">{project.role}</span>
            </div>
            <div>
              <span className="text-mist block text-[10px] uppercase">STATUS &amp; BADGE</span>
              <span className="text-sand font-medium">{project.badge}</span>
            </div>
            <div>
              <span className="text-mist block text-[10px] uppercase">REPOSITORY</span>
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-signal hover:underline truncate block"
              >
                {project.repoLabel} ↗
              </a>
            </div>
          </div>

          {/* Problem */}
          <div className="border border-kelp bg-abyss p-4 sm:p-5">
            <h3 className="font-mono text-xs text-signal uppercase tracking-wider mb-2">
              01 // THE PROBLEM STATEMENT
            </h3>
            <p className="text-sm sm:text-base text-sand/90 font-sans leading-relaxed">
              {project.problem}
            </p>
          </div>

          {/* What I Built */}
          <div className="border border-kelp bg-abyss p-4 sm:p-5">
            <h3 className="font-mono text-xs text-signal uppercase tracking-wider mb-2">
              02 // WHAT I BUILT &amp; ARCHITECTURE
            </h3>
            <p className="text-sm sm:text-base text-sand/90 font-sans leading-relaxed">
              {project.whatIBuilt}
            </p>
          </div>

          {/* Stack */}
          <div>
            <h3 className="font-mono text-xs text-mist uppercase tracking-wider mb-2">
              INSTRUMENTATION &amp; TECH STACK //
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="font-mono text-xs px-2.5 py-1 bg-abyss border border-kelp text-sand"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Outcome Placeholder (Strictly using TODO placeholder as instructed) */}
          <div className="border border-dashed border-kelp bg-trench/40 p-4 font-mono text-xs">
            <span className="text-brass uppercase block mb-1">
              [OUTCOME &amp; FIELD BENCHMARKS]
            </span>
            <p className="text-mist">
              {project.outcome}
            </p>
          </div>

          {/* Bottom Actions */}
          <div className="flex justify-between items-center pt-2">
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs px-4 py-2 bg-signal text-abyss font-semibold hover:bg-sand transition-colors inline-flex items-center gap-2"
            >
              <span>INSPECT SOURCE CODE ON GITHUB</span>
              <span>↗</span>
            </a>
            <button
              onClick={onClose}
              className="font-mono text-xs text-mist hover:text-sand"
            >
              Back to Soundings
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
