import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, ExternalLink, FileText, Printer } from 'lucide-react';
import OrbitalBackground from '../components/common/OrbitalBackground.jsx';
import portfolioData from '../data/portfolioData.js';

export default function ResumePage() {
  const { brand, aboutMe, projects, skillCategories, leadership, achievements, certifications, contact } = portfolioData;
  const primaryUrl = aboutMe.resumeUrl || '/Ishika_Sinha_Resume_2page.pdf';
  const primaryFilename = aboutMe.resumeFilename || 'Ishika_Sinha_Resume_2page.pdf';

  const [hasLatestPdf, setHasLatestPdf] = useState(false);
  const [viewMode, setViewMode] = useState('sheet');

  useEffect(() => {
    let cancelled = false;
    async function detectLatestPdf() {
      try {
        const res = await fetch(primaryUrl, { method: 'HEAD' });
        const contentType = res.headers.get('content-type') || '';
        if (!cancelled && res.ok && contentType.toLowerCase().includes('application/pdf')) {
          setHasLatestPdf(true);
          setViewMode('pdf');
        }
      } catch {
        // Stay on up-to-date 2-page resume sheet view
      }
    }
    detectLatestPdf();
    return () => {
      cancelled = true;
    };
  }, [primaryUrl]);

  const page1Projects = projects.slice(0, 4);
  const page2Projects = projects.slice(4);

  return (
    <div className="relative pt-28 sm:pt-36 pb-20 print:pt-0 print:pb-0 overflow-x-clip">
      <div className="print:hidden">
        <OrbitalBackground variant="resume" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 print:max-w-none print:px-0">
        {/* Top Action Bar */}
        <div className="print:hidden flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#EAF6FC]/14">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#7C92A1] hover:text-[#7BC8EB] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            {hasLatestPdf && (
              <div className="inline-flex bg-[#0B1117] border border-[#EAF6FC]/18 p-0.5 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setViewMode('pdf')}
                  className={`px-3 py-1 transition-colors ${
                    viewMode === 'pdf' ? 'bg-[#7BC8EB] text-[#050608] font-semibold' : 'text-[#7C92A1] hover:text-[#FFFFFF]'
                  }`}
                >
                  PDF View
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('sheet')}
                  className={`px-3 py-1 transition-colors ${
                    viewMode === 'sheet' ? 'bg-[#7BC8EB] text-[#050608] font-semibold' : 'text-[#7C92A1] hover:text-[#FFFFFF]'
                  }`}
                >
                  Web View
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#7BC8EB] text-[#050608] hover:bg-[#B8EBFA] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>

            {hasLatestPdf && (
              <>
                <a
                  href={primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#0B1117] border border-[#EAF6FC]/20 text-[#EAF6FC] hover:border-[#7BC8EB] hover:text-[#7BC8EB] text-xs font-semibold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open PDF</span>
                </a>
                <a
                  href={primaryUrl}
                  download={primaryFilename}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#EAF6FC] text-[#050608] hover:bg-[#7BC8EB] text-xs font-semibold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
              </>
            )}
          </div>
        </div>

        <header className="print:hidden mb-8 space-y-2">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7BC8EB] font-semibold">
            08 / Resume â€” Latest 2-Page Edition
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#FFFFFF] tracking-[-0.025em]">
            Curriculum Vitae
          </h1>
          <p className="text-sm sm:text-base text-[#7C92A1]">
            Latest 2-page resume framed on crisp print-ready A4 paper (CGPA 8.7 / 10, 6 projects, 9 achievements, and 7 certifications).
          </p>
        </header>

        {hasLatestPdf && viewMode === 'pdf' ? (
          <div className="rounded-2xl border border-[#E5DBD0] bg-white/95 p-3 sm:p-4 shadow-[0_18px_48px_rgba(43,31,27,0.06)]">
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 px-1 border-b border-[#E5DBD0] font-mono text-xs text-[#6B5D54]">
              <span className="inline-flex items-center gap-2 text-[#241C18] font-medium truncate">
                <FileText className="w-4 h-4 text-[#C45A3B] shrink-0" />
                <span className="truncate">{primaryFilename}</span>
              </span>
              <a
                href={primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C45A3B] hover:underline shrink-0"
              >
                Fullscreen PDF
              </a>
            </div>

            <div className="w-full h-[650px] sm:h-[820px] rounded-xl overflow-hidden border border-[#E5DBD0] bg-[#FAF7F2]">
              <iframe
                src={`${primaryUrl}#toolbar=1&navpanes=0`}
                title="Ishika Sinha 2-Page Resume PDF"
                className="w-full h-full"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-8 print:space-y-0">
            {/* PAGE 1 */}
            <article className="rounded-2xl print:rounded-none border border-[#E5DBD0] print:border-0 bg-white shadow-[0_18px_48px_rgba(43,31,27,0.06)] print:shadow-none px-6 py-8 sm:px-12 sm:py-11 print:p-0 text-[#241C18]">
              <div className="text-center pb-5 border-b border-[#2B1F1B]/20 space-y-1">
                <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#2B1F1B]">
                  {brand.owner.toUpperCase()}
                </h2>
                <p className="text-sm font-semibold text-[#241C18]">
                  {brand.positioning}
                </p>
                <p className="text-xs text-[#6B5D54]">
                  {contact.location} &nbsp;|&nbsp;{' '}
                  <a href={`mailto:${contact.email}`} className="hover:text-[#C45A3B]">
                    {contact.email}
                  </a>
                </p>
                <p className="text-xs text-[#C45A3B] font-medium pt-0.5 space-x-2">
                  <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    LinkedIn
                  </a>
                  <span className="text-[#E5DBD0]">|</span>
                  <a href={contact.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    GitHub
                  </a>
                  <span className="text-[#E5DBD0]">|</span>
                  <Link to="/" className="hover:underline">
                    Portfolio
                  </Link>
                </p>
              </div>

              <section className="mt-6 space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2B1F1B] pb-1 border-b border-[#2B1F1B]/30">
                  Summary
                </h3>
                <p className="text-[13px] leading-relaxed text-[#241C18]/90">
                  {aboutMe.summary}
                </p>
              </section>

              <section className="mt-6 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2B1F1B] pb-1 border-b border-[#2B1F1B]/30">
                  Technical Skills
                </h3>
                <ul className="space-y-1 text-[13px] leading-snug text-[#241C18]/90">
                  {skillCategories.map((cat) => (
                    <li key={cat.id}>
                      <span className="font-semibold text-[#241C18]">{cat.label}:</span>{' '}
                      {cat.items.map((item) => item.name).join(', ')}
                    </li>
                  ))}
                  <li>
                    <span className="font-semibold text-[#241C18]">Leadership &amp; Collaboration:</span>{' '}
                    Led the NIAT Media Club as Vice President; content and social media strategy; cross-functional hackathon teamwork
                  </li>
                </ul>
              </section>

              <section className="mt-6 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2B1F1B] pb-1 border-b border-[#2B1F1B]/30">
                  Projects
                </h3>

                {page1Projects.map((project) => (
                  <div key={project.slug} className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="font-semibold text-[13.5px] text-[#241C18] hover:text-[#C45A3B]"
                      >
                        {project.title} â€“ {project.subtitle}
                      </Link>
                      <span className="text-xs italic text-[#6B5D54]">
                        {project.event.split('â€¢')[0].trim()}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B5D54]">
                      <span className="italic">
                        {project.stack.join(', ')}
                        {project.role ? ` | ${project.role}` : ''}
                      </span>
                      {project.repo && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#C45A3B] hover:underline font-medium not-italic print:text-[#2B1F1B]"
                        >
                          GitHub
                        </a>
                      )}
                    </div>

                    <ul className="list-disc pl-5 space-y-0.5 text-[12.5px] leading-snug text-[#241C18]/90 pt-0.5">
                      {project.contributions.slice(0, 4).map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>
            </article>

            {/* PAGE 2 */}
            <article className="resume-page-break rounded-2xl print:rounded-none border border-[#E5DBD0] print:border-0 bg-white shadow-[0_18px_48px_rgba(43,31,27,0.06)] print:shadow-none px-6 py-8 sm:px-12 sm:py-11 print:p-0 text-[#241C18]">
              <section className="space-y-4">
                {page2Projects.map((project) => (
                  <div key={project.slug} className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="font-semibold text-[13.5px] text-[#241C18] hover:text-[#C45A3B]"
                      >
                        {project.title} â€“ {project.subtitle}
                      </Link>
                      <span className="text-xs italic text-[#6B5D54]">
                        {project.period}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B5D54] italic">
                      <span>{project.stack.join(', ')}</span>
                      {project.teamProject && <span>Team project</span>}
                    </div>

                    <p className="text-[12.5px] leading-snug text-[#241C18]/90 pt-0.5">
                      â€¢ {project.summary}
                    </p>
                  </div>
                ))}
              </section>

              <section className="mt-7 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2B1F1B] pb-1 border-b border-[#2B1F1B]/30">
                  Education
                </h3>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-[13.5px] text-[#241C18]">
                    {aboutMe.education.institution} ({aboutMe.education.partner}), Pune
                  </span>
                  <span className="text-xs italic text-[#6B5D54]">08/2025 â€“ 05/2029</span>
                </div>
                <p className="text-[13px] text-[#241C18]/90">
                  {aboutMe.education.degree} | CGPA: {aboutMe.education.cgpa} | Currently in 2nd year
                </p>
              </section>

              <section className="mt-7 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2B1F1B] pb-1 border-b border-[#2B1F1B]/30">
                  Leadership
                </h3>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-[13.5px] text-[#241C18]">
                    {leadership.role}, {leadership.organization}
                  </span>
                  <span className="text-xs italic text-[#6B5D54]">{leadership.period}</span>
                </div>
                <ul className="list-disc pl-5 space-y-0.5 text-[12.5px] leading-snug text-[#241C18]/90">
                  {leadership.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
              </section>

              <section className="mt-7 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2B1F1B] pb-1 border-b border-[#2B1F1B]/30">
                  Achievements &amp; Hackathons
                </h3>
                <div className="divide-y divide-[#E5DBD0]/65 text-[12.5px]">
                  {achievements.map((item) => (
                    <div key={item.id} className="py-1.5 grid grid-cols-12 gap-2 items-baseline">
                      <span className="col-span-4 sm:col-span-3 font-semibold text-[#241C18]">
                        {item.status}
                      </span>
                      <span className="col-span-8 sm:col-span-7 text-[#241C18]/90">
                        {item.title}
                        {item.organizer && item.organizer !== item.title ? `, ${item.organizer}` : ''}
                      </span>
                      <span className="hidden sm:block sm:col-span-2 text-right text-xs italic text-[#6B5D54]">
                        {item.dateLabel}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-7 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2B1F1B] pb-1 border-b border-[#2B1F1B]/30">
                  Certifications
                </h3>
                <div className="divide-y divide-[#E5DBD0]/65 text-[12.5px]">
                  {certifications.map((cert) => (
                    <div key={cert.id} className="py-1.5 grid grid-cols-12 gap-2 items-baseline">
                      <span className="col-span-12 sm:col-span-5 font-semibold text-[#241C18]">
                        {cert.title}
                      </span>
                      <span className="col-span-9 sm:col-span-5 text-[#6B5D54]">
                        {cert.issuer}
                        {cert.distinction ? `, ${cert.distinction}` : ''}
                      </span>
                      <span className="col-span-3 sm:col-span-2 text-right text-xs italic text-[#6B5D54]">
                        {cert.date || ''}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </article>

            <p className="print:hidden text-center font-mono text-[11px] text-[#7C92A1]">
              To also enable the raw native PDF embed, place your original file at{' '}
              <code className="text-[#EAF6FC]">client/public/Ishika_Sinha_Resume_2page.pdf</code>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
