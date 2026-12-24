export const portfolioData = {
  brand: {
    name: "The Idea Observatory",
    owner: "Ishika Sinha",
    monogram: "IS",
    positioning: "Full-Stack & AI Developer | React, Node.js, Python",
    location: "Pune, India",
    coordinates: "18.5204° N, 73.8567° E",
    statement: "I build intelligent software, from backend systems to interactive digital experiences.",
    identifier: "FULL-STACK DEVELOPMENT / ARTIFICIAL INTELLIGENCE / CREATIVE TECHNOLOGY"
  },
  aboutMe: {
    name: "Ishika Sinha",
    headline: "Building intelligent software and interactive digital experiences.",
    subheadline: "I'm a Computer Science undergraduate focused on full-stack engineering and applied AI—building React interfaces, Node.js/Express APIs, PostgreSQL schemas, and AI-powered workflows in hackathons and collaborative teams.",
    eyebrow: "FULL-STACK DEVELOPMENT / ARTIFICIAL INTELLIGENCE / CREATIVE TECHNOLOGY",
    role: "Full-Stack & AI Developer",
    status: "Computer Science Undergraduate",
    institution: "Ajeenkya DY Patil University",
    program: "NxtWave Institute of Advanced Technologies (NIAT)",
    institutionShort: "NIAT × ADYPU",
    location: "Pune, India",
    summary:
      "Second-year Computer Science undergraduate building AI-powered web products end to end, from React dashboards and Node.js APIs to computer-vision pipelines and Gemini integrations. Has built and deployed projects at multiple hackathons, including Smart India Hackathon 2026, and served as Vice President of the NIAT Media Club. Seeking a Software Engineering internship.",
    pillars: [
      {
        index: "01",
        title: "Full-Stack Systems",
        description:
          "End-to-end web products spanning React interfaces, modular Node.js and Express APIs, PostgreSQL schemas, role-based access control, and audit logging."
      },
      {
        index: "02",
        title: "AI & Computer Vision",
        description:
          "Practical integrations using Gemini API, Gemini Vision, LLM workflows, and OpenCV pipelines for risk analysis, classification, and decision support."
      },
      {
        index: "03",
        title: "Product Design & Creative Technology",
        description:
          "Editorial interfaces, geospatial data visualizations with Leaflet and GeoJSON, and intentional digital experiences that make complex data calm and legible."
      }
    ],
    education: {
      degree: "B.Tech Computer Science",
      institution: "Ajeenkya DY Patil University",
      partner: "NxtWave Institute of Advanced Technologies (NIAT)",
      displayInstitution: "NIAT × ADYPU",
      location: "Pune, India",
      period: "August 2025 – May 2029",
      shortPeriod: "2025–2029",
      cgpa: "8.7 / 10",
      yearStanding: "Second Year Undergraduate",
      timeline: [
        {
          period: "Aug 2025",
          phase: "Enrollment",
          title: "Started B.Tech Computer Science",
          organization: "Ajeenkya DY Patil University • NIAT, Pune",
          detail:
            "Began undergraduate studies combining foundational computer science with practical full-stack engineering and applied AI development."
        },
        {
          period: "2025 – 2026",
          phase: "Leadership & Foundations",
          title: "Vice President, Media Club & First Hackathon Sprints",
          organization: "NIAT, Pune",
          detail:
            "Stepped into leadership overseeing media campaigns, workshops, and cross-club event coverage while participating in TechSprint Hackathon 2025 and Deloitte Cyber Job Simulation."
        },
        {
          period: "2026",
          phase: "Second Year • Active",
          title: "Full-Stack, AI & National Hackathons",
          organization: "CGPA: 8.7 / 10",
          detail:
            "Built RailGuard AI, Saarthi, Sagara (Cognitia), Smart Waste Organizer, PanicPatch, and Upchaar. Selected in Smart India Hackathon 2026 Internal Round, Finalist at NIAT Takeover Hackathon, and earned four FutureSkills Prime Gold certifications."
        },
        {
          period: "May 2029",
          phase: "Expected Graduation",
          title: "B.Tech Computer Science Completion",
          organization: "Ajeenkya DY Patil University",
          detail:
            "Continuing to deepen engineering fundamentals across distributed backend architecture, applied AI systems, computer vision, and product design."
        }
      ]
    },
    interests: [
      {
        index: "01",
        title: "Full-stack engineering",
        description:
          "Architecting reliable frontend interfaces and structured backend services with clean REST contracts, PostgreSQL data models, and thoughtful error handling."
      },
      {
        index: "02",
        title: "AI and machine learning",
        description:
          "Building practical LLM integrations and AI-assisted workflows that explain decisions, score operational risk, and assist users in real contexts."
      },
      {
        index: "03",
        title: "Computer vision",
        description:
          "Designing optical pipelines with OpenCV and multimodal vision models for frame capture, preprocessing, bounding-box detection, and real-time guidance."
      },
      {
        index: "04",
        title: "Geospatial applications",
        description:
          "Translating structured geographic formats like GeoJSON and CSV into interactive Leaflet map interfaces that clarify spatial patterns and field data."
      },
      {
        index: "05",
        title: "Product design and UI/UX",
        description:
          "Shaping typography, spatial rhythm, interaction states, and information hierarchy so technical software feels clear, human, and purposeful."
      }
    ],
    resumeUrl: "/Ishika_Sinha_Resume_2page.pdf",
    resumeFilename: "Ishika_Sinha_Resume_2page.pdf",
    resumeFallbackUrl: "/Ishika_Sinha_Resume.pdf",
    resumeFallbackFilename: "Ishika_Sinha_Resume.pdf"
  },
  projects: [
    {
      slug: "railguard-ai",
      code: "PROJECT 01",
      title: "RailGuard AI",
      subtitle: "Predictive Maintenance Platform for Railways",
      event: "BuiltoShip Hackathon, 2026",
      period: "2026",
      featured: true,
      teamProject: false,
      categories: ["Full Stack", "AI / ML", "Backend Engineering"],
      primaryCategory: "Full Stack",
      badge: "BuiltoShip Hackathon 2026",
      role: "Full-Stack Developer",
      accent: "#B8EBFA",
      visualType: "railguard",
      summary:
        "Full-stack predictive maintenance platform built during a six-hour hackathon. Combines asset risk scoring, weather-aware analysis, Gemini AI explanations, and automatic work order generation.",
      problem:
        "Railway infrastructure spans tracks, signals, switches, and electrical systems that require proactive inspection. Manual triage slows down risk assessment, makes weather impacts harder to anticipate, and delays crew dispatch.",
      solution:
        "Engineered a complete full-stack web platform with a React frontend and modular Node.js/Express REST backend backed by Supabase and Gemini API. Inspection inputs are scored for risk, analyzed alongside weather context, explained by AI, and automatically converted into work orders and crew assignments.",
      myRole:
        "Built the full-stack application during a six-hour hackathon, including the React frontend, modular Node.js/Express REST API, Supabase integration, Gemini AI explanation workflow, weather-aware risk scoring, and maintenance delay impact simulator.",
      contributions: [
        "Built the full stack in a 6-hour hackathon: React frontend, Node.js/Express REST backend, and Gemini AI integration.",
        "Developed risk scoring for railway assets (tracks, signals, switches, electrical systems) with weather-aware analysis, turning inspection data into automatic work orders and crew assignments.",
        "Used the Gemini API to explain in plain language why an asset is high risk, and built a maintenance delay impact simulator.",
        "Structured the backend as a modular Express API (routes, controllers, services) with rate limiting, environment-based CORS, request tracing, and centralized error handling."
      ],
      features: [
        "Asset Risk Scoring (tracks, signals, switches, electrical systems)",
        "Weather-Aware Analysis",
        "Automatic Work Order & Crew Assignment",
        "Plain-Language Gemini AI Explanations",
        "Maintenance Delay Impact Simulator",
        "Modular Express API (routes, controllers, services) with Rate Limiting, CORS, Request Tracing & Error Handling"
      ],
      architecture: [
        {
          step: "01",
          layer: "Frontend Client",
          detail: "React interface for inspection entry, asset risk overviews, AI explanations, and delay simulation."
        },
        {
          step: "02",
          layer: "Express REST Layer",
          detail: "Modular backend with CORS, rate limiting, request tracing middleware, and centralized error handling."
        },
        {
          step: "03",
          layer: "Risk & Weather Engine",
          detail: "Evaluates tracks, signals, switches, and electrical assets with weather-aware context and triggers work orders."
        },
        {
          step: "04",
          layer: "Gemini API & Supabase",
          detail: "AI explanations paired with Supabase persistence for inspection records, work orders, and crew assignments."
        }
      ],
      stack: ["React", "Node.js", "Express", "Supabase", "Gemini API"],
      repo: "https://github.com/sahasrab1407/railguard-ai",
      repoLabel: "github.com/sahasrab1407/railguard-ai",
      liveUrl: "https://lnkd.in/d99UwBRr",
      technicalHighlight: "Modular Express REST API (routes, controllers, services) with rate limiting, CORS, request tracing, weather-aware risk scoring, and Gemini AI explanations.",
      implementations: [
        { title: "Modular Backend Architecture", detail: "Separated Express server into routes, controllers, and services layers with environment-based CORS, rate limiting, request tracing, and centralized error handling." },
        { title: "Weather-Aware Risk Scoring", detail: "Evaluates railway assets across tracks, signals, switches, and electrical systems alongside weather context to prioritize inspection urgency." },
        { title: "Automated Work-Order Workflow", detail: "Converts risk-scored inspection records into structured work orders and crew assignments stored via Supabase." },
        { title: "AI Explanations & Delay Simulator", detail: "Uses the Gemini API to translate technical risk flags into plain-language explanations paired with a maintenance delay impact simulator." }
      ],
      challenges: [
        "Delivering a full-stack architecture (React client, modular Express API, Supabase, and Gemini integration) within a six-hour hackathon without collapsing backend logic into a single route file.",
        "Keeping AI-generated explanations understandable for operators while keeping structured risk scoring and work-order generation deterministic on the backend."
      ],
      learnings: [
        "Clean separation between routes, controllers, and services saves debugging time even under strict hackathon deadlines.",
        "Request tracing and centralized error handling make integrating external AI and database services significantly easier to diagnose."
      ],
      evidenceNote: "Interactive 3D railway model above is an illustrative system visualization, not an application screenshot. Source code and live deployment are linked above."
    },
    {
      slug: "saarthi",
      code: "PROJECT 02",
      title: "Saarthi",
      subtitle: "AICTE Complaint Monitoring Dashboard",
      event: "Smart India Hackathon 2026 • Team COGNITIAA • PS 26264",
      period: "2026",
      featured: false,
      teamProject: true,
      categories: ["Backend Engineering", "Full Stack"],
      primaryCategory: "Backend Engineering",
      badge: "SIH 2026 • PS 26264",
      role: "Backend Developer",
      accent: "#7BC8EB",
      visualType: "saarthi",
      summary:
        "Centralized complaint monitoring backend for Smart India Hackathon 2026 (Team COGNITIAA, Problem Statement 26264) featuring PostgreSQL schemas, status timelines, RBAC, and audit logging.",
      problem:
        "Institutional complaint monitoring across multiple administrative tiers suffers from fragmented tracking, unclear ownership during departmental handoffs, and insufficient accountability records.",
      solution:
        "Architected a structured backend with unique complaint IDs, complete status and timeline tracking, controlled departmental transfers, role-based access across four administrative roles, and immutable audit logging.",
      myRole:
        "Served as Backend Developer for Team COGNITIAA, designing the PostgreSQL relational schema and building REST APIs governing complaint lifecycle, RBAC enforcement, transfers, and accountability logging.",
      contributions: [
        "Built the backend for a centralized complaint monitoring platform.",
        "Designed PostgreSQL database schema and REST APIs.",
        "Implemented complaint registration with unique tracking IDs.",
        "Developed status and timeline tracking across resolution stages.",
        "Implemented departmental complaint transfers.",
        "Built role-based access for Admin, Bureau Head, Bureau Officer, and Auditor.",
        "Implemented audit logging for accountability."
      ],
      features: [
        "Unique Complaint ID Registration",
        "Lifecycle Status & Timeline Tracking",
        "Departmental Complaint Transfers",
        "4-Tier RBAC (Admin, Bureau Head, Bureau Officer, Auditor)",
        "Accountability Audit Logging"
      ],
      architecture: [
        {
          step: "01",
          layer: "REST API Gateway",
          detail: "Node.js and Express endpoints structured for complaint intake, queries, status updates, and transfers."
        },
        {
          step: "02",
          layer: "RBAC Policy Layer",
          detail: "Enforces scoped permissions for Admin, Bureau Head, Bureau Officer, and Auditor workflows."
        },
        {
          step: "03",
          layer: "Workflow & Transfer Engine",
          detail: "Assigns unique complaint IDs, tracks stage timelines, and logs cross-department handoffs."
        },
        {
          step: "04",
          layer: "PostgreSQL & Audit Trail",
          detail: "Normalized relational schema maintaining structured records and chronological audit entries."
        }
      ],
      stack: ["Node.js", "Express", "PostgreSQL", "REST APIs"],
      repo: "https://github.com/aditi2659/aicte-complaint-dashboard",
      repoLabel: "github.com/aditi2659/aicte-complaint-dashboard",
      liveUrl: "https://aicte-complaint-dashboard-lv83.onrender.com/",
      technicalHighlight: "PostgreSQL schema & REST APIs for complaint lifecycles, unique tracking IDs, departmental transfers, 4-role RBAC, and audit logging.",
      implementations: [
        { title: "Relational Database Modeling", detail: "Designed PostgreSQL tables covering complaint intake, unique IDs, chronological status timelines, and departmental transfer records." },
        { title: "Four-Tier Role-Based Access Control", detail: "Scoped API permissions distinctly across Admin, Bureau Head, Bureau Officer, and Auditor responsibilities." },
        { title: "Complaint Transfer Workflows", detail: "Supported structured handoffs between AICTE bureaus and departments while maintaining complete ownership history." },
        { title: "Accountability Audit Logging", detail: "Recorded status changes, assignments, and transfer actions in audit logs so administrative decisions remain traceable." }
      ],
      challenges: [
        "Modeling complaint ownership across multiple departments so transfers never broke timeline continuity or historical accountability.",
        "Separating read, update, transfer, and oversight permissions cleanly across four distinct institutional roles."
      ],
      learnings: [
        "Normalized relational schemas and explicit audit tables are critical when multiple roles mutate the same workflow entity.",
        "Enforcing RBAC at the API boundary protects workflow integrity far more reliably than relying on frontend visibility."
      ],
      evidenceNote: "Interactive 3D architecture model above is an illustrative system visualization, not an application screenshot. Backend source repository and live deployment are linked above."
    },
    {
      slug: "sagara",
      code: "PROJECT 03",
      title: "Sagara (Cognitia)",
      subtitle: "Sonar Ocean-Debris Detection",
      event: "Selected, Smart India Hackathon Internal Round 2026",
      period: "2026",
      featured: true,
      teamProject: true,
      categories: ["Full Stack", "Geospatial", "AI / ML"],
      primaryCategory: "Geospatial",
      badge: "SIH Internal Round 2026 Selection",
      role: "Frontend Developer",
      accent: "#3D6E8A",
      visualType: "sagara",
      summary:
        "Interactive marine sonar visualization dashboard and geospatial frontend for detecting ocean-floor debris. Selected in the Smart India Hackathon 2026 Internal Round.",
      problem:
        "Reviewing dense marine sonar imagery alongside geographic survey coordinates is slow and error-prone when detection outputs and spatial metadata live in disconnected tools.",
      solution:
        "Designed and built an interactive frontend dashboard that pairs sonar image upload and detection result views with Leaflet geospatial maps and structured GeoJSON/CSV data visualizations.",
      myRole:
        "Designed and developed the entire frontend application, implementing the sonar dashboard UI, upload flow, Leaflet map integration, GeoJSON/CSV visualizations, and backend API integration.",
      contributions: [
        "Designed and developed the entire frontend.",
        "Built an interactive marine sonar visualization dashboard.",
        "Implemented sonar image upload and detection result presentation.",
        "Integrated Leaflet maps for geospatial visualization.",
        "Developed data visualizations using GeoJSON and CSV.",
        "Integrated backend APIs to display detection results and sonar metadata."
      ],
      features: [
        "Interactive Marine Sonar Dashboard",
        "Sonar Image Upload & Detection Presentation",
        "Leaflet Geospatial Map Integration",
        "GeoJSON & CSV Data Visualizations",
        "Backend API Integration for Metadata & Results"
      ],
      architecture: [
        {
          step: "01",
          layer: "Sonar Upload Interface",
          detail: "React and Vite workflow allowing survey teams to submit sonar imagery and view scan metadata."
        },
        {
          step: "02",
          layer: "API Data Integration",
          detail: "Fetches detection outputs and structured sonar metadata returned by the backend service."
        },
        {
          step: "03",
          layer: "Geospatial Map Engine",
          detail: "Leaflet maps rendering GeoJSON layers and coordinate markers for detected anomalies."
        },
        {
          step: "04",
          layer: "Structured Data Views",
          detail: "Visual presentation of CSV and GeoJSON outputs styled with Tailwind CSS."
        }
      ],
      stack: ["React", "Vite", "Tailwind CSS", "Leaflet", "GeoJSON"],
      repo: "https://github.com/Cognito00/cognitia",
      repoLabel: "github.com/Cognito00/cognitia",
      liveUrl: null,
      technicalHighlight: "React + Vite sonar dashboard with upload workflow, interactive Leaflet maps, GeoJSON/CSV visualization, and backend API integration.",
      implementations: [
        { title: "Sonar Upload & Results UI", detail: "Built the React and Vite dashboard workflow for submitting sonar images and displaying detection results alongside scan metadata." },
        { title: "Geospatial Leaflet Mapping", detail: "Integrated interactive Leaflet maps to plot ocean-floor detection outputs across geographic coordinates." },
        { title: "GeoJSON & CSV Processing", detail: "Processed structured GeoJSON and CSV sonar outputs on the frontend for visual exploration and tabular inspection." },
        { title: "Backend API Integration", detail: "Connected React UI components to backend endpoints to retrieve detection outputs and sonar metadata." }
      ],
      challenges: [
        "Presenting dense sonar detections alongside geographic coordinates without overwhelming the operator dashboard.",
        "Aligning GeoJSON vector overlays and CSV metadata consistently inside interactive Leaflet map views."
      ],
      learnings: [
        "Structuring map layers and metadata views around clear data contracts simplifies collaboration with backend and ML teammates.",
        "Good geospatial UX depends as much on clean visual hierarchy as on accurate coordinate rendering."
      ],
      evidenceNote: "Interactive 3D sonar scene above is an illustrative system visualization, not an application screenshot. Repository link is available above; no public live demo URL is currently published."
    },
    {
      slug: "smart-waste-organizer",
      code: "PROJECT 04",
      title: "Smart Waste Organizer",
      subtitle: "Vision-Based Waste Classifier",
      event: "Computer Vision & AI Project",
      period: "2026",
      featured: false,
      teamProject: false,
      categories: ["AI / ML", "Computer Vision"],
      primaryCategory: "Computer Vision",
      badge: "Computer Vision Pipeline",
      role: "Developer — Computer Vision & AI",
      accent: "#2D6A4F",
      visualType: "waste",
      summary:
        "Real-time vision-based waste classification system powered by Python, OpenCV, and Gemini Vision API. Categorizes items into recyclable, non-recyclable, and hazardous streams with disposal guidance.",
      problem:
        "Incorrect waste segregation contaminates recyclable streams and creates safety risks when hazardous items are mixed into general waste. Immediate visual classification helps guide proper disposal at the source.",
      solution:
        "Built a real-time optical pipeline that captures frames, preprocesses imagery in OpenCV, queries Gemini Vision API for classification, renders bounding boxes with on-screen labels, and displays disposal instructions.",
      myRole:
        "Developed the entire Python vision pipeline, including frame capture, image preprocessing, bounding-box detection, Gemini Vision API integration, on-screen labeling, and disposal guidance output.",
      contributions: [
        "Developed real-time waste classification.",
        "Classified waste into recyclable, non-recyclable, and hazardous categories.",
        "Implemented frame capture and image preprocessing.",
        "Developed bounding-box detection and on-screen labels.",
        "Integrated Gemini Vision API.",
        "Provided actionable disposal guidance."
      ],
      features: [
        "Real-Time Frame Capture & Preprocessing",
        "3-Stream Classification (Recyclable, Non-Recyclable, Hazardous)",
        "Bounding-Box Detection & On-Screen Labels",
        "Gemini Vision API Integration",
        "Disposal Guidance Overlay"
      ],
      architecture: [
        {
          step: "01",
          layer: "Frame Capture",
          detail: "Continuous camera frame ingestion managed via Python and OpenCV."
        },
        {
          step: "02",
          layer: "Image Preprocessing",
          detail: "Prepares captured frames for cleaner visual analysis and region detection."
        },
        {
          step: "03",
          layer: "Gemini Vision API",
          detail: "Classifies items into recyclable, non-recyclable, or hazardous categories."
        },
        {
          step: "04",
          layer: "HUD Output & Guidance",
          detail: "Draws bounding boxes, category labels, and disposal guidance directly on screen."
        }
      ],
      stack: ["Python", "OpenCV", "Gemini Vision API"],
      repo: "https://github.com/ishikasinhaa/smart-waste-sorter",
      repoLabel: "github.com/ishikasinhaa/smart-waste-sorter",
      liveUrl: null,
      technicalHighlight: "Python & OpenCV frame capture/preprocessing pipeline with bounding-box overlays, Gemini Vision API classification, and disposal guidance.",
      implementations: [
        { title: "Real-Time Frame Pipeline", detail: "Implemented continuous camera frame capture and image preprocessing in Python using OpenCV before classification." },
        { title: "Gemini Vision API Integration", detail: "Used multimodal Gemini Vision API inference to classify waste items into recyclable, non-recyclable, and hazardous streams (no custom model training claimed)." },
        { title: "Bounding-Box & Label Overlays", detail: "Rendered on-screen bounding regions and category labels alongside structured disposal instructions." }
      ],
      challenges: [
        "Bridging continuous real-time OpenCV video frames with remote multimodal API classification latency while keeping overlays legible.",
        "Framing prompts clearly enough so Gemini Vision returns consistent three-category disposal classifications."
      ],
      learnings: [
        "Preprocessing frames and designing focused classification prompts noticeably improves consistency with vision-language APIs.",
        "Real-time camera apps need clear separation between frame capture, inference calls, and HUD rendering."
      ],
      evidenceNote: "Interactive 3D waste-sorting scene above is an illustrative visualization, not an application screenshot. Repository link is available above; no public live demo URL is currently published."
    },
    {
      slug: "panicpatch",
      code: "PROJECT 05",
      title: "PanicPatch",
      subtitle: "Personal Safety Platform",
      event: "OpenAI Academy × NxtWave Regional Buildathon, January 2026",
      period: "January 2026",
      featured: false,
      teamProject: true,
      categories: ["Full Stack", "AI / ML"],
      primaryCategory: "Full Stack",
      badge: "Team Project • Jan 2026 Buildathon",
      role: "Team Project Contributor",
      accent: "#9B2226",
      visualType: "panicpatch",
      summary:
        "Personal safety platform concept uniting a wearable badge, mobile application, and live command centre to get help to people who cannot use their phones during emergencies.",
      problem:
        "In critical personal safety emergencies, reaching for a phone, unlocking it, and placing a call or message is often impossible or unsafe.",
      solution:
        "Designed a connected three-part personal safety platform concept: a discreet wearable badge for low-friction triggering, a companion mobile application, and a live command centre for emergency coordination.",
      myRole:
        "Contributed as part of the project team during the OpenAI Academy × NxtWave Regional Buildathon (January 2026) to shape and present the personal safety platform architecture and workflow.",
      contributions: [
        "Collaborated within a team during the OpenAI Academy × NxtWave Regional Buildathon (January 2026).",
        "Helped define the end-to-end personal safety flow connecting a wearable badge, mobile application, and live command centre.",
        "Focused on accessible emergency triggering for situations where users cannot operate their phones."
      ],
      features: [
        "Wearable Badge Trigger Concept",
        "Companion Mobile Application Flow",
        "Live Command Centre Coordination",
        "Designed for Phone-Inaccessible Emergencies",
        "Team Project — Regional Buildathon"
      ],
      architecture: [
        {
          step: "01",
          layer: "Wearable Badge",
          detail: "Discreet hardware touchpoint designed for rapid emergency activation without unlocking a phone."
        },
        {
          step: "02",
          layer: "Mobile Application",
          detail: "Companion layer linking wearable alerts with user context and dispatch signaling."
        },
        {
          step: "03",
          layer: "Live Command Centre",
          detail: "Monitoring interface enabling coordinated response awareness during active emergencies."
        }
      ],
      stack: ["Wearable Concept", "Mobile Application", "Live Command Centre"],
      repo: null,
      repoLabel: null,
      liveUrl: null,
      technicalHighlight: "Collaborative buildathon concept uniting a discreet wearable badge, mobile companion app, and live command centre for emergency alerts.",
      implementations: [
        { title: "Three-Part Platform Architecture", detail: "Structured the collaborative concept around a low-friction wearable badge trigger, companion mobile app context layer, and live command centre view." },
        { title: "Phone-Inaccessible Scenario Design", detail: "Focused emergency workflow design on situations where unlocking or dialing a phone is unsafe or impossible." }
      ],
      challenges: [
        "Designing an emergency activation flow that minimizes friction under high stress while defining how alerts transition from wearable concept to command-centre visibility."
      ],
      learnings: [
        "Scoping a hardware-plus-software safety concept in a regional buildathon requires clear boundaries between core alert flow and future production hardware."
      ],
      evidenceNote: "Collaborative buildathon concept project — no public repository or verified live deployment URL is published. Individual code ownership is not claimed for unverified components."
    },
    {
      slug: "upchaar",
      code: "PROJECT 06",
      title: "Upchaar",
      subtitle: "AI-Powered Clinic Management Platform",
      event: "Team Full-Stack Project",
      period: "2026",
      featured: false,
      teamProject: true,
      categories: ["Full Stack", "AI / ML", "Backend Engineering"],
      primaryCategory: "Full Stack",
      badge: "Team Project • Healthcare",
      role: "Team Project — Full-Stack & AI",
      accent: "#9EC2D6",
      visualType: "upchaar",
      summary:
        "Team-built clinic management platform powered by Node.js, Express, Supabase PostgreSQL, and Gemini API with four-role access, appointment booking, live token queues, and a multilingual chatbot.",
      problem:
        "Small and mid-sized clinics frequently coordinate appointments, patient queues, and multilingual front-desk queries through fragmented manual processes that slow down care delivery.",
      solution:
        "Built a unified clinic management platform providing structured portals for Admin, Doctor, Receptionist, and Patient roles alongside live token-numbered queues, booking workflows, and a multilingual Gemini-powered chatbot.",
      myRole:
        "Collaborated as part of the team building clinic workflows, backend REST integration with Supabase PostgreSQL, role-based access structures, and Gemini API capabilities.",
      contributions: [
        "Collaborated on the team-built AI-powered clinic management platform.",
        "Implemented workflows supporting Admin, Doctor, Receptionist, and Patient roles.",
        "Built around appointment booking and live queue management with token numbers.",
        "Integrated multilingual Gemini chatbot support for accessible clinic communication."
      ],
      features: [
        "Role-Based Access (Admin, Doctor, Receptionist, Patient)",
        "Appointment Booking Workflows",
        "Live Queue with Token Numbers",
        "Multilingual Gemini Chatbot",
        "Clinic Management Workflows"
      ],
      architecture: [
        {
          step: "01",
          layer: "Role-Scoped Interfaces",
          detail: "Dedicated workflows tailored for Admin, Doctor, Receptionist, and Patient responsibilities."
        },
        {
          step: "02",
          layer: "Node.js & Express API",
          detail: "Handles appointments, queue token progression, and role-based route authorization."
        },
        {
          step: "03",
          layer: "Supabase PostgreSQL",
          detail: "Stores clinic records, scheduled appointments, user roles, and active queue states."
        },
        {
          step: "04",
          layer: "Multilingual Gemini Chatbot",
          detail: "Assists patients and clinic staff with multilingual conversational guidance."
        }
      ],
      stack: ["Node.js", "Express", "Supabase PostgreSQL", "Gemini API"],
      repo: null,
      repoLabel: null,
      liveUrl: null,
      technicalHighlight: "Team-built clinic platform with 4-role access (Admin, Doctor, Receptionist, Patient), live token queues, bookings, and multilingual Gemini chat.",
      implementations: [
        { title: "Multi-Role Clinic Workflows", detail: "Structured flows separating responsibilities across Admin, Doctor, Receptionist, and Patient access levels." },
        { title: "Booking & Live Token Queue", detail: "Modeled clinic appointment scheduling and token-numbered queue tracking backed by Supabase PostgreSQL." },
        { title: "Multilingual Gemini Chatbot", detail: "Integrated Gemini API support to assist clinic visitors with multilingual conversational queries." }
      ],
      challenges: [
        "Coordinating appointment records, active token queue state, and role-scoped workflows inside a collaborative team project."
      ],
      learnings: [
        "Defining clear role boundaries upfront simplifies both REST endpoint design and UI workflows across multi-actor healthcare apps."
      ],
      evidenceNote: "Team project — interactive 3D clinic scene above is an illustrative system visualization, not an application screenshot. No public repository or live demo link is currently published."
    }
  ],
  skillCategories: [
    {
      id: "languages",
      label: "Programming Languages",
      shortLabel: "Languages",
      description:
        "Core languages used across algorithms, full-stack web engineering, computer vision scripts, and relational database querying.",
      items: [
        { name: "Python", note: "Used for OpenCV computer vision pipelines, preprocessing, and Gemini Vision integrations.", linkedProject: "smart-waste-organizer" },
        { name: "JavaScript", note: "Primary language across React frontends and Node.js / Express backend APIs.", linkedProject: "railguard-ai", linkedProjects: ["railguard-ai", "saarthi", "sagara", "upchaar"] },
        { name: "C/C++", note: "Foundational systems programming, data structures, and algorithmic problem solving.", linkedProject: null },
        { name: "SQL", note: "Schema design, relational modeling, and querying across PostgreSQL and Supabase.", linkedProject: "saarthi", linkedProjects: ["saarthi", "railguard-ai", "upchaar"] }
      ]
    },
    {
      id: "frontend",
      label: "Frontend",
      shortLabel: "Frontend",
      description:
        "Component-driven interfaces, responsive design systems, and interactive map or data visualizations.",
      items: [
        { name: "React.js", note: "Multi-page architecture, reusable UI systems, and interactive dashboards.", linkedProject: "sagara", linkedProjects: ["railguard-ai", "sagara"] },
        { name: "Vite", note: "Fast frontend build tooling and local development server configuration.", linkedProject: "sagara" },
        { name: "Tailwind CSS", note: "Utility-first styling with structured design tokens and responsive layouts.", linkedProject: "sagara" },
        { name: "HTML5", note: "Semantic document structure and accessible page landmarks.", linkedProject: null },
        { name: "CSS3", note: "Layout composition, transitions, 3D transforms, and responsive media rules.", linkedProject: null },
        { name: "Responsive Web Design", note: "Intentional layouts adapting across desktop, laptop, tablet, and mobile viewports.", linkedProject: null },
        { name: "Leaflet", note: "Interactive geospatial maps for plotting marine survey detections and layers.", linkedProject: "sagara" },
        { name: "Data Visualization", note: "Presenting structured GeoJSON, CSV, and operational status data clearly.", linkedProject: "sagara" }
      ]
    },
    {
      id: "backend",
      label: "Backend & Databases",
      shortLabel: "Backend",
      description:
        "Modular REST APIs, relational PostgreSQL databases, role-based access control, and accountability audit trails.",
      items: [
        { name: "Node.js", note: "Server-side JavaScript runtime powering REST APIs and middleware pipelines.", linkedProject: "railguard-ai", linkedProjects: ["railguard-ai", "saarthi", "upchaar"] },
        { name: "Express.js", note: "Structured routing, CORS, rate limiting, request tracing, and centralized error handling.", linkedProject: "railguard-ai", linkedProjects: ["railguard-ai", "saarthi", "upchaar"] },
        { name: "REST API Design", note: "Clean resource endpoints with schema validation and predictable error responses.", linkedProject: "saarthi", linkedProjects: ["railguard-ai", "saarthi", "upchaar"] },
        { name: "PostgreSQL", note: "Relational tables for complaint lifecycles, timelines, transfers, and clinic data.", linkedProject: "saarthi", linkedProjects: ["saarthi", "upchaar"] },
        { name: "Supabase", note: "Managed PostgreSQL platform used across RailGuard AI and Upchaar.", linkedProject: "railguard-ai", linkedProjects: ["railguard-ai", "upchaar"] },
        { name: "Database Design", note: "Normalized schemas supporting multi-role workflows and entity tracking.", linkedProject: "saarthi", linkedProjects: ["saarthi", "upchaar"] },
        { name: "Role-Based Access Control", note: "Scoped access tiers for multi-user systems such as Saarthi and Upchaar.", linkedProject: "saarthi", linkedProjects: ["saarthi", "upchaar"] },
        { name: "Audit Logging", note: "Accountability logs recording complaint transfers and status changes.", linkedProject: "saarthi" }
      ]
    },
    {
      id: "ai",
      label: "AI & LLMs",
      shortLabel: "AI & LLMs",
      description:
        "Integrating large language models and multimodal vision APIs into practical, user-facing software workflows.",
      items: [
        { name: "Generative AI", note: "Building explanation layers, conversational assistance, and classification flows.", linkedProject: "railguard-ai", linkedProjects: ["railguard-ai", "smart-waste-organizer", "upchaar"] },
        { name: "LLMs", note: "Integrating large language models into structured backend applications.", linkedProject: "upchaar", linkedProjects: ["railguard-ai", "upchaar"] },
        { name: "Gemini API", note: "Used for AI explanations in RailGuard AI and multilingual chat in Upchaar.", linkedProject: "railguard-ai", linkedProjects: ["railguard-ai", "upchaar"] },
        { name: "Gemini Vision API", note: "Multimodal visual classification for waste stream identification and guidance.", linkedProject: "smart-waste-organizer" },
        { name: "Prompt Engineering", note: "Structuring model instructions for consistent classification and clear explanations.", linkedProject: "smart-waste-organizer" }
      ]
    },
    {
      id: "vision-geo",
      label: "Computer Vision & Geospatial",
      shortLabel: "Vision & Geo",
      description:
        "Image processing pipelines, real-time object labeling, and interactive geospatial mapping.",
      items: [
        { name: "OpenCV", note: "Frame capture, image preprocessing, and visual overlays in Python.", linkedProject: "smart-waste-organizer" },
        { name: "Frame Capture", note: "Continuous optical input capture for real-time waste classification.", linkedProject: "smart-waste-organizer" },
        { name: "Image Preprocessing", note: "Preparing raw visual frames before inference and labeling.", linkedProject: "smart-waste-organizer" },
        { name: "Bounding-Box Detection", note: "Rendering spatial bounding regions and on-screen category labels.", linkedProject: "smart-waste-organizer" },
        { name: "GeoJSON", note: "Structured geographic vector format powering Sagara's sonar visualizations.", linkedProject: "sagara" },
        { name: "Map-Based Visualization", note: "Interactive coordinate and overlay exploration using Leaflet.", linkedProject: "sagara" }
      ]
    },
    {
      id: "tools",
      label: "Deployment & Tools",
      shortLabel: "Tools",
      description:
        "Daily engineering tooling for version control, API verification, cloud deployment, and command-line workflows.",
      items: [
        { name: "Git", note: "Branching, commit hygiene, and collaborative source control.", linkedProject: null },
        { name: "GitHub", note: "Repository collaboration across solo and hackathon team projects.", linkedProject: null },
        { name: "Vercel", note: "Frontend hosting and continuous deployment.", linkedProject: null },
        { name: "Render", note: "Backend API hosting and service deployment.", linkedProject: null },
        { name: "Postman", note: "Testing REST endpoints, payloads, validation, and role-scoped responses.", linkedProject: null },
        { name: "VS Code", note: "Primary code editor and integrated debugging environment.", linkedProject: null },
        { name: "Linux/Bash", note: "Shell scripting, file workflows, and development environment operations.", linkedProject: null }
      ]
    }
  ],
  leadership: {
    headline: "Leading Beyond the Code.",
    role: "Vice President",
    organization: "Media Club – NIAT, Pune",
    period: "2025–2026",
    location: "Pune, India",
    overview:
      "Serving as Vice President of the Media Club at NIAT, Pune, leading a team of media and design members to plan events, coordinate coverage, and maintain consistent campus outreach.",
    responsibilities: [
      "Led a team of media and design members to plan and run club events, workshops, and campus campaigns.",
      "Managed Instagram content (event promotions, reels, posters) and end-to-end media coverage for college events.",
      "Coordinated with other clubs and teams to drive audience engagement through consistent posting and campus outreach."
    ],
    timeline: [
      {
        phase: "01 // Direction",
        title: "Team Leadership & Planning",
        detail:
          "Coordinated media and design members across creative tasks, planning club workshops, campaign calendars, and event execution."
      },
      {
        phase: "02 // Editorial",
        title: "Instagram Content, Promotions & Reels",
        detail:
          "Managed ongoing Instagram content spanning event announcements, promotional graphics, reels, and campus outreach."
      },
      {
        phase: "03 // Coverage",
        title: "End-to-End Event Media Coverage",
        detail:
          "Organized coverage workflows for college events, working from pre-event promotion through on-ground capture and recap publishing."
      },
      {
        phase: "04 // Collaboration",
        title: "Cross-Club Partnerships",
        detail:
          "Partnered with other student clubs and organizing teams to align event communication and shared campus visibility."
      }
    ],
    archive: [
      {
        code: "ARC-01",
        category: "Workshops & Events",
        title: "Club Events & Workshops",
        description: "End-to-end planning, communication, and execution support for Media Club sessions and campus workshops."
      },
      {
        code: "ARC-02",
        category: "Social Content",
        title: "Instagram Campaigns & Reels",
        description: "Structured promotional posts, reels, and announcement assets built for consistent campus engagement."
      },
      {
        code: "ARC-03",
        category: "Event Coverage",
        title: "On-Ground Media Coordination",
        description: "End-to-end coordination capturing student activities and college milestones with cross-club teams."
      },
      {
        code: "ARC-04",
        category: "Collaboration",
        title: "Inter-Club Communication",
        description: "Joint outreach and media alignment across student clubs and organizing committees at NIAT, Pune."
      }
    ]
  },
  achievements: [
    {
      id: "niat-takeover",
      year: "2026",
      status: "Finalist",
      title: "NIAT Takeover Hackathon",
      organizer: "NIAT",
      dateLabel: "2026",
      detail: "Reached the finalist stage in the NIAT Takeover Hackathon."
    },
    {
      id: "et-ai-2026",
      year: "2026",
      status: "Semi-Finalist",
      title: "ET-AI Hackathon 2026",
      organizer: "The Economic Times",
      dateLabel: "May 2026",
      detail: "Advanced to the semi-finals of the ET-AI Hackathon 2026 hosted by The Economic Times."
    },
    {
      id: "gdg-build-grow-2",
      year: "2026",
      status: "Semi-Finalist",
      title: "Build and Grow AI Hackathon 2.0",
      organizer: "GDG Cloud Pune",
      dateLabel: "2026",
      detail: "Selected as a semi-finalist in Build and Grow AI Hackathon 2.0 organized by GDG Cloud Pune."
    },
    {
      id: "sih-2026-sagara",
      year: "2026",
      status: "Selected",
      title: "Smart India Hackathon 2026, Internal Round (Sagara)",
      organizer: "Smart India Hackathon Internal Round",
      dateLabel: "2026",
      detail: "Selected for Sagara (Cognitia), a sonar ocean-debris detection platform with an interactive Leaflet geospatial dashboard.",
      linkedProject: "sagara"
    },
    {
      id: "model-tech-conf",
      year: "2026",
      status: "Third Best Delegate",
      title: "Model Tech Conference 2026",
      organizer: "NSGC, NxtWave Student Council",
      dateLabel: "2026",
      detail: "Awarded Third Best Delegate at the Model Tech Conference 2026 organized by NSGC, NxtWave Student Council."
    },
    {
      id: "openai-nxtwave-2026",
      year: "2026",
      status: "Participant",
      title: "OpenAI Academy × NxtWave Regional Buildathon",
      organizer: "Maharashtra",
      dateLabel: "January 2026",
      detail: "Participated in the Maharashtra regional buildathon where the team built the PanicPatch personal safety platform concept.",
      linkedProject: "panicpatch"
    },
    {
      id: "rift-26",
      year: "2026",
      status: "Participant",
      title: "RIFT '26 Hackathon",
      organizer: "PW Institute of Innovation",
      dateLabel: "February 2026",
      detail: "Participated in RIFT '26 Hackathon organized by PW Institute of Innovation."
    },
    {
      id: "convolve-4",
      year: "2026",
      status: "Participant",
      title: "Convolve 4.0, pan-IIT AI/ML Hackathon",
      organizer: "Preliminary Round",
      dateLabel: "January–February 2026",
      detail: "Participated in the preliminary round of Convolve 4.0, a pan-IIT AI/ML Hackathon."
    },
    {
      id: "techsprint-2025",
      year: "2025",
      status: "Participant",
      title: "TechSprint Hackathon 2025",
      organizer: "GDG on Campus BVDUCOEP",
      dateLabel: "2025",
      detail: "Participated in TechSprint Hackathon 2025 hosted by GDG on Campus BVDUCOEP."
    }
  ],
  certifications: [
    {
      id: "fsp-genai",
      title: "Gen AI Certification Program",
      issuer: "FutureSkills Prime (MeitY × nasscom)",
      issuerGroup: "FutureSkills Prime",
      distinction: "Gold",
      date: "December 2026"
    },
    {
      id: "fsp-fullstack",
      title: "Full Stack Web Development Hybrid Training Program",
      issuer: "FutureSkills Prime (MeitY × nasscom)",
      issuerGroup: "FutureSkills Prime",
      distinction: "Gold",
      date: "December 2026"
    },
    {
      id: "fsp-python-ai",
      title: "Python Programming for AI",
      issuer: "FutureSkills Prime (MeitY × nasscom)",
      issuerGroup: "FutureSkills Prime",
      distinction: "Gold",
      date: "December 2026"
    },
    {
      id: "fsp-python",
      title: "Course on Python",
      issuer: "FutureSkills Prime (MeitY × nasscom)",
      issuerGroup: "FutureSkills Prime",
      distinction: "Gold",
      date: "December 2026"
    },
    {
      id: "ibm-genai",
      title: "Getting Started with Generative AI",
      issuer: "IBM SkillsBuild",
      issuerGroup: "IBM SkillsBuild",
      distinction: null,
      date: null
    },
    {
      id: "gcp-genai-studio",
      title: "Introduction to Generative AI Studio",
      issuer: "Google Cloud course via Simplilearn SkillUP",
      issuerGroup: "Google Cloud",
      distinction: null,
      date: "January 2026"
    },
    {
      id: "deloitte-cyber",
      title: "Cyber Job Simulation",
      issuer: "Deloitte Australia via Forage",
      issuerGroup: "Forage",
      distinction: null,
      date: "June 2025"
    }
  ],
  contact: {
    email: "ishikasinha646@gmail.com",
    linkedin: "https://linkedin.com/in/ishika-sinha-9502a8360",
    linkedinLabel: "linkedin.com/in/ishika-sinha-9502a8360",
    github: "https://github.com/ishikasinhaa",
    githubLabel: "github.com/ishikasinhaa",
    location: "Pune, India"
  }
};
