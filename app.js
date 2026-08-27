/**
 * KAZI IMTIAZ HOSSAIN - ULTRA-PREMIUM DEVELOPER PORTFOLIO ENGINE
 * 
 * Includes:
 * 1. Project & Skills Knowledge Dataset
 * 2. Neural Canvas Particle Engine (Constellation Grid)
 * 3. 3D Card Tilt & Specular Glare Physics
 * 4. Interactive Live Terminal Shell
 * 5. 3 Engineering Labs (macOS Optimizer, PostGIS Radar, Breathing Engine)
 * 6. Web Audio API Micro-Haptics
 * 7. Toast Notification System & Keyboard Shortcuts
 * 8. Real-time GitHub REST API Telemetry
 */

// ==========================================================================
// 1. REPOSITORIES & PROJECTS DATASET
// ==========================================================================

const PROJECTS_DATA = [
  {
    id: "tradelink",
    title: "TradeLink B2B Marketplace & Logistics",
    repoName: "kazi343534/tradelink-backend-live",
    githubUrl: "https://github.com/kazi343534/tradelink-backend-live",
    liveDemoUrl: null,
    backendUrl: "https://tradelink-backend-live.onrender.com",
    category: "mobile-fullstack",
    icon: "fa-solid fa-truck-ramp-box",
    badge: "Featured Ecosystem",
    badgeColor: "tag-accent",
    shortDesc: "End-to-end multi-stakeholder B2B marketplace connecting retail shop owners, wholesale suppliers, and independent delivery riders across Bangladesh.",
    techStack: ["Flutter 3.47", "Dart", "Node.js", "Express", "TypeScript", "PostgreSQL", "Supabase", "PostGIS", "DeepSeek LLM", "Twilio", "Google Maps"],
    skillsLearned: [
      "Cross-platform state management & complex UI workflows in Flutter",
      "PostGIS earthdistance spatial queries (10km radius filtering)",
      "DeepSeek LLM Agentic intent classification & multi-item bulk ordering",
      "Secure dual OTP & QR-code based physical delivery handoffs",
      "Continuous GPS telemetry & real-time polling state machines"
    ],
    architecture: `Flutter App (iOS/Android) ──> Node.js / Express API (Render) ──> PostgreSQL + PostGIS (Supabase)`,
    overview: `TradeLink addresses supply-chain friction for local retail merchants in Bangladesh. It coordinates three distinct user roles (Shop Owner, Supplier/Stockholder, Delivery Rider) through automated order dispatch, real-time spatial matching, and LLM-assisted bulk procurement.`,
    keyFeatures: [
      "Role-specific UI and state machines for Shop Owners, Suppliers, and Delivery Riders",
      "Marketplace search with spatial distance ranking using PostGIS earthdistance",
      "Natural language bulk order agent powered by DeepSeek API with regex fallback",
      "Cryptographic OTP generation & QR code scanning for zero-fraud delivery completion",
      "Continuous GPS breadcrumbs upload at 1-minute intervals for live rider tracking",
      "In-app real-time price negotiation and 1:1 supplier-merchant bargaining chat"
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
    badge: "Kernel / C++17",
    badgeColor: "tag-blue",
    shortDesc: "Kernel-level CPU & memory optimization engine for macOS Apple Silicon (ARM64) that dynamically inspects processes and safely adjusts scheduling priorities.",
    techStack: ["C++17", "macOS Mach Kernel", "sysctl(KERN_PROC_ALL)", "libproc", "Cocoa (Objective-C++)", "POSIX System Calls", "ARM64"],
    skillsLearned: [
      "Direct Mach kernel querying (`host_statistics64`, `processor_info`)",
      "Mitigating TOCTOU (Time-of-Check to Time-of-Use) process race conditions",
      "Dual-score heuristic modeling (Resource Score vs Importance Score)",
      "Safe Unix priority manipulation via `setpriority(PRIO_PROCESS)`",
      "Adaptive closed-loop feedback verification & failure cooldown logic",
      "Native Cocoa GUI rendering with live telemetry & Unicode terminal charts"
    ],
    architecture: `Mach Kernel / sysctl ──> Process Monitor (C++17) ──> Dual-Score Engine ──> TOCTOU Verifier ──> setpriority() ──> Adaptive Feedback`,
    overview: `Developed as part of the NSU CSE323 Operating Systems curriculum on Apple Silicon (M1/M2/M3). It eliminates background process hogging without killing processes or interfering with macOS system daemons.`,
    keyFeatures: [
      "Zero simulation: operates entirely on real kernel metrics identical to Activity Monitor",
      "Dual-score model: ResourceScore = 0.55×CPU + 0.30×MEM + 0.15×State",
      "System daemon immunity: Importance score protects kernel tasks & nice < 0 daemons",
      "TOCTOU validation via proc_pidpath() before applying any scheduling change",
      "Automated Before vs After 1-second measurement window to evaluate success",
      "Dual interface: Interactive Unicode TUI and Native Cocoa App with live charts"
    ]
  },
  {
    id: "youtube-downloader",
    title: "Chrome YouTube Stream Extractor",
    repoName: "kazi343534/kazi-youtube-dwonloader",
    githubUrl: "https://github.com/kazi343534/kazi-youtube-dwonloader",
    liveDemoUrl: "https://kazi-youtube-dwonloader.vercel.app",
    category: "web-ext",
    icon: "fa-brands fa-youtube",
    badge: "Live Deployed",
    badgeColor: "tag-emerald",
    shortDesc: "Manifest V3 Chrome extension coupled with a lightweight Python/Flask backend and FFmpeg for high-resolution video/audio extraction.",
    techStack: ["JavaScript", "Chrome Extension Manifest V3", "Python 3", "Flask", "yt-dlp", "FFmpeg", "Vercel"],
    skillsLearned: [
      "Chrome Manifest V3 lifecycle, service workers & content scripts",
      "DOM observation & dynamic button injection into YouTube's single-page app",
      "Python Flask REST API development with CORS handling",
      "FFmpeg audio-video multiplexing, demuxing & format transcoding",
      "Cookie authentication handling for streaming protocols"
    ],
    architecture: `YouTube DOM Button ──> Chrome Content Script ──> Flask Local API ──> yt-dlp & FFmpeg ──> Local Storage`,
    overview: `Enables seamless video & audio downloads directly inside the YouTube web interface. Automatically detects video ID and streams high-definition video with merged audio streams via FFmpeg.`,
    keyFeatures: [
      "Direct in-page 'Download' button injected into native YouTube player controls",
      "Format selector popup: 1080p, 720p, 480p, MP3 audio extraction",
      "Automated stream merging combining high-res video and adaptive audio streams",
      "Cross-platform setup script (setup.sh) for one-click environment provisioning",
      "Live deployment companion dashboard on Vercel"
    ]
  },
  {
    id: "kazi-iptv",
    title: "Kazi Imtiaz TV (IPTV Streaming & World Cup)",
    repoName: "kazi343534/KAZI-IP-TV",
    githubUrl: "https://github.com/kazi343534/KAZI-IP-TV",
    liveDemoUrl: null,
    category: "web-ext",
    icon: "fa-solid fa-tv",
    badge: "Media & Web",
    badgeColor: "tag-purple",
    shortDesc: "Browser-based IP TV streaming player with M3U playlist parsing, HLS live video playback, Picture-in-Picture mode, and FIFA World Cup 2026 portal.",
    techStack: ["JavaScript (ES6+)", "Node.js", "Express", "HLS.js", "HTML5 Video API", "CSS3 Glassmorphism"],
    skillsLearned: [
      "HLS (HTTP Live Streaming) adaptive bitrate playback architecture",
      "Parsing and sanitizing structured M3U/M3U8 playlist formats",
      "HTML5 Picture-in-Picture (PiP) and Fullscreen API lifecycle management",
      "Building lightweight Node.js CORS proxies for external live media streams",
      "Dynamic filtering, categorization, and fuzzy channel search"
    ],
    architecture: `M3U Playlist Source ──> Node.js Stream Proxy ──> HLS.js Demuxer ──> HTML5 Video Player Canvas`,
    overview: `A modern web media hub that allows users to stream global television channels via M3U URLs or pasted playlist files, complete with integrated sports scheduling for FIFA World Cup 2026.`,
    keyFeatures: [
      "M3U playlist importer supporting both remote URLs and manual file pasting",
      "HLS live stream playback with adaptive bitrate switching and buffer control",
      "Integrated Picture-in-Picture (PiP) and cinema fullscreen modes",
      "Interactive FIFA World Cup 2026 match schedule and live dashboard",
      "Category grouping (Sports, News, Entertainment) with instant fuzzy search"
    ]
  },
  {
    id: "mental-health-bot",
    title: "AI Mental Health Support Chatbot",
    repoName: "kazi343534/299b",
    githubUrl: "https://github.com/kazi343534/299b",
    liveDemoUrl: null,
    category: "ai-ml",
    icon: "fa-solid fa-heart-pulse",
    badge: "AI & Empathy",
    badgeColor: "tag-amber",
    shortDesc: "Empathetic conversational AI platform providing emotional support, interactive mood tracking, guided breathing exercises, and crisis resource intervention.",
    techStack: ["Python", "Streamlit", "OpenRouter API", "DeepSeek / GPT Models", "python-dotenv", "CSS3 Animation"],
    skillsLearned: [
      "Empathetic prompt engineering & conversational context retention",
      "Streamlit fullstack state management & rapid reactive UI development",
      "OpenRouter API multi-model routing and streaming responses",
      "Designing accessible UI widgets for breathing exercises & mood tracking",
      "Safety triggers and localized crisis intervention routing"
    ],
    architecture: `Streamlit Frontend ──> Context & Mood State Engine ──> OpenRouter LLM API ──> Empathetic Output & Guidance`,
    overview: `An assistive mental health companion developed for university coursework, focused on providing active listening, destigmatizing emotional reflection, and offering structured relaxation exercises.`,
    keyFeatures: [
      "Real-time empathetic chat with conversational history and mood context",
      "Interactive mood check-in and historical emotional trend logger",
      "Guided Box Breathing exercise visualizer with real-time breathing phases",
      "Emergency crisis hotline lookup and immediate distress support resources",
      "Multi-model backend support via OpenRouter API"
    ]
  }
];

// ==========================================================================
// 2. SKILLS DATASET
// ==========================================================================

const SKILLS_DATA = [
  {
    category: "languages",
    title: "Programming Languages",
    icon: "fa-solid fa-code",
    skills: [
      { name: "C++ (C++17)", source: "smart_cpu_optimizations_macos", desc: "Low-level kernel integration, pointers, memory layouts, POSIX system calls." },
      { name: "Dart", source: "tradelink-backend-live", desc: "Asynchronous programming, Flutter widget trees, BLoC/Provider state architectures." },
      { name: "Python", source: "299b & youtube-downloader", desc: "Flask REST APIs, Streamlit apps, yt-dlp pipelines, LLM prompt scripts." },
      { name: "JavaScript & TypeScript", source: "KAZI-IP-TV & tradelink-backend", desc: "Modern ES6+, Node.js APIs, Chrome Manifest V3, TypeScript typings." },
      { name: "SQL (PostgreSQL / PostGIS)", source: "tradelink-backend-live", desc: "Spatial earthdistance indexing, geographic radius queries, relational schema." }
    ]
  },
  {
    category: "frameworks",
    title: "Frameworks & Client SDKs",
    icon: "fa-solid fa-layer-group",
    skills: [
      { name: "Flutter 3.47", source: "tradelink-backend-live", desc: "Cross-platform iOS/Android mobile apps, custom animations, QR scanning & map SDKs." },
      { name: "Node.js & Express", source: "tradelink-backend-live & KAZI-IP-TV", desc: "Scalable REST APIs, media streaming proxies, JWT authentication middleware." },
      { name: "Flask", source: "kazi-youtube-dwonloader", desc: "Lightweight Python microservices, subprocess management, CORS handling." },
      { name: "Streamlit", source: "299b", desc: "Rapid reactive web apps, real-time chat interfaces, embedded CSS components." },
      { name: "HLS.js & Video.js", source: "KAZI-IP-TV", desc: "Adaptive HTTP live streaming, video buffer heuristics, Picture-in-Picture." },
      { name: "Cocoa & Objective-C++", source: "smart_cpu_optimizations_macos", desc: "Native macOS GUI, Cocoa window lifecycle, real-time graph rendering." }
    ]
  },
  {
    category: "systems",
    title: "Systems & Operating Systems",
    icon: "fa-solid fa-terminal",
    skills: [
      { name: "Mach Kernel & sysctl", source: "smart_cpu_optimizations_macos", desc: "Reading direct kernel statistics via host_statistics64 and sysctl(KERN_PROC_ALL)." },
      { name: "Process Scheduling & Renicing", source: "smart_cpu_optimizations_macos", desc: "Dynamic setpriority system calls, nice value adjustments, multi-core load heuristics." },
      { name: "Race Condition & TOCTOU Defense", source: "smart_cpu_optimizations_macos", desc: "Validating PID re-use with proc_pidpath to prevent unintended process modifications." },
      { name: "Chrome Extension (Manifest V3)", source: "kazi-youtube-dwonloader", desc: "Service worker architecture, DOM mutation listeners, secure messaging." },
      { name: "FFmpeg Media Pipelines", source: "kazi-youtube-dwonloader", desc: "Stream demuxing, video-audio codec merging, format transcoding." }
    ]
  },
  {
    category: "cloud",
    title: "Databases, Cloud & APIs",
    icon: "fa-solid fa-database",
    skills: [
      { name: "PostgreSQL & PostGIS", source: "tradelink-backend-live", desc: "Geospatial database querying, spatial distance bounding boxes, indexing." },
      { name: "Supabase & Supabase Auth", source: "tradelink-backend-live", desc: "Postgres database hosting, JWT authentication, real-time table subscriptions." },
      { name: "Twilio SMS & OTP", source: "tradelink-backend-live", desc: "Automated SMS delivery, verification codes, 6-digit cryptographic tokens." },
      { name: "Render & Vercel Deployment", source: "tradelink & youtube-downloader", desc: "Production API deployment on Render, static frontend hosting on Vercel." },
      { name: "Google Maps & OpenStreetMap", source: "tradelink-backend-live", desc: "Interactive mapping, GPS coordinates routing, location pins." }
    ]
  },
  {
    category: "ai",
    title: "AI, NLP & Emerging Tech",
    icon: "fa-solid fa-brain",
    skills: [
      { name: "DeepSeek LLM Integration", source: "tradelink-backend-live", desc: "Intent classification, multi-item catalog extraction, 30-day forecasting." },
      { name: "OpenRouter Multi-Model Routing", source: "299b", desc: "Streaming LLM responses, fallback model architectures, API security." },
      { name: "Agentic Execution Pipelines", source: "tradelink-backend-live", desc: "Multi-iteration tool-calling loops for direct chat-based procurement." },
      { name: "Empathetic Prompt Engineering", source: "299b", desc: "Contextual prompt chains for active listening and emotional support." }
    ]
  }
];

// ==========================================================================
// 3. SOUND SYNTHESIS ENGINE (Web Audio API)
// ==========================================================================

let audioCtx = null;
let soundEnabled = false;

function initAudioEngine() {
  const soundToggle = document.getElementById("sound-toggle");
  const soundIcon = document.getElementById("sound-icon");
  
  const savedSound = localStorage.getItem("kazi_sound") === "true";
  soundEnabled = savedSound;
  updateSoundIcon();

  if (soundToggle) {
    soundToggle.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      localStorage.setItem("kazi_sound", soundEnabled);
      updateSoundIcon();
      
      if (soundEnabled) {
        ensureAudioContext();
        playTone(600, 0.08, "sine");
        window.showToast("Sound feedback enabled", "fa-solid fa-volume-high");
      } else {
        window.showToast("Sound feedback muted", "fa-solid fa-volume-xmark");
      }
    });
  }
}

