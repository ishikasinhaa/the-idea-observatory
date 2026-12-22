import React from 'react';
import StationSignpost from './common/StationSignpost.jsx';

export default function Station02Skills({ skills }) {
  return (
    <section id="skills" className="py-16 md:py-20 border-b border-kelp scroll-mt-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <StationSignpost
          station="STATION 02"
          depth="120 M"
          title="Skills &amp; Capabilities"
          subtitle="SONAR MATRIX // TECHNICAL CAPABILITIES"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group, idx) => (
            <div
              key={group.category}
              className="border border-kelp bg-trench p-5 flex flex-col justify-between"
            >
              <div>
                {/* Header with Monospace Code */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-kelp">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-sand font-semibold">
                    {group.category}
                  </h3>
                  <span className="font-mono text-[10px] text-brass">
                    MOD 0{idx + 1}
                  </span>
                </div>

                {/* Items List (Strictly no percentage bars, no learning tags) */}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-xs px-2.5 py-1 bg-abyss border border-kelp/80 text-sand hover:border-signal transition-colors inline-block"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-kelp/40 flex justify-between items-center text-[10px] font-mono text-mist">
                <span>VERIFIED</span>
                <span className="text-signal">PROVEN IN CODE</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
