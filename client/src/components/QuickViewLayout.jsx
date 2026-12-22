import React from 'react';

export default function QuickViewLayout({ content, onSelectProject }) {
  const { aboutMe, skills, projects, leadership, hackathons, contact } = content;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12 font-sans text-sand">
      
      {/* Notice Banner */}
      <div className="border border-signal/80 bg-trench p-4 font-mono text-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-signal inline-block" />
          <span className="text-signal font-semibold uppercase">QUICK VIEW ACTIVE</span>
          <span className="text-mist">— Plain, text-first dossier optimized for fast 30-second scanning.</span>
        </div>
        <span className="text-[10px] text-mist/80">RECRUITER &amp; ATS OPTIMIZED</span>
      </div>

      {/* Header Profile */}
      <div className="border-b border-kelp pb-6">
        <h1 className="text-3xl sm:text-5xl font-display uppercase tracking-tight text-sand">
          {aboutMe.name}
        </h1>
        <p className="text-lg text-signal font-medium mt-1">
          {aboutMe.headline}
        </p>
        <p className="text-sm font-mono text-mist mt-1">
          {aboutMe.education.institution} • {aboutMe.education.degree} (CGPA {aboutMe.education.cgpa}) • {aboutMe.eyebrow}
        </p>
        <div className="mt-4 flex flex-wrap gap-3 font-mono text-xs">
          <a
            href={aboutMe.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 bg-signal text-abyss font-semibold hover:bg-sand transition-colors"
          >
            Download Resume (PDF)
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="px-3 py-1.5 border border-kelp text-sand hover:border-signal transition-colors"
          >
            {contact.email}
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 border border-kelp text-mist hover:text-sand"
          >
            GitHub
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 border border-kelp text-mist hover:text-sand"
          >
            LinkedIn
          </a>
        </div>
      </div>

      {/* About Summary */}
      <section className="space-y-3">
        <h2 className="font-mono text-xs text-signal uppercase tracking-wider font-semibold">
          01 // SUMMARY &amp; OBJECTIVE
        </h2>
        <p className="text-base text-sand/90 leading-relaxed font-sans">
          {aboutMe.bio}
        </p>
      </section>

      {/* Skills */}
      <section className="space-y-4">
        <h2 className="font-mono text-xs text-signal uppercase tracking-wider font-semibold">
          02 // TECHNICAL SKILLS
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {skills.map((grp) => (
            <div key={grp.category} className="border border-kelp bg-trench p-3.5">
              <span className="font-mono text-xs text-brass block uppercase mb-1.5">
                {grp.category}
              </span>
              <p className="font-mono text-xs text-sand/85 leading-relaxed">
                {grp.items.join(' • ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="space-y-6">
        <h2 className="font-mono text-xs text-signal uppercase tracking-wider font-semibold">
          03 // PROJECTS &amp; CASE STUDIES
        </h2>
        <div className="space-y-6">
          {projects.map((proj) => (
            <div key={proj.slug} className="border border-kelp bg-trench p-5 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-kelp pb-2">
                <div>
                  <h3 className="text-xl font-display uppercase text-sand">
                    {proj.title}
                  </h3>
                  <span className="font-serif italic text-sm text-mist">{proj.subtitle}</span>
                </div>
                <span className="font-mono text-xs text-brass">{proj.period}</span>
              </div>
              <p className="font-mono text-xs text-signal">{proj.myRole}</p>
              <p className="text-sm text-sand/90 font-sans leading-relaxed">{proj.whatIBuilt}</p>
              <div className="font-mono text-xs text-mist">
                <span className="text-sand/80">Stack: </span>{proj.stack.join(', ')}
              </div>
              <div className="pt-2 flex items-center gap-4 font-mono text-xs">
                <button
                  onClick={() => onSelectProject(proj)}
                  className="text-signal hover:underline font-semibold"
                >
                  View Full Case Study →
                </button>
                <a
                  href={proj.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-mist hover:text-sand"
                >
                  Repo ({proj.repoLabel}) ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership & Hackathons */}
      <section className="space-y-4">
        <h2 className="font-mono text-xs text-signal uppercase tracking-wider font-semibold">
          04 // LEADERSHIP &amp; ACHIEVEMENTS
        </h2>
        <div className="border border-kelp bg-trench p-5 space-y-3">
          <div className="flex justify-between items-baseline border-b border-kelp pb-2">
            <h3 className="text-lg font-display text-sand uppercase">
              {leadership.role}, {leadership.organization}
            </h3>
            <span className="font-mono text-xs text-brass">{leadership.period}</span>
          </div>
          <ul className="list-disc list-inside space-y-1 text-sm text-sand/90 font-sans">
            {(leadership.points || leadership.responsibilities || []).map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        </div>

        <div className="border border-kelp bg-trench p-5">
          <span className="font-mono text-xs text-brass block uppercase mb-3">
            HACKATHONS TIMELINE
          </span>
          <div className="space-y-2 font-mono text-xs">
            {hackathons.map((h, i) => (
              <div key={i} className="flex justify-between items-center py-1 border-b border-kelp/40 last:border-0">
                <span className="text-sand">{h.event || h.title} ({h.detail || h.project})</span>
                <span className="text-signal font-semibold">{h.code || h.status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <section className="pt-6 border-t border-kelp font-mono text-xs text-mist flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          DIRECT INQUIRIES: <a href={`mailto:${contact.email}`} className="text-signal hover:underline">{contact.email}</a>
        </div>
        <div>
          PUNE, INDIA // CANDIDATE ID: ISHIKA-2026
        </div>
      </section>

    </div>
  );
}
