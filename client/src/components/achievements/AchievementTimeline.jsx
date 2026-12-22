import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const STATUS_STYLES = {
  Finalist: 'bg-[#EAF6FC] text-[#050608] border-[#FFFFFF]',
  'Semi-Finalist': 'bg-[#7BC8EB] text-[#050608] border-[#B8EBFA]',
  Selected: 'bg-[#132B3B] text-[#EAF6FC] border-[#7BC8EB]/45',
  'Third Best Delegate': 'bg-[#203E52]/70 text-[#B8EBFA] border-[#7BC8EB]/40',
  Participant: 'bg-[#050608] text-[#7C92A1] border-[#EAF6FC]/18',
};

const FILTER_TABS = ['All', 'Finalist', 'Semi-Finalist', 'Selected', 'Third Best Delegate', 'Participant'];

export default function AchievementTimeline({ achievements }) {
  const [filter, setFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(achievements[0]?.id || null);

  const filtered = filter === 'All'
    ? achievements
    : achievements.filter((item) => item.status === filter);

  const years = [...new Set(filtered.map((a) => a.year))].sort((a, b) => Number(b) - Number(a));

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#EAF6FC]/14" role="tablist" aria-label="Filter achievements by distinction">
        {FILTER_TABS.map((tab) => {
          const isActive = filter === tab;
          const count = tab === 'All'
            ? achievements.length
            : achievements.filter((a) => a.status === tab).length;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-[0.1em] border transition-all ${
                isActive
                  ? 'bg-[#EAF6FC] text-[#050608] border-[#FFFFFF] font-semibold'
                  : 'bg-[#0B1117] text-[#7C92A1] border-[#EAF6FC]/14 hover:border-[#B8EBFA] hover:text-[#FFFFFF]'
              }`}
            >
              {tab} <span className={`ml-1 ${isActive ? 'text-[#050608]' : 'text-[#7C92A1]/70'}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-14">
        {years.map((year) => {
          const yearItems = filtered.filter((a) => a.year === year);
          return (
            <section key={year} aria-labelledby={`year-${year}`}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                <div className="lg:col-span-2">
                  <h2
                    id={`year-${year}`}
                    className="font-condensed font-bold text-6xl text-[#FFFFFF] tracking-tight lg:sticky lg:top-28"
                  >
                    {year}
                  </h2>
                </div>

                <div className="lg:col-span-10 relative pl-7 border-l border-[#EAF6FC]/16 space-y-5">
                  {yearItems.map((item, idx) => {
                    const isOpen = expandedId === item.id;
                    const badgeStyle = STATUS_STYLES[item.status] || STATUS_STYLES.Participant;
                    return (
                      <motion.article
                        key={item.id}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.38, delay: idx * 0.04 }}
                        className="relative"
                      >
                        <span
                          className={`absolute -left-[34px] top-5 w-3 h-3 border transition-all ${
                            item.status === 'Finalist'
                              ? 'bg-[#7BC8EB] border-[#7BC8EB]'
                              : item.status === 'Semi-Finalist'
                              ? 'bg-[#B8EBFA] border-[#B8EBFA]'
                              : 'bg-[#050608] border-[#7C92A1]'
                          }`}
                          aria-hidden="true"
                        />

                        <button
                          type="button"
                          onClick={() => setExpandedId(isOpen ? null : item.id)}
                          aria-expanded={isOpen}
                          className={`w-full text-left p-5 sm:p-6 border transition-all ${
                            isOpen
                              ? 'bg-[#0B1117] border-[#B8EBFA]/60'
                              : 'bg-[#0B1117]/55 border-[#EAF6FC]/12 hover:border-[#EAF6FC]/28'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <span className={`px-2.5 py-0.5 border font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${badgeStyle}`}>
                              {item.status}
                            </span>
                            <span className="font-mono text-[11px] text-[#7C92A1]">{item.dateLabel}</span>
                          </div>

                          <h3 className="font-display font-bold text-lg sm:text-xl text-[#FFFFFF] tracking-tight">
                            {item.title}
                          </h3>
                          <p className="font-mono text-xs text-[#7C92A1] mt-1">{item.organizer}</p>

                          {isOpen && (
                            <div className="mt-4 pt-4 border-t border-[#EAF6FC]/12 space-y-3">
                              <p className="text-sm text-[#7C92A1] leading-relaxed">{item.detail}</p>
                              {item.linkedProject && (
                                <Link
                                  to={`/projects/${item.linkedProject}`}
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#7BC8EB] hover:text-[#FFFFFF] transition-colors"
                                >
                                  <span>Explore Related Case Study</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </Link>
                              )}
                            </div>
                          )}
                        </button>
                      </motion.article>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
