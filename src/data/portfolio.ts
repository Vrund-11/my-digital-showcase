export const profile = {
  name: "Vrund Upadhyay",
  title: "AI Engineer / Gen AI Developer",
  tagline: "Shipping LLM-powered products end-to-end",
  location: "Ahmedabad, IN",
  phone: "99788 03941",
  email: "vrundupadhyay1103@gmail.com",
  linkedin: "https://www.linkedin.com/in/vrund-upadhyay",
  github: "https://github.com/Vrund-11",
  about:
    "AI Engineer with hands-on experience shipping LLM-powered products across multiple domains. Built Postik Aahar with zero-SDK Gemini 2.0 Flash integration for real-time complaint intelligence. Built Talk2Hire (AI voice interviewer with Mistral + VAPI) and CooLogs (BERT + LLM hybrid classifier). Co-founded EaseTech4 shipping 3 monetized Gemini-powered subscription apps. Strong full-stack engineering foundation for end-to-end AI product development.",
};

export const stats = [
  { label: "Production LLM Apps", value: "8+" },
  { label: "Monetized Products", value: "3" },
  { label: "REST Endpoints Shipped", value: "170+" },
  { label: "Lines of Code", value: "50K+" },
];

export const skills = [
  {
    category: "LLMs & Models",
    items: [
      "Gemini 2.0 Flash (zero-SDK REST)",
      "OpenAI API",
      "OpenRouter (Mistral)",
      "BERT / Sentence Transformers",
      "all-MiniLM-L6-v2",
      "DistilBERT (@xenova/transformers)",
      "Prompt Engineering",
    ],
  },
  {
    category: "AI Frameworks",
    items: ["n8n automation", "VAPI voice agents", "scikit-learn", "joblib", "Hugging Face Transformers"],
  },
  {
    category: "Backend for AI",
    items: ["Python", "FastAPI", "Node.js", "Hono.js", "TypeScript", "REST API design", "SSE streaming", "Async pipelines"],
  },
  {
    category: "Frontend",
    items: ["Next.js 14", "React", "Expo React Native", "Tailwind CSS", "Conversational UI state machines"],
  },
  {
    category: "Databases & Caching",
    items: ["PostgreSQL", "Supabase", "Redis (SHA-256, sub-ms)", "MongoDB", "Cloudflare R2"],
  },
  {
    category: "Tools",
    items: ["Turborepo", "Git", "Postman", "Jupyter", "Vercel", "Render", "Cloudflare Workers"],
  },
];

export const experience = [
  {
    role: "Full-Stack Developer Intern",
    company: "Canovet",
    period: "Jan 2026 – Present",
    location: "Ahmedabad, IN",
    bullets: [
      "Integrated DistilBERT (@xenova/transformers) sentiment classifier layered behind a multilingual regex pre-filter (English/Hindi/Gujarati) — auto-escalates safety/fraud to HIGH priority before ML inference.",
      "Built Ask Cano: deterministic conversational booking assistant on Expo React Native with multi-turn intent state machine and inline form injection inside message bubbles — LLM-agent-equivalent without external API calls.",
      "Designed partner matchmaking as a multi-stage AI-style routing pipeline: constraint filtering → weighted feature scoring (geo + workload) → optimal provider assignment.",
      "Architected Redis SHA-256 JWT session hashing for <1ms token lookups — same low-latency pattern used in LLM inference caching layers.",
    ],
  },
  {
    role: "Full-Stack Engineer",
    company: "Hubbl",
    period: "2025 – Present",
    location: "Remote",
    bullets: [
      "Built automated SHA-256 fingerprint deduplication engine for event ingestion — deterministic content hashing (title|url|date) preventing duplicate records across recurring cron scraper executions.",
      "Engineered credential auto-provisioning pipeline: on admin approval, system auto-generates secure temporary passwords, bcrypt-hashes them (12 rounds + pepper), dispatches onboarding emails via Resend, and provisions role-specific DB entities atomically.",
      "Built GSAP + Three.js interactive frontend with ScrollTrigger animations and smooth scroll physics — synchronizing Lenis update loop with gsap.ticker.add() and disabling lag smoothing.",
    ],
  },
  {
    role: "Co-Founder & AI Products Developer",
    company: "EaseTech4 (Freelance Studio)",
    period: "Jun – Nov 2025",
    location: "Ahmedabad, IN",
    bullets: [
      "Co-founded EaseTech4; shipped 3 monetized Gemini API-powered subscription apps: AI Girlfriend (conversational AI), AI Resume Optimizer (structured prompt-to-output), CamScanner-equivalent (document processing) — all generating revenue.",
      "Engineered Gemini API prompt pipelines for feature-specific structured outputs; managed 2 interns through AI product development lifecycle from prompt design to build delivery.",
    ],
  },
];

