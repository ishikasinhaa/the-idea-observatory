import React, { lazy, Suspense, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useScroll, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import OrbitalBackground from '../components/common/OrbitalBackground.jsx';
import SignalLine from '../components/common/SignalLine.jsx';
import ExperienceTimeline from '../components/about/ExperienceTimeline.jsx';
import portfolioData from '../data/portfolioData.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

const AboutPortalScene = lazy(() => import('../components/three/AboutPortalScene.jsx'));

export default function AboutPage() {
  useDocumentTitle('About & Education', 'Computer Science undergraduate at NIAT × ADYPU, Pune focused on full-stack engineering and applied AI.');
  const { aboutMe } = portfolioData;
  const { education, interests } = aboutMe;

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });
  const [portalProgress, setPortalProgress] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setPortalProgress(latest);
  });

  return (
    <div ref={containerRef} className="relative pt-28 sm:pt-36 pb-20 overflow-x-clip">
      <OrbitalBackground variant="about" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7BC8EB] font-semibold mb-4">
          01 / About &amp; Education
        </div>

        {/* Hero with Scroll-Driven 3D Architectural Glass Portal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-[#EAF6FC]/14 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h1 className="font-display font-bold text-4xl sm:text-6xl xl:text-[4.5rem] text-[#FFFFFF] tracking-[-0.03em] leading-[1.02]">
              Curiosity Drives <span className="text-[#7BC8EB]">Everything.</span>
            </h1>

            <p className="text-base sm:text-xl text-[#EAF6FC]/90 leading-relaxed max-w-2xl">
              {aboutMe.summary}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#7BC8EB] text-[#050608] text-sm font-semibold hover:bg-[#B8EBFA] transition-colors"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/resume"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EAF6FC] hover:text-[#7BC8EB] transition-colors"
              >
                <span>Read Full Resume</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative border border-[#EAF6FC]/12 bg-[#0B1117]/45">
            <div className="pointer-events-none absolute top-3 left-3.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7C92A1] z-10">
              FIG. 01.A — Scroll-Driven 3D Portal
            </div>
            <Suspense fallback={<div className="h-[380px]" />}>
              <AboutPortalScene progress={portalProgress} />
            </Suspense>
          </div>
        </div>

        {/* Academic Record + Interactive Timeline */}
        <section className="py-16 sm:py-20">
          <SignalLine index="01.A" label="Academic Record" className="mb-12" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="p-7 sm:p-8 bg-[#0B1117]/80 border border-[#EAF6FC]/14">
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#EAF6FC]/12">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7BC8EB] font-semibold">
                    <GraduationCap className="w-4 h-4" />
                    Education Spec
                  </span>
                  <span className="font-mono text-[11px] text-[#7C92A1]">{education.shortPeriod}</span>
                </div>

                <h2 className="font-display font-bold text-2xl text-[#FFFFFF] tracking-tight">
                  {education.degree}
                </h2>
                <p className="text-sm text-[#7C92A1] mt-1">{education.institution}</p>
                <p className="text-sm text-[#EAF6FC] font-medium">{education.partner}</p>

                <dl className="mt-6 divide-y divide-[#EAF6FC]/12 border-t border-[#EAF6FC]/12 text-sm">
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7C92A1]">Timeline</dt>
                    <dd className="font-medium text-[#EAF6FC] text-right">{education.period}</dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7C92A1]">CGPA</dt>
                    <dd className="font-mono font-bold text-[#7BC8EB]">{education.cgpa}</dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7C92A1]">Standing</dt>
                    <dd className="font-medium text-[#EAF6FC]">{education.yearStanding}</dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7C92A1]">Location</dt>
                    <dd className="font-medium text-[#EAF6FC]">{education.location}</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ExperienceTimeline items={education.timeline} />
            </div>
          </div>
        </section>

        {/* Interests */}
        <section className="py-12 sm:py-16">
          <SignalLine index="01.B" label="Areas of Interest" accent="cobalt" className="mb-10" />

          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#FFFFFF] tracking-tight mb-10">
            What I Build &amp; Explore
          </h2>

          <div className="divide-y divide-[#EAF6FC]/12 border-y border-[#EAF6FC]/12">
            {interests.map((interest) => (
              <div
                key={interest.index}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <span className="md:col-span-1 font-condensed text-2xl font-semibold text-[#7BC8EB]">
                  {interest.index}
                </span>
                <h3 className="md:col-span-4 font-display font-bold text-xl text-[#FFFFFF] capitalize tracking-tight">
                  {interest.title}
                </h3>
                <p className="md:col-span-7 text-sm sm:text-[15px] text-[#7C92A1] leading-relaxed">
                  {interest.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
