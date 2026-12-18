/* ==========================================================================
   PORTFOLIO INTERACTIVITY & RENDERING
   ========================================================================== */

(function () {
  const cfg = window.PORTFOLIO_CONFIG;
  if (!cfg) return;

  // Populate hero & metadata
  document.title = cfg.host;
  document.getElementById("nav-host").textContent = cfg.host;
  document.getElementById("ascii-banner").textContent = cfg.asciiBanner;
  document.getElementById("hero-name").textContent = cfg.name;
  document.getElementById("hero-role").textContent = cfg.role;
  document.getElementById("hero-bio").textContent = cfg.bio;
  document.getElementById("availability-badge").textContent = `● ${cfg.availability}`;
  document.getElementById("email-display").textContent = cfg.email;
  document.getElementById("footer-copy").textContent = `© ${new Date().getFullYear()} ${cfg.name} · Zero-build HTML/CSS/JS`;

  const resumeLink = document.getElementById("resume-link");
  if (cfg.resumeUrl && cfg.resumeUrl !== "#contact") {
    resumeLink.href = cfg.resumeUrl;
  } else {
    resumeLink.removeAttribute("target");
    resumeLink.href = "#contact";
  }

  // Boot log animation (respects reduced motion)
  const bootOutput = document.getElementById("boot-output");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  cfg.bootLogs.forEach((line, idx) => {
    const div = document.createElement("div");
    div.className = "boot-line";
    div.innerHTML = line.replace("[  OK  ]", '<span class="ok">[  OK  ]</span>');
    if (prefersReduced) {
      bootOutput.appendChild(div);
    } else {
      setTimeout(() => bootOutput.appendChild(div), idx * 140);
    }
  });

  // Theme & CRT toggles
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  const crtBtn = document.getElementById("crt-toggle");
  const crtLabel = document.getElementById("crt-label");

  function setTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    themeLabel.textContent = theme.toUpperCase();
    localStorage.setItem("portfolio-theme", theme);
  }

  function setCrt(state) {
    htmlEl.setAttribute("data-crt", state);
    crtLabel.textContent = state.toUpperCase();
    localStorage.setItem("portfolio-crt", state);
  }

  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "amber" || savedTheme === "phosphor") setTheme(savedTheme);

  const savedCrt = localStorage.getItem("portfolio-crt");
  if (savedCrt === "on" || savedCrt === "off") setCrt(savedCrt);

  themeBtn.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "phosphor" ? "amber" : "phosphor";
    setTheme(next);
  });

  crtBtn.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-crt") === "on" ? "off" : "on";
    setCrt(next);
  });

  // Render Projects + Tag Filters
  const projectsGrid = document.getElementById("projects-grid");
  const filterBar = document.getElementById("project-filters");
  const allTags = ["all", ...new Set(cfg.projects.flatMap((p) => p.tags))];
  let activeTag = "all";

  function renderFilters() {
    filterBar.innerHTML = "";
    allTags.forEach((tag) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn${tag === activeTag ? " active" : ""}`;
      btn.textContent = `--${tag}`;
      btn.addEventListener("click", () => {
        activeTag = tag;
        renderFilters();
        renderProjects();
      });
      filterBar.appendChild(btn);
    });
  }

  function renderProjects() {
    projectsGrid.innerHTML = "";
    const filtered = activeTag === "all"
      ? cfg.projects
      : cfg.projects.filter((p) => p.tags.includes(activeTag));

    filtered.forEach((proj) => {
      const card = document.createElement("article");
      card.className = "project-card";
      card.innerHTML = `
        <div>
          <div class="project-meta">
            <span class="project-id">[${proj.id}] ${proj.name}</span>
            <span>${proj.tags.join(" · ")}</span>
          </div>
          <h3 class="project-title">${proj.title}</h3>
          <p class="project-desc">${proj.description}</p>
        </div>
        <div>
          <div class="project-stack">
            ${proj.stack.map((s) => `<span class="tag">${s}</span>`).join("")}
          </div>
          <div class="project-links">
            ${proj.repo ? `<a href="${proj.repo}" target="_blank" rel="noopener noreferrer">git:repo ↗</a>` : ""}
            ${proj.live ? `<a href="${proj.live}" target="_blank" rel="noopener noreferrer">live:demo ↗</a>` : ""}
          </div>
        </div>
      `;
      projectsGrid.appendChild(card);
    });
  }

  renderFilters();
  renderProjects();

  // Render Skills
  const skillsGrid = document.getElementById("skills-grid");
  cfg.skills.forEach((group) => {
    const card = document.createElement("div");
    card.className = "skill-card";
    card.innerHTML = `
      <h3 class="skill-cat">"${group.category}": [</h3>
      <ul class="skill-list">
        ${group.items.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    `;
    skillsGrid.appendChild(card);
  });

  // Render Experience
  const expList = document.getElementById("experience-list");
  cfg.experience.forEach((item) => {
    const el = document.createElement("article");
    el.className = "commit-card";
    el.innerHTML = `
      <div class="commit-head">
        <span class="commit-hash">* ${item.hash}</span>
        <span class="commit-branch">(${item.branch})</span>
        <span class="commit-period">${item.period}</span>
      </div>
      <h3 class="commit-role">${item.role} <span class="commit-org">@ ${item.org}</span></h3>
      <p class="commit-summary">${item.summary}</p>
    `;
    expList.appendChild(el);
  });

  // Render Contact Links
  const contactLinks = document.getElementById("contact-links");
  cfg.socials.forEach((s) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="muted">${s.label}</span>
      <a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.handle} ↗</a>
    `;
    contactLinks.appendChild(li);
  });

  // Copy email button
  const copyBtn = document.getElementById("copy-email-btn");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(cfg.email);
      copyBtn.textContent = "COPIED!";
      setTimeout(() => { copyBtn.textContent = "COPY"; }, 1800);
    } catch {
      copyBtn.textContent = "ERR";
    }
  });

  // Contact form (mailto fallback + instant feedback)
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const message = document.getElementById("sender-message").value.trim();
    const subject = encodeURIComponent(`[Portfolio] Message from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    formStatus.textContent = ">> Opening mail client to transmit packet...";
    window.location.href = `mailto:${cfg.email}?subject=${subject}&body=${body}`;
    contactForm.reset();
  });

  // Interactive CLI
  const cliForm = document.getElementById("cli-form");
  const cliInput = document.getElementById("cli-input");
  const cliHistory = document.getElementById("cli-history");

  function appendCli(text, cls = "") {
    const div = document.createElement("div");
    div.className = `cli-line ${cls}`.trim();
    div.textContent = text;
    cliHistory.appendChild(div);
    cliHistory.scrollTop = cliHistory.scrollHeight;
  }

  const commands = {
    help: () => [
      "Available commands:",
      "  whoami          Show bio & status",
      "  ls projects     List featured projects",
      "  neofetch        System & stack summary",
      "  theme <mode>    Switch theme (phosphor | amber)",
      "  crt <on|off>    Toggle CRT scanlines",
      "  contact         Jump to contact section",
      "  clear           Clear terminal output"
    ].join("\n"),
    whoami: () => `${cfg.name} — ${cfg.role}\nLocation: ${cfg.location}\nStatus: ${cfg.availability}`,
    "ls projects": () => cfg.projects.map((p) => `[${p.id}] ${p.name.padEnd(14)} ${p.stack.join(", ")}`).join("\n"),
    neofetch: () => [
      `user:   ${cfg.handle}@portfolio`,
      `os:     Web / Zero-Build HTML5`,
      `shell:  vanilla-js`,
      `theme:  ${htmlEl.getAttribute("data-theme")}`,
      `stack:  ${cfg.skills.map((s) => s.items.slice(0, 3).join(", ")).join(" | ")}`
    ].join("\n"),
    contact: () => {
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
      return `Email: ${cfg.email} (scrolling to #contact...)`;
    }
  };

  cliForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = cliInput.value.trim();
    if (!raw) return;

    appendCli(`guest@portfolio:~$ ${raw}`, "accent");
    const cmd = raw.toLowerCase();

    if (cmd === "clear") {
      cliHistory.innerHTML = "";
    } else if (cmd === "theme amber" || cmd === "theme phosphor") {
      const mode = cmd.split(" ")[1];
      setTheme(mode);
      appendCli(`Theme switched to ${mode}.`);
    } else if (cmd === "crt on" || cmd === "crt off") {
      const mode = cmd.split(" ")[1];
      setCrt(mode);
      appendCli(`CRT scanlines ${mode}.`);
    } else if (commands[cmd]) {
      appendCli(commands[cmd]());
    } else {
      appendCli(`bash: ${raw}: command not found. Type "help".`, "muted");
    }

    cliInput.value = "";
  });
})();
