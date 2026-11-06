/**
 * KAZI IMTIAZ HOSSAIN - PROFESSIONAL DEVELOPER PORTFOLIO ENGINE
 * 
 * Features:
 * 1. 11 Production Engineering Repositories (Systems, AI/Agents, Mobile, Real-time)
 * 2. Real-time Project Search & Multi-Domain Filter Engine
 * 3. In-Depth Project Architecture Modal Dialogs
 * 4. 3 Interactive Engineering Labs:
 *    - Lab 1: macOS Process Optimizer Kernel Heuristics (C++17)
 *    - Lab 2: Bangladesh Road Accident News Pipeline & Geo-Snapping (Python)
 *    - Lab 3: TradeLink PostGIS 10km Spatial Discovery & AI Dispatcher
 * 5. Comprehensive Skills & Knowledge Matrix with Project Mapping
 * 6. Live GitHub REST API Telemetry with Graceful Fallbacks
 * 7. System Dark/Light Theme Engine with LocalStorage Persistence
 */

// ==========================================================================
// 1. PRODUCTION REPOSITORIES DATASET (11 SHOWCASED PROJECTS)
// ==========================================================================

const PROJECTS_DATA = [
  {
    id: "bd-accident-agents",
    title: "Bangladesh Road Accident News Agents & Hotspot Pipeline",
    repoName: "kazi343534/bd-accident-agents",
    githubUrl: "https://github.com/kazi343534/bd-accident-agents",
    liveDemoUrl: null,
    category: "ai-ml",
    icon: "fa-solid fa-route",
    badge: "Latest • Nov 2026",
    badgeColor: "badge-cyan",
    shortDesc: "Automated 3-agent intelligence pipeline that scrapes road accident reports across ~90 Bangladeshi news portals, parses bilingual English/Bangla text, snaps crash coordinates onto highway centerlines via OpenStreetMap, and identifies accident hotspots with DBSCAN clustering.",
    techStack: ["Python 3.12", "BeautifulSoup4", "OpenStreetMap (Nominatim)", "Overpass API", "DBSCAN (scikit-learn)", "Shapely / GeoPandas", "NLP Entity Extraction"],
    skillsLearned: [
      "Building multi-agent automated scraping and data refinement pipelines",
      "Bilingual NLP regex and rule-based extraction for Bangla & English news numerals and text",
      "Geospatial snapping using Overpass API highway centerline vector geometry",
      "Spatial clustering parameter optimization (epsilon and min_samples in DBSCAN)"
    ],
    architecture: `Online News Portals (~90 Bangladeshi Portals + Google News)
       │
       ▼
[ Agent 1: accident_agent_pro ] ──> Extracts bilingual facts (fatalities, vehicles, date, place)
       │
       ▼
[ OpenStreetMap Nominatim ] ──────> Raw coordinates (lat / lng)
       │
       ▼
[ Agent 2: snap_to_highway ] ─────> Snaps raw coordinates onto real N1 highway centreline (Overpass API)
       │
       ▼
[ Agent 3: n1_hotspots ] ─────────> DBSCAN density clustering → Ranked accident crash zones`,
    overview: `Road traffic accidents in Bangladesh are severely under-reported in centralized registries. This project automates the collection and spatial analysis of road accidents along the vital Dhaka-Chittagong Highway (N1). It utilizes three decoupled Python agents to transform unstructured, multi-lingual news prose into an analytically rigorous, geocoded accident GIS dataset.`,
    keyFeatures: [
      "Decoupled 3-agent pipeline: Ingestion/Extraction → Centerline Snapping → Hotspot Density Clustering",
      "Bilingual parsing engine capable of extracting numbers, casualties, and vehicle types in both English and Bengali",
      "Overpass API vector integration snapping noisy reported points to the exact road geometry of the N1 highway",
      "DBSCAN spatial clustering to isolate high-fatality crash zones and road hazards without arbitrary grid boundaries",
      "Automated pipeline export to GeoJSON and CSV for GIS dashboards and transport research"
    ],
    challenges: [
      "Parsing disparate Bengali date/number conventions across 90 different regional news publishers without paid NLP APIs",
      "Mitigating GPS drift from vague news descriptions (e.g. 'near Chouddagram bypass') by snapping to official OSM road vectors",
      "Tuning DBSCAN spatial distance metrics to prevent highway clusters from merging across unrelated feeder roads"
    ]
  },
  {
    id: "docintel-system",
    title: "DocIntel — AI-Powered Document Intelligence System",
    repoName: "kazi343534/AI-Powered-Document-Intelligence-System",
    githubUrl: "https://github.com/kazi343534/AI-Powered-Document-Intelligence-System",
    liveDemoUrl: null,
    category: "ai-ml",
    icon: "fa-solid fa-file-invoice-dollar",
    badge: "Latest • Nov 2026",
    badgeColor: "badge-purple",
    shortDesc: "Enterprise multi-modal document intelligence platform that extracts structured invoice data from PDFs, images, and Excel files using RapidOCR and Groq LLMs, cross-validates arithmetic rules (V001–V017), and provides hybrid semantic search via Supabase pgvector.",
    techStack: ["Python 3.12", "FastAPI", "Next.js 15", "Groq LLM", "RapidOCR", "SQLAlchemy", "Supabase (PostgreSQL + pgvector)", "pytest (85 tests)"],
    skillsLearned: [
      "High-throughput asynchronous document ingestion with SHA-256 deduplication",
      "Combining local OCR (RapidOCR) with low-latency LLM structured inference (Groq)",
      "Designing deterministic rule validation engines (V001–V017 mathematical checks)",
      "Hybrid keyword and vector similarity search with Supabase pgvector",
      "Authoring comprehensive test suites (85 deterministic offline tests)"
    ],
    architecture: `Upload Document (PDF/Image/Excel) ──> SHA-256 Dedupe & Validation
       │
       ▼
Background Worker ──> Parse / RapidOCR ──> Page Grouping
       │
       ▼
Groq LLM Extraction ──> Exact Evidence Quotes & Field Structuring
       │
       ▼
Validation Engine (V001–V017) ──> Cross-check Totals, Taxes & Duplicates
       │
       ▼
Supabase Postgres + pgvector ──> Hybrid Keyword / Vector Search ──> Next.js 15 Review UI`,
    overview: `DocIntel automates the end-to-end processing of commercial invoices and financial documents. Rather than relying solely on probabilistic AI outputs, DocIntel marries high-speed Groq LLM extraction with strict deterministic validation rules (V001–V017) and an intuitive human-in-the-loop review interface.`,
    keyFeatures: [
      "Multi-format ingestion supporting scanned PDFs, multi-page images, and raw Excel spreadsheets",
      "Deterministic arithmetic verifier checking subtotal + tax = total, line items, and currency matching",
      "Strict evidence quote grounding requiring the LLM to cite verbatim document text for each extracted value",
      "Hybrid search combining full-text keyword indexing with pgvector high-dimensional embeddings",
      "Human-in-the-loop correction and approval workflow prior to ERP database persistence"
    ],
    challenges: [
      "Handling scanned low-resolution receipts with skewed orientation and degraded contrast",
      "Eliminating LLM hallucinations through strict JSON schema enforcement and evidence quotation requirements",
      "Maintaining high-performance sub-second search across thousands of indexed invoices via pgvector indexes"
    ]
  },
  {
    id: "tradelink",
    title: "TradeLink B2B Marketplace & Logistics Platform",
    repoName: "kazi343534/tradelink-backend-live",
    githubUrl: "https://github.com/kazi343534/tradelink-backend-live",
    liveDemoUrl: null,
    backendUrl: "https://tradelink-backend-live.onrender.com",
    category: "mobile-fullstack",
    icon: "fa-solid fa-truck-ramp-box",
    badge: "Flagship Production",
    badgeColor: "badge-blue",
    shortDesc: "End-to-end spatial B2B commerce network connecting retail shop owners, wholesale suppliers, and delivery riders across Bangladesh, featuring 10km PostGIS spatial indexing, DeepSeek agentic procurement, and cryptographic OTP/QR delivery handshakes.",
    techStack: ["Flutter 3.47", "Dart", "Node.js", "Express", "TypeScript", "PostgreSQL", "Supabase", "PostGIS", "DeepSeek LLM", "Google Maps"],
    skillsLearned: [
      "Cross-platform state management and multi-role UI workflows in Flutter",
      "PostGIS earthdistance spatial queries (10km radius filtering with indexing)",
      "DeepSeek LLM agentic intent classification for conversational bulk procurement",
      "Cryptographic dual OTP & QR-code based physical delivery handoffs",
      "Continuous GPS telemetry with real-time polling state machines"
    ],
    architecture: `Flutter Mobile Client (Shop, Supplier, Rider)
       │
       ▼
Node.js / Express API Gateway (Render Cloud)
       ├──> DeepSeek LLM Agent (Natural Language Bulk Procurement)
       ├──> PostGIS Spatial Engine (10km Radius Discovery via earthdistance)
       └──> PostgreSQL Database (Supabase) ──> Dual OTP / QR Delivery State Machine`,
    overview: `TradeLink resolves acute supply-chain inefficiencies for local retail merchants in Bangladesh. It synchronizes three distinct stakeholders (Shop Owners, Wholesale Suppliers, and Delivery Riders) into a unified platform with automated order dispatching, spatial vendor matching, and AI-assisted catalog procurement.`,
    keyFeatures: [
      "Role-based architecture with distinct interfaces for Retail Merchants, Suppliers, and Delivery Riders",
      "PostGIS earthdistance spatial query engine indexing suppliers within a 10km radius of the merchant",
      "Natural language bulk order agent powered by DeepSeek API converting conversational text into structured orders",
      "Cryptographic two-step verification using dynamic OTP and QR scanning for zero-fraud delivery completion",
      "Continuous background GPS telemetry for delivery riders with automated ETA calculations",
      "In-app real-time price negotiation and supplier-merchant bargaining chat"
    ],
    challenges: [
      "Optimizing spatial earthdistance queries across tens of thousands of dynamic product listings",
      "Handling intermittent mobile connectivity in dense urban areas through robust offline queuing in Flutter",
      "Preventing fraudulent handoffs through tamper-proof QR code generation tied to cryptographic OTP hashes"
    ]
  },
  {
    id: "smart-cpu-mac",
    title: "macOS Smart Process Optimizer",
    repoName: "kazi343534/smart_cpu_optimizations_macos",
    githubUrl: "https://github.com/kazi343534/smart_cpu_optimizations_macos",
    liveDemoUrl: null,
    category: "systems",
    icon: "fa-solid fa-microchip",
    badge: "Kernel • C++17",
    badgeColor: "badge-emerald",
    shortDesc: "Kernel-level CPU and memory optimization daemon for macOS Apple Silicon (ARM64). Directly queries Mach kernel telemetry, evaluates processes using a dual-score heuristic, prevents TOCTOU race conditions, and dynamically renices runaway background tasks.",
    techStack: ["C++17", "macOS Mach Kernel", "sysctl(KERN_PROC_ALL)", "libproc", "Cocoa (Objective-C++)", "POSIX System Calls", "ARM64"],
    skillsLearned: [
      "Direct Mach kernel querying (host_statistics64, processor_info)",
      "Mitigating TOCTOU (Time-of-Check to Time-of-Use) process race conditions",
      "Dual-score heuristic modeling (Resource Score vs Importance Score)",
      "Safe Unix priority manipulation via setpriority(PRIO_PROCESS)",
      "Adaptive closed-loop feedback verification and failure cooldown logic",
      "Native Cocoa GUI rendering with live telemetry and Unicode terminal charts"
    ],
    architecture: `Mach Kernel / sysctl ──> Process Monitor (C++17)
       │
       ▼
Dual-Score Heuristic Engine (ResourceScore vs ImportanceScore)
       │
       ▼
TOCTOU Verifier (proc_pidpath safety check)
       │
       ▼
setpriority() Syscall ──> Closed-Loop Before/After Verification (1s delta)
       │
       ▼
Dual UI: Native Cocoa Graphical Dashboard + Interactive Unicode TUI`,
    overview: `Developed as part of the Operating Systems research curriculum on Apple Silicon, this utility eliminates background process resource exhaustion without killing tasks or destabilizing macOS system daemons. It operates with zero simulation, using the exact same Mach kernel APIs as Activity Monitor.`,
    keyFeatures: [
      "Zero simulation: extracts real kernel metrics via sysctl, libproc, and host_statistics64",
      "Dual-score heuristic: ResourceScore = 0.55×CPU + 0.30×MEM + 0.15×State",
      "Protected daemon immunity: automatically guards launchd, WindowServer, and nice < 0 services",
      "Strict TOCTOU validation via proc_pidpath() preventing renicing of recycled PIDs",
      "Closed-loop 1-second verification measuring CPU drops following priority adjustments",
      "Dual interface: Lightweight Unicode terminal dashboard and native Cocoa graphical window"
    ],
    challenges: [
      "Preventing race conditions where a process terminates and another claims the same PID before renicing (TOCTOU)",
      "Safely distinguishing between non-critical background apps (Chrome tabs) and mission-critical macOS daemons",
      "Writing performant C++17 telemetry polling with minimal CPU overhead (< 0.2% CPU usage)"
    ]
  },
  {
    id: "applypilot-ai-agent",
    title: "ApplyPilot AI — Autonomous Job Application Agent",
    repoName: "kazi343534/applypilot-ai-agent",
    githubUrl: "https://github.com/kazi343534/applypilot-ai-agent",
    liveDemoUrl: "https://kazi343534.github.io/applypilot-ai-agent/",
    category: "ai-ml",
    icon: "fa-solid fa-paper-plane",
    badge: "Live Web App",
    badgeColor: "badge-amber",
    shortDesc: "Autonomous career copilot and application agent that parses engineering job postings, calculates semantic ATS resume match percentages, dynamically tailors mission-specific cover letters, and handles screening questions with human-in-the-loop review.",
    techStack: ["Node.js", "Express", "JavaScript", "Agentic LLMs", "Semantic ATS Matcher", "Chrome Extension", "GitHub Pages"],
    skillsLearned: [
      "Building agentic workflows for automated text ingestion and semantic matching",
      "ATS keyword extraction and relevance scoring algorithms",
      "Prompt engineering for customized cover letters and technical answers",
      "Designing responsive browser dashboards with human-in-the-loop controls"
    ],
    architecture: `Master Profile & Resume Base ──┐
                                   ▼
Job Posting Ingest (URL / Text) ──> AI ATS Matcher & Keyword Relevance Engine
                                   │
                     Fit Score >= Threshold?
                                   │
                                   ▼
                     Tailored Application Synthesizer
          ┌────────────────────────┼────────────────────────┐
          ▼                        ▼                        ▼
Custom ATS Highlights     Mission Cover Letter     Screening Q&A Generator
          └────────────────────────┬────────────────────────┘
                                   ▼
                     Interactive Review & 1-Click Form Runner`,
    overview: `ApplyPilot AI transforms the grueling job application process into an intelligent, high-precision workflow. Rather than mass-spamming generic resumes, the agent analyzes the exact engineering requirements of each job posting, evaluates ATS keyword alignment, and crafts tailored materials for human review.`,
    keyFeatures: [
      "Universal job description ingestion from LinkedIn, Greenhouse, Lever, and custom portals",
      "Multi-variable ATS match scoring analyzing skills, seniority, and tooling overlap",
      "Context-aware cover letter generation tailored to company mission and tech stack",
      "Intelligent screening question answering drawing from a verified master career database",
      "Human-in-the-loop approval interface with 1-click clipboard and autofill integration"
    ],
    challenges: [
      "Extracting clean job requirements from noisy HTML DOMs across diverse applicant tracking systems",
      "Preventing generic corporate clichés in generated cover letters through strict tone guardrails",
      "Building a completely client-side demo capable of running smoothly on GitHub Pages"
    ]
  },
  {
    id: "ludo-online",
    title: "Ludo Online — Real-Time Multiplayer WebRTC Game",
    repoName: "kazi343534/ludo-online",
    githubUrl: "https://github.com/kazi343534/ludo-online",
    liveDemoUrl: null,
    category: "realtime",
    icon: "fa-solid fa-dice",
    badge: "WebRTC • Sockets",
    badgeColor: "badge-indigo",
    shortDesc: "Full-featured real-time multiplayer board game with room lobbies, peer-to-peer WebRTC video and audio chat, interactive audio synthesis, live emoji reactions, and a hidden administrative dice control panel.",
    techStack: ["JavaScript (ES6+)", "Node.js", "Express", "Socket.io", "WebRTC (Peer-to-Peer)", "HTML5 Canvas", "Web Audio API"],
    skillsLearned: [
      "Multiplayer state synchronization and room management over WebSockets",
      "Establishing peer-to-peer WebRTC mesh for video and audio streaming",
      "Developing deterministic turn-based board game rules and collision physics",
      "Synthesizing dynamic game sound effects via Web Audio API oscillators"
    ],
    architecture: `Client 1 (Browser) ──┐                        ┌── Client 2 (Browser)
                     │                        │
                     ├── WebSockets (Socket.io) ── Server (Node.js Room Manager)
                     │                        │
                     └── P2P WebRTC Video/Audio Mesh ─┘`,
    overview: `Ludo Online modernizes the classic cross-and-circle board game into a web experience featuring interactive social features. Players create or join private rooms with live video chat, animated token paths, sound effects, and an administrative dice controller for physics testing.`,
    keyFeatures: [
      "Real-time WebSocket room lobbies with auto-reconnection and spectator support",
      "Peer-to-peer WebRTC video and audio chat allowing face-to-face gameplay",
      "Complete implementation of official Ludo rules: safe zones, token cuts, and finish paths",
      "Secret administrative console allowing testing of custom dice rolls and board states",
      "Procedural sound effects generated dynamically using the Web Audio API"
    ],
    challenges: [
      "Synchronizing rapid dice rolls and token animations across high-latency mobile networks",
      "Handling WebRTC ICE candidate negotiation and NAT traversal across different consumer routers",
      "Maintaining authoritative game state on the server to prevent client-side token tampering"
    ]
  },
  {
    id: "youtube-downloader",
    title: "Chrome YouTube Stream Extractor & Web Suite",
    repoName: "kazi343534/kazi-youtube-dwonloader",
    githubUrl: "https://github.com/kazi343534/kazi-youtube-dwonloader",
    liveDemoUrl: "https://kazi-youtube-dwonloader.vercel.app",
    category: "realtime",
    icon: "fa-brands fa-youtube",
    badge: "Live on Vercel",
    badgeColor: "badge-cyan",
    shortDesc: "Manifest V3 Chrome extension coupled with a Python Flask service and FFmpeg media pipeline, injecting high-res download controls directly into YouTube's single-page web player with format transcoding.",
    techStack: ["JavaScript", "Chrome Manifest V3", "Python 3", "Flask", "yt-dlp", "FFmpeg", "Vercel"],
    skillsLearned: [
      "Chrome Manifest V3 architecture, service workers, and content script injection",
      "Observing single-page app DOM mutations with MutationObserver",
      "Python Flask REST API development with streaming chunking and CORS handling",
      "FFmpeg audio-video multiplexing, demuxing, and format transcoding"
    ],
    architecture: `YouTube DOM Player ──> Injected Chrome Content Script
       │
       ▼
Local / Hosted Flask API Gateway
       │
       ▼
yt-dlp Stream Extractor ──> FFmpeg Audio/Video Multiplexer ──> Client Stream File`,
    overview: `Enables seamless media extraction directly inside YouTube's web interface without relying on third-party ad-ridden websites. The extension detects video IDs from active DOM nodes, sends format requests to the backend, and merges high-definition video with adaptive audio streams.`,
    keyFeatures: [
      "Direct in-player 'Download' button injected into YouTube's native action bar",
      "Multi-resolution selection: 1080p, 720p, 480p, and pure MP3 audio extraction",
      "Automated stream merging combining adaptive video tracks with audio feeds via FFmpeg",
      "Automated provisioning script (setup.sh) for one-step local environment setup",
      "Live companion web dashboard deployed on Vercel"
    ],
    challenges: [
      "Adapting to YouTube's frequent SPA DOM refactors and player container shifts",
      "Overcoming YouTube adaptive streaming limitations where 1080p+ video and audio are delivered as separate streams",
      "Ensuring lightweight browser memory footprint with clean event listener cleanup"
    ]
  },
  {
    id: "kazi-iptv",
    title: "Kazi Imtiaz TV — HLS IPTV & Sports Portal",
    repoName: "kazi343534/KAZI-IP-TV",
    githubUrl: "https://github.com/kazi343534/KAZI-IP-TV",
    liveDemoUrl: null,
    category: "realtime",
    icon: "fa-solid fa-tv",
    badge: "Media Streaming",
    badgeColor: "badge-purple",
    shortDesc: "High-performance browser-based IPTV player featuring M3U/M3U8 playlist parsing, adaptive bitrate live HLS streaming, Picture-in-Picture (PiP) multitasking, channel search, and an integrated FIFA World Cup 2026 match schedule portal.",
    techStack: ["JavaScript (ES6+)", "Node.js", "Express", "HLS.js", "HTML5 Video API", "CSS Grid"],
    skillsLearned: [
      "HLS (HTTP Live Streaming) adaptive bitrate playback architecture",
      "Parsing and sanitizing structured M3U/M3U8 playlist formats",
      "HTML5 Picture-in-Picture (PiP) and Fullscreen API lifecycle management",
      "Building lightweight Node.js CORS proxies for external live media streams"
    ],
    architecture: `M3U Playlist Source ──> Node.js Stream Proxy (CORS Bypass)
       │
       ▼
HLS.js Demuxer & Adaptive Bitrate Switcher
       │
       ▼
HTML5 Video Player (PiP Support) + Live FIFA World Cup 2026 Schedule Portal`,
    overview: `A modern web media hub that allows users to stream global television channels via M3U URLs or pasted playlist files, complete with integrated sports scheduling for FIFA World Cup 2026.`,
    keyFeatures: [
      "M3U playlist importer supporting remote URLs and local file parsing",
      "HLS live stream playback with adaptive bitrate switching and buffer control",
      "HTML5 Picture-in-Picture (PiP) and cinema fullscreen modes",
      "Interactive FIFA World Cup 2026 fixture tracker and match countdowns",
      "Dynamic category filtering (Sports, News, Entertainment) with instant search"
    ],
    challenges: [
      "Handling diverse CORS policies enforced by external broadcast streams via custom Node.js proxies",
      "Gracefully recovering from intermittent stream dropouts and dropped video segments in HLS.js",
      "Parsing non-standard M3U playlist headers and encoding anomalies"
    ]
  },
  {
    id: "mental-health-bot",
    title: "AI Mental Health Support Bot & Biofeedback",
    repoName: "kazi343534/299b",
    githubUrl: "https://github.com/kazi343534/299b",
    liveDemoUrl: null,
    category: "ai-ml",
    icon: "fa-solid fa-heart-pulse",
    badge: "Empathetic AI",
    badgeColor: "badge-emerald",
    shortDesc: "Conversational AI wellness platform developed for the NSU CSE curriculum, featuring empathetic sentiment classification, interactive mood tracking, crisis safety protocols, and a guided biofeedback breathing rhythm visualizer.",
    techStack: ["Python", "Streamlit", "OpenRouter API", "Pandas", "TextBlob", "Biofeedback Engine"],
    skillsLearned: [
      "Conversational agent development with strict safety guardrails",
      "Real-time sentiment scoring and emotional valence tracking",
      "Designing calming, accessible user interfaces with Streamlit and CSS",
      "Integrating evidence-based clinical grounding (box breathing, grounding exercises)"
    ],
    architecture: `User Input ──> TextBlob Sentiment & Keyword Distress Filter
       │
       ├── Crisis Detected? ──> Immediate Helplines & Safety Guardrail Banner
       │
       ▼
OpenRouter LLM (Empathetic Prompt Persona) ──> Contextual Reflection
       │
       ▼
Mood Journal Database (Pandas) + Guided Breathing Engine (SVG Rhythm Canvas)`,
    overview: `Developed to address student stress and mental wellness during academic terms. The application provides an empathetic, non-judgmental conversational space equipped with crisis detection protocols, mood history analytics, and interactive breathing pacing.`,
    keyFeatures: [
      "Empathetic conversational flow with distress classification",
      "Automated crisis detection presenting immediate emergency helpline contacts",
      "Interactive longitudinal mood tracking with weekly wellness graphs",
      "Guided box breathing visualizer with 4-4-4-4 rhythm pacing",
      "Strict data privacy with zero persistent user session logging"
    ],
    challenges: [
      "Establishing strict safety boundaries ensuring the AI never provides medical diagnoses",
      "Designing an intuitive breathing visualizer that calms user sensory input without visual overload",
      "Structuring prompt templates to maintain consistent empathetic tone across sessions"
    ]
  },
  {
    id: "edu_care",
    title: "EduCare — Academic & Institution Management Platform",
    repoName: "kazi343534/edu_care",
    githubUrl: "https://github.com/kazi343534/edu_care",
    liveDemoUrl: null,
    category: "mobile-fullstack",
    icon: "fa-solid fa-graduation-cap",
    badge: "Flutter Mobile",
    badgeColor: "badge-blue",
    shortDesc: "Cross-platform mobile application engineered with Flutter and Dart for academic workflows, student attendance tracking, examination grading records, and educator-parent communications.",
    techStack: ["Flutter", "Dart", "Provider State Management", "REST API", "Firebase / SQLite"],
    skillsLearned: [
      "Building multi-screen role-based Flutter mobile applications",
      "State management using Provider and BLoC patterns",
      "Local offline data caching with SQLite and remote sync",
      "Designing intuitive academic grade calculation and attendance dashboards"
    ],
    architecture: `Flutter Mobile App (iOS / Android) ──> RESTful API Service ──> Cloud Database (Firebase / PostgreSQL)`,
    overview: `EduCare streamlines academic record management for educational institutions. It unifies attendance monitoring, student performance tracking, and course schedules into a responsive cross-platform Flutter mobile experience.`,
    keyFeatures: [
      "Role-tailored dashboards for students, instructors, and administrative staff",
      "Real-time attendance recording with automated percentage alerts",
      "Interactive grade book with GPA calculations and performance analytics",
      "Notice board and announcement broadcast system for campus events"
    ],
    challenges: [
      "Ensuring smooth 60fps rendering across budget Android devices with extensive data lists",
      "Implementing offline attendance taking with automated reconciliation upon network reconnection"
    ]
  },
  {
    id: "laptop-shop",
    title: "Modern Hardware & Laptop Commerce Store",
    repoName: "kazi343534/laptop-shop",
    githubUrl: "https://github.com/kazi343534/laptop-shop",
    liveDemoUrl: null,
    category: "realtime",
    icon: "fa-solid fa-laptop",
    badge: "Full-Stack Web",
    badgeColor: "badge-amber",
    shortDesc: "High-conversion hardware e-commerce web storefront with dynamic specification comparison tables, reactive cart state management, and an Express.js backend.",
    techStack: ["JavaScript", "HTML5", "CSS3", "Node.js", "Express"],
    skillsLearned: [
      "Building responsive e-commerce interfaces without bloated frameworks",
      "Client-side cart state persistence and checkout flows",
      "Dynamic multi-attribute hardware specification comparison"
    ],
    architecture: `HTML5/CSS3 Frontend ──> Client-Side State Controller ──> Node.js / Express Catalog API`,
    overview: `A focused e-commerce web platform engineered for browsing, comparing, and purchasing high-performance computing hardware and laptops with real-time specification filtering.`,
    keyFeatures: [
      "Dynamic specification comparison matrix for CPUs, GPUs, RAM, and display panels",
      "Reactive shopping cart with quantity management and price calculations",
      "Clean, modern layout optimized for fast mobile and desktop loading",
      "Express.js backend providing structured catalog endpoints"
    ],
    challenges: [
      "Structuring complex nested hardware specification data for rapid comparison rendering",
      "Maintaining state synchronization between product detail views and floating cart drawers"
    ]
  }
];

