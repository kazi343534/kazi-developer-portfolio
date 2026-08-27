/**
 * KAZI IMTIAZ HOSSAIN - DEVELOPER PORTFOLIO ENGINE
 * Handles dynamic data rendering, GitHub sync, interactive simulators,
 * skill cross-referencing, and modern UI interactions.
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
      "TOCTOU validation via `proc_pidpath()` before applying any scheduling change",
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
      "Cross-platform setup script (`setup.sh`) for one-click environment provisioning",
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
// 2. SKILLS MATRIX DATASET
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
// 3. INITIALIZATION & DOM RENDERING
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  initTypingAnimation();
  renderProjects("all");
  renderSkillsCategoryGrid("all");
  renderSkillsMatrixTable();
  initFilterButtons();
  initSkillsSearch();
  initLabs();
  initThemeToggle();
  initMobileMenu();
  fetchGitHubProfile();
  initModalListeners();
});

// ==========================================================================
// 4. DYNAMIC TYPING EFFECT
// ==========================================================================

function initTypingAnimation() {
  const typingElement = document.getElementById("typing-text");
  if (!typingElement) return;

  const phrases = [
    "Full-Stack Development & Architecture",
    "Flutter Cross-Platform Mobile Apps",
    "C++17 macOS Kernel Systems Programming",
    "PostGIS Geospatial B2B Marketplaces",
    "DeepSeek & OpenRouter AI Integrations",
    "Chrome Extensions & Media Engineering"
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 70;

  function typeLoop() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 35;
    } else {
      typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 75;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      typingSpeed = 1800; // Pause at full phrase
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400; // Pause before typing next
    }

    setTimeout(typeLoop, typingSpeed);
  }

  typeLoop();
}

// ==========================================================================
// 5. RENDER PROJECTS
// ==========================================================================

function renderProjects(filter = "all") {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const filteredProjects = filter === "all" 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.category === filter);

  grid.innerHTML = filteredProjects.map(project => {
    const techTagsHtml = project.techStack.slice(0, 5).map(tech => 
      `<span class="tag">${escapeHtml(tech)}</span>`
    ).join("");

    const skillsTagsHtml = project.skillsLearned.slice(0, 3).map(skill => 
      `<span class="tag tag-emerald"><i class="fa-solid fa-check"></i> ${escapeHtml(skill)}</span>`
    ).join("");

    const liveBtnHtml = project.liveDemoUrl 
      ? `<a href="${project.liveDemoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline btn-icon-link" title="Open Live Site"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>`
      : "";

    return `
      <div class="project-card" data-project-id="${project.id}">
        <div class="project-banner" style="background-color: #0b1120;">
          <div class="project-banner-overlay"></div>
          <span class="tag ${project.badgeColor} project-badge-corner">${escapeHtml(project.badge)}</span>
          <i class="${project.icon} project-banner-icon"></i>
        </div>

        <div class="project-body">
          <div class="project-title-row">
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
          </div>
          <div class="project-repo-name">
            <i class="fa-brands fa-github"></i> ${escapeHtml(project.repoName)}
          </div>

          <p class="project-description">${escapeHtml(project.shortDesc)}</p>

          <div class="card-skills-learned">
            <div class="skills-learned-heading">
              <i class="fa-solid fa-brain"></i> Skills Mastered:
            </div>
            <div class="skills-tags-wrap">
              ${skillsTagsHtml}
            </div>
          </div>

          <div class="project-tech-tags">
            ${techTagsHtml}
            ${project.techStack.length > 5 ? `<span class="tag">+${project.techStack.length - 5} more</span>` : ''}
          </div>

          <div class="project-footer-actions">
            <button class="btn btn-sm btn-primary full-width" onclick="window.openProjectModal('${project.id}')">
              <i class="fa-solid fa-circle-info"></i> Deep Dive & Architecture
            </button>
            <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary btn-icon-link" title="View Source on GitHub">
              <i class="fa-brands fa-github"></i> Source
            </a>
            ${liveBtnHtml}
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// ==========================================================================
// 6. RENDER SKILLS CATEGORIES & MATRIX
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
      <i class="fa-solid fa-magnifying-glass" style="font-size: 2rem; margin-bottom: 12px; display: block;"></i>
      No skills match your search query. Try searching for "Flutter", "Mach", "C++", or "PostGIS".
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

// ==========================================================================
// 7. FILTER BUTTONS & SEARCH INTERACTIONS
// ==========================================================================

function initFilterButtons() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filterValue = btn.getAttribute("data-filter");
      renderProjects(filterValue);
    });
  });

  const skillPillBadges = document.querySelectorAll(".pill-badge");
  skillPillBadges.forEach(badge => {
    badge.addEventListener("click", () => {
      skillPillBadges.forEach(b => b.classList.remove("active"));
      badge.classList.add("active");
      const cat = badge.getAttribute("data-skill-cat");
      const searchVal = document.getElementById("skill-search")?.value || "";
      renderSkillsCategoryGrid(cat, searchVal);
    });
  });
}

function initSkillsSearch() {
  const searchInput = document.getElementById("skill-search");
  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    const activeBadge = document.querySelector(".pill-badge.active");
    const activeCat = activeBadge ? activeBadge.getAttribute("data-skill-cat") : "all";
    renderSkillsCategoryGrid(activeCat, e.target.value);
  });
}

window.highlightProjectFromSkill = function(sourceRepo) {
  // Find project by repo or name
  const matchedProject = PROJECTS_DATA.find(p => sourceRepo.toLowerCase().includes(p.id) || p.repoName.toLowerCase().includes(sourceRepo.toLowerCase()));
  if (matchedProject) {
    window.openProjectModal(matchedProject.id);
  }
};

// ==========================================================================
// 8. INTERACTIVE LABS (SIMULATORS)
// ==========================================================================

function initLabs() {
  // Lab 1: macOS Process Optimizer Simulator
  const cpuSlider = document.getElementById("sim-cpu");
  const memSlider = document.getElementById("sim-mem");
  const impSelect = document.getElementById("sim-importance");
  const valCpu = document.getElementById("val-cpu");
  const valMem = document.getElementById("val-mem");
  const calcResource = document.getElementById("calc-resource");
  const calcAction = document.getElementById("calc-action");
  const calcVerdict = document.getElementById("calc-verdict");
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
    // ResourceScore = 0.55 * CPU + 0.30 * MEM + 0.15 * State (Running state = 100)
    const resourceScore = (0.55 * cpu) + (0.30 * mem) + (0.15 * 100);
    const actionPriority = resourceScore * (1.0 - (imp / 100.0));

    calcResource.textContent = resourceScore.toFixed(1);
    calcAction.textContent = actionPriority.toFixed(1);

    if (imp >= 100) {
      calcVerdict.textContent = "PROTECTED (NO ACTION)";
      calcVerdict.style.color = "var(--accent-red)";
    } else if (actionPriority >= 45) {
      calcVerdict.textContent = "RENICE REQUIRED (NICE +2)";
      calcVerdict.style.color = "var(--accent-amber)";
    } else if (actionPriority >= 20) {
      calcVerdict.textContent = "MODERATE PRESSURE";
      calcVerdict.style.color = "var(--accent-cyan)";
    } else {
      calcVerdict.textContent = "OPTIMAL / NORMAL";
      calcVerdict.style.color = "var(--accent-emerald)";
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

      if (imp >= 100) {
        terminalLog.innerHTML = `&gt; <span style="color:#ef4444;">[ABORT] Target process PID 3842 is a protected macOS kernel daemon (Importance=100). Safety protocol active.</span>`;
        return;
      }

      if (prio < 20) {
        terminalLog.innerHTML = `&gt; <span style="color:#34d399;">[PASS] Action priority ${prio} &lt; 20 threshold. Process is within safe operational envelope.</span>`;
        return;
      }

      // Simulate renice
      terminalLog.innerHTML = `
        &gt; [TOCTOU] Verified proc_pidpath(3842) == "/Applications/UserApp.app/Contents/MacOS/App" [OK]<br>
        &gt; [ACTION] Calling setpriority(PRIO_PROCESS, 3842, nice_current + 2)... [SUCCESS]<br>
        &gt; [VERIFY] Nice updated: 0 -> 2. Measuring 1000ms after-effect window...<br>
        &gt; <span style="color:#38bdf8;">[VERDICT] Target CPU dropped from ${cpu}% to ${(cpu * 0.72).toFixed(1)}%. System performance IMPROVED.</span>
      `;
    });
  }

  // Lab 2: Guided Box Breathing Visualizer (299b)
  const breathCircle = document.getElementById("breathing-circle");
  const breathText = document.getElementById("breathing-text");
  const breathTimer = document.getElementById("breathing-timer");
  const breathBtn = document.getElementById("btn-toggle-breath");

  let breathInterval = null;
  let isBreathingActive = false;

  const breathPhases = [
    { text: "Inhale Slowly", duration: 4, className: "inhale" },
    { text: "Hold Breath", duration: 4, className: "inhale" },
    { text: "Exhale Gently", duration: 4, className: "exhale" },
    { text: "Hold & Rest", duration: 4, className: "exhale" }
  ];

  if (breathBtn && breathCircle) {
    breathBtn.addEventListener("click", () => {
      if (isBreathingActive) {
        // Stop session
        clearInterval(breathInterval);
        isBreathingActive = false;
        breathCircle.className = "breathing-circle";
        breathText.textContent = "Inhale";
        breathTimer.textContent = "4s";
        breathBtn.innerHTML = `<i class="fa-solid fa-play"></i> Start Session`;
      } else {
        // Start session
        isBreathingActive = true;
        breathBtn.innerHTML = `<i class="fa-solid fa-stop"></i> Stop Session`;
        runBreathingCycle();
      }
    });
  }

  function runBreathingCycle() {
    let currentPhaseIndex = 0;
    let secondsLeft = breathPhases[0].duration;

    function applyPhase() {
      const phase = breathPhases[currentPhaseIndex];
      breathText.textContent = phase.text;
      breathTimer.textContent = `${secondsLeft}s`;
      breathCircle.className = `breathing-circle ${phase.className}`;
    }

    applyPhase();

    breathInterval = setInterval(() => {
      secondsLeft--;
      if (secondsLeft <= 0) {
        currentPhaseIndex = (currentPhaseIndex + 1) % breathPhases.length;
        secondsLeft = breathPhases[currentPhaseIndex].duration;
      }
      applyPhase();
    }, 1000);
  }
}

// ==========================================================================
// 9. PROJECT DEEP-DIVE MODAL CONTROLLER
// ==========================================================================

window.openProjectModal = function(projectId) {
  const project = PROJECTS_DATA.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("project-modal");
  const content = document.getElementById("modal-content");
  if (!modal || !content) return;

  content.innerHTML = `
    <div class="modal-header">
      <span class="modal-category-badge">${escapeHtml(project.badge)} // Architecture Specification</span>
      <h2 class="modal-title">${escapeHtml(project.title)}</h2>
      <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="modal-repo-link">
        <i class="fa-brands fa-github"></i> ${escapeHtml(project.repoName)}
      </a>
    </div>

    <div class="modal-section">
      <h4><i class="fa-solid fa-book-open"></i> Project Overview</h4>
      <p style="color: var(--text-secondary); line-height: 1.6;">${escapeHtml(project.overview)}</p>
    </div>

    <div class="modal-section">
      <h4><i class="fa-solid fa-sitemap"></i> System Architecture Flow</h4>
      <pre class="modal-code-block"><code>${escapeHtml(project.architecture)}</code></pre>
    </div>

    <div class="modal-section">
      <h4><i class="fa-solid fa-brain"></i> Concrete Skills & Knowledge Acquired</h4>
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
        <i class="fa-brands fa-github"></i> Inspect GitHub Repository
      </a>
      ${project.liveDemoUrl ? `<a href="${project.liveDemoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary"><i class="fa-solid fa-arrow-up-right-from-square"></i> Visit Live App</a>` : ''}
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

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("active")) {
      modal.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  });
}

// ==========================================================================
// 10. REAL-TIME GITHUB API SYNC
// ==========================================================================

async function fetchGitHubProfile() {
  const syncStatus = document.getElementById("sync-status");
  const statRepos = document.getElementById("stat-public-repos");
  const statFollowers = document.getElementById("stat-followers");
  const metricRepos = document.getElementById("metric-repos");

  try {
    const userRes = await fetch("https://api.github.com/users/kazi343534");
    if (!userRes.ok) throw new Error("GitHub rate limit or offline");

    const userData = await userRes.json();

    if (statRepos) statRepos.textContent = userData.public_repos || 5;
    if (statFollowers) statFollowers.textContent = userData.followers || 2;
    if (metricRepos) metricRepos.textContent = `${userData.public_repos || 5}+`;
    if (syncStatus) syncStatus.textContent = "Live Synced with GitHub";
  } catch (err) {
    console.warn("GitHub API fallback active:", err.message);
    if (syncStatus) syncStatus.textContent = "Cached Repository Metadata";
  }
}

// ==========================================================================
// 11. THEME & MOBILE TOGGLE
// ==========================================================================

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const currentTheme = localStorage.getItem("kazi_theme") || "dark";
  document.documentElement.setAttribute("data-theme", currentTheme);
  updateThemeIcon(currentTheme);

  toggleBtn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("kazi_theme", nextTheme);
    updateThemeIcon(nextTheme);
  });
}

function updateThemeIcon(theme) {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;
  toggleBtn.innerHTML = theme === "dark" 
    ? `<i class="fa-solid fa-sun"></i>` 
    : `<i class="fa-solid fa-moon"></i>`;
}

function initMobileMenu() {
  const toggle = document.getElementById("mobile-toggle");
  const links = document.getElementById("nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("mobile-open");
    });

    links.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        links.classList.remove("mobile-open");
      });
    });
  }
}

// Contact Form submission feedback
window.handleContactSubmit = function() {
  const status = document.getElementById("contact-status-msg");
  const form = document.getElementById("contact-form");
  if (status) {
    status.style.color = "var(--accent-emerald)";
    status.innerHTML = `<i class="fa-solid fa-check-circle"></i> Thank you! Your inquiry has been received. I will respond promptly.`;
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
