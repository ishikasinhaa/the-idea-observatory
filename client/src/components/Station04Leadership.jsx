import React from 'react';
import StationSignpost from './common/StationSignpost.jsx';

export default function Station04Leadership({ leadership, hackathons }) {
  return (
    <section id="leadership" className="py-16 md:py-24 border-b border-kelp scroll-mt-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <StationSignpost
          station="STATION 04"
          depth="920 M"
          title="Leadership &amp; Hackathon Dive Log"
          subtitle="FIELD COMMAND // MEDIA CLUB VP &amp; EXPEDITION LOGS"
        />

        {/* 1. Leadership Overview */}
        <div className="mb-8 border border-kelp bg-trench p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-4 border-b border-kelp">
            <div>
              <span className="font-mono text-xs text-signal tracking-widest uppercase block mb-1">
                CAMPUS ROLE // EXECUTIVE APPOINTMENT
              </span>
              <h3 className="text-2xl sm:text-3xl font-display text-sand uppercase">
                {leadership.role}, {leadership.organization}
              </h3>
            </div>
            <span className="font-mono text-xs text-brass">
              {leadership.period}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-sand/90 font-sans">
            {(leadership.points || leadership.responsibilities || []).map((point, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <span className="font-mono text-xs text-signal mt-0.5">0{i + 1}.</span>
                <p className="leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Asymmetric Bento Grid with Poster & Reel Slots */}
        <div className="mb-14">
          <div className="font-mono text-xs text-mist uppercase tracking-wider mb-3">
            MEDIA ARTIFACTS &amp; PRODUCTION SLOTS // BENTO MATRIX
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            
            {/* Slot 1: Poster Slot (Large 7 cols) */}
            <div className="md:col-span-7 border border-kelp bg-trench p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-kelp text-xs font-mono text-mist">
                  <span className="text-signal">SLOT // POSTER_01</span>
                  <span>CAMPUS PROMOTIONS</span>
                </div>
                <h4 className="text-lg font-display text-sand mb-2">Event Announcement &amp; Campaign Posters</h4>
                <p className="text-xs text-mist font-sans leading-relaxed">
                  Graphic design direction for hackathon banners, tech workshops, and college-wide creative registrations.
                </p>
              </div>
              {/* Graphic Placeholder Slot */}
              <div className="mt-4 aspect-[16/9] border border-dashed border-kelp bg-abyss flex flex-col items-center justify-center p-4 text-center">
                <div className="w-8 h-8 border border-kelp flex items-center justify-center font-mono text-xs text-signal mb-2">
                  P1
                </div>
                <span className="font-mono text-xs text-sand font-medium uppercase">
                  [POSTER MEDIA SLOT // MEDIA CLUB]
                </span>
                <span className="font-mono text-[10px] text-mist mt-1">
                  DIMENSIONS: 1080 x 1350 PX • EDITORIAL TYPOGRAPHY
                </span>
              </div>
            </div>

            {/* Slot 2: Reel Slot (5 cols) */}
            <div className="md:col-span-5 border border-kelp bg-trench p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-kelp text-xs font-mono text-mist">
                  <span className="text-brass">SLOT // REEL_01</span>
                  <span>INSTAGRAM CONTENT</span>
                </div>
                <h4 className="text-lg font-display text-sand mb-2">Short-Form Video &amp; Reels</h4>
                <p className="text-xs text-mist font-sans leading-relaxed">
                  Recaps, event teasers, and speaker highlights driving campus reach and student engagement.
                </p>
              </div>
              {/* Vertical Video Placeholder Slot */}
              <div className="mt-4 aspect-[9/10] border border-dashed border-kelp bg-abyss flex flex-col items-center justify-center p-4 text-center">
                <div className="w-7 h-7 border border-kelp flex items-center justify-center font-mono text-xs text-brass mb-2">
                  ▶
                </div>
                <span className="font-mono text-xs text-sand font-medium uppercase">
                  [REEL BROADCAST SLOT]
                </span>
                <span className="font-mono text-[10px] text-mist mt-1">
                  INSTAGRAM 9:16 VERTICAL STREAM
                </span>
              </div>
            </div>

            {/* Slot 3: Workshops (6 cols) */}
            <div className="md:col-span-6 border border-kelp bg-trench p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-kelp text-xs font-mono text-mist">
                  <span className="text-seafoam">SLOT // OPS_01</span>
                  <span>WORKSHOP RUNNERS</span>
                </div>
                <h4 className="text-lg font-display text-sand mb-1">Creative Sessions &amp; Masterclasses</h4>
                <p className="text-xs text-mist font-sans">
                  Structured interactive design sessions and onboarding for junior media club members.
                </p>
              </div>
              <div className="mt-3 p-3 bg-abyss border border-kelp font-mono text-[11px] text-sand/80">
                STATUS: ACTIVE MENTORSHIP &amp; CAMPUS RUNTIMES
              </div>
            </div>

            {/* Slot 4: Cross-Club Media Operations (6 cols) */}
            <div className="md:col-span-6 border border-kelp bg-trench p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-kelp text-xs font-mono text-mist">
                  <span className="text-signal">SLOT // DISPATCH_02</span>
                  <span>INTER-CLUB COVERAGE</span>
                </div>
                <h4 className="text-lg font-display text-sand mb-1">End-to-End Media Coverage</h4>
                <p className="text-xs text-mist font-sans">
                  Unified photo journalism, live stories, and speaker interviews across college technical societies.
                </p>
              </div>
              <div className="mt-3 p-3 bg-abyss border border-kelp font-mono text-[11px] text-sand/80">
                COLLABORATION: NIAT CLUBS &amp; STUDENT COUNCIL
              </div>
            </div>

          </div>
        </div>

        {/* 3. Hackathon Dive Log (Timeline) */}
        <div>
          <div className="font-mono text-xs text-mist uppercase tracking-wider mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-signal inline-block" />
            <span>HACKATHON DIVE LOG // TIMELINE SOUNDINGS</span>
          </div>

          <div className="border border-kelp bg-trench divide-y divide-kelp">
            {hackathons.map((item, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-abyss/60 transition-colors font-mono"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs px-2 py-0.5 border border-kelp text-brass text-[11px]">
                    ENTRY 0{idx + 1}
                  </span>
                  <div>
                    <div className="text-sm text-sand font-medium">
                      {item.event || item.title}
                    </div>
                    <div className="text-xs text-mist">
                      {item.detail || item.project}
                    </div>
                  </div>
                </div>

                <div className="text-[11px] text-signal uppercase tracking-wider font-semibold">
                  {item.code || item.status}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
