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

  // --- SVG Icons (Consistent 1.75 stroke weight, no emoji/unicode icons) ---
  const ICONS = {
    external: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M10 7h7v7"/></svg>`,
    check: `<svg class="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function highlightAuthor(authorsStr, targetName) {
    const escaped = escapeHtml(authorsStr);
    const target = escapeHtml(targetName);
    return escaped.replace(new RegExp(target, "g"), `<strong>${target}</strong>`);
  }

  // --- Theme Handling ---
  const themeBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (_) {}
    themeLabel.textContent = theme === "dark" ? "라이트" : "다크";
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

  // --- Render Profile ---
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.nameKo} (${p.nameEn}) — AI Research & Work Archive`;
    document.getElementById("brand-name").textContent = p.nameKo;
    document.getElementById("brand-en").textContent = p.nameEn;
    document.getElementById("hero-affiliation").textContent = `${p.affiliation} · ${p.role}`;
    document.getElementById("hero-headline").textContent = p.headline;
    document.getElementById("hero-bio").textContent = p.bio;

    document.getElementById("interest-list").innerHTML = p.researchInterests
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    document.getElementById("hero-ext-links").innerHTML = (p.links || [])
      .map(
        (lnk) =>
          `<a class="ext-link" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lnk.label)} ${ICONS.external}</a>`
      )
      .join("");

    document.getElementById("hero-archive-count").textContent =
      `프로젝트 ${data.projects.length}개 · 작업 일지 ${data.logs.length}건 (${p.startedAt}~)`;

    document.getElementById("footer-name").textContent = `${p.nameKo} (${p.nameEn})`;
    document.getElementById("footer-meta").textContent = `Updated ${data.logs[0]?.date || p.startedAt}`;
  }

  // --- Render Publications & Patents ---
  function renderResearch() {
    const pubList = document.getElementById("pub-list");
    pubList.innerHTML = data.publications
      .map(
        (pub) => `
        <article class="pub-item">
          <div class="pub-top">
            <div class="pub-badges">
              <span class="venue-pill">${escapeHtml(pub.venue)}</span>
              <span class="role-pill">${escapeHtml(pub.roleBadge)}</span>
            </div>
            <span class="mono tabular pub-date">${escapeHtml(pub.month)}</span>
          </div>
          <h3 class="pub-title">${escapeHtml(pub.title)}</h3>
          <p class="pub-authors">${highlightAuthor(pub.authors, data.profile.nameEn)}</p>
          <p class="pub-summary">${escapeHtml(pub.summary)}</p>
          <p class="pub-contrib"><strong>담당 역할:</strong> ${escapeHtml(pub.contribution)}</p>

          <div class="metrics-row">
            ${pub.metrics
              .map(
                (m) => `
                <div class="metric-box">
                  <span class="metric-label">${escapeHtml(m.label)}</span>
                  <span class="metric-val">${escapeHtml(m.value)}</span>
                  <span class="metric-note">${escapeHtml(m.note)}</span>
                </div>
              `
              )
              .join("")}
          </div>

          <div class="pub-footer">
            <div class="tag-row">
              ${pub.stack.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join("")}
            </div>
            <div class="link-row">
              ${(pub.links || [])
                .map(
                  (lnk) =>
                    `<a class="doc-link" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lnk.label)} ${ICONS.external}</a>`
                )
                .join("")}
            </div>
          </div>
        </article>
      `
      )
      .join("");

    const patent = data.patents[0];
    if (patent) {
      document.getElementById("patent-block").innerHTML = `
        <div>
          <p class="patent-title">특허 출원 · ${escapeHtml(patent.title)}</p>
          <p class="patent-meta">${highlightAuthor(patent.inventors, data.profile.nameEn)} · ${escapeHtml(patent.status)}</p>
        </div>
        <span class="patent-num">${escapeHtml(patent.number)}</span>
      `;
    }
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

  function statusChipClass(status) {
    if (status.includes("최우수") || status === "운영 중") return "status-chip accent";
    if (status === "진행 중") return "status-chip signal";
    return "status-chip";
  }

  function renderProjects() {
    const container = document.getElementById("project-list");
    const filtered =
      state.projectCategory === "전체"
        ? data.projects
        : data.projects.filter((p) => p.category === state.projectCategory);

    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state">해당 분류의 프로젝트가 아직 없습니다.</div>`;
      return;
    }

    container.innerHTML = filtered
      .map(
        (p) => `
        <article class="project-row">
          <div class="project-aside">
            <span class="project-period">${escapeHtml(p.period)}</span>
            <span class="project-org">${escapeHtml(p.organization)}</span>
            <span class="${statusChipClass(p.status)}">${escapeHtml(p.status)}</span>
          </div>
          <div class="project-main">
            <h3>${escapeHtml(p.title)}</h3>
            <p>${escapeHtml(p.summary)}</p>
            <ul class="highlight-list">
              ${p.highlights
                .map((h) => `<li><span class="bullet-dot" aria-hidden="true"></span><span>${escapeHtml(h)}</span></li>`)
                .join("")}
            </ul>
            <div class="tag-row">
              ${p.stack.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join("")}
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  // --- Render CV ---
  function renderCV() {
    const { education, awards, experience } = data.cv;

    document.getElementById("cv-education").innerHTML = education
      .map(
        (e) => `
        <div class="cv-row">
          <div class="cv-row-top">
            <span class="cv-title">${escapeHtml(e.degree)}</span>
            <span class="cv-period">${escapeHtml(e.period)}</span>
          </div>
          <div class="cv-org">${escapeHtml(e.school)}</div>
          <div class="cv-detail">${escapeHtml(e.detail)}</div>
        </div>
      `
      )
      .join("");

    document.getElementById("cv-experience").innerHTML = experience
      .map(
        (ex) => `
        <div class="cv-row">
          <div class="cv-row-top">
            <span class="cv-title">${escapeHtml(ex.role)}</span>
            <span class="cv-period">${escapeHtml(ex.period)}</span>
          </div>
          <div class="cv-org">${escapeHtml(ex.org)}</div>
          <div class="cv-detail">${escapeHtml(ex.detail)}</div>
        </div>
      `
      )
      .join("");

    document.getElementById("cv-awards").innerHTML = awards
      .map(
        (a) => `
        <div class="cv-row">
          <div class="cv-row-top">
            <span class="cv-title">${escapeHtml(a.title)}</span>
            <span class="cv-period">${escapeHtml(a.period)}</span>
          </div>
          <div class="cv-org">${escapeHtml(a.org)}</div>
        </div>
      `
      )
      .join("");
  }

  // --- Render Daily Work Logs ---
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

    timeline.innerHTML = filtered
      .map(
        (log) => `
        <article class="log-entry">
          <div class="log-meta-col">
            <time class="log-date" datetime="${escapeHtml(log.date)}">${escapeHtml(log.date)}</time>
            <span class="venue-pill">${escapeHtml(log.category)}</span>
          </div>
          <div class="log-card">
            <h3 class="log-title">${escapeHtml(log.title)}</h3>
            <p class="log-summary">${escapeHtml(log.summary)}</p>
            <ul class="done-list">
              ${(log.done || [])
                .map((d) => `<li>${ICONS.check}<span>${escapeHtml(d)}</span></li>`)
                .join("")}
            </ul>
            ${
              log.learned
                ? `<div class="learned-note"><strong>배운 점 · </strong>${escapeHtml(log.learned)}</div>`
                : ""
            }
            ${
              log.next
                ? `<p class="next-note"><strong>다음 단계:</strong> ${escapeHtml(log.next)}</p>`
                : ""
            }
            <div class="log-foot">
              <div class="tag-row">
                ${(log.tags || []).map((t) => `<span class="tag">#${escapeHtml(t)}</span>`).join("")}
              </div>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  document.getElementById("log-search").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderLogs();
  });

  // --- Init ---
  renderProfile();
  renderResearch();
  renderProjectFilters();
  renderProjects();
  renderCV();
  renderLogFilters();
  renderLogs();
})();
