import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, ExternalLink, FileText, Printer } from 'lucide-react';
import OrbitalBackground from '../components/common/OrbitalBackground.jsx';
import portfolioData from '../data/portfolioData.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

const RESUME_ACHIEVEMENTS = [
  { status: 'Finalist', title: 'NIAT Takeover Hackathon', date: '' },
  { status: 'Semi-Finalist', title: 'ET-AI Hackathon 2026, The Economic Times', date: 'May 2026' },
  { status: 'Semi-Finalist', title: 'Build and Grow AI Hackathon 2.0, GDG Cloud Pune', date: '2026' },
  { status: 'Selected', title: 'Smart India Hackathon 2026, Internal Round (Sagara)', date: '2026' },
  { status: 'Third Best Delegate', title: 'Model Tech Conference 2026 (NSGC), NxtWave Student Council', date: '2026' },
  { status: 'Participant', title: 'OpenAI Academy × NxtWave Regional Buildathon, Maharashtra', date: 'Jan 2026' },
];

const RESUME_LEADERSHIP_BULLETS = [
  'Led a team of media and design members to plan and run club events, workshops, and campus campaigns.',
  'Managed Instagram content (event promotions, reels, posters) and end-to-end media coverage for college events.',
  'Coordinated with other clubs and teams to drive audience engagement through consistent posting and campus outreach.',
];