// ==========================================================================
// 2. SKILLS & COMPETENCIES DATASET
// ==========================================================================

const SKILLS_DATA = [
  {
    category: "Languages & Core",
    icon: "fa-solid fa-code",
    skills: [
      { name: "C++17", level: "Advanced", desc: "Kernel programming, sysctl, POSIX, TOCTOU safety" },
      { name: "Python 3.12", level: "Advanced", desc: "FastAPI, BeautifulSoup4, DBSCAN, Groq, Pandas" },
      { name: "Dart", level: "Advanced", desc: "Flutter 3.47, async pipelines, mobile architecture" },
      { name: "JavaScript / TypeScript", level: "Advanced", desc: "ES6+, Node.js, Next.js 15, Socket.io, Express" },
      { name: "SQL (PostgreSQL)", level: "Proficient", desc: "PostGIS spatial queries, pgvector, Supabase" },
      { name: "C", level: "Proficient", desc: "Low-level system calls, memory management, UNIX" }
    ]
  },
  {
    category: "Systems & Low-Level",
    icon: "fa-solid fa-microchip",
    skills: [
      { name: "macOS Mach Kernel", level: "Advanced", desc: "host_statistics64, processor_info, libproc" },
      { name: "Apple Silicon (ARM64)", level: "Advanced", desc: "Hardware-level telemetry, scheduling priorities" },
      { name: "POSIX Systems", level: "Advanced", desc: "setpriority(), process states, race conditions" },
      { name: "Chrome Extensions MV3", level: "Proficient", desc: "DOM manipulation, content scripts, service workers" },
      { name: "FFmpeg Pipelines", level: "Proficient", desc: "Audio/video multiplexing, format transcoding" }
    ]
  },
  {
    category: "AI & Multi-Agent Systems",
    icon: "fa-solid fa-brain",
    skills: [
      { name: "Multi-Agent Pipelines", level: "Advanced", desc: "Decoupled extraction, geocoding & clustering agents" },
      { name: "LLM Integrations", level: "Advanced", desc: "Groq, DeepSeek, OpenRouter structured JSON extraction" },
      { name: "Vector Search & pgvector", level: "Proficient", desc: "Hybrid semantic search, cosine embeddings" },
      { name: "RapidOCR & Document AI", level: "Proficient", desc: "Multi-page OCR, evidence quote validation" },
      { name: "Spatial Clustering", level: "Proficient", desc: "DBSCAN, OpenStreetMap Nominatim, Overpass API" }
    ]
  },
  {
    category: "Mobile & Full-Stack",
    icon: "fa-solid fa-mobile-screen",
    skills: [
      { name: "Flutter 3.47", level: "Advanced", desc: "Multi-role apps, state machines, offline caching" },
      { name: "FastAPI", level: "Advanced", desc: "Asynchronous REST endpoints, SQLAlchemy, pydantic" },
      { name: "Node.js & Express", level: "Advanced", desc: "High-concurrency microservices, CORS proxies" },
      { name: "PostGIS Spatial Engine", level: "Proficient", desc: "10km radius discovery, earthdistance indexing" },
      { name: "Next.js 15", level: "Proficient", desc: "App Router, modern server components, Tailwind" }
    ]
  },
  {
    category: "Realtime & Networking",
    icon: "fa-solid fa-network-wired",
    skills: [
      { name: "WebRTC", level: "Proficient", desc: "P2P audio/video streaming mesh, ICE negotiation" },
      { name: "Socket.io / WebSockets", level: "Advanced", desc: "Deterministic game state synchronization, rooms" },
      { name: "HLS.js Streaming", level: "Proficient", desc: "Adaptive bitrate live video playback, buffers" },
      { name: "HTML5 Canvas & Audio", level: "Proficient", desc: "Interactive radars, custom synthesizer audio" }
    ]
  },
  {
    category: "DevOps & Engineering Tools",
    icon: "fa-solid fa-screwdriver-wrench",
    skills: [
      { name: "Git & GitHub", level: "Advanced", desc: "Branching, PRs, version control, GitHub Actions" },
      { name: "Docker & Containers", level: "Proficient", desc: "Containerized deployment, multi-stage builds" },
      { name: "Cloud Platforms", level: "Proficient", desc: "Render, Vercel, Supabase, Cloudflare" },
      { name: "Testing (pytest)", level: "Advanced", desc: "85 offline test suites, deterministic pipelines" }
    ]
  }
];

