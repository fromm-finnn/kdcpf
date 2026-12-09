(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA를 불러오지 못했습니다.");
    return;
  }

  const state = {
    projectCategory: "전체",
    logCategory: "전체",
    searchQuery: ""
  };

  // --- Theme Handling ---
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (_) {}
    if (theme === "dark") {
      themeIcon.textContent = "☀";
      themeLabel.textContent = "라이트";
    } else {
      themeIcon.textContent = "☾";
      themeLabel.textContent = "다크";
    }
  }

  const savedTheme = (() => {
    try {
      return localStorage.getItem("portfolio-theme");
    } catch (_) {
      return null;
    }
  })();
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  themeBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // --- Helper ---
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function statusClass(status) {
    return status === "운영 중" || status === "완료" ? "status-active" : "status-wip";
  }

  // --- Render Profile ---
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.displayName} · 포트폴리오 & 데일리 작업 일지`;
    document.getElementById("brand-name").textContent = `${p.displayName} · archive`;
    document.getElementById("status-badge").textContent = p.statusBadge;
    document.getElementById("hero-headline").textContent = p.headline;
    document.getElementById("hero-bio").textContent = p.bio;

    document.getElementById("focus-list").innerHTML = p.focusAreas
      .map((item) => `<span class="focus-chip">${escapeHtml(item)}</span>`)
      .join("");

    document.getElementById("external-links").innerHTML = (p.links || [])
      .map(
        (link) =>
          `<a class="ext-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} ↗</a>`
      )
      .join("");

    document.getElementById("stat-projects").textContent = `${data.projects.length}개`;
    document.getElementById("stat-logs").textContent = `${data.logs.length}건`;
    document.getElementById("stat-started").textContent = p.startedAt;
    document.getElementById("footer-copy").textContent = `© ${new Date().getFullYear()} ${p.displayName}. Every day counts.`;
  }

  // --- Render Projects ---
  function renderProjectFilters() {
    const categories = ["전체", ...new Set(data.projects.map((p) => p.category))];
    const container = document.getElementById("project-filters");
    container.innerHTML = categories
      .map(
        (cat) =>
          `<button type="button" class="filter-btn ${state.projectCategory === cat ? "active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )
      .join("");

    container.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.projectCategory = btn.dataset.cat;
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const filtered =
      state.projectCategory === "전체"
        ? data.projects
        : data.projects.filter((p) => p.category === state.projectCategory);

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state">해당 카테고리의 프로젝트가 아직 없습니다.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (p) => `
        <button type="button" class="project-card" data-project-id="${escapeHtml(p.id)}">
          <div class="card-top">
            <span class="category-tag">${escapeHtml(p.category)}</span>
            <span class="status-badge ${statusClass(p.status)}">${escapeHtml(p.status)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(p.title)}</h3>
          <p class="project-sub">${escapeHtml(p.subtitle)}</p>
          <p class="project-summary">${escapeHtml(p.summary)}</p>
          <div class="tag-row">
            ${p.stack.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join("")}
          </div>
          <div class="card-footer">
            <span class="mono">${escapeHtml(p.period)}</span>
            <span class="card-cta">자세히 보기 →</span>
          </div>
        </button>
      `
      )
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", () => openProjectModal(card.dataset.projectId));
    });
  }

  // --- Render Logs ---
  function renderLogFilters() {
    const categories = ["전체", ...new Set(data.logs.map((l) => l.category))];
    const container = document.getElementById("log-filters");
    container.innerHTML = categories
      .map(
        (cat) =>
          `<button type="button" class="filter-btn ${state.logCategory === cat ? "active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )
      .join("");

    container.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.logCategory = btn.dataset.cat;
        renderLogFilters();
        renderLogs();
      });
    });
  }

  function renderLogs() {
    const timeline = document.getElementById("log-timeline");
    const q = state.searchQuery.trim().toLowerCase();

    const filtered = data.logs.filter((log) => {
      const catOk = state.logCategory === "전체" || log.category === state.logCategory;
      if (!catOk) return false;
      if (!q) return true;
      const hay = [
        log.date,
        log.title,
        log.summary,
        log.category,
        ...(log.done || []),
        log.learned || "",
        log.next || "",
        ...(log.tags || [])
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      timeline.innerHTML = `<div class="empty-state">조건에 맞는 작업 일지가 없습니다. 검색어나 필터를 초기화해보세요.</div>`;
      return;
    }

    const projectMap = Object.fromEntries(data.projects.map((p) => [p.id, p]));

    timeline.innerHTML = filtered
      .map((log) => {
        const linkedProject = log.projectId ? projectMap[log.projectId] : null;
        return `
        <article class="log-entry">
          <div class="log-date-col">
            <time class="log-date" datetime="${escapeHtml(log.date)}">${escapeHtml(log.date)}</time>
            <span class="category-tag">${escapeHtml(log.category)}</span>
          </div>
          <div class="log-card">
            <h3 class="log-title">${escapeHtml(log.title)}</h3>
            <p class="log-summary">${escapeHtml(log.summary)}</p>

            ${
              log.done && log.done.length
                ? `
              <p class="log-block-title">오늘 한 일</p>
              <ul class="done-list">
                ${log.done.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            `
                : ""
            }

            ${
              log.learned
                ? `<div class="learned-box"><strong>배운 점 · </strong>${escapeHtml(log.learned)}</div>`
                : ""
            }

            ${
              log.next
                ? `<p class="next-line"><strong>다음 할 일:</strong> ${escapeHtml(log.next)}</p>`
                : ""
            }

            <div class="log-footer">
              <div class="tag-row">
                ${(log.tags || []).map((t) => `<span class="tag">#${escapeHtml(t)}</span>`).join("")}
              </div>
              ${
                linkedProject
                  ? `<button type="button" class="project-link-btn" data-open-project="${escapeHtml(linkedProject.id)}">프로젝트 보기: ${escapeHtml(linkedProject.title)} →</button>`
                  : ""
              }
            </div>
          </div>
        </article>
      `;
      })
      .join("");

    timeline.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.openProject));
    });
  }

  // --- Search Input ---
  document.getElementById("log-search").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderLogs();
  });

  // --- Project Modal ---
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");

  function openProjectModal(projectId) {
    const project = data.projects.find((p) => p.id === projectId);
    if (!project) return;

    document.getElementById("modal-meta").innerHTML = `
      <span class="category-tag">${escapeHtml(project.category)}</span>
      <span class="status-badge ${statusClass(project.status)}">${escapeHtml(project.status)}</span>
      <span class="mono" style="font-size:12px;color:var(--text-muted)">${escapeHtml(project.period)}</span>
    `;
    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-subtitle").textContent = project.subtitle;
    document.getElementById("modal-summary").textContent = project.summary;

    document.getElementById("modal-highlights").innerHTML = (project.highlights || [])
      .map((h) => `<li>${escapeHtml(h)}</li>`)
      .join("");

    document.getElementById("modal-stack").innerHTML = (project.stack || [])
      .map((s) => `<span class="tag">${escapeHtml(s)}</span>`)
      .join("");

    const related = data.logs.filter((l) => l.projectId === project.id);
    const relatedWrap = document.getElementById("modal-related-wrap");
    if (related.length > 0) {
      relatedWrap.hidden = false;
      document.getElementById("modal-related-logs").innerHTML = related
        .map(
          (l) => `
          <div class="related-log-item">
            <span>${escapeHtml(l.title)}</span>
            <span class="mono" style="color:var(--text-muted);white-space:nowrap">${escapeHtml(l.date)}</span>
          </div>
        `
        )
        .join("");
    } else {
      relatedWrap.hidden = true;
    }

    document.getElementById("modal-links").innerHTML = (project.links || [])
      .map(
        (lnk) =>
          `<a class="btn btn-secondary" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lnk.label)} ↗</a>`
      )
      .join("");

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeProjectModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeProjectModal();
  });

  // --- Init ---
  renderProfile();
  renderProjectFilters();
  renderProjects();
  renderLogFilters();
  renderLogs();
})();
