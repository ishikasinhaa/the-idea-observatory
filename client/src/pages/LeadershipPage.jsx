import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import OrbitalBackground from '../components/common/OrbitalBackground.jsx';
import SignalLine from '../components/common/SignalLine.jsx';
import portfolioData from '../data/portfolioData.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function LeadershipPage() {
  useDocumentTitle('Leadership', 'Vice President, Media Club at NIAT, Pune (2025–2026).');
  const { leadership } = portfolioData;

  return (
    <div className="relative pt-28 sm:pt-36 pb-20 overflow-x-clip">
      <OrbitalBackground variant="leadership" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7BC8EB] font-semibold mb-4">
          04 / Leadership
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[#EAF6FC]/14 items-end">
          <div className="lg:col-span-8 space-y-5">
            <h1 className="font-display font-bold text-4xl sm:text-6xl xl:text-[4.5rem] text-[#FFFFFF] tracking-[-0.03em] leading-[1.02]">
              Leading Beyond <span className="text-[#7BC8EB]">the Code.</span>
            </h1>
            <p className="text-base sm:text-xl text-[#7C92A1] leading-relaxed max-w-2xl">
              {leadership.overview}
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right font-mono space-y-1">
            <span className="block text-[10px] uppercase tracking-[0.22em] text-[#7BC8EB] font-semibold">
              {leadership.role}
            </span>
            <span className="block text-sm font-semibold text-[#FFFFFF]">{leadership.organization}</span>
            <span className="block text-xs text-[#7C92A1]">{leadership.period}</span>
          </div>
        </div>

        <section className="py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#FFFFFF] tracking-tight">
              Responsibilities
            </h2>
            <ul className="divide-y divide-[#EAF6FC]/12 border-y border-[#EAF6FC]/12">
              {leadership.responsibilities.map((item, idx) => (
                <li key={idx} className="py-4 flex items-start gap-4 text-sm sm:text-[15px] text-[#EAF6FC] leading-relaxed">
                  <span className="font-condensed text-xl text-[#7BC8EB] font-semibold shrink-0 leading-none pt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <SignalLine index="04.A" label="Leadership Timeline" className="mb-8" />

            <div className="relative pl-7 border-l border-[#EAF6FC]/16 space-y-9">
              {leadership.timeline.map((step, i) => (
                <motion.div
                  key={step.phase}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                  className="relative"
                >
                  <span
                    className="absolute -left-[33px] top-1.5 w-2.5 h-2.5 bg-[#7BC8EB] ring-4 ring-[#050608]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7BC8EB] font-semibold block mb-1">
                    {step.phase}
                  </span>
                  <h3 className="font-display font-bold text-xl text-[#FFFFFF] tracking-tight">{step.title}</h3>
                  <p className="text-sm text-[#7C92A1] leading-relaxed mt-1.5 max-w-xl">{step.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <SignalLine index="04.B" label="Documentation Archive" className="mb-10" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {leadership.archive.map((entry, idx) => (
              <motion.article
                key={entry.code}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="border border-[#EAF6FC]/14 bg-[#0B1117]/70 p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="h-24 bg-gradient-to-br from-[#132B3B]/45 via-[#0B1117] to-[#050608] border border-[#EAF6FC]/10 p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#7C92A1]">
                    <span className="text-[#7BC8EB] font-semibold">{entry.code}</span>
                    <span className="uppercase tracking-[0.16em]">{entry.category}</span>
                  </div>
                  <div className="font-display font-bold text-lg text-[#FFFFFF] tracking-tight">
                    {entry.title}
                  </div>
                </div>
                <p className="text-sm text-[#7C92A1] leading-relaxed">{entry.description}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <div className="mt-10 pt-8 border-t border-[#EAF6FC]/14 flex items-center justify-between">
          <Link to="/achievements" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7BC8EB] hover:text-[#FFFFFF] transition-colors">
            <span>View Achievements &amp; Hackathons</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