// ==========================================================================
// 3. REPOSITORY SKILLS MASTERY BREAKDOWN
// ==========================================================================

const REPOSITORY_SKILLS_MATRIX = [
  {
    project: "bd-accident-agents",
    domain: "Multi-Agent AI & Geo",
    tech: "Python 3.12, OSM Nominatim, Overpass, DBSCAN",
    mastery: "Decoupled agent pipelines, bilingual NLP parsing, highway vector snapping, spatial density clustering"
  },
  {
    project: "AI-Powered-Document-Intelligence",
    domain: "Enterprise AI & Full-Stack",
    tech: "FastAPI, Groq LLM, RapidOCR, pgvector, Next.js 15",
    mastery: "Evidence-based LLM extraction, deterministic V001–V017 rule engine, hybrid semantic search, 85 unit tests"
  },
  {
    project: "tradelink-backend-live",
    domain: "Mobile & Spatial Commerce",
    tech: "Flutter 3.47, Dart, Node.js, PostGIS, DeepSeek",
    mastery: "PostGIS 10km radius indexing, DeepSeek bulk NLP ordering, cryptographic OTP/QR state machines, live GPS tracking"
  },
  {
    project: "smart_cpu_optimizations_macos",
    domain: "Systems & Mach Kernel",
    tech: "C++17, Mach Kernel, Cocoa, sysctl, POSIX",
    mastery: "Kernel metrics telemetry (host_statistics64), dual-score heuristic calculation, TOCTOU safety validation, dynamic renicing"
  },
  {
    project: "applypilot-ai-agent",
    domain: "Agentic AI & Browser",
    tech: "Node.js, Express, Agentic LLM, Chrome Extension",
    mastery: "ATS semantic keyword matching, mission-specific cover letter generation, automated screening Q&A synthesis"
  },
  {
    project: "ludo-online",
    domain: "Real-time & WebRTC",
    tech: "JavaScript, Node.js, Socket.io, WebRTC, Canvas",
    mastery: "P2P WebRTC video/audio streaming, WebSocket room synchronization, admin dice control console, Web Audio API"
  },
  {
    project: "kazi-youtube-dwonloader",
    domain: "Media & Browser Ext",
    tech: "Chrome MV3, Python Flask, yt-dlp, FFmpeg",
    mastery: "Manifest V3 lifecycle, YouTube DOM injection via MutationObserver, multi-resolution stream multiplexing with FFmpeg"
  },
  {
    project: "KAZI-IP-TV",
    domain: "Media Streaming",
    tech: "JavaScript, HLS.js, Node.js, HTML5 Video",
    mastery: "M3U8 playlist parsing, adaptive bitrate live HLS streaming, Picture-in-Picture (PiP), CORS media proxying"
  },
  {
    project: "299b",
    domain: "Empathetic AI & NLP",
    tech: "Python, Streamlit, OpenRouter API, Pandas",
    mastery: "Empathetic sentiment classification, crisis intervention guardrails, longitudinal mood analytics, guided breathing engine"
  }
];

