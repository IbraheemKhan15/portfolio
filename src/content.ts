// All site text lives here. Every fact comes from the CV (Dec 2026 version);
// edit this file to change wording without touching the components.

// Public address of the site. Update this in Step 9 once the Vercel URL or custom domain is known.
export const siteUrl = "https://ibraheem-lughmani.vercel.app";

export const profile = {
  name: "Muhammad Ibraheem Lughmani",
  shortName: "Ibraheem Lughmani",
  role: "AI Engineer",
  status: "Open to roles · Islamabad or remote · PKT (UTC+5)",
  headline: "AI Engineer building agents and LLM systems that run in production.",
  intro:
    "At CareCloud I lead 24/7 healthcare voice agents that answer 200–500 calls a day with no front-desk staff. I also build RAG, document-intelligence and WhatsApp agents, with a focus on low latency, reliability and HIPAA compliance.",
  email: "meetibraheem007@gmail.com",
  location: "Islamabad, Pakistan",
  links: {
    github: "https://github.com/IbraheemKhan15",
    linkedin: "https://www.linkedin.com/in/ibraheem-lughmani",
    resume: "/Ibraheem_Lughmani_CV.pdf",
  },
};

export const stats = [
  { value: "200–500", label: "calls a day handled by voice agents I own" },
  { value: "60% → 10%", label: "unresolved calls after redesigning the flows" },
  { value: "97%", label: "fewer hallucinations via constrained JSON outputs" },
  { value: "16,000+", label: "documents searchable in a cited RAG chatbot" },
];

export type Project = {
  slug: string;
  title: string;
  context: string; // employer or setting
  category: string;
  metric: { value: string; label: string };
  hook: string; // question the project answers
  summary: string;
  highlights: string[];
  stack: string[];
  visibility: "private" | "public";
  links?: { label: string; href: string }[];
  caseStudy?: string; // path to a write-up page, if there is one
};

export const projects: Project[] = [
  {
    slug: "healthcare-voice-agent",
    title: "Healthcare Front Desk Voice Agent",
    context: "CareCloud",
    category: "Voice AI",
    metric: { value: "97%", label: "fewer hallucinations" },
    hook: "Can a voice agent run a clinic's front desk around the clock?",
    summary:
      "After-hours, weekend and lunch-break calls used to go to voicemail and turn into missed appointments. This real-time agent answers every call, verifies patients and books, reschedules or cancels through tool calls, for enterprise healthcare clients at 200–500 calls a day.",
    highlights: [
      "Unresolved calls cut from 60% to 10% and per-turn latency cut by 2s, after root-cause analysis of live calls",
      "Hallucinations cut by 97% with a Python guardrail layer that validates every tool call: no invented patient IDs, cancelled appointments or duplicate registrations",
      "Booking efficiency up 25% and 90% patient satisfaction through idempotent booking",
      "Replaced an n8n-hosted MCP server with a Python MCP client: 20% lower latency, $10K+ saved a year",
    ],
    stack: ["LiveKit Agents", "OpenAI Realtime", "ElevenLabs", "Twilio SIP", "MCP", "VAD", "LangSmith"],
    visibility: "private",
    caseStudy: "/work/voice-agent",
  },
  {
    slug: "arabic-voice-whatsapp",
    title: "Bilingual Arabic Voice Receptionist + WhatsApp",
    context: "AQIT · Saudi medical center",
    category: "Conversational AI",
    metric: { value: "<3s", label: "turn-taking in Arabic" },
    hook: "How do you serve patients in their own dialect, on the phone and on WhatsApp?",
    summary:
      "A 24/7 voice receptionist that speaks English and Saudi Hijazi Arabic, registers and verifies patients and books appointments against a live database. I built several versions, from cascaded STT → LLM → TTS pipelines to speech-to-speech, before the final OpenAI Realtime design was chosen.",
    highlights: [
      "Realtime model chosen after measuring tool-calling accuracy in Arabic across versions",
      "Hold-then-confirm booking with a Postgres exclusion constraint: two callers can't book the same doctor",
      "Field-level encryption of patient data, plus a bilingual recording-consent step before any data is collected",
      "Co-built the WhatsApp booking bot; built the multi-clinic operations dashboard for calls, cost and latency",
    ],
    stack: ["LiveKit", "OpenAI Realtime", "Python", "PostgreSQL", "Docker", "WhatsApp", "Node.js"],
    visibility: "private",
    caseStudy: "/work/arabic-voice-agent",
  },
  {
    slug: "contract-intelligence-rag",
    title: "Contract Intelligence Chatbot",
    context: "CareCloud",
    category: "RAG",
    metric: { value: "16,000+", label: "documents, cited answers" },
    hook: "Can Legal find the answer in 2,400 contracts in seconds instead of hours?",
    summary:
      "A RAG chatbot over PDFs, emails, images and text that gives Legal, Finance and C-level teams grounded answers with citations.",
    highlights: [
      "Contract review time cut from hours to seconds across 2,400+ contracts",
      "Built with Legal, Finance and C-level stakeholders",
      "Every answer cites its source document",
    ],
    stack: ["Python", "RAG", "Vector Search", "LLMs"],
    visibility: "private",
  },
  {
    slug: "fox-bot",
    title: "Fox Bot: Document Evaluation + OCR",
    context: "CareCloud",
    category: "Document Intelligence",
    metric: { value: "90%+", label: "accuracy on 200 docs a day" },
    hook: "How do you score a 250-page document in under 15 seconds, and trust the score?",
    summary:
      "A hybrid system that pairs a self-hosted LLM with Python rule-based validation to score 150–250-page documents across 14 sections. It grew from a HIPAA-compliant Gemini OCR pipeline for onboarding and credentialing forms.",
    highlights: [
      "Scores a 150–250-page document in under 15 seconds",
      "90%+ accuracy on a 200-document daily test set",
      "Scoring rubric codified with a 40-person review team using cited evidence: 1+ hour saved per document",
      "OCR review dashboard: upload a form, verify auto-filled fields, save to the database in one click",
    ],
    stack: ["Python", "Self-hosted LLM", "Gemini Vision", "OCR", "Rule-based validation"],
    visibility: "private",
  },
  {
    slug: "ai-hrms",
    title: "AI-Powered HR Management System",
    context: "Final-year project · IST",
    category: "Full-stack + AI",
    metric: { value: "University-wide", label: "recruitment and onboarding" },
    hook: "Can AI shortlist applicants instead of a stack of paper CVs?",
    summary:
      "An HR system for university-wide recruitment, onboarding and approvals that replaced manual processes, with AI-assisted CV screening.",
    highlights: [
      "Parses applicant CVs, matches them to job requirements and ranks shortlists",
      "Digital approval workflows replace manual paperwork",
    ],
    stack: ["ASP.NET", "C#", "SQL Server", "AI CV screening"],
    visibility: "private", // switch to "public" and add links once the repo is on GitHub
  },
];