export const projects = [
  {
    name: "Postik Aahar",
    period: "2025 – 2026",
    tag: "Multi-tenant SaaS",
    tech: ["Turborepo", "Hono.js", "Next.js 14", "PostgreSQL", "Prisma", "Gemini 2.0 Flash", "Cloudflare R2", "SSE", "TanStack Query", "Zustand"],
    bullets: [
      "3 Next.js 14 apps (customer PWA, staff/KDS dashboard, super-admin portal) + Hono.js backend — Turborepo monorepo, 327 files, ~50K LOC, 172 REST endpoints across 13 modular controllers.",
      "Lightweight SSE real-time transport engine (replacing Socket.io) for live KDS — custom in-memory pub/sub channel manager for sub-second order ticket streaming.",
      "Gemini 2.0 Flash via zero-SDK native REST fetch (responseMimeType: application/json) — async fire-and-forget complaint pipeline: sentiment, 8-domain categorization, multilingual translation, keyword extraction, 4-tier urgency.",
      "Binary magic byte header validation (PNG 0x89504E47, JPEG 0xFFD8FF, WebP RIFF) before Cloudflare R2 uploads — blocking spoofed file extension attacks.",
      "28-table PostgreSQL schema with 15 custom enums; dual-token auth (JWT access + DB-backed refresh tokens); strict Zod env validation at startup.",
    ],
  },
  {
    name: "CooLogs",
    period: "2025 – 2026",
    tag: "Final Year Project",
    tech: ["Python", "FastAPI", "BERT (MiniLM-L6-v2)", "scikit-learn", "Gemini API", "Next.js"],
    bullets: [
      "3-tier hybrid log classifier: Regex → BERT (all-MiniLM-L6-v2 + Logistic Regression, >0.5 confidence gate, 8 categories) → Gemini LLM fallback.",
      "Lazy model loading prevents cold-start crashes on Render.",
      "FastAPI backend + Next.js TypeScript dashboard deployed at coologs.vercel.app.",
    ],
  },
  {
    name: "Talk2Hire",
    period: "Aug – Nov 2025",
    tag: "AI Voice Interviewer",
    tech: ["Next.js", "Supabase", "VAPI", "OpenRouter (Mistral)", "n8n"],
    bullets: [
      "Real-time AI interviewer: VAPI voice agents for live speech + Mistral LLM for dynamic role-specific question generation via structured prompt pipelines.",
      "n8n multi-step automation for candidate evaluation and structured report generation; Supabase for auth and multi-turn conversation state.",
    ],
  },
  {
    name: "Flatmate Finder Pro",
    period: "2026",
    tag: "Edge Web App",
    tech: ["React 19", "TanStack Router", "TanStack Query", "Radix UI", "Tailwind CSS 4", "Zod", "Cloudflare Workers"],
    bullets: [
      "Flatmate discovery web app with async caching, type-safe file-based routing, and Radix primitives.",
      "Deployed on Cloudflare Workers for edge-native performance.",
    ],
  },
];

export const education = [
  {
    degree: "B.Tech — Artificial Intelligence & Machine Learning",
    school: "Silver Oak University, Ahmedabad",
    period: "2022 – 2026",
  },
  {
    degree: "Job Ready Full-Stack Development Cohort",
    school: "Sheryians Coding School",
    period: "Sep 2025",
  },
];
