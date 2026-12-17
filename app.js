(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA를 불러오지 못했습니다. data/portfolio-data.js 경로를 확인하세요.");
    return;
  }

  const ALL = "전체";
  const state = {
    projectCategory: ALL,   // project field key
    projectType: ALL,       // personal | university | industry
    logCategory: ALL,       // log area key
    searchQuery: ""
  };

  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const reduceMotionMq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  const prefersReducedMotion = () => Boolean(reduceMotionMq && reduceMotionMq.matches);

  // --- SVG Icons (one stroke family) ---
  const svg = (cls, body, sw = "1.75") =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  const ICONS = {
    external: svg("icon icon-ext", `<path d="M7 17L17 7M9 7h8v8"/>`),
    check: svg("check-icon", `<polyline points="20 6 9 17 4 12"/>`, "2"),
    next: svg("icon icon-next", `<path d="M5 12h14M13 6l6 6-6 6"/>`),
    back: svg("icon icon-back", `<path d="M19 12H5M11 6l-6 6 6 6"/>`),
    zoom: svg("icon", `<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2M11 8.5v5M8.5 11h5"/>`),
    spark: svg("icon", `<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.5 2.5M15.2 15.2l2.5 2.5M6.3 17.7l2.5-2.5M15.2 8.8l2.5-2.5"/>`)
  };

  // Intrinsic sizes of every published figure (prevents layout shift and drives panorama layout).
  const FIG_SIZE = {
    "assets/art-hero-acoustic.jpg": [1344, 756],
    "assets/art-srpg.jpg": [1344, 756],
    "assets/art-workspace-hub.jpg": [1344, 756],
    "assets/fig-ai-scanner.png": [2400, 1500],
    "assets/fig-authflow-home.png": [1440, 1000],
    "assets/fig-authflow-ops.png": [1440, 1000],
    "assets/fig-deepfake-moe.png": [2400, 1500],
    "assets/fig-fruit-3d-concept.png": [1280, 720],
    "assets/fig-fruit-9witches-hd.png": [1620, 1180],
    "assets/fig-fruit-boss-arena.png": [1280, 720],
    "assets/fig-fruit-continent-join.png": [1280, 720],
    "assets/fig-fruit-day-village.png": [1280, 720],
    "assets/fig-fruit-fog.png": [1280, 720],
    "assets/fig-fruit-looks-everyday.png": [2688, 1152],
    "assets/fig-fruit-macro-4x.png": [1280, 720],
    "assets/fig-fruit-night-hearth.png": [1280, 720],
    "assets/fig-fruit-opening.png": [1280, 720],
    "assets/fig-fruit-palette.png": [1280, 720],
    "assets/fig-fruit-parchment-book.png": [1280, 720],
    "assets/fig-fruit-title-hd.png": [1280, 720],
    "assets/fig-fruit-ui-compare.png": [1600, 1026],
    "assets/fig-fruit-v5-ending.png": [1280, 720],
    "assets/fig-fruit-workforce.png": [1280, 720],
    "assets/fig-industrial-ad.png": [2400, 1500],
    "assets/fig-ksl-system.png": [2400, 1500],
    "assets/fig-soda-arch.png": [2466, 501],
    "assets/fig-soda-compression.png": [2400, 1500],
    "assets/fig-soda-scenario.png": [1920, 1074],
    "assets/fig-song2-arch.png": [2400, 1500],
    "assets/cover-song2-ui.png": [1600, 1000],
    "assets/fig-song2-demo.png": [1580, 907],
    "assets/fig-timeseries-chronos.png": [2400, 1500],
    "assets/fig-traffic-arch.png": [1542, 447],
    "assets/fig-unlearning-concept.png": [1506, 609],
    "assets/fig-unlearning-tsne.png": [1074, 428],
    "assets/profile-dongchan.jpg": [425, 567]
  };
  const figAspect = (src) => {
    const s = FIG_SIZE[src];
    return s ? s[0] / s[1] : 1.6;
  };
  const isPanorama = (src) => figAspect(src) > 2.2;
  const isArt = (src) => /\/art-[^/]+\.jpe?g$/i.test(String(src || ""));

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

  const NEW_TAB = `<span class="visually-hidden"> (새 창)</span>`;

  function parseLocalDate(iso) {
    const [y, m, d] = String(iso).split("-").map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }
  const WEEKDAYS = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];

  function formatDayMeta(iso) {
    const d = parseLocalDate(iso);
    if (isNaN(d.getTime())) return { label: iso, shortLabel: iso, weekday: "", sub: "" };
    return {
      label: `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`,
      shortLabel: `${d.getMonth() + 1}월 ${d.getDate()}일`,
      weekday: WEEKDAYS[d.getDay()],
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
  // Sub-studies (parentId) keep their own detail pages and URLs but are presented from the parent
  // project's "Further Research" band, so lists, filters, counts and pagers use LISTED only.
  const LISTED = data.projects.filter((p) => !p.parentId);
  const childrenOf = (id) => data.projects.filter((p) => p.parentId === id);
  const PUB_TO_PROJECT = { "pub-soda": "proj-soda", "pub-unlearning": "proj-unlearning", "pub-traffic": "proj-network-traffic" };

  function logsForProject(projectId) {
    return ENTRIES.filter((l) => (l.projectIds || []).includes(projectId));
  }

  const projectHref = (p) => `#/project/${encodeURIComponent(p.id)}`;
  const toneAttr = (p) => (p && p.tone ? ` data-tone="${escapeHtml(p.tone)}"` : "");
  const projectStory = (p) => p.story || {};
  // Editorial copy layer (data/editorial-copy.js). Falls back to the original record.
  const ed = window.PORTFOLIO_EDITORIAL || {};
  const shortTitle = (title) => String(title || "").split(/[:(（]/)[0].trim();
  function projectCopy(p) {
    const c = (ed.projects || {})[p.id] || {};
    return { ...c, name: c.name || shortTitle(p.title), subject: c.subject || p.category || "" };
  }
  function dayCopy(date) {
    const c = (ed.days || {})[date];
    if (c) return { title: c.title, changes: c.changes || [] };
    const art = (data.dailyArticles || {})[date];
    const first = data.logs.find((l) => l.date === date);
    return { title: art ? art.title : first ? first.title : date, changes: [] };
  }
  function dayChangeText(change) {
    if (typeof change === "string") return change;
    return (change.links || [change]).map((item) => item.text).join(" · ");
  }
  // --- Record areas: research first, implementation next (editorial mapping, raw category kept) ---
  const LOG_AREAS = (ed.logAreas || []).concat([{ key: "etc", label: "기타", group: "구현" }]);
  const AREA = Object.fromEntries(LOG_AREAS.map((a) => [a.key, a]));
  const areaOf = (l) => { const k = (ed.logArea || {})[l.id] || l.area; return AREA[k] ? k : "etc"; };
  // Index entries = daily logs + research notes kept inside a day's article (e.g. SONG2 voice experiments).
  const ENTRIES = (() => {
    const out = data.logs.map((l) => ({ ...l, area: areaOf(l) }));
    Object.entries(ed.dayNotes || {}).forEach(([date, notes]) => {
      const ins = ((data.dailyArticles || {})[date] || {}).insights || [];
      notes.forEach((n) => {
        const raw = ins[n.insight];
        if (!raw || !AREA[n.area]) return;
        out.push({ id: n.id, date, kind: "note", area: n.area, projectIds: n.projectIds || [], title: raw.title, summary: raw.body, copy: { title: n.title, change: n.change || "", result: n.result || "" } });
      });
    });
    return out.map((e, i) => [e, i]).sort((a, b) => (a[0].date < b[0].date ? 1 : a[0].date > b[0].date ? -1 : a[1] - b[1])).map((x) => x[0]);
  })();

  // --- Project field (one per project) and type (개인 · 대학 · 산학) ---
  const PROJECT_FIELDS = ed.projectFields || [];
  const PROJECT_TYPES = ed.projectTypes || [];
  const projMeta = (p) => (ed.projectMeta || {})[p.id] || {};
  const projectField = (p) => projMeta(p).field || "etc";
  const projectType = (p) => projMeta(p).type || (p.scope === "personal" ? "personal" : "university");
  const typeLabel = (p) => (PROJECT_TYPES.find((t) => t.key === projectType(p)) || {}).label || "";
  const typeBadge = (p, cls = "") => `<span class="type-badge type-${escapeHtml(projectType(p))}${cls ? ` ${cls}` : ""}">${escapeHtml(typeLabel(p))}</span>`;

  function logCopy(log) {
    if (log.copy) return log.copy;
    const c = (ed.logs || {})[log.id];
    return c ? { title: c.title, change: c.change || "", result: c.result || "" } : { title: log.title, change: log.summary || "", result: "" };
  }

  // --- Built-in Diagrams (theme-aware: every colour is a CSS token) ---
  const DIAGRAMS = {
    "ai-architecture": {
      caption: "Fig. A — 통합 AI 작업 환경 아키텍처 (Orca 관제탑 · 송이 봇 · 3대장 · 공통 두뇌)",
      svg: `
        <svg class="blog-svg" viewBox="0 0 680 296" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="통합 AI 작업 환경 아키텍처">
          <rect x="190" y="10" width="300" height="46" rx="10" fill="var(--ink)" stroke="var(--ink)" stroke-width="1.6"/>
          <text x="340" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--canvas)">나 (User) → Orca Desktop 관제탑</text>
          <text x="340" y="47" text-anchor="middle" font-size="10.5" fill="var(--canvas)" fill-opacity="0.78">Git Worktree · Diff 비교 · 병렬 오케스트레이션 · 송이 봇</text>

          <g stroke="var(--rule-2)" stroke-width="1.5" fill="none">
            <path d="M340 56v26M125 82h430M125 82v14M340 82v14M555 82v14"/>
            <path d="M125 158v20M340 158v20M555 158v20M125 178h430M340 178v16M340 238v16"/>
          </g>

          <rect x="28" y="96" width="194" height="62" rx="9" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="125" y="118" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Claude Code (Opus 5.5)</text>
          <text x="125" y="135" text-anchor="middle" font-size="10.5" fill="var(--ink-3)">송이 봇 메인 · 설계 · UI/UX</text>
          <text x="125" y="149" text-anchor="middle" font-size="10" font-weight="600" fill="var(--accent)">Notion · Drive · Figma · gh</text>

          <rect x="243" y="96" width="194" height="62" rx="9" fill="var(--surface)" stroke="var(--ink-3)" stroke-width="1.5"/>
          <text x="340" y="118" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Antigravity (Gemini 4 Neon)</text>
          <text x="340" y="135" text-anchor="middle" font-size="10.5" fill="var(--ink-3)">시각화 · 멀티모달 · 빠른 코딩</text>
          <text x="340" y="149" text-anchor="middle" font-size="10" font-weight="600" fill="var(--ink-2)">PDF · 이미지 · 유튜브 분석</text>

          <rect x="458" y="96" width="194" height="62" rx="9" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.5"/>
          <text x="555" y="118" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Codex (GPT-6.2)</text>
          <text x="555" y="135" text-anchor="middle" font-size="10.5" fill="var(--ink-3)">구현 · 검증 · 연구 코드</text>
          <text x="555" y="149" text-anchor="middle" font-size="10" font-weight="600" fill="var(--ok)">Notion · gh · 병렬 워커</text>

          <rect x="52" y="194" width="576" height="44" rx="9" fill="var(--accent-tint)" stroke="var(--accent)" stroke-width="1.2"/>
          <text x="340" y="213" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">공통 두뇌 (ai-workspace-hub) + 전역 Skills 4종</text>
          <text x="340" y="229" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">AGENTS.md · STATUS.md · WORKSPACE_MAP.md | orchestration · youtube-transcript · init-project · file-organizer</text>

          <rect x="52" y="254" width="576" height="34" rx="8" fill="var(--surface)" stroke="var(--ink-3)" stroke-width="1.2" stroke-dasharray="4 3"/>
          <text x="340" y="275" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">실전 적용: career-hub · creative-hub · my-portfolio (kdcpf) · srpg</text>
        </svg>`
    },
    "traffic-hybrid": {
      caption: "IMCOM 2025 · CICIDS2018 Table II — ConvLSTM에 GAT를 결합한 모델은 분류 F1이 높아졌고 트래픽 예측 MAE도 증가했습니다.",
      svg: `
        <svg class="blog-svg" viewBox="0 0 680 266" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="traffic-title traffic-desc">
          <title id="traffic-title">ConvLSTM + GAT 네트워크 트래픽 분석</title>
          <desc id="traffic-desc">트래픽의 시공간 패턴과 서비스 간 관계를 결합해 공격 유형 분류와 트래픽 예측을 수행합니다. CICIDS2018에서 ConvLSTM 대비 Macro F1은 0.5008에서 0.5675, Weighted F1은 0.8417에서 0.8805, 예측 MAE는 0.0506에서 0.0597로 증가했습니다.</desc>
          <rect x="1" y="1" width="678" height="264" rx="12" fill="var(--surface)" stroke="var(--rule-2)"/>
          <g fill="none" stroke="var(--ink-3)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M153 67h16V40h16m-16 27v26h16m-6-59 6 6-6 6m0 41 6 6-6 6"/>
            <path d="M343 40h14v27h14m-28 26h14V67m8-6 6 6-6 6"/>
            <path d="M483 67h14V40h16m-16 27v26h16m-6-59 6 6-6 6m0 41 6 6-6 6"/>
          </g>
          <path d="M20 130h640m-640 41h640" stroke="var(--rule-2)" stroke-width="1.2"/>
          <g fill="var(--surface)" stroke-width="1.5">
            <rect x="20" y="44" width="133" height="46" rx="7" stroke="var(--ink-3)"/>
            <rect x="187" y="18" width="156" height="44" rx="7" stroke="var(--accent)"/>
            <rect x="187" y="71" width="156" height="44" rx="7" stroke="var(--accent)"/>
            <rect x="373" y="44" width="110" height="46" rx="7" fill="var(--accent-tint)" stroke="var(--accent)"/>
            <rect x="515" y="18" width="145" height="44" rx="7" stroke="var(--ok)"/>
            <rect x="515" y="71" width="145" height="44" rx="7" stroke="var(--warn)"/>
          </g>
          <g fill="var(--ink)" font-size="15" font-weight="700" text-anchor="middle">
            <text x="86" y="73">트래픽 입력</text>
            <text x="265" y="37">ConvLSTM</text>
            <text x="265" y="90">GAT</text>
            <text x="428" y="73">Hybrid</text>
            <text x="588" y="46">공격 유형 분류</text>
            <text x="588" y="99">트래픽 예측</text>
          </g>
          <g fill="var(--ink-3)" font-size="12.5" text-anchor="middle">
            <text x="265" y="54">시공간 패턴</text>
            <text x="265" y="107">서비스 간 관계</text>
          </g>
          <g fill="var(--ink)" font-size="15">
            <text x="20" y="156" font-weight="700">CICIDS2018 · Table II</text>
            <text x="330" y="156" text-anchor="middle" fill="var(--ink-3)">ConvLSTM</text>
            <text x="465" y="156" text-anchor="middle" font-weight="700">Hybrid</text>
            <text x="20" y="194">Macro F1</text>
            <text x="20" y="219">Weighted F1</text>
            <text x="20" y="244">Forecast MAE</text>
          </g>
          <g fill="var(--ink-2)" font-size="15" text-anchor="middle" font-family="var(--font-mono)">
            <text x="330" y="194">0.5008</text>
            <text x="330" y="219">0.8417</text>
            <text x="330" y="244">0.0506</text>
          </g>
          <g font-size="15" font-weight="700" text-anchor="middle" font-family="var(--font-mono)">
            <text x="465" y="194" fill="var(--ok)">0.5675</text>
            <text x="465" y="219" fill="var(--ok)">0.8805</text>
            <text x="465" y="244" fill="var(--warn)">0.0597</text>
          </g>
          <g font-size="14" font-weight="700" text-anchor="middle">
            <text x="598" y="207" fill="var(--ok)">분류 개선 ↑</text>
            <text x="598" y="244" fill="var(--warn)">예측 오차 ↑</text>
          </g>
        </svg>`
    },
    "three-zone-cleanup": {
      caption: "Fig. B — 사람 + AI 공용 3구역 폴더 대통합 및 C드라이브 +201.9 GB 확보 (113.4 GB → 315.3 GB)",
      svg: `
        <svg class="blog-svg" viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3구역 폴더 대통합">
          <rect x="14" y="14" width="210" height="148" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="28" y="37" font-size="12.5" font-weight="700" fill="var(--accent)">1구역 · projects\\</text>
          <text x="28" y="55" font-size="10.5" fill="var(--ink-3)">활성 작업실 (AI 안내판 탑재)</text>
          <g font-size="11.5" fill="var(--ink)">
            <text x="28" y="80">• career-hub/ (취준·CV·PT)</text>
            <text x="28" y="100">• creative-hub/ (SONGI·에셋)</text>
            <text x="28" y="120">• my-portfolio/ (블로그·웹)</text>
            <text x="28" y="140">• srpg/ (게임 개발 Git)</text>
          </g>

          <rect x="238" y="14" width="204" height="148" rx="10" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.5"/>
          <text x="252" y="37" font-size="12.5" font-weight="700" fill="var(--ok)">2구역 · Archive\\</text>
          <text x="252" y="55" font-size="10.5" fill="var(--ink-3)">완료 보관함 (Documents)</text>
          <g font-size="11.5" fill="var(--ink)">
            <text x="252" y="80">• 01_석사_연구 (IRIS·논문)</text>
            <text x="252" y="100">• 02_학부_학습_코테</text>
            <text x="252" y="120">• 03_개인자료_기존</text>
            <text x="252" y="140">• 04_영수증_기타</text>
          </g>

          <rect x="456" y="14" width="210" height="148" rx="10" fill="var(--surface)" stroke="var(--ink-3)" stroke-width="1.5"/>
          <text x="470" y="37" font-size="12.5" font-weight="700" fill="var(--ink-2)">3구역 · Downloads\\</text>
          <text x="470" y="55" font-size="10.5" fill="var(--ink-3)">임시함 (초기화 완료)</text>
          <g font-size="11.5" fill="var(--ink)">
            <text x="470" y="80">• 루트 파일: 68개 → 0개</text>
            <text x="470" y="100">• 중복·설치파일: 휴지통</text>
            <text x="470" y="120">• C드라이브: +201.9 GB</text>
            <text x="470" y="140">• undo_log.json 100% 원복</text>
          </g>
        </svg>`
    },
    "fruit-orchestration": {
      caption: "Fig. C — 2026-12-10 Project Fruit 3단계 고속 이터레이션 & 멀티에이전트 무중단 역할 전환 흐름",
      svg: `
        <svg class="blog-svg" viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Project Fruit 고속 이터레이션과 멀티에이전트 무중단 역할 전환 구조">
          <rect x="148" y="10" width="384" height="46" rx="10" fill="var(--ink)" stroke="var(--ink)" stroke-width="1.6"/>
          <text x="340" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--canvas)">인간 디렉터 (실플레이 감각) × 송이 봇 (Orca 관제)</text>
          <text x="340" y="47" text-anchor="middle" font-size="10.5" fill="var(--canvas)" fill-opacity="0.8">실창 플레이테스트 피드백 → 병렬 워크트리 분배 · 무중단 역할 인계</text>

          <g stroke="var(--rule-2)" stroke-width="1.5" fill="none">
            <path d="M340 56v22M118 78h444M118 78v14M340 78v14M562 78v14"/>
            <path d="M118 202v18M340 202v18M562 202v18M118 220h444M340 220v14"/>
          </g>

          <rect x="18" y="92" width="200" height="110" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="118" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent)">01 · 데모 완주 &amp; 3축 감사</text>
          <g font-size="11" fill="var(--ink)">
            <text x="32" y="138">• 9섬·9동료·3페이즈 보스 완주</text>
            <text x="32" y="157">• 아트·기능·재미 P0 15건 해결</text>
            <text x="32" y="176">• UX 6축 29 → 38 → 44 / 60</text>
            <text x="32" y="193" font-weight="700" fill="var(--ok)">• 정리 199.4ms → 4.332ms</text>
          </g>

          <rect x="240" y="92" width="200" height="110" rx="10" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.5"/>
          <text x="340" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok)">02 · 생존 UX 전면 재설계</text>
          <g font-size="11" fill="var(--ink)">
            <text x="254" y="138">• 해무 [살구+수첩] 2장 오프닝</text>
            <text x="254" y="157">• 수첩 습득 서랍 · 호버 인스펙터</text>
            <text x="254" y="176">• 솜인형 일꾼 vs 식량 2/인 유지비</text>
            <text x="254" y="193" font-weight="700" fill="var(--ink-2)">• 메인 컨트롤러 1,052→377줄</text>
          </g>

          <rect x="462" y="92" width="200" height="110" rx="10" fill="var(--surface)" stroke="var(--ink-3)" stroke-width="1.5"/>
          <text x="562" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">03 · 무중단 역할 전환</text>
          <g font-size="11" fill="var(--ink)">
            <text x="476" y="138">• Claude 한도 소진 즉시 인계</text>
            <text x="476" y="157">• Antigravity: 설계·UI·시각 검수</text>
            <text x="476" y="176">• Codex: 코어·밸런스·EXE 빌드</text>
            <text x="476" y="193" font-weight="700" fill="var(--accent)">• 포트폴리오 아카이빙 완료</text>
          </g>

          <rect x="40" y="234" width="600" height="36" rx="9" fill="var(--accent-tint)" stroke="var(--accent)" stroke-width="1.2"/>
          <text x="340" y="257" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">최종 산출물: ProjectFruit.exe 독립 데모 · 1280×720 인게임 도판 4종 · 날짜별 아카이브 &amp; GitHub Pages 배포</text>
        </svg>`
    },
    "fruit-v4-architecture": {
      caption: "Fig. D — 2026-12-11 Project Fruit 4대 전면 전환 (9마녀 V3 본편 · 시안 A UI · 판게아 V4 심리스 대륙 · Pixelbanana 파이프라인)",
      svg: `
        <svg class="blog-svg" viewBox="0 0 680 284" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="2026-12-11 Project Fruit 4대 전면 전환 구조">
          <rect x="116" y="10" width="448" height="46" rx="10" fill="var(--ink)" stroke="var(--ink)" stroke-width="1.6"/>
          <text x="340" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--canvas)">Project Fruit V3 → V4 전면 전환 (게임성 · UI · 월드 · 아트)</text>
          <text x="340" y="47" text-anchor="middle" font-size="10.5" fill="var(--canvas)" fill-opacity="0.82">부스터 카드팩·바둑판 섬·웹형 HUD 전면 폐기 → 고유 세계관·심리스 대륙·칼도트 기반 구축</text>

          <g stroke="var(--rule-2)" stroke-width="1.5" fill="none">
            <path d="M340 56v20M92 76h496M92 76v14M257 76v14M423 76v14M588 76v14"/>
            <path d="M92 206v16M257 206v16M423 206v16M588 206v16M92 222h496M340 222v14"/>
          </g>

          <rect x="16" y="90" width="152" height="116" rx="9" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="92" y="111" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">01 · 9마녀 V3 본편</text>
          <g font-size="10" fill="var(--ink)">
            <text x="24" y="133">• 9마녀 합동 마법 서사</text>
            <text x="24" y="151">• 마녀의 공방 4탭(100%)</text>
            <text x="24" y="169">• 60fps 32광원·오두막</text>
            <text x="24" y="191" font-weight="700" fill="var(--ok)">• 1섬 141.99분 완결</text>
          </g>

          <rect x="181" y="90" width="152" height="116" rx="9" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.5"/>
          <text x="257" y="111" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ok)">02 · 시안 A UI/UX</text>
          <g font-size="10" fill="var(--ink)">
            <text x="189" y="133">• 4종 시안 1:1 비교</text>
            <text x="189" y="151">• 황동 천구의 다이얼</text>
            <text x="189" y="169">• 3색 천 책갈피 마도서</text>
            <text x="189" y="191" font-weight="700" fill="var(--ok)">• 평소 보드 95% 개방</text>
          </g>

          <rect x="347" y="90" width="152" height="116" rx="9" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="423" y="111" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">03 · 판게아 V4 대륙</text>
          <g font-size="10" fill="var(--ink)">
            <text x="355" y="133">• 10,240×7,680 보로노이</text>
            <text x="355" y="151">• 100% 퍼즐 킨츠기 도킹</text>
            <text x="355" y="169">• 16×16 컬링·17단계 줌</text>
            <text x="355" y="191" font-weight="700" fill="var(--ink-2)">• overlap=0, missing=0</text>
          </g>

          <rect x="512" y="90" width="152" height="116" rx="9" fill="var(--surface)" stroke="var(--ink-3)" stroke-width="1.5"/>
          <text x="588" y="111" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">04 · Pixelbanana</text>
          <g font-size="10" fill="var(--ink)">
            <text x="520" y="133">• 4-pass 픽셀 정제 엔진</text>
            <text x="520" y="151">• Lab 압축·#38262E 정리</text>
            <text x="520" y="169">• A/B/C → Style A 확정</text>
            <text x="520" y="191" font-weight="700" fill="var(--accent)">• 꺾임 0 · 잡티 -98~100%</text>
          </g>

          <rect x="40" y="236" width="600" height="36" rx="9" fill="var(--accent-tint)" stroke="var(--accent)" stroke-width="1.2"/>
          <text x="340" y="259" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">다음 단계 연결: Style A Ultra-Clean 기준 전 에셋 211 HD PNG 양산 및 독립 상업 품질 게이트 검증</text>
        </svg>`
    },
    "fruit-hd-gate": {
      caption: "Fig. E — 2026-12-12 Style A Ultra-Clean 211 HD PNG 풀 리마스터 & 독립 상업 품질 게이트(54/60 PASS) 완결 파이프라인",
      svg: `
        <svg class="blog-svg" viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Style A Ultra-Clean 211 HD PNG 리마스터와 독립 상업 품질 게이트 54/60 PASS 구조">
          <rect x="112" y="10" width="456" height="46" rx="10" fill="var(--ink)" stroke="var(--ink)" stroke-width="1.6"/>
          <text x="340" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--canvas)">Style A Ultra-Clean HD 풀 리마스터 100% 완결 &amp; 상업 게이트 PASS</text>
          <text x="340" y="47" text-anchor="middle" font-size="10.5" fill="var(--canvas)" fill-opacity="0.82">Pixelbanana 5단계 · 40° 탑다운 원근 통일 · 독립 60점 검수 · 24/24 자동 회귀 테스트</text>

          <g stroke="var(--rule-2)" stroke-width="1.5" fill="none">
            <path d="M340 56v22M118 78h444M118 78v14M340 78v14M562 78v14"/>
            <path d="M118 202v18M340 202v18M562 202v18M118 220h444M340 220v14"/>
          </g>

          <rect x="18" y="92" width="200" height="110" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="118" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent)">01 · 211 HD PNG 100% 완결</text>
          <g font-size="11" fill="var(--ink)">
            <text x="32" y="138">• 9마녀 40° 탑다운 9인 9색</text>
            <text x="32" y="157">• 122 아이콘(1섬 106/106 HD)</text>
            <text x="32" y="176">• 보스8·적18·UI23·지형9·모션21</text>
            <text x="32" y="193" font-weight="700" fill="var(--ok)">• 엄격감사 EXIT=0 · Mixel 0%</text>
          </g>

          <rect x="240" y="92" width="200" height="110" rx="10" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.5"/>
          <text x="340" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok)">02 · 독립 상업 게이트 PASS</text>
          <g font-size="11" fill="var(--ink)">
            <text x="254" y="138">• 39/60 → 49/60 → 54/60</text>
            <text x="254" y="157">• Art 18 · UI/UX 19 · Atmos 17</text>
            <text x="254" y="176">• 치명/주요 결함 P0=0 · P1=0</text>
            <text x="254" y="193" font-weight="700" fill="var(--ok)">• Claude Code FINAL PASS</text>
          </g>

          <rect x="462" y="92" width="200" height="110" rx="10" fill="var(--surface)" stroke="var(--ink-3)" stroke-width="1.5"/>
          <text x="562" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">03 · 릴리스 &amp; 아카이빙</text>
          <g font-size="11" fill="var(--ink)">
            <text x="476" y="138">• 24/24 스위트 16,909 checks</text>
            <text x="476" y="157">• 0 failures · 0 script errors</text>
            <text x="476" y="176">• ProjectFruit.exe (167.87MB)</text>
            <text x="476" y="193" font-weight="700" fill="var(--accent)">• 60fps 개발일지 3·4화 MP4</text>
          </g>

          <rect x="40" y="234" width="600" height="36" rx="9" fill="var(--accent-tint)" stroke="var(--accent)" stroke-width="1.2"/>
          <text x="340" y="257" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">최종 검증 완료: OpenGL 3.3 실창 스모크 EXIT=0 · 1440px/375px 포트폴리오 검수 &amp; GitHub Pages 배포</text>
        </svg>`
    },
    "fruit-wave-audit": {
      caption: "Fig. F — 2026-12-12 후반 GPT-6.3-Astra 7축 감사(31/70) → Wave 1·2(44/70 PASS) & 3D 카툰 R&D → 2D 본편 재확정",
      svg: `
        <svg class="blog-svg" viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="2026-12-12 후반 7축 상업 감사 Wave 1~2 완치와 3D R&D 비교 흐름">
          <rect x="96" y="10" width="488" height="46" rx="10" fill="var(--ink)" stroke="var(--ink)" stroke-width="1.6"/>
          <text x="340" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--canvas)">7축 상업성 독설 감사 돌파 (31 → 38 → 44/70 PASS) &amp; 3D R&amp;D 검증</text>
          <text x="340" y="47" text-anchor="middle" font-size="10.5" fill="var(--canvas)" fill-opacity="0.82">줌아웃 1:1 픽셀 이름표 · Wave 1 P0 복구 · 실플레이 4대 불편 &amp; 양피지 수첩 · WebGL2 3D 비교</text>

          <g stroke="var(--rule-2)" stroke-width="1.5" fill="none">
            <path d="M340 56v22M118 78h444M118 78v14M340 78v14M562 78v14"/>
            <path d="M118 202v18M340 202v18M562 202v18M118 220h444M340 220v14"/>
          </g>

          <rect x="18" y="92" width="200" height="110" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="118" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent)">01 · Wave 1 신뢰 복구</text>
          <g font-size="11" fill="var(--ink)">
            <text x="32" y="138">• 0.30~1.15x 1:1 픽셀 이름표</text>
            <text x="32" y="157">• 7축 감사 31/70 → P0 5건 완치</text>
            <text x="32" y="176">• 배식 경고·실두께·자동 정지</text>
            <text x="32" y="193" font-weight="700" fill="var(--ok)">• 24/24 테스트 17,003 checks</text>
          </g>

          <rect x="240" y="92" width="200" height="110" rx="10" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.5"/>
          <text x="340" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok)">02 · Wave 2 &amp; 교차 PASS</text>
          <g font-size="11" fill="var(--ink)">
            <text x="254" y="138">• 실플레이 제보 4대 불편 완치</text>
            <text x="254" y="157">• 2쪽 양피지 수첩(px 문구 0)</text>
            <text x="254" y="176">• R1 38(24건 수정)→R2 44/70</text>
            <text x="254" y="193" font-weight="700" fill="var(--ok)">• 21,162 checks · 54일 89/89</text>
          </g>

          <rect x="462" y="92" width="200" height="110" rx="10" fill="var(--surface)" stroke="var(--ink-3)" stroke-width="1.5"/>
          <text x="562" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">03 · 3D R&amp;D → 2D 확정</text>
          <g font-size="11" fill="var(--ink)">
            <text x="476" y="138">• Nano Banana 3D 툰 3종 보드</text>
            <text x="476" y="157">• WebGL2 59.97fps 오프라인</text>
            <text x="476" y="176">• 9마녀×13예장 확장성 비교</text>
            <text x="476" y="193" font-weight="700" fill="var(--accent)">• 2D 픽셀 본편 노선 재확정</text>
          </g>

          <rect x="40" y="234" width="600" height="36" rx="9" fill="var(--accent-tint)" stroke="var(--accent)" stroke-width="1.2"/>
          <text x="340" y="257" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">다음 단계 연결: 10대 영역 49개 세부 항목 95점 달성 자율 마라톤(이중 만장일치 검수) 돌입</text>
        </svg>`
    },
    "fruit-target95-marathon": {
      caption: "Fig. G — 2026-12-13 10대 영역 49개 세부 항목 95점 자율 마라톤 — Gemini 4 Neon & Claude Code Opus 5.5 4라운드 이중 만장일치 PASS (49/49)",
      svg: `
        <svg class="blog-svg" viewBox="0 0 680 284" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="10대 영역 49개 세부 항목 95점 달성 4라운드 이중 만장일치 PASS 구조">
          <rect x="88" y="10" width="504" height="46" rx="10" fill="var(--ink)" stroke="var(--ink)" stroke-width="1.6"/>
          <text x="340" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--canvas)">10대 영역 49개 세부 항목 95+ 자율 마라톤 — 49/49 이중 만장일치 PASS</text>
          <text x="340" y="47" text-anchor="middle" font-size="10.5" fill="var(--canvas)" fill-opacity="0.82">GPT-6.3-Astra 구현 ↔ Gemini 4 Neon + Claude Code Opus 5.5 적대적 QA (NOT ASSESSED 봉쇄)</text>

          <g stroke="var(--rule-2)" stroke-width="1.5" fill="none">
            <path d="M340 56v20M92 76h496M92 76v14M257 76v14M423 76v14M588 76v14"/>
            <path d="M92 206v16M257 206v16M423 206v16M588 206v16M92 222h496M340 222v14"/>
          </g>

          <rect x="16" y="90" width="152" height="116" rx="9" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.5"/>
          <text x="92" y="111" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ok)">01 · 이중 4라운드 PASS</text>
          <g font-size="10" fill="var(--ink)">
            <text x="24" y="133">• Neon: 3→16→46→49</text>
            <text x="24" y="151">  (평균 95.6 · 최저 95)</text>
            <text x="24" y="169">• Opus: 3→18→41→49</text>
            <text x="24" y="191" font-weight="700" fill="var(--ok)">• 10/10 전 영역 95+ PASS</text>
          </g>

          <rect x="181" y="90" width="152" height="116" rx="9" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="257" y="111" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">02 · 48kHz 오디오</text>
          <g font-size="10" fill="var(--ink)">
            <text x="189" y="133">• 다성부 BGM 19곡</text>
            <text x="189" y="151">• 합체곡·승리곡 분리</text>
            <text x="189" y="169">• LUFS 0.38 · 드롭 0</text>
            <text x="189" y="191" font-weight="700" fill="var(--accent)">• 전용 12종 SFX 완비</text>
          </g>

          <rect x="347" y="90" width="152" height="116" rx="9" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="423" y="111" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">03 · 캐릭터·V5 연출</text>
          <g font-size="10" fill="var(--ink)">
            <text x="355" y="133">• 실루엣 ≥145px · 1,638f</text>
            <text x="355" y="151">• 감정 45종 · 편지 54통</text>
            <text x="355" y="169">• V5 카드 226 · VFX 청산</text>
            <text x="355" y="191" font-weight="700" fill="var(--ink-2)">• 합체 리본·보스·엔딩</text>
          </g>

          <rect x="512" y="90" width="152" height="116" rx="9" fill="var(--surface)" stroke="var(--ink-3)" stroke-width="1.5"/>
          <text x="588" y="111" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">04 · 설계·성능·EXE</text>
          <g font-size="10" fill="var(--ink)">
            <text x="520" y="133">• 8섬 복구·규칙·수호자</text>
            <text x="520" y="151">• 공백 561.6→173.9s</text>
            <text x="520" y="169">• 193장 p95 13.101ms</text>
            <text x="520" y="191" font-weight="700" fill="var(--ok)">• 25/25 · 22,685 checks</text>
          </g>

          <rect x="40" y="236" width="600" height="36" rx="9" fill="var(--accent-tint)" stroke="var(--accent)" stroke-width="1.2"/>
          <text x="340" y="259" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">최종 릴리스: 실창 126컷 · 라벨교차 0/1,793 · 도트불일치 0/7,054 · ProjectFruit.exe 214.45MB (EXIT=0)</text>
        </svg>`
    }
  };

  function diagramStackHtml(keys = []) {
    const diagrams = (keys || []).map((key) => DIAGRAMS[key]).filter((diagram) => diagram?.svg);
    if (!diagrams.length) return "";

    return `<div class="diagram-stack">${diagrams.map((diagram) => `
      <figure class="diagram-figure">
        <div class="diagram-plate">${diagram.svg}</div>
        <figcaption class="figure-note">${escapeHtml(diagram.caption)}</figcaption>
      </figure>`).join("")}</div>`;
  }

  function imgHtml(src, alt, className, { eager = false } = {}) {
    const size = FIG_SIZE[src];
    const dims = size ? ` width="${size[0]}" height="${size[1]}"` : "";
    return `<img class="${className}" src="${escapeHtml(src)}" alt="${escapeHtml(alt)}"${dims} ${eager ? "" : 'loading="lazy" '}decoding="async">`;
  }

  // Editorial caption override per image (keyed by src); the raw caption stays in the data file.
  function figCopy(figure) {
    const o = (ed.figures || {})[figure?.src];
    return o ? { ...figure, ...o } : figure;
  }

  function figureTriggerAttributes(figure) {
    figure = figCopy(figure);
    return `data-lightbox-src="${escapeHtml(figure.src)}" data-lightbox-caption="${escapeHtml(figure.title + " — " + figure.caption)}" aria-label="${escapeHtml(figure.title)} 크게 보기" aria-haspopup="dialog"`;
  }

  // Figure layout: 1 figure → one wide column; 2+ → two columns, panoramas span the row;
  // an odd number of regular figures promotes the first one to a full-width hero.
  function figureGalleryHtml(figures = [], opts = {}) {
    if (!figures.length) return "";
    const regular = figures.filter((f) => !isPanorama(f.src));
    const promoteFirst = figures.length > 1 && regular.length % 2 === 1;
    const layout = figures.length === 1 ? "fig-grid-single" : "fig-grid-multi";
    const plateCls = opts.plateStyle === "game" ? " is-game-plate" : opts.plateStyle === "edge" ? " is-edge" : "";

    return `<div class="fig-grid ${layout}">${figures.map((figure) => {
      const wide = figures.length > 1 && (isPanorama(figure.src) || (promoteFirst && figure === regular[0]));
      const matExtra = plateCls || (isArt(figure.src) ? " is-art" : "");
      return `
      <figure class="fig-card${wide ? " is-wide" : ""}${isPanorama(figure.src) ? " is-pano" : ""}">
        <button type="button" class="fig-mat${matExtra}" ${figureTriggerAttributes(figure)}>
          ${imgHtml(figure.src, figure.alt || figure.title, "fig-img")}
          <span class="fig-zoom">${ICONS.zoom}</span>
        </button>
        <figcaption class="fig-caption">
          <strong>${escapeHtml(figure.title)}</strong>
          <span>${escapeHtml(figCopy(figure).caption)}</span>
        </figcaption>
      </figure>`;
    }).join("")}</div>`;
  }

  // --- Theme ---
  const themeBtn = $("theme-toggle");
  const themeListeners = [];

  function readSavedTheme() {
    try {
      const t = localStorage.getItem("portfolio-theme");
      return t === "light" || t === "dark" ? t : null;
    } catch (_) {
      return null;
    }
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) {
      try { localStorage.setItem("portfolio-theme", theme); } catch (_) {}
    }
    themeBtn.setAttribute("aria-label", theme === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환");
    themeListeners.forEach((fn) => fn(theme));
  }

  const darkMq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  applyTheme(readSavedTheme() || (darkMq && darkMq.matches ? "dark" : "light"), false);

  themeBtn.addEventListener("click", () => {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
  });
  if (darkMq && darkMq.addEventListener) {
    darkMq.addEventListener("change", (e) => {
      if (!readSavedTheme()) applyTheme(e.matches ? "dark" : "light", false);
    });
  }

  // --- Labels ---
  function projectScopeLabel(p) {
    return p.scopeLabel || (p.scope === "academic" ? "대학 · 산학" : "개인 프로젝트");
  }
  const projectStatus = (p) => projectCopy(p).status || p.status || "";
  const shortDate = (iso) => String(iso || "").replace(/^\d{4}-(\d{2})-(\d{2})$/, (_, m, d) => `${Number(m)}.${Number(d)}`);
  const periodLabel = (p) => String(p.period || "").replace(/\s*—\s*/g, " – ");

  function extLinkHtml(lnk, cls = "text-link") {
    return `<a class="${cls}" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lnk.label)}${ICONS.external}${NEW_TAB}</a>`;
  }

  // --- Home ---
  function renderHome() {
    const p = data.profile;
    const prof = ed.profile || {};

    const brandName = $("brand-name");
    const brandEn = p.nameEn || "Dongchan Kim";
    if (brandName) {
      brandName.innerHTML = `<em class="wm-name">${escapeHtml(brandEn)}</em> <span class="wm-sep">/</span> <span class="wm-role">R&amp;D Portfolio</span>`;
      const brandLink = brandName.closest("a.wordmark");
      if (brandLink) brandLink.setAttribute("aria-label", `${brandEn} / R&D Portfolio 홈`);
    }
    $("hero-name").textContent = p.nameKo;
    if (prof.affiliation) { $("hero-affil").textContent = prof.affiliation; $("persona-role").textContent = prof.affiliation; }
    if (prof.fields) { $("hero-fields").textContent = prof.fields.join(" · "); $("persona-fields").textContent = prof.fields.join(" · "); }

    const gh = (p.links || []).find((l) => /github/i.test(l.url));
    $("hero-ext-links").innerHTML = `<a class="text-link" href="#/cv">이력</a><a class="text-link" href="#/research">연구 · 논문</a>${gh ? extLinkHtml(gh) : ""}`;
    $("home-work-all").textContent = `전체 프로젝트 ${LISTED.length}`;

    $("footer-name").textContent = p.nameKo;
    if ($("logs-id-name")) {
      $("logs-id-name").textContent = p.nameKo;
      if (prof.affiliation) $("logs-id-affil").textContent = prof.affiliation;
      if (prof.fields) $("logs-id-fields").textContent = prof.fields.join(" · ");
    }
    $("footer-meta").textContent = `최근 기록 ${data.logs[0]?.date || p.startedAt}`;

    renderHomeWork();
    renderHomeDays();
  }

  // Home gallery: completed work only (in-progress projects such as SONG2 stay off the home page).
  // focus/zoom frame the legible part of dense paper figures so every card reads as a cover.
  const ATLAS = [
    { id: "proj-soda", focus: "50% 50%", zoom: 1 },
    { id: "proj-unlearning", focus: "50% 50%", zoom: 1, fit: "contain" },
    { id: "proj-speech-deepfake", focus: "0% 0%", zoom: 1.7 },
    { id: "proj-ksl", focus: "100% 84%", zoom: 2 },
    { id: "proj-timeseries-ad", focus: "0% 0%", zoom: 1.7 },
    { id: "proj-network-traffic", focus: "56% 50%", zoom: 1 }
  ];
  const HOME_HIDDEN = new Set(["proj-song2", "proj-fruit"]);
  // Screen cover: editorial override (e.g. SONG2's character-free UI cover) → data cover → first figure
  function coverSrcOf(p) {
    if (!p) return "";
    const o = (ed.projects || {})[p.id];
    return (o && o.cover) || p.cover || p.figures?.[0]?.src || "";
  }
  function renderHomeWork() {
    const list = ATLAS.map((x) => ({ ...x, p: projectById[x.id] })).filter((x) => x.p && !HOME_HIDDEN.has(x.id));
    if (!list.length) return;
    $("home-work").innerHTML = `<ol class="atlas-field">${list.map(({ p, focus, zoom, fit }) => {
      const c = projectCopy(p);
      const src = coverSrcOf(p);
      const fig = (p.figures || []).find((x) => x.src === src);
      const alt = fig ? fig.alt : `${c.name} 대표 이미지`;
      const venue = projectStatus(p);
      return `
      <li class="atlas-item"${toneAttr(p)}>
        <a class="atlas-link" href="${projectHref(p)}">
          <span class="atlas-print${isArt(src) ? " is-art" : ""}" style="--focus:${focus};--zoom:${zoom}${fit ? `;--fit:${fit}` : ""}">${imgHtml(src, alt, "atlas-img")}</span>
          <span class="atlas-cap">
            <span class="title-line">${typeBadge(p)}<strong class="atlas-name">${escapeHtml(c.name)}</strong></span>
            <span class="atlas-subject">${escapeHtml(c.subject)}</span>
            <span class="atlas-meta-line"><span>${escapeHtml(venue)}</span><span class="tabular">${escapeHtml(periodLabel(p))}</span></span>
          </span>
        </a>
      </li>`;
    }).join("")}</ol>`;
  }

  function renderHomeDays() {
    const dates = uniqueDates().slice(0, 4);
    $("home-days").innerHTML = `<ol class="day-cards">${dates.map((d) => {
      const c = dayCopy(d);
      const meta = formatDayMeta(d);
      return `
      <li>
        <a class="day-card" href="#/day/${encodeURIComponent(d)}">
          <time class="day-card-date tabular" datetime="${escapeHtml(d)}">${escapeHtml(shortDate(d))}<span>${escapeHtml(meta.weekday)}</span></time>
          <strong class="day-card-title">${escapeHtml(c.title)}</strong>
          ${c.changes.length ? `<span class="day-card-changes">${c.changes.slice(0, 3).map(dayChangeText).map(escapeHtml).join(" · ")}</span>` : ""}
        </a>
      </li>`;
    }).join("")}</ol>`;
  }

  // --- Research ---
  function resultsHtml(results, cls = "results") {
    if (!(results || []).length) return "";
    const gridCls = results.length === 2 || results.length === 4 ? `${cls} results-even` : cls;
    return `<dl class="${gridCls}">${results.map((r) => `
      <div class="result">
        <dt>${escapeHtml(r.label)}</dt>
        <dd><span class="result-value tabular">${escapeHtml(r.value)}</span>${r.condition ? `<span class="result-cond">${escapeHtml(r.condition)}</span>` : ""}</dd>
      </div>`).join("")}</dl>`;
  }

  function termsHtml(terms) {
    if (!(terms || []).length) return "";
    return `<dl class="terms">${terms.map((t) => `<div><dt>${escapeHtml(t.term)}</dt><dd>${escapeHtml(t.def)}</dd></div>`).join("")}</dl>`;
  }

  function storyBlocksHtml(story) {
    const rows = [["문제", story.why], ["접근", story.how], ["결과", story.result]].filter((r) => r[1]);
    if (!rows.length) return "";
    return `<dl class="story">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${escapeHtml(v)}</dd></div>`).join("")}</dl>`;
  }

  function rawMetricsHtml(metrics) {
    if (!(metrics || []).length) return "";
    return `<dl class="raw-metrics">${metrics.map((m) => `
      <div><dt>${escapeHtml(m.label)}</dt><dd><strong class="tabular">${escapeHtml(m.value)}</strong> ${escapeHtml(m.note || m.sub || "")}</dd></div>`).join("")}</dl>`;
  }

  function pubCopy(pub) {
    return (ed.publications || {})[pub.id] || {};
  }

  function renderResearch() {
    const me = data.profile.nameEn;
    const pubs = data.publications || [];
    const patents = data.patents || [];
    $("research-meta").textContent = `논문 ${pubs.length}편 · 특허 출원 ${patents.length}건`;

    $("pub-list").innerHTML = pubs.map((pub) => {
      const proj = projectById[PUB_TO_PROJECT[pub.id]];
      const c = pubCopy(pub);
      const story = pub.story || {};
      const lead = (pub.figures || [])[0];
      return `
      <li class="pub" id="${escapeHtml(pub.id)}"${toneAttr(proj)}>
        <article aria-labelledby="${escapeHtml(pub.id)}-title">
          <h2 class="pub-topic" id="${escapeHtml(pub.id)}-title">${escapeHtml(c.topic || pub.title)}</h2>
          <p class="pub-meta"><strong>${escapeHtml(pub.venue)}</strong><span>${escapeHtml(pub.roleBadge)}</span><span class="tabular">${escapeHtml(pub.month)}</span></p>
          <p class="pub-title" lang="en">${escapeHtml(pub.title)}</p>
          <div class="pub-grid">
            <div class="pub-text">
              ${termsHtml(c.terms)}
              <section class="pub-block" aria-label="대표 결과">
                <h3 class="block-label">대표 결과</h3>
                ${c.results ? resultsHtml(c.results) : rawMetricsHtml(pub.metrics)}
              </section>
              <p class="action-row">
                ${proj ? `<a class="btn btn-line btn-sm" href="${projectHref(proj)}">연구 상세 ${ICONS.next}</a>` : ""}
                ${(pub.links || []).map((l) => extLinkHtml(l)).join("")}
              </p>
            </div>
            ${lead ? `
            <figure class="pub-figure">
              <button type="button" class="fig-mat" ${figureTriggerAttributes(lead)}>${imgHtml(lead.src, lead.alt || lead.title, "fig-img")}<span class="fig-zoom">${ICONS.zoom}</span></button>
              <figcaption>${escapeHtml(lead.title)}</figcaption>
            </figure>` : ""}
          </div>
          <details class="more">
            <summary>논문 정보 · 전체 수치 · 도판</summary>
            <div class="more-body">
              <p class="more-row"><span class="block-label">저자</span><span>${highlightAuthor(pub.authors, me)}</span></p>
              <p class="more-row"><span class="block-label">초록 요약</span><span>${escapeHtml(pub.summary)}</span></p>
              ${storyBlocksHtml(story)}
              <h3 class="block-label">논문 수치 원문</h3>
              ${rawMetricsHtml(pub.metrics)}
              ${figureGalleryHtml(pub.figures)}
              ${diagramStackHtml(pub.diagramKey ? [pub.diagramKey] : pub.diagramKeys)}
              ${(pub.stack || []).length ? `<p class="more-row"><span class="block-label">기술</span><span>${pub.stack.map(escapeHtml).join(", ")}</span></p>` : ""}
            </div>
          </details>
        </article>
      </li>`;
    }).join("");

    const block = $("patent-block");
    if (!patents.length) {
      block.hidden = true;
      return;
    }
    block.innerHTML = `
      <h2 class="group-head">특허</h2>
      ${patents.map((pt) => `
        <div class="patent-row">
          <p class="patent-title">${escapeHtml(pt.title)}</p>
          <p class="patent-meta"><span class="tabular">${escapeHtml(pt.number)}</span><span>${escapeHtml(pt.status)}</span></p>
          <p class="patent-inventors">발명자 ${highlightAuthor(pt.inventors, me)}</p>
        </div>`).join("")}`;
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
      .map((cat) => `
        <button type="button" class="filter-btn" data-cat="${escapeHtml(cat)}" aria-pressed="${state[stateKey] === cat}">
          <span class="f-label">${escapeHtml(cat)}</span>
          <span class="f-count tabular">${cat === ALL ? items.length : counts[cat]}</span>
        </button>`)
      .join("");

    container.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      state[stateKey] = btn.dataset.cat;
      syncFilter(containerId, stateKey);
      onChange();
      armReveals($(containerId).closest(".page-view"));
    });
  }

  // Labelled filter rows (e.g. 연구 / 구현). Options without any item are not shown.
  function setupGroupedFilter(containerId, groups, total, stateKey, onChange) {
    const container = $(containerId);
    if (!container) return;
    const btn = (key, label, count) => `
        <button type="button" class="filter-btn" data-cat="${escapeHtml(key)}" aria-pressed="${state[stateKey] === key}">
          <span class="f-label">${escapeHtml(label)}</span>
          <span class="f-count tabular">${count}</span>
        </button>`;
    if (groups.length === 1) {   // single labelled row: label · 전체 · options
      const g = groups[0];
      container.innerHTML = `<div class="filter-row is-inline" role="group" aria-label="${escapeHtml(g.label)}"><span class="filter-row-label">${escapeHtml(g.label)}</span>${btn(ALL, ALL, total)}${g.options.filter((o) => o.count > 0).map((o) => btn(o.key, o.label, o.count)).join("")}</div>`;
    } else container.innerHTML = `${btn(ALL, ALL, total)}${groups.map((g) => {
      const opts = g.options.filter((o) => o.count > 0);
      if (!opts.length) return "";
      return `<div class="filter-row" role="group" aria-label="${escapeHtml(g.label)}"><span class="filter-row-label">${escapeHtml(g.label)}</span>${opts.map((o) => btn(o.key, o.label, o.count)).join("")}</div>`;
    }).join("")}`;
    container.addEventListener("click", (e) => {
      const b = e.target.closest(".filter-btn");
      if (!b) return;
      state[stateKey] = b.dataset.cat;
      syncFilter(containerId, stateKey);
      onChange();
      armReveals(container.closest(".page-view"));
    });
  }

  function syncFilter(containerId, stateKey) {
    $(containerId)
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === state[stateKey])));
  }

  const PROJECT_SCOPE_GROUPS = [
    { key: "academic", label: "대학 · 산학" },
    { key: "personal", label: "개인 프로젝트" }
  ];

  // --- Projects Index ---
  function coverHtml(p, className) {
    const src = coverSrcOf(p);
    if (!src) return "";
    const fig = (p.figures || []).find((f) => f.src === src);
    const alt = fig ? fig.alt : `${projectCopy(p).name} 대표 이미지`;
    return `<span class="${className}${isArt(src) ? " is-art" : ""}">${imgHtml(src, alt, "cover-img")}</span>`;
  }

  function projectCardHtml(p) {
    const c = projectCopy(p);
    return `
      <article class="pcard" id="card-${escapeHtml(p.id)}"${toneAttr(p)}>
        <a class="pcard-link" href="${projectHref(p)}">
          ${coverHtml(p, "pcard-cover")}
          <span class="pcard-body">
            <span class="title-line">${typeBadge(p)}<span class="pcard-title">${escapeHtml(c.name)}</span></span>
            <span class="pcard-subject">${escapeHtml(c.subject)}</span>
            <span class="pcard-meta"><span class="tabular">${escapeHtml(periodLabel(p))}</span><span>${escapeHtml(projectStatus(p))}</span></span>
          </span>
        </a>
      </article>`;
  }

  function renderProjects() {
    const container = $("project-list");
    const all = LISTED;
    const typeCounts = PROJECT_TYPES.map((t) => `${t.label} ${all.filter((p) => projectType(p) === t.key).length}`).join(" · ");
    $("projects-meta").textContent = `${all.length}개 · 연구 분야 ${PROJECT_FIELDS.length} · ${typeCounts}`;
    const list = all.filter((p) =>
      (state.projectCategory === ALL || projectField(p) === state.projectCategory) &&
      (state.projectType === ALL || projectType(p) === state.projectType));

    if (!list.length) {
      container.innerHTML = `<div class="empty-state"><p>해당 조건의 프로젝트 없음</p><button type="button" class="btn btn-line" id="project-reset">필터 초기화</button></div>`;
      return;
    }
    const groups = PROJECT_FIELDS.concat([{ key: "etc", label: "기타" }]);
    container.innerHTML = groups.map((group) => {
      const items = list.filter((p) => projectField(p) === group.key);
      if (!items.length) return "";
      return `
        <section class="project-group" aria-labelledby="proj-group-${group.key}">
          <h2 class="group-title" id="proj-group-${group.key}">${escapeHtml(group.label)} <span class="count tabular">${items.length}</span></h2>
          <div class="pcard-grid">${items.map((p) => projectCardHtml(p)).join("")}</div>
        </section>`;
    }).join("");
  }

  // --- Project Detail Page ---
  function relatedLogRowsHtml(logs) {
    return `<ol class="log-rows">${logs.map((l) => {
      const c = logCopy(l);
      return `<li><a href="#/day/${encodeURIComponent(l.date)}#${encodeURIComponent(l.id)}"><time class="tabular" datetime="${escapeHtml(l.date)}">${escapeHtml(l.date)}</time><span>${escapeHtml(c.title)}</span></a></li>`;
    }).join("")}</ol>`;
  }

  // Organization without the contribution/role note ("기여도 …") kept in the raw data.
  const orgLabel = (org) => String(org || "").replace(/\s*\((?:기여도|기여)[^)]*\)/g, "").replace(/\s*·\s*$/, "").trim();

  function sodaSceneHtml() {
    const h = ed.hero || {};
    return `
        <figure class="soda" id="soda" aria-labelledby="soda-caption">
          <div class="soda-frame" id="soda-frame">
            <svg class="soda-scene" id="soda-scene" viewBox="150 24 480 360" role="group" aria-labelledby="soda-desc">
              <desc id="soda-desc">${escapeHtml(h.description || "SODA 개념 장면")}</desc>
            </svg>
            <ul class="soda-legend" aria-hidden="true">
              <li class="is-dov"><svg viewBox="0 0 28 14"><path d="M4 2a9 9 0 0 1 0 10M10 0.5a14 14 0 0 1 0 13M16 -1a19 19 0 0 1 0 16" /></svg><span><b>발화 방향</b> DOV · 화자 기준</span></li>
              <li class="is-doa"><svg viewBox="0 0 28 14"><circle cx="5" cy="7" r="3" /><path d="M8 7h18M21 3l5 4-5 4" /></svg><span><b>도래 방향</b> DOA · 마이크 배열 기준</span></li>
            </ul>
            <p class="soda-phase" id="soda-phase" aria-hidden="true"></p>
            <button type="button" class="soda-toggle" id="soda-toggle" aria-pressed="false" aria-label="장면 일시정지">
              <svg class="icon icon-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="3.6" height="14" rx="1"/><rect x="13.9" y="5" width="3.6" height="14" rx="1"/></svg>
              <svg class="icon icon-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.6v12.8a.8.8 0 0 0 1.2.7l10.2-6.4a.8.8 0 0 0 0-1.4L9.2 4.9A.8.8 0 0 0 8 5.6z"/></svg>
            </button>
          </div>
          <figcaption class="soda-caption" id="soda-caption">${escapeHtml(h.hint || "화자 끌기 · 방향 고리 회전")} · 화살표 키 조작</figcaption>
        </figure>`;
  }

  const PRODUCT_IDS = new Set([
    "proj-song2", "proj-auth-flow", "proj-my-portfolio", "proj-ai-workspace-hub",
    "proj-ax-monitor", "proj-dialogue-qa", "proj-daily-brief"
  ]);
  function projectArchetype(p) {
    if (projectField(p) === "game") return "game";
    if (PRODUCT_IDS.has(p.id)) return "product";
    return "research";
  }

  function bandHtml(id, title, enTitle, bodyHtml, { count = null, note = "" } = {}) {
    if (!bodyHtml) return "";
    return `
      <section class="pd-band" aria-labelledby="${escapeHtml(id)}">
        <div class="pd-band-head">
          <h2 class="pd-band-title" id="${escapeHtml(id)}">${escapeHtml(title)}${count != null ? ` <span class="count tabular">${count}</span>` : ""}${enTitle ? `<em lang="en">${escapeHtml(enTitle)}</em>` : ""}</h2>
          ${note ? `<p class="pd-band-note">${escapeHtml(note)}</p>` : ""}
        </div>
        <div class="pd-band-body">${bodyHtml}</div>
      </section>`;
  }

  // Typographic thumbnails for sub-studies (no screenshots exist): drawn with theme colors.
  const FURTHER_THUMBS = {
    "proj-soundr-orientation": `
      <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false">
        <rect x="0" y="0" width="320" height="200" class="ft-bg"/>
        <path d="M24 150H296" class="ft-rule"/>
        <path d="M40 40H150V150" class="ft-room"/><path d="M170 40H280V150" class="ft-room is-new"/>
        <text x="40" y="30" class="ft-label">기존 방</text><text x="170" y="30" class="ft-label">새 방</text>
        <circle cx="80" cy="110" r="11" class="ft-speaker"/><path d="M92 104l40-22M124 78l8 4-6 7" class="ft-dov"/>
        <circle cx="210" cy="110" r="11" class="ft-speaker"/><path d="M222 104l40-22M254 78l8 4-6 7" class="ft-dov"/>
        <rect x="128" y="132" width="10" height="10" rx="2" class="ft-mic"/><rect x="258" y="132" width="10" height="10" rx="2" class="ft-mic"/>
      </svg>`,
    "proj-cmu-dov-audit": `
      <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false">
        <rect x="0" y="0" width="320" height="200" class="ft-bg"/>
        <path d="M24 150H296" class="ft-rule"/>
        ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M40 ${44 + i * 17}${Array.from({ length: 22 }, (_, k) => ` l8 ${((k * 7 + i * 5) % 9) - 4}`).join("")}" class="ft-wave${i === 0 ? " is-pick" : ""}"/>`).join("")}
        <path d="M232 64l10 10 20-22" class="ft-check"/><path d="M232 104l10 10 20-22" class="ft-check"/>
        <text x="222" y="146" class="ft-label">WAV 검사</text>
      </svg>`
  };
  const FURTHER_DESC = {
    "proj-soundr-orientation": "4채널 발화 방향 추정과 새 방 일반화 실험",
    "proj-cmu-dov-audit": "공개 음성 4채널로 학습한 8방향 추정 모델과 화자·문장 분리 평가"
  };
  function furtherResearchHtml(items) {
    return `<ul class="further-list">${items.map((child) => {
      const cc = projectCopy(child);
      return `
        <li>
          <a class="further-card" href="${projectHref(child)}">
            <span class="further-thumb">${FURTHER_THUMBS[child.id] || ""}</span>
            <span class="further-text">
              <span class="further-kicker">하위 실험 · ${escapeHtml(projectStatus(child))}</span>
              <strong class="further-name">${escapeHtml(cc.name)}</strong>
              <span class="further-sub">${escapeHtml(FURTHER_DESC[child.id] || cc.subject)}</span>
              <span class="further-more">상세 보기 ${ICONS.next}</span>
            </span>
          </a>
        </li>`;
    }).join("")}</ul>`;
  }

  let sodaCtl = null;
  function renderExperimentPanels(container, experiments) {
    container.querySelectorAll(".experiment-chart").forEach((chart, index) => {
      const experiment = experiments.charts[index];
      const selector = chart.querySelector("select");
      const plot = chart.querySelector(".experiment-plot");
      const context = chart.querySelector(".experiment-context");
      const detail = chart.querySelector(".experiment-detail");
      const format = (value) => `${value.toFixed(2)}${experiment.unit}`;

      function draw() {
        const view = experiment.views[Number(selector?.value || 0)];
        context.textContent = view.context;
        detail.textContent = "";
        plot.innerHTML = `
          <div class="experiment-scale tabular" aria-hidden="true"><span>0${experiment.unit}</span><span>${experiment.max}${experiment.unit}</span></div>
          ${experiment.goal ? `<p class="experiment-goal">${experiment.goal}${experiment.unit} 목표선</p>` : ""}
          <ul>${view.rows.map(([label, value, , role, segments], rowIndex) => `
            <li><button class="experiment-row" type="button" data-row="${rowIndex}" aria-pressed="false">
              <span>${escapeHtml(label)}${role ? ` <small>${escapeHtml(role)}</small>` : ""}</span>
              <strong class="tabular">${format(value)}</strong>
              <span class="experiment-track" aria-hidden="true">
                ${segments
                  ? segments.map((width, i) => `<span class="experiment-segment experiment-bin-${i}" style="width:${width}%"></span>`).join("")
                  : `<span class="experiment-fill" style="width:${100 * value / experiment.max}%"></span>`}
                ${experiment.goal ? `<span class="experiment-marker" style="left:${100 * experiment.goal / experiment.max}%"></span>` : ""}
              </span>
            </button></li>`).join("")}</ul>`;
      }

      selector?.addEventListener("change", draw);
      plot.addEventListener("click", (event) => {
        const button = event.target.closest(".experiment-row");
        if (!button) return;
        const view = experiment.views[Number(selector?.value || 0)];
        const [label, value, note] = view.rows[Number(button.dataset.row)];
        plot.querySelector('[aria-pressed="true"]')?.setAttribute("aria-pressed", "false");
        button.setAttribute("aria-pressed", "true");
        detail.textContent = `${label} · ${format(value)}. ${note}`;
      });
      draw();
    });
  }

  function experimentPanelsHtml(experiments) {
    return `${experiments.charts.map((chart, index) => `
      <figure class="experiment-chart" aria-labelledby="experiment-title-${index}">
        <figcaption id="experiment-title-${index}">${escapeHtml(chart.title)}</figcaption>
        ${chart.views.length > 1 ? `<label class="experiment-select">${escapeHtml(chart.selector)}
          <select>${chart.views.map((view, i) => `<option value="${i}">${escapeHtml(view.label)}</option>`).join("")}</select>
        </label>` : ""}
        <p class="experiment-context" role="status"></p>
        ${chart.legend ? `<ul class="experiment-legend">${chart.legend.map((item, i) => `<li><span class="experiment-bin-${i}" aria-hidden="true"></span>${escapeHtml(item)}</li>`).join("")}</ul>` : ""}
        <div class="experiment-plot"></div>
        <p class="experiment-detail" role="status"></p>
      </figure>`).join("")}
      <table class="experiment-methods">
        <caption>방법 비교</caption>
        <thead><tr><th scope="col">버전</th><th scope="col">입력과 학습 방식</th></tr></thead>
        <tbody>${experiments.methods.map(([version, description]) => `
          <tr><th scope="row">${escapeHtml(version)}</th><td>${escapeHtml(description)}</td></tr>`).join("")}</tbody>
      </table>
      <p class="experiment-source">${escapeHtml(experiments.source)}</p>`;
  }

  function renderProjectDetail(projectId) {
    const rootEl = $("project-detail-root");
    const p = projectById[projectId];
    const idx = LISTED.indexOf(p);
    const parentP = p && p.parentId ? projectById[p.parentId] : null;
    rootEl.removeAttribute("data-tone");
    rootEl.removeAttribute("data-kind");
    if (!p) {
      rootEl.innerHTML = `
        <div class="empty-state">
          <p>프로젝트 없음 — 주소 확인 필요</p>
          <a href="#/projects" class="btn btn-line">프로젝트 목록</a>
        </div>`;
      return;
    }
    const kind = projectArchetype(p);
    if (p.tone) rootEl.setAttribute("data-tone", p.tone);
    rootEl.setAttribute("data-kind", kind);

    const c = projectCopy(p);
    const pub = c.publicationId ? (data.publications || []).find((x) => x.id === c.publicationId) : null;
    const pc = pub ? pubCopy(pub) : {};
    const story = { ...projectStory(p), ...(c.story || {}) };
    const relLogs = logsForProject(p.id);
    const prevP = idx > 0 ? LISTED[idx - 1] : null;
    const nextP = idx >= 0 && idx < LISTED.length - 1 ? LISTED[idx + 1] : null;
    const siblings = parentP ? childrenOf(parentP.id) : [];
    const sibling = parentP ? siblings[(siblings.indexOf(p) + 1) % siblings.length] : null;
    const figures = p.figures || [];
    const diagrams = diagramStackHtml(p.diagramKey ? [p.diagramKey] : p.diagramKeys);
    const coverSrc = coverSrcOf(p);
    const coverFig = figures.find((f) => f.src === coverSrc) || (coverSrc ? { src: coverSrc, title: c.name, caption: c.subject || p.summary, alt: `${c.name} 대표 이미지` } : null);
    const extraFigures = coverFig ? figures.filter((f) => f.src !== coverFig.src) : figures;
    const keyResults = pc.results
      ? resultsHtml(pc.results)
      : resultsHtml((story.metrics || []).map((m) => ({ label: m.label, value: m.value, condition: m.sub })));

    const fieldLabel = (PROJECT_FIELDS.find((f) => f.key === projectField(p)) || {}).label || "";
    const statusText = projectStatus(p);
    const periodText = periodLabel(p);
    const basisRaw = projMeta(p).basis || projectScopeLabel(p);
    const tLabel = typeLabel(p);
    const basisText = basisRaw && tLabel && basisRaw.startsWith(tLabel) ? basisRaw : [tLabel, basisRaw].filter(Boolean).join(" · ");
    const orgClean = orgLabel(p.organization);
    const showOrg = orgClean && !(projectType(p) === "personal" && /^personal project$/i.test(orgClean));

    const specs = [
      periodText ? { label: "기간", value: periodText, tabular: true } : null,
      basisText ? { label: "유형", value: basisText } : null,
      showOrg ? { label: kind === "research" ? "소속" : "구분", value: orgClean } : null
    ].filter(Boolean);

    const archetypeMeta = {
      research: { ko: "연구 기록", en: "Research", resKo: "대표 결과", resEn: "Key Results", figKo: extraFigures.length && diagrams ? "도판 · 구조도" : extraFigures.length ? "도판" : "구조도", figEn: extraFigures.length ? "Figures" : "Diagram" },
      product: { ko: "제품 · 시스템", en: "Product", resKo: "주요 지표", resEn: "Highlights", figKo: extraFigures.length && diagrams ? "화면 · 구조도" : extraFigures.length ? "화면" : "구조도", figEn: extraFigures.length ? "Interface" : "Architecture" },
      game: { ko: "게임 개발", en: "Game", resKo: "개발 지표", resEn: "Milestones", figKo: "인게임 도판", figEn: "Gallery" }
    }[kind];

    const links = p.links || [];
    const linksHtml = links.length
      ? `<div class="pd-links">${links.map((l, i) => extLinkHtml(l, i === 0 ? "btn btn-solid btn-sm" : "btn btn-line btn-sm")).join("")}</div>`
      : "";

    let matCls = "pd-showcase-mat";
    if (coverFig) {
      if (kind === "game") matCls += " is-game";
      else if (kind === "product") matCls += isArt(coverFig.src) ? " is-art" : " is-product-ui";
      else if (isArt(coverFig.src)) matCls += " is-art";
      else if (isPanorama(coverFig.src)) matCls += " is-pano";
    }
    const coverCopy = coverFig ? figCopy(coverFig) : null;
    const showCoverCap = coverCopy && (coverCopy.title !== c.name || (coverCopy.caption && coverCopy.caption !== c.subject));

    const showcaseHtml = coverFig ? `
      <figure class="pd-showcase pd-cover">
        <button type="button" class="${matCls}" ${figureTriggerAttributes(coverFig)}>
          ${imgHtml(coverFig.src, coverFig.alt || coverFig.title, "fig-img", { eager: true })}
          <span class="fig-zoom">${ICONS.zoom}</span>
        </button>
        ${showCoverCap ? `
        <figcaption class="pd-showcase-cap">
          <span class="pd-showcase-cap-text">
            <strong>${escapeHtml(coverCopy.title)}</strong>
            ${coverCopy.caption ? `<span>${escapeHtml(coverCopy.caption)}</span>` : ""}
          </span>
          <span class="pd-showcase-hint">클릭하여 확대</span>
        </figcaption>` : ""}
      </figure>` : "";

    const resultsBand = keyResults ? bandHtml("pd-res-h", archetypeMeta.resKo, archetypeMeta.resEn, keyResults) : "";
    const termsBand = pc.terms ? bandHtml("pd-terms-h", "핵심 개념", "Terms", termsHtml(pc.terms)) : "";
    const sodaBand = p.id === "proj-soda"
      ? bandHtml("pd-play-h", "두 방향 직접 조작", "Interactive", sodaSceneHtml(), { note: "화자 위치(DOA)와 시선 방향(DOV)을 독립적으로 바꿔 볼 수 있습니다." })
      : "";
    const storyContent = storyBlocksHtml(story);
    const storyBand = storyContent ? bandHtml("pd-story-h", "개요", "Overview", storyContent) : "";
    const experimentsBand = p.experiments
      ? bandHtml("pd-experiments-h", "실험 결과", "Experiments", experimentPanelsHtml(p.experiments), { note: "그래프의 항목을 선택하면 세부 지표를 볼 수 있습니다." })
      : "";
    const updates = [...(p.recentUpdates || []), p.followUp, p.update].filter(Boolean);
    const updateBand = updates.length
      ? bandHtml("pd-update-h", "최근 기록", "Update", updates.map((update) => `
        <div class="raw-insight">
          <p class="raw-title">${escapeHtml(update.title)}</p>
          <p>${escapeHtml(update.body)}</p>
        </div>`).join(""))
      : "";

    const plateStyle = kind === "game" ? "game" : kind === "product" ? "edge" : "";
    const extraFigsHtml = extraFigures.length ? figureGalleryHtml(extraFigures, { plateStyle }) : "";

    const mediaBand = kind === "game"
      ? (extraFigsHtml ? bandHtml("pd-fig-h", archetypeMeta.figKo, archetypeMeta.figEn, extraFigsHtml, { count: extraFigures.length }) : "")
      : (extraFigsHtml || diagrams ? bandHtml("pd-fig-h", archetypeMeta.figKo, archetypeMeta.figEn, `${extraFigsHtml}${diagrams}`) : "");
    const gameDiagramBand = kind === "game" && diagrams
      ? bandHtml("pd-diag-h", "구조도", "Architecture", diagrams)
      : "";

    const logsBand = relLogs.length
      ? bandHtml("pd-log-h", "관련 기록", "Daily Log", relatedLogRowsHtml(relLogs), { count: relLogs.length })
      : "";

    const children = childrenOf(p.id);
    const furtherBand = children.length
      ? bandHtml("pd-further-h", "후속 연구", "Further Research", furtherResearchHtml(children), {
          count: children.length,
          note: "SODA 논문 이후 진행한 하위 실험입니다. 측정 조건과 데이터가 달라 위의 논문 결과와 별도로 기록합니다."
        })
      : "";
    const parentC = parentP ? projectCopy(parentP) : null;
    const parentNotice = parentP ? `
      <aside class="pd-parent" aria-label="상위 연구">
        <p class="pd-parent-kicker">${escapeHtml(parentC.name)} 후속 연구 <em lang="en">Further Research</em></p>
        <p class="pd-parent-body">${escapeHtml(parentC.name)} 논문(ICASSP 2026) 이후 진행한 하위 실험입니다. 아래 수치는 논문과 다른 조건에서 측정한 결과이며, 논문에 보고한 결과와 구분합니다.</p>
        <a class="btn btn-line btn-sm" href="${projectHref(parentP)}">${ICONS.back} ${escapeHtml(parentC.name)} 연구로 돌아가기</a>
      </aside>` : "";

    const me = data.profile.nameEn;
    const appendixHtml = `
      <details class="more">
        <summary id="pd-tech-h">원문 설명 · 기술 스택 열기</summary>
        <div class="more-body">
          ${p.title ? `<p class="more-row"><span class="block-label">원제</span><span>${escapeHtml(p.title)}</span></p>` : ""}
          ${pub && pub.authors ? `<p class="more-row"><span class="block-label">저자</span><span>${highlightAuthor(pub.authors, me)}</span></p>` : ""}
          ${p.summary ? `<p class="more-row"><span class="block-label">요약</span><span>${escapeHtml(p.summary)}</span></p>` : ""}
          ${c.story && projectStory(p).result ? `<p class="more-row"><span class="block-label">원문 결과</span><span>${escapeHtml(projectStory(p).result)}</span></p>` : ""}
          ${story.oneLiner ? `<p class="more-row"><span class="block-label">한 줄 소개</span><span>${escapeHtml(story.oneLiner)}</span></p>` : ""}
          ${(p.highlights || []).length ? `<div class="more-row"><span class="block-label">주요 내용</span><ul class="dash-list">${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul></div>` : ""}
          ${story.takeaway ? `<p class="more-row"><span class="block-label">정리</span><span>${escapeHtml(story.takeaway)}</span></p>` : ""}
          ${(p.stack || []).length ? `<div class="more-row"><span class="block-label">기술</span><ul class="stack-list">${p.stack.map((s) => `<li class="stack-tag">${escapeHtml(s)}</li>`).join("")}</ul></div>` : ""}
        </div>
      </details>`;
    const appendixBand = bandHtml("pd-appendix-h", "기술 상세", "Appendix", appendixHtml);

    const bodyOrder = kind === "game"
      ? [updateBand, resultsBand, mediaBand, storyBand, gameDiagramBand, logsBand, appendixBand]
      : kind === "product"
        ? [updateBand, resultsBand, storyBand, mediaBand, logsBand, appendixBand]
        : [updateBand, resultsBand, termsBand, sodaBand, storyBand, experimentsBand, mediaBand, logsBand, furtherBand, appendixBand];

    rootEl.innerHTML = `
      <div class="pd-topbar">
        <nav class="breadcrumb" aria-label="현재 위치">
          <a href="#/projects">${ICONS.back} 프로젝트</a>
          <span aria-hidden="true">/</span>
          ${parentP ? `<a href="${projectHref(parentP)}">${escapeHtml(parentC.name)}</a><span aria-hidden="true">/</span>` : ""}
          <span aria-current="page">${escapeHtml(c.name)}</span>
        </nav>
        <p class="pd-archetype">${escapeHtml(archetypeMeta.ko)} <em lang="en">${escapeHtml(archetypeMeta.en)}</em></p>
      </div>

      <header class="pd-hero pd-hero-${kind}">
        <div class="pd-hero-copy">
          <p class="pd-kicker">${typeBadge(p, "type-badge-lg")}${fieldLabel ? `<span class="pd-field">${escapeHtml(fieldLabel)}</span>` : ""}${statusText ? `<span class="pd-sep" aria-hidden="true">·</span><span class="pd-status">${escapeHtml(statusText)}</span>` : ""}</p>
          <h1 class="pd-title">${escapeHtml(c.name)}</h1>
          ${pc.topic || c.subject ? `<p class="pd-subject">${escapeHtml(pc.topic || c.subject)}</p>` : ""}
          ${pub && pub.title ? `<p class="pd-paper-title" lang="en">${escapeHtml(pub.title)}</p>` : ""}
        </div>

        ${specs.length || linksHtml ? `
        <div class="pd-meta-bar">
          ${specs.length ? `<dl class="pd-specs">${specs.map((s) => `<div class="pd-spec"><dt>${escapeHtml(s.label)}</dt><dd${s.tabular ? ' class="tabular"' : ""}>${escapeHtml(s.value)}</dd></div>`).join("")}</dl>` : ""}
          ${linksHtml}
        </div>` : ""}

        ${showcaseHtml}
      </header>

      ${parentNotice}

      ${bodyOrder.join("")}

      ${parentP ? `
      <nav class="pager" aria-label="상위 연구와 다른 후속 연구">
        ${pagerCardHtml(parentP, "prev", "상위 연구")}
        ${sibling && sibling !== p ? pagerCardHtml(sibling, "next", "다른 후속 연구") : `<span class="pager-spacer"></span>`}
      </nav>` : `
      <nav class="pager" aria-label="이전·다음 프로젝트">
        ${prevP ? pagerCardHtml(prevP, "prev") : `<span class="pager-spacer"></span>`}
        ${nextP ? pagerCardHtml(nextP, "next") : `<span class="pager-spacer"></span>`}
      </nav>`}
    `;
    if (sodaCtl) { sodaCtl.destroy(); sodaCtl = null; }
    if (p.experiments) renderExperimentPanels(rootEl, p.experiments);
    if (p.id === "proj-soda") sodaCtl = setupSodaScene();
  }

  function pagerCardHtml(p, dir, label) {
    const c = projectCopy(p);
    return `
      <a class="pager-card pager-${dir}" href="${projectHref(p)}">
        <span class="pager-dir">${dir === "prev" ? `${ICONS.back} ${label || "이전"}` : `${label || "다음"} ${ICONS.next}`}</span>
        <span class="pager-title-row">${typeBadge(p)}<strong>${escapeHtml(c.name)}</strong></span>
        <span class="pager-sub">${escapeHtml(c.subject)}</span>
      </a>`;
  }

  // --- CV ---
  function cvRow(period, title, org, detail) {
    return `
      <div class="cv-row">
        <span class="cv-period tabular">${escapeHtml(period)}</span>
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

  // --- Daily Logs Index & Single Day Page ---
  function logMatches(log) {
    if (state.logCategory !== ALL && log.area !== state.logCategory) return false;
    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return true;
    const c = logCopy(log);
    const d = dayCopy(log.date);
    const projNames = (log.projectIds || []).map((id) => projectById[id]).filter(Boolean).map((p) => projectCopy(p).name);
    return [log.date, c.title, c.change, c.result, d.title, ...d.changes.map(dayChangeText), ...projNames, log.title, log.summary, AREA[log.area]?.label, ...(log.done || []), log.learned, log.next, ...(log.tags || [])]
      .join(" ")
      .toLowerCase()
      .includes(q);
  }

  function projectLinksHtml(projectIds) {
    const items = (projectIds || []).map((id) => projectById[id]).filter(Boolean);
    return items.length
      ? `<span class="entry-projects">${items.map((p) => `<a href="${projectHref(p)}">${escapeHtml(projectCopy(p).name)}</a>`).join("")}</span>`
      : "";
  }

  function rawLogHtml(log) {
    return `
      <details class="more">
        <summary>${log.kind === "note" ? "원문 메모" : "원문 기록"}</summary>
        <div class="more-body">
          <p class="raw-title">${escapeHtml(log.title)}</p>
          <p>${escapeHtml(log.summary)}</p>
          ${(log.done || []).length ? `<ul class="dash-list">${log.done.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul>` : ""}
          ${log.learned ? `<p class="more-row"><span class="block-label">배운 점</span><span>${escapeHtml(log.learned)}</span></p>` : ""}
          ${log.next ? `<p class="more-row"><span class="block-label">다음</span><span>${escapeHtml(log.next)}</span></p>` : ""}
          ${(log.tags || []).length ? `<p class="more-row"><span class="block-label">태그</span><span>${log.tags.map(escapeHtml).join(", ")}</span></p>` : ""}
        </div>
      </details>`;
  }

  // Compact row for the index: work name + key change.
  function entryRowHtml(log) {
    const c = logCopy(log);
    return `
      <li class="entry-row">
        <a href="#/day/${encodeURIComponent(log.date)}#${encodeURIComponent(log.id)}">
          <span class="entry-area">${escapeHtml(AREA[log.area]?.label || "")}</span>
          <span class="entry-title">${markText(c.title)}</span>
          ${c.change ? `<span class="entry-change">${markText(c.change)}</span>` : ""}
        </a>
      </li>`;
  }

  // Full entry for the day page: change → decision/result → original.
  function entryHtml(log, heading = "h3") {
    const c = logCopy(log);
    return `
      <li class="entry" id="${escapeHtml(log.id)}">
        <article aria-labelledby="${escapeHtml(log.id)}-title">
          <p class="entry-area">${escapeHtml(AREA[log.area]?.label || "")}</p>
          <${heading} class="entry-title" id="${escapeHtml(log.id)}-title">${escapeHtml(c.title)}</${heading}>
          <dl class="story story-tight">
            ${c.change ? `<div><dt>변경</dt><dd>${escapeHtml(c.change)}</dd></div>` : ""}
            ${c.result ? `<div><dt>결정 · 결과</dt><dd>${escapeHtml(c.result)}</dd></div>` : ""}
          </dl>
          ${log.projectLinks ? `${projectLinksHtml(log.projectIds)}
            <a class="entry-summary-link" href="#/day/${encodeURIComponent(log.date)}#day-key-h">핵심 변화로 돌아가기</a>` : ""}
          ${rawLogHtml(log)}
        </article>
      </li>`;
  }

  function renderDateJumpList() {
    const box = $("date-jump-list");
    if (!box) return;
    box.innerHTML = `
      <p class="aside-label">날짜</p>
      <ul>${uniqueDates().map((d) => `<li><a href="#/day/${encodeURIComponent(d)}"><span class="tabular">${escapeHtml(d)}</span><span class="f-count tabular">${ENTRIES.filter((l) => l.date === d).length}</span></a></li>`).join("")}</ul>`;
  }

  function renderLogs() {
    const timeline = $("log-timeline");
    const total = ENTRIES.length;
    const filtered = ENTRIES.filter(logMatches);
    const narrowed = state.searchQuery.trim() || state.logCategory !== ALL;
    const days = new Set(ENTRIES.map((l) => l.date)).size;

    $("log-count").textContent = narrowed ? `${filtered.length}건 표시 · 전체 ${total}건` : `${days}일 · ${total}건`;

    if (!filtered.length) {
      const q = state.searchQuery.trim();
      timeline.innerHTML = `
        <div class="empty-state">
          <p>${q ? `“${escapeHtml(q)}” 검색 결과 없음` : "해당 분류의 기록 없음"}</p>
          <button type="button" class="btn btn-line" id="log-reset">검색·필터 초기화</button>
        </div>`;
      return;
    }

    const groups = [];
    filtered.forEach((log) => {
      const last = groups[groups.length - 1];
      if (last && last.date === log.date) last.items.push(log);
      else groups.push({ date: log.date, items: [log] });
    });

    timeline.innerHTML = groups.map((g) => {
      const meta = formatDayMeta(g.date);
      const d = dayCopy(g.date);
      return `
        <section class="day" aria-labelledby="day-${escapeHtml(g.date)}">
          <header class="day-head">
            <p class="day-date"><time class="tabular" datetime="${escapeHtml(g.date)}">${escapeHtml(g.date)}</time><span>${escapeHtml(meta.weekday)}</span></p>
            <h2 class="day-title" id="day-${escapeHtml(g.date)}"><a href="#/day/${encodeURIComponent(g.date)}">${markText(d.title)}</a></h2>
            ${d.changes.length ? `<p class="day-changes">${d.changes.map(dayChangeText).map((x) => markText(x)).join(" · ")}</p>` : ""}
          </header>
          <ol class="entry-rows">${g.items.map(entryRowHtml).join("")}</ol>
        </section>`;
    }).join("");
  }

  function renderDayDetail(dateStr) {
    const rootEl = $("day-detail-root");
    const dates = uniqueDates();
    const idx = dates.indexOf(dateStr);
    const dayLogs = ENTRIES.filter((l) => l.date === dateStr);
    const article = (data.dailyArticles || {})[dateStr];

    if (!dayLogs.length && !article) {
      rootEl.innerHTML = `
        <div class="empty-state">
          <p>${escapeHtml(dateStr)} 기록 없음</p>
          <a href="#/logs" class="btn btn-line">날짜별 기록</a>
        </div>`;
      return;
    }

    const meta = formatDayMeta(dateStr);
    const d = dayCopy(dateStr);
    const newerDate = idx > 0 ? dates[idx - 1] : null;
    const olderDate = idx >= 0 && idx < dates.length - 1 ? dates[idx + 1] : null;
    const figures = figureGalleryHtml(article?.figures);
    const diagrams = diagramStackHtml(article?.diagrams);

    const periods = new Map(Object.entries(article?.periods || {}).map(([key, title]) => [key, { title, projects: new Map() }]));
    dayLogs.forEach((l) => {
      const key = periods.has(l.periodKey) ? l.periodKey : "";
      if (!periods.has(key)) periods.set(key, { title: "", projects: new Map() });
      const { projects } = periods.get(key);
      const pid = (l.projectIds || [])[0] || "";
      if (!projects.has(pid)) projects.set(pid, []);
      projects.get(pid).push(l);
    });
    const periodHtml = [...periods].map(([key, { title, projects }]) => {
      if (!projects.size) return "";
      const heading = title ? "h3" : "h2";
      const projectHtml = [...projects].map(([pid, items]) => {
        const p = projectById[pid];
        const id = escapeHtml(["day-p", key, pid || "etc"].filter(Boolean).join("-"));
        return `
        <section class="pd-section day-project" aria-labelledby="${id}">
          <${heading} class="sec-title" id="${id}">${p ? `<a href="${projectHref(p)}">${escapeHtml(projectCopy(p).name)}</a>` : "개별 작업"} <span class="count tabular">${items.length}</span></${heading}>
          <ol class="entries">${items.map((item) => entryHtml(item, title ? "h4" : "h3")).join("")}</ol>
        </section>`;
      }).join("");
      if (!title) return projectHtml;
      const id = `day-period-${escapeHtml(key)}`;
      return `<section class="day-period" aria-labelledby="${id}">
        <h2 id="${id}" class="sec-title day-period-title">${escapeHtml(title)}</h2>
        ${projectHtml}
      </section>`;
    }).join("");

    rootEl.innerHTML = `
      <nav class="breadcrumb" aria-label="현재 위치">
        <a href="#/logs">날짜별 기록</a>
        <span aria-hidden="true">/</span>
        <span class="tabular" aria-current="page">${escapeHtml(dateStr)}</span>
      </nav>

      <header class="day-page-head">
        <p class="day-date"><time class="tabular" datetime="${escapeHtml(dateStr)}">${escapeHtml(meta.label)}</time><span>${escapeHtml(meta.weekday)}</span></p>
        <h1 class="pd-title pd-title-md">${escapeHtml(d.title)}</h1>
        ${d.changes.length ? `
        <section aria-labelledby="day-key-h">
          <h2 class="block-label" id="day-key-h">핵심 변화</h2>
          <ul class="key-changes">${d.changes.map((change) => {
            if (typeof change === "string") return `<li>${escapeHtml(change)}</li>`;
            const items = change.links || [change];
            return `<li>${items.map((item) => `<a href="#/day/${encodeURIComponent(dateStr)}#${encodeURIComponent(item.logId)}">${escapeHtml(item.text)}</a>`).join(" · ")}</li>`;
          }).join("")}</ul>
        </section>` : ""}
      </header>

      ${periodHtml}

      ${figures ? `
      <section class="pd-section" aria-labelledby="day-fig-h">
        <h2 class="sec-title" id="day-fig-h">도판</h2>
        ${figures}
      </section>` : ""}

      ${article ? `
      <section class="pd-section" aria-labelledby="day-raw-h">
        <details class="more">
          <summary id="day-raw-h">원문 글 · 수치 · 구조도</summary>
          <div class="more-body">
            <p class="raw-title">${escapeHtml(article.title)}</p>
            <p>${escapeHtml(article.lead)}</p>
            ${(article.kpis || []).length ? rawMetricsHtml(article.kpis.map((k) => ({ label: k.label, value: k.value }))) : ""}
            ${(article.insights || []).map((ins) => `<div class="raw-insight"><p class="raw-title">${escapeHtml(ins.title)}</p><p>${escapeHtml(ins.body)}</p></div>`).join("")}
            ${diagrams}
          </div>
        </details>
      </section>` : diagrams ? `<section class="pd-section">${diagrams}</section>` : ""}

      <nav class="pager pager-dates" aria-label="이전·다음 날짜">
        ${olderDate ? `<a class="pager-card pager-prev" href="#/day/${encodeURIComponent(olderDate)}"><span class="pager-dir">${ICONS.back} 이전 날짜</span><strong class="tabular">${escapeHtml(olderDate)}</strong><span class="pager-sub">${escapeHtml(dayCopy(olderDate).title)}</span></a>` : `<span class="pager-spacer"></span>`}
        ${newerDate ? `<a class="pager-card pager-next" href="#/day/${encodeURIComponent(newerDate)}"><span class="pager-dir">다음 날짜 ${ICONS.next}</span><strong class="tabular">${escapeHtml(newerDate)}</strong><span class="pager-sub">${escapeHtml(dayCopy(newerDate).title)}</span></a>` : `<span class="pager-spacer"></span>`}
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
    lightbox.classList.remove("is-open");
    document.body.classList.remove("lightbox-open");
    lightbox.hidden = true;
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.removeAttribute("src");
    lightboxImage.parentElement?.classList.remove("is-actual");
    if (trigger.isConnected) trigger.focus({ preventScroll: true });
  }

  function setupLightbox() {
    if (!lightbox || !lightboxClose || !lightboxImage || !lightboxCaption) return;
    const backdrop = $("lightbox-backdrop");
    lightbox.hidden = true;
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.setAttribute("aria-describedby", "lightbox-caption");

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-lightbox-src]");
      if (!trigger?.dataset.lightboxSrc) return;
      e.preventDefault();
      const image = trigger.querySelector("img");
      lightboxTrigger = trigger;
      lightboxImage.alt = image?.alt || "확대된 그림";
      lightboxImage.src = trigger.dataset.lightboxSrc;
      lightboxCaption.textContent = trigger.dataset.lightboxCaption || "";
      lightbox.hidden = false;
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
      requestAnimationFrame(() => lightbox.classList.add("is-open"));
      lightboxClose.focus({ preventScroll: true });
    });

    lightboxClose.addEventListener("click", closeLightbox);
    // Tap the image to toggle actual-size view (scrollable), so dense screenshots stay legible on phones.
    lightboxImage.addEventListener("click", (e) => {
      e.stopPropagation();
      const mat = lightboxImage.parentElement;
      if (!mat) return;
      const on = mat.classList.toggle("is-actual");
      if (on) mat.scrollTo({ left: 0, top: 0 });
    });
    backdrop?.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (e) => {
      if (!lightboxTrigger) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "Tab") {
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
    document.body.classList.toggle("nav-open", open);
    mobileNavToggle.setAttribute("aria-expanded", String(open));
    mobileNavToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }

  function setupMobileNav() {
    if (!mobileNavToggle || !siteNav) return;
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
    window.addEventListener("resize", () => {
      if (window.innerWidth > 767 && siteNav.classList.contains("is-open")) setMobileNavOpen(false);
    });
  }

  // --- Search & Keyboard ---
  const searchInput = $("log-search");
  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderLogs();
    armReveals($("log-timeline"));
  });
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && searchInput.value) {
      e.preventDefault();
      searchInput.value = "";
      state.searchQuery = "";
      renderLogs();
      armReveals($("log-timeline"));
    }
  });

  $("project-list").addEventListener("click", (e) => {
    if (!e.target.closest("#project-reset")) return;
    state.projectCategory = ALL; state.projectType = ALL;
    syncFilter("project-filters", "projectCategory"); syncFilter("project-type-filters", "projectType");
    renderProjects();
    armReveals($("project-list"));
  });

  $("log-timeline").addEventListener("click", (e) => {
    if (!e.target.closest("#log-reset")) return;
    state.searchQuery = "";
    state.logCategory = ALL;
    searchInput.value = "";
    syncFilter("log-filters", "logCategory");
    renderLogs();
    armReveals($("log-timeline"));
    searchInput.focus();
  });

  document.addEventListener("keydown", (e) => {
    if (lightboxTrigger || e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    e.preventDefault();
    if (window.location.hash !== "#/logs") window.location.hash = "#/logs";
    setTimeout(() => searchInput.focus(), 40);
  });

  // --- Scroll reveal choreography ---
  let revealObserver = null;
  function armReveals(scope) {
    const nodes = Array.from((scope || document).querySelectorAll(".reveal:not(.is-visible)"));
    if (!nodes.length) return;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -1% 0px", threshold: 0.01 }
      );
    }
    nodes.forEach((n) => revealObserver.observe(n));
  }

  // --- Header state ---
  function setupScrollChrome() {
    const header = $("site-header");
    let ticking = false;
    const update = () => {
      ticking = false;
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
    return update;
  }

  // --- SODA scene: speaker orientation (DOV) and direction of arrival (DOA) at once ---
  // DOV is the direction the speaker faces (speaker frame): drawn as directional wavefronts.
  // DOA is the direction of the source seen from the mic array (array frame): drawn as a needle.
  // The loop isolates each variable: a head turn changes DOV only; an arc walk around the
  // array with a fixed facing changes DOA only. Pointer, touch and keyboard drive both.
  function setupSodaScene() {
    const svgEl = $("soda-scene");
    const frame = $("soda-frame");
    const phaseEl = $("soda-phase");
    const toggle = $("soda-toggle");
    if (!svgEl || !frame) return null;

    const copy = ed.hero || {};
    const phases = copy.phases || { turn: "머리 회전 · 발화 방향만 변화", move: "원호 이동 · 도래 방향만 변화", manual: "직접 조작" };
    const NS = "http://www.w3.org/2000/svg";
    const D2R = Math.PI / 180;
    const ARRAY = { x: 432, y: 300 };
    const BOUNDS = { x0: 176, x1: 606, y0: 84, y1: 372 };
    const BASE = { theta: -150, phi: 8, dist: 212 };
    const PERIOD = 12;
    const WAVE_MAX = 184;
    const WAVE_N = 6;
    const WAVE_SPAN = 40;

    const el = (tag, attrs, parent) => {
      const n = document.createElementNS(NS, tag);
      Object.entries(attrs || {}).forEach(([k, v]) => n.setAttribute(k, v));
      (parent || svgEl).appendChild(n);
      return n;
    };
    const pol = (cx, cy, r, deg) => [cx + r * Math.cos(deg * D2R), cy + r * Math.sin(deg * D2R)];
    const norm = (deg) => ((deg % 360) + 540) % 360 - 180;
    const f1 = (n) => n.toFixed(1);
    // Keep a label inside the visible stage and clear of the legend in the top-left corner.
    const keepIn = ([x, y]) => {
      const cx = Math.min(604, Math.max(176, x));
      let cy = Math.min(368, Math.max(40, y));
      if (cx < 350 && cy < 96) cy = 96;
      return [cx, cy];
    };

    // Static floor: range rings around the array, reference axis.
    const floor = el("g", { class: "s-floor", "aria-hidden": "true" });
    [120, 210, 300].forEach((r) => el("circle", { cx: ARRAY.x, cy: ARRAY.y, r }, floor));
    el("line", { x1: ARRAY.x + 64, y1: ARRAY.y, x2: ARRAY.x + 168, y2: ARRAY.y, class: "s-axis" }, floor);

    const waves = el("g", { class: "s-waves", "aria-hidden": "true" });
    const wavePaths = Array.from({ length: WAVE_N }, () => el("path", {}, waves));

    // DOA layer
    const doa = el("g", { class: "s-doa", "aria-hidden": "true" });
    const doaRay = el("line", { class: "s-doa-ray" }, doa);
    const doaArc = el("path", { class: "s-doa-arc" }, doa);
    const ring = el("g", { class: "s-ring" }, doa);
    el("circle", { cx: ARRAY.x, cy: ARRAY.y, r: 60 }, ring);
    for (let a = 0; a < 360; a += 15) {
      const long = a % 90 === 0;
      const [x1, y1] = pol(ARRAY.x, ARRAY.y, 60, a);
      const [x2, y2] = pol(ARRAY.x, ARRAY.y, long ? 51 : 55, a);
      el("line", { x1: f1(x1), y1: f1(y1), x2: f1(x2), y2: f1(y2), class: long ? "is-long" : "" }, ring);
    }
    const needle = el("g", { class: "s-needle" }, doa);
    el("line", { x1: 0, y1: 0, x2: 68, y2: 0 }, needle);
    el("path", { d: "M78 0 L64 -7 L64 7 Z" }, needle);

    // Mic array (4 channels)
    const arr = el("g", { class: "s-array", "aria-hidden": "true", transform: `translate(${ARRAY.x} ${ARRAY.y})` });
    el("rect", { x: -18, y: -18, width: 36, height: 36, rx: 9 }, arr);
    [[-8.5, -8.5], [8.5, -8.5], [-8.5, 8.5], [8.5, 8.5]].forEach(([x, y]) => el("circle", { cx: x, cy: y, r: 3.2, class: "s-mic" }, arr));

    // Speaker
    const spk = el("g", { class: "s-speaker", tabindex: "0", role: "slider", "aria-label": "화자 위치 · 마이크 배열 주위 이동", "aria-valuemin": "-180", "aria-valuemax": "180" });
    el("circle", { r: 42, class: "s-hit" }, spk);
    el("circle", { r: 38, class: "s-focus" }, spk);
    const body = el("g", {}, spk);
    el("ellipse", { cx: -3, cy: 0, rx: 15, ry: 27, class: "s-body" }, body);
    el("circle", { cx: 2, cy: 0, r: 13.5, class: "s-head" }, body);
    el("path", { d: "M14.5 -4.6 L21.5 0 L14.5 4.6 Z", class: "s-nose" }, body);

    const dov = el("g", { class: "s-dov" });
    const dovArrow = el("g", { "aria-hidden": "true" }, dov);
    el("line", { x1: 24, y1: 0, x2: 62, y2: 0 }, dovArrow);
    el("path", { d: "M71 0 L58 -6.5 L58 6.5 Z" }, dovArrow);
    const handle = el("g", { class: "s-handle", tabindex: "0", role: "slider", "aria-label": "화자 발화 방향 회전", "aria-valuemin": "-180", "aria-valuemax": "180" }, dov);
    el("circle", { r: 30, class: "s-hit" }, handle);
    el("circle", { r: 17, class: "s-focus" }, handle);
    el("circle", { r: 9, class: "s-knob" }, handle);
    const dovLabel = el("text", { class: "s-label s-label-dov", "text-anchor": "middle", "aria-hidden": "true" });
    dovLabel.textContent = "DOV";
    // Labels last: they sit above waves, rays and bodies.
    const doaLabel = el("text", { class: "s-label s-label-doa", "text-anchor": "middle", "aria-hidden": "true" });
    doaLabel.textContent = "DOA";

    const st = { theta: BASE.theta, phi: BASE.phi, dist: BASE.dist, t: 0, auto: true, playing: !prefersReducedMotion(), phase: "" };
    let raf = 0;
    let last = 0;
    let visible = true;

    const speakerPos = () => pol(ARRAY.x, ARRAY.y, st.dist, st.theta);
    const DIRS = ["오른쪽", "오른쪽 아래", "아래", "왼쪽 아래", "왼쪽", "왼쪽 위", "위", "오른쪽 위"];
    const dirWord = (deg) => DIRS[((Math.round(((deg % 360) + 360) % 360 / 45)) % 8)];

    function setPhase(text) {
      if (st.phase === text) return;
      st.phase = text;
      phaseEl.textContent = text;
      phaseEl.classList.toggle("is-on", Boolean(text));
    }

    function draw(time) {
      const [sx, sy] = speakerPos();
      spk.setAttribute("transform", `translate(${f1(sx)} ${f1(sy)})`);
      body.setAttribute("transform", `rotate(${f1(st.phi)})`);
      dov.setAttribute("transform", `translate(${f1(sx)} ${f1(sy)}) rotate(${f1(st.phi)})`);
      handle.setAttribute("transform", "translate(86 0)");
      // DOV label sits behind the speaker's head, where no wavefront ever travels.
      const [lx, ly] = keepIn(pol(sx, sy, 50, st.phi + 180));
      dovLabel.setAttribute("x", f1(lx));
      dovLabel.setAttribute("y", f1(ly + 4));

      // DOA: needle from the array toward the source, arc from the reference axis.
      needle.setAttribute("transform", `translate(${ARRAY.x} ${ARRAY.y}) rotate(${f1(st.theta)})`);
      const [rx1, ry1] = pol(ARRAY.x, ARRAY.y, 82, st.theta);
      const [rx2, ry2] = pol(ARRAY.x, ARRAY.y, st.dist - 40, st.theta);
      doaRay.setAttribute("x1", f1(rx1)); doaRay.setAttribute("y1", f1(ry1));
      doaRay.setAttribute("x2", f1(rx2)); doaRay.setAttribute("y2", f1(ry2));
      const th = norm(st.theta);
      const [ax0, ay0] = pol(ARRAY.x, ARRAY.y, 38, 0);
      const [ax1, ay1] = pol(ARRAY.x, ARRAY.y, 38, th);
      doaArc.setAttribute("d", `M${f1(ax0)} ${f1(ay0)} A38 38 0 0 ${th >= 0 ? 1 : 0} ${f1(ax1)} ${f1(ay1)}`);
      // DOA label sits outside the ring next to the 0° reference where the azimuth arc starts,
      // on the side away from the speaker: wavefronts never reach that far.
      const [tx, ty] = keepIn(pol(ARRAY.x, ARRAY.y, 84, th >= 0 ? -22 : 22));
      doaLabel.setAttribute("x", f1(tx));
      doaLabel.setAttribute("y", f1(ty + 4));

      // DOV: wavefronts leave the mouth and spread in the facing direction only.
      const [mx, my] = pol(sx, sy, 18, st.phi);
      const moving = st.playing && !prefersReducedMotion();
      wavePaths.forEach((path, i) => {
        const r = moving
          ? ((time * 0.066 + (i * WAVE_MAX) / WAVE_N) % WAVE_MAX) + 18
          : 40 + i * 28;
        const life = moving ? (r - 18) / WAVE_MAX : i / WAVE_N;
        const fadeIn = moving ? Math.min(1, (r - 18) / 22) : 1;
        const op = Math.max(0, fadeIn * Math.pow(1 - life, 1.35));
        const span = WAVE_SPAN + life * 8;
        const [x1, y1] = pol(mx, my, r, st.phi - span);
        const [x2, y2] = pol(mx, my, r, st.phi + span);
        path.setAttribute("d", `M${f1(x1)} ${f1(y1)} A${f1(r)} ${f1(r)} 0 0 1 ${f1(x2)} ${f1(y2)}`);
        path.setAttribute("opacity", op.toFixed(3));
      });

      spk.setAttribute("aria-valuenow", String(Math.round(th)));
      spk.setAttribute("aria-valuetext", `마이크 배열의 ${dirWord(st.theta)}`);
      const facing = Math.abs(norm(st.phi - (st.theta + 180))) < 20;
      handle.setAttribute("aria-valuenow", String(Math.round(norm(st.phi))));
      handle.setAttribute("aria-valuetext", facing ? "마이크 배열을 향함" : `${dirWord(st.phi)} 방향`);
    }

    // Choreography: hold → head turn (DOV only) → hold → arc walk (DOA only) → hold.
    const swing = (k) => Math.sin(Math.PI * 2 * k) * Math.sin(Math.PI * k);
    function choreograph(t) {
      const u = t % PERIOD;
      if (u < 1) {
        setPhase("");
      } else if (u < 4.6) {
        const k = (u - 1) / 3.6;
        st.phi = BASE.phi + 64 * swing(k);
        st.theta = BASE.theta;
        setPhase(phases.turn);
      } else if (u < 5.6) {
        st.phi = BASE.phi;
        setPhase("");
      } else if (u < 10.4) {
        const k = (u - 5.6) / 4.8;
        st.theta = BASE.theta + 46 * swing(k);
        st.phi = BASE.phi;
        setPhase(phases.move);
      } else {
        st.theta = BASE.theta;
        setPhase("");
      }
    }

    function frameLoop(now) {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (st.auto) {
        st.t += dt;
        choreograph(st.t);
      }
      draw(now);
      schedule();
    }

    function schedule() {
      if (raf || !st.playing || !visible || document.hidden || prefersReducedMotion()) return;
      raf = requestAnimationFrame(frameLoop);
    }

    function stop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    }

    function syncToggle() {
      if (!toggle) return;
      toggle.hidden = prefersReducedMotion();
      toggle.setAttribute("aria-pressed", String(!st.playing));
      toggle.setAttribute("aria-label", st.playing ? "장면 일시정지" : "장면 재생");
      frame.classList.toggle("is-paused", !st.playing);
    }

    function takeOver() {
      if (st.auto) {
        st.auto = false;
        setPhase(phases.manual);
      }
      if (!raf) draw(performance.now());
    }

    toggle?.addEventListener("click", () => {
      st.playing = !st.playing;
      if (st.playing && !st.auto) {
        // Resume the loop from where the visitor left the scene.
        BASE.theta = st.theta;
        BASE.phi = st.phi;
        BASE.dist = st.dist;
        st.t = 0;
        st.auto = true;
      }
      syncToggle();
      if (st.playing) schedule();
      else {
        stop();
        draw(performance.now());
      }
    });

    // Pointer: drag the speaker (DOA changes), drag the ring handle (DOV changes).
    const toSvg = (e) => {
      const m = svgEl.getScreenCTM();
      if (!m) return null;
      const pt = svgEl.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      return pt.matrixTransform(m.inverse());
    };
    function bindDrag(target, onMove) {
      let activeId = null;
      target.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        activeId = e.pointerId;
        try { target.setPointerCapture(e.pointerId); } catch (_) {}
        target.classList.add("is-dragging");
        takeOver();
        target.focus({ preventScroll: true });
      });
      target.addEventListener("pointermove", (e) => {
        if (activeId !== e.pointerId) return;
        const p = toSvg(e);
        if (p) onMove(p);
        if (!raf) draw(performance.now());
      });
      const end = (e) => {
        if (activeId !== e.pointerId) return;
        activeId = null;
        try { target.releasePointerCapture(e.pointerId); } catch (_) {}
        target.classList.remove("is-dragging");
      };
      target.addEventListener("pointerup", end);
      target.addEventListener("pointercancel", end);
      target.addEventListener("lostpointercapture", end);
    }
    bindDrag(spk, (p) => {
      const x = Math.min(BOUNDS.x1, Math.max(BOUNDS.x0, p.x));
      const y = Math.min(BOUNDS.y1, Math.max(BOUNDS.y0, p.y));
      st.theta = Math.atan2(y - ARRAY.y, x - ARRAY.x) / D2R;
      st.dist = Math.max(120, Math.hypot(x - ARRAY.x, y - ARRAY.y));
    });
    bindDrag(handle, (p) => {
      const [sx, sy] = speakerPos();
      st.phi = Math.atan2(p.y - sy, p.x - sx) / D2R;
    });

    function keyStep(e, apply) {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      takeOver();
      apply(step);
      draw(performance.now());
    }
    spk.addEventListener("keydown", (e) => keyStep(e, (s) => {
      st.theta += s * 6;
      const [x, y] = speakerPos();
      if (x < BOUNDS.x0 || x > BOUNDS.x1 || y < BOUNDS.y0 || y > BOUNDS.y1) st.theta -= s * 6;
    }));
    handle.addEventListener("keydown", (e) => keyStep(e, (s) => { st.phi += s * 10; }));

    const ac = new AbortController();
    let io = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => {
        visible = entries.some((en) => en.isIntersecting);
        if (visible) schedule();
        else stop();
      });
      io.observe(frame);
    }
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : schedule()), { signal: ac.signal });
    reduceMotionMq?.addEventListener?.("change", () => {
      st.playing = !prefersReducedMotion();
      stop();
      syncToggle();
      draw(performance.now());
      schedule();
    }, { signal: ac.signal });

    syncToggle();
    draw(0);
    schedule();
    return {
      destroy() { stop(); ac.abort(); if (io) io.disconnect(); }
    };
  }


  // --- Home story: the acoustic sculpture comes apart along the page scroll ---
  // The stage is sticky; chapters scroll over it normally (no scroll capture). `u` is the scroll
  // position in viewport heights from the top of the story, which maps 1:1 to chapters.
  function setupStory() {
    const story = $("story");
    const canvas = $("sculpture");
    if (!story || !canvas) return { onRoute() {} };
    const conn = navigator.connection || {};
    const lowEnd = (navigator.deviceMemory && navigator.deviceMemory <= 2) || conn.saveData === true;
    const mobileMq = window.matchMedia("(max-width: 767px)");
    let eng = null;
    if (!lowEnd && window.SoundSculpture) {
      try {
        eng = window.SoundSculpture.create(canvas, {
          theme: root.getAttribute("data-theme"),
          reduced: prefersReducedMotion(),
          mobile: mobileMq.matches,
          onLost: () => { story.classList.remove("is-3d"); story.classList.add("is-static"); }
        });
      } catch (err) { eng = null; }
    }
    story.classList.add(eng ? "is-3d" : "is-static");
    story.sculpture = eng; // inspection hook for local verification

    let active = true;
    let ticking = false;
    const copies = Array.from(story.querySelectorAll(".chapter-copy"));
    const measure = () => copies.forEach((c) => c.style.setProperty("--copy-h", `${c.offsetHeight}px`));
    if ("ResizeObserver" in window) { const ro = new ResizeObserver(measure); copies.forEach((c) => ro.observe(c)); }
    measure();
    const vh = () => window.innerHeight || 1;
    const snap = (u) => (u < 0.5 ? 0 : u < 1.5 ? 1 : u < 2.5 ? 2.55 : u < 3.5 ? 3.6 : u < 4.3 ? 4 : 4.7);
    function update() {
      ticking = false;
      if (!active) return;
      const r = story.getBoundingClientRect();
      const max = Math.max(0, (r.height - vh()) / vh());
      const u = Math.min(max, Math.max(0, -r.top / vh()));
      story.style.setProperty("--u", u.toFixed(3));
      document.body.classList.toggle("on-stage", u < 0.45);
      story.classList.toggle("show-principle", u >= 1.5);
      const mob = mobileMq.matches;
      // On phones the chapter text settles in a lower band slightly before its chapter centre,
      // so the scene runs a little ahead to finish each move while its text is held.
      const su = mob ? u + 0.3 * Math.min(1, Math.max(0, (u - 0.5) / 0.7)) : u;
      if (eng) eng.setProgress(prefersReducedMotion() ? snap(su) : su);
      if (mob) {
        const H = vh();
        copies.forEach((c) => {
          const band = H - c.offsetHeight - 0.06 * H;
          const top = c.getBoundingClientRect().top;
          c.style.opacity = String(Math.min(1, Math.max(0, (top - (band - 150)) / 150)).toFixed(3));
        });
        const open = story.querySelector(".chapter-open");
        if (open) open.style.opacity = String(Math.max(0, 1 - u * 1.8).toFixed(3));
      } else {
        copies.forEach((c) => (c.style.opacity = ""));
        const open = story.querySelector(".chapter-open");
        if (open) open.style.opacity = "";
      }
    }
    // Hero safe zone: the right edge of the opening text column (+ gap) is handed to the engine,
    // which shifts/narrows its lens so the assembled sculpture always starts right of it.
    const openEl = story.querySelector(".chapter-open");
    function measureSafe() {
      if (!eng || !openEl || openEl.offsetParent === null) return;
      if (mobileMq.matches) { eng.setSafeLeft(0); return; }
      const sr = story.getBoundingClientRect();
      let right = 0;
      Array.from(openEl.children).forEach((el) => {
        if (el.classList.contains("open-cue")) return;
        right = Math.max(right, el.getBoundingClientRect().right - sr.left);
      });
      eng.setSafeLeft(right + Math.max(48, window.innerWidth * 0.045));
    }
    if ("ResizeObserver" in window && openEl) new ResizeObserver(measureSafe).observe(openEl);
    document.fonts?.ready?.then(measureSafe);

    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => { if (eng && active) eng.resize(); measureSafe(); onScroll(); });

    // Restrained pointer response: camera parallax on fine pointers only, never on touch.
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    window.addEventListener("pointermove", (e) => {
      if (!eng || !active || !finePointer.matches || prefersReducedMotion()) return;
      eng.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / vh()) * 2 - 1);
    }, { passive: true });

    if (eng && "IntersectionObserver" in window) {
      new IntersectionObserver((entries) => eng.setVisible(active && entries.some((en) => en.isIntersecting))).observe(story);
    }
    themeListeners.push((t) => eng && eng.setTheme(t));
    new MutationObserver(() => eng && eng.setTheme(root.getAttribute("data-theme"))).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    reduceMotionMq?.addEventListener?.("change", () => { if (eng) eng.setReduced(prefersReducedMotion()); update(); });
    measureSafe();
    update();
    return {
      onRoute(isHome) {
        active = isHome;
        if (!isHome) document.body.classList.remove("on-stage");
        else update();
        if (!eng) return;
        eng.setVisible(isHome);
        if (isHome) { eng.resize(); measureSafe(); update(); }
      }
    };
  }

  // --- Home gallery hover: a light sheen follows the pointer (no drift, no tilt) ---
  function setupAtlas() {
    const field = $("home-work");
    if (!field) return () => {};
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    field.addEventListener("pointermove", (e) => {
      if (!fine.matches) return;
      const print = e.target.closest?.(".atlas-print");
      if (!print) return;
      const r = print.getBoundingClientRect();
      print.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      print.style.setProperty("--my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
    });
    return () => {};
  }

  // --- First-screen "전체 작업": jump straight past the scroll story, no intermediate animation ---
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.("[data-jump]");
    if (!a) return;
    const target = document.getElementById(a.dataset.jump);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - document.getElementById("site-header").offsetHeight;
    window.scrollTo({ top, behavior: "instant" });
    target.focus({ preventScroll: true });
  });

  // --- Shared-element page transitions (View Transitions API; plain swap elsewhere) ---
  let vtMedia = null;
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.('a[href^="#/project/"]');
    if (!a || !document.startViewTransition || prefersReducedMotion()) return;
    const img = a.querySelector("img");
    if (img) { vtMedia = img; img.style.viewTransitionName = "cover"; }
  });
  function navigate() {
    if (!document.startViewTransition || prefersReducedMotion() || firstRoute) { applyRoute(); return; }
    const vt = document.startViewTransition(() => applyRoute({ transition: true }));
    // A viewport resize can cancel the animation even though navigation completed.
    vt.ready.catch((error) => {
      if (error.name !== "InvalidStateError" && error.name !== "AbortError") reportError(error);
    });
    vt.finished.finally(() => { if (vtMedia) { vtMedia.style.viewTransitionName = ""; vtMedia = null; } });
  }

  // --- Hash Router (zero-server, file:// compatible) ---
  const pageViews = Array.from(document.querySelectorAll(".page-view"));
  const navLinks = Array.from(document.querySelectorAll(".site-nav a[data-route]"));
  let storyCtl = null;
  let updateAtlas = null;
  let updateScrollChrome = null;
  let firstRoute = true;

  function parseRoute() {
    const full = (window.location.hash || "#/home").replace(/^#\/?/, "").replace(/%23/gi, "#");
    const cut = full.indexOf("#");
    const raw = cut >= 0 ? full.slice(0, cut) : full;
    const anchor = cut >= 0 ? full.slice(cut + 1) : "";
    let parts;
    try {
      parts = raw.split("/").filter(Boolean).map(decodeURIComponent);
    } catch (_) {
      return { page: "home", nav: "home" };
    }
    const r = (o) => ({ ...o, anchor });
    if (!parts.length || parts[0] === "home" || parts[0] === "top") return r({ page: "home", nav: "home" });
    if (parts[0] === "logs") return r({ page: "logs", nav: "logs" });
    if (parts[0] === "day" && parts[1]) return r({ page: "day", param: parts[1], nav: "logs" });
    if (parts[0] === "projects") return r({ page: "projects", nav: "projects" });
    if (parts[0] === "project" && parts[1]) return r({ page: "project", param: parts[1], nav: "projects" });
    if (parts[0] === "research") return r({ page: "research", nav: "research" });
    if (parts[0] === "cv") return r({ page: "cv", nav: "cv" });
    return r({ page: "home", nav: "home" });
  }

  function applyRoute(opts = {}) {
    const route = parseRoute();
    closeLightbox();
    setMobileNavOpen(false);

    const p = data.profile;
    if (route.page === "day") {
      renderDayDetail(route.param);
      document.title = `${route.param} 기록 — ${p.nameKo}`;
    } else if (route.page === "project") {
      renderProjectDetail(route.param);
      const proj = projectById[route.param];
      document.title = `${proj ? projectCopy(proj).name : "프로젝트"} — ${p.nameKo}`;
    } else if (route.page === "logs") {
      document.title = `날짜별 기록 — ${p.nameKo}`;
    } else if (route.page === "projects") {
      document.title = `프로젝트 — ${p.nameKo}`;
    } else if (route.page === "research") {
      document.title = `연구 · 논문 — ${p.nameKo}`;
    } else if (route.page === "cv") {
      document.title = `이력 — ${p.nameKo}`;
    } else {
      document.title = `${p.nameKo} — ${((ed.profile || {}).fields || []).join(" · ") || "연구 포트폴리오"}`;
    }

    let activeView = null;
    pageViews.forEach((v) => {
      const active = v.dataset.page === route.page;
      v.hidden = !active;
      v.classList.remove("is-entering");
      if (active) activeView = v;
    });
    navLinks.forEach((a) => {
      if (a.dataset.route === route.nav) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });

    let target = null;
    if (route.anchor && activeView) {
      try { target = activeView.querySelector(`#${CSS.escape(route.anchor)}`); } catch (_) {}
    }
    if (target) {
      target.scrollIntoView({ block: "start" });
      target.classList.add("is-target");
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    if (activeView) {
      if (!firstRoute && !opts.transition && !prefersReducedMotion()) {
        void activeView.offsetWidth;
        activeView.classList.add("is-entering");
      }
      armReveals(activeView);
    }
    if (!firstRoute) {
      const main = $("main-content");
      if (main && document.activeElement && document.activeElement !== document.body && !main.contains(document.activeElement) && !$("site-header").contains(document.activeElement)) {
        main.focus({ preventScroll: true });
      }
    }
    if (storyCtl) storyCtl.onRoute(route.page === "home");
    if (route.page === "home" && updateAtlas) updateAtlas();
    if (updateScrollChrome) updateScrollChrome();
    firstRoute = false;
  }

  // --- Init ---
  renderHome();
  renderResearch();
  setupGroupedFilter("project-filters", [{ label: "분야", options: PROJECT_FIELDS.map((f) => ({ key: f.key, label: f.label, count: LISTED.filter((p) => projectField(p) === f.key).length })) }], LISTED.length, "projectCategory", renderProjects);
  setupGroupedFilter("project-type-filters", [{ label: "유형", options: PROJECT_TYPES.map((t) => ({ key: t.key, label: t.label, count: LISTED.filter((p) => projectType(p) === t.key).length })) }], LISTED.length, "projectType", renderProjects);
  renderProjects();
  renderCV();
  setupGroupedFilter("log-filters", ["연구", "구현"].map((g) => ({
    label: g,
    options: LOG_AREAS.filter((a) => a.group === g).map((a) => ({ key: a.key, label: a.label, count: ENTRIES.filter((l) => l.area === a.key).length }))
  })), ENTRIES.length, "logCategory", renderLogs);
  renderDateJumpList();
  renderLogs();
  setupLightbox();
  setupMobileNav();
  updateScrollChrome = setupScrollChrome();
  storyCtl = setupStory();
  updateAtlas = setupAtlas();

  window.addEventListener("hashchange", navigate);
  applyRoute();
})();