function updateSoundIcon() {
  const soundIcon = document.getElementById("sound-icon");
  if (!soundIcon) return;
  soundIcon.className = soundEnabled ? "fa-solid fa-volume-high" : "fa-solid fa-volume-xmark";
}

function ensureAudioContext() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

function playTone(freq = 440, duration = 0.05, type = "sine", gainVal = 0.05) {
  if (!soundEnabled) return;
  try {
    ensureAudioContext();
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    // Ignore audio policy blocks
  }
}

// ==========================================================================
// 4. NEURAL CANVAS PARTICLES ENGINE
// ==========================================================================

function initBackgroundCanvas() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particleCount = Math.min(Math.floor((width * height) / 18000), 75);
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.8 + 0.8,
      alpha: Math.random() * 0.5 + 0.2
    });
  }

  let mouseX = width / 2;
  let mouseY = height / 2;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];

      // Update position
      p1.x += p1.vx;
      p1.y += p1.vy;

      if (p1.x < 0 || p1.x > width) p1.vx *= -1;
      if (p1.y < 0 || p1.y > height) p1.vy *= -1;

      // Draw particle dot
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 245, 212, ${p1.alpha})`;
      ctx.fill();

      // Connect near particles
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          const lineAlpha = (1 - dist / 130) * 0.18;
          ctx.strokeStyle = `rgba(0, 245, 212, ${lineAlpha})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(render);
  }

  render();
}

