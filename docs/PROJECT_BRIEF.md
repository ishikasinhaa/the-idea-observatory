ABOUT ME
Ishika Sinha, B.Tech CSE (AI/ML track) student at NxtWave Institute of Advanced Technologies (NIAT) x Ajeenkya DY Patil University, Pune, India. 2025-2029, CGPA 8.50. Headline: Frontend Developer | Software Engineering | Creative Technologist. Vice President of the Media Club at NIAT. Seeking Software Engineering internships. Audience: recruiters and engineers who give it 30 seconds, then dig deeper if impressed.

GOAL
A highly interactive, memorable portfolio that looks designed by a person, not generated. It must not copy any existing portfolio. It must also be fast and easy to scan.

CONCEPT: THE DEEP EXPEDITION (a sonar survey)
My flagship project, Cognitia, detects debris in sonar imagery, so the site is a sonar dive. Scrolling descends through depth stations. The visual language is a survey instrument / bathymetric chart, not a sci-fi dashboard.
- Cursor (tap on touch) sends thin 1px sonar rings that expand and fade. When a ping passes key headings or cards, they get a thin signal-orange bounding box with a small label such as ISHIKA_SINHA 0.98, like computer-vision output.
- A slim DEPTH gauge on the right counts metres as the user scrolls.
- Sections are STATIONS with small signposts: STATION 01 / 20 M About, 02 Skills, 03 Projects, 04 Leadership and Hackathons, then SEABED for contact.
- Illustration kit (inline SVG, flat matte, no glow): animated contour lines, small sounding numbers, kelp stems, a few line-drawn jellyfish, one flat brass submersible that follows the cursor with easing. Reuse the same few objects.
- Footer is a survey-map SVG: Idea > Build > Detect > Ship.

ART DIRECTION (strict)
Colours (CSS variables / Tailwind theme): abyss #0B1A1B (background); trench #102A2B (surfaces); kelp #1C3B38 (hairlines, cards); sand #ECE5D3 (text); mist #9DB0A6 (muted text); signal #FF6A2B (the only accent: detections, CTAs, italic accent words); seafoam #8FC1B0 (secondary); brass #C9A24B (rare, depth numbers); rust #B5533C (rare).
Type: Instrument Serif (display; italic accent words in signal orange), Hanken Grotesk (body), IBM Plex Mono (tiny labels only).
Texture: subtle film-grain overlay (SVG noise, very low opacity), 1px hairlines, generous whitespace, asymmetric editorial layouts, big numerals.
NEVER USE: purple, violet, indigo or blue-to-purple/pink gradients; neon or glowing box-shadows/text-shadows; glassmorphism or backdrop-blur cards; gradient text; emoji as icons; AI sparkle imagery; identical rounded-xl three-card grids repeated down the page; everything centred; pill-shaped everything; Inter as the only font; stock hero blobs. Prefer flat fills, hairline borders and deliberate imperfection.
Do not copy other portfolios: no grid-paper background, no stickers, no terminal/OS desktop, no sidebar nav.

