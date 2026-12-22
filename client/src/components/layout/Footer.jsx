import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons.jsx';
import portfolioData from '../../data/portfolioData.js';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="print:hidden relative mt-24 border-t border-[#EAF6FC]/12 bg-[#050608]/90 backdrop-blur-sm">
      <div
        className="absolute top-[-1px] left-0 h-px w-1/3 bg-gradient-to-r from-[#7BC8EB] via-[#3D6E8A]/60 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-[#EAF6FC]/12">
          <div className="flex items-center gap-2.5 font-mono text-xs text-[#7C92A1]">
            <span className="w-2 h-2 bg-[#7BC8EB]" aria-hidden="true" />
            <span className="text-[#EAF6FC] font-semibold uppercase tracking-[0.2em]">
              The Idea Observatory
            </span>
            <span className="hidden sm:inline text-[#7C92A1]/70">/ 18.52Â° N â€¢ 73.85Â° E</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-[#EAF6FC]/18 hover:border-[#7BC8EB] hover:text-[#7BC8EB] text-[#7C92A1] transition-colors font-mono text-[11px] uppercase tracking-[0.16em]"
            aria-label="Return to top of page"
          >
            <span>Top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-7 h-7 bg-[#EAF6FC] text-[#050608] flex items-center justify-center font-display font-bold text-xs">
                IS
              </div>
              <span className="font-display font-bold text-lg text-[#FFFFFF] tracking-tight">
                {portfolioData.brand.owner}
              </span>
            </Link>
            <p className="text-sm text-[#7C92A1] leading-relaxed max-w-sm">
              {portfolioData.brand.statement}
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={portfolioData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-[#EAF6FC]/16 flex items-center justify-center text-[#7C92A1] hover:text-[#7BC8EB] hover:border-[#7BC8EB] transition-colors"
                aria-label="GitHub profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={portfolioData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-[#EAF6FC]/16 flex items-center justify-center text-[#7C92A1] hover:text-[#7BC8EB] hover:border-[#7BC8EB] transition-colors"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${portfolioData.contact.email}`}
                className="w-9 h-9 border border-[#EAF6FC]/16 flex items-center justify-center text-[#7C92A1] hover:text-[#7BC8EB] hover:border-[#7BC8EB] transition-colors"
                aria-label="Send email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <Link
                to="/resume"
                className="w-9 h-9 border border-[#EAF6FC]/16 flex items-center justify-center text-[#7C92A1] hover:text-[#7BC8EB] hover:border-[#7BC8EB] transition-colors"
                aria-label="View resume"
              >
                <FileText className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#EAF6FC] font-semibold">
              Index
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#7C92A1]">
              <Link to="/about" className="hover:text-[#7BC8EB] transition-colors">About &amp; Education</Link>
              <Link to="/projects" className="hover:text-[#7BC8EB] transition-colors">Projects</Link>
              <Link to="/skills" className="hover:text-[#7BC8EB] transition-colors">Skills</Link>
              <Link to="/leadership" className="hover:text-[#7BC8EB] transition-colors">Leadership</Link>
              <Link to="/achievements" className="hover:text-[#7BC8EB] transition-colors">Achievements</Link>
              <Link to="/certifications" className="hover:text-[#7BC8EB] transition-colors">Certifications</Link>
              <Link to="/contact" className="hover:text-[#7BC8EB] transition-colors">Contact</Link>
              <Link to="/resume" className="hover:text-[#7BC8EB] transition-colors">Resume</Link>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2 font-mono text-xs text-[#7C92A1]">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#EAF6FC] font-semibold">
              Base
            </h4>
            <p className="text-[#EAF6FC] font-medium">NIAT Ã— ADYPU</p>
            <p>B.Tech Computer Science</p>
            <p>2025â€“2029 â€¢ Pune, India</p>
            <p className="pt-1 text-[#7BC8EB]">{portfolioData.brand.coordinates}</p>
          </div>
        </div>

        <div className="pt-6 border-t border-[#EAF6FC]/12 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#7C92A1] font-mono">
          <span>Â© {new Date().getFullYear()} Ishika Sinha â€” Cinematic Tech Observatory</span>
          <span>React â€¢ Three.js â€¢ R3F â€¢ Framer Motion â€¢ Node.js</span>
        </div>
      </div>
    </footer>
  );
}
