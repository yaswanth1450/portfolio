/* ==========================================================================
   PORTFOLIO RENDERING & INTERACTIVITY
   ========================================================================== */

(function () {
  const cfg = window.PORTFOLIO_CONFIG;
  if (!cfg) return;

  // Populate Hero & Brand
  document.title = `${cfg.name} — Portfolio`;
  document.getElementById("brand-mark").textContent = cfg.monogram;
  document.getElementById("brand-name").textContent = cfg.shortName;
  document.getElementById("hero-name").textContent = cfg.name;
  document.getElementById("hero-role").textContent = cfg.role;
  document.getElementById("hero-bio").textContent = cfg.bio;
  document.getElementById("github-hero-link").href = cfg.githubUrl;
  document.getElementById("email-display").textContent = cfg.email;
  document.getElementById("footer-copy").textContent = `© ${new Date().getFullYear()} ${cfg.name}`;

  const availabilityEl = document.getElementById("availability-badge");
  const availSpan = availabilityEl.querySelector("span:last-child");
  if (availSpan) availSpan.textContent = cfg.availability;

  const heroImg = document.getElementById("hero-image");
  if (heroImg && cfg.heroImage) {
    heroImg.src = cfg.heroImage;
  }

  // Render Hero Highlights
  const highlightsEl = document.getElementById("hero-highlights");
  cfg.highlights.forEach((h) => {
    const item = document.createElement("div");
    item.className = "highlight-item";
    item.innerHTML = `
      <span class="highlight-value">${h.value}</span>
      <span class="highlight-label">${h.label}</span>
    `;
    highlightsEl.appendChild(item);
  });

  // Theme Toggle (Dark / Light)
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");

  function setTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    if (theme === "light") {
      themeIcon.textContent = "☾";
      themeLabel.textContent = "Dark";
    } else {
      themeIcon.textContent = "☀";
      themeLabel.textContent = "Light";
    }
    localStorage.setItem("portfolio-theme", theme);
  }

  const savedTheme = localStorage.getItem("portfolio-theme");
  setTheme(savedTheme === "light" ? "light" : "dark");

  themeBtn.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next);
  });

  // Mobile Menu Toggle
  const menuBtn = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  menuBtn.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Render Projects + Tag Filters
  const projectsGrid = document.getElementById("projects-grid");
  const filterBar = document.getElementById("project-filters");
  const tagLabels = {
    all: "All",
    "ai-ml": "AI / ML",
    python: "Python",
    django: "Django",
    web: "Web"
  };
  const allTags = ["all", ...new Set(cfg.projects.flatMap((p) => p.tags))];
  let activeTag = "all";

  function renderFilters() {
    filterBar.innerHTML = "";
    allTags.forEach((tag) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn${tag === activeTag ? " active" : ""}`;
      btn.textContent = tagLabels[tag] || tag;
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
        <div class="project-media">
          <img src="${proj.image}" alt="${proj.imageAlt}" class="project-image" loading="lazy" />
        </div>
        <div class="project-body">
          <div class="project-meta">
            <span>${proj.category}</span>
            <span>#${proj.id}</span>
          </div>
          <h3 class="project-title">${proj.title}</h3>
          <p class="project-desc">${proj.description}</p>
          <div class="project-metrics">
            ${proj.metrics.map((m) => `<span class="metric-badge">${m}</span>`).join("")}
          </div>
          <div class="project-footer">
            <div class="project-stack">
              ${proj.stack.map((s) => `<span class="tag">${s}</span>`).join("")}
            </div>
            <div class="project-links">
              ${proj.repo ? `<a href="${proj.repo}" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>` : ""}
              ${proj.paper ? `<a href="${proj.paper}" target="_blank" rel="noopener noreferrer">IEEE Paper ↗</a>` : ""}
            </div>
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
      <h3 class="skill-cat">${group.category}</h3>
      <div class="skill-pills">
        ${group.items.map((item) => `<span class="skill-pill">${item}</span>`).join("")}
      </div>
    `;
    skillsGrid.appendChild(card);
  });

  // Render Experience
  const expList = document.getElementById("experience-list");
  cfg.experience.forEach((item) => {
    const el = document.createElement("article");
    el.className = "timeline-card";
    el.innerHTML = `
      <div class="timeline-top">
        <span class="timeline-badge">${item.type}</span>
        <span class="timeline-period">${item.period}</span>
      </div>
      <h4 class="timeline-role">${item.role}</h4>
      <p class="timeline-org">${item.org}</p>
      <ul class="timeline-list">
        ${item.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
    `;
    expList.appendChild(el);
  });

  // Render Education
  const eduList = document.getElementById("education-list");
  cfg.education.forEach((edu) => {
    const el = document.createElement("article");
    el.className = "timeline-card";
    el.innerHTML = `
      <div class="timeline-top">
        <span class="timeline-badge">Degree</span>
        <span class="timeline-period">${edu.period}</span>
      </div>
      <h4 class="timeline-role">${edu.degree}</h4>
      <p class="timeline-org">${edu.field}</p>
      <span class="edu-score">${edu.score}</span>
    `;
    eduList.appendChild(el);
  });

  // Render Achievements
  const achievementsGrid = document.getElementById("achievements-grid");
  cfg.achievements.forEach((ach) => {
    const card = document.createElement("article");
    card.className = "achievement-card";
    card.innerHTML = `
      <span class="achievement-badge">${ach.badge}</span>
      <h3 class="achievement-title">${ach.title}</h3>
      <p class="achievement-desc">${ach.description}</p>
      <div class="achievement-foot">
        ${
          ach.linkUrl
            ? `<a href="${ach.linkUrl}" target="_blank" rel="noopener noreferrer">${ach.linkLabel} ↗</a>`
            : `<span class="edu-score">${ach.linkLabel}</span>`
        }
      </div>
    `;
    achievementsGrid.appendChild(card);
  });

  // Render Contact Links
  const contactLinks = document.getElementById("contact-links");
  cfg.socials.forEach((s) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="contact-label">${s.label}</span>
      <a href="${s.url}" target="${s.url.startsWith("http") ? "_blank" : "_self"}" rel="noopener noreferrer">${s.handle}</a>
    `;
    contactLinks.appendChild(li);
  });

  // Copy Email Button
  const copyBtn = document.getElementById("copy-email-btn");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(cfg.email);
      copyBtn.textContent = "Copied!";
      setTimeout(() => { copyBtn.textContent = "Copy"; }, 1800);
    } catch {
      copyBtn.textContent = "Error";
    }
  });

  // Contact Form (mailto)
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const message = document.getElementById("sender-message").value.trim();
    const subject = encodeURIComponent(`[Portfolio] Message from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    formStatus.textContent = "Opening your mail client to send the message...";
    window.location.href = `mailto:${cfg.email}?subject=${subject}&body=${body}`;
    contactForm.reset();
  });
})();
