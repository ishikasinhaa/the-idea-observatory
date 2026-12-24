import React, { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import OrbitalBackground from '../components/common/OrbitalBackground.jsx';
import SignalLine from '../components/common/SignalLine.jsx';
import portfolioData from '../data/portfolioData.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

const SkillsConstellation3D = lazy(() => import('../components/three/SkillsConstellation3D.jsx'));

export default function SkillsPage() {
  useDocumentTitle('Technical Skills', 'Languages, frontend, backend, PostgreSQL/Supabase, AI/LLM, and computer vision skills linked to real projects.');
  const { skillCategories, projects } = portfolioData;
  const [activeCatId, setActiveCatId] = useState(skillCategories[0].id);
  const [activeSkillName, setActiveSkillName] = useState(skillCategories[0].items[0].name);

  const activeCategory = skillCategories.find((c) => c.id === activeCatId) || skillCategories[0];
  const activeSkill =
    activeCategory.items.find((s) => s.name === activeSkillName) || activeCategory.items[0];
  const activeSkillProjectSlugs = activeSkill?.linkedProjects?.length
    ? activeSkill.linkedProjects
    : activeSkill?.linkedProject
    ? [activeSkill.linkedProject]
    : [];
  const linkedProjects = activeSkillProjectSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter(Boolean);

  const handleSelectCategory = (cat) => {
    setActiveCatId(cat.id);
    setActiveSkillName(cat.items[0].name);
  };

  return (
    <div className="relative pt-28 sm:pt-36 pb-20 overflow-x-clip">
      <OrbitalBackground variant="skills" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7BC8EB] font-semibold mb-4">
          03 / Technical Constellation
        </div>

        <div className="max-w-3xl space-y-3 mb-12">
          <h1 className="font-display font-bold text-4xl sm:text-6xl text-[#FFFFFF] tracking-[-0.03em] leading-[1.03]">
            Interactive <span className="text-[#7BC8EB]">3D</span> Stack.
          </h1>
          <p className="text-base sm:text-lg text-[#7C92A1] leading-relaxed">
            Orbit the Three.js constellation and click any metallic category node around the central <strong className="text-[#EAF6FC] font-medium">IS</strong> core to inspect technologies and linked projects.
          </p>
        </div>

        {/* Genuine Interactive 3D Constellation + Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <Suspense fallback={<div className="h-[440px] bg-[#0B1117] border border-[#EAF6FC]/12" />}>
              <SkillsConstellation3D
                categories={skillCategories}
                activeCatId={activeCatId}
                onSelect={handleSelectCategory}
              />
            </Suspense>

            {/* Quick category selector pills (great for keyboard & mobile accessibility) */}
            <div className="mt-4 flex flex-wrap gap-2">
              {skillCategories.map((cat, idx) => {
                const isActive = cat.id === activeCatId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat)}
                    className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] border transition-colors ${
                      isActive
                        ? 'bg-[#7BC8EB] text-[#050608] border-[#7BC8EB] font-semibold'
                        : 'bg-[#0B1117] text-[#7C92A1] border-[#EAF6FC]/14 hover:border-[#7BC8EB] hover:text-[#FFFFFF]'
                    }`}
                    aria-pressed={isActive}
                  >
                    0{idx + 1} {cat.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Technical Information Inspector */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="p-6 sm:p-8 bg-[#0B1117]/85 border border-[#EAF6FC]/14 space-y-6"
              >
                <div className="space-y-2 pb-5 border-b border-[#EAF6FC]/12">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7BC8EB] block">
                    Active Node
                  </span>
                  <h2 className="font-display font-bold text-2xl text-[#FFFFFF] tracking-tight">
                    {activeCategory.label}
                  </h2>
                  <p className="text-sm text-[#7C92A1] leading-relaxed">
                    {activeCategory.description}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7C92A1] block">
                    Technologies
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeCategory.items.map((item) => {
                      const isSelected = activeSkill?.name === item.name;
                      return (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => setActiveSkillName(item.name)}
                          className={`px-3 py-1.5 text-xs font-mono border transition-colors ${
                            isSelected
                              ? 'bg-[#EAF6FC] text-[#050608] border-[#EAF6FC] font-semibold'
                              : 'bg-[#050608] text-[#EAF6FC] border-[#EAF6FC]/14 hover:border-[#7BC8EB]'
                          }`}
                        >
                          {item.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {activeSkill && (
                  <div className="pt-5 border-t border-[#EAF6FC]/12 space-y-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7BC8EB] font-semibold block">
                      Technical Note
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#FFFFFF]">{activeSkill.name}</h3>
                    <p className="text-sm text-[#7C92A1] leading-relaxed">{activeSkill.note}</p>

                    {linkedProjects.length > 0 && (
                      <div className="pt-1 space-y-2">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#7C92A1]">
                          Applied In
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {linkedProjects.map((proj) => (
                            <Link
                              key={proj.slug}
                              to={`/projects/${proj.slug}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#050608] border border-[#7BC8EB]/40 text-xs font-semibold text-[#7BC8EB] hover:border-[#FFFFFF] hover:text-[#FFFFFF] transition-colors"
                            >
                              <span>{proj.title}</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Accessible Conventional Skills Directory */}
        <section className="mt-20 pt-6" aria-labelledby="accessible-skills-heading">
          <SignalLine index="03.A" label="Accessible Index" accent="cobalt" className="mb-10" />

          <div className="mb-8 space-y-2">
            <h2 id="accessible-skills-heading" className="font-display font-bold text-2xl sm:text-3xl text-[#FFFFFF] tracking-tight">
              Complete Skills Directory
            </h2>
            <p className="text-sm text-[#7C92A1]">
              Keyboard- and screen-reader-friendly specification list with no invented proficiency percentages.
            </p>
          </div>

          <dl className="divide-y divide-[#EAF6FC]/12 border-y border-[#EAF6FC]/12">
            {skillCategories.map((category, idx) => (
              <div
                key={category.id}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <dt className="md:col-span-4 space-y-1">
                  <span className="font-condensed text-xl font-semibold text-[#7BC8EB] block">
                    0{idx + 1}
                  </span>
                  <span className="font-display font-bold text-lg text-[#FFFFFF] block">
                    {category.label}
                  </span>
                </dt>
                <dd className="md:col-span-8 space-y-3">
                  <ul className="flex flex-wrap gap-2">
                    {category.items.map((item) => {
                      const slugs = item.linkedProjects?.length
                        ? item.linkedProjects
                        : item.linkedProject
                        ? [item.linkedProject]
                        : [];
                      const applied = slugs
                        .map((s) => projects.find((p) => p.slug === s)?.title)
                        .filter(Boolean);
                      return (
                        <li
                          key={item.name}
                          className="px-3 py-1.5 bg-[#0B1117] border border-[#EAF6FC]/14 font-mono text-xs text-[#EAF6FC]"
                        >
                          <span>{item.name}</span>
                          {applied.length > 0 && (
                            <span className="ml-2 text-[10px] text-[#7BC8EB]/85">
                              → {applied.join(', ')}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