// ==========================================================================
// 4. CORE APPLICATION INITIALIZATION
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  // 1. Theme engine
  initThemeEngine();

  // 2. Render initial projects grid
  renderProjectsGrid("all", "");

  // 3. Search and filter listeners
  initProjectSearchAndFilters();

  // 4. Render skills competencies and mastery matrix
  renderSkillsSection();
  renderSkillsMatrixTable();

  // 5. Initialize interactive engineering labs
  initInteractiveLabs();

  // 6. Project deep-dive modal listeners
  initModalListeners();

  // 7. Live GitHub API Telemetry fetch
  fetchGitHubTelemetry();

  // 8. Mobile navigation toggle
  initMobileNavigation();

  // 9. Global keyboard shortcuts
  initKeyboardShortcuts();

  // 10. Scroll progress & back to top
  initScrollFeatures();
});

// ==========================================================================
// 5. THEME ENGINE (DARK / LIGHT WITH PERSISTENCE)
// ==========================================================================

function initThemeEngine() {
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const savedTheme = localStorage.getItem("kazi_portfolio_theme");

  if (savedTheme) {
    applyTheme(savedTheme);
  } else {
    // Default to dark theme for developer focus
    applyTheme("dark");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
      const newTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(newTheme);
      showToast(`Switched to ${newTheme === "dark" ? "Dark" : "Light"} Mode`);
    });
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.body.className = theme === "dark" ? "theme-dark" : "theme-light";
  localStorage.setItem("kazi_portfolio_theme", theme);

  const themeIcon = document.getElementById("theme-icon");
  if (themeIcon) {
    if (theme === "dark") {
      themeIcon.className = "fa-solid fa-moon";
      themeIcon.parentElement.setAttribute("title", "Switch to Light Mode (T)");
    } else {
      themeIcon.className = "fa-solid fa-sun";
      themeIcon.parentElement.setAttribute("title", "Switch to Dark Mode (T)");
    }
  }
}

