import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import CaseStudyLayout from '../components/projects/CaseStudyLayout.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import portfolioData from '../data/portfolioData.js';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const projects = portfolioData.projects;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = index === -1 ? null : projects[index];

  useDocumentTitle(
    project ? `${project.title} — Case Study` : 'Projects',
    project?.summary
  );

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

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
