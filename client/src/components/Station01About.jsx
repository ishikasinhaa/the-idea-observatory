import React from 'react';
import StationSignpost from './common/StationSignpost.jsx';

export default function Station01About({ aboutMe }) {
  return (
    <section id="about" className="py-16 md:py-20 border-b border-kelp scroll-mt-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <StationSignpost
          station="STATION 01"
          depth="20 M"
          title="About &amp; Trajectory"
          subtitle="PROFILE LOG // PERSONNEL DISPATCH"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Circular Portrait (small, 400x400 source) with thin animated ping-ring border */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
            <div className="relative p-2 mb-4">
              {/* Outer Acoustic Pulse Ring */}
              <div className="absolute inset-0 rounded-full border border-signal/60 sonar-ping-ring pointer-events-none" />
              {/* Inner Hairline Ring */}
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-signal p-1 bg-trench">
                <img
                  src={aboutMe.photo}
                  alt={aboutMe.name}
                  className="w-full h-full object-cover rounded-full grayscale contrast-125"
                />
              </div>
            </div>

            {/* Micro Sounding Badges */}
            <div className="font-mono text-xs text-mist space-y-1 text-center lg:text-left">
              <div className="text-sand font-medium uppercase">{aboutMe.name}</div>
              <div className="text-[11px] text-mist">{aboutMe.education.institution}</div>
              <div className="text-[11px] text-brass">CGPA: {aboutMe.education.cgpa} / 10.00 ({aboutMe.education.period})</div>
              <div className="text-[10px] text-signal font-semibold pt-1">STATUS: SEEKING SWE INTERNSHIPS</div>
            </div>
          </div>

          {/* Right Column: Bio and Two Labelled Halves */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Bio Narrative from Summary */}
            <div className="border border-kelp bg-trench/40 p-5 sm:p-6">
              <div className="font-mono text-[10px] text-mist/70 uppercase tracking-widest mb-2">
                EXECUTIVE SUMMARY // CANDIDATE DOSSIER
              </div>
              <p className="text-base sm:text-lg text-sand font-sans leading-relaxed">
                {aboutMe.bio}
              </p>
            </div>

            {/* Two Labelled Halves: Engineer and Creative */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* The Engineer */}
              <div className="border border-kelp bg-trench p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3 border-b border-kelp pb-2">
                    <span className="font-mono text-xs text-signal font-medium tracking-wider">
                      [01] {aboutMe.halves.engineer.label}
                    </span>
                    <span className="font-mono text-[10px] text-mist">SYSTEMS</span>
                  </div>
                  <p className="text-sm text-sand/90 font-sans leading-relaxed">
                    {aboutMe.halves.engineer.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-kelp/50 font-mono text-[10px] text-mist">
                  FOCUS: FULL-STACK, APIS, COMPUTER VISION
                </div>
              </div>

              {/* The Creative */}
              <div className="border border-kelp bg-trench p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3 border-b border-kelp pb-2">
                    <span className="font-mono text-xs text-signal font-medium tracking-wider">
                      [02] {aboutMe.halves.creative.label}
                    </span>
                    <span className="font-mono text-[10px] text-mist">COMMUNICATIONS</span>
                  </div>
                  <p className="text-sm text-sand/90 font-sans leading-relaxed">
                    {aboutMe.halves.creative.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-kelp/50 font-mono text-[10px] text-mist">
                  FOCUS: EDITORIAL DESIGN, CONTENT, EVENTS
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
