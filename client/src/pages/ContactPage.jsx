import React, { lazy, Suspense } from 'react';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/common/BrandIcons.jsx';
import OrbitalBackground from '../components/common/OrbitalBackground.jsx';
import ContactForm from '../components/contact/ContactForm.jsx';
import portfolioData from '../data/portfolioData.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

const ContactBeaconScene = lazy(() => import('../components/three/ContactBeaconScene.jsx'));

export default function ContactPage() {
  useDocumentTitle('Contact', 'Reach Ishika Sinha for software engineering, full-stack, and applied AI internship opportunities.');
  const { contact } = portfolioData;

  return (
    <div className="relative pt-28 sm:pt-36 pb-20 overflow-x-clip">
      <OrbitalBackground variant="contact" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7BC8EB] font-semibold mb-4">
          07 / Contact
        </div>

        <div className="max-w-3xl space-y-4 mb-14">
          <h1 className="font-display font-bold text-4xl sm:text-6xl xl:text-[4.5rem] text-[#FFFFFF] tracking-[-0.03em] leading-[1.02]">
            Let&apos;s Build Something <span className="text-[#7BC8EB]">Meaningful.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#7C92A1] leading-relaxed">
            Open to conversations about full-stack engineering, AI projects, hackathon collaborations, and internship opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="divide-y divide-[#EAF6FC]/12 border-y border-[#EAF6FC]/12">
              <a href={`mailto:${contact.email}`} className="py-5 flex items-center justify-between gap-4 group">
                <div className="flex items-center gap-4 min-w-0">
                  <Mail className="w-5 h-5 text-[#7BC8EB] shrink-0" />
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#7C92A1]">Email</span>
                    <span className="block text-sm sm:text-base font-semibold text-[#FFFFFF] group-hover:text-[#7BC8EB] transition-colors truncate">
                      {contact.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#7C92A1] group-hover:text-[#7BC8EB] shrink-0 transition-colors" />
              </a>

              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="py-5 flex items-center justify-between gap-4 group">
                <div className="flex items-center gap-4 min-w-0">
                  <LinkedinIcon className="w-5 h-5 text-[#7BC8EB] shrink-0" />
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#7C92A1]">LinkedIn</span>
                    <span className="block text-sm sm:text-base font-semibold text-[#FFFFFF] group-hover:text-[#7BC8EB] transition-colors truncate">
                      {contact.linkedinLabel}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#7C92A1] group-hover:text-[#7BC8EB] shrink-0 transition-colors" />
              </a>

              <a href={contact.github} target="_blank" rel="noopener noreferrer" className="py-5 flex items-center justify-between gap-4 group">
                <div className="flex items-center gap-4 min-w-0">
                  <GithubIcon className="w-5 h-5 text-[#7BC8EB] shrink-0" />
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#7C92A1]">GitHub</span>
                    <span className="block text-sm sm:text-base font-semibold text-[#FFFFFF] group-hover:text-[#7BC8EB] transition-colors truncate">
                      {contact.githubLabel}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#7C92A1] group-hover:text-[#7BC8EB] shrink-0 transition-colors" />
              </a>

              <div className="py-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <MapPin className="w-5 h-5 text-[#7BC8EB] shrink-0" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#7C92A1]">Location</span>
                    <span className="block text-sm sm:text-base font-semibold text-[#FFFFFF]">{contact.location}</span>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-[#7C92A1]">IST (UTC+5:30)</span>
              </div>
            </div>

            <div className="border border-[#EAF6FC]/12 bg-[#0B1117]/55">
              <Suspense fallback={<div className="h-[260px]" />}>
                <ContactBeaconScene />
              </Suspense>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm emailFallback={contact.email} />
          </div>
        </div>
      </div>
    </div>
  );
}
