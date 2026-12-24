import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, FileText, ArrowDown } from 'lucide-react';
import IdentityPass from './IdentityPass.jsx';
import portfolioData from '../../data/portfolioData.js';

const HeroBackdropScene = lazy(() => import('../three/HeroBackdropScene.jsx'));

export default function HeroSection({ scrollFactor = 0 }) {
  return (
    <section className="relative pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 min-h-[92vh] flex items-center">
      {/* Liquid Chrome Blue 3D ribbon & sculpture behind preserved 3D Identity Card */}
      <Suspense fallback={null}>
        <HeroBackdropScene scrollFactor={scrollFactor} />
      </Suspense>

      {/* Minimal editorial metadata markers matching reference [ 2026 ] style */}
      <div className="pointer-events-none hidden xl:flex justify-between absolute top-28 inset-x-10 font-mono text-[9px] uppercase tracking-[0.26em] text-[#7C92A1]/80 z-10">
        <span>Portfolio // The Idea Observatory</span>
        <span>[ 2026 ]</span>
        <span>Full-Stack &amp; AI Developer</span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Oversized Liquid-Chrome Display Typography */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-3 font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.22em] text-[#7BC8EB] uppercase">
              <span className="w-6 h-px bg-[#7BC8EB]" aria-hidden="true" />
              <span>{portfolioData.brand.identifier}</span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-6xl xl:text-[4.55rem] text-[#FFFFFF] leading-[1.03] tracking-[-0.035em]">
              Building{' '}
              <span className="liquid-chrome-text inline-block">intelligent</span>{' '}
              software and interactive digital experiences.
            </h1>

            <p className="text-base sm:text-lg text-[#7C92A1] leading-relaxed max-w-xl font-sans font-normal">
              I&apos;m a Computer Science undergraduate interested in full-stack engineering and applied AI. I enjoy taking ideas from problem definition to working products—building everything from React interfaces and Node.js APIs to PostgreSQL schemas and AI-powered features.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#EAF6FC] text-[#050608] text-sm font-semibold hover:bg-[#FFFFFF] active:scale-[0.98] transition-all shadow-[0_12px_34px_rgba(123,200,235,0.2)] group"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              <a
                href={portfolioData.aboutMe.resumeUrl || '/Ishika_Sinha_Resume_2page.pdf'}
                download={portfolioData.aboutMe.resumeFilename || 'Ishika_Sinha_Resume_2page.pdf'}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0B1117]/80 border border-[#B8EBFA]/24 text-[#EAF6FC] hover:border-[#B8EBFA] hover:text-[#FFFFFF] active:scale-[0.98] text-sm font-semibold transition-all backdrop-blur-md"
              >
                <FileText className="w-4 h-4 text-[#7BC8EB]" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#7C92A1]">
              <Link to="/resume" className="hover:text-[#7BC8EB] transition-colors">
                View Resume
              </Link>
              <span className="text-[#EAF6FC]/20" aria-hidden="true">/</span>
              <a
                href={portfolioData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#7BC8EB] transition-colors"
              >
                GitHub
              </a>
              <span className="text-[#EAF6FC]/20" aria-hidden="true">/</span>
              <a
                href={portfolioData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#7BC8EB] transition-colors"
              >
                LinkedIn
              </a>
              <span className="text-[#EAF6FC]/20" aria-hidden="true">/</span>
              <Link to="/contact" className="text-[#7BC8EB] hover:text-[#FFFFFF] transition-colors">
                Contact Me
              </Link>
            </div>

            <div className="pt-7 border-t border-[#B8EBFA]/14 flex flex-wrap items-center gap-x-9 gap-y-3 font-mono text-[11px] text-[#7C92A1]">
              <div>
                <span className="block text-[9px] uppercase tracking-[0.22em] text-[#7C92A1]/70">Base</span>
                <span className="text-[#EAF6FC] font-medium">{portfolioData.brand.location}</span>
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-[0.22em] text-[#7C92A1]/70">Stack</span>
                <span className="text-[#EAF6FC] font-medium">React • Node.js • Python • PostgreSQL • AI</span>
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-[0.22em] text-[#7C92A1]/70">Academic</span>
                <span className="text-[#EAF6FC] font-medium">NIAT × ADYPU (2025–2029)</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Preserved 3D Identity Card */}
          <motion.div
            className="lg:col-span-5 relative flex justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <IdentityPass />
          </motion.div>
        </div>

        <div className="mt-10 lg:mt-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7C92A1]">
          <span className="w-6 h-6 border border-[#B8EBFA]/22 bg-[#0B1117]/80 flex items-center justify-center">
            <ArrowDown className="w-3 h-3 text-[#7BC8EB]" />
          </span>
          <span>Scroll to inspect systems</span>
        </div>
      </div>
    </section>
  );
}