// Smaller pieces of work shown as a compact list under the project cards.
export const otherWork = [
  {
    title: "Reusable voice-agent template",
    note: "Shared base for new clinic agents, traced with LangSmith, so onboarding a clinic is faster",
    tag: "Voice AI",
  },
  {
    title: "n8n agent workflows",
    note: "Automated agent workflows handling OAuth2 across multiple token sources for internal APIs",
    tag: "Automation",
  },
  {
    title: "FastAPI services + model endpoints",
    note: "Services linking agents to internal systems, with OpenTelemetry tracing",
    tag: "Backend",
  },
];

export const experience = [
  {
    role: "AI Engineer",
    company: "CareCloud",
    place: "Islamabad",
    period: "Mar 2026 – Present",
    points: [
      "Lead and own 24/7 voice agents for enterprise healthcare clients, 200–500 calls a day",
      "Cut unresolved calls from 60% to 10% and per-turn latency by 2s",
      "Built a reusable voice-agent template, traced with LangSmith, for faster clinic onboarding",
      "Automated agent workflows in n8n with OAuth2 across multiple token sources",
      "Architected Fox Bot, scoring 150–250-page documents in under 15 seconds",
    ],
  },
  {
    role: "AI Engineer, Voice & Conversational Agents",
    company: "AQIT",
    place: "Contract · Remote",
    period: "May 2026 – Present",
    points: [
      "Launched a Hijazi Arabic voice agent for a Saudi clinic with sub-3s turn-taking",
      "Built an LLM WhatsApp chatbot for bookings and patient FAQs",
      "Deployed a unified voice and WhatsApp dashboard with encryption at rest",
    ],
  },
  {
    role: "Junior AI Engineer",
    company: "CareCloud",
    place: "Islamabad",
    period: "Sep 2025 – Feb 2026",
    points: [
      "Built the production voice agent on LiveKit, OpenAI Realtime and ElevenLabs",
      "Cut hallucinations by 97% with root-cause analysis and constrained JSON outputs",
      "Wrote FastAPI services with OpenTelemetry tracing",
      "Built a cited RAG chatbot for Legal and C-level teams",
    ],
  },
  {
    role: "IT Intern",
    company: "CareCloud",
    place: "Islamabad",
    period: "Jun 2025 – Aug 2025",
    points: ["Built a HIPAA-compliant Gemini OCR pipeline for onboarding and credentialing forms"],
  },
];

export const education = {
  degree: "BS Computer Science",
  school: "Institute of Space Technology (IST), Islamabad",
  period: "2021 – 2025",
};

export const skills = [
  { group: "Voice AI", items: ["LiveKit Agents", "OpenAI Realtime API", "ElevenLabs", "Twilio SIP", "VAD"] },
  { group: "Agents & RAG", items: ["LangGraph", "MCP", "Tool Calling", "RAG", "Vector Search", "LLM Evaluation"] },
  { group: "LLMs & ML", items: ["GPT-4o", "Claude", "Gemini", "Self-hosted LLMs", "PyTorch", "Scikit-learn", "Pandas"] },
  { group: "Document AI", items: ["OCR", "Gemini Vision", "Document Extraction", "Image Segmentation"] },
  { group: "Backend & Ops", items: ["Python", "FastAPI", "Flask", "n8n", "OAuth2", "SQL Server", "PostgreSQL", "Docker", "LangSmith", "OpenTelemetry"] },
];
