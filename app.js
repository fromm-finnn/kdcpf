(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA를 불러오지 못했습니다. data/portfolio-data.js 경로를 확인하세요.");
    return;
  }

  const ALL = "전체";
  const state = {
    projectCategory: ALL,
    logCategory: ALL,
    searchQuery: ""
  };

  const $ = (id) => document.getElementById(id);

  // --- SVG icons: one stroke family, no emoji/unicode glyphs ---
  const svg = (cls, body, sw = "1.75") =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  const ICONS = {
    external: svg("icon", `<path d="M7 17L17 7M9 7h8v8"/>`),
    check: svg("check-icon", `<polyline points="20 6 9 17 4 12"/>`, "2"),
    next: svg("icon", `<path d="M5 12h14M13 6l6 6-6 6"/>`)
  };

  // --- Helpers ---
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function highlightAuthor(authorsStr, targetName) {
    const escaped = escapeHtml(authorsStr);
    const target = escapeHtml(targetName);
    return escaped.split(target).join(`<strong>${target}</strong>`);
  }

  // Escape text, then wrap case-insensitive matches of the search query in <mark>.
  function markText(text) {
    const raw = String(text ?? "");
    const q = state.searchQuery.trim();
    if (!q) return escapeHtml(raw);
    const lower = raw.toLowerCase();
    const needle = q.toLowerCase();
    let out = "";
    let i = 0;
    let hit;
    while ((hit = lower.indexOf(needle, i)) !== -1) {
      out += escapeHtml(raw.slice(i, hit)) + `<mark>${escapeHtml(raw.slice(hit, hit + needle.length))}</mark>`;
      i = hit + needle.length;
    }
    return out + escapeHtml(raw.slice(i));
  }

  function linkHtml(lnk) {
    return `<a class="text-link" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lnk.label)}${ICONS.external}<span class="visually-hidden"> (새 창)</span></a>`;
  }

  // Log tags are searchable (highlighted); research/project tags are plain.
  function tagsHtml(list, { prefix = "", searchable = false } = {}) {
    return (list || [])
      .map((t) => `<span class="tag">${prefix}${searchable ? markText(t) : escapeHtml(t)}</span>`)
      .join("");
  }

  function parseLocalDate(iso) {
    const [y, m, d] = String(iso).split("-").map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }
  const WEEKDAYS = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];

  // --- Theme ---
  const root = document.documentElement;
  const themeBtn = $("theme-toggle");
  const themeLabel = $("theme-label");

  function readSavedTheme() {
    try { return localStorage.getItem("portfolio-theme"); } catch (_) { return null; }
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) {
      try { localStorage.setItem("portfolio-theme", theme); } catch (_) {}
    }
    const next = theme === "dark" ? "라이트" : "다크";
    themeLabel.textContent = next;
    themeBtn.setAttribute("aria-label", `${next} 모드로 전환`);
  }

  const mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  applyTheme(readSavedTheme() || (mq && mq.matches ? "dark" : "light"), false);

  themeBtn.addEventListener("click", () => {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
  });
  if (mq && mq.addEventListener) {
    mq.addEventListener("change", (e) => {
      if (!readSavedTheme()) applyTheme(e.matches ? "dark" : "light", false);
    });
  }

  // --- Profile / Hero ---
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.nameKo} (${p.nameEn}) — AI Research & Work Archive`;
    $("brand-name").textContent = p.nameKo;
    $("brand-en").textContent = p.nameEn;
    $("hero-headline").textContent = p.headline;
    $("hero-name").innerHTML = `${escapeHtml(p.nameKo)}<em>${escapeHtml(p.nameEn)}</em>`;
    $("hero-affiliation").textContent = p.affiliation;
    $("hero-role").textContent = p.role;
    $("hero-bio").textContent = p.bio;

    $("interest-list").innerHTML = p.researchInterests.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    $("hero-ext-links").innerHTML = (p.links || []).map(linkHtml).join("");

    const lead = data.publications.find((pub) => pub.roleBadge === "제1저자") || data.publications[0];
    const rows = [];
    if (lead) {
      rows.push(["최근 제1저자", `${lead.title.split(":")[0]} · ${lead.venue}`]);
    }
    rows.push(["연구 성과", `학회 논문 ${data.publications.length}편 · 특허 출원 ${data.patents.length}건`]);
    rows.push(["작업 아카이브", `프로젝트 ${data.projects.length} · 작업 일지 ${data.logs.length}건 (${p.startedAt} ~)`]);
    $("figure-meta").innerHTML = rows
      .map(([k, v]) => `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`)
      .join("");

    $("footer-name").textContent = `${p.nameKo} (${p.nameEn})`;
    $("footer-meta").textContent = `Last updated ${data.logs[0]?.date || p.startedAt}`;
  }

  // Degree ticks on the outer polar ring — the figure's measuring scale.
  function renderPolarTicks() {
    const g = $("polar-ticks");
    if (!g) return;
    const NS = "http://www.w3.org/2000/svg";
    for (let deg = 0; deg < 360; deg += 15) {
      const major = deg % 90 === 0;
      const rad = (deg * Math.PI) / 180;
      const r1 = major ? 140 : 146;
      const r2 = 152;
      const line = document.createElementNS(NS, "line");
      line.setAttribute("x1", (r1 * Math.cos(rad)).toFixed(2));
      line.setAttribute("y1", (-r1 * Math.sin(rad)).toFixed(2));
      line.setAttribute("x2", (r2 * Math.cos(rad)).toFixed(2));
      line.setAttribute("y2", (-r2 * Math.sin(rad)).toFixed(2));
      line.setAttribute("class", major ? "tick tick-major" : "tick");
      g.appendChild(line);
    }
  }

  // --- Research ---
  function renderResearch() {
    const me = data.profile.nameEn;
    $("pub-list").innerHTML = data.publications
      .map(
        (pub) => `
        <li class="pub" id="${escapeHtml(pub.id)}">
          <article aria-labelledby="${escapeHtml(pub.id)}-title">
            <h3 class="pub-title" id="${escapeHtml(pub.id)}-title">${escapeHtml(pub.title)}</h3>
            <div class="pub-cite">
              <div>${highlightAuthor(pub.authors, me)}</div>
              <div class="pub-venue-line">
                <span class="pub-venue">${escapeHtml(pub.venue)}</span>
                <span class="pub-month">${escapeHtml(pub.month)}</span>
                <span class="pub-role">${escapeHtml(pub.roleBadge)}</span>
              </div>
            </div>
            <p class="pub-summary">${escapeHtml(pub.summary)}</p>
            <dl class="pub-metrics">
              ${pub.metrics
                .map(
                  (m) => `
                <div class="metric">
                  <dt>${escapeHtml(m.label)}</dt>
                  <dd>
                    <span class="metric-val">${escapeHtml(m.value)}</span>
                    <span class="metric-note">${escapeHtml(m.note)}</span>
                  </dd>
                </div>`
                )
                .join("")}
            </dl>
            <p class="pub-contrib"><span class="inline-label">담당 역할</span>${escapeHtml(pub.contribution)}</p>
            <div class="pub-foot">
              <div class="tag-row">${tagsHtml(pub.stack)}</div>
              <div class="link-row">${(pub.links || []).map(linkHtml).join("")}</div>
            </div>
          </article>
        </li>`
      )
      .join("");

    const patents = data.patents || [];
    const block = $("patent-block");
    if (!patents.length) {
      block.hidden = true;
      return;
    }
    block.innerHTML = `
      <h3 class="group-head">특허 출원</h3>
      ${patents
        .map(
          (pt) => `
        <div class="patent-body">
          <div>
            <p class="patent-title">${escapeHtml(pt.title)}</p>
            <p class="patent-meta">${highlightAuthor(pt.inventors, me)}</p>
          </div>
          <div>
            <span class="patent-num">${escapeHtml(pt.number)}</span>
            <span class="patent-status">${escapeHtml(pt.status)}</span>
          </div>
        </div>`
        )
        .join("")}`;
  }

  // --- Filters (rendered once; state is reflected via aria-pressed so focus is never lost) ---
  function setupFilter(containerId, items, getCat, stateKey, onChange) {
    const container = $(containerId);
    const counts = items.reduce((acc, it) => {
      const c = getCat(it);
      acc[c] = (acc[c] || 0) + 1;
      return acc;
    }, {});
    const cats = [ALL, ...Object.keys(counts)];
    container.innerHTML = cats
      .map(
        (cat) => `
        <button type="button" class="filter-btn" data-cat="${escapeHtml(cat)}" aria-pressed="${state[stateKey] === cat}">
          <span class="f-label">${escapeHtml(cat)}</span>
          <span class="f-count">${cat === ALL ? items.length : counts[cat]}</span>
        </button>`
      )
      .join("");

    container.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      state[stateKey] = btn.dataset.cat;
      syncFilter(containerId, stateKey);
      onChange();
    });
  }

  function syncFilter(containerId, stateKey) {
    $(containerId)
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === state[stateKey])));
  }

  // --- Projects ---
  function statusClass(status) {
    if (status.includes("최우수")) return "status status-award";
    if (status === "진행 중" || status === "운영 중") return "status status-live";
    return "status";
  }

  function renderProjects() {
    const container = $("project-list");
    const list =
      state.projectCategory === ALL
        ? data.projects
        : data.projects.filter((p) => p.category === state.projectCategory);

    if (!list.length) {
      container.innerHTML = `<div class="empty-state"><p>이 분류에는 아직 프로젝트가 없습니다.</p></div>`;
      return;
    }

    container.innerHTML = list
      .map(
        (p) => `
        <article class="project" id="${escapeHtml(p.id)}">
          <div class="project-meta">
            <span class="project-period">${escapeHtml(p.period)}</span>
            <span class="project-org">${escapeHtml(p.organization)}</span>
            <span class="${statusClass(p.status)}">${escapeHtml(p.status)}</span>
          </div>
          <div>
            <h3>${escapeHtml(p.title)}</h3>
            <p class="project-cat">${escapeHtml(p.category)}</p>
            <p class="project-summary">${escapeHtml(p.summary)}</p>
            <ul class="highlight-list">
              ${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
            <div class="tag-row">${tagsHtml(p.stack)}</div>
          </div>
        </article>`
      )
      .join("");
  }

  // --- CV ---
  function cvRow(period, title, org, detail) {
    return `
      <div class="cv-row">
        <span class="cv-period">${escapeHtml(period)}</span>
        <div>
          <span class="cv-title">${escapeHtml(title)}</span>
          <span class="cv-org">${escapeHtml(org)}</span>
          ${detail ? `<span class="cv-detail">${escapeHtml(detail)}</span>` : ""}
        </div>
      </div>`;
  }

  function renderCV() {
    const { education, awards, experience } = data.cv;
    $("cv-education").innerHTML = education.map((e) => cvRow(e.period, e.degree, e.school, e.detail)).join("");
    $("cv-awards").innerHTML = awards.map((a) => cvRow(a.period, a.title, a.org)).join("");
    $("cv-experience").innerHTML = experience.map((x) => cvRow(x.period, x.role, x.org, x.detail)).join("");
  }

  // --- Daily logs ---
  function logMatches(log) {
    if (state.logCategory !== ALL && log.category !== state.logCategory) return false;
    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return true;
    return [log.date, log.title, log.summary, log.category, ...(log.done || []), log.learned, log.next, ...(log.tags || [])]
      .join(" ")
      .toLowerCase()
      .includes(q);
  }

  function entryHtml(log) {
    return `
      <li class="entry" id="${escapeHtml(log.id)}">
        <article aria-labelledby="${escapeHtml(log.id)}-title">
          <h4 class="entry-title" id="${escapeHtml(log.id)}-title">${markText(log.title)}</h4>
          <p class="entry-meta">
            <span class="entry-cat">${markText(log.category)}</span>
          </p>
          <p class="entry-summary">${markText(log.summary)}</p>
          ${
            (log.done || []).length
              ? `<ul class="done-list" aria-label="한 일">${log.done
                  .map((d) => `<li>${ICONS.check}<span>${markText(d)}</span></li>`)
                  .join("")}</ul>`
              : ""
          }
          ${
            log.learned
              ? `<div class="learned"><span class="learned-label">배운 점</span><p>${markText(log.learned)}</p></div>`
              : ""
          }
          ${log.next ? `<p class="next-note">${ICONS.next}<span><strong>다음</strong>${markText(log.next)}</span></p>` : ""}
          <div class="tag-row">${tagsHtml(log.tags, { prefix: "#", searchable: true })}</div>
        </article>
      </li>`;
  }

  function renderLogs() {
    const timeline = $("log-timeline");
    const total = data.logs.length;
    const filtered = data.logs.filter(logMatches);
    const narrowed = state.searchQuery.trim() || state.logCategory !== ALL;

    $("log-count").textContent = narrowed ? `${filtered.length}건 표시 · 전체 ${total}건` : `전체 ${total}건`;

    if (!filtered.length) {
      const q = state.searchQuery.trim();
      timeline.innerHTML = `
        <div class="empty-state">
          <p>${q ? `<strong>“${escapeHtml(q)}”</strong>에 맞는 작업 일지가 없습니다.` : "이 분류에는 아직 작업 일지가 없습니다."}
          다른 키워드로 검색하거나 조건을 초기화해 보세요.</p>
          <button type="button" class="reset-btn" id="log-reset">검색·필터 초기화</button>
        </div>`;
      return;
    }

    // Group by date, preserving data order (newest first).
    const groups = [];
    filtered.forEach((log) => {
      const last = groups[groups.length - 1];
      if (last && last.date === log.date) last.items.push(log);
      else groups.push({ date: log.date, items: [log] });
    });

    timeline.innerHTML = groups
      .map((g) => {
        const d = parseLocalDate(g.date);
        const valid = !isNaN(d.getTime());
        const label = valid ? `${d.getMonth() + 1}월 ${d.getDate()}일` : g.date;
        const sub = valid ? `${g.date} · ${WEEKDAYS[d.getDay()]}` : "";
        return `
          <section class="day" aria-labelledby="day-${escapeHtml(g.date)}">
            <h3 class="day-head" id="day-${escapeHtml(g.date)}">
              <time class="day-date" datetime="${escapeHtml(g.date)}">${escapeHtml(label)}</time>
              <span class="day-sub">${escapeHtml(sub)}</span>
              <span class="day-count">기록 ${g.items.length}건</span>
            </h3>
            <ol class="day-entries">${g.items.map(entryHtml).join("")}</ol>
          </section>`;
      })
      .join("");
  }

  const searchInput = $("log-search");
  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderLogs();
  });
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && searchInput.value) {
      e.preventDefault();
      searchInput.value = "";
      state.searchQuery = "";
      renderLogs();
    }
  });

  $("log-timeline").addEventListener("click", (e) => {
    if (!e.target.closest("#log-reset")) return;
    state.searchQuery = "";
    state.logCategory = ALL;
    searchInput.value = "";
    syncFilter("log-filters", "logCategory");
    renderLogs();
    searchInput.focus();
  });

  // "/" jumps to the log search from anywhere (unless already typing).
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    e.preventDefault();
    searchInput.focus({ preventScroll: true });
    searchInput.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  // --- Header state & scroll spy ---
  function setupChrome() {
    const header = $("site-header");
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (!("IntersectionObserver" in window)) return;
    const links = Array.from(document.querySelectorAll(".site-nav a[data-spy]"));
    const setActive = (id) =>
      links.forEach((a) => {
        if (a.dataset.spy === id) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          setActive(en.target.id === "top" ? null : en.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ["top", "research", "projects", "cv", "logs"].forEach((id) => {
      const el = $(id);
      if (el) io.observe(el);
    });
  }

  // --- Init ---
  renderProfile();
  renderPolarTicks();
  renderResearch();
  setupFilter("project-filters", data.projects, (p) => p.category, "projectCategory", renderProjects);
  renderProjects();
  renderCV();
  setupFilter("log-filters", data.logs, (l) => l.category, "logCategory", renderLogs);
  renderLogs();
  setupChrome();
})();
