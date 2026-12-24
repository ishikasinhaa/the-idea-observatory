import React, { lazy, Suspense } from 'react';
import OrbitalBackground from '../components/common/OrbitalBackground.jsx';
import AchievementTimeline from '../components/achievements/AchievementTimeline.jsx';
import portfolioData from '../data/portfolioData.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

const AwardsScene3D = lazy(() => import('../components/three/AwardsScene3D.jsx'));

export default function AchievementsPage() {
  useDocumentTitle('Achievements & Hackathons', 'Chronological record of hackathons, buildathons, and conferences (2025–2026).');
  return (
    <div className="relative pt-28 sm:pt-36 pb-20 overflow-x-clip">
      <OrbitalBackground variant="achievements" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7BC8EB] font-semibold mb-4">
          05 / Achievements &amp; Hackathons
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 mb-10 border-b border-[#EAF6FC]/14 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h1 className="font-display font-bold text-4xl sm:text-6xl xl:text-[4.5rem] text-[#FFFFFF] tracking-[-0.03em] leading-[1.02]">
              Built Through <span className="text-[#B8EBFA]">Challenges.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#7C92A1] max-w-2xl leading-relaxed">
              A chronological record of hackathons, buildathons, and conferences — clearly distinguishing finalist, semi-finalist, selected, third best delegate, and participant milestones.
            </p>
            <div className="font-mono text-xs text-[#7C92A1] pt-1">
              <span className="text-[#EAF6FC] font-semibold">2025 — 2026</span> • {portfolioData.achievements.length} Recorded Milestones
            </div>
          </div>

          <div className="lg:col-span-5 border border-[#B8EBFA]/25 bg-[#0B1117]/55">
            <Suspense fallback={<div className="h-[280px]" />}>
              <AwardsScene3D />
            </Suspense>
          </div>
        </div>

        <AchievementTimeline achievements={portfolioData.achievements} />
      </div>
    </div>
  );
}
