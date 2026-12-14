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

  function linkHtml(lnk) {
    return `<a class="text-link" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lnk.label)}${ICONS.external}${NEW_TAB}</a>`;
  }

  function actionLinkHtml(lnk, i) {
    return `<a class="action ${i === 0 ? "action-primary" : ""}" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lnk.label)}${ICONS.external}${NEW_TAB}</a>`;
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
  const PUB_TO_PROJECT = { "pub-soda": "proj-soda", "pub-unlearning": "proj-unlearning", "pub-traffic": "proj-network-traffic" };

  function logsForProject(projectId) {
    return data.logs.filter((l) => (l.projectIds || []).includes(projectId));
  }

  const projectHref = (p) => `#/project/${encodeURIComponent(p.id)}`;
  const toneAttr = (p) => (p && p.tone ? ` data-tone="${escapeHtml(p.tone)}"` : "");
  const projectStory = (p) => p.story || {};
  const shortTitle = (title) => String(title || "").split(/[:(（]/)[0].trim();
  const SHORT_NAMES = {
    "proj-soda": "SODA 공간 음향",
    "proj-unlearning": "화자 언러닝",
    "proj-speech-deepfake": "음성 딥페이크 탐지",
    "proj-timeseries-ad": "시계열 이상 탐지",
    "proj-network-traffic": "트래픽 공격 예측",
    "proj-industrial-ad": "산업 결함 검출",
    "proj-ksl": "한국수어 인식",
    "proj-ai-scanner": "AI 무인결제 스캐너",
    "proj-fruit": "Project Fruit",
    "proj-song2": "SONG2",
    "proj-auth-flow": "AUTH FLOW",
    "proj-my-portfolio": "포트폴리오 아카이브",
    "proj-ai-workspace-hub": "AI 작업 허브",
    "proj-srpg": "SRPG 프로토타입"
  };
  const shortName = (p) => SHORT_NAMES[p.id] || shortTitle(p.title);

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
      <figure class="diagram-figure reveal">
        <div class="diagram-plate">${diagram.svg}</div>
        <figcaption class="figure-note">${escapeHtml(diagram.caption)}</figcaption>
      </figure>`).join("")}</div>`;
  }

  function imgHtml(src, alt, className, { eager = false } = {}) {
    const size = FIG_SIZE[src];
    const dims = size ? ` width="${size[0]}" height="${size[1]}"` : "";
    return `<img class="${className}" src="${escapeHtml(src)}" alt="${escapeHtml(alt)}"${dims} ${eager ? "" : 'loading="lazy" '}decoding="async">`;
  }

  function figureTriggerAttributes(figure) {
    return `data-lightbox-src="${escapeHtml(figure.src)}" data-lightbox-caption="${escapeHtml(figure.title + " — " + figure.caption)}" aria-label="${escapeHtml(figure.title)} 크게 보기" aria-haspopup="dialog"`;
  }

  // Figure layout: 1 figure → one wide column; 2+ → two columns, panoramas span the row;
  // an odd number of regular figures promotes the first one to a full-width hero.
  function figureGalleryHtml(figures = []) {
    if (!figures.length) return "";
    const regular = figures.filter((f) => !isPanorama(f.src));
    const promoteFirst = figures.length > 1 && regular.length % 2 === 1;
    const layout = figures.length === 1 ? "fig-grid-single" : "fig-grid-multi";

    return `<div class="fig-grid ${layout}">${figures.map((figure) => {
      const wide = figures.length > 1 && (isPanorama(figure.src) || (promoteFirst && figure === regular[0]));
      return `
      <figure class="fig-card reveal${wide ? " is-wide" : ""}${isPanorama(figure.src) ? " is-pano" : ""}">
        <button type="button" class="fig-mat" ${figureTriggerAttributes(figure)}>
          ${imgHtml(figure.src, figure.alt || figure.title, "fig-img")}
          <span class="fig-zoom">${ICONS.zoom}</span>
        </button>
        <figcaption class="fig-caption">
          <span class="fig-badge">${escapeHtml(figure.badge)}</span>
          <strong>${escapeHtml(figure.title)}</strong>
          <span>${escapeHtml(figure.caption)}</span>
        </figcaption>
      </figure>`;
    }).join("")}</div>`;
  }

  // --- Theme ---
  const themeBtn = $("theme-toggle");
  const themeLabel = $("theme-label");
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
    const next = theme === "dark" ? "라이트" : "다크";
    themeLabel.textContent = next;
    themeBtn.setAttribute("aria-label", `${next} 모드로 전환`);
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

  // --- Status helpers ---
  function projectScopeLabel(p) {
    return p.scopeLabel || (p.scope === "academic" ? "대학 · 산학" : "개인 프로젝트");
  }

  function scopeBadgeHtml(p) {
    const scope = p.scope === "academic" ? "academic" : "personal";
    return `<span class="scope-badge scope-${scope}">${escapeHtml(projectScopeLabel(p))}</span>`;
  }

  function statusClass(status) {
    const s = String(status || "");
    if (s.includes("최우수")) return "status status-award";
    if (s === "진행 중" || s === "운영 중") return "status status-live";
    if (/제1저자|ICML|ICASSP|IMCOM/.test(s)) return "status status-pub";
    return "status";
  }

  function toneLabelHtml(p) {
    return p.toneLabel ? `<span class="tone-label"><span class="tone-bar" aria-hidden="true"></span>${escapeHtml(p.toneLabel)}</span>` : "";
  }

  // --- Home ---
  const CAPABILITIES = [
    {
      no: "01",
      title: "공간 음향 & AI 경량화",
      en: "Spatial Audio · On-device AI",
      body: "마이크 몇 개만으로 말하는 사람의 위치와 바라보는 방향을 알아내고, 139MB 모델을 4MB까지 줄여 기기 안에서 바로 돌아가게 만듭니다.",
      projects: ["proj-soda", "proj-ksl", "proj-timeseries-ad"]
    },
    {
      no: "02",
      title: "음성 프라이버시 & 보안",
      en: "Voice Privacy · Anti-Spoofing",
      body: "AI가 내 목소리를 함부로 복제하지 못하게 '잊게 만드는' 기술과, 사람 목소리와 AI가 만든 가짜 음성을 가려내는 탐지 모델을 연구합니다.",
      projects: ["proj-unlearning", "proj-speech-deepfake", "proj-network-traffic"]
    },
    {
      no: "03",
      title: "멀티모달 제품 & AI 워크플로",
      en: "Multimodal Product · Agent Workflow",
      body: "표정과 목소리로 답하는 캐릭터 AI, 실패 원인을 짚어 주는 인증 UX처럼 실제로 쓰는 서비스를 만들고, 여러 AI 에이전트를 한 팀처럼 운영합니다.",
      projects: ["proj-song2", "proj-auth-flow", "proj-ai-workspace-hub"]
    }
  ];

  function renderHome() {
    const p = data.profile;
    const pubs = data.publications || [];
    const patents = data.patents || [];
    const projects = data.projects || [];

    $("brand-name").textContent = p.nameKo;
    $("brand-en").textContent = p.nameEn;
    $("hero-headline").textContent = String(p.headline || "").replace(/\n/g, " ");
    $("hero-lead").innerHTML =
      `<strong>${escapeHtml(p.nameKo)}</strong> · ${escapeHtml(p.affiliation)}. ` +
      `공간 음향 AI와 음성 프라이버시를 연구하고, 멀티모달 서비스 프로토타입까지 직접 만들어 검증합니다.`;

    const lead = pubs.find((pub) => pub.roleBadge === "제1저자") || pubs[0];
    const icml = pubs.find((pub) => /ICML/.test(pub.venue));
    const proofs = [];
    if (lead) proofs.push({ value: lead.venue.split(" · ")[0], label: lead.roleBadge, href: "#/project/proj-soda" });
    if (icml) proofs.push({ value: "ICML 2025", label: "NeurIPS 2025 WS 공저자", href: "#/project/proj-unlearning" });
    if (patents.length) proofs.push({ value: `특허 ${patents.length}건`, label: "국내 출원", href: "#/research" });
    proofs.push({ value: `프로젝트 ${projects.length}개`, label: `개인 ${projects.filter((x) => x.scope !== "academic").length} · 대학/산학 ${projects.filter((x) => x.scope === "academic").length}`, href: "#/projects" });

    $("proof-list").innerHTML = proofs
      .map((pr) => `<li><a class="proof" href="${pr.href}"><span class="proof-value">${escapeHtml(pr.value)}</span><span class="proof-label">${escapeHtml(pr.label)}</span></a></li>`)
      .join("");

    const heroCta = document.querySelector(".hero-actions .btn-solid");
    if (heroCta) heroCta.firstChild.textContent = `프로젝트 ${projects.length}개 보기 `;

    $("hero-ext-links").innerHTML = (p.links || []).map(linkHtml).join("");

    const portrait = $("hero-portrait");
    if (portrait && p.photo) {
      portrait.alt = `${p.nameKo} 프로필 사진`;
      portrait.src = p.photo;
    }
    const art = $("hero-art");
    if (art && p.heroArt) art.src = p.heroArt;
    $("author-name").innerHTML = `${escapeHtml(p.nameKo)} <em>${escapeHtml(p.nameEn)}</em>`;
    $("author-affil").textContent = p.affiliation;
    $("author-loc").textContent = p.location;

    // 3-pillar capability strip
    $("cap-list").innerHTML = CAPABILITIES.map((cap, i) => `
      <li class="cap reveal" style="--d:${i * 90}ms">
        <span class="cap-no" aria-hidden="true">${cap.no}</span>
        <h3 class="cap-title">${escapeHtml(cap.title)}</h3>
        <p class="cap-en">${escapeHtml(cap.en)}</p>
        <p class="cap-body">${escapeHtml(cap.body)}</p>
        <div class="cap-links">${cap.projects
          .map((id) => projectById[id])
          .filter(Boolean)
          .map((proj) => `<a class="chip"${toneAttr(proj)} href="${projectHref(proj)}"><span class="chip-dot" aria-hidden="true"></span>${escapeHtml(shortName(proj))}</a>`)
          .join("")}</div>
      </li>`).join("");

    $("footer-name").textContent = `${p.nameKo} (${p.nameEn})`;
    $("footer-meta").textContent = `Last updated ${data.logs[0]?.date || p.startedAt}`;

    renderFeaturedFigures();
    renderHomeProjects();
    renderHomeDays();
  }

  function renderFeaturedFigures() {
    const container = $("home-featured-figures");
    if (!container || !data.featuredFigures?.length) return;

    container.innerHTML = `<div class="gallery">${data.featuredFigures.map((figure, i) => {
      const proj = projectById[(figure.href || "").replace("#/project/", "")];
      return `
      <figure class="gallery-item reveal${isPanorama(figure.src) ? " is-pano" : ""}" style="--d:${(i % 3) * 70}ms"${toneAttr(proj)}>
        <button type="button" class="gallery-frame" ${figureTriggerAttributes(figure)}>
          ${imgHtml(figure.src, figure.alt || figure.title, "gallery-img")}
          <span class="fig-zoom">${ICONS.zoom}</span>
        </button>
        <figcaption class="gallery-meta">
          <span class="fig-badge">${escapeHtml(figure.badge)}</span>
          <strong>${escapeHtml(figure.title)}</strong>
          ${figure.href ? `<a class="gallery-link" href="${escapeHtml(figure.href)}">${escapeHtml(figure.linkLabel || "프로젝트 보기")} ${ICONS.next}</a>` : ""}
        </figcaption>
      </figure>`;
    }).join("")}</div>`;
  }

  const PROJECT_SCOPE_GROUPS = [
    { key: "personal", label: "개인 프로젝트", desc: "직접 기획·제작해 운영하거나 개발 중인 작업물" },
    { key: "academic", label: "대학 · 산학", desc: "성균관대학교 연구실·학부·기업 산학 협력 프로젝트" }
  ];

  function coverHtml(p, className, { eager = false } = {}) {
    const src = p.cover || p.figures?.[0]?.src;
    if (!src) return "";
    const fig = (p.figures || []).find((f) => f.src === src);
    const alt = fig ? fig.alt : `${p.title} 대표 이미지`;
    return `<span class="${className}${isArt(src) ? " is-art" : ""}">${imgHtml(src, alt, "cover-img", { eager })}</span>`;
  }

  function projectCardHtml(p, { compact = false, index = 0 } = {}) {
    const story = projectStory(p);
    const relCount = logsForProject(p.id).length;
    const quick = (p.links || []).slice(0, 3);
    return `
      <article class="pcard reveal${compact ? " pcard-compact" : ""}" id="card-${escapeHtml(p.id)}"${toneAttr(p)} style="--d:${(index % 3) * 80}ms">
        ${coverHtml(p, "pcard-cover")}
        <div class="pcard-body">
          <p class="pcard-top">${toneLabelHtml(p)}</p>
          <h3 class="pcard-title"><a href="${projectHref(p)}">${escapeHtml(p.title)}</a></h3>
          ${story.oneLiner ? `<p class="pcard-hook">${escapeHtml(story.oneLiner)}</p>` : `<p class="pcard-hook">${escapeHtml(p.summary)}</p>`}
          <p class="pcard-meta"><span class="mono tabular">${escapeHtml(p.period)}</span><span class="${statusClass(p.status)}">${escapeHtml(p.status)}</span></p>
          ${!compact && quick.length ? `<div class="pcard-links">${quick.map((l) => `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}${ICONS.external}${NEW_TAB}</a>`).join("")}</div>` : ""}
          <span class="pcard-cta" aria-hidden="true">전용 페이지 열기${relCount ? ` · 일지 ${relCount}건` : ""} ${ICONS.next}</span>
        </div>
      </article>`;
  }

  function renderHomeProjects() {
    $("home-projects-list").innerHTML = `<div class="home-tracks">${PROJECT_SCOPE_GROUPS.map((sc) => {
      const all = data.projects.filter((proj) => (proj.scope || "personal") === sc.key);
      if (!all.length) return "";
      const items = all.slice(0, 3);
      return `
        <section class="track" aria-labelledby="home-track-${sc.key}">
          <header class="track-head">
            <h3 id="home-track-${sc.key}">${escapeHtml(sc.label)}</h3>
            <span class="track-count mono tabular">${items.length} / ${all.length}</span>
          </header>
          <div class="track-list">${items.map((proj, i) => projectCardHtml(proj, { compact: true, index: i })).join("")}</div>
          <a class="track-more text-link" href="#/projects">${escapeHtml(sc.label)} ${all.length}개 모두 보기</a>
        </section>`;
    }).join("")}</div>`;
  }

  function renderHomeDays() {
    const dates = uniqueDates();
    $("home-days-list").innerHTML = `
      <div class="day-rows">
        ${dates.slice(0, 5).map((dateStr, i) => {
          const meta = formatDayMeta(dateStr);
          const dayLogs = data.logs.filter((l) => l.date === dateStr);
          const art = (data.dailyArticles || {})[dateStr];
          const hasDiag = Boolean(art?.diagrams?.length);
          const title = art ? art.title : dayLogs[0]?.title || dateStr;
          const summary = art ? art.lead : dayLogs[0]?.summary || "";
          return `
          <a class="day-row reveal" style="--d:${i * 60}ms" href="#/day/${encodeURIComponent(dateStr)}">
            <span class="day-row-date">
              <time class="mono tabular" datetime="${escapeHtml(dateStr)}">${escapeHtml(dateStr)}</time>
              <span>${escapeHtml(meta.weekday)} · 기록 ${dayLogs.length}건${hasDiag ? " · 다이어그램" : art ? " · 블로그" : ""}</span>
            </span>
            <span class="day-row-main">
              <strong>${escapeHtml(title)}</strong>
              <span>${escapeHtml(summary)}</span>
            </span>
            <span class="day-row-cta">${ICONS.next}<span class="visually-hidden">이날 기록 열기</span></span>
          </a>`;
        }).join("")}
      </div>`;
  }

  // --- Research ---
  function storyRowsHtml(story) {
    const rows = [
      ["왜", "Why", story.why],
      ["어떻게", "How", story.how],
      ["결과", "Result", story.result]
    ].filter((r) => r[2]);
    return rows
      .map(([ko, en, text]) => `<div class="eli-row"><dt><span>${ko}</span><em>${en}</em></dt><dd>${escapeHtml(text)}</dd></div>`)
      .join("");
  }

  function renderResearch() {
    const me = data.profile.nameEn;
    $("pub-list").innerHTML = data.publications
      .map((pub, i) => {
        const proj = projectById[PUB_TO_PROJECT[pub.id]];
        const story = pub.story || {};
        return `
        <li class="pub reveal" id="${escapeHtml(pub.id)}"${toneAttr(proj)}>
          <article aria-labelledby="${escapeHtml(pub.id)}-title">
            <div class="pub-rail">
              <span class="pub-index mono tabular" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
              <span class="pub-venue">${escapeHtml(pub.venue)}</span>
              <span class="pub-month mono tabular">${escapeHtml(pub.month)}</span>
              <span class="pub-role">${escapeHtml(pub.roleBadge)}</span>
            </div>
            <div class="pub-main">
              <h2 class="pub-title" id="${escapeHtml(pub.id)}-title">${escapeHtml(pub.title)}</h2>
              <p class="pub-authors">${highlightAuthor(pub.authors, me)}</p>

              ${story.oneLiner ? `
              <section class="eli" aria-label="비전공자를 위한 3줄 요약">
                <h3 class="eli-head">${ICONS.spark}비전공자를 위한 3줄 요약</h3>
                <p class="eli-hook">${escapeHtml(story.oneLiner)}</p>
                <dl class="eli-rows">${storyRowsHtml(story)}</dl>
              </section>` : ""}

              <p class="pub-summary">${escapeHtml(pub.summary)}</p>
              <dl class="metric-row">
                ${(pub.metrics || []).map((m) => `
                  <div class="metric">
                    <dt>${escapeHtml(m.label)}</dt>
                    <dd><span class="metric-val">${escapeHtml(m.value)}</span><span class="metric-note">${escapeHtml(m.note)}</span></dd>
                  </div>`).join("")}
              </dl>
              ${figureGalleryHtml(pub.figures)}
              ${diagramStackHtml(pub.diagramKey ? [pub.diagramKey] : pub.diagramKeys)}
              <p class="pub-contrib"><span class="inline-label">담당 역할</span>${escapeHtml(pub.contribution)}</p>
              <div class="pub-foot">
                <div class="tag-row">${tagsHtml(pub.stack)}</div>
                <div class="action-row">${(pub.links || []).map(actionLinkHtml).join("")}
                  ${proj ? `<a class="action action-ghost" href="${projectHref(proj)}">프로젝트 페이지 ${ICONS.next}</a>` : ""}
                </div>
              </div>
            </div>
          </article>
        </li>`;
      })
      .join("");

    const patents = data.patents || [];
    const block = $("patent-block");
    if (!patents.length) {
      block.hidden = true;
      return;
    }
    block.innerHTML = `
      <h2 class="group-head">특허 출원</h2>
      ${patents.map((pt) => `
        <div class="patent-body reveal">
          <div>
            <p class="patent-title">${escapeHtml(pt.title)}</p>
            <p class="patent-meta">${highlightAuthor(pt.inventors, me)}</p>
          </div>
          <div class="patent-side">
            <span class="patent-num mono tabular">${escapeHtml(pt.number)}</span>
            <span class="patent-status">${escapeHtml(pt.status)}</span>
          </div>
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
          <span class="f-count mono tabular">${cat === ALL ? items.length : counts[cat]}</span>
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

  function syncFilter(containerId, stateKey) {
    $(containerId)
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === state[stateKey])));
  }

  // Projects index orders academic first and personal second so personal archival
  // additions placed at the end of personal projects also appear last in the full view.
  const PROJECTS_PAGE_GROUPS = [PROJECT_SCOPE_GROUPS[1], PROJECT_SCOPE_GROUPS[0]];

  // --- Projects Index ---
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

    container.innerHTML = PROJECTS_PAGE_GROUPS.map((group) => {
      const items = list.filter((p) => (p.scope || "personal") === group.key);
      if (!items.length) return "";
      return `
        <section class="project-group" aria-labelledby="proj-group-${group.key}">
          <header class="group-title-row">
            <div>
              <h2 class="group-title" id="proj-group-${group.key}">${escapeHtml(group.label)}</h2>
              <p class="group-desc">${escapeHtml(group.desc)}</p>
            </div>
            <span class="group-count mono tabular">${items.length}개</span>
          </header>
          <div class="pcard-grid">${items.map((p, i) => projectCardHtml(p, { index: i })).join("")}</div>
        </section>`;
    }).join("");
  }

  // --- Project Detail Page ---
  const STORY_ACTS = [
    { key: "why", no: "01", ko: "왜 했을까", en: "Why" },
    { key: "how", no: "02", ko: "어떻게 풀었을까", en: "How" },
    { key: "result", no: "03", ko: "어떤 결과가 나왔을까", en: "Result" }
  ];

  function bannerMotifSvg() {
    const rings = [44, 88, 132, 176, 220, 264, 308];
    return `<svg class="pd-motif" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      ${rings.map((r, i) => `<circle cx="340" cy="320" r="${r}" class="${i % 2 ? "m-soft" : "m-ink"}"/>`).join("")}
      <circle cx="340" cy="320" r="7" class="m-dot"/>
    </svg>`;
  }

  function renderProjectDetail(projectId) {
    const rootEl = $("project-detail-root");
    const idx = data.projects.findIndex((p) => p.id === projectId);
    const p = data.projects[idx];
    rootEl.removeAttribute("data-tone");
    if (!p) {
      rootEl.innerHTML = `
        <div class="empty-state">
          <p>요청하신 프로젝트를 찾을 수 없습니다. 주소가 바뀌었을 수 있으니 목록에서 다시 골라 주세요.</p>
          <a href="#/projects" class="btn btn-line">프로젝트 목록으로</a>
        </div>`;
      return;
    }
    if (p.tone) rootEl.setAttribute("data-tone", p.tone);

    const story = projectStory(p);
    const relLogs = logsForProject(p.id);
    const prevP = idx > 0 ? data.projects[idx - 1] : null;
    const nextP = idx < data.projects.length - 1 ? data.projects[idx + 1] : null;
    const figures = p.figures || [];
    const diagrams = diagramStackHtml(p.diagramKey ? [p.diagramKey] : p.diagramKeys);
    const coverSrc = p.cover || figures[0]?.src;
    const coverFig = figures.find((f) => f.src === coverSrc) || (coverSrc ? { src: coverSrc, title: p.title, caption: p.summary, alt: `${p.title} 대표 이미지` } : null);

    rootEl.innerHTML = `
      <nav class="breadcrumb" aria-label="현재 위치">
        <a href="#/home">홈</a>
        <span aria-hidden="true">/</span>
        <a href="#/projects">프로젝트</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${escapeHtml(shortName(p))}</span>
      </nav>

      <header class="pd-hero">
        <span class="pd-band" aria-hidden="true"></span>
        ${bannerMotifSvg()}
        <div class="pd-hero-grid">
          <div class="pd-hero-copy">
            <div class="pd-meta">
              ${scopeBadgeHtml(p)}
              ${toneLabelHtml(p)}
              <span class="${statusClass(p.status)}">${escapeHtml(p.status)}</span>
            </div>
            <h1 class="pd-title">${escapeHtml(p.title)}</h1>
            ${story.oneLiner ? `<p class="pd-hook">${escapeHtml(story.oneLiner)}</p>` : ""}
            <p class="pd-summary">${escapeHtml(p.summary)}</p>
            <dl class="pd-facts">
              <div><dt>기간</dt><dd class="mono tabular">${escapeHtml(p.period)}</dd></div>
              <div><dt>소속 · 역할</dt><dd>${escapeHtml(p.organization)}</dd></div>
              <div><dt>분야</dt><dd>${escapeHtml(p.category)}</dd></div>
            </dl>
            ${(p.links || []).length ? `<div class="action-row pd-actions">${p.links.map(actionLinkHtml).join("")}</div>` : ""}
          </div>
          ${coverFig ? `
          <figure class="pd-cover">
            <button type="button" class="pd-cover-mat${isArt(coverFig.src) ? " is-art" : ""}" ${figureTriggerAttributes(coverFig)}>
              ${imgHtml(coverFig.src, coverFig.alt || coverFig.title, "pd-cover-img", { eager: true })}
              <span class="fig-zoom">${ICONS.zoom}</span>
            </button>
          </figure>` : ""}
        </div>
        ${(story.metrics || []).length ? `
        <dl class="kpi-row" aria-label="핵심 지표">
          ${story.metrics.map((m) => `
            <div class="kpi">
              <dt class="kpi-label">${escapeHtml(m.label)}</dt>
              <dd>
                <span class="kpi-value tabular">${escapeHtml(m.value)}</span>
                <span class="kpi-sub">${escapeHtml(m.sub)}</span>
              </dd>
            </div>`).join("")}
        </dl>` : ""}
      </header>

      ${story.why || story.how || story.result ? `
      <section class="pd-section" aria-labelledby="pd-story-h">
        <header class="pd-sec-head">
          <h2 id="pd-story-h">한눈에 보는 이야기</h2>
          <p>전공자가 아니어도 이해할 수 있도록, 문제에서 결과까지 세 단계로 풀었습니다.</p>
        </header>
        <ol class="acts">
          ${STORY_ACTS.filter((a) => story[a.key]).map((a, i) => `
            <li class="act reveal" style="--d:${i * 90}ms">
              <span class="act-no tabular" aria-hidden="true">${a.no}</span>
              <h3 class="act-title">${a.ko}<em>${a.en}</em></h3>
              <p>${escapeHtml(story[a.key])}</p>
            </li>`).join("")}
        </ol>
        ${story.takeaway ? `
        <aside class="takeaway reveal" aria-label="핵심 인사이트">
          <span class="takeaway-icon">${ICONS.spark}</span>
          <div>
            <p class="takeaway-label">핵심 인사이트 · Takeaway</p>
            <p class="takeaway-text">${escapeHtml(story.takeaway)}</p>
          </div>
        </aside>` : ""}
      </section>` : ""}

      ${figures.length || diagrams ? `
      <section class="pd-section" aria-labelledby="pd-fig-h">
        <header class="pd-sec-head">
          <h2 id="pd-fig-h">도판 · 구조</h2>
          <p>그림을 누르면 원본 크기로 확대해 자세히 볼 수 있습니다.</p>
        </header>
        ${figureGalleryHtml(figures)}
        ${diagrams}
      </section>` : ""}

      <section class="pd-section pd-tech" aria-labelledby="pd-tech-h">
        <header class="pd-sec-head">
          <h2 id="pd-tech-h">기술 상세</h2>
          <p>연구·구현 관점에서 실제로 한 일과 사용한 기술입니다.</p>
        </header>
        <div class="tech-grid">
          <ol class="tech-list">
            ${(p.highlights || []).map((h) => `<li class="reveal">${escapeHtml(h)}</li>`).join("")}
          </ol>
          <div class="tech-stack">
            <p class="aside-label">Stack</p>
            <div class="tag-row">${tagsHtml(p.stack)}</div>
          </div>
        </div>
      </section>

      <section class="pd-section" aria-labelledby="pd-log-h">
        <header class="pd-sec-head pd-sec-head-row">
          <h2 id="pd-log-h">연결된 작업 기록 <span class="count mono tabular">${relLogs.length}</span></h2>
          <a href="#/logs" class="text-link">날짜별 기록 전체</a>
        </header>
        ${relLogs.length
          ? `<ol class="entries">${relLogs.map((log) => entryHtml(log, { showDateLink: true, searchable: false })).join("")}</ol>`
          : `<div class="empty-state"><p>아직 이 프로젝트와 연결된 작업 기록이 없습니다. 작업 일지의 <code>projectIds</code>에 <code>${escapeHtml(p.id)}</code>를 넣으면 여기에 자동으로 모입니다.</p></div>`}
      </section>

      <nav class="pager" aria-label="이전·다음 프로젝트">
        ${prevP ? pagerCardHtml(prevP, "prev") : `<span class="pager-spacer"></span>`}
        ${nextP ? pagerCardHtml(nextP, "next") : `<span class="pager-spacer"></span>`}
      </nav>
      <p class="pager-back"><a href="#/projects" class="btn btn-line">${ICONS.back} 프로젝트 목록</a></p>
    `;
  }

  function pagerCardHtml(p, dir) {
    return `
      <a class="pager-card pager-${dir}" href="${projectHref(p)}"${toneAttr(p)}>
        <span class="pager-dir">${dir === "prev" ? `${ICONS.back} 이전 프로젝트` : `다음 프로젝트 ${ICONS.next}`}</span>
        <strong>${escapeHtml(p.title)}</strong>
        ${p.story?.oneLiner ? `<span class="pager-hook">${escapeHtml(p.story.oneLiner)}</span>` : ""}
      </a>`;
  }

  // --- CV ---
  function cvRow(period, title, org, detail) {
    return `
      <div class="cv-row reveal">
        <span class="cv-period mono tabular">${escapeHtml(period)}</span>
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
      .map((p) => `<a class="chip"${toneAttr(p)} href="${projectHref(p)}"><span class="chip-dot" aria-hidden="true"></span>${escapeHtml(shortName(p))}</a>`);
    return chips.length ? `<div class="chip-row">${chips.join("")}</div>` : "";
  }

  function entryHtml(log, { showDateLink = false, searchable = true } = {}) {
    const fmt = searchable ? markText : escapeHtml;
    return `
      <li class="entry reveal" id="${escapeHtml(log.id)}">
        <article aria-labelledby="${escapeHtml(log.id)}-title">
          <p class="entry-meta">
            <span class="entry-cat">${fmt(log.category)}</span>
            ${showDateLink ? `<a class="entry-date-link mono tabular" href="#/day/${encodeURIComponent(log.date)}">${escapeHtml(log.date)} 기록 페이지</a>` : ""}
          </p>
          <h3 class="entry-title" id="${escapeHtml(log.id)}-title">${fmt(log.title)}</h3>
          <p class="entry-summary">${fmt(log.summary)}</p>
          ${(log.done || []).length
            ? `<ul class="done-list" aria-label="한 일">${log.done.map((d) => `<li>${ICONS.check}<span>${fmt(d)}</span></li>`).join("")}</ul>`
            : ""}
          ${log.learned ? `<div class="learned"><p class="learned-label">배운 점</p><p>${fmt(log.learned)}</p></div>` : ""}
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
      <p class="aside-label">날짜별 페이지</p>
      <div class="date-jump-links">
        ${dates.map((d) => {
          const cnt = data.logs.filter((l) => l.date === d).length;
          const hasArt = Boolean((data.dailyArticles || {})[d]);
          return `<a class="date-jump-item" href="#/day/${encodeURIComponent(d)}"><span class="mono tabular">${escapeHtml(d)}</span><span class="f-count">${cnt}건${hasArt ? " · 글" : ""}</span></a>`;
        }).join("")}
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

    timeline.innerHTML = groups
      .map((g) => {
        const meta = formatDayMeta(g.date);
        const art = (data.dailyArticles || {})[g.date];
        const hasArt = Boolean(art);
        const hasDiag = Boolean(art?.diagrams?.length);
        return `
          <section class="day" aria-labelledby="day-${escapeHtml(g.date)}">
            <header class="day-head">
              <h2 class="day-date" id="day-${escapeHtml(g.date)}">
                <a href="#/day/${encodeURIComponent(g.date)}"><time datetime="${escapeHtml(g.date)}">${escapeHtml(meta.shortLabel || g.date)}</time></a>
                <span class="day-sub mono tabular">${escapeHtml(meta.sub)}</span>
              </h2>
              <a class="btn btn-line btn-sm" href="#/day/${encodeURIComponent(g.date)}">${hasDiag ? "블로그·다이어그램 페이지" : hasArt ? "블로그 페이지" : "이날 페이지"} ${ICONS.next}</a>
            </header>
            <ol class="entries">${g.items.map((l) => entryHtml(l, { searchable: true })).join("")}</ol>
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
          <p><strong>${escapeHtml(dateStr)}</strong> 날짜의 기록이 없습니다. 날짜 목록에서 기록이 있는 날을 골라 주세요.</p>
          <a href="#/logs" class="btn btn-line">날짜별 목록으로</a>
        </div>`;
      return;
    }

    const meta = formatDayMeta(dateStr);
    const newerDate = idx > 0 ? dates[idx - 1] : null;
    const olderDate = idx >= 0 && idx < dates.length - 1 ? dates[idx + 1] : null;
    const figures = figureGalleryHtml(article?.figures);
    const diagrams = diagramStackHtml(article?.diagrams);
    const relProjIds = [...new Set(dayLogs.flatMap((l) => l.projectIds || []))];
    const relProjects = relProjIds.map((id) => projectById[id]).filter(Boolean);

    rootEl.innerHTML = `
      <nav class="breadcrumb" aria-label="현재 위치">
        <a href="#/home">홈</a>
        <span aria-hidden="true">/</span>
        <a href="#/logs">날짜별 기록</a>
        <span aria-hidden="true">/</span>
        <span class="mono tabular" aria-current="page">${escapeHtml(dateStr)}</span>
      </nav>

      <header class="pd-hero day-hero">
        <span class="pd-band" aria-hidden="true"></span>
        ${bannerMotifSvg()}
        <div class="pd-hero-copy">
          <div class="pd-meta">
            <time class="status status-pub mono tabular" datetime="${escapeHtml(dateStr)}">${escapeHtml(meta.sub)}</time>
            <span class="status">세부 기록 ${dayLogs.length}건</span>
          </div>
          <h1 class="pd-title">${escapeHtml(article ? article.title : dayLogs[0].title)}</h1>
          <p class="pd-summary pd-summary-lg">${escapeHtml(article ? article.lead : dayLogs[0].summary)}</p>
        </div>
        ${article && article.kpis ? `
          <dl class="kpi-row kpi-row-4">${article.kpis.map((k) => `
            <div class="kpi"><dt class="kpi-label">${escapeHtml(k.label)}</dt><dd><span class="kpi-value kpi-value-sm">${escapeHtml(k.value)}</span></dd></div>`).join("")}
          </dl>` : ""}
      </header>

      ${figures ? `
        <section class="pd-section" aria-labelledby="day-fig-h">
          <header class="pd-sec-head"><h2 id="day-fig-h">이날의 주요 도판</h2><p>그림을 누르면 원본 크기로 확대해 자세히 볼 수 있습니다.</p></header>
          ${figures}
        </section>` : ""}

      ${diagrams ? `
        <section class="pd-section" aria-labelledby="day-diag-h">
          <header class="pd-sec-head"><h2 id="day-diag-h">이날의 구조 &amp; 흐름</h2><p>그날 만든 시스템과 정리한 구조를 다이어그램으로 남겼습니다.</p></header>
          ${diagrams}
        </section>` : ""}

      ${article && (article.insights || []).length ? `
        <section class="pd-section" aria-labelledby="day-ins-h">
          <header class="pd-sec-head"><h2 id="day-ins-h">핵심 인사이트</h2></header>
          <div class="insight-grid">
            ${article.insights.map((ins, i) => `<div class="insight reveal" style="--d:${i * 70}ms"><h3>${escapeHtml(ins.title)}</h3><p>${escapeHtml(ins.body)}</p></div>`).join("")}
          </div>
        </section>` : ""}

      ${relProjects.length ? `
        <section class="pd-section" aria-labelledby="day-proj-h">
          <header class="pd-sec-head"><h2 id="day-proj-h">이날 작업한 프로젝트</h2></header>
          <div class="pcard-grid pcard-grid-3">${relProjects.map((p, i) => projectCardHtml(p, { compact: true, index: i })).join("")}</div>
        </section>` : ""}

      <section class="pd-section" aria-labelledby="day-log-h">
        <header class="pd-sec-head"><h2 id="day-log-h">상세 작업 로그 <span class="count mono tabular">${dayLogs.length}</span></h2></header>
        <ol class="entries">${dayLogs.map((l) => entryHtml(l, { searchable: false })).join("")}</ol>
      </section>

      <nav class="pager pager-dates" aria-label="이전·다음 날짜">
        ${olderDate ? `<a class="pager-card pager-prev" href="#/day/${encodeURIComponent(olderDate)}"><span class="pager-dir">${ICONS.back} 이전 날짜</span><strong class="mono tabular">${escapeHtml(olderDate)}</strong></a>` : `<span class="pager-spacer"></span>`}
        ${newerDate ? `<a class="pager-card pager-next" href="#/day/${encodeURIComponent(newerDate)}"><span class="pager-dir">다음 날짜 ${ICONS.next}</span><strong class="mono tabular">${escapeHtml(newerDate)}</strong></a>` : `<span class="pager-spacer"></span>`}
      </nav>
      <p class="pager-back"><a href="#/logs" class="btn btn-line">${ICONS.back} 전체 날짜 목록</a></p>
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

  // --- Reading progress + header state ---
  function setupScrollChrome() {
    const header = $("site-header");
    const bar = $("read-progress-bar");
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return update;
  }

  // --- Hero kinetic acoustic field ---
  // The pointer acts as a speaker: its wavefronts travel to the sculpture's sensor,
  // which answers with an estimated Direction-of-Arrival ray (a nod to SODA).
  function setupHeroWaves() {
    const hero = $("hero");
    const canvas = $("hero-waves");
    const art = $("hero-art");
    const frame = art ? art.parentElement : null;
    const readout = $("doa-readout");
    if (!hero || !canvas || !art || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const ART_W = 1344;
    const ART_H = 756;
    const SENSOR = { x: 1080, y: 560 };
    const PERIOD = 4600;
    const RINGS = 4;

    let w = 0, h = 0;
    let base = { x: 0, y: 0 };
    let origin = { x: 0, y: 0 };
    let pointer = null;
    let speaker = null;
    let par = { x: 0, y: 0 };
    let parTarget = { x: 0, y: 0 };
    let inView = true;
    let raf = 0;
    let colors = { ink: "11,27,59", accent: "29,78,216" };
    let lastReadout = "";
    let frameCount = 0;

    function readColors() {
      const cs = getComputedStyle(root);
      colors = {
        ink: cs.getPropertyValue("--wave-ink").trim() || "11,27,59",
        accent: cs.getPropertyValue("--wave-accent").trim() || "29,78,216"
      };
    }

    function objectPos() {
      const cs = getComputedStyle(art);
      const parts = cs.objectPosition.split(" ");
      const pct = (v, fallback) => (v && v.endsWith("%") ? parseFloat(v) / 100 : fallback);
      return { x: pct(parts[0], 0.5), y: pct(parts[1], 0.5) };
    }

    function layout() {
      const hr = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hr.width;
      h = hr.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // object-fit: cover math against the untransformed frame box
      const fr = (frame || art).getBoundingClientRect();
      const s = Math.max(fr.width / ART_W, fr.height / ART_H);
      const pos = objectPos();
      const ox = (fr.width - ART_W * s) * pos.x;
      const oy = (fr.height - ART_H * s) * pos.y;
      base = { x: fr.left - hr.left + ox + SENSOR.x * s, y: fr.top - hr.top + oy + SENSOR.y * s, cx: fr.left - hr.left + fr.width / 2, cy: fr.top - hr.top + fr.height / 2 };
      if (!speaker) speaker = idleTarget(performance.now());
    }

    function idleTarget(t) {
      const narrow = w < 768;
      return {
        x: w * (narrow ? 0.3 : 0.4) + Math.sin(t * 0.00021) * w * (narrow ? 0.16 : 0.12),
        y: h * (narrow ? 0.62 : 0.3) + Math.cos(t * 0.00029) * h * 0.12
      };
    }

    const ART_SCALE = 1.035;
    function currentOrigin() {
      return {
        x: base.cx + (base.x - base.cx) * ART_SCALE + par.x,
        y: base.cy + (base.y - base.cy) * ART_SCALE + par.y
      };
    }

    function draw(t, animate) {
      ctx.clearRect(0, 0, w, h);
      origin = currentOrigin();
      const target = pointer || idleTarget(t);
      if (animate) {
        speaker.x += (target.x - speaker.x) * 0.075;
        speaker.y += (target.y - speaker.y) * 0.075;
      } else {
        speaker = { x: target.x, y: target.y };
      }
      const dx = origin.x - speaker.x;
      const dy = origin.y - speaker.y;
      const dist = Math.hypot(dx, dy);
      const reach = Math.max(dist * 1.08, 160);

      // Wavefronts expanding from the speaker
      for (let i = 0; i < RINGS; i++) {
        const phase = animate ? ((t / PERIOD + i / RINGS) % 1) : (i + 0.5) / RINGS;
        const r = 10 + phase * reach;
        const a = Math.pow(1 - phase, 1.6) * 0.26;
        ctx.beginPath();
        ctx.arc(speaker.x, speaker.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${colors.ink},${a.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Estimated DOA ray from sensor to speaker
      const ang = Math.atan2(-dy, -dx);
      const inset = 26;
      ctx.save();
      ctx.setLineDash([2, 7]);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(origin.x + Math.cos(ang) * inset, origin.y + Math.sin(ang) * inset);
      ctx.lineTo(speaker.x - Math.cos(ang) * 12, speaker.y - Math.sin(ang) * 12);
      ctx.strokeStyle = `rgba(${colors.accent},0.75)`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      // angle sweep at the sensor (0° = facing right, counter-clockwise positive)
      let deg = (-ang * 180) / Math.PI;
      if (deg < 0) deg += 360;
      ctx.beginPath();
      ctx.arc(origin.x, origin.y, inset + 10, 0, ang, ang > 0 ? false : true);
      ctx.strokeStyle = `rgba(${colors.accent},0.55)`;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // speaker marker
      ctx.beginPath();
      ctx.arc(speaker.x, speaker.y, 9, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${colors.accent},0.14)`;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(speaker.x, speaker.y, 3.6, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${colors.accent},0.95)`;
      ctx.fill();

      if (readout && (frameCount++ % 4 === 0 || !animate)) {
        const label = `DOA ${String(Math.round(deg)).padStart(3, "0")}°`;
        if (label !== lastReadout) {
          readout.textContent = label;
          lastReadout = label;
        }
        readout.style.transform = `translate3d(${Math.round(origin.x - 40)}px, ${Math.round(origin.y - inset - 40)}px, 0)`;
      }
    }

    function tick(t) {
      raf = 0;
      if (!inView || document.hidden || prefersReducedMotion()) return;
      par.x += (parTarget.x - par.x) * 0.06;
      par.y += (parTarget.y - par.y) * 0.06;
      art.style.transform = `translate3d(${par.x.toFixed(2)}px, ${par.y.toFixed(2)}px, 0) scale(${ART_SCALE})`;
      draw(t, true);
      raf = requestAnimationFrame(tick);
    }

    function start() {
      if (raf || prefersReducedMotion()) return;
      raf = requestAnimationFrame(tick);
    }

    function renderStatic() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      par = { x: 0, y: 0 };
      parTarget = { x: 0, y: 0 };
      art.style.transform = `scale(${ART_SCALE})`;
      layout();
      draw(performance.now(), false);
    }

    function refresh() {
      readColors();
      layout();
      if (prefersReducedMotion()) renderStatic();
      else start();
    }

    hero.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const hr = hero.getBoundingClientRect();
      pointer = { x: e.clientX - hr.left, y: e.clientY - hr.top };
      parTarget = { x: ((pointer.x / w) - 0.5) * -14, y: ((pointer.y / h) - 0.5) * -10 };
      if (prefersReducedMotion()) draw(performance.now(), false);
    });
    hero.addEventListener("pointerleave", () => {
      pointer = null;
      parTarget = { x: 0, y: 0 };
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        inView = entries.some((en) => en.isIntersecting);
        if (inView) refresh();
      }).observe(hero);
    }
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) start();
    });
    if ("ResizeObserver" in window) new ResizeObserver(() => refresh()).observe(hero);
    else window.addEventListener("resize", refresh);
    if (reduceMotionMq && reduceMotionMq.addEventListener) reduceMotionMq.addEventListener("change", refresh);
    if (!art.complete) art.addEventListener("load", refresh, { once: true });
    themeListeners.push(() => {
      readColors();
      if (prefersReducedMotion()) renderStatic();
    });

    refresh();
    return refresh;
  }

  // --- Hash Router (zero-server, file:// compatible) ---
  const pageViews = Array.from(document.querySelectorAll(".page-view"));
  const navLinks = Array.from(document.querySelectorAll(".site-nav a[data-route]"));
  let refreshHero = null;
  let updateScrollChrome = null;
  let firstRoute = true;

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

    const p = data.profile;
    if (route.page === "day") {
      renderDayDetail(route.param);
      document.title = `${route.param} 기록 — ${p.nameKo}`;
    } else if (route.page === "project") {
      renderProjectDetail(route.param);
      const proj = projectById[route.param];
      document.title = `${proj ? shortName(proj) : "프로젝트"} — ${p.nameKo}`;
    } else if (route.page === "logs") {
      document.title = `날짜별 기록 — ${p.nameKo}`;
    } else if (route.page === "projects") {
      document.title = `프로젝트 — ${p.nameKo}`;
    } else if (route.page === "research") {
      document.title = `연구 · 논문 — ${p.nameKo}`;
    } else if (route.page === "cv") {
      document.title = `이력 — ${p.nameKo}`;
    } else {
      document.title = `${p.nameKo} (${p.nameEn}) — Audio · Spatial AI Research & Engineering`;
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

    window.scrollTo({ top: 0, behavior: "auto" });
    if (activeView) {
      if (!firstRoute && !prefersReducedMotion()) {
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
    if (route.page === "home" && refreshHero) refreshHero();
    if (updateScrollChrome) updateScrollChrome();
    firstRoute = false;
  }

  // --- Init ---
  renderHome();
  renderResearch();
  setupFilter("project-filters", data.projects, projectScopeLabel, "projectCategory", renderProjects);
  renderProjects();
  renderCV();
  setupFilter("log-filters", data.logs, (l) => l.category, "logCategory", renderLogs);
  renderDateJumpList();
  renderLogs();
  setupLightbox();
  setupMobileNav();
  updateScrollChrome = setupScrollChrome();
  refreshHero = setupHeroWaves() || null;

  window.addEventListener("hashchange", applyRoute);
  applyRoute();
})();
