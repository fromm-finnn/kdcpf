// 개인 이력, 연구 성과, 프로젝트, 날짜별 블로그·작업 일지를 한곳에서 관리하는 데이터 파일입니다.
// 주의: 휴대폰 번호, 사내 미공개 수치/데이터 등 민감 정보는 넣지 않습니다.
// Orca/송이에게 "오늘 한 일 기록해줘"라고 요청하면 logs와 dailyArticles에 새 날짜 페이지가 자동 추가됩니다.

const sodaFigures = [
  {
    src: "assets/fig-soda-scenario.png",
    alt: "스마트홈의 마이크와 화자 위치를 기준으로 발화 방향과 소리 도래 방향을 표시한 장면",
    badge: "Fig. 1 · Scenario",
    title: "DOV & DOA 공간 음향 문제 정의",
    caption: "ICASSP 2026 SODA — 스마트홈 환경에서 화자가 바라보는 방향(DOV)과 소리 도래 방향(DOA)을 소수 마이크로 동시 추정"
  },
  {
    src: "assets/fig-soda-arch.png",
    alt: "다채널 음향 입력을 처리하는 공유 백본과 위치·방향 추정 헤드의 연결도",
    badge: "Fig. 2 · Architecture",
    title: "공유 CNN–LSTM–Attention & 듀얼 헤드 구조",
    caption: "ICASSP 2026 SODA — 2–4채널 입력, Channel Attention, Global/Local Context, Position-Conditioned DOV/DOA 헤드"
  }
];

const unlearningFigure = {
  src: "assets/fig-unlearning-tsne.png",
  alt: "NG, KL, SGU, TGU별로 보존 대상과 망각 대상 화자 임베딩의 분포를 비교한 t-SNE 산점도",
  badge: "Fig. 3 · t-SNE",
  title: "화자 임베딩 t-SNE 분포 비교 (NG·KL·SGU·TGU)",
  caption: "ICML 2025 — Remain 화자는 원본 클러스터를 유지(SIM-R 0.631)하면서 Forget 화자만 무작위 분포로 분산(SIM-F 0.169)"
};

const kslFigure = {
  src: "assets/fig-ksl-ui.png",
  alt: "한국수어 입력과 번역 결과를 표시하는 실시간 웹 화면의 익명화 도식",
  badge: "System UI",
  title: "한국수어 실시간 웹 번역 데모 화면",
  caption: "ResNet-101 + BiLSTM(99.3%) 모델을 ONNX · FastAPI · CUDA Docker로 서빙한 실시간 웹 인터페이스(익명화 도식)"
};