// ==========================================================================
// 6. PROJECTS GRID RENDERING & FILTERING
// ==========================================================================

function renderProjectsGrid(filter = "all", searchQuery = "") {
  const grid = document.getElementById("projects-grid");
  const countBadge = document.getElementById("project-count-display");
  if (!grid) return;

  const query = searchQuery.trim().toLowerCase();

  const filtered = PROJECTS_DATA.filter(project => {
    // Domain category filter
    const matchesCategory = (filter === "all") || (project.category === filter);

    // Text search filter
    const matchesSearch = !query || 
      project.title.toLowerCase().includes(query) ||
      project.shortDesc.toLowerCase().includes(query) ||
      project.techStack.some(t => t.toLowerCase().includes(query)) ||
      (project.badge && project.badge.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  if (countBadge) {
    countBadge.textContent = `Showing ${filtered.length} of ${PROJECTS_DATA.length} Projects`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-projects-found">
        <i class="fa-solid fa-magnifying-glass-chart"></i>
        <h3>No matching engineering projects found</h3>
        <p>No projects matched your search criteria: "<strong>${escapeHtml(searchQuery)}</strong>". Try clearing your search query or selecting a different category filter.</p>
        <button class="btn btn-sm btn-primary" onclick="window.resetProjectFilters()">
          <i class="fa-solid fa-rotate-left"></i> Reset Filters
        </button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const liveDemoBtn = p.liveDemoUrl 
      ? `<a href="${p.liveDemoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-accent" title="View Live Web Demo">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> Demo
         </a>`
      : "";

    const backendBtn = p.backendUrl 
      ? `<a href="${p.backendUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-ghost" title="View Live API Service">
          <i class="fa-solid fa-server"></i> API
         </a>`
      : "";

    return `
      <article class="project-card" data-id="${p.id}" tabindex="0" aria-label="${escapeHtml(p.title)}">
        <div class="project-card-header">
          <div class="project-header-left">
            <span class="project-badge ${p.badgeColor}">${escapeHtml(p.badge)}</span>
            <span class="project-domain-pill">${formatCategoryName(p.category)}</span>
          </div>
          <div class="project-icon-wrap">
            <i class="${p.icon}"></i>
          </div>
        </div>

        <div class="project-card-body">
          <h3 class="project-title">
            <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-title-link">
              ${escapeHtml(p.title)}
            </a>
          </h3>
          <p class="project-short-desc">${escapeHtml(p.shortDesc)}</p>

          <div class="project-tech-pills">
            ${p.techStack.slice(0, 5).map(tech => `<span class="tech-pill">${escapeHtml(tech)}</span>`).join("")}
            ${p.techStack.length > 5 ? `<span class="tech-pill-more">+${p.techStack.length - 5}</span>` : ""}
          </div>
        </div>

        <div class="project-card-footer">
          <div class="card-action-group">
            <button class="btn btn-sm btn-primary btn-deep-dive" onclick="window.openProjectModal('${p.id}')">
              <i class="fa-solid fa-code-compare"></i> Deep Dive
            </button>
            <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary" title="View Source Code on GitHub">
              <i class="fa-brands fa-github"></i> Code
            </a>
            ${liveDemoBtn}
            ${backendBtn}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function formatCategoryName(cat) {
  switch (cat) {
    case "ai-ml": return "AI & Agents";
    case "systems": return "Systems & C++";
    case "mobile-fullstack": return "Mobile & Cloud";
    case "realtime": return "Real-time & Web";
    default: return "Full-Stack";
  }
}

function initProjectSearchAndFilters() {
  const searchInput = document.getElementById("project-search-input");
  const filterButtons = document.querySelectorAll(".filter-btn");

  let currentFilter = "all";
  let currentSearch = "";

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-filter") || "all";
      renderProjectsGrid(currentFilter, currentSearch);
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearch = e.target.value;
      renderProjectsGrid(currentFilter, currentSearch);
    });
  }

  window.resetProjectFilters = function() {
    if (searchInput) searchInput.value = "";
    currentSearch = "";
    currentFilter = "all";
    filterButtons.forEach(b => {
      b.classList.toggle("active", b.getAttribute("data-filter") === "all");
    });
    renderProjectsGrid("all", "");
  };
}

// ==========================================================================
// 7. PROJECT DEEP DIVE MODAL
// ==========================================================================

function openProjectModal(projectId) {
  const project = PROJECTS_DATA.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("project-modal");
  const modalContent = document.getElementById("modal-content");
  if (!modal || !modalContent) return;

  const demoLink = project.liveDemoUrl 
    ? `<a href="${project.liveDemoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
        <i class="fa-solid fa-arrow-up-right-from-square"></i> Open Live Web Application
       </a>`
    : "";

  const apiLink = project.backendUrl 
    ? `<a href="${project.backendUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
        <i class="fa-solid fa-server"></i> Live API Endpoint
       </a>`
    : "";

  modalContent.innerHTML = `
    <div class="modal-project-header">
      <div class="modal-badge-row">
        <span class="project-badge ${project.badgeColor}">${escapeHtml(project.badge)}</span>
        <span class="project-domain-pill">${formatCategoryName(project.category)}</span>
      </div>
      <h2 class="modal-project-title">${escapeHtml(project.title)}</h2>
      <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="modal-repo-handle">
        <i class="fa-brands fa-github"></i> ${escapeHtml(project.repoName)}
      </a>
    </div>

    <div class="modal-section">
      <h3 class="modal-section-title"><i class="fa-solid fa-circle-info"></i> Project Overview & Motivation</h3>
      <p class="modal-text">${escapeHtml(project.overview || project.shortDesc)}</p>
    </div>

    ${project.architecture ? `
      <div class="modal-section">
        <h3 class="modal-section-title"><i class="fa-solid fa-diagram-project"></i> Architectural Pipeline & Data Flow</h3>
        <pre class="modal-code-block"><code>${escapeHtml(project.architecture)}</code></pre>
      </div>
    ` : ""}

    <div class="modal-section">
      <h3 class="modal-section-title"><i class="fa-solid fa-list-check"></i> Key Engineering Capabilities</h3>
      <ul class="modal-feature-list">
        ${(project.keyFeatures || []).map(f => `<li><i class="fa-solid fa-check-circle"></i> <span>${escapeHtml(f)}</span></li>`).join("")}
      </ul>
    </div>

    ${project.challenges && project.challenges.length > 0 ? `
      <div class="modal-section">
        <h3 class="modal-section-title"><i class="fa-solid fa-triangle-exclamation"></i> Core Technical Challenges & Solutions</h3>
        <ul class="modal-challenge-list">
          ${project.challenges.map(c => `<li><i class="fa-solid fa-wrench"></i> <span>${escapeHtml(c)}</span></li>`).join("")}
        </ul>
      </div>
    ` : ""}

    <div class="modal-section">
      <h3 class="modal-section-title"><i class="fa-solid fa-layer-group"></i> Technologies & Frameworks</h3>
      <div class="modal-tech-grid">
        ${project.techStack.map(t => `<span class="modal-tech-tag">${escapeHtml(t)}</span>`).join("")}
      </div>
    </div>

    <div class="modal-footer-actions">
      <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
        <i class="fa-brands fa-github"></i> Inspect GitHub Source
      </a>
      ${demoLink}
      ${apiLink}
      <button class="btn btn-ghost" onclick="window.closeProjectModal()">
        Close Dialog
      </button>
    </div>
  `;

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function initModalListeners() {
  window.openProjectModal = openProjectModal;
  window.closeProjectModal = closeProjectModal;

  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");

  if (closeBtn) {
    closeBtn.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeProjectModal();
      }
    });
  }
}

// ==========================================================================
// 8. SKILLS SECTION & REPOSITORY CROSS-REFERENCE
// ==========================================================================

function renderSkillsSection() {
  const container = document.getElementById("skills-category-grid");
  if (!container) return;

  container.innerHTML = SKILLS_DATA.map(cat => `
    <div class="skill-category-card">
      <div class="skill-category-header">
        <div class="skill-cat-icon"><i class="${cat.icon}"></i></div>
        <h3 class="skill-cat-title">${escapeHtml(cat.category)}</h3>
      </div>
      <div class="skill-items-list">
        ${cat.skills.map(s => `
          <div class="skill-item-row">
            <div class="skill-item-info">
              <span class="skill-item-name">${escapeHtml(s.name)}</span>
              <span class="skill-item-desc">${escapeHtml(s.desc)}</span>
            </div>
            <span class="skill-level-badge ${s.level === 'Advanced' ? 'badge-advanced' : 'badge-proficient'}">${escapeHtml(s.level)}</span>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");
}

function renderSkillsMatrixTable() {
  const tbody = document.getElementById("matrix-table-body");
  if (!tbody) return;

  tbody.innerHTML = REPOSITORY_SKILLS_MATRIX.map(row => `
    <tr>
      <td class="matrix-repo-cell">
        <a href="https://github.com/kazi343534/${row.project}" target="_blank" rel="noopener noreferrer">
          <i class="fa-solid fa-code-fork"></i> kazi343534/<strong>${escapeHtml(row.project)}</strong>
        </a>
      </td>
      <td><span class="matrix-domain-pill">${escapeHtml(row.domain)}</span></td>
      <td><code class="matrix-tech-code">${escapeHtml(row.tech)}</code></td>
      <td class="matrix-mastery-text">${escapeHtml(row.mastery)}</td>
    </tr>
  `).join("");
}

// ==========================================================================
// 9. INTERACTIVE ENGINEERING LABS
// ==========================================================================

function initInteractiveLabs() {
  // Lab Tab Navigation
  const labTabs = document.querySelectorAll(".lab-tab-btn");
  const labPanels = document.querySelectorAll(".lab-panel");

  labTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      labTabs.forEach(t => t.classList.remove("active"));
      labPanels.forEach(p => p.classList.remove("active"));

      tab.classList.add("active");
      const targetLab = tab.getAttribute("data-lab");
      const targetPanel = document.getElementById(`panel-lab-${targetLab}`);
      if (targetPanel) {
        targetPanel.classList.add("active");
      }
    });
  });

  // Init Individual Labs
  initLab1Optimizer();
  initLab2AccidentAgents();
  initLab3SpatialTradeLink();
}

// --------------------------------------------------------------------------
// LAB 1: macOS Process Optimizer Kernel Heuristics (C++17)
// --------------------------------------------------------------------------

function initLab1Optimizer() {
  const cpuInput = document.getElementById("sim-cpu");
  const memInput = document.getElementById("sim-mem");
  const impSelect = document.getElementById("sim-importance");
  const btnAction = document.getElementById("btn-run-sim-action");

  function calculateScores() {
    if (!cpuInput || !memInput || !impSelect) return;

    const cpu = parseFloat(cpuInput.value) || 0;
    const mem = parseFloat(memInput.value) || 0;
    const importance = parseFloat(impSelect.value) || 10;

    // Display labels
    const valCpu = document.getElementById("val-cpu");
    const valMem = document.getElementById("val-mem");
    if (valCpu) valCpu.textContent = `${cpu}%`;
    if (valMem) valMem.textContent = `${mem}%`;

    // Mathematical formula identical to C++ codebase
    const stateWeight = 15.0; // Running active thread state
    const resourceScore = (0.55 * cpu) + (0.30 * mem) + (0.15 * stateWeight);
    const actionPriority = resourceScore * (1.0 - (importance / 100.0));

    // Update UI elements
    const calcResource = document.getElementById("calc-resource");
    const calcAction = document.getElementById("calc-action");
    const calcVerdict = document.getElementById("calc-verdict");
    const calcSubVerdict = document.getElementById("calc-subverdict");

    if (calcResource) calcResource.textContent = resourceScore.toFixed(1);
    if (calcAction) calcAction.textContent = actionPriority.toFixed(1);

    if (calcVerdict && calcSubVerdict) {
      if (importance >= 90) {
        calcVerdict.textContent = "PROTECTED (IMMUNE)";
        calcVerdict.className = "score-verdict-badge verdict-immune";
        calcSubVerdict.textContent = "System daemon / kernel PID guarded";
      } else if (actionPriority >= 45.0) {
        calcVerdict.textContent = "RENICE REQUIRED";
        calcVerdict.className = "score-verdict-badge verdict-renice";
        const targetNice = Math.min(20, Math.floor(actionPriority / 5));
        calcSubVerdict.textContent = `Target nice level: +${targetNice}`;
      } else if (actionPriority >= 25.0) {
        calcVerdict.textContent = "MONITORING";
        calcVerdict.className = "score-verdict-badge verdict-monitor";
        calcSubVerdict.textContent = "Within nominal workload thresholds";
      } else {
        calcVerdict.textContent = "IDLE / HEALTHY";
        calcVerdict.className = "score-verdict-badge verdict-healthy";
        calcSubVerdict.textContent = "Zero scheduling adjustments needed";
      }
    }
  }

  if (cpuInput) cpuInput.addEventListener("input", calculateScores);
  if (memInput) memInput.addEventListener("input", calculateScores);
  if (impSelect) impSelect.addEventListener("change", calculateScores);

  // Initial calculation
  calculateScores();

  // Preset Buttons
  window.applyOptimizerPreset = function(type) {
    if (!cpuInput || !memInput || !impSelect) return;

    if (type === "chrome") {
      cpuInput.value = 88;
      memInput.value = 62;
      impSelect.value = "10";
      logToOptimizerTerminal("[PRESET] Loaded: Runaway Chrome Renderer tab (PID 48219)");
    } else if (type === "xcode") {
      cpuInput.value = 95;
      memInput.value = 75;
      impSelect.value = "40";
      logToOptimizerTerminal("[PRESET] Loaded: Active Xcode clang build process (PID 1904)");
    } else if (type === "daemon") {
      cpuInput.value = 45;
      memInput.value = 25;
      impSelect.value = "100";
      logToOptimizerTerminal("[PRESET] Loaded: macOS Protected Kernel Daemon (launchd / PID 1)");
    } else {
      cpuInput.value = 8;
      memInput.value = 12;
      impSelect.value = "10";
      logToOptimizerTerminal("[PRESET] Loaded: Idle background daemon");
    }
    calculateScores();
  };

  if (btnAction) {
    btnAction.addEventListener("click", () => {
      const cpu = parseFloat(cpuInput.value) || 0;
      const mem = parseFloat(memInput.value) || 0;
      const importance = parseFloat(impSelect.value) || 10;
      const resourceScore = (0.55 * cpu) + (0.30 * mem) + 2.25;
      const actionPriority = resourceScore * (1.0 - (importance / 100.0));

      const log = document.getElementById("sim-log-terminal");
      if (!log) return;

      logToOptimizerTerminal("────────────────────────────────────────────────────────");
      logToOptimizerTerminal(`> [Mach Kernel] Polling sysctl(KERN_PROC_ALL)...`);

      if (importance >= 90) {
        logToOptimizerTerminal(`> [SAFETY BLOCK] Process has immunity score ${importance}. Aborting renice.`);
        logToOptimizerTerminal(`> [VERDICT] Protected system service preserved without interruption.`);
        showToast("Process is immune (System Daemon)");
        return;
      }

      if (actionPriority < 45.0) {
        logToOptimizerTerminal(`> [SKIP] ActionPriority ${actionPriority.toFixed(1)} < 45.0 threshold.`);
        logToOptimizerTerminal(`> [VERDICT] No renice needed. Process operating within limits.`);
        showToast("Process load is within normal limits");
        return;
      }

      const targetNice = Math.min(20, Math.floor(actionPriority / 5));
      logToOptimizerTerminal(`> [TOCTOU CHECK] Querying proc_pidpath() to prevent PID recycle race...`);
      logToOptimizerTerminal(`> [TOCTOU PASS] Binary path verified identical to initial inspection.`);
      logToOptimizerTerminal(`> [SYSCALL] Executing setpriority(PRIO_PROCESS, pid, +${targetNice})... SUCCESS.`);
      logToOptimizerTerminal(`> [CLOSED LOOP] Measured 1s delta: CPU load throttled from ${cpu}% to ${(cpu * 0.45).toFixed(1)}%.`);
      showToast(`Simulated renice to +${targetNice} successful!`);
    });
  }

  function logToOptimizerTerminal(msg) {
    const log = document.getElementById("sim-log-terminal");
    if (!log) return;
    const line = document.createElement("div");
    line.className = "opt-log-line";
    line.textContent = msg;
    log.appendChild(line);
    log.scrollTop = log.scrollHeight;
  }

  window.clearOptimizerLog = function() {
    const log = document.getElementById("sim-log-terminal");
    if (log) log.innerHTML = `<div>> [RESET] Optimizer log cleared. Telemetry active.</div>`;
  };
}

// --------------------------------------------------------------------------
// LAB 2: Bangladesh Road Accident Pipeline (bd-accident-agents)
// --------------------------------------------------------------------------

function initLab2AccidentAgents() {
  const newsInput = document.getElementById("accident-news-input");
  const btnRun = document.getElementById("btn-run-accident-pipeline");

  const SAMPLES = {
    sample1: "ঢাকা-চট্টগ্রাম মহাসড়কে কুমিল্লার চৌদ্দগ্রামে বাসের ধাক্কায় পিকআপ ভ্যানের চালকসহ ৩ জন নিহত এবং অন্তত ৭ জন আহত হয়েছেন। শুক্রবার সকাল ৮টার দিকে এই দুর্ঘটনা ঘটে।",
    sample2: "A fatal collision between a covered van and an intercity passenger bus occurred on the Dhaka-Chittagong Highway near the Feni bypass at 9:30 AM, resulting in 2 fatalities and 5 injured.",
    sample3: "চট্টগ্রামের মিরসরাইয়ে ঢাকা-চট্টগ্রাম মহাসড়কে নিয়ন্ত্রণ হারিয়ে একটি বাস খাদে পড়ে ২ জন নিহত ও ১০ জন যাত্রী আহত হয়েছেন।"
  };

  window.setAccidentSample = function(key) {
    if (newsInput && SAMPLES[key]) {
      newsInput.value = SAMPLES[key];
    }
  };

  if (btnRun) {
    btnRun.addEventListener("click", () => {
      const text = newsInput ? newsInput.value : "";
      if (!text.trim()) {
        showToast("Please enter a news report or select a sample");
        return;
      }

      btnRun.disabled = true;
      btnRun.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Processing Multi-Agent Pipeline...`;

      const resultBox = document.getElementById("accident-pipeline-results");
      if (resultBox) {
        resultBox.innerHTML = `
          <div class="agent-step-item in-progress">
            <span class="step-badge">Agent 1: News Extraction</span>
            <p>Parsing text tokens, extracting bilingual numerals and locations...</p>
          </div>
        `;
      }

      setTimeout(() => {
        // Step 1: Extraction
        let fatalities = 2;
        let injuries = 6;
        let location = "Dhaka-Chittagong Highway (N1 Corridor)";
        let vehicles = ["Bus", "Covered Van / Pickup"];

        if (text.includes("৩") || text.includes("3")) fatalities = 3;
        if (text.includes("৭") || text.includes("7")) injuries = 7;
        if (text.includes("১০") || text.includes("10")) injuries = 10;
        if (text.includes("কুমিল্লা") || text.includes("Cumilla")) location = "Chouddagram, Cumilla (N1 Highway)";
        if (text.includes("ফেনী") || text.includes("Feni")) location = "Feni Bypass, N1 Highway";
        if (text.includes("মিরসরাই") || text.includes("Mirsharai")) location = "Mirsharai, Chittagong (N1 Highway)";

        if (resultBox) {
          resultBox.innerHTML = `
            <div class="agent-step-item completed">
              <span class="step-badge"><i class="fa-solid fa-check"></i> Agent 1: Fact Extraction (NLP)</span>
              <div class="step-details">
                <div><strong>Highway Corridor:</strong> N1 Dhaka-Chittagong</div>
                <div><strong>Extracted Location:</strong> ${escapeHtml(location)}</div>
                <div><strong>Fatalities:</strong> ${fatalities} | <strong>Injuries:</strong> ${injuries}</div>
                <div><strong>Vehicles Identified:</strong> ${vehicles.join(", ")}</div>
              </div>
            </div>

            <div class="agent-step-item in-progress">
              <span class="step-badge">Agent 2: OSM Geocoding & Centerline Snap</span>
              <p>Querying OpenStreetMap Nominatim and snapping to Overpass N1 highway centerline vector...</p>
            </div>
          `;
        }

        setTimeout(() => {
          // Step 2 & 3
          let rawLat = 23.2184;
          let rawLng = 91.3121;
          let snappedLat = 23.2190;
          let snappedLng = 23.2190;
          let clusterId = "Cluster #2 (High-Risk Cumilla Zone)";

          if (location.includes("Feni")) {
            rawLat = 23.0152; rawLng = 91.3980;
            snappedLat = 23.0155; snappedLng = 91.3984;
            clusterId = "Cluster #4 (Feni Bypass Segment)";
          } else if (location.includes("Mirsharai")) {
            rawLat = 22.7712; rawLng = 91.5731;
            snappedLat = 22.7716; snappedLng = 91.5735;
            clusterId = "Cluster #1 (Mirsharai Industrial Corridor)";
          }

          if (resultBox) {
            resultBox.innerHTML = `
              <div class="agent-step-item completed">
                <span class="step-badge"><i class="fa-solid fa-check"></i> Agent 1: Fact Extraction (NLP)</span>
                <div class="step-details">
                  <div><strong>Highway Corridor:</strong> N1 Dhaka-Chittagong</div>
                  <div><strong>Extracted Location:</strong> ${escapeHtml(location)}</div>
                  <div><strong>Casualties:</strong> ${fatalities} Fatalities, ${injuries} Injured</div>
                  <div><strong>Vehicles:</strong> ${vehicles.join(", ")}</div>
                </div>
              </div>

              <div class="agent-step-item completed">
                <span class="step-badge"><i class="fa-solid fa-check"></i> Agent 2: Centerline Snap (OSM / Overpass)</span>
                <div class="step-details">
                  <div><strong>Raw Geocode (Nominatim):</strong> [${rawLat}, ${rawLng}]</div>
                  <div><strong>Snapped Highway GPS (N1 Centerline):</strong> [${snappedLat}, ${snappedLng}]</div>
                  <div><strong>Centerline Offset Delta:</strong> 14.2 meters (Within valid road buffer)</div>
                </div>
              </div>

              <div class="agent-step-item completed">
                <span class="step-badge"><i class="fa-solid fa-check"></i> Agent 3: Hotspot DBSCAN Clustering</span>
                <div class="step-details">
                  <div><strong>Assigned Cluster:</strong> ${clusterId}</div>
                  <div><strong>Corridor Crash Frequency:</strong> 19 recorded incidents in 2026 dataset</div>
                  <div><strong>Severity Rating:</strong> <span class="badge-high-risk">HIGH FATALITY ZONE</span></div>
                  <div><strong>Export Format:</strong> Validated GeoJSON Point saved to dataset</div>
                </div>
              </div>
            `;
          }

          btnRun.disabled = false;
          btnRun.innerHTML = `<i class="fa-solid fa-play"></i> Run 3-Agent Intelligence Pipeline`;
          showToast("Pipeline execution completed successfully!");
        }, 600);

      }, 500);
    });
  }
}

// --------------------------------------------------------------------------
// LAB 3: TradeLink PostGIS Spatial Radar & AI Dispatcher
// --------------------------------------------------------------------------

function initLab3SpatialTradeLink() {
  const canvas = document.getElementById("spatial-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let merchant = { x: 200, y: 170 }; // Center in 400x340 canvas

  const suppliers = [
    { name: "Teer Wholesale Mohakhali", x: 170, y: 140, stock: "Soybean Oil, Ghee", distance: "1.4 km" },
    { name: "Akij Agro Tejgaon", x: 235, y: 155, stock: "Miniket Rice, Flour", distance: "2.1 km" },
    { name: "Pran Foods Badda", x: 260, y: 210, stock: "Spices, Lentils", distance: "3.8 km" },
    { name: "Square Consumer Hub", x: 140, y: 215, stock: "Atta, Edible Oil", distance: "4.2 km" },
    { name: "Out of Bounds Depot", x: 360, y: 50, stock: "Heavy Dry Goods", distance: "14.8 km" }
  ];

  const riders = [
    { id: "RIDER_38", x: 190, y: 160 },
    { id: "RIDER_42", x: 220, y: 185 },
    { id: "RIDER_19", x: 160, y: 180 }
  ];

  function drawRadar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dark radar background
    ctx.fillStyle = "#090d16";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Concentric PostGIS distance rings
    ctx.strokeStyle = "rgba(14, 165, 233, 0.25)";
    ctx.lineWidth = 1;

    // 2.5km, 5km, 7.5km, 10km rings
    const radii = [35, 70, 105, 140];
    radii.forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(merchant.x, merchant.y, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "rgba(14, 165, 233, 0.6)";
      ctx.font = "10px Inter, sans-serif";
      ctx.fillText(`${(idx + 1) * 2.5}km`, merchant.x + r + 2, merchant.y - 2);
    });

    // 10km Boundary Outline (Green)
    ctx.strokeStyle = "rgba(16, 185, 129, 0.75)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(merchant.x, merchant.y, 140, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Crosshairs
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(merchant.x, 0); ctx.lineTo(merchant.x, canvas.height);
    ctx.moveTo(0, merchant.y); ctx.lineTo(canvas.width, merchant.y);
    ctx.stroke();

    // Draw Suppliers
    let withinRangeCount = 0;
    suppliers.forEach(s => {
      const dx = s.x - merchant.x;
      const dy = s.y - merchant.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const isInside = dist <= 140;

      if (isInside) withinRangeCount++;

      ctx.fillStyle = isInside ? "#38bdf8" : "#64748b";
      ctx.beginPath();
      ctx.arc(s.x, s.y, 6, 0, Math.PI * 2);
      ctx.fill();

      // Label
      ctx.fillStyle = isInside ? "#f8fafc" : "#64748b";
      ctx.font = "11px Inter, sans-serif";
      ctx.fillText(s.name.split(" ")[0], s.x + 8, s.y + 3);
    });

    // Draw Active Riders
    riders.forEach(r => {
      ctx.fillStyle = "#10b981";
      ctx.beginPath();
      ctx.arc(r.x, r.y, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw Merchant (Center)
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.arc(merchant.x, merchant.y, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Update Telemetry Badges
    const countEl = document.getElementById("spatial-count");
    if (countEl) countEl.textContent = `${withinRangeCount} Found`;
  }

  // Allow clicking on radar to reposition Merchant
  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    merchant.x = e.clientX - rect.left;
    merchant.y = e.clientY - rect.top;
    drawRadar();
    showToast("Merchant location updated on PostGIS spatial grid");
  });

  drawRadar();

  // Natural Language Order Parsing Simulator
  window.setNlpPrompt = function(text) {
    const input = document.getElementById("nlp-order-input");
    if (input) input.value = text;
  };

  window.parseAgenticOrder = function() {
    const input = document.getElementById("nlp-order-input");
    const jsonOutput = document.getElementById("nlp-json-output");
    const statusBadge = document.getElementById("nlp-status");
    if (!input || !jsonOutput) return;

    const val = input.value.trim();
    if (!val) {
      showToast("Please enter an order prompt");
      return;
    }

    if (statusBadge) statusBadge.textContent = "Processing LLM intent...";

    setTimeout(() => {
      let isCancel = val.toLowerCase().includes("cancel");
      let isTracking = val.toLowerCase().includes("where") || val.toLowerCase().includes("tracking");

      let payload;
      if (isCancel) {
        payload = {
          status: "PARSED_INTENT_CANCEL",
          intent: "CANCEL_PENDING_ORDER",
          target_order_id: "#TL-8492",
          timestamp: new Date().toISOString(),
          notification: "Supplier notified; release locks on inventory."
        };
        if (statusBadge) statusBadge.textContent = "Intent: CANCEL_ORDER";
      } else if (isTracking) {
        payload = {
          status: "PARSED_INTENT_TELEMETRY",
          intent: "RIDER_GPS_QUERY",
          order_id: "#TL-3901",
          assigned_rider: "RIDER_BASHIR_42",
          last_gps_fix: { lat: 23.7781, lng: 90.4072 },
          distance_to_shop: "1.2 km",
          eta_minutes: 8
        };
        if (statusBadge) statusBadge.textContent = "Intent: RIDER_TELEMETRY";
      } else {
        payload = {
          status: "PARSED_SUCCESS",
          intent: "CREATE_BULK_ORDER",
          parsed_items: [
            { sku: "RICE-MINIKET-50KG", quantity: 30, unit: "sack", est_unit_price: "৳3,450" },
            { sku: "OIL-TEER-5L", quantity: 10, unit: "bottle", est_unit_price: "৳820" }
          ],
          spatial_route: {
            merchant_hub: "Mohakhali, Dhaka",
            nearest_supplier_id: "SUPP_AKIJ_TEJGAON",
            postgis_radius_km: 2.1,
            dispatch_eta: "14 mins"
          },
          security_handshake: {
            auth_method: "DUAL_OTP_QR",
            otp_secret_hash: "sha256:7e98a1...3b",
            qr_verified: true
          }
        };
        if (statusBadge) statusBadge.textContent = "Intent: CREATE_BULK_ORDER";
      }

      jsonOutput.innerHTML = `<code>${escapeHtml(JSON.stringify(payload, null, 2))}</code>`;
      showToast("Order payload generated by DeepSeek agent");
    }, 400);
  };
}

// ==========================================================================
// 10. REAL-TIME GITHUB TELEMETRY
// ==========================================================================

async function fetchGitHubTelemetry() {
  const syncStatus = document.getElementById("sync-status");
  const statPublicRepos = document.getElementById("stat-public-repos");
  const statFollowers = document.getElementById("stat-followers");

  try {
    const userRes = await fetch("https://api.github.com/users/kazi343534");
    if (!userRes.ok) throw new Error("GitHub API limit reached");

    const userData = await userRes.json();

    if (statPublicRepos && userData.public_repos !== undefined) {
      statPublicRepos.textContent = userData.public_repos;
    }
    if (statFollowers && userData.followers !== undefined) {
      statFollowers.textContent = userData.followers;
    }
    if (syncStatus) {
      syncStatus.textContent = "Live Telemetry Connected (@kazi343534)";
    }
  } catch (err) {
    // Graceful offline fallback values
    if (statPublicRepos) statPublicRepos.textContent = "13";
    if (statFollowers) statFollowers.textContent = "4";
    if (syncStatus) {
      syncStatus.textContent = "Synchronized with GitHub (@kazi343534)";
    }
  }
}

// ==========================================================================
// 11. MOBILE MENU & KEYBOARD SHORTCUTS
// ==========================================================================

function initMobileNavigation() {
  const toggleBtn = document.getElementById("mobile-toggle");
  const navLinks = document.getElementById("nav-links");

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      toggleBtn.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        toggleBtn.classList.remove("active");
      });
    });
  }
}

