/* ==========================================================================
   PORTFOLIO CONFIGURATION
   Edit this file to customize your personal details, projects, skills,
   experience, and social links. No build step required.
   ========================================================================== */

window.PORTFOLIO_CONFIG = {
  handle: "yaswanth",
  host: "yaswanth@portfolio:~",
  name: "Yaswanth Lebaku",
  role: "Full-Stack Software Engineer & Systems Builder",
  availability: "AVAILABLE FOR WORK",
  bio: "I build fast, resilient web applications, developer tools, and distributed backends. Passionate about clean architecture, terminal-first workflows, and shipping products that feel effortless.",
  email: "yaswanthlebaku@gmail.com",
  location: "India (UTC+5:30)",
  resumeUrl: "#contact",

  asciiBanner: [
    " __   __                                  _   _     ",
    " \\ \\ / /_ _ _____      ____ _ _ __ | |_| |__  ",
    "  \\ V / _` / __\\ \\ /\\ / / _` | '_ \\| __| '_ \\ ",
    "   | | (_| \\__ \\\\ V  V / (_| | | | | |_| | | |",
    "   |_|\\__,_|___/ \\_/\\_/ \\__,_|_| |_|\\__|_| |_|"
  ].join("\n"),

  bootLogs: [
    "[  OK  ] Mounted /home/yaswanth/projects",
    "[  OK  ] Loaded kernel module: clean-architecture.ko",
    "[  OK  ] Connected to phosphor display driver (60Hz)",
    "[ INFO ] Ready. Scroll down or use the interactive shell below."
  ],

  socials: [
    { label: "GitHub", handle: "@yaswanth1450", url: "https://github.com/yaswanth1450" },
    { label: "LinkedIn", handle: "in/yaswanth", url: "https://linkedin.com" },
    { label: "X / Twitter", handle: "@yaswanth", url: "https://x.com" }
  ],

  projects: [
    {
      id: "01",
      name: "term-ops",
      title: "TermOps CLI",
      description: "Lightweight terminal dashboard for monitoring Docker containers, system vitals, and live log streams over SSH with zero external runtime dependencies.",
      tags: ["systems", "cli"],
      stack: ["Go", "Bubbletea", "Docker API"],
      repo: "https://github.com/yaswanth1450",
      live: ""
    },
    {
      id: "02",
      name: "pulse-kv",
      title: "PulseKV Engine",
      description: "Embedded log-structured merge-tree (LSM) key-value store implementing write-ahead logging, compaction, and an HTTP/RESP-compatible query layer.",
      tags: ["systems", "backend"],
      stack: ["Rust", "Tokio", "LSM-Tree"],
      repo: "https://github.com/yaswanth1450",
      live: ""
    },
    {
      id: "03",
      name: "synth-notes",
      title: "SynthNotes",
      description: "Local-first markdown knowledge graph with instant fuzzy search, bi-directional backlinks, and keyboard-centric Vim navigation.",
      tags: ["web", "frontend"],
      stack: ["TypeScript", "IndexedDB", "WebWorkers"],
      repo: "https://github.com/yaswanth1450",
      live: "https://github.com/yaswanth1450"
    },
    {
      id: "04",
      name: "edge-relay",
      title: "EdgeRelay",
      description: "Low-latency webhook router and request inspector with automatic retries, HMAC signature verification, and real-time payload replay.",
      tags: ["web", "backend"],
      stack: ["Node.js", "PostgreSQL", "Redis"],
      repo: "https://github.com/yaswanth1450",
      live: "https://github.com/yaswanth1450"
    }
  ],

  skills: [
    {
      category: "languages",
      items: ["TypeScript", "JavaScript", "Python", "Go", "Rust", "SQL", "Bash"]
    },
    {
      category: "frontend",
      items: ["HTML5 / CSS3", "React", "Next.js", "WebSockets", "Canvas / WebGL"]
    },
    {
      category: "backend",
      items: ["Node.js", "PostgreSQL", "Redis", "REST & GraphQL", "gRPC"]
    },
    {
      category: "infra_tools",
      items: ["Docker", "Linux", "Git / GitHub", "Vercel", "CI/CD", "Nginx"]
    }
  ],

  experience: [
    {
      hash: "a94f2c1",
      branch: "HEAD -> main",
      period: "2025 — PRESENT",
      role: "Software Engineer",
      org: "Independent / Open Source",
      summary: "Designing full-stack web apps, developer tooling, and high-throughput backend services with a focus on performance and simplicity."
    },
    {
      hash: "7d31e08",
      branch: "tag: v2.0",
      period: "2023 — 2025",
      role: "Full-Stack Developer",
      org: "Product & Cloud Engineering",
      summary: "Built customer-facing dashboards, automated deployment pipelines, and reduced API p95 latency across core services."
    },
    {
      hash: "3c10b94",
      branch: "tag: v1.0",
      period: "2021 — 2023",
      role: "B.Tech / Computer Science",
      org: "University",
      summary: "Focused on data structures, operating systems, computer networks, and distributed computing."
    }
  ]
};
