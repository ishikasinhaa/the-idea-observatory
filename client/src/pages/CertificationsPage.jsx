import React from 'react';
import OrbitalBackground from '../components/common/OrbitalBackground.jsx';
import SignalLine from '../components/common/SignalLine.jsx';
import CertificationArchive from '../components/certifications/CertificationArchive.jsx';
import portfolioData from '../data/portfolioData.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function CertificationsPage() {
  useDocumentTitle('Certifications', 'Verified training programs in generative AI, full-stack development, Python, and cybersecurity.');
  const goldCount = portfolioData.certifications.filter((c) => c.distinction === 'Gold').length;

  return (
    <div className="relative pt-28 sm:pt-36 pb-20 overflow-x-clip">
      <OrbitalBackground variant="certifications" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7BC8EB] font-semibold mb-4">
          06 / Credentials Ledger
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 mb-10 border-b border-[#EAF6FC]/14 items-end">
          <div className="lg:col-span-8 space-y-4">
            <h1 className="font-display font-bold text-4xl sm:text-6xl xl:text-[4.5rem] text-[#FFFFFF] tracking-[-0.03em] leading-[1.02]">
              Credentials <span className="text-[#7BC8EB]">Archive.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#7C92A1] max-w-2xl leading-relaxed">
              Verified training programs and simulations spanning generative AI, full-stack web development, Python, and cybersecurity foundations.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right font-mono text-xs text-[#7C92A1] space-y-1">
            <span className="block text-[#EAF6FC] font-semibold">{portfolioData.certifications.length} Total Entries</span>
            <span className="block text-[#7BC8EB]">{goldCount} FutureSkills Prime Gold</span>
          </div>
        </div>

        <SignalLine index="06.A" label="Archive Index" className="mb-8" />

        <CertificationArchive certifications={portfolioData.certifications} />
      </div>
    </div>
  );
}
