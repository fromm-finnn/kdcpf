// 이 파일 한 곳만 수정하면 포트폴리오와 데일리 작업 일지가 자동으로 업데이트됩니다.
// Orca에서 "오늘 한 일 기록해줘"라고 요청하면 AI가 이 파일에 새 기록을 추가해 줍니다.

window.PORTFOLIO_DATA = {
  profile: {
    handle: "fromm-finnn",
    displayName: "fromm-finnn",
    statusBadge: "기록 중 · Building Every Day",
    headline: "매일 만들고, 배우고, 남기는\n나의 작업 아카이브",
    bio: "AI 에이전트 워크플로부터 웹·앱 개발, 채용 프로젝트, 게임·창작물, 업무 자동화까지 — 오늘부터 내가 만드는 모든 과정과 결과물을 차곡차곡 기록합니다.",
    startedAt: "2026-12-09",
    focusAreas: [
      "AI 워크플로",
      "웹 / 앱 개발",
      "채용 프로젝트",
      "게임 & 창작",
      "업무 자동화"
    ],
    links: [
      { label: "GitHub", url: "https://github.com/fromm-finnn" }
    ]
  },

  projects: [
    {
      id: "proj-my-portfolio",
      title: "포트폴리오 & 데일리 작업 일지",
      subtitle: "매일 한 일을 보기 좋게 쌓아가는 개인 아카이브 웹사이트",
      category: "웹 개발",
      status: "진행 중",
      period: "2026.12 — 현재",
      summary: "오늘부터 진행하는 모든 프로젝트와 일일 학습·제작 기록을 한곳에서 보기 좋게 정리하고 공유하기 위해 만든 정적 웹사이트입니다.",
      highlights: [
        "서버 설치 없이 브라우저에서 바로 열리는 정적 웹(HTML/CSS/JS + 데이터 분리) 구조로 설계",
        "대표 프로젝트 쇼케이스(상세 모달)와 데일리 작업 일지 타임라인(검색·필터)을 한 화면에 통합",
        "AI 전용 스킬(add-work-log)을 탑재해 '오늘 한 일 기록해줘' 한 마디로 새 기록 추가 가능",
        "에디토리얼 미니멀 디자인에 라이트/다크 모드 전환 지원"
      ],
      stack: ["HTML5", "CSS3", "Vanilla JS", "AGENTS.md", "Git"],
      links: []
    },
    {
      id: "proj-ai-workspace-hub",
      title: "통합 AI 작업 환경 허브 (ai-workspace-hub)",
      subtitle: "Orca + Codex + Claude Code + Antigravity 통합 표준 템플릿",
      category: "AI 환경",
      status: "운영 중",
      period: "2026.12 — 현재",
      summary: "여러 AI 에이전트를 하나의 관제탑(Orca) 아래에서 일관된 규칙과 인수인계 문서로 협업시키기 위해 구축한 개인 AI 작업 표준 허브입니다.",
      highlights: [
        "AGENTS.md(공통 규칙), docs/STATUS.md(인수인계 노트), .agents/skills/(재사용 스킬) 뼈대 구축",
        "Antigravity에서 Orca로 컨텍스트 인수인계(Handoff) 정상 동작 검증",
        "GitHub CLI(gh) 인증 및 Git Worktree 기반 안전한 분기·Diff 비교·첫 커밋 흐름 체득",
        "새 프로젝트 생성 시 동일한 규칙과 스킬을 복제 적용할 수 있는 템플릿 완성"
      ],
      stack: ["Orca", "Codex", "Antigravity", "Git Worktree", "GitHub CLI"],
      links: []
    }
  ],

  logs: [
    {
      id: "log-20261209-02",
      date: "2026-12-09",
      title: "개인 포트폴리오 & 데일리 작업 일지 웹사이트 1차 구축",
      category: "웹 개발",
      summary: "오늘부터 내가 하는 모든 일을 보기 좋게 남기기 위해 전용 프로젝트 폴더를 만들고 포트폴리오 웹사이트 MVP를 완성했습니다.",
      done: [
        "전용 프로젝트 폴더(projects/my-portfolio) 생성 및 ai-workspace-hub 공통 규칙(AGENTS.md) 적용",
        "대표 프로젝트 쇼케이스 + 데일리 타임라인 + 검색·카테고리 필터 + 다크/라이트 모드 구현",
        "데이터(portfolio-data.js)와 화면을 분리해 로컬 브라우저에서 즉시 실행되도록 설계",
        "매일 한 일을 쉽게 기록할 수 있는 전용 AI 스킬(add-work-log) 작성"
      ],
      learned: "데이터를 별도 JS 파일로 분리해두면 로컬 더블클릭 실행과 웹 무료 배포를 동시에 만족하면서도, AI가 안전하게 기록만 추가하기 훨씬 쉬워집니다.",
      next: "내 소개 문구와 프로필을 취향대로 다듬고, GitHub Pages로 무료 공개 배포해보기",
      tags: ["포트폴리오", "MVP", "HTML/CSS/JS", "Skill"],
      projectId: "proj-my-portfolio"
    },
    {
      id: "log-20261209-01",
      date: "2026-12-09",
      title: "통합 AI 작업 환경 인수인계 & 첫 Git Worktree 커밋 체험",
      category: "AI 환경",
      summary: "Antigravity에서 만든 공통 작업 허브를 Orca로 성공적으로 인수인계받고, GitHub 로그인부터 첫 Diff 확인·커밋까지 직접 실습했습니다.",
      done: [
        "Orca에서 AGENTS.md와 docs/STATUS.md를 읽어 맥락이 끊기지 않는 인수인계(Handoff) 확인",
        "Git 기본 사용자 정보 확인 및 GitHub CLI(gh auth login) 계정 연결 완료",
        "Worktree 브랜치에서 STATUS.md를 수정하고 Diff를 눈으로 검증한 뒤 첫 커밋(a1cd2d7) 실행",
        "전체 AI 작업 환경 구조·Worktree 흐름·5단계 로드맵을 시각 다이어그램으로 정리"
      ],
      learned: "Git Worktree를 쓰면 원본(main)을 안전하게 보존한 채 별도 작업실에서 자유롭게 실험하고, Diff로 검증한 뒤에만 합칠 수 있습니다.",
      next: "실전 프로젝트(포트폴리오 웹사이트)에 이 워크플로를 바로 적용하며 습관화하기",
      tags: ["Orca", "Git", "Worktree", "GitHub CLI", "Handoff"],
      projectId: "proj-ai-workspace-hub"
    }
  ]
};
