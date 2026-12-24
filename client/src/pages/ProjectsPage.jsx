import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import OrbitalBackground from '../components/common/OrbitalBackground.jsx';
import SignalLine from '../components/common/SignalLine.jsx';
import ProjectFilter from '../components/projects/ProjectFilter.jsx';
import ProjectCard from '../components/projects/ProjectCard.jsx';
import portfolioData from '../data/portfolioData.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

const FILTER_OPTIONS = [
  'All',
  'Full Stack',
  'AI / ML',
  'Computer Vision',
  'Geospatial',
  'Backend Engineering',
];

export default function ProjectsPage() {
  useDocumentTitle('Projects', 'Full-stack, backend, geospatial, and applied AI projects with interactive 3D visualizations and technical case studies.');
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = portfolioData.projects.filter((project) => {
    if (activeFilter === 'All') return true;
    return project.categories.includes(activeFilter);
  });

  return (
    <div className="relative pt-28 sm:pt-36 pb-20 overflow-x-clip">
      <OrbitalBackground variant="projects" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7BC8EB] font-semibold mb-4">
          02 / Interactive 3D Exhibition
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <h1 className="font-display font-bold text-4xl sm:text-6xl text-[#FFFFFF] tracking-[-0.03em] leading-[1.03]">
              Engineered <span className="text-[#7BC8EB]">Systems.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#7C92A1] leading-relaxed">
              Six projects, each represented by a distinct interactive Three.js 3D model. Drag any scene to inspect from another angle, or open the full case study.
            </p>
          </div>

          <div className="font-condensed text-4xl font-semibold text-[#EAF6FC] shrink-0">
            0{filteredProjects.length} <span className="text-[#7C92A1] text-2xl">/ 0{portfolioData.projects.length}</span>
          </div>
        </div>

        <div className="mb-10 pb-6 border-b border-[#EAF6FC]/14">
          <ProjectFilter options={FILTER_OPTIONS} active={activeFilter} onChange={setActiveFilter} />
        </div>

        <SignalLine index="02.A" label={`${activeFilter} Builds`} className="mb-8" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <ProjectCard key={project.slug} project={project} index={idx} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
