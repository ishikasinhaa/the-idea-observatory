import React, { lazy, Suspense, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../components/common/BrandIcons.jsx';
import HeroSection from '../components/home/HeroSection.jsx';
import OrbitalBackground from '../components/common/OrbitalBackground.jsx';
import SignalLine from '../components/common/SignalLine.jsx';
import portfolioData from '../data/portfolioData.js';

const ProjectScene3D = lazy(() => import('../components/three/ProjectScene3D.jsx'));

export default function HomePage() {
  const railguard = portfolioData.projects.find((p) => p.slug === 'railguard-ai');
  const sagara = portfolioData.projects.find((p) => p.slug === 'sagara');
  const featuredProjects = [railguard, sagara].filter(Boolean);

  const pageRef = useRef(null);
  const { scrollYProgress: pageScroll } = useScroll({
    target: pageRef,
    offset: ['start start', 'end end'],
  });
  const [heroScroll, setHeroScroll] = useState(0);
  useMotionValueEvent(pageScroll, 'change', (latest) => {
    setHeroScroll(Math.min(latest * 2.5, 1));
  });

  const bridgeRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: bridgeRef,
    offset: ['start end', 'end start'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 0.7], [0, 1]);
  const nodeY = useTransform(scrollYProgress, [0, 0.8], [0, 80]);

  const exploreLinks = [
    { index: '01', title: 'About & Education', desc: '3D architectural portal, academic record, and timeline.', path: '/about' },
    { index: '02', title: 'Technical Skills', desc: 'Interactive 3D constellation with central IS core node.', path: '/skills' },
    { index: '03', title: 'Leadership', desc: 'Vice President, Media Club – NIAT, Pune (2025–2026).', path: '/leadership' },
    { index: '04', title: 'Achievements', desc: 'Metallic 3D awards with 2025–2026 hackathon timeline.', path: '/achievements' },
    { index: '05', title: 'Certifications', desc: 'Minimal technical credential ledger (7 entries).', path: '/certifications' },
    { index: '06', title: 'Contact', desc: '3D signal beacon and validated Express contact API.', path: '/contact' },
  ];

  return (
    <div ref={pageRef} className="relative overflow-x-clip">
      <OrbitalBackground variant="home" />

      {/* Hero with live R3F studio optics + preserved 3D ID Card */}
      <HeroSection scrollFactor={heroScroll} />

      {/* Scroll-driven traveling annotation rail */}
      <div ref={bridgeRef} className="relative max-w-7xl mx-auto px-4 sm:px-6 h-28 flex items-center justify-center" aria-hidden="true">
        <div className="relative h-28 w-px bg-[#EAF6FC]/14">
          <motion.div
            className="absolute top-0 left-[-0.5px] w-[2px] h-full bg-gradient-to-b from-[#7BC8EB] to-[#B8EBFA] origin-top"
            style={{ scaleY: lineScale }}
          />
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#7BC8EB]"
            style={{ y: nodeY }}
          />
        </div>
        <span className="ml-5 font-mono text-[10px] tracking-[0.24em] uppercase text-[#7C92A1]">
          FIG. 01 — Core Engineering Disciplines
        </span>
      </div>

      {/* Three Professional Pillars — Editorial Asymmetric Columns on Deep Graphite band */}
      <section className="relative border-y border-[#EAF6FC]/12 bg-[#0B1117]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
          <SignalLine index="01" label="Core Disciplines" className="mb-14" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {portfolioData.aboutMe.pillars.map((pillar, i) => (
              <motion.article
                key={pillar.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group space-y-4"
              >
                <span className="font-condensed font-semibold text-5xl text-[#7BC8EB]/90 leading-none block">
                  {pillar.index}
                </span>
                <div className="h-px w-full bg-[#EAF6FC]/14 group-hover:bg-[#7BC8EB]/60 transition-colors" />
                <h2 className="font-display font-bold text-xl text-[#FFFFFF] tracking-tight uppercase leading-snug pt-1">
                  {pillar.title}
                </h2>
                <p className="text-sm text-[#7C92A1] leading-relaxed">
                  {pillar.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Showcase with Interactive 3D Models */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
        <SignalLine index="02" label="Featured 3D Systems" className="mb-10" />

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div className="space-y-2">
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#FFFFFF] tracking-[-0.025em]">
              Selected Work
            </h2>
            <p className="text-sm sm:text-base text-[#7C92A1] max-w-xl">
              Drag either 3D engineering scene to inspect the infrastructure concepts behind RailGuard AI and Sagara.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#7BC8EB] hover:text-[#FFFFFF] transition-colors shrink-0"
          >
            <span>All 6 Projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-12">
          {featuredProjects.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 border border-[#EAF6FC]/14 bg-[#0B1117]/70 group"
            >
              {/* Interactive WebGL 3D Scene */}
              <div className={`relative lg:col-span-7 h-[300px] sm:h-[380px] ${idx === 1 ? 'lg:order-2' : ''}`}>
                <div className="pointer-events-none absolute top-3.5 left-4 z-10 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7C92A1]">
                  {project.code} // INTERACTIVE 3D — DRAG TO ORBIT
                </div>
                <Suspense fallback={<div className="w-full h-full bg-[#050608]" />}>
                  <ProjectScene3D type={project.visualType} />
                </Suspense>
              </div>

              {/* Editorial Specs Panel */}
              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[#EAF6FC]/12">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span className="text-[#7BC8EB] font-semibold">{project.code}</span>
                    <span className="text-[#7C92A1]">{project.badge}</span>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#FFFFFF] group-hover:text-[#7BC8EB] transition-colors tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-[#EAF6FC]/80 mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-[#7C92A1] leading-relaxed">
                    {project.summary}
                  </p>

                  {project.technicalHighlight && (
                    <p className="text-xs text-[#8EA6B5] leading-relaxed border-l border-[#7BC8EB]/40 pl-2.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7BC8EB] mr-1.5">
                        {project.role}:
                      </span>
                      {project.technicalHighlight}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-[#050608] border border-[#EAF6FC]/14 font-mono text-[10px] text-[#EAF6FC]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#EAF6FC]/12 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7BC8EB] hover:text-[#FFFFFF] transition-colors"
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
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8EA6B5] hover:text-[#FFFFFF] transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {!project.liveUrl && !project.repo && (
                      <span className="font-mono text-[11px] text-[#7C92A1]">{project.role}</span>
                    )}
                  </div>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7BC8EB] hover:text-[#FFFFFF] transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Observatory Index */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <SignalLine index="03" label="Exhibition Directory" accent="cobalt" className="mb-10" />

        <div className="divide-y divide-[#EAF6FC]/12 border-y border-[#EAF6FC]/12">
          {exploreLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="group py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#0B1117]/60 px-2 sm:px-4 -mx-2 sm:-mx-4 transition-colors"
            >
              <div className="flex items-baseline gap-6">
                <span className="font-condensed text-2xl font-semibold text-[#7BC8EB] w-7 shrink-0">
                  {item.index}
                </span>
                <span className="font-display font-bold text-xl sm:text-2xl text-[#EAF6FC] group-hover:text-[#FFFFFF] transition-colors tracking-tight">
                  {item.title}
                </span>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-6 pl-13 sm:pl-0">
                <span className="text-sm text-[#7C92A1] max-w-md sm:text-right">
                  {item.desc}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#7C92A1] group-hover:text-[#7BC8EB] transition-colors shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
