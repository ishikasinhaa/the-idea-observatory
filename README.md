# Ishika Sinha — Full-Stack Creative Technology Portfolio

> **The Idea Observatory**: An interactive digital environment exploring the intersection of full-stack engineering, machine intelligence, and editorial UI/UX design.

---

## 1. Creative Direction: Digital Aurora

The portfolio embodies the **Digital Aurora** visual identity:
- **Palette**:
  - Background: `#F7F8FC`
  - Primary Surface: `#FFFFFF`
  - Lavender: `#C6C7FF`
  - Electric Violet: `#4A4BFF` (action/signal accent)
  - Deep Indigo: `#17254B`
  - Primary Text: `#171B3A`
  - Secondary Text: `#59627F`
  - Subtle Borders: `#DCE1F4`
  - Soft Blue Accent: `#DCEBFF`
- **Typography**:
  - Display / Headlines: **Space Grotesk**
  - Body Copy: **Inter**
  - Technical Soundings & Metadata: **JetBrains Mono**
- **Materiality**: Translucent acrylic glass surfaces (`backdrop-blur-md`), thin orbital paths, refractive 3D digital identity pass, and an electric violet signal path threading through all routes.
- **Strict Constraint**: Zero personal photographs used across the site.

---

## 2. Architecture & Route Directory

The application is architected as an **npm workspaces monorepo** with a **React Router** frontend and an **Express.js** backend:

### Route Directory:
- **`/` — Home**: Hero composition, 3D pointer-responsive Identity Pass, optical lens with *CODE / DESIGN / IMPACT*, featured Cognitia preview, and observatory directory.
- **`/about` — About & Education**: Academic credentials at NIAT x ADYPU Pune (CGPA: 8.50/10.00), interactive timeline with signal path, and resume download.
- **`/projects` — Project Gallery**: Categorized portfolio with functional filters (*All, AI/ML, Full Stack, Computer Vision, Creative Technology*).
- **`/projects/cognitia` — Cognitia Case Study**: Ocean-floor debris detection from sonar acoustic feeds (Smart India Hackathon internal round selection).
- **`/projects/railguard-ai` — RailGuard AI Case Study**: Railway safety and incident tracking with Node.js, Express, Gemini API, and Supabase.
- **`/projects/smart-waste-sorter` — Smart Waste Sorter Case Study**: Real-time optical waste classification using OpenCV and Gemini Vision.
- **`/projects/upchaar` — Upchaar Case Study**: Healthcare continuity platform with patient and doctor portals, deployed on Vercel.
- **`/skills` — Technical Constellation**: Interactive connected technology network with central identity node, live telemetry inspector, and accessible list view.
- **`/leadership` — Leadership & Activities**: Executive archive for the Vice President of the Media Club at NIAT ADYPU.
- **`/achievements` — Achievements & Hackathons**: Milestone timeline along the signal path (SIH, NIAT Takeover, GDG Pune, RIFT, PW, OpenAI x NxtWave).
- **`/contact` — Contact**: Direct verified channels and full-stack contact form.
- **`/resume` — Resume**: Embedded PDF viewer and direct download for `Ishika_Sinha_Resume.pdf`.

---

## 3. Technology Stack

### Frontend (`client/`):
- React 18 + Vite 6
- React Router DOM 6
- Tailwind CSS 3
- Lucide React + Custom SVG Brand Icons
- Framer Motion

### Backend (`server/`):
- Node.js + Express
- Zod (schema validation)
- Helmet (HTTP security headers)
- CORS
- Express Rate Limit (DDoS/spam mitigation)
- Dotenv

---

## 4. Getting Started

### Prerequisites:
- Node.js `v20+` or `v24+`
- npm `v10+` or `v11+`

### Installation:
```bash
# Clone the repository
git clone https://github.com/ishikasinhaa/portfolio.git
cd portfolio

# Install all workspace dependencies (root, client, and server)
npm install
```

### Local Development:
```bash
# Start both client (Vite on :5173) and server (Express on :5000) concurrently
npm run dev
```

The Vite dev server will be accessible at: `http://localhost:5173/`  
The Express API will be accessible at: `http://localhost:5000/api`

---

## 5. Backend API & Contact Endpoint

### `POST /api/contact`
Receives contact transmissions, validates payload with Zod, checks honeypot field, and logs securely.

#### Request Schema:
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "message": "We would like to interview you for a software engineering internship.",
  "_hp": ""
}
```

#### Rate Limiting:
- 5 requests per 15 minutes per IP.
- Honeypot `_hp` field must remain empty.

---

## 6. Supabase Persistence Setup (Optional Drop-in)

If you wish to persist contact submissions directly to Supabase PostgreSQL:

```sql
-- Create contact submissions table
CREATE TABLE public.contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'pending' NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- Allow anonymous form inserts
CREATE POLICY "Allow anonymous submission inserts"
ON public.contact_submissions
FOR INSERT
TO anon
WITH CHECK (true);
```

Configure your `.env` in `server/`:
```env
PORT=5000
NODE_ENV=production
CLIENT_URL=https://your-domain.com
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

---

## 7. Production Build & Deployment

### Build Client:
```bash
npm run build --workspace=client
```
The optimized bundle will be compiled to `client/dist/`.

### Deployment Options:
- **Vercel / Netlify**: Deploy `client/` as a static SPA with rewrite rule `/* -> /index.html`.
- **Render / Railway / VPS**: Deploy `server/` with `npm run start --workspace=server`.