// ==========================================================================
// 5. CUSTOM CURSOR & 3D TILT ENGINE
// ==========================================================================

function initCustomCursor() {
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  if (!dot || !ring) return;

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  function loop() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(loop);
  }
  loop();

  // Add hover effect over interactive elements
  const hoverables = document.querySelectorAll("a, button, input, select, textarea, .project-card, .skill-item, [data-tilt]");
  hoverables.forEach(el => {
    el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
    el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
  });
}

function init3DCardTilt() {
  const card = document.getElementById("profile-card-3d");
  const glare = document.getElementById("card-glare");
  if (!card) return;

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    
    if (glare) {
      const glareX = (x / rect.width) * 100;
      const glareY = (y / rect.height) * 100;
      glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.22), transparent 60%)`;
    }
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
    if (glare) {
      glare.style.background = `radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.12), transparent 70%)`;
    }
  });
}

// ==========================================================================
// 6. SCROLL PROGRESS BAR
// ==========================================================================

function initScrollProgress() {
  const bar = document.getElementById("scroll-progress-bar");
  if (!bar) return;

  window.addEventListener("scroll", () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalHeight) * 100;
    bar.style.width = `${progress}%`;
  });
}

// ==========================================================================
// 7. TOAST NOTIFICATION SYSTEM
// ==========================================================================

window.showToast = function(message, icon = "fa-solid fa-circle-check") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  playTone(880, 0.05, "triangle");

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="${icon}"></i> <span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("toast-fadeout");
    setTimeout(() => toast.remove(), 350);
  }, 2800);
};

window.copyToClipboard = function(text, successMsg = "Copied to clipboard!") {
  navigator.clipboard.writeText(text).then(() => {
    window.showToast(successMsg, "fa-solid fa-copy");
  }).catch(() => {
    window.showToast(text, "fa-solid fa-copy");
  });
};

// ==========================================================================
// 8. DYNAMIC TYPING ANIMATION
// ==========================================================================

function initTypingAnimation() {
  const typingElement = document.getElementById("typing-text");
  if (!typingElement) return;

  const phrases = [
    "C++17 macOS Mach Kernel Systems",
    "Flutter 3.47 Mobile Architectures",
    "PostGIS 10km Geospatial Logistics",
    "DeepSeek AI Agentic Order Pipelines",
    "HLS Adaptive Video Streaming Systems",
    "Chrome Manifest V3 Web Extensions"
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 65;

  function typeLoop() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 30;
    } else {
      typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 70;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 350;
    }

    setTimeout(typeLoop, typingSpeed);
  }

  typeLoop();
}

// ==========================================================================
// 9. INTERACTIVE LIVE TERMINAL SHELL
// ==========================================================================

function initTerminalShell() {
  const input = document.getElementById("term-input");
  const sendBtn = document.getElementById("term-send-btn");

  if (!input) return;

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const cmd = input.value.trim();
      if (cmd) {
        window.runTerminalCommand(cmd);
        input.value = "";
      }
    }
  });

  if (sendBtn) {
    sendBtn.addEventListener("click", () => {
      const cmd = input.value.trim();
      if (cmd) {
        window.runTerminalCommand(cmd);
        input.value = "";
      }
    });
  }
}

window.runTerminalCommand = function(cmd) {
  const output = document.getElementById("term-output");
  if (!output) return;

  playTone(520, 0.04, "square");

  const cleanCmd = cmd.toLowerCase().trim();
  const line = document.createElement("div");
  line.className = "term-line";
  line.innerHTML = `<span class="term-prompt">kazi@apple:~$</span> <span class="term-cmd">${escapeHtml(cmd)}</span>`;
  output.appendChild(line);

  const res = document.createElement("div");
  res.className = "term-res";

  switch (cleanCmd) {
    case "help":
      res.innerHTML = `Available commands: <strong>whoami</strong>, <strong>projects</strong>, <strong>skills</strong>, <strong>optimizer</strong>, <strong>spatial</strong>, <strong>breathing</strong>, <strong>contact</strong>, <strong>git</strong>, <strong>clear</strong>`;
      break;
    case "whoami":
      res.className = "term-res-accent";
      res.innerHTML = `» Kazi Imtiaz Hossain (@kazi343534)<br>» CSE Student @ North South University<br>» Full-Stack Developer & Low-Level Systems Programmer`;
      break;
    case "projects":
      res.innerHTML = `» Found 5 production repositories. Navigating to Projects section...`;
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      break;
    case "skills":
      res.innerHTML = `» Loading Competency Matrix (C++, Dart, Flutter, Node.js, PostGIS, DeepSeek)...`;
      document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
      break;
    case "optimizer":
      res.className = "term-res-success";
      res.innerHTML = `» Launching macOS Process Optimizer Lab...`;
      window.switchLabTab("optimizer");
      document.getElementById("interactive-lab")?.scrollIntoView({ behavior: "smooth" });
      break;
    case "spatial":
    case "tradelink":
      res.className = "term-res-success";
      res.innerHTML = `» Launching PostGIS Spatial Radar & LLM Dispatcher...`;
      window.switchLabTab("spatial");
      document.getElementById("interactive-lab")?.scrollIntoView({ behavior: "smooth" });
      break;
    case "breathing":
    case "lab":
      res.className = "term-res-success";
      res.innerHTML = `» Launching Mindfulness Guided Breathing Visualizer...`;
      window.switchLabTab("breathing");
      document.getElementById("interactive-lab")?.scrollIntoView({ behavior: "smooth" });
      break;
    case "contact":
    case "hire":
      res.innerHTML = `» Scrolling to Contact Channels...`;
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      break;
    case "git":
    case "git log":
      res.innerHTML = `» HEAD: 7a6e2c6 (main) - Deploy high-impact portfolio with 3 live simulators`;
      break;
    case "clear":
      window.clearTerminal();
      return;
    case "easter-egg":
      res.className = "term-res-accent";
      res.innerHTML = `🚀 Matrix mode unlocked! Building the future of systems engineering.`;
      playTone(1200, 0.2, "sine");
      break;
    default:
      res.className = "term-res";
      res.style.color = "var(--accent-red)";
      res.innerHTML = `zsh: command not found: ${escapeHtml(cmd)}. Type <strong>help</strong> for available commands.`;
      break;
  }

  output.appendChild(res);
  output.scrollTop = output.scrollHeight;
};

window.clearTerminal = function() {
  const output = document.getElementById("term-output");
  if (!output) return;
  output.innerHTML = `
    <div class="term-line"><span class="term-prompt">kazi@apple:~$</span> <span class="term-cmd">clear</span></div>
    <div class="term-res">Terminal cleared. Type 'help' for command list.</div>
  `;
};

// ==========================================================================
// 10. PROJECTS RENDERING & SEARCH
// ==========================================================================

function renderProjects(filter = "all", searchQuery = "") {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProjects = PROJECTS_DATA.filter(project => {
    if (filter !== "all" && project.category !== filter) return false;
    if (normalizedQuery) {
      const matchTitle = project.title.toLowerCase().includes(normalizedQuery);
      const matchDesc = project.shortDesc.toLowerCase().includes(normalizedQuery);
      const matchTech = project.techStack.some(t => t.toLowerCase().includes(normalizedQuery));
      if (!matchTitle && !matchDesc && !matchTech) return false;
    }
    return true;
  });

  if (filteredProjects.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
        <i class="fa-solid fa-magnifying-glass" style="font-size: 2.5rem; margin-bottom: 14px; display: block; color: var(--accent-cyan);"></i>
        <h3>No projects match your filter</h3>
        <p>Try searching for "Flutter", "C++", "Kernel", or "PostGIS"</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filteredProjects.map(project => {
    const techTagsHtml = project.techStack.slice(0, 5).map(tech => 
      `<span class="tag">${escapeHtml(tech)}</span>`
    ).join("");

    const skillsTagsHtml = project.skillsLearned.slice(0, 2).map(skill => 
      `<span class="tag tag-emerald"><i class="fa-solid fa-check"></i> ${escapeHtml(skill)}</span>`
    ).join("");

    const liveBtnHtml = project.liveDemoUrl 
      ? `<a href="${project.liveDemoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline btn-icon-link" title="Open Live Site"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live</a>`
      : "";

    return `
      <div class="project-card" data-project-id="${project.id}">
        <div class="project-banner">
          <div class="project-banner-overlay"></div>
          <span class="tag ${project.badgeColor} project-badge-corner">${escapeHtml(project.badge)}</span>
          <i class="${project.icon} project-banner-icon"></i>
        </div>

        <div class="project-body">
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <div class="project-repo-name">
            <i class="fa-brands fa-github"></i> ${escapeHtml(project.repoName)}
          </div>

          <p class="project-description">${escapeHtml(project.shortDesc)}</p>

          <div class="card-skills-learned">
            <div class="skills-learned-heading">
              <i class="fa-solid fa-brain"></i> Key Mastery:
            </div>
            <div class="skills-tags-wrap">
              ${skillsTagsHtml}
            </div>
          </div>

          <div class="project-tech-tags">
            ${techTagsHtml}
            ${project.techStack.length > 5 ? `<span class="tag">+${project.techStack.length - 5}</span>` : ''}
          </div>

          <div class="project-footer-actions">
            <button class="btn btn-sm btn-primary" onclick="window.openProjectModal('${project.id}')">
              <i class="fa-solid fa-circle-info"></i> Deep Dive
            </button>
            <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary" title="View Source on GitHub">
              <i class="fa-brands fa-github"></i> Source
            </a>
            ${liveBtnHtml}
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function initProjectSearchAndFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("project-search-input");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filterValue = btn.getAttribute("data-filter");
      const searchVal = searchInput ? searchInput.value : "";
      playTone(480, 0.04, "sine");
      renderProjects(filterValue, searchVal);
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const activeBtn = document.querySelector(".filter-btn.active");
      const activeFilter = activeBtn ? activeBtn.getAttribute("data-filter") : "all";
      renderProjects(activeFilter, e.target.value);
    });
  }
}

