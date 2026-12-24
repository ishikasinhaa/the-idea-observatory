import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink, Users, User } from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons.jsx';
import OrbitalBackground from '../common/OrbitalBackground.jsx';
import SignalLine from '../common/SignalLine.jsx';

const ProjectScene3D = lazy(() => import('../three/ProjectScene3D.jsx'));

export default function CaseStudyLayout({ project, index, total, nextProject }) {
  const indexStr = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <div className="relative pt-28 sm:pt-36 pb-20 overflow-x-clip">
      <OrbitalBackground variant="projects" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-[#EAF6FC]/14">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#7C92A1] hover:text-[#7BC8EB] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Projects</span>
          </Link>
          <span className="font-mono text-xs text-[#7C92A1]">{project.code} — {indexStr}</span>
        </div>

        <header className="space-y-5 mb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
            <span className="text-[#7BC8EB] font-semibold">{project.badge}</span>
            <span className="text-[#EAF6FC]/20">|</span>
            <span className="inline-flex items-center gap-1.5 text-[#7C92A1]">
              {project.teamProject ? <Users className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
              {project.teamProject ? 'Team Project' : 'Individual Project'}
            </span>
            <span className="text-[#EAF6FC]/20">|</span>
            <span className="text-[#7C92A1]">{project.period}</span>
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-6xl text-[#FFFFFF] tracking-[-0.03em] leading-[1.03]">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#EAF6FC]/85 font-medium max-w-3xl">{project.subtitle}</p>
          <p className="text-sm sm:text-base text-[#7C92A1] leading-relaxed max-w-3xl">{project.summary}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#EAF6FC] text-[#050608] text-xs sm:text-sm font-semibold hover:bg-[#7BC8EB] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View GitHub Repository</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7BC8EB] text-[#050608] text-xs sm:text-sm font-semibold hover:bg-[#B8EBFA] transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demonstration</span>
              </a>
            )}
            {!project.repo && !project.liveUrl && (
              <span className="inline-flex items-center px-4 py-2 bg-[#0B1117] border border-[#EAF6FC]/16 font-mono text-[11px] text-[#7C92A1]">
                No public repository or live demo link published for this project.
              </span>
            )}
          </div>
        </header>

        {/* Full-width Interactive 3D Engineering Scene */}
        <figure className="mb-14">
          <div className="relative h-[340px] sm:h-[440px] border border-[#EAF6FC]/14 overflow-hidden">
            <div className="pointer-events-none absolute top-4 left-5 z-10 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7C92A1]">
              FIG. {String(index + 1).padStart(2, '0')} — {project.title} 3D System View (Drag to Orbit)
            </div>
            <Suspense fallback={<div className="w-full h-full bg-[#0B1117]" />}>
              <ProjectScene3D type={project.visualType} />
            </Suspense>
          </div>
        </figure>

        <SignalLine index="01" label="Context & Direction" className="mb-10" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pb-14 border-b border-[#EAF6FC]/14">
          <div className="space-y-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7BC8EB]">
              Problem Statement
            </h2>
            <p className="text-sm sm:text-[15px] text-[#7C92A1] leading-relaxed">{project.problem}</p>
          </div>
          <div className="space-y-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7BC8EB]">
              Proposed Solution
            </h2>
            <p className="text-sm sm:text-[15px] text-[#7C92A1] leading-relaxed">{project.solution}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-14 border-b border-[#EAF6FC]/14">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#FFFFFF] tracking-tight">
              My Individual Contribution
            </h2>
            <p className="text-sm sm:text-[15px] text-[#7C92A1] leading-relaxed">{project.myRole}</p>
            <ul className="space-y-3 pt-2">
              {project.contributions.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#EAF6FC] leading-relaxed">
                  <span className="font-mono text-[10px] font-semibold text-[#7BC8EB] pt-1 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#EAF6FC]">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 bg-[#0B1117] border border-[#EAF6FC]/16 font-mono text-xs text-[#EAF6FC]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-[#EAF6FC]/12">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#EAF6FC]">
                Key Features
              </h3>
              <ul className="space-y-2.5">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-[#7C92A1]">
                    <span className="w-1.5 h-1.5 bg-[#7BC8EB] mt-2 shrink-0" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-1.5 pt-6 border-t border-[#EAF6FC]/12 font-mono text-xs">
              <span className="block text-[10px] uppercase tracking-[0.18em] text-[#7C92A1]">Context</span>
              <span className="text-[#EAF6FC] font-medium block">{project.event}</span>
              <span className="text-[#7BC8EB] block">Role: {project.role}</span>
            </div>
          </aside>
        </div>

        <section className="py-14 border-b border-[#EAF6FC]/14">
          <SignalLine index="02" label="Technical Architecture" accent="cobalt" className="mb-10" />

          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#FFFFFF] tracking-tight mb-8">
            System Layers
          </h2>

          <div className={`grid grid-cols-1 sm:grid-cols-2 ${project.architecture.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'} gap-6`}>
            {project.architecture.map((node, i) => (
              <div key={node.step} className="relative pt-5 border-t border-[#7BC8EB]/50 space-y-2">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-[#7BC8EB] font-semibold">LAYER {node.step}</span>
                  {i < project.architecture.length - 1 && (
                    <span className="hidden lg:inline text-[#7C92A1]">→</span>
                  )}
                </div>
                <h3 className="font-display font-bold text-base text-[#FFFFFF]">{node.layer}</h3>
                <p className="text-xs sm:text-sm text-[#7C92A1] leading-relaxed">{node.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {(project.implementations?.length > 0 || project.challenges?.length > 0 || project.learnings?.length > 0) && (
          <section className="py-14 space-y-12">
            <SignalLine index="03" label="Engineering Deep Dive" className="mb-2" />

            {project.implementations?.length > 0 && (
              <div className="space-y-6">
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#FFFFFF] tracking-tight">
                  Key Technical Implementations
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {project.implementations.map((impl, i) => (
                    <div key={impl.title} className="p-5 sm:p-6 bg-[#0B1117]/75 border border-[#EAF6FC]/12 space-y-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7BC8EB] font-semibold">
                        IMPL // {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display font-bold text-lg text-[#FFFFFF]">{impl.title}</h3>
                      <p className="text-xs sm:text-sm text-[#7C92A1] leading-relaxed">{impl.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-2">
              {project.challenges?.length > 0 && (
                <div className="space-y-4">
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7BC8EB]">
                    Engineering Challenges
                  </h2>
                  <ul className="space-y-3">
                    {project.challenges.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-[#7C92A1] leading-relaxed">
                        <span className="w-1.5 h-1.5 bg-[#7BC8EB] mt-2 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.learnings?.length > 0 && (
                <div className="space-y-4">
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#EAF6FC]">
                    Key Learnings
                  </h2>
                  <ul className="space-y-3">
                    {project.learnings.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-[#7C92A1] leading-relaxed">
                        <span className="w-1.5 h-1.5 bg-[#EAF6FC]/60 mt-2 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {project.evidenceNote && (
              <div className="p-4 sm:p-5 bg-[#0B1117]/60 border border-[#EAF6FC]/12 font-mono text-[11px] text-[#7C92A1] leading-relaxed">
                <span className="text-[#7BC8EB] font-semibold uppercase tracking-[0.16em] mr-2">
                  Implementation Note:
                </span>
                {project.evidenceNote}
              </div>
            )}
          </section>
        )}

        <nav className="pt-10 border-t border-[#EAF6FC]/14 flex flex-col sm:flex-row sm:items-center justify-between gap-4" aria-label="Case study pagination">
          <Link to="/projects" className="text-xs font-mono uppercase tracking-[0.18em] text-[#7C92A1] hover:text-[#FFFFFF] transition-colors">
            ← All Projects
          </Link>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#7BC8EB] hover:text-[#FFFFFF] transition-colors group"
          >
            <span>Next Case Study: {nextProject.title}</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </nav>
      </div>
    </div>
  );
}
