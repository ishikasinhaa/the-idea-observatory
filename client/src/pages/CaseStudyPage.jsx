import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import CaseStudyLayout from '../components/projects/CaseStudyLayout.jsx';
import portfolioData from '../data/portfolioData.js';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const projects = portfolioData.projects;
  const index = projects.findIndex((p) => p.slug === slug);

  if (index === -1) {
    return <Navigate to="/projects" replace />;
  }

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <CaseStudyLayout
      project={project}
      index={index}
      total={projects.length}
      nextProject={nextProject}
    />
  );
}