CONTENT (use exactly; never invent facts or numbers. Where I have no metric, show a clearly marked TODO placeholder)
Hero: nav (About, Projects, Skills, Contact) + Download CV button linking to /Ishika_Sinha_Resume.pdf. Eyebrow: PUNE / INDIA. Huge name in a detection box. Tagline: Building AI that finds signal in the noise. (signal and noise in italic orange.) Tech strip: React, Tailwind, Node.js, Supabase, OpenCV, Leaflet, Gemini.
About: circular portrait from /images/ishika.jpg (it is only 400x400, so keep it small) with a thin animated ping-ring border. Bio from my summary: CS undergraduate combining engineering with design; hands-on with full-stack and AI-powered apps; frontend interfaces, AI service integration, geospatial and computer vision work; Media Club VP leading events, content strategy and creative design. Two labelled halves: Engineer and Creative.
Skills (grouped, no percentage bars, no Learning labels):
Languages: Python, JavaScript, C/C++, SQL.
Frontend: React.js, Vite, Tailwind CSS, HTML5, CSS3, Responsive Web Design.
Backend and Databases: Node.js, Express.js, REST APIs, Supabase (PostgreSQL), Database Design, CRUD.
AI, Vision and Geospatial: OpenCV, Gemini Vision API, Geospatial Data Processing, Leaflet, GeoJSON, Map Visualization.
Tools: Git, GitHub, Vercel, Postman, VS Code, Linux/Bash.
Projects (each opens a case-study view with Problem, My role, What I built, Stack, Links, Screenshots, Outcome placeholder):
1. Cognitia, Sonar Ocean-Debris Detection (01/2026-present, Smart India Hackathon internal round selection). Role: Frontend Developer. Designed and built the entire frontend for an AI-powered platform that visualizes marine sonar data and detects ocean-floor debris. Interactive dashboard with sonar image upload, detection results, Leaflet geospatial maps and data visualizations; integrates backend APIs to show detection output and sonar metadata from structured GeoJSON/CSV. Stack: React.js, Vite, JavaScript, Tailwind CSS, Leaflet, GeoJSON, Data Visualization. Repo: github.com/Cognito00/cognitia. Flagship: first and largest. Accent: seafoam.
2. RailGuard AI, Railway Safety and Incident Tracking (01/2026-present). Role: Backend and AI Integration, Full Stack (team project). Node.js + Express backend for incident reporting, alerts and risk analysis; Gemini API for AI analysis; Supabase (PostgreSQL) for database and storage; connected frontend, backend and database end to end. Stack: Node.js, Express.js, Gemini API, Supabase, REST APIs. Repo: github.com/sahasrab1407/railguard-ai. Accent: brass.
3. Smart Waste Sorter, Vision-Based Waste Classifier (01/2026-present). Role: Computer Vision and AI. Real-time waste classification with OpenCV and the Gemini Vision API into recyclable, non-recyclable and hazardous classes; frame capture and preprocessing pipeline with bounding-box detection, on-screen labels and disposal guidance. Stack: Python, OpenCV, Gemini Vision API. Repo: github.com/ishikasinhaa/smart-waste-sorter. Accent: rust. Its on-screen bounding boxes echo the site's detection-box motif; say so in the case study.
Use CSS device frames with screenshot slots at client/public/screens/<slug>-1.png. If a screenshot is missing show a tasteful generated placeholder, never a broken image.
Leadership: Vice President, Media Club, NIAT Pune (2025-present). Lead a team of media and design enthusiasts to plan and run club events, workshops and campus campaigns; create and manage Instagram content (event promotions, reels, posters, announcements); oversee end-to-end media coverage for college events across clubs; drive engagement through consistent creative content and outreach. Show as an asymmetric bento with placeholder slots for posters and reels.
Hackathon dive log (timeline): Selected, Smart India Hackathon Internal Round (Cognitia). Finalist, NIAT Takeover Hackathon. Semifinalist, GDG Pune. Participant, RIFT Hackathon (by PW). Participant, OpenAI x NxtWave Buildathon.
Contact: Send a ping button (ping animation, then mailto:ishikasinha646@gmail.com), LinkedIn (linkedin.com/in/ishika-sinha-9502a8360), GitHub (github.com/ishikasinhaa), and a contact form that uses the backend. No phone number anywhere.

ARCHITECTURE (keep it simple and learnable)
- Monorepo with npm workspaces: client/ (Vite + React + Tailwind) and server/ (Node + Express). One root command, npm run dev, starts both; Vite proxies /api to the server.
- Server: Express, zod validation, helmet, cors, express-rate-limit, dotenv. Routes: GET /api/projects, GET /api/projects/:slug, POST /api/contact (validate, honeypot field, rate limit, store, email later). Optional later: GET/POST /api/pings (visitor wall, messages need approval before showing).
- Storage behind a repository interface (server/src/repositories). Start with a simple JSON-file store; swap to Supabase (PostgreSQL) in the final phase without touching routes.
- Content lives in server/src/data/content.js (served by the API) with a local copy used by the client as a fallback if the API is down, so the site never looks empty.
- Secrets only in .env files; commit .env.example; .gitignore covers .env and node_modules.
- Frontend: React Router only if case studies get their own URLs; otherwise modals. GSAP + ScrollTrigger and Lenis for motion. Canvas 2D for pings. Inline SVG illustration. No Three.js, no heavy UI kits. Tell me before adding any dependency not listed here, and why.

FEATURES REQUIRED
- Quick View toggle: a visible switch to a plain, fast, text-first layout of the same content (no canvas, minimal animation), remembered in localStorage.
- Mobile first: stations collapse to a simple vertical layout under 640px; pings become tap-based; no sideways scrolling.
- Respect prefers-reduced-motion. Keyboard focus styles, semantic landmarks, alt text, WCAG AA contrast.
- Lighthouse 90+ on mobile; lazy-load below the fold; pause canvas when offscreen or the tab is hidden.
- SEO: real title and meta description, Open Graph and Twitter image (1200x630), favicon, JSON-LD Person schema.

WRITING RULES FOR ALL COPY
First person, plain and specific. Ban: passionate, cutting-edge, leverage, seamless, innovative, synergy, "dive into", em-dash-heavy sentences. Short sentences. If you are unsure of a fact, leave a TODO instead of guessing.

PHASES
1 Foundation (full-stack scaffold, all sections, real content, no fancy motion). 2 Backend (API, validation, storage, contact flow). 3 Identity (art direction and illustration). 4 Journey (pings, depth, stations, case studies). 5 Polish (performance, accessibility, SEO, optional visitor wall). 6 Production (Supabase, email, deployment).