export default function ResumePage() {
  useDocumentTitle('Resume', '2-page PDF resume for Ishika Sinha — Full-Stack & AI Developer.');
  const { brand, aboutMe, projects, skillCategories, leadership, certifications, contact } = portfolioData;
  const primaryUrl = aboutMe.resumeUrl || '/Ishika_Sinha_Resume_2page.pdf';
  const primaryFilename = aboutMe.resumeFilename || 'Ishika_Sinha_Resume_2page.pdf';

  const [viewMode, setViewMode] = useState('pdf');

  const railguard = projects.find((p) => p.slug === 'railguard-ai');
  const saarthi = projects.find((p) => p.slug === 'saarthi');
  const sagara = projects.find((p) => p.slug === 'sagara');
  const waste = projects.find((p) => p.slug === 'smart-waste-organizer');

  const page1Projects = [
    railguard && {
      slug: railguard.slug,
      title: 'RailGuard AI – Predictive Maintenance Platform for Railways',
      event: 'BuiltoShip Hackathon, 2026',
      stack: 'React, Node.js, Express, Supabase, Gemini API',
      repo: railguard.repo,
      liveUrl: railguard.liveUrl,
      bullets: [
        'Built the full stack in a 6-hour hackathon: React frontend, Node.js/Express REST backend, and Gemini AI integration.',
        'Developed risk scoring for railway assets (tracks, signals, switches, electrical systems) with weather-aware analysis, turning inspection data into automatic work orders and crew assignments.',
        'Used the Gemini API to explain in plain language why an asset is high risk, and built a maintenance delay impact simulator.',
        'Structured the backend as a modular Express API (routes, controllers, services) with rate limiting, environment-based CORS, request tracing, and centralized error handling.',
      ],
    },
    saarthi && {
      slug: saarthi.slug,
      title: 'Saarthi – AICTE Complaint Monitoring Dashboard',
      event: 'Smart India Hackathon 2026',
      stack: 'Node.js, Express, PostgreSQL, REST APIs | Backend Developer, Team COGNITIAA (Problem Statement 26264)',
      repo: saarthi.repo,
      liveUrl: saarthi.liveUrl,
      bullets: [
        'Built the backend for a centralized platform that registers, assigns, transfers, and tracks complaints across institutions and AICTE bureaus.',
        'Designed the PostgreSQL database and REST APIs for complaint registration with unique IDs, status and timeline tracking, and transfers between departments.',
        'Implemented role-based access (Admin, Bureau Head, Bureau Officer, Auditor) with audit logs that record every action for accountability.',
      ],
    },
    sagara && {
      slug: sagara.slug,
      title: 'Sagara (Cognitia) – Sonar Ocean-Debris Detection',
      event: '2026 | Selected, SIH Internal Round',
      stack: 'React, Vite, Tailwind CSS, Leaflet, GeoJSON | Frontend & Geospatial Developer',
      repo: sagara.repo,
      bullets: [
        'Designed and built the entire frontend for an AI platform that visualizes marine sonar data and detects ocean-floor debris.',
        'Built an interactive dashboard with sonar image upload, detection results, Leaflet maps, and data visualizations from GeoJSON/CSV.',
        'Worked on the geospatial layer: processed GeoJSON/CSV sonar data and rendered detections on interactive Leaflet maps.',
        'Integrated backend APIs to display detection outputs and sonar metadata.',
      ],
    },
  ].filter(Boolean);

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
            <div className="inline-flex bg-[#0B1117] border border-[#EAF6FC]/18 p-0.5 text-xs font-medium">
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`px-3 py-1 transition-colors cursor-pointer ${
                  viewMode === 'pdf'
                    ? 'bg-[#7BC8EB] text-[#050608] font-semibold'
                    : 'text-[#7C92A1] hover:text-[#FFFFFF]'
                }`}
              >
                PDF View
              </button>
              <button
                type="button"
                onClick={() => setViewMode('sheet')}
                className={`px-3 py-1 transition-colors cursor-pointer ${
                  viewMode === 'sheet'
                    ? 'bg-[#7BC8EB] text-[#050608] font-semibold'
                    : 'text-[#7C92A1] hover:text-[#FFFFFF]'
                }`}
              >
                Web View
              </button>
            </div>

            {viewMode === 'sheet' && (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#7BC8EB] text-[#050608] hover:bg-[#B8EBFA] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save as PDF</span>
              </button>
            )}

            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#0B1117] border border-[#EAF6FC]/20 text-[#EAF6FC] hover:border-[#7BC8EB] hover:text-[#7BC8EB] text-xs font-semibold transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open in New Tab</span>
            </a>

            <a
              href={primaryUrl}
              download={primaryFilename}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#EAF6FC] text-[#050608] hover:bg-[#7BC8EB] text-xs font-semibold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        <header className="print:hidden mb-8 space-y-2">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7BC8EB] font-semibold">
            08 / Resume — Updated 2-Page Edition
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#FFFFFF] tracking-[-0.025em]">
            Curriculum Vitae
          </h1>
          <p className="text-sm sm:text-base text-[#7C92A1]">
            Latest 2-page PDF embedded directly below — view, open in a new tab, download, or switch to the print-ready web view.
          </p>
        </header>

        {viewMode === 'pdf' ? (
          <div className="border border-[#EAF6FC]/16 bg-[#0B1117]/90 p-3 sm:p-4 shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 px-1 border-b border-[#EAF6FC]/12 font-mono text-xs text-[#7C92A1]">
              <span className="inline-flex items-center gap-2 text-[#EAF6FC] font-medium truncate">
                <FileText className="w-4 h-4 text-[#7BC8EB] shrink-0" />
                <span className="truncate">{primaryFilename}</span>
              </span>
              <a
                href={primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#7BC8EB] hover:text-[#B8EBFA] hover:underline shrink-0"
              >
                Fullscreen PDF
              </a>
            </div>

            <div className="w-full h-[680px] sm:h-[860px] overflow-hidden border border-[#EAF6FC]/12 bg-[#101922]">
              <iframe
                src={`${primaryUrl}#toolbar=1&navpanes=0`}
                title="Ishika Sinha Updated 2-Page Resume PDF"
                className="w-full h-full bg-white"
              />
            </div>

            <p className="pt-3 text-center font-mono text-[11px] text-[#7C92A1]">
              Trouble viewing the embedded PDF on mobile?{' '}
              <a
                href={primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#7BC8EB] hover:underline"
              >
                Open PDF directly
              </a>{' '}
              or switch to{' '}
              <button
                type="button"
                onClick={() => setViewMode('sheet')}
                className="text-[#7BC8EB] hover:underline cursor-pointer"
              >
                Web View
              </button>
              .
            </p>
          </div>
        ) : (
          <div className="space-y-8 print:space-y-0">
            {/* PAGE 1 */}
            <article className="print:rounded-none border border-[#EAF6FC]/18 print:border-0 bg-white shadow-[0_24px_64px_rgba(0,0,0,0.45)] print:shadow-none px-6 py-8 sm:px-12 sm:py-11 print:p-0 text-[#171B3A]">
              <div className="text-center pb-5 border-b border-[#17254B]/25 space-y-1">
                <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#17254B]">
                  {brand.owner.toUpperCase()}
                </h2>
                <p className="text-sm font-semibold text-[#171B3A]">
                  {brand.positioning}
                </p>
                <p className="text-xs text-[#59627F]">
                  {contact.location} &nbsp;|&nbsp;{' '}
                  <a href={`mailto:${contact.email}`} className="hover:text-[#17254B]">
                    {contact.email}
                  </a>
                </p>
                <p className="text-xs text-[#2B5B84] font-medium pt-0.5 space-x-2">
                  <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    LinkedIn
                  </a>
                  <span className="text-[#C5CDE0]">|</span>
                  <a href={contact.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    GitHub
                  </a>
                  <span className="text-[#C5CDE0]">|</span>
                  <Link to="/" className="hover:underline">
                    Portfolio
                  </Link>
                </p>
              </div>

              <section className="mt-6 space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#17254B] pb-1 border-b border-[#17254B]/35">
                  Summary
                </h3>
                <p className="text-[13px] leading-relaxed text-[#171B3A]/90">
                  {aboutMe.summary}
                </p>
              </section>

              <section className="mt-6 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#17254B] pb-1 border-b border-[#17254B]/35">
                  Technical Skills
                </h3>
                <ul className="space-y-1 text-[13px] leading-snug text-[#171B3A]/90">
                  {skillCategories.map((cat) => (
                    <li key={cat.id}>
                      <span className="font-semibold text-[#171B3A]">{cat.label}:</span>{' '}
                      {cat.items.map((item) => item.name).join(', ')}
                    </li>
                  ))}
                  <li>
                    <span className="font-semibold text-[#171B3A]">Leadership &amp; Collaboration:</span>{' '}
                    Led the NIAT Media Club as Vice President; content and social media strategy; cross-functional hackathon teamwork
                  </li>
                </ul>
              </section>

              <section className="mt-6 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#17254B] pb-1 border-b border-[#17254B]/35">
                  Projects
                </h3>

                {page1Projects.map((project) => (
                  <div key={project.slug} className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="font-semibold text-[13.5px] text-[#171B3A] hover:text-[#2B5B84]"
                      >
                        {project.title}
                      </Link>
                      <span className="text-xs italic text-[#59627F]">
                        {project.event}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#59627F]">
                      <span className="italic">{project.stack}</span>
                      {(project.liveUrl || project.repo) && (
                        <span className="inline-flex items-center gap-1.5 not-italic">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#2B5B84] hover:underline font-medium print:text-[#17254B]"
                            >
                              Live demo
                            </a>
                          )}
                          {project.liveUrl && project.repo && (
                            <span className="text-[#C5CDE0]">|</span>
                          )}
                          {project.repo && (
                            <a
                              href={project.repo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#2B5B84] hover:underline font-medium print:text-[#17254B]"
                            >
                              GitHub
                            </a>
                          )}
                        </span>
                      )}
                    </div>

                    <ul className="list-disc pl-5 space-y-0.5 text-[12.5px] leading-snug text-[#171B3A]/90 pt-0.5">
                      {project.bullets.map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>
            </article>

            {/* PAGE 2 */}
            <article className="resume-page-break print:rounded-none border border-[#EAF6FC]/18 print:border-0 bg-white shadow-[0_24px_64px_rgba(0,0,0,0.45)] print:shadow-none px-6 py-8 sm:px-12 sm:py-11 print:p-0 text-[#171B3A]">
              <section className="space-y-4">
                {waste && (
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <Link
                        to={`/projects/${waste.slug}`}
                        className="font-semibold text-[13.5px] text-[#171B3A] hover:text-[#2B5B84]"
                      >
                        Smart Waste Organizer – Vision-Based Waste Classifier
                      </Link>
                      <span className="text-xs italic text-[#59627F]">2026</span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#59627F]">
                      <span className="italic">Python, OpenCV, Gemini Vision API</span>
                      {waste.repo && (
                        <a
                          href={waste.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#2B5B84] hover:underline font-medium not-italic print:text-[#17254B]"
                        >
                          GitHub
                        </a>
                      )}
                    </div>
                    <ul className="list-disc pl-5 space-y-0.5 text-[12.5px] leading-snug text-[#171B3A]/90 pt-0.5">
                      <li>Built a real-time classifier that sorts waste into recyclable, non-recyclable, and hazardous classes using OpenCV and the Gemini Vision API.</li>
                      <li>Implemented frame capture, preprocessing, and bounding-box detection with on-screen labels and disposal guidance.</li>
                    </ul>
                  </div>
                )}

                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <Link
                      to="/"
                      className="font-semibold text-[13.5px] text-[#171B3A] hover:text-[#2B5B84]"
                    >
                      The Idea Observatory – Personal Portfolio
                    </Link>
                    <span className="text-xs italic text-[#59627F]">2026</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#59627F]">
                    <span className="italic">Deployed on Vercel</span>
                    <a
                      href="https://ishika-sinha.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#2B5B84] hover:underline font-medium not-italic print:text-[#17254B]"
                    >
                      Live site
                    </a>
                  </div>
                  <ul className="list-disc pl-5 space-y-0.5 text-[12.5px] leading-snug text-[#171B3A]/90 pt-0.5">
                    <li>Designed and built my personal portfolio site, with interactive 3D elements, showcasing my full-stack, AI and computer-vision projects.</li>
                    <li>Presents each project with its role, tech stack, and links, and is deployed live on Vercel.</li>
                  </ul>
                </div>
              </section>

              <section className="mt-7 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#17254B] pb-1 border-b border-[#17254B]/35">
                  Education
                </h3>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-[13.5px] text-[#171B3A]">
                    {aboutMe.education.institution} ({aboutMe.education.partner}), Pune
                  </span>
                  <span className="text-xs italic text-[#59627F]">08/2025 – 05/2029</span>
                </div>
                <p className="text-[13px] text-[#171B3A]/90">
                  {aboutMe.education.degree} | CGPA: {aboutMe.education.cgpa} | Currently in 2nd year
                </p>
              </section>

              <section className="mt-7 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#17254B] pb-1 border-b border-[#17254B]/35">
                  Leadership
                </h3>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-[13.5px] text-[#171B3A]">
                    {leadership.role}, {leadership.organization}
                  </span>
                  <span className="text-xs italic text-[#59627F]">{leadership.period}</span>
                </div>
                <ul className="list-disc pl-5 space-y-0.5 text-[12.5px] leading-snug text-[#171B3A]/90">
                  {RESUME_LEADERSHIP_BULLETS.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
              </section>

              <section className="mt-7 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#17254B] pb-1 border-b border-[#17254B]/35">
                  Achievements &amp; Hackathons
                </h3>
                <div className="divide-y divide-[#DCE1F4] text-[12.5px]">
                  {RESUME_ACHIEVEMENTS.map((item) => (
                    <div key={`${item.status}-${item.title}`} className="py-1.5 grid grid-cols-12 gap-2 items-baseline">
                      <span className="col-span-4 sm:col-span-3 font-semibold text-[#171B3A]">
                        {item.status}
                      </span>
                      <span className="col-span-8 sm:col-span-7 text-[#171B3A]/90">
                        {item.title}
                      </span>
                      <span className="hidden sm:block sm:col-span-2 text-right text-xs italic text-[#59627F]">
                        {item.date}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-7 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#17254B] pb-1 border-b border-[#17254B]/35">
                  Certifications
                </h3>
                <div className="divide-y divide-[#DCE1F4] text-[12.5px]">
                  {certifications.map((cert) => (
                    <div key={cert.id} className="py-1.5 grid grid-cols-12 gap-2 items-baseline">
                      <span className="col-span-12 sm:col-span-5 font-semibold text-[#171B3A]">
                        {cert.title}
                      </span>
                      <span className="col-span-9 sm:col-span-5 text-[#59627F]">
                        {cert.issuer}
                        {cert.distinction ? `, ${cert.distinction}` : ''}
                      </span>
                      <span className="col-span-3 sm:col-span-2 text-right text-xs italic text-[#59627F]">
                        {cert.date || ''}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </article>
          </div>
        )}
      </div>
    </div>
  );
}
