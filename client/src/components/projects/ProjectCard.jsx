import React, { lazy, Suspense, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons.jsx';

const ProjectScene3D = lazy(() => import('../three/ProjectScene3D.jsx'));

export default function ProjectCard({ project, index = 0 }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 3.5, ry: px * 4 });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="perspective-1200"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="group border border-[#EAF6FC]/14 bg-[#0B1117]/75 hover:border-[#7BC8EB]/70 transition-colors flex flex-col h-full shadow-[0_18px_42px_-20px_rgba(0,0,0,0.65)]"
      >
        {/* Interactive 3D Engineering Object */}
        <div className="relative h-[260px] sm:h-[280px] border-b border-[#EAF6FC]/12">
          <div className="pointer-events-none absolute top-3 left-3.5 z-10 font-mono text-[9px] uppercase tracking-[0.2em] text-[#8EA6B5]">
            {project.code} // DRAG TO ORBIT
          </div>
          <Suspense fallback={<div className="w-full h-full bg-[#050608]" />}>
            <ProjectScene3D type={project.visualType} />
          </Suspense>
        </div>

        {/* Editorial Specifications */}
        <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
              <span className="text-[#7BC8EB] font-semibold">{project.badge}</span>
              <span className="text-[#7C92A1]">{project.teamProject ? 'Team' : 'Individual'}</span>
            </div>

            <div>
              <Link to={`/projects/${project.slug}`}>
                <h2 className="font-display font-bold text-2xl text-[#FFFFFF] group-hover:text-[#7BC8EB] transition-colors tracking-tight">
                  {project.title}
                </h2>
              </Link>
              <p className="text-sm font-medium text-[#EAF6FC]/85 mt-0.5">{project.subtitle}</p>
            </div>

            <p className="text-sm text-[#8EA6B5] leading-relaxed">{project.summary}</p>

            <div className="pt-2 space-y-1.5 font-mono text-[10px]">
              <div className="text-[#7C92A1]">
                <span className="uppercase tracking-[0.16em] text-[#7BC8EB]">Role:</span>{' '}
                <span className="text-[#EAF6FC]">{project.role}</span>
              </div>
              {project.technicalHighlight && (
                <p className="font-sans text-xs text-[#8EA6B5] leading-relaxed border-l border-[#7BC8EB]/40 pl-2.5">
                  {project.technicalHighlight}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-[#EAF6FC]/12">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 bg-[#050608] border border-[#EAF6FC]/16 font-mono text-[10px] text-[#EAF6FC]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3.5 min-w-0">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7BC8EB] hover:text-[#FFFFFF] transition-colors shrink-0"
                    aria-label={`${project.title} live website`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live</span>
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8EA6B5] hover:text-[#FFFFFF] transition-colors shrink-0"
                    aria-label={`${project.title} GitHub repository`}
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
                {!project.liveUrl && !project.repo && (
                  <span className="font-mono text-[10px] text-[#7C92A1] truncate">{project.event}</span>
                )}
              </div>

              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#7BC8EB] hover:text-[#FFFFFF] active:scale-[0.97] transition-all shrink-0"
              >
                <span>Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