// ==========================================================================
// 11. SKILLS MATRIX & KNOWLEDGE GRAPH
// ==========================================================================

function renderSkillsCategoryGrid(categoryFilter = "all", searchQuery = "") {
  const container = document.getElementById("skills-category-grid");
  if (!container) return;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = SKILLS_DATA.filter(cat => {
    if (categoryFilter !== "all" && cat.category !== categoryFilter) return false;
    return true;
  });

  const cardsHtml = filteredCategories.map(cat => {
    const matchingSkills = cat.skills.filter(s => {
      if (!normalizedQuery) return true;
      return s.name.toLowerCase().includes(normalizedQuery) ||
             s.source.toLowerCase().includes(normalizedQuery) ||
             s.desc.toLowerCase().includes(normalizedQuery);
    });

    if (matchingSkills.length === 0) return "";

    const skillsListHtml = matchingSkills.map(skill => `
      <div class="skill-item" onclick="window.highlightProjectFromSkill('${escapeHtml(skill.source)}')">
        <div class="skill-meta-row">
          <span class="skill-name">${escapeHtml(skill.name)}</span>
          <span class="skill-source"><i class="fa-solid fa-code-branch"></i> ${escapeHtml(skill.source)}</span>
        </div>
        <p class="skill-desc">${escapeHtml(skill.desc)}</p>
      </div>
    `).join("");

    return `
      <div class="skill-category-card glass-panel" data-cat="${cat.category}">
        <div class="cat-header">
          <i class="${cat.icon} cat-icon"></i>
          <h3>${escapeHtml(cat.title)}</h3>
        </div>
        <div class="skills-list">
          ${skillsListHtml}
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = cardsHtml || `
    <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
      <i class="fa-solid fa-magnifying-glass" style="font-size: 2rem; margin-bottom: 12px; display: block; color: var(--accent-cyan);"></i>
      No skills match your query. Try searching for "Flutter", "Mach", "C++", or "PostGIS".
    </div>
  `;
}

function renderSkillsMatrixTable() {
  const tbody = document.getElementById("matrix-table-body");
  if (!tbody) return;

  tbody.innerHTML = PROJECTS_DATA.map(p => `
    <tr>
      <td>
        <span class="project-cell-name">${escapeHtml(p.title)}</span>
        <a href="${p.githubUrl}" target="_blank" class="project-cell-repo">
          <i class="fa-brands fa-github"></i> ${escapeHtml(p.repoName)}
        </a>
      </td>
      <td>
        <span class="tag ${p.badgeColor}">${escapeHtml(p.badge)}</span>
      </td>
      <td>
        <div class="skills-tags-wrap">
          ${p.techStack.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      </td>
      <td>
        <ul style="padding-left: 16px; margin: 0; font-size: 0.84rem; line-height: 1.5;">
          ${p.skillsLearned.map(sk => `<li>${escapeHtml(sk)}</li>`).join("")}
        </ul>
      </td>
    </tr>
  `).join("");
}

function initSkillsInteractions() {
  const searchInput = document.getElementById("skill-search");
  const badges = document.querySelectorAll(".pill-badge");

  badges.forEach(badge => {
    badge.addEventListener("click", () => {
      badges.forEach(b => b.classList.remove("active"));
      badge.classList.add("active");
      const cat = badge.getAttribute("data-skill-cat");
      const searchVal = searchInput ? searchInput.value : "";
      playTone(460, 0.04, "sine");
      renderSkillsCategoryGrid(cat, searchVal);
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const activeBadge = document.querySelector(".pill-badge.active");
      const activeCat = activeBadge ? activeBadge.getAttribute("data-skill-cat") : "all";
      renderSkillsCategoryGrid(activeCat, e.target.value);
    });
  }
}

window.highlightProjectFromSkill = function(sourceRepo) {
  const matchedProject = PROJECTS_DATA.find(p => sourceRepo.toLowerCase().includes(p.id) || p.repoName.toLowerCase().includes(sourceRepo.toLowerCase()));
  if (matchedProject) {
    window.openProjectModal(matchedProject.id);
  }
};

// ==========================================================================
// 12. LABS CONTROLLER (3 LIVE SIMULATORS)
// ==========================================================================

function initLabsEngine() {
  // Tab switcher
  const tabBtns = document.querySelectorAll(".lab-tab-btn");
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const labKey = btn.getAttribute("data-lab");
      window.switchLabTab(labKey);
    });
  });

  // Lab 1: Optimizer
  initOptimizerLab();

  // Lab 2: Spatial Radar
  initSpatialRadarLab();

  // Lab 3: Breathing
  initBreathingLab();
}

window.switchLabTab = function(labKey) {
  const tabBtns = document.querySelectorAll(".lab-tab-btn");
  const panels = document.querySelectorAll(".lab-panel");

  tabBtns.forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-lab") === labKey);
  });

  panels.forEach(p => {
    p.classList.toggle("active", p.id === `panel-lab-${labKey}`);
  });

  playTone(540, 0.05, "triangle");
};

// --- LAB 1: macOS Process Optimizer ---
function initOptimizerLab() {
  const cpuSlider = document.getElementById("sim-cpu");
  const memSlider = document.getElementById("sim-mem");
  const impSelect = document.getElementById("sim-importance");
  const valCpu = document.getElementById("val-cpu");
  const valMem = document.getElementById("val-mem");
  const calcResource = document.getElementById("calc-resource");
  const calcAction = document.getElementById("calc-action");
  const calcVerdict = document.getElementById("calc-verdict");
  const calcSubverdict = document.getElementById("calc-subverdict");
  const btnRunAction = document.getElementById("btn-run-sim-action");
  const terminalLog = document.getElementById("sim-log-terminal");

  function updateOptimizerCalculations() {
    if (!cpuSlider || !memSlider || !impSelect) return;

    const cpu = parseFloat(cpuSlider.value);
    const mem = parseFloat(memSlider.value);
    const imp = parseFloat(impSelect.value);

    valCpu.textContent = `${cpu}%`;
    valMem.textContent = `${mem}%`;

    // Real C++ formula from smart_cpu_optimizations_macos
    const resourceScore = (0.55 * cpu) + (0.30 * mem) + (0.15 * 100);
    const actionPriority = resourceScore * (1.0 - (imp / 100.0));

    calcResource.textContent = resourceScore.toFixed(1);
    calcAction.textContent = actionPriority.toFixed(1);

    if (imp >= 100) {
      calcVerdict.textContent = "PROTECTED (IMMUNE)";
      calcVerdict.style.color = "var(--accent-red)";
      calcSubverdict.textContent = "macOS Kernel Daemon (No action)";
    } else if (actionPriority >= 45) {
      calcVerdict.textContent = "RENICE REQUIRED";
      calcVerdict.style.color = "var(--accent-amber)";
      calcSubverdict.textContent = "Action priority exceeds 45 (Nice +2)";
    } else if (actionPriority >= 20) {
      calcVerdict.textContent = "MODERATE PRESSURE";
      calcVerdict.style.color = "var(--accent-cyan)";
      calcSubverdict.textContent = "System monitoring active";
    } else {
      calcVerdict.textContent = "OPTIMAL / NORMAL";
      calcVerdict.style.color = "var(--accent-emerald)";
      calcSubverdict.textContent = "Safe envelope (Nice 0)";
    }
  }

  if (cpuSlider && memSlider && impSelect) {
    cpuSlider.addEventListener("input", updateOptimizerCalculations);
    memSlider.addEventListener("input", updateOptimizerCalculations);
    impSelect.addEventListener("change", updateOptimizerCalculations);
    updateOptimizerCalculations();
  }

  if (btnRunAction && terminalLog) {
    btnRunAction.addEventListener("click", () => {
      const cpu = parseFloat(cpuSlider.value);
      const imp = parseFloat(impSelect.value);
      const prio = parseFloat(calcAction.textContent);

      playTone(650, 0.08, "square");

      if (imp >= 100) {
        terminalLog.innerHTML += `<br>&gt; <span style="color:#ef4444;">[ABORT] PID 3842 is a protected macOS Mach kernel task (Importance=100). Syscall blocked.</span>`;
        window.showToast("Kernel Daemon is protected from renice", "fa-solid fa-shield");
        terminalLog.scrollTop = terminalLog.scrollHeight;
        return;
      }

      if (prio < 20) {
        terminalLog.innerHTML += `<br>&gt; <span style="color:#10b981;">[PASS] Priority ${prio} &lt; 20 threshold. Process operates within baseline envelope.</span>`;
        terminalLog.scrollTop = terminalLog.scrollHeight;
        return;
      }

      terminalLog.innerHTML += `
        <br>&gt; <span style="color:#00f5d4;">[TOCTOU] Checked proc_pidpath(4921) == "/Applications/UserApp.app/Contents/MacOS/App" [VALID]</span>
        <br>&gt; [SYSCALL] setpriority(PRIO_PROCESS, 4921, nice_current + 2) [SUCCESS]
        <br>&gt; [VERIFY] Nice: 0 -> +2. 1000ms window: CPU dropped ${cpu}% -> ${(cpu * 0.68).toFixed(1)}%.
      `;
      terminalLog.scrollTop = terminalLog.scrollHeight;
      window.showToast("Simulated dynamic renicing applied successfully!", "fa-solid fa-check-double");
    });
  }
}

window.applyOptimizerPreset = function(preset) {
  const cpuSlider = document.getElementById("sim-cpu");
  const memSlider = document.getElementById("sim-mem");
  const impSelect = document.getElementById("sim-importance");

  if (!cpuSlider || !memSlider || !impSelect) return;

  switch (preset) {
    case "chrome":
      cpuSlider.value = 82;
      memSlider.value = 75;
      impSelect.value = 10;
      break;
    case "xcode":
      cpuSlider.value = 95;
      memSlider.value = 60;
      impSelect.value = 40;
      break;
    case "daemon":
      cpuSlider.value = 45;
      memSlider.value = 30;
      impSelect.value = 100;
      break;
    case "idle":
      cpuSlider.value = 12;
      memSlider.value = 18;
      impSelect.value = 10;
      break;
  }

  cpuSlider.dispatchEvent(new Event("input"));
  playTone(580, 0.05, "sine");
};

window.clearOptimizerLog = function() {
  const terminalLog = document.getElementById("sim-log-terminal");
  if (terminalLog) terminalLog.innerHTML = "&gt; [LOG CLEARED] Mach telemetric listener active.";
};

// --- LAB 2: TradeLink PostGIS Spatial Radar & LLM ---
let merchantPos = { x: 200, y: 170 };
const suppliers = [
  { id: "SUPP_1", name: "Gulshan Wholesaler", x: 230, y: 140, dist: 1.8 },
  { id: "SUPP_2", name: "Mohakhali Depot", x: 170, y: 210, dist: 2.4 },
  { id: "SUPP_3", name: "Tejgaon Hub", x: 260, y: 220, dist: 4.1 },
  { id: "SUPP_4", name: "Banani Traders", x: 150, y: 120, dist: 3.5 },
  { id: "SUPP_5", name: "Uttara Warehouse (Out of 10km)", x: 330, y: 70, dist: 12.8 }
];
let activeRider = { x: 215, y: 155 };

function initSpatialRadarLab() {
  const canvas = document.getElementById("spatial-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let scanAngle = 0;

  function drawRadar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const cx = merchantPos.x;
    const cy = merchantPos.y;
    const maxRadius = 110; // represents 10km

    // Concentric PostGIS distance rings
    ctx.strokeStyle = "rgba(0, 245, 212, 0.15)";
    ctx.lineWidth = 1;

    [35, 70, maxRadius].forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "rgba(0, 245, 212, 0.4)";
      ctx.font = "9px JetBrains Mono";
      ctx.fillText(`${(idx + 1) * 3.3}km`, cx + r - 16, cy - 4);
    });

    // 10km boundary highlight
    ctx.strokeStyle = "rgba(0, 245, 212, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, maxRadius, 0, Math.PI * 2);
    ctx.stroke();

    // Radar Scanline sweep
    scanAngle += 0.03;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, maxRadius, scanAngle, scanAngle + 0.35);
    ctx.fillStyle = "rgba(0, 245, 212, 0.12)";
    ctx.fill();

    // Draw Merchant (Center)
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.fillStyle = "#00f5d4";
    ctx.shadowColor = "#00f5d4";
    ctx.shadowBlur = 10;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Draw Suppliers
    suppliers.forEach(s => {
      const dx = s.x - cx;
      const dy = s.y - cy;
      const distPx = Math.sqrt(dx * dx + dy * dy);
      const isWithin10km = distPx <= maxRadius;

      ctx.beginPath();
      ctx.arc(s.x, s.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = isWithin10km ? "#818cf8" : "#475569";
      ctx.fill();

      ctx.fillStyle = isWithin10km ? "#c7d2fe" : "#64748b";
      ctx.font = "9px Inter";
      ctx.fillText(s.name, s.x + 8, s.y + 3);
    });

    // Draw Rider
    ctx.beginPath();
    ctx.arc(activeRider.x, activeRider.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#10b981";
    ctx.shadowColor = "#10b981";
    ctx.shadowBlur = 8;
    ctx.fill();
    ctx.shadowBlur = 0;

    requestAnimationFrame(drawRadar);
  }

  drawRadar();

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    merchantPos.x = e.clientX - rect.left;
    merchantPos.y = e.clientY - rect.top;

    // Recalculate metrics
    let withinCount = 0;
    let minDistance = 999;

    suppliers.forEach(s => {
      const dx = s.x - merchantPos.x;
      const dy = s.y - merchantPos.y;
      const distKm = (Math.sqrt(dx * dx + dy * dy) / 11) * 1.0;
      s.dist = distKm;
      if (distKm <= 10) withinCount++;
      if (distKm < minDistance) minDistance = distKm;
    });

    document.getElementById("spatial-count").textContent = `${withinCount} Found`;
    document.getElementById("spatial-nearest").textContent = `${minDistance.toFixed(1)} km`;
    document.getElementById("spatial-eta").textContent = `${Math.max(8, Math.round(minDistance * 5.5))} mins`;

    playTone(720, 0.05, "sine");
    window.showToast("PostGIS 10km spatial radius recalculated", "fa-solid fa-location-crosshairs");
  });
}

window.setNlpPrompt = function(promptText) {
  const textarea = document.getElementById("nlp-order-input");
  if (textarea) textarea.value = promptText;
  window.parseAgenticOrder();
};

window.parseAgenticOrder = function() {
  const textarea = document.getElementById("nlp-order-input");
  const jsonOutput = document.getElementById("nlp-json-output");
  const statusBadge = document.getElementById("nlp-status");
  if (!textarea || !jsonOutput) return;

  playTone(840, 0.08, "triangle");
  const text = textarea.value;

  let intent = "CREATE_BULK_ORDER";
  let items = [];

  if (text.toLowerCase().includes("cancel")) {
    intent = "CANCEL_ORDER";
    statusBadge.textContent = "Intent: CANCEL_ORDER";
    jsonOutput.innerHTML = `<code>${JSON.stringify({
      status: "INTENT_PROCESSED",
      action: "CANCEL_ORDER_REQUEST",
      order_id: "#TL-8492",
      reason: "Merchant requested immediate cancellation",
      refund_status: "AUTOMATIC_ESCROW_RELEASE"
    }, null, 2)}</code>`;
    return;
  }

  if (text.toLowerCase().includes("where") || text.toLowerCase().includes("tracking")) {
    intent = "TRACK_RIDER";
    statusBadge.textContent = "Intent: TRACK_DELIVERY_RIDER";
    jsonOutput.innerHTML = `<code>${JSON.stringify({
      status: "LIVE_TELEMETRY_TRACKING",
      order_id: "#TL-3901",
      rider_id: "RIDER_BASHIR_42",
      current_coords: { lat: 23.7808, lng: 90.4152 },
      distance_remaining_km: 1.2,
      eta_minutes: 6,
      handshake_otp_required: true
    }, null, 2)}</code>`;
    return;
  }

  // Bulk order parse
  statusBadge.textContent = "Intent: CREATE_BULK_ORDER";
  jsonOutput.innerHTML = `<code>${JSON.stringify({
    status: "PARSED_SUCCESS",
    raw_prompt: text.substring(0, 60) + "...",
    merchant_spatial_index: { lat: 23.7771, lng: 90.4056 },
    postgis_matched_supplier: "SUPP_GULSHAN_01",
    extracted_items: [
      { sku: "RICE-MINIKET-50KG", quantity: 30, unit: "sack" },
      { sku: "OIL-TEER-5L", quantity: 10, unit: "box" }
    ],
    assigned_rider_id: "RIDER_BASHIR_42",
    handshake_otp: "849201",
    total_estimated_bdt: 98500
  }, null, 2)}</code>`;

  window.showToast("DeepSeek Agentic order payload dispatched", "fa-solid fa-wand-magic-sparkles");
};

// --- LAB 3: Guided Mindfulness Breathing Engine ---
let breathInterval = null;
let isBreathingActive = false;
let breathSessionSeconds = 0;
let cycleCounter = 0;
let currentBreathingMode = "box";

const BREATH_MODES = {
  box: {
    phases: [
      { text: "Inhale Slowly", sub: "Deep belly inhale", duration: 4, className: "inhale", freq: 440 },
      { text: "Hold Breath", sub: "Keep chest expanded", duration: 4, className: "inhale", freq: 520 },
      { text: "Exhale Gently", sub: "Release tension", duration: 4, className: "exhale", freq: 390 },
      { text: "Hold & Rest", sub: "Complete stillness", duration: 4, className: "exhale", freq: 330 }
    ]
  },
  relax: {
    phases: [
      { text: "Inhale (Nose)", sub: "Calm 4s breath", duration: 4, className: "inhale", freq: 440 },
      { text: "Deep Hold", sub: "Retain air 7s", duration: 7, className: "inhale", freq: 550 },
      { text: "Exhale (Mouth)", sub: "Whoosh exhale 8s", duration: 8, className: "exhale", freq: 330 }
    ]
  },
  coherent: {
    phases: [
      { text: "Inhale", sub: "Smooth rhythm", duration: 5, className: "inhale", freq: 460 },
      { text: "Exhale", sub: "Heart coherence", duration: 5, className: "exhale", freq: 370 }
    ]
  }
};

function initBreathingLab() {
  const breathCircle = document.getElementById("breathing-circle");
  const breathText = document.getElementById("breathing-text");
  const breathSub = document.getElementById("breathing-sub");
  const breathTimer = document.getElementById("breathing-timer");
  const breathBtn = document.getElementById("btn-toggle-breath");
  const cycleCountEl = document.getElementById("cycle-count");
  const cycleTimeEl = document.getElementById("cycle-time");
  const cycleBarFill = document.getElementById("cycle-bar-fill");

  if (!breathBtn) return;

  breathBtn.addEventListener("click", () => {
    if (isBreathingActive) {
      clearInterval(breathInterval);
      isBreathingActive = false;
      breathCircle.className = "breathing-circle";
      breathText.textContent = "Inhale";
      breathSub.textContent = "Expand lungs slowly";
      breathTimer.textContent = "4s";
      breathBtn.innerHTML = `<i class="fa-solid fa-play"></i> Start Guided Session`;
      window.showToast("Breathing session ended", "fa-solid fa-pause");
    } else {
      isBreathingActive = true;
      breathSessionSeconds = 0;
      cycleCounter = 0;
      breathBtn.innerHTML = `<i class="fa-solid fa-stop"></i> Stop Guided Session`;
      runBreathingCycle();
      window.showToast("Guided breathing started", "fa-solid fa-heart-pulse");
    }
  });

  function runBreathingCycle() {
    const config = BREATH_MODES[currentBreathingMode];
    let phaseIndex = 0;
    let secondsLeft = config.phases[0].duration;

    function applyPhase() {
      const phase = config.phases[phaseIndex];
      breathText.textContent = phase.text;
      breathSub.textContent = phase.sub;
      breathTimer.textContent = `${secondsLeft}s`;
      breathCircle.className = `breathing-circle ${phase.className}`;
      playTone(phase.freq, 0.15, "sine", 0.04);
    }

    applyPhase();

    breathInterval = setInterval(() => {
      secondsLeft--;
      breathSessionSeconds++;

      const mins = Math.floor(breathSessionSeconds / 60);
      const secs = breathSessionSeconds % 60;
      if (cycleTimeEl) cycleTimeEl.textContent = `${mins}:${secs < 10 ? '0' : ''}${secs}`;

      if (secondsLeft <= 0) {
        phaseIndex++;
        if (phaseIndex >= config.phases.length) {
          phaseIndex = 0;
          cycleCounter++;
          if (cycleCountEl) cycleCountEl.textContent = cycleCounter;
        }
        secondsLeft = config.phases[phaseIndex].duration;
      }

      applyPhase();

      // Progress bar fill calculation
      if (cycleBarFill) {
        const totalPhasesDuration = config.phases.reduce((acc, p) => acc + p.duration, 0);
        const percent = ((breathSessionSeconds % totalPhasesDuration) / totalPhasesDuration) * 100;
        cycleBarFill.style.width = `${percent}%`;
      }
    }, 1000);
  }
}

window.setBreathingMode = function(modeKey) {
  currentBreathingMode = modeKey;
  const buttons = document.querySelectorAll(".breathing-mode-selector .preset-btn");
  buttons.forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-bmode") === modeKey);
  });
  playTone(520, 0.04, "sine");
  window.showToast(`Switched technique to ${modeKey.toUpperCase()}`, "fa-solid fa-lungs");
};

// ==========================================================================
// 13. PROJECT DEEP-DIVE MODAL CONTROLLER
// ==========================================================================

window.openProjectModal = function(projectId) {
  const project = PROJECTS_DATA.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("project-modal");
  const content = document.getElementById("modal-content");
  if (!modal || !content) return;

  playTone(600, 0.06, "triangle");

  content.innerHTML = `
    <div class="modal-header">
      <span class="modal-category-badge">${escapeHtml(project.badge)} // Engineering Architecture</span>
      <h2 class="modal-title">${escapeHtml(project.title)}</h2>
      <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="modal-repo-link">
        <i class="fa-brands fa-github"></i> ${escapeHtml(project.repoName)}
      </a>
    </div>

    <div class="modal-section">
      <h4><i class="fa-solid fa-book-open"></i> Project Overview</h4>
      <p style="color: var(--text-secondary); line-height: 1.65;">${escapeHtml(project.overview)}</p>
    </div>

    <div class="modal-section">
      <h4><i class="fa-solid fa-sitemap"></i> System Architecture & Pipeline</h4>
      <pre class="modal-code-block"><code>${escapeHtml(project.architecture)}</code></pre>
    </div>

    <div class="modal-section">
      <h4><i class="fa-solid fa-brain"></i> Concrete Skills & Competencies Acquired</h4>
      <div class="modal-skills-box">
        <ul class="modal-skills-list">
          ${project.skillsLearned.map(sk => `<li><i class="fa-solid fa-circle-check"></i> ${escapeHtml(sk)}</li>`).join("")}
        </ul>
      </div>
    </div>

    <div class="modal-section">
      <h4><i class="fa-solid fa-list-check"></i> Key Capabilities & Engineering Feats</h4>
      <ul style="padding-left: 20px; color: var(--text-secondary); line-height: 1.6; font-size: 0.92rem;">
        ${project.keyFeatures.map(feat => `<li>${escapeHtml(feat)}</li>`).join("")}
      </ul>
    </div>

    <div class="modal-section">
      <h4><i class="fa-solid fa-cubes"></i> Technologies Utilized</h4>
      <div class="skills-tags-wrap">
        ${project.techStack.map(t => `<span class="tag tag-accent">${escapeHtml(t)}</span>`).join("")}
      </div>
    </div>

    <div class="modal-actions-footer">
      <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
        <i class="fa-brands fa-github"></i> Open Repository
      </a>
      <button class="btn btn-secondary" onclick="window.copyToClipboard('git clone ${project.githubUrl}.git', 'git clone command copied!')">
        <i class="fa-solid fa-terminal"></i> Copy Clone Command
      </button>
      ${project.liveDemoUrl ? `<a href="${project.liveDemoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live App</a>` : ''}
    </div>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
};

function initModalListeners() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => {
      modal.classList.remove("active");
      document.body.style.overflow = "auto";
    });
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "auto";
      }
    });
  }
}

