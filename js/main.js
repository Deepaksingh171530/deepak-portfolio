/* ==========================================================================
   Portfolio Interactive Logic (Vanilla JavaScript)
   Handles rendering from js/data.js, theme toggle, filters, modal, & form.
   ========================================================================== */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA || PORTFOLIO_DATA;

  // ---------- Utility: Escape HTML safely ----------
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // ---------- Toast Notification ----------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  // ---------- Theme Toggle (Light / Dark saved in localStorage) ----------
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("dk-portfolio-theme");

  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("dk-portfolio-theme", next);
  });

  // ---------- Mobile Menu ----------
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // ---------- Scroll Header Shadow, Progress Bar & Active Link ----------
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  function handleScroll() {
    const scrollTop = window.scrollY;
    siteHeader.classList.toggle("scrolled", scrollTop > 12);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    scrollProgress.style.width = pct + "%";

    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 120;
      if (scrollTop >= top) {
        currentId = sec.id;
      }
    });

    navItems.forEach((item) => {
      const href = item.getAttribute("href");
      item.classList.toggle("active", href === "#" + currentId);
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // ---------- Role Typing Rotator ----------
  const rotatorEl = document.getElementById("roleRotator");
  const roles = data.profile.roles;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReduced && roles.length > 1) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = false;

    function tick() {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        rotatorEl.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 65);
      } else {
        charIdx--;
        rotatorEl.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 35);
      }
    }

    setTimeout(() => {
      deleting = true;
      tick();
    }, 2000);
  }

  // ---------- Render About & Education ----------
  document.getElementById("aboutSummary").textContent = data.profile.summary;
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  // Keep all WhatsApp links synced with js/data.js
  if (data.profile.whatsapp) {
    const cleanNumber = data.profile.whatsapp.replace(/\D/g, "");
    const message = data.profile.whatsappMessage || "";
    const waUrl = `https://wa.me/${cleanNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
    document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
      el.setAttribute("href", waUrl);
    });
  }

  const softSkillsList = document.getElementById("softSkillsList");
  softSkillsList.innerHTML = data.softSkills
    .map((skill) => `<span class="pill">${escapeHtml(skill)}</span>`)
    .join("");

  const educationTimeline = document.getElementById("educationTimeline");
  educationTimeline.innerHTML = data.education
    .map(
      (edu) => `
      <div class="timeline-item">
        <span class="timeline-period">${escapeHtml(edu.period)}</span>
        <h4 class="timeline-title">${escapeHtml(edu.degree)}</h4>
        <p class="timeline-org">${escapeHtml(edu.institution)}</p>
        <span class="badge badge-blue">${escapeHtml(edu.score)}</span>
      </div>`
    )
    .join("");

  // ---------- Render Skills with Filter ----------
  const skillsGrid = document.getElementById("skillsGrid");

  function renderSkills(filter = "all") {
    const items =
      filter === "all"
        ? data.skills
        : data.skills.filter((group) => group.category === filter);

    skillsGrid.innerHTML = items
      .map(
        (group) => `
        <article class="card skill-card">
          <div class="skill-card-head">
            <h3>${escapeHtml(group.title)}</h3>
            <span class="skill-icon" aria-hidden="true">${escapeHtml(group.icon)}</span>
          </div>
          <p>${escapeHtml(group.description)}</p>
          <div class="pill-group">
            ${group.items.map((item) => `<span class="pill">${escapeHtml(item)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  // ---------- Render Projects with Filter & Modal ----------
  const projectsGrid = document.getElementById("projectsGrid");

  function renderProjects(filter = "all") {
    const items =
      filter === "all"
        ? data.projects
        : data.projects.filter((project) => project.category === filter);

    const cardsHtml = items
      .map((project, idx) => {
        const indexLabel = String(idx + 1).padStart(2, "0");
        return `
        <article class="card project-card">
          <div class="project-top">
            <span class="badge badge-blue">${escapeHtml(project.categoryLabel)}</span>
            <span class="project-index">${indexLabel}</span>
          </div>
          <h3>${escapeHtml(project.title)}</h3>
          <p>${escapeHtml(project.summary)}</p>
          <ul class="project-bullets">
            ${project.highlights
              .slice(0, 2)
              .map((line) => `<li>${escapeHtml(line)}</li>`)
              .join("")}
          </ul>
          <div class="pill-group">
            ${project.tech.map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="project-footer">
            <button type="button" class="btn btn-sm btn-outline" data-project-id="${escapeHtml(project.id)}">
              View Details
            </button>
            ${
              project.githubUrl
                ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-ghost">GitHub &nearr;</a>`
                : `<span class="badge badge-blue">VS Code Ready</span>`
            }
          </div>
        </article>`;
      })
      .join("");

    const hintCard = `
      <article class="card project-card-placeholder">
        <p style="margin: 0;">
          Want to showcase your next build? Add a new entry inside <code>js/data.js</code> under <code>projects</code> and it will appear here automatically.
        </p>
      </article>`;

    projectsGrid.innerHTML = cardsHtml + hintCard;

    projectsGrid.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.projectId));
    });
  }

  // ---------- Render Certifications with Filter ----------
  const certsGrid = document.getElementById("certsGrid");

  function renderCerts(filter = "all") {
    const items =
      filter === "all"
        ? data.certifications
        : data.certifications.filter((cert) => cert.tags.includes(filter));

    certsGrid.innerHTML = items
      .map(
        (cert) => `
        <article class="card cert-card">
          <div class="cert-badges">
            <span class="badge ${cert.badgeType === "gold" ? "badge-gold" : "badge-blue"}">${escapeHtml(cert.badge)}</span>
          </div>
          <h3>${escapeHtml(cert.title)}</h3>
          <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
          <p class="cert-focus">${escapeHtml(cert.focus)}</p>
        </article>`
      )
      .join("");
  }

  // ---------- Render Extra-Curricular Activities ----------
  const activitiesGrid = document.getElementById("activitiesGrid");
  activitiesGrid.innerHTML = data.activities
    .map(
      (act) => `
      <article class="card activity-card">
        <span class="badge badge-blue" style="align-self: flex-start;">${escapeHtml(act.tag)}</span>
        <h3>${escapeHtml(act.title)}</h3>
        <p>${escapeHtml(act.description)}</p>
      </article>`
    )
    .join("");

  // ---------- Filter Group Wiring ----------
  function setupFilters(containerId, renderFn) {
    const container = document.getElementById(containerId);
    const buttons = container.querySelectorAll(".filter-btn");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderFn(btn.dataset.filter);
      });
    });
  }

  setupFilters("skillFilters", renderSkills);
  setupFilters("projectFilters", renderProjects);
  setupFilters("certFilters", renderCerts);

  // Initial Renders
  renderSkills("all");
  renderProjects("all");
  renderCerts("all");

  // ---------- Project Details Modal ----------
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  let lastFocused = null;

  function openProjectModal(projectId) {
    const project = data.projects.find((p) => p.id === projectId);
    if (!project) return;

    lastFocused = document.activeElement;
    document.getElementById("modalCategory").textContent = project.categoryLabel;
    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalSummary").textContent = project.summary;
    document.getElementById("modalHighlights").innerHTML = project.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    document.getElementById("modalTech").innerHTML = project.tech
      .map((item) => `<span class="pill">${escapeHtml(item)}</span>`)
      .join("");

    const actions = [];
    if (project.liveUrl) {
      actions.push(
        `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Live Demo &nearr;</a>`
      );
    }
    if (project.githubUrl) {
      actions.push(
        `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Source Code &nearr;</a>`
      );
    }
    actions.push(
      `<button type="button" class="btn btn-ghost" id="modalDoneBtn">Close</button>`
    );

    const actionsEl = document.getElementById("modalActions");
    actionsEl.innerHTML = actions.join("");
    document.getElementById("modalDoneBtn").addEventListener("click", closeProjectModal);

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeProjectModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  modalClose.addEventListener("click", closeProjectModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeProjectModal();
    }
  });

  // ---------- Copy-to-Clipboard Buttons ----------
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      const label = btn.dataset.label || "Text";
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${label} copied to clipboard!`);
      } catch {
        // Fallback for restricted/non-HTTPS contexts
        const temp = document.createElement("textarea");
        temp.value = value;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showToast(`${label} copied to clipboard!`);
      }
    });
  });

  // ---------- Contact Form (opens pre-filled mailto draft) ----------
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const subject = document.getElementById("messageSubject").value.trim();
    const message = document.getElementById("messageBody").value.trim();

    if (!name || !email || !subject || !message) {
      formStatus.textContent = "Please fill in all fields before sending.";
      formStatus.classList.add("error");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      formStatus.textContent = "Please enter a valid email address.";
      formStatus.classList.add("error");
      return;
    }

    formStatus.classList.remove("error");
    formStatus.textContent = "Opening your email app with the drafted message…";

    const body = `Hi Deepak,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
    const mailtoUrl = `mailto:${encodeURIComponent(data.profile.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    showToast("Email draft prepared!");
    contactForm.reset();
  });

  // ---------- Scroll Reveal (IntersectionObserver) ----------
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
})();