window.PORTFOLIO_DATA = {
  profile: {
    nameKo: "김동찬",
    nameEn: "Dongchan Kim",
    photo: "assets/profile-dongchan.jpg",
    handle: "fromm-finnn",
    role: "AI Researcher · Audio Processing, Multimodal AI & Machine Unlearning",
    affiliation: "IRIS Lab, 성균관대학교 전기컴퓨터공학과 석사",
    location: "Suwon, Republic of Korea",
    headline: "음성·멀티모달 AI 연구와\n실제 동작하는 구현을 잇습니다.",
    bio: "적은 채널로 화자의 방향과 소리의 도래 방향을 함께 추정하는 공간 음향 모델부터, Zero-Shot 음성 합성의 화자 프라이버시 보호(Machine Unlearning), 그리고 매일의 개발·자동화 실험까지 — 연구와 제작의 모든 과정을 투명하게 기록하는 개인 아카이브입니다.",
    startedAt: "2026-12-09",
    researchInterests: [
      "Audio & Spatial Speech Processing",
      "Machine Unlearning (TTS Privacy)",
      "Multimodal AI Systems",
      "Computer Vision & Anomaly Detection",
      "AI Agent Workflows"
    ],
    links: [
      { label: "GitHub", url: "https://github.com/fromm-finnn" },
      { label: "Unlearning Demo", url: "https://speechunlearn.github.io/" }
    ]
  },

  featuredFigures: [
    ...[...sodaFigures, unlearningFigure].map((figure) => ({ ...figure, href: "#/research", linkLabel: "연구 보기" })),
    { ...kslFigure, href: "#/project/proj-ksl", linkLabel: "프로젝트 보기" }
  ],

  publications: [
    {
      id: "pub-soda",
      year: "2026",
      month: "May 2026",
      venue: "ICASSP 2026",
      roleBadge: "제1저자",
      title: "SODA: A Unified Framework for Joint Estimation of Speaker Orientation and Direction of Arrival",
      authors: "Dongchan Kim, Jonguk Yoo, Kangseok Choi, Chang Woo Han, Hoon-Young Cho, Jong Hwan Ko",
      summary: "2–4채널 소수 마이크로 화자가 바라보는 방향(DOV)과 소리가 들어오는 방향(DOA)을 동시에 추정하는 통합 프레임워크. 3D 위치 기반 DOA 라벨 생성, 공유 CNN–LSTM–Attention 백본과 듀얼 태스크 헤드, 경량화(INT8 PTQ·프루닝) 검증을 주도했습니다.",
      contribution: "데이터 구축 및 DOA 라벨 생성 · 통합 모델 설계 · 경량화 및 정량 검증 주도",
      figures: sodaFigures,
      metrics: [
        { label: "동일 4ch Z-DOV 거리 오차", value: "0.43m → 0.13m", note: "재현 Soundr 대비 Single-task SODA" },
        { label: "공동 학습 DOV 오차 개선", value: "7.2° → 5.8°", note: "4ch 단일 과제 대비 멀티태스크 효과 (Table 1)" },
        { label: "공동 학습 DOA 오차 개선", value: "9.5° → 6.1°", note: "4ch 공동 추정 검증 결과 (Table 1)" }
      ],
      links: [
        { label: "ICASSP Program", url: "https://www.cmsworkshops.com/ICASSP2026/view_paper.php?PaperNum=17253&bare=1" }
      ],
      stack: ["PyTorch", "Spatial Audio", "CNN-LSTM-Attention", "INT8 PTQ"]
    },
    {
      id: "pub-unlearning",
      year: "2025",
      month: "Jul / Dec 2025",
      venue: "ICML 2025 · NeurIPS 2025 Workshop",
      roleBadge: "공저자",
      title: "Do Not Mimic My Voice: Speaker Identity Unlearning for Zero-Shot Text-to-Speech",
      authors: "Taesoo Kim, Jinju Kim, Dongchan Kim, Gyeong-Moon Park, Jong Hwan Ko",
      summary: "Zero-Shot 음성 합성 모델에서 특정 화자의 음성 복제만 선택적으로 억제하면서 나머지 화자의 합성 품질은 유지하는 화자 언러닝 연구. 문헌 조사와 Negative Gradient·KL-divergence 기준 방법 재현 및 trade-off 평가를 담당했습니다.",
      contribution: "문헌 조사 · Negative Gradient / KL-divergence 베이스라인 재현 및 trade-off 평가",
      figures: [unlearningFigure],
      metrics: [
        { label: "Forget 화자 유사도 (SIM-F)", value: "0.169", note: "LibriHeavy 10명 forget 팀 결과 (TGU, Table 1)" },
        { label: "Remain 화자 유사도 (SIM-R)", value: "0.631", note: "원본 0.649 대비 2.8% 수준만 변화 (팀 결과)" }
      ],
      links: [
        { label: "ICML / PMLR", url: "https://proceedings.mlr.press/v267/kim25l.html" },
        { label: "Author Demo", url: "https://speechunlearn.github.io/" },
        { label: "NeurIPS Workshop", url: "https://genprocc.github.io/" }
      ],
      stack: ["Zero-Shot TTS", "VoiceBox", "Machine Unlearning", "Evaluation"]
    },
    {
      id: "pub-traffic",
      year: "2025",
      month: "Jan 2025",
      venue: "IMCOM 2025",
      roleBadge: "공동 제1저자",
      title: "Spatiotemporal Traffic Analysis: Deep Hybrid Approach for Resource and Cyberattacks Prediction",
      authors: "Hyeonmin Lee*, Dongchan Kim*, Donggyu Beom*, Gyurin Byun, Van-Vi Vo, Hyunseung Choo",
      summary: "ConvLSTM의 시공간 표현과 Graph Attention Network(GAT)의 서비스 간 관계 표현을 결합해 네트워크 트래픽 예측과 이상 공격 유형 분류를 함께 수행한 하이브리드 모델 연구입니다.",
      contribution: "ConvLSTM + GAT 하이브리드 모델 연구 참여 및 IMCOM 2025 공동 제1저자",
      diagramKey: "traffic-hybrid",
      metrics: [
        { label: "CICIDS2018 Macro F1", value: "0.5008 → 0.5675", note: "ConvLSTM 대비 Hybrid 분류 성능 향상 (Table II)" },
        { label: "Weighted F1 / Forecast MAE", value: "0.8805 / 0.0597", note: "분류 개선(0.8417→0.8805)과 예측 오차(0.0506→0.0597) trade-off 확인" }
      ],
      links: [
        { label: "IEEE DOI", url: "https://doi.org/10.1109/IMCOM64595.2025.10857558" }
      ],
      stack: ["ConvLSTM", "GAT", "Focal Loss", "Spatiotemporal"]
    }
  ],

  patents: [
    {
      title: "음성 합성을 위한 학습 처리 장치 및 방법",
      inventors: "Jinju Kim, Dongchan Kim, Gyeong-Moon Park, Jong Hwan Ko",
      number: "KR 10-2026-0034387",
      status: "국내 출원 (2026)"
    }
  ],

  projects: [
    {
      id: "proj-my-portfolio",
      scope: "personal",
      scopeLabel: "개인 프로젝트",
      title: "개인 포트폴리오 & 날짜별 작업 블로그 아카이브",
      category: "웹 개발 · AI 워크플로",
      status: "운영 중",
      period: "2026.12 — 현재",
      organization: "Personal Project",
      summary: "연구 이력과 매일의 개발·자동화·창작 기록을 날짜별·프로젝트별 개별 페이지로 연동해 쌓아가는 정적 웹사이트입니다.",
      diagramKeys: ["ai-architecture"],
      highlights: [
        "서버 설치 없이 즉시 열리는 해시 라우팅 멀티 페이지 구조(홈 · 연구 · 프로젝트 상세 · 날짜별 블로그 · 이력)",
        "ui-ux-pro-max · taste-skill · impeccable 원칙 + Claude Code 학술지 리디자인 적용",
        "각 프로젝트 페이지와 날짜별 작업 일지가 양방향으로 자동 연결되며 Private GitHub(kdcpf)에 백업"
      ],
      stack: ["HTML5", "CSS3", "Vanilla JS", "Hash Routing", "Agent Skills", "Git"]
    },
    {
      id: "proj-ai-workspace-hub",
      scope: "personal",
      scopeLabel: "개인 프로젝트",
      title: "통합 AI 작업 환경 허브 (ai-workspace-hub)",
      category: "AI 워크플로",
      status: "운영 중",
      period: "2026.12 — 현재",
      organization: "Personal Project",
      summary: "Orca 관제탑 아래에서 Claude Code, Codex, Antigravity와 전담 매니저 봇(송이)을 공통 규칙(AGENTS.md)과 인수인계 문서(STATUS.md), 전역 스킬, MCP 4종으로 통합 운영하는 개인 AI-Native 작업 허브입니다.",
      diagramKeys: ["ai-architecture", "three-zone-cleanup"],
      highlights: [
        "Orca 병렬 오케스트레이션 검증(Codex + Claude Code 동시 협업) 및 충돌 방지 규칙 정립",
        "전역 스킬 4종(orchestration · baoyu-youtube-transcript · init-project · file-organizer)과 MCP 4종(GitHub · Google Drive · Notion · Figma) 연동",
        "사람+AI 공용 3구역 폴더 아키텍처(projects · Documents/Archive · Downloads) 및 WORKSPACE_MAP.md 구축"
      ],
      stack: ["Orca", "Claude Code", "Codex", "Antigravity", "MCP", "Git Worktree"]
    },
    {
      id: "proj-srpg",
      scope: "personal",
      scopeLabel: "개인 프로젝트",
      title: "SRPG 인디 게임 프로토타입 (srpg)",
      category: "게임 · 창작",
      status: "진행 중",
      period: "2026.12 — 현재",
      organization: "Personal Project",
      summary: "AI 에이전트와 협업해 제작 중인 3D 피규어·카드·캠프·RPG 스탯 기반 인디 전략 게임 프로젝트입니다.",
      highlights: [
        "카드·피규어 물리 흔들림(dangle physics), RPG·의상 스탯, 캠프 확장 및 핸드북 UI 구현",
        "전용 projects/srpg 워크스페이스로 이관 완료(Git 히스토리 및 AGENTS.md 보존)",
        "향후 Orca Worktree 기반으로 기능·아트·밸런스 병렬 개발 예정"
      ],
      stack: ["Game Dev", "Pixel & 3D Assets", "AGENTS.md", "Git"]
    },
    {
      id: "proj-ksl",
      scope: "academic",
      scopeLabel: "대학 · 산학",
      title: "한국수어(KSL) 실시간 인식 및 GPU 웹 서빙",
      category: "컴퓨터 비전 · 배포",
      status: "최우수작품상",
      period: "2023.09 — 2024.01",
      organization: "성균관대학교 종합설계프로젝트 (4인 팀)",
      summary: "단어형 한국수어 9개 클래스를 분류하고 실시간 웹 데모로 서빙한 엔드투엔드 시스템. 영상 데이터셋 구축·증강 실험과 ONNX 변환·GPU 서빙 파이프라인을 담당했습니다.",
      figures: [kslFigure],
      highlights: [
        "프레임별 CNN/ResNet 특징 추출 → BiLSTM 시퀀스 모델링 (증강 ResNet-101 테스트 정확도 99.3%)",
        "MATLAB 모델을 ONNX로 변환 후 FastAPI · CUDA · NVIDIA Docker로 GPU 서빙 구축",
        "모델 추론 시간 0.12s(CPU) → 0.005s(GPU)로 약 24배 단축 (추론 구간 기준)"
      ],
      stack: ["ResNet", "BiLSTM", "ONNX", "FastAPI", "CUDA", "Docker"]
    },
    {
      id: "proj-industry-research",
      scope: "academic",
      scopeLabel: "대학 · 산학",
      title: "산학 협력 응용 AI 연구 (음성·비전·시계열)",
      category: "산학 연구",
      status: "연구 수행",
      period: "2022.03 — 2026.08",
      organization: "성균관대학교 IRIS Lab · 산학 프로젝트 다수",
      summary: "기업 협력 과제를 통해 실제 산업 환경의 제약 조건을 다루는 음성 위변조 탐지, 결함 검사·합성, 혼합형 시계열 이상 탐지, 무인결제 상품 인식 파이프라인 연구를 수행했습니다. (보안상 사내 미공개 데이터·수치는 제외)",
      highlights: [
        "Speech Deepfake Detection (2025.08–2026.08): 상용·오픈소스 TTS 기반 평가 데이터셋 설계 및 탐지 모델 비교 분석",
        "Industrial Anomaly Detection & Synthesis (2023.09–2026.08): 검사 영역(ROI)·결함 검출 파이프라인 기여 및 결함 데이터 보완용 합성 연구",
        "Mixed-Type Time-Series Anomaly Detection (2026.04–2026.08): 연속형·이진·범주형 혼합 시계열의 유형별 이상 스코어링 설계",
        "AI Scanner for Unmanned Retail (2022.03–2023.05): 다중 카메라 상품 분리(OpenCV·Mask R-CNN 대안 평가) 및 분류 결과 앙상블"
      ],
      stack: ["Speech Deepfake", "Anomaly Detection", "Time-Series", "OpenCV", "PyTorch"]
    }
  ],

  cv: {
    education: [
      {
        degree: "전기컴퓨터공학과 석사 (M.S.)",
        school: "성균관대학교 (Sungkyunkwan University)",
        period: "2024.09 — 2026.08",
        detail: "IRIS Lab · 지도교수 고종환 · GPA 4.07 / 4.5"
      },
      {
        degree: "전자전기공학부 학사 (B.S.)",
        school: "성균관대학교 (Sungkyunkwan University)",
        period: "2017.03 — 2024.08",
        detail: "최우등 졸업 (Summa Cum Laude) · 전체 4.18 / 4.5 · 전공 4.29 / 4.5"
      }
    ],
    awards: [
      { title: "대학원 전액 장학금 (Full Academic Scholarship)", org: "성균관대학교 전기컴퓨터공학과", period: "2024.09 — 2026.08" },
      { title: "BK21 장학금 (BK Scholarship)", org: "성균관대학교", period: "2024.09 · 2025.09 · 2026.03" },
      { title: "졸업작품 최우수작품상 (Best Graduation Project Award)", org: "성균관대학교 전자전기공학부", period: "2023.12" },
      { title: "성적우수장학금 3회 & Dean's List 3회", org: "성균관대학교 전자전기공학부", period: "2020 — 2023" }
    ],
    experience: [
      { role: "Teaching Assistant (조교)", org: "성균관대학교", period: "2024.09 — 2026.08", detail: "자료구조와 알고리즘 · 회로이론 2 · 머신러닝 입문 · 운영체제 입문 (4학기)" },
      { role: "수학 강사 (Mathematics Instructor)", org: "Youngjae Study Academy", period: "2022.08 — 2024.08", detail: "수학 개념 강의 및 문제 해결 지도" }
    ]
  },

  // 날짜별 대표 블로그 아티클 (날짜별 개별 페이지 #/day/YYYY-MM-DD 상단에 다이어그램과 함께 표시)
  dailyArticles: {
    "2026-12-09": {
      title: "하루 만에 구축한 나만의 통합 AI 작업실 — Orca · 3대장 오케스트레이션 · 3구역 폴더 대통합",
      lead: "여러 AI 도구를 따로 쓰며 맥락이 끊기던 문제를 해결하고, 사람과 에이전트 모두가 0.5초 만에 일할 수 있는 AI-Native 작업 환경·포트폴리오·202 GB 디스크 정리를 하루 만에 완성했습니다.",
      kpis: [
        { label: "연동 AI 에이전트", value: "3대장 + 송이 봇" },
        { label: "연결된 MCP", value: "4종 (GitHub · Drive · Notion · Figma)" },
        { label: "C드라이브 확보", value: "+201.9 GB (113 → 315 GB)" },
        { label: "Downloads 루트", value: "68개 → 0개" }
      ],
      diagrams: ["ai-architecture", "three-zone-cleanup"],
      insights: [
        {
          title: "직접 오케스트레이션 툴을 짜지 말고 Orca를 쓰자",
          body: "수천 개 파일로 수제 큐를 만들던 실험보다 Orca + AGENTS.md / STATUS.md 2장 조합이 훨씬 강력하고 유지보수가 깔끔합니다."
        },
        {
          title: "에이전트 속도의 핵심은 지도 파일(WORKSPACE_MAP · INDEX)",
          body: "AI가 느려지는 이유는 디스크 속도가 아니라 폴더를 헤매는 시간입니다. 각 허브에 안내판 1장을 두면 즉시 정확한 파일로 직행합니다."
        },
        {
          title: "구독 요금제는 실제 병목이 생기는 메인 1개만",
          body: "처음부터 3개 다 최대로 올리지 말고 1~2주 실전 운영 뒤 사용량 바에서 진짜 한도에 닿는 메인 1개만 업그레이드하는 게 현명합니다."
        },
        {
          title: "Yolo 모드일수록 문서 안전장치가 필수",
          body: "휴지통 이동, undo_log.json 기록, 민감 증빙 격리(04_면접_증빙_비공개) 규칙을 AGENTS.md에 박아두면 빠르고 안전합니다."
        }
      ]
    }
  },

  logs: [
    {
      id: "log-20261209-04",
      date: "2026-12-09",
      title: "Orca 3대장 오케스트레이션 · 송이 봇 · MCP 4종 & PC +202 GB 대통합",
      category: "AI 환경",
      projectIds: ["proj-ai-workspace-hub", "proj-my-portfolio", "proj-srpg"],
      summary: "Claude Code·Codex·Antigravity 병렬 오케스트레이션과 전담 매니저 봇(송이), MCP 4종 연결을 완료하고, 로컬 PC를 사람+AI 공용 3구역 구조로 대통합하며 C드라이브 201.9 GB를 확보했습니다.",
      done: [
        "전역 스킬 3종 구축: baoyu-youtube-transcript(유튜브 5편 분석), init-project(새 프로젝트 3초 생성기), file-organizer",
        "첫 Orca 병렬 오케스트레이션 성공(Codex 구성 점검 + Claude 설계 동시 실행) 및 개선안 AGENTS.md 반영",
        "전담 매니저 봇 '송이'(Claude Opus 5.5 + 커스텀 토끼 아바타) 생성 및 MCP 4종(GitHub·Google Drive·Notion·Figma) 연동",
        "로컬 PC 3구역 AI-Native 대통합(projects/career-hub·creative-hub·my-portfolio·srpg + Documents/Archive + Downloads 루트 0개) 및 C드라이브 +201.9 GB 확보",
        "포트폴리오를 날짜별·프로젝트별 개별 페이지 구조로 업그레이드하고 오늘의 블로그 포스팅 작성"
      ],
      learned: "에이전트의 체감 속도는 디스크 속도가 아니라 '폴더를 헤매지 않는 구조(WORKSPACE_MAP.md + INDEX.md)'에서 나오며, 직접 오케스트레이션 툴을 짜기보다 Orca + 공통 규칙 2장 조합이 압도적으로 효율적입니다.",
      next: "송이 봇에 WORKSPACE_MAP을 기억시키고, 매일 작업 내용을 다이어그램과 함께 날짜별 페이지로 꾸준히 누적하기",
      tags: ["Orca", "Orchestration", "MCP", "Bot", "Workspace", "Cleanup"]
    },
    {
      id: "log-20261209-03",
      date: "2026-12-09",
      title: "실제 이력·논문 정리 및 UI/UX 디자인 스킬 3종 적용 리디자인",
      category: "웹 개발",
      projectIds: ["proj-my-portfolio"],
      summary: "CV와 연구 포트폴리오 근거 문서를 바탕으로 공개 안전한 이력을 정제해 반영하고, ui-ux-pro-max · taste-skill · impeccable 3종의 디자인 원칙으로 화면을 전면 고도화했습니다.",
      done: [
        "CV 및 SOURCE_INVENTORY 근거 검증: ICASSP 2026 · ICML 2025 · IMCOM 2025 논문과 특허 출원, 학력·수상·조교 경력 정리",
        "보안 안전장치 준수: 휴대폰 번호와 산학 과제 미공개 수치·데이터는 제외하고 공개 검증 수치와 역할만 정직하게 기재",
        "프로젝트에 ui-ux-pro-max, design-taste-frontend(taste-skill), impeccable 3개 스킬 설치 및 Claude Code 학술지 리디자인 적용",
        "Before/After 좌우 스플릿 비교 후 main 브랜치 병합 및 비공개 저장소(kdcpf) 백업"
      ],
      learned: "좋은 UI는 요소를 더 붙이는 게 아니라, 뻔한 장식(키커 라벨, 과한 그림자, 이모지 아이콘)을 걷어내고 콘텐츠의 위계와 타이포그래피 대비를 또렷하게 세우는 데서 나옵니다.",
      next: "날짜별·프로젝트별 개별 페이지 라우팅으로 업그레이드해 매일 쉽게 열어보는 블로그 아카이브로 발전시키기",
      tags: ["UI/UX", "이력정리", "ICASSP", "ICML", "Design System"]
    },
    {
      id: "log-20261209-02",
      date: "2026-12-09",
      title: "개인 포트폴리오 & 데일리 작업 일지 웹사이트 1차 구축",
      category: "웹 개발",
      projectIds: ["proj-my-portfolio"],
      summary: "오늘부터 내가 하는 모든 일을 보기 좋게 남기기 위해 전용 프로젝트 폴더를 만들고 포트폴리오 웹사이트 MVP를 완성했습니다.",
      done: [
        "전용 프로젝트 폴더(projects/my-portfolio) 생성 및 ai-workspace-hub 공통 규칙(AGENTS.md) 적용",
        "데이터(portfolio-data.js)와 화면을 분리해 로컬 브라우저에서 즉시 실행되도록 설계",
        "매일 한 일을 말 한마디로 기록할 수 있는 전용 AI 스킬(add-work-log) 작성 및 Git 첫 커밋"
      ],
      learned: "데이터를 별도 JS 파일로 분리해두면 로컬 더블클릭 실행과 웹 무료 배포를 동시에 만족하면서도, AI가 안전하게 기록만 추가하기 훨씬 쉬워집니다.",
      next: "실제 이력 반영 및 디자인 고도화 진행",
      tags: ["포트폴리오", "MVP", "HTML/CSS/JS", "Skill"]
    },
    {
      id: "log-20261209-01",
      date: "2026-12-09",
      title: "통합 AI 작업 환경 인수인계 & 첫 Git Worktree 커밋 체험",
      category: "AI 환경",
      projectIds: ["proj-ai-workspace-hub"],
      summary: "Antigravity에서 만든 공통 작업 허브를 Orca로 성공적으로 인수인계받고, GitHub 로그인부터 첫 Diff 확인·커밋까지 직접 실습했습니다.",
      done: [
        "Orca에서 AGENTS.md와 docs/STATUS.md를 읽어 맥락이 끊기지 않는 인수인계(Handoff) 확인",
        "Git 기본 사용자 정보 확인 및 GitHub CLI(gh auth login) 계정 연결 완료",
        "Worktree 브랜치에서 STATUS.md를 수정하고 Diff를 눈으로 검증한 뒤 첫 커밋(a1cd2d7) 실행",
        "전체 AI 작업 환경 구조·Worktree 흐름·5단계 로드맵을 인터랙티브 다이어그램으로 시각화"
      ],
      learned: "Git Worktree를 쓰면 원본(main)을 안전하게 보존한 채 별도 작업실에서 자유롭게 실험하고, Diff로 검증한 뒤에만 합칠 수 있습니다.",
      next: "실전 프로젝트(포트폴리오 웹사이트)에 이 워크플로를 바로 적용하며 습관화하기",
      tags: ["Orca", "Git", "Worktree", "GitHub CLI", "Handoff"]
    }
  ]
};