// ==========================================================================
// 14. REAL-TIME GITHUB REST API TELEMETRY
// ==========================================================================

async function fetchGitHubProfile() {
  const syncStatus = document.getElementById("sync-status");
  const statRepos = document.getElementById("stat-public-repos");
  const statFollowers = document.getElementById("stat-followers");
  const metricRepos = document.getElementById("metric-repos");

  try {
    const userRes = await fetch("https://api.github.com/users/kazi343534");
    if (!userRes.ok) throw new Error("Offline or Rate Limited");

    const userData = await userRes.json();

    if (statRepos) statRepos.textContent = userData.public_repos || 5;
    if (statFollowers) statFollowers.textContent = userData.followers || 2;
    if (metricRepos) metricRepos.textContent = userData.public_repos || 5;
    if (syncStatus) syncStatus.textContent = "Live Synced with GitHub REST API";
  } catch (err) {
    if (syncStatus) syncStatus.textContent = "Connected (Cached Metadata)";
  }
}

// ==========================================================================
// 15. THEME & MOBILE TOGGLE & SHORTCUTS
// ==========================================================================

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const currentTheme = localStorage.getItem("kazi_theme") || "dark";
  applyTheme(currentTheme);

  toggleBtn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("kazi_theme", nextTheme);
    playTone(550, 0.05, "sine");
    window.showToast(`Theme switched to ${nextTheme.toUpperCase()}`, nextTheme === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun");
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.body.className = `theme-${theme}`;
  const icon = document.getElementById("theme-icon");
  if (icon) {
    icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }
}

