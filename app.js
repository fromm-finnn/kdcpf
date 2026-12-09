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

  // --- SVG Icons ---
  const svg = (cls, body, sw = "1.75") =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  const ICONS = {
    external: svg("icon", `<path d="M7 17L17 7M9 7h8v8"/>`),
    check: svg("check-icon", `<polyline points="20 6 9 17 4 12"/>`, "2"),
    next: svg("icon", `<path d="M5 12h14M13 6l6 6-6 6"/>`),
    back: svg("icon", `<path d="M19 12H5M11 6l-6 6 6 6"/>`)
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

  function formatDayMeta(iso) {
    const d = parseLocalDate(iso);
    if (isNaN(d.getTime())) return { label: iso, sub: "" };
    return {
      label: `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`,
      shortLabel: `${d.getMonth() + 1}월 ${d.getDate()}일`,
      sub: `${iso} · ${WEEKDAYS[d.getDay()]}`
    };
  }

  function uniqueDates() {
    const seen = new Set();
    const dates = [];
    data.logs.forEach((l) => {
      if (!seen.has(l.date)) {
        seen.add(l.date);
        dates.push(l.date);
      }
    });
    return dates;
  }

  const projectById = Object.fromEntries(data.projects.map((p) => [p.id, p]));

  function logsForProject(projectId) {
    return data.logs.filter((l) => (l.projectIds || []).includes(projectId));
  }

  // --- Built-in Diagrams ---
  const DIAGRAMS = {
    "ai-architecture": {
      caption: "Fig. A — 통합 AI 작업 환경 아키텍처 (Orca 관제탑 · 송이 봇 · 3대장 · 공통 두뇌)",
      svg: `
        <svg class="blog-svg" viewBox="0 0 680 296" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="통합 AI 작업 환경 아키텍처">
          <rect x="190" y="10" width="300" height="46" rx="10" fill="var(--paper)" stroke="var(--accent)" stroke-width="1.8"/>
          <text x="340" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">나 (User) → Orca Desktop 관제탑</text>
          <text x="340" y="47" text-anchor="middle" font-size="10.5" fill="var(--ink-3)">Git Worktree · Diff 비교 · 병렬 오케스트레이션 · 송이 봇</text>

          <line x1="340" y1="56" x2="340" y2="82" stroke="var(--rule-strong)" stroke-width="1.5"/>
          <line x1="125" y1="82" x2="555" y2="82" stroke="var(--rule-strong)" stroke-width="1.5"/>
          <line x1="125" y1="82" x2="125" y2="96" stroke="var(--rule-strong)" stroke-width="1.5"/>
          <line x1="340" y1="82" x2="340" y2="96" stroke="var(--rule-strong)" stroke-width="1.5"/>
          <line x1="555" y1="82" x2="555" y2="96" stroke="var(--rule-strong)" stroke-width="1.5"/>

          <rect x="28" y="96" width="194" height="62" rx="9" fill="var(--paper)" stroke="var(--signal)" stroke-width="1.5"/>
          <text x="125" y="118" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Claude Code (Opus 5.5)</text>
          <text x="125" y="135" text-anchor="middle" font-size="10.5" fill="var(--ink-3)">송이 봇 메인 · 설계 · UI/UX</text>
          <text x="125" y="149" text-anchor="middle" font-size="10" fill="var(--signal)">Notion · Drive · Figma · gh</text>

          <rect x="243" y="96" width="194" height="62" rx="9" fill="var(--paper)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="340" y="118" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Antigravity (Gemini 4 Neon)</text>
          <text x="340" y="135" text-anchor="middle" font-size="10.5" fill="var(--ink-3)">시각화 · 멀티모달 · 빠른 코딩</text>
          <text x="340" y="149" text-anchor="middle" font-size="10" fill="var(--accent)">PDF · 이미지 · 유튜브 분석</text>

          <rect x="458" y="96" width="194" height="62" rx="9" fill="var(--paper)" stroke="var(--ok)" stroke-width="1.5"/>
          <text x="555" y="118" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Codex (GPT-6.2)</text>
          <text x="555" y="135" text-anchor="middle" font-size="10.5" fill="var(--ink-3)">구현 · 검증 · 연구 코드</text>
          <text x="555" y="149" text-anchor="middle" font-size="10" fill="var(--ok)">Notion · gh · 병렬 워커</text>

          <line x1="125" y1="158" x2="125" y2="178" stroke="var(--rule-strong)" stroke-width="1.5"/>
          <line x1="340" y1="158" x2="340" y2="178" stroke="var(--rule-strong)" stroke-width="1.5"/>
          <line x1="555" y1="158" x2="555" y2="178" stroke="var(--rule-strong)" stroke-width="1.5"/>
          <line x1="125" y1="178" x2="555" y2="178" stroke="var(--rule-strong)" stroke-width="1.5"/>
          <line x1="340" y1="178" x2="340" y2="194" stroke="var(--rule-strong)" stroke-width="1.5"/>

          <rect x="52" y="194" width="576" height="44" rx="9" fill="var(--tint)" stroke="var(--rule-strong)" stroke-width="1.4"/>
          <text x="340" y="213" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">공통 두뇌 (ai-workspace-hub) + 전역 Skills 4종</text>
          <text x="340" y="229" text-anchor="middle" font-size="10.5" fill="var(--ink-3)">AGENTS.md · STATUS.md · WORKSPACE_MAP.md | orchestration · youtube-transcript · init-project · file-organizer</text>

          <line x1="340" y1="238" x2="340" y2="254" stroke="var(--rule-strong)" stroke-width="1.5"/>
          <rect x="52" y="254" width="576" height="34" rx="8" fill="var(--paper)" stroke="var(--ok)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="340" y="275" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">실전 적용: career-hub · creative-hub · my-portfolio (kdcpf) · srpg</text>
        </svg>`
    },
    "traffic-hybrid": {
      caption: "IMCOM 2025 · CICIDS2018 Table II — ConvLSTM에 GAT를 결합한 모델은 분류 F1이 높아졌고 트래픽 예측 MAE도 증가했습니다.",
      svg: `
        <svg class="blog-svg" viewBox="0 0 680 266" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="traffic-title traffic-desc">
          <title id="traffic-title">ConvLSTM + GAT 네트워크 트래픽 분석</title>
          <desc id="traffic-desc">트래픽의 시공간 패턴과 서비스 간 관계를 결합해 공격 유형 분류와 트래픽 예측을 수행합니다. CICIDS2018에서 ConvLSTM 대비 Macro F1은 0.5008에서 0.5675, Weighted F1은 0.8417에서 0.8805, 예측 MAE는 0.0506에서 0.0597로 증가했습니다.</desc>
          <rect x="1" y="1" width="678" height="264" rx="12" fill="var(--paper)" stroke="var(--rule-strong)"/>
          <g fill="none" stroke="var(--rule-strong)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M153 67h16V40h16m-16 27v26h16m-6-59 6 6-6 6m0 41 6 6-6 6"/>
            <path d="M343 40h14v27h14m-28 26h14V67m8-6 6 6-6 6"/>
            <path d="M483 67h14V40h16m-16 27v26h16m-6-59 6 6-6 6m0 41 6 6-6 6"/>
            <path d="M20 130h640m-640 41h640"/>
          </g>
          <g fill="var(--paper)" stroke-width="1.5">
            <rect x="20" y="44" width="133" height="46" rx="7" stroke="var(--rule-strong)"/>
            <rect x="187" y="18" width="156" height="44" rx="7" stroke="var(--accent)"/>
            <rect x="187" y="71" width="156" height="44" rx="7" stroke="var(--accent)"/>
            <rect x="373" y="44" width="110" height="46" rx="7" stroke="var(--accent)"/>
            <rect x="515" y="18" width="145" height="44" rx="7" stroke="var(--ok)"/>
            <rect x="515" y="71" width="145" height="44" rx="7" stroke="var(--signal)"/>
          </g>
          <g fill="var(--ink)" font-size="16" font-weight="700" text-anchor="middle">
            <text x="86" y="73">트래픽 입력</text>
            <text x="265" y="37">ConvLSTM</text>
            <text x="265" y="90">GAT</text>
            <text x="428" y="73">Hybrid</text>
            <text x="588" y="46">공격 유형 분류</text>
            <text x="588" y="99">트래픽 예측</text>
          </g>
          <g fill="var(--ink)" font-size="13" text-anchor="middle">
            <text x="265" y="54">시공간 패턴</text>
            <text x="265" y="107">서비스 간 관계</text>
          </g>
          <g fill="var(--ink)" font-size="16">
            <text x="20" y="156" font-weight="700">CICIDS2018 · Table II</text>
            <text x="330" y="156" text-anchor="middle">ConvLSTM</text>
            <text x="465" y="156" text-anchor="middle" font-weight="700">Hybrid</text>
            <text x="20" y="194">Macro F1</text>
            <text x="20" y="219">Weighted F1</text>
            <text x="20" y="244">Forecast MAE</text>
            <text x="330" y="194" text-anchor="middle">0.5008</text>
            <text x="330" y="219" text-anchor="middle">0.8417</text>
            <text x="330" y="244" text-anchor="middle">0.0506</text>
          </g>
          <g font-size="16" font-weight="700" text-anchor="middle">
            <text x="465" y="194" fill="var(--ok)">0.5675</text>
            <text x="465" y="219" fill="var(--ok)">0.8805</text>
            <text x="465" y="244" fill="var(--signal)">0.0597</text>
            <text x="598" y="207" fill="var(--ok)">분류 개선 ↑</text>
            <text x="598" y="244" fill="var(--signal)">예측 오차 ↑</text>
          </g>
        </svg>`
    },
    "three-zone-cleanup": {
      caption: "Fig. B — 사람 + AI 공용 3구역 폴더 대통합 및 C드라이브 +201.9 GB 확보 (113.4 GB → 315.3 GB)",
      svg: `
        <svg class="blog-svg" viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3구역 폴더 대통합">
          <rect x="14" y="14" width="210" height="148" rx="10" fill="var(--paper)" stroke="var(--accent)" stroke-width="1.6"/>
          <text x="28" y="37" font-size="12.5" font-weight="700" fill="var(--accent)">1구역 · projects\\</text>
          <text x="28" y="55" font-size="10.5" fill="var(--ink-3)">활성 작업실 (AI 안내판 탑재)</text>
          <text x="28" y="80" font-size="11.5" fill="var(--ink)">• career-hub/ (취준·CV·PT)</text>
          <text x="28" y="100" font-size="11.5" fill="var(--ink)">• creative-hub/ (SONGI·에셋)</text>
          <text x="28" y="120" font-size="11.5" fill="var(--ink)">• my-portfolio/ (블로그·웹)</text>
          <text x="28" y="140" font-size="11.5" fill="var(--ink)">• srpg/ (게임 개발 Git)</text>

          <rect x="238" y="14" width="204" height="148" rx="10" fill="var(--paper)" stroke="var(--ok)" stroke-width="1.5"/>
          <text x="252" y="37" font-size="12.5" font-weight="700" fill="var(--ok)">2구역 · Archive\\</text>
          <text x="252" y="55" font-size="10.5" fill="var(--ink-3)">완료 보관함 (Documents)</text>
          <text x="252" y="80" font-size="11.5" fill="var(--ink)">• 01_석사_연구 (IRIS·논문)</text>
          <text x="252" y="100" font-size="11.5" fill="var(--ink)">• 02_학부_학습_코테</text>
          <text x="252" y="120" font-size="11.5" fill="var(--ink)">• 03_개인자료_기존</text>
          <text x="252" y="140" font-size="11.5" fill="var(--ink)">• 04_영수증_기타</text>

          <rect x="456" y="14" width="210" height="148" rx="10" fill="var(--paper)" stroke="var(--signal)" stroke-width="1.5"/>
          <text x="470" y="37" font-size="12.5" font-weight="700" fill="var(--signal)">3구역 · Downloads\\</text>
          <text x="470" y="55" font-size="10.5" fill="var(--ink-3)">임시함 (초기화 완료)</text>
          <text x="470" y="80" font-size="11.5" fill="var(--ink)">• 루트 파일: 68개 → 0개</text>
          <text x="470" y="100" font-size="11.5" fill="var(--ink)">• 중복·설치파일: 휴지통</text>
          <text x="470" y="120" font-size="11.5" fill="var(--ink)">• C드라이브: +201.9 GB</text>
          <text x="470" y="140" font-size="11.5" fill="var(--ink)">• undo_log.json 100% 원복</text>
        </svg>`
    }
  };

  function diagramStackHtml(keys = []) {
    const diagrams = keys.map((key) => DIAGRAMS[key]).filter((diagram) => diagram?.svg);
    if (!diagrams.length) return "";

    return `<div class="diagram-stack">${diagrams.map((diagram) => `
      <figure class="blog-figure">
        <div class="blog-figure-plate">${diagram.svg}</div>
        <figcaption class="figure-caption">${escapeHtml(diagram.caption)}</figcaption>
      </figure>`).join("")}</div>`;
  }

  function figureImageHtml(figure, className) {
    return `<img class="${className}" src="${escapeHtml(figure.src)}" alt="${escapeHtml(figure.alt || figure.title)}" loading="lazy" decoding="async">`;
  }

  function figureTriggerAttributes(figure) {
    return `data-lightbox-src="${escapeHtml(figure.src)}" data-lightbox-caption="${escapeHtml(figure.caption)}" aria-label="${escapeHtml(figure.title)} 확대" aria-haspopup="dialog"`;
  }

  function figureGalleryHtml(figures = []) {
    if (!figures.length) return "";

    return `<div class="figure-gallery">${figures.map((figure) => `
      <figure class="figure-card">
        <button type="button" class="figure-card-btn" ${figureTriggerAttributes(figure)}>
          ${figureImageHtml(figure, "figure-card-img")}
        </button>
        <figcaption class="figure-card-caption">
          <span class="figure-badge">${escapeHtml(figure.badge)}</span>
          <strong>${escapeHtml(figure.title)}</strong>
          <p>${escapeHtml(figure.caption)}</p>
        </figcaption>
      </figure>`).join("")}</div>`;
  }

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

  // --- Profile & Home ---
  function renderProfile() {
    const p = data.profile;
    $("brand-name").textContent = p.nameKo;
    $("brand-en").textContent = p.nameEn;
    $("hero-headline").textContent = p.headline;
    $("hero-name").innerHTML = `${escapeHtml(p.nameKo)}<em>${escapeHtml(p.nameEn)}</em>`;
    $("hero-affiliation").textContent = p.affiliation;
    $("hero-role").textContent = p.role;
    $("hero-bio").textContent = p.bio;

    const portrait = $("hero-portrait");
    if (portrait && p.photo) {
      portrait.alt = `${p.nameKo} 프로필 사진`;
      portrait.src = p.photo;
    }

    $("interest-list").innerHTML = p.researchInterests.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    $("hero-ext-links").innerHTML = (p.links || []).map(linkHtml).join("");

    const lead = data.publications.find((pub) => pub.roleBadge === "제1저자") || data.publications[0];
    const rows = [];
    if (lead) rows.push(["최근 제1저자", `${lead.title.split(":")[0]} · ${lead.venue}`]);
    rows.push(["연구 성과", `학회 논문 ${data.publications.length}편 · 특허 출원 ${data.patents.length}건`]);
    rows.push(["작업 아카이브", `프로젝트 ${data.projects.length}개 · 날짜별 기록 ${uniqueDates().length}일 (${data.logs.length}건)`]);
    $("figure-meta").innerHTML = rows
      .map(([k, v]) => `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`)
      .join("");

    $("footer-name").textContent = `${p.nameKo} (${p.nameEn})`;
    $("footer-meta").textContent = `Last updated ${data.logs[0]?.date || p.startedAt}`;

    // Home quick lists
    const dates = uniqueDates();
    $("home-days-list").innerHTML = `
      <div class="quick-list">
        ${dates
          .slice(0, 5)
          .map((dateStr) => {
            const meta = formatDayMeta(dateStr);
            const dayLogs = data.logs.filter((l) => l.date === dateStr);
            const art = (data.dailyArticles || {})[dateStr];
            const title = art ? art.title : dayLogs[0]?.title || dateStr;
            const summary = art ? art.lead : dayLogs[0]?.summary || "";
            return `
            <a class="quick-row" href="#/day/${encodeURIComponent(dateStr)}">
              <div class="quick-left">
                <span class="mono tabular quick-date">${escapeHtml(dateStr)}</span>
                <span class="quick-meta">${escapeHtml(meta.sub.split(" · ")[1] || "")} · 기록 ${dayLogs.length}건${art ? " · 다이어그램 포함" : ""}</span>
              </div>
              <div class="quick-right">
                <h3>${escapeHtml(title)}</h3>
                <p>${escapeHtml(summary)}</p>
                <span class="row-cta">이날 기록 페이지 열기 ${ICONS.next}</span>
              </div>
            </a>`;
          })
          .join("")}
      </div>`;

    const PROJECT_SCOPES = [
      { key: "personal", label: "개인 프로젝트", desc: "직접 기획·제작해 운영 중인 개인 작업물" },
      { key: "academic", label: "대학 · 산학", desc: "성균관대학교 연구실·학부·산학 협력 과제" }
    ];

    const homeGroups = PROJECT_SCOPES.map((sc) => {
      const allItems = data.projects.filter((proj) => (proj.scope || "personal") === sc.key);
      if (!allItems.length) return "";
      const items = allItems.slice(0, 3);
      return `
        <div class="project-group home-project-group">
          <div class="project-group-head">
            <h3 class="project-group-title">${escapeHtml(sc.label)}</h3>
            <span class="project-group-count mono tabular">대표 ${items.length} / 전체 ${allItems.length}개</span>
          </div>
          <div class="quick-list">
            ${items
              .map((proj) => {
                const relCount = logsForProject(proj.id).length;
                return `
                <a class="quick-row" href="#/project/${encodeURIComponent(proj.id)}">
                  <div class="quick-left">
                    <span class="mono tabular quick-date">${escapeHtml(proj.period)}</span>
                    <span class="${statusClass(proj.status)}">${escapeHtml(proj.status)}</span>
                  </div>
                  <div class="quick-right">
                    <h3>${escapeHtml(proj.title)}</h3>
                    <p>${escapeHtml(proj.summary)}</p>
                    <span class="row-cta">프로젝트 페이지 보기${relCount ? ` (관련 기록 ${relCount}건)` : ""} ${ICONS.next}</span>
                  </div>
                </a>`;
              })
              .join("")}
          </div>
        </div>`;
    }).join("");

    $("home-projects-list").innerHTML = homeGroups;
  }

  function renderFeaturedFigures() {
    const container = $("home-featured-figures");
    if (!container || !data.featuredFigures?.length) return;

    container.innerHTML = `<div class="showcase-grid">${data.featuredFigures.map((figure) => `
      <article class="showcase-card">
        <button type="button" class="figure-card-btn" ${figureTriggerAttributes(figure)}>
          ${figureImageHtml(figure, "showcase-thumb")}
        </button>
        <div class="showcase-meta">
          <span class="figure-badge">${escapeHtml(figure.badge)}</span>
          <h3>${escapeHtml(figure.title)}</h3>
          <a class="showcase-link" href="${escapeHtml(figure.href)}">${escapeHtml(figure.linkLabel)} ${ICONS.next}</a>
        </div>
      </article>`).join("")}</div>`;
  }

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
            ${figureGalleryHtml(pub.figures)}
            ${diagramStackHtml(pub.diagramKey ? [pub.diagramKey] : pub.diagramKeys)}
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

  // --- Filters ---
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

  // --- Projects Index & Detail Page ---
  const PROJECT_SCOPE_GROUPS = [
    { key: "personal", label: "개인 프로젝트", desc: "직접 기획·제작해 운영 중인 개인 작업물" },
    { key: "academic", label: "대학 · 산학", desc: "성균관대학교 연구실·학부·산학 협력 프로젝트" }
  ];

  function projectScopeLabel(p) {
    return p.scopeLabel || (p.scope === "academic" ? "대학 · 산학" : "개인 프로젝트");
  }

  function scopeBadgeHtml(p) {
    const scope = p.scope === "academic" ? "academic" : "personal";
    return `<span class="scope-badge scope-badge-${scope}">${escapeHtml(projectScopeLabel(p))}</span>`;
  }

  function statusClass(status) {
    if (status.includes("최우수")) return "status status-award";
    if (status === "진행 중" || status === "운영 중") return "status status-live";
    return "status";
  }

  function projectCardHtml(p) {
    const relCount = logsForProject(p.id).length;
    const preview = p.figures?.[0];
    return `
      <article class="project" id="${escapeHtml(p.id)}">
        <div class="project-meta">
          <span class="project-period">${escapeHtml(p.period)}</span>
          <span class="project-org">${escapeHtml(p.organization)}</span>
          <span class="${statusClass(p.status)}">${escapeHtml(p.status)}</span>
        </div>
        <div>
          <h3><a class="project-title-link" href="#/project/${encodeURIComponent(p.id)}">${escapeHtml(p.title)}</a></h3>
          <p class="project-cat">${scopeBadgeHtml(p)} <span>${escapeHtml(p.category)}</span></p>
          <p class="project-summary">${escapeHtml(p.summary)}</p>
          ${preview ? `<a class="project-thumb-wrap" href="#/project/${encodeURIComponent(p.id)}">${figureImageHtml(preview, "project-thumb")}</a>` : ""}
            <ul class="highlight-list">
              ${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
            ${(p.links || []).length ? `<div class="link-row project-links">${p.links.map(linkHtml).join("")}</div>` : ""}
            <div class="project-foot">
              <div class="tag-row">${tagsHtml(p.stack)}</div>
              <a class="detail-cta" href="#/project/${encodeURIComponent(p.id)}">
                전용 페이지 열기${relCount ? ` · 일지 ${relCount}건` : ""} ${ICONS.next}
              </a>
            </div>
        </div>
      </article>`;
  }

  function renderProjects() {
    const container = $("project-list");
    const list =
      state.projectCategory === ALL
        ? data.projects
        : data.projects.filter((p) => projectScopeLabel(p) === state.projectCategory);

    if (!list.length) {
      container.innerHTML = `<div class="empty-state"><p>이 분류에는 아직 프로젝트가 없습니다.</p></div>`;
      return;
    }

    container.innerHTML = PROJECT_SCOPE_GROUPS.map((group) => {
      const items = list.filter((p) => (p.scope || "personal") === group.key);
      if (!items.length) return "";
      return `
        <section class="project-group" aria-labelledby="proj-group-${group.key}">
          <div class="project-group-head">
            <div>
              <h3 class="project-group-title" id="proj-group-${group.key}">${escapeHtml(group.label)}</h3>
              <p class="project-group-desc">${escapeHtml(group.desc)}</p>
            </div>
            <span class="project-group-count mono tabular">${items.length}개</span>
          </div>
          <div class="project-group-items">
            ${items.map(projectCardHtml).join("")}
          </div>
        </section>`;
    }).join("");
  }

  function renderProjectDetail(projectId) {
    const rootEl = $("project-detail-root");
    const idx = data.projects.findIndex((p) => p.id === projectId);
    const p = data.projects[idx];
    if (!p) {
      rootEl.innerHTML = `
        <div class="empty-state">
          <p>요청하신 프로젝트를 찾을 수 없습니다.</p>
          <a href="#/projects" class="btn btn-quiet" style="margin-top:12px">프로젝트 목록으로</a>
        </div>`;
      return;
    }

    const relLogs = logsForProject(p.id);
    const prevP = idx > 0 ? data.projects[idx - 1] : null;
    const nextP = idx < data.projects.length - 1 ? data.projects[idx + 1] : null;
    const visuals = figureGalleryHtml(p.figures) + diagramStackHtml(p.diagramKey ? [p.diagramKey] : p.diagramKeys);

    rootEl.innerHTML = `
      <nav class="breadcrumb" aria-label="현재 위치">
        <a href="#/home">홈</a>
        <span aria-hidden="true">/</span>
        <a href="#/projects">프로젝트</a>
        <span aria-hidden="true">/</span>
        <span>${escapeHtml(p.title)}</span>
      </nav>

      <header class="detail-header">
        <div class="detail-meta-row">
          ${scopeBadgeHtml(p)}
          <span>·</span>
          <span class="mono tabular">${escapeHtml(p.period)}</span>
          <span>·</span>
          <span>${escapeHtml(p.organization)}</span>
          <span>·</span>
          <span class="${statusClass(p.status)}">${escapeHtml(p.status)}</span>
        </div>
        <h1 class="detail-title">${escapeHtml(p.title)}</h1>
        <p class="detail-lead">${escapeHtml(p.summary)}</p>
        <div class="tag-row" style="margin-top:16px">${tagsHtml(p.stack)}</div>
        ${(p.links || []).length ? `<div class="link-row detail-links">${p.links.map(linkHtml).join("")}</div>` : ""}
      </header>

      <section class="detail-section">
        <h2>핵심 성과 및 구현 내용</h2>
        <ul class="highlight-list detail-highlights">
          ${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </section>

      ${visuals ? `<section class="detail-section"><h2>프로젝트 도식</h2>${visuals}</section>` : ""}

      <section class="detail-section">
        <div class="detail-sec-head">
          <h2>이 프로젝트의 날짜별 작업 기록 (${relLogs.length}건)</h2>
          <a href="#/logs" class="text-link">전체 날짜별 기록 →</a>
        </div>
        ${
          relLogs.length
            ? `<ol class="day-entries">${relLogs
                .map((log) => entryHtml(log, { showDateLink: true, searchable: false }))
                .join("")}</ol>`
            : `<div class="empty-state"><p>아직 연결된 날짜별 작업 기록이 없습니다. <code>portfolio-data.js</code>의 <code>projectIds</code>에 <code>${escapeHtml(p.id)}</code>를 연결하면 여기에 자동으로 모입니다.</p></div>`
        }
      </section>

      <nav class="pager" aria-label="이전·다음 프로젝트">
        <a href="#/projects" class="btn btn-quiet">${ICONS.back} 프로젝트 목록</a>
        <div class="pager-sides">
          ${prevP ? `<a class="pager-link" href="#/project/${encodeURIComponent(prevP.id)}">${ICONS.back} ${escapeHtml(prevP.title)}</a>` : ""}
          ${nextP ? `<a class="pager-link" href="#/project/${encodeURIComponent(nextP.id)}">${escapeHtml(nextP.title)} ${ICONS.next}</a>` : ""}
        </div>
      </nav>
    `;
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

  // --- Daily Logs Index & Single Day Blog Page ---
  function logMatches(log) {
    if (state.logCategory !== ALL && log.category !== state.logCategory) return false;
    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return true;
    return [log.date, log.title, log.summary, log.category, ...(log.done || []), log.learned, log.next, ...(log.tags || [])]
      .join(" ")
      .toLowerCase()
      .includes(q);
  }

  function projectChipsHtml(projectIds) {
    const chips = (projectIds || [])
      .map((id) => projectById[id])
      .filter(Boolean)
      .map((p) => `<a class="proj-chip" href="#/project/${encodeURIComponent(p.id)}">${escapeHtml(p.title)}</a>`);
    return chips.length ? `<div class="proj-chip-row">${chips.join("")}</div>` : "";
  }

  function entryHtml(log, { showDateLink = false, searchable = true } = {}) {
    const fmt = searchable ? markText : escapeHtml;
    return `
      <li class="entry" id="${escapeHtml(log.id)}">
        <article aria-labelledby="${escapeHtml(log.id)}-title">
          <h4 class="entry-title" id="${escapeHtml(log.id)}-title">${fmt(log.title)}</h4>
          <p class="entry-meta">
            <span class="entry-cat">${fmt(log.category)}</span>
            ${showDateLink ? `<a class="entry-date-link mono tabular" href="#/day/${encodeURIComponent(log.date)}">${escapeHtml(log.date)} 페이지 →</a>` : ""}
          </p>
          <p class="entry-summary">${fmt(log.summary)}</p>
          ${
            (log.done || []).length
              ? `<ul class="done-list" aria-label="한 일">${log.done
                  .map((d) => `<li>${ICONS.check}<span>${fmt(d)}</span></li>`)
                  .join("")}</ul>`
              : ""
          }
          ${
            log.learned
              ? `<div class="learned"><span class="learned-label">배운 점</span><p>${fmt(log.learned)}</p></div>`
              : ""
          }
          ${log.next ? `<p class="next-note">${ICONS.next}<span><strong>다음</strong>${fmt(log.next)}</span></p>` : ""}
          ${projectChipsHtml(log.projectIds)}
          <div class="tag-row">${tagsHtml(log.tags, { prefix: "#", searchable })}</div>
        </article>
      </li>`;
  }

  function renderDateJumpList() {
    const dates = uniqueDates();
    const box = $("date-jump-list");
    if (!box) return;
    box.innerHTML = `
      <p class="date-jump-label">날짜별 전용 페이지</p>
      <div class="date-jump-links">
        ${dates
          .map((d) => {
            const cnt = data.logs.filter((l) => l.date === d).length;
            const hasArt = Boolean((data.dailyArticles || {})[d]);
            return `<a class="date-jump-item" href="#/day/${encodeURIComponent(d)}"><span class="mono tabular">${escapeHtml(d)}</span><span class="f-count">${cnt}건${hasArt ? " · 글" : ""}</span></a>`;
          })
          .join("")}
      </div>`;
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

    const groups = [];
    filtered.forEach((log) => {
      const last = groups[groups.length - 1];
      if (last && last.date === log.date) last.items.push(log);
      else groups.push({ date: log.date, items: [log] });
    });

    timeline.innerHTML = groups
      .map((g) => {
        const meta = formatDayMeta(g.date);
        const hasArt = Boolean((data.dailyArticles || {})[g.date]);
        return `
          <section class="day" aria-labelledby="day-${escapeHtml(g.date)}">
            <h3 class="day-head" id="day-${escapeHtml(g.date)}">
              <a class="day-head-link" href="#/day/${encodeURIComponent(g.date)}">
                <time class="day-date" datetime="${escapeHtml(g.date)}">${escapeHtml(meta.shortLabel || g.date)}</time>
                <span class="day-sub">${escapeHtml(meta.sub)}</span>
              </a>
              <a class="day-open-btn" href="#/day/${encodeURIComponent(g.date)}">
                ${hasArt ? "블로그·다이어그램 페이지 열기" : "이날 페이지 열기"} ${ICONS.next}
              </a>
            </h3>
            <ol class="day-entries">${g.items.map((l) => entryHtml(l, { searchable: true })).join("")}</ol>
          </section>`;
      })
      .join("");
  }

  function renderDayDetail(dateStr) {
    const rootEl = $("day-detail-root");
    const dates = uniqueDates();
    const idx = dates.indexOf(dateStr);
    const dayLogs = data.logs.filter((l) => l.date === dateStr);
    const article = (data.dailyArticles || {})[dateStr];

    if (!dayLogs.length && !article) {
      rootEl.innerHTML = `
        <div class="empty-state">
          <p><strong>${escapeHtml(dateStr)}</strong> 날짜의 기록을 찾을 수 없습니다.</p>
          <a href="#/logs" class="btn btn-quiet" style="margin-top:12px">날짜별 목록으로</a>
        </div>`;
      return;
    }

    const meta = formatDayMeta(dateStr);
    const newerDate = idx > 0 ? dates[idx - 1] : null;
    const olderDate = idx >= 0 && idx < dates.length - 1 ? dates[idx + 1] : null;
    const diagrams = diagramStackHtml(article?.diagrams);

    // Collect all unique related projects touched on this day
    const relProjIds = [...new Set(dayLogs.flatMap((l) => l.projectIds || []))];
    const relProjects = relProjIds.map((id) => projectById[id]).filter(Boolean);

    rootEl.innerHTML = `
      <nav class="breadcrumb" aria-label="현재 위치">
        <a href="#/home">홈</a>
        <span aria-hidden="true">/</span>
        <a href="#/logs">날짜별 기록</a>
        <span aria-hidden="true">/</span>
        <span class="mono tabular">${escapeHtml(dateStr)}</span>
      </nav>

      <header class="detail-header">
        <div class="detail-meta-row">
          <time class="mono tabular" datetime="${escapeHtml(dateStr)}">${escapeHtml(meta.sub)}</time>
          <span>·</span>
          <span>세부 기록 ${dayLogs.length}건</span>
        </div>
        <h1 class="detail-title">${escapeHtml(article ? article.title : dayLogs[0].title)}</h1>
        <p class="detail-lead">${escapeHtml(article ? article.lead : dayLogs[0].summary)}</p>

        ${
          article && article.kpis
            ? `<dl class="kpi-strip">${article.kpis
                .map((k) => `<div class="kpi-cell"><dt>${escapeHtml(k.label)}</dt><dd>${escapeHtml(k.value)}</dd></div>`)
                .join("")}</dl>`
            : ""
        }
      </header>

      ${
        diagrams
          ? `<section class="detail-section">
              <h2>이날의 구조 &amp; 흐름 다이어그램</h2>
              ${diagrams}
            </section>`
          : ""
      }

      ${
        article && (article.insights || []).length
          ? `<section class="detail-section">
              <h2>핵심 인사이트</h2>
              <div class="insight-grid">
                ${article.insights
                  .map((ins) => `<div class="insight-box"><h3>${escapeHtml(ins.title)}</h3><p>${escapeHtml(ins.body)}</p></div>`)
                  .join("")}
              </div>
            </section>`
          : ""
      }

      ${
        relProjects.length
          ? `<section class="detail-section">
              <h2>이날 작업한 프로젝트</h2>
              <div class="proj-chip-row">
                ${relProjects
                  .map((p) => `<a class="proj-chip proj-chip-lg" href="#/project/${encodeURIComponent(p.id)}">${escapeHtml(p.title)} ${ICONS.next}</a>`)
                  .join("")}
              </div>
            </section>`
          : ""
      }

      <section class="detail-section">
        <h2>이날의 상세 작업 로그 (${dayLogs.length}건)</h2>
        <ol class="day-entries">${dayLogs.map((l) => entryHtml(l, { searchable: false })).join("")}</ol>
      </section>

      <nav class="pager" aria-label="이전·다음 날짜">
        <a href="#/logs" class="btn btn-quiet">${ICONS.back} 전체 날짜 목록</a>
        <div class="pager-sides">
          ${olderDate ? `<a class="pager-link mono tabular" href="#/day/${encodeURIComponent(olderDate)}">${ICONS.back} ${escapeHtml(olderDate)}</a>` : ""}
          ${newerDate ? `<a class="pager-link mono tabular" href="#/day/${encodeURIComponent(newerDate)}">${escapeHtml(newerDate)} ${ICONS.next}</a>` : ""}
        </div>
      </nav>
    `;
  }

  // --- Figure Lightbox ---
  const lightbox = $("lightbox");
  const lightboxClose = $("lightbox-close");
  const lightboxImage = $("lightbox-img");
  const lightboxCaption = $("lightbox-caption");
  let lightboxTrigger = null;

  function closeLightbox() {
    if (!lightboxTrigger) return;

    const trigger = lightboxTrigger;
    lightboxTrigger = null;
    if (lightbox.open && typeof lightbox.close === "function") lightbox.close();
    lightbox.classList.remove("is-open");
    document.body.classList.remove("lightbox-open");
    lightbox.hidden = true;
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.removeAttribute("src");
    if (trigger.isConnected) trigger.focus({ preventScroll: true });
  }

  function setupLightbox() {
    if (!lightbox || !lightboxClose || !lightboxImage || !lightboxCaption) return;

    const backdrop = $("lightbox-backdrop");
    const nativeDialog = typeof lightbox.showModal === "function";
    lightbox.hidden = true;
    lightbox.setAttribute("role", "dialog");
    if (!lightbox.hasAttribute("aria-labelledby")) {
      lightbox.setAttribute("aria-label", "그림 확대 보기");
      lightbox.setAttribute("aria-describedby", lightboxCaption.id);
    }
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.loading = "lazy";

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-lightbox-src]");
      if (!trigger?.dataset.lightboxSrc) return;

      e.preventDefault();
      const image = trigger.matches("img") ? trigger : trigger.querySelector("img");
      lightboxTrigger = trigger.closest("button") || trigger;
      if (lightboxTrigger.tabIndex < 0 && !lightboxTrigger.hasAttribute("tabindex")) {
        lightboxTrigger.setAttribute("tabindex", "-1");
      }
      lightboxImage.alt = image?.alt || trigger.dataset.lightboxCaption || "확대된 그림";
      lightboxImage.src = trigger.dataset.lightboxSrc;
      lightboxCaption.textContent = trigger.dataset.lightboxCaption || "";

      lightbox.hidden = false;
      lightbox.setAttribute("aria-hidden", "false");
      lightbox.classList.add("is-open");
      document.body.classList.add("lightbox-open");
      if (nativeDialog && !lightbox.open) lightbox.showModal();
      lightboxClose.focus();
    });

    lightboxClose.addEventListener("click", closeLightbox);
    backdrop?.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    lightbox.addEventListener("cancel", (e) => {
      e.preventDefault();
      closeLightbox();
    });
    lightbox.addEventListener("close", () => {
      if (!lightbox.open) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (!lightboxTrigger) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "Tab" && !nativeDialog) {
        // The close button is the only focusable element inside the overlay.
        e.preventDefault();
        lightboxClose.focus();
      }
    });
  }

  // --- Mobile Navigation ---
  const mobileNavToggle = $("mobile-nav-toggle");
  const siteNav = $("site-nav");

  function setMobileNavOpen(open) {
    if (!mobileNavToggle || !siteNav) return;
    siteNav.classList.toggle("is-open", open);
    mobileNavToggle.setAttribute("aria-expanded", String(open));
    mobileNavToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }

  function setupMobileNav() {
    if (!mobileNavToggle || !siteNav) return;

    mobileNavToggle.setAttribute("aria-controls", siteNav.id);
    mobileNavToggle.addEventListener("click", () => {
      setMobileNavOpen(!siteNav.classList.contains("is-open"));
    });
    siteNav.addEventListener("click", (e) => {
      if (!e.target.closest("a[href]") || !siteNav.classList.contains("is-open")) return;
      setMobileNavOpen(false);
      if (siteNav.contains(document.activeElement)) mobileNavToggle.focus({ preventScroll: true });
    });
    document.addEventListener("keydown", (e) => {
      if (e.defaultPrevented || e.key !== "Escape" || !siteNav.classList.contains("is-open")) return;
      e.preventDefault();
      setMobileNavOpen(false);
      mobileNavToggle.focus({ preventScroll: true });
    });
  }

  // --- Search & Keyboard ---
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

  document.addEventListener("keydown", (e) => {
    if (lightboxTrigger || e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    e.preventDefault();
    if (window.location.hash !== "#/logs") {
      window.location.hash = "#/logs";
    }
    setTimeout(() => searchInput.focus(), 30);
  });

  // --- Hash Router (Zero-server, file:// compatible multi-page navigation!) ---
  const pageViews = Array.from(document.querySelectorAll(".page-view"));
  const navLinks = Array.from(document.querySelectorAll(".site-nav a[data-route]"));

  function parseRoute() {
    const raw = (window.location.hash || "#/home").replace(/^#\/?/, "");
    let parts;
    try {
      parts = raw.split("/").filter(Boolean).map(decodeURIComponent);
    } catch (_) {
      return { page: "home", nav: "home" };
    }
    if (!parts.length || parts[0] === "home" || parts[0] === "top") return { page: "home", nav: "home" };
    if (parts[0] === "logs") return { page: "logs", nav: "logs" };
    if (parts[0] === "day" && parts[1]) return { page: "day", param: parts[1], nav: "logs" };
    if (parts[0] === "projects") return { page: "projects", nav: "projects" };
    if (parts[0] === "project" && parts[1]) return { page: "project", param: parts[1], nav: "projects" };
    if (parts[0] === "research") return { page: "research", nav: "research" };
    if (parts[0] === "cv") return { page: "cv", nav: "cv" };
    return { page: "home", nav: "home" };
  }

  function applyRoute() {
    const route = parseRoute();
    closeLightbox();
    setMobileNavOpen(false);
    pageViews.forEach((v) => {
      const active = v.dataset.page === route.page;
      v.hidden = !active;
      v.classList.toggle("is-active", active);
    });
    navLinks.forEach((a) => {
      if (a.dataset.route === route.nav) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });

    const p = data.profile;
    if (route.page === "day") {
      renderDayDetail(route.param);
      document.title = `${route.param} 기록 — ${p.nameKo}`;
    } else if (route.page === "project") {
      renderProjectDetail(route.param);
      const proj = projectById[route.param];
      document.title = `${proj ? proj.title : "프로젝트"} — ${p.nameKo}`;
    } else if (route.page === "logs") {
      document.title = `날짜별 기록 — ${p.nameKo}`;
    } else if (route.page === "projects") {
      document.title = `프로젝트 — ${p.nameKo}`;
    } else if (route.page === "research") {
      document.title = `연구 · 논문 — ${p.nameKo}`;
    } else if (route.page === "cv") {
      document.title = `이력 — ${p.nameKo}`;
    } else {
      document.title = `${p.nameKo} (${p.nameEn}) — AI Research & Work Archive`;
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function setupHeaderShadow() {
    const header = $("site-header");
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // --- Init ---
  renderProfile();
  renderFeaturedFigures();
  renderPolarTicks();
  renderResearch();
  setupFilter("project-filters", data.projects, projectScopeLabel, "projectCategory", renderProjects);
  renderProjects();
  renderCV();
  setupFilter("log-filters", data.logs, (l) => l.category, "logCategory", renderLogs);
  renderDateJumpList();
  renderLogs();
  setupHeaderShadow();
  setupLightbox();
  setupMobileNav();

  window.addEventListener("hashchange", applyRoute);
  applyRoute();
})();