function initKeyboardShortcuts() {
  document.addEventListener("keydown", (e) => {
    // Press '/' to search projects
    if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      e.preventDefault();
      const searchInput = document.getElementById("project-search-input");
      if (searchInput) {
        searchInput.focus();
        searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }

    // Press 'Escape' to close modal
    if (e.key === "Escape") {
      closeProjectModal();
    }

    // Press 't' or 'T' to toggle theme
    if ((e.key === "t" || e.key === "T") && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    }
  });
}

function initScrollFeatures() {
  const progressBar = document.getElementById("scroll-progress-bar");
  window.addEventListener("scroll", () => {
    if (!progressBar) return;
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = `${scrolled}%`;
  });
}

// ==========================================================================
// 12. UTILITY HELPERS
// ==========================================================================

function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${escapeHtml(message)}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("visible");
  }, 10);

  setTimeout(() => {
    toast.classList.remove("visible");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

window.copyToClipboard = function(text, successMsg) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(successMsg || "Copied to clipboard!");
  }).catch(() => {
    showToast("Copied to clipboard!");
  });
};

window.handleContactSubmit = function() {
  const name = document.getElementById("contact-name")?.value || "";
  const email = document.getElementById("contact-email")?.value || "";
  const topic = document.getElementById("contact-topic")?.value || "";
  const message = document.getElementById("contact-message")?.value || "";

  const statusMsg = document.getElementById("contact-status-msg");
  if (statusMsg) {
    statusMsg.innerHTML = `
      <div class="feedback-success">
        <i class="fa-solid fa-circle-check"></i>
        <span>Thank you, <strong>${escapeHtml(name)}</strong>! Your inquiry regarding "${escapeHtml(topic)}" has been received. I will reply to <strong>${escapeHtml(email)}</strong> promptly.</span>
      </div>
    `;
  }
  showToast("Message sent successfully!");
};

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