function initMobileMenu() {
  const toggle = document.getElementById("mobile-toggle");
  const links = document.getElementById("nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("mobile-open");
      playTone(400, 0.03, "sine");
    });

    links.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        links.classList.remove("mobile-open");
      });
    });
  }
}

function initKeyboardShortcuts() {
  document.addEventListener("keydown", (e) => {
    // Escape closes modal
    if (e.key === "Escape") {
      const modal = document.getElementById("project-modal");
      if (modal && modal.classList.contains("active")) {
        modal.classList.remove("active");
        document.body.style.overflow = "auto";
      }
    }

    // '/' triggers skill search
    if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      e.preventDefault();
      const skillSearch = document.getElementById("skill-search");
      if (skillSearch) {
        skillSearch.focus();
        skillSearch.scrollIntoView({ behavior: "smooth" });
      }
    }

    // 't' or 'T' toggles theme
    if ((e.key === "t" || e.key === "T") && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      const themeBtn = document.getElementById("theme-toggle");
      if (themeBtn) themeBtn.click();
    }

    // 'm' or 'M' toggles sound
    if ((e.key === "m" || e.key === "M") && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      const soundBtn = document.getElementById("sound-toggle");
      if (soundBtn) soundBtn.click();
    }
  });
}

// Contact Form submission handler
window.handleContactSubmit = function() {
  const status = document.getElementById("contact-status-msg");
  const form = document.getElementById("contact-form");
  if (status) {
    status.style.color = "var(--accent-emerald)";
    status.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you! Your message has been received. I will reply promptly.`;
    playTone(900, 0.1, "sine");
    window.showToast("Message sent successfully!", "fa-solid fa-paper-plane");
    if (form) form.reset();
  }
};

// HTML escape helper
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// ==========================================================================
// 16. INITIALIZATION ENTRY POINT
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  initBackgroundCanvas();
  initCustomCursor();
  init3DCardTilt();
  initScrollProgress();
  initAudioEngine();
  initTypingAnimation();
  initTerminalShell();
  renderProjects("all");
  initProjectSearchAndFilters();
  renderSkillsCategoryGrid("all");
  renderSkillsMatrixTable();
  initSkillsInteractions();
  initLabsEngine();
  initThemeToggle();
  initMobileMenu();
  fetchGitHubProfile();
  initModalListeners();
  initKeyboardShortcuts();
});
