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

const sodaCompressionFigure = {
  src: "assets/fig-soda-compression.png",
  alt: "SODA 모델의 단계별 온디바이스 경량화(139 MB에서 4 MB)와 4채널 INT8 오차 검증 도식",
  badge: "Fig. 3 · Compression",
  title: "단계별 온디바이스 경량화 (139 MB → 4 MB)",
  caption: "DS · LLC · CR · INT8 PTQ 단계별 경량화로 3.8M 파라미터(~97% 절감) 달성 및 4채널 Soundr 대비 거리 63%·방향 79% 오차 절감"
};

const unlearningFigures = [
  {
    src: "assets/fig-unlearning-concept.png",
    alt: "Guided Unlearning으로 특정 화자의 복제만 억제하고 나머지 화자 합성 품질을 유지하는 개념도",
    badge: "Concept · Guided Unlearning",
    title: "Guided Unlearning 화자 신원 선택적 제거",
    caption: "ICML 2025 — Forget 요청 화자 입력 시 무작위 화자 음색으로 유도하고 Remain 화자의 음색 품질은 보존"
  },
  {
    src: "assets/fig-unlearning-tsne.png",
    alt: "NG, KL, SGU, TGU별로 보존 대상과 망각 대상 화자 임베딩의 분포를 비교한 t-SNE 산점도",
    badge: "Fig. 3 · t-SNE",
    title: "화자 임베딩 t-SNE 분포 비교 (NG·KL·SGU·TGU)",
    caption: "ICML 2025 — Remain 화자는 원본 클러스터를 유지(SIM-R 0.631)하면서 Forget 화자만 무작위 분포로 분산(SIM-F 0.169)"
  }
];

const trafficFigure = {
  src: "assets/fig-traffic-arch.png",
  alt: "패킷 그리드 이미지의 ConvLSTM과 프로토콜·포트 그래프의 GAT를 결합해 트래픽과 공격을 예측하는 아키텍처",
  badge: "Architecture · Hybrid",
  title: "ConvLSTM + GAT 시공간 트래픽 융합 구조",
  caption: "IMCOM 2025 — 패킷 시공간 패턴(ConvLSTM)과 서비스·포트 관계(GAT)를 결합해 공격 유형 분류 성능 개선"
};

const kslFigure = {
  src: "assets/fig-ksl-system.png",
  alt: "한국수어 9개 단어 영상 증강, ResNet+BiLSTM 모델 비교, ONNX·CUDA Docker 24배 GPU 가속 파이프라인 도식",
  badge: "System & Benchmark",
  title: "한국수어(KSL) End-to-End 인식 & GPU 서빙 파이프라인",
  caption: "7종 동영상 증강 · ResNet-18/101 + BiLSTM 정확도 비교(98.1% / 99.3%) 및 ONNX · NVIDIA-Docker GPU 24배 가속(120ms → 5ms)"
};

const song2Figures = [
  {
    src: "assets/fig-song2-demo.png",
    alt: "SONG2 개인화 멀티모달 캐릭터 AI의 실제 대화, 감정 표정 전환 및 음성 재생 화면",
    badge: "SONG2 · Live UI",
    title: "SONG2 대화 · 감정 표정 · 음성 재생 화면",
    caption: "Gemini LLM 구조화 출력과 6종 감정 표현, Qwen3-TTS 개인화 참조 음성 합성을 결합한 순차 응답 UI"
  },
  {
    src: "assets/fig-song2-arch.png",
    alt: "SONG2의 Gemini 구조화 출력, 6종 표정 전환, Qwen3-TTS 개인화 음성 합성 및 14.2% 지연 단축 아키텍처",
    badge: "SONG2 · Architecture",
    title: "멀티모달 순차 응답 아키텍처 & TTS 지연 최적화",
    caption: "텍스트·표정 우선 표시(3.08초) + 동의 기반 참조 음성 검수 및 로컬 TTS 처리 시간 14.2% 단축(18.05s → 15.49s)"
  }
];

const deepfakeFigure = {
  src: "assets/fig-deepfake-moe.png",
  alt: "Wav2Vec SSL, AASIST 그래프 인코더, Self-Routed Unsupervised MoE 및 3단계 Seen/Unseen 평가 설계 도식",
  badge: "Architecture · MoE",
  title: "SSL + AASIST + Bonafide-Centric MoE 탐지 구조",
  caption: "Wav2Vec 2.0 + AASIST + Self-Routed MoE 아키텍처 및 ASVspoof(Seen) · DFADD(Open-set) · 상용 LLM TTS(Closed-set) 3단계 평가 설계"
};

const timeseriesFigure = {
  src: "assets/fig-timeseries-chronos.png",
  alt: "연속형·이진·범주형 혼합 다변량 시계열을 동결된 Chronos-2 백본으로 이상 탐지하는 파이프라인 도식",
  badge: "Pipeline · Zero-Retraining",
  title: "Chronos-2 기반 혼합형 다변량 시계열 이상 탐지 구조",
  caption: "백본 재학습 없이 채널별 보정 · 변수 유형별 스코어링 · 안정적 Score Fusion으로 혼합형 다변량 시계열 이상 탐지"
};

const industrialAdFigure = {
  src: "assets/fig-industrial-ad.png",
  alt: "YOLO 검사 영역 탐지, CRAD 결함 검출 및 정상·결함 특징 결합 이상 이미지 합성 이중 트랙 도식",
  badge: "Dual-Track Pipeline",
  title: "YOLO·CRAD 산업 결함 검출 & 이상 이미지 합성 구조",
  caption: "검사 영역(ROI) 탐지 → 메모리 기반 결함 판정(CRAD) 파이프라인과 희소 결함 보완용 특징 결합 이미지 합성 연구"
};

const aiScannerFigure = {
  src: "assets/fig-ai-scanner.png",
  alt: "3시점 카메라 입력, OpenCV 차영상·형태학 자동 크롭 및 3개 카메라 분류기 앙상블 무인결제 상품 인식 도식",
  badge: "Multi-View Pipeline",
  title: "다중 시점 무인결제 상품 분리 & 3-View 앙상블 구조",
  caption: "L/R/T 3시점 카메라 입력 → OpenCV 차영상·형태학 자동 크롭(Detectron2/Mask R-CNN 비교) → 카메라별 분류기 앙상블"
};

const authFlowFigures = [
  {
    src: "assets/fig-authflow-home.png",
    alt: "AUTH FLOW 비대면 신분증 촬영 인증 UX 데모 시작 화면",
    badge: "AUTH FLOW · Customer UX",
    title: "비대면 촬영 품질 점검 · 재촬영 안내 고객 데모",
    caption: "브라우저 Canvas 2D 기반 실시간 촬영 품질 진단, 원인별 행동 안내 및 반복 실패 시 대체 인증 경로 제공"
  },
  {
    src: "assets/fig-authflow-ops.png",
    alt: "AUTH FLOW 인증 퍼널, 촬영 실패 원인 및 운영 지표를 집계하는 Operations 대시보드 화면",
    badge: "AUTH FLOW · Operations",
    title: "인증 퍼널 · 실패 원인 분석 Operations 대시보드",
    caption: "가상 운영 데이터와 테스트 이벤트를 분리 집계해 최초 품질 통과율, 평균 재시도, 실패 원인을 추적"
  }
];

const workspaceHubFigure = {
  src: "assets/art-workspace-hub.jpg",
  alt: "중앙 코어를 중심으로 세 개의 에이전트 노드가 연결된 통합 AI 작업 환경 아키텍처 아트",
  badge: "Architecture Art",
  title: "멀티 에이전트 관제 허브 비주얼 아키텍처",
  caption: "Orca 관제탑 아래에서 Claude Code · Codex · Antigravity가 공통 규칙과 MCP로 협업하는 구조"
};

const portfolioArtFigure = {
  src: "assets/art-hero-acoustic.jpg",
  alt: "순백 배경 위 딥 네이비 음향 파동 조각과 정밀 센서 배열을 표현한 에디토리얼 3D 아트워크",
  badge: "Editorial Art",
  title: "Spatial Acoustics & Minimal Archive 키 비주얼",
  caption: "음성·공간 음향 연구와 매일의 엔지니어링 기록을 화이트·네이비 에디토리얼 미감으로 엮은 대표 아트워크"
};

const axMonitorFigure = {
  src: "assets/fig-ax-monitor-flow.png",
  alt: "AX Monitor 구조도. 1분마다 자원과 토큰 사용량을 수집해 업무를 분류하고 비효율 후보를 표시합니다. 자동 문맥 연동은 비교 후 일시 정지했습니다.",
  badge: "시스템 구조",
  title: "로컬 자원 관측과 자동 문맥 전달",
  caption: "자원 수집은 계속하고, 네 조건의 실험에 사용한 자동 문맥과 외부 연동은 정지했습니다."
};
// 공개 도판은 시스템 구조도와 통제한 문맥 관리 실험을 사용합니다.
const axComparisonFigure = {
  src: "assets/fig-ax-comparison.png",
  alt: "4개 환경에서 같은 과제 5개를 수행한 비교 표. 환경별 전체 토큰, 새로 처리한 입력과 출력, 기본 대비 변화율, 경과 시간, 모델 호출, 도구 실패 횟수가 보입니다.",
  badge: "4조건 비교 실험",
  title: "문맥 관리 방식 4조건 비교",
  caption: "환경마다 과제 5개를 한 번씩 수행한 단일 실측입니다. 캐시와 도구 재시도의 영향이 섞여 있어 절감 효과로 단정하지 않습니다."
};
const axMonitorFigures = [
  axComparisonFigure,
  axMonitorFigure
];

const axExperiments = {
  source: "근거 · AX Guard v1.1 단위 테스트와 동일 48시간 기록 재평가, AX Monitor 일일 자원 관측 보고서.",
  methods: [
    ["반복 조회", "중복 호출이 3회 이하이고 사용자 입력이 최근 60초 이내이거나 서로 다른 대상을 병렬 조회하면 우선순위를 낮췄습니다."],
    ["문맥 재압축", "60분 이내 급속 재압축은 즉시 검토합니다. 장기 세션의 반복 경보에는 24시간 간격을 적용했습니다."],
    ["판정 피드백", "경보를 비효율·정상·판단 보류로 라벨링하고 집계를 확인할 수 있습니다. 당시 수동 분류 표본은 1건입니다."]
  ],
  charts: [{
    title: "일일 관측 시점의 GPU 보드 전력 평균", unit: " W", max: 200,
    views: [{
      context: "12월 18~21일 매일 한국 시각 22:02경 약 35초 동안 10회씩 측정했습니다. 단일 PC의 RTX 3060 Ti 보드 전력이며, 하루 평균과 PC 전체 전력은 측정 범위 밖입니다.",
      rows: [
        ["12월 18일", 24.07, "표본 최고 63.44 W. 같은 표본의 CPU 사용률 평균 9.61%."],
        ["12월 19일", 178.84, "표본 최고 180.63 W."],
        ["12월 20일", 56.14, "표본 최고 149.74 W."],
        ["12월 21일", 161.43, "표본 최고 164.73 W. 같은 표본의 CPU 사용률 평균 19.74%."]
      ]
    }]
  }]
};

// 집계값만 수록합니다. 방향 분포의 세 구간은 서로 겹치지 않습니다.
function soundrErrorRows(strata) {
  const labels = ["0–30° 정면", "30–60° 비스듬", "60–120° 측면", "120–180° 후면"];
  const counts = [107, 360, 639, 492];
  return strata.map(([mean, within20, over90], i) => [
    labels[i], over90,
    `표본 ${counts[i]}개 · 평균 ${mean.toFixed(2)}° · ≤20° ${within20.toFixed(2)}% · 20° 초과 90° 미만 ${(100 - within20 - over90).toFixed(2)}% · ≥90° ${over90.toFixed(2)}%.`,
    "≥90°", [within20, 100 - within20 - over90, over90]
  ]);
}

const soundrExperiments = {
  source: "근거 · Soundr V43–V81 비교표, V82 학습·검산 보고서, V83–V88 원음 평가, V102 실속도 출력, V112·V116·V130C 시험 점수와 녹음별 짝 비교. 방향 분포와 통제 짝은 V43·V44 집계입니다.",
  methods: [
    ["V10", "기존 기준선. 채널 쌍의 신호 일관성(코히어런스)과 앞선 2초를 교체하는 훈련 증강."],
    ["V43 E1 → E2", "로그 크기·위상·채널 간 위상차로 발화 방향(DOV)을 학습하고, E2에서 도래 방향(DOA) 공동 학습을 추가."],
    ["V43 E3", "E2에 구면 방향과 개별 각도에 대한 손실을 함께 적용."],
    ["V44 H1 → H2", "H1은 V10의 코히어런스와 과거 교체를 도입. H2는 다채널 잔향 억제(WPE)와 직진음 대 잔향 비율을 추가."],
    ["V44 H3", "H2에 라벨 없는 과거 구간으로 입력의 기준점을 보정하는 단계 추가."],
    ["V45 R1 → R3+Track", "예측 도래 방향 기준 좌표와 빔포밍을 사용했습니다. 빔포밍은 여러 마이크 신호를 합쳐 특정 방향을 강조하는 방법입니다. 음소 특징과 방 음향 증강을 더하고, 이미 수신한 음성만으로 방향을 추적했습니다."],
    ["V46 M3 · 보조 결합", "64개 가상 방의 반사음으로 학습하고 과거 관측을 반영하는 추적기를 비교했습니다. 별도로 개발 검증에서 고정한 복수 모델의 결합도 평가했습니다."],
    ["V47 L3 · 보조 결합", "개발용 방 3곳을 한 곳씩 빼고 학습했습니다. 남겨 둔 방의 예측으로 추적기를 학습해, 개발에 본 방과 새 방에서 방법을 각각 비교했습니다."],
    ["V48 → V49", "4채널 음성만 입력해 연속 녹음에서 0.5초마다 방향을 갱신했습니다. 0.1초 간격 출력은 직전 추정치를 유지합니다. 모델과 가중치는 개발 검증에서 고정했습니다."],
    ["V50 → V81", "다른 배열의 특징 전이와 반사음·좌우 구분 모델을 검증했습니다. V49는 초기 기준, V60의 고정 40:60 결합은 비교 후보입니다."],
    ["V82", "같은 크기에서 가중치 이식과 음향 지식으로 초기 가중치를 설계하는 방식(WSP)을 세 초기값으로 비교했습니다."],
    ["V83 → V88", "좌우를 바꾼 음향의 예측을 결합하고, V86에서 0.1초마다 새 추정이 가능하도록 가속했습니다. V88은 기존 가중치를 이식한 대형 공간 모델을 추가한 데모 기본 경로입니다."],
    ["V112 · V116 · V130C", "복수 대형 모델, 반사음 보정, 화자 분리 학습을 각각 조합해 고정 시험에서 비교했습니다. V116과 V130C는 기존 출력의 방향을 결합해 시험을 채점했습니다."]
  ],
  charts: [
    {
      title: "후속 후보 · 4채널 평균 3차원 발화 방향 오차 ↓", selector: "평가 환경", unit: "°", max: 60, goal: 20,
      views: [
        {
          label: "새 방 B · 1,598구간",
          context: "훈련에 없던 한 방의 두 화자, 녹음 4개를 반복 사용한 고정 시험입니다. 같은 구간의 전체 3차원 각도 오차를 비교했습니다. 20°는 목표입니다.",
          rows: [
            ["V49", 37.20, "초기 음향 단독 기준."],
            ["V60 고정 결합", 37.00, "녹음 단위 짝 차이의 95% 구간 −0.95°~+0.98°."],
            ["V83", 36.37, "좌우를 바꾼 음향의 예측을 결합. 90° 이상 91건."],
            ["V88", 35.91, "90° 이상 92건, 20° 이내 499건. 평균 도래 방향 오차는 5.27°.", "데모 기본"],
            ["V112", 35.66, "V88 대비 95% 구간 −0.63°~+0.02°. 90° 이상 82건, 20° 이내 490건."],
            ["V116", 35.82, "저장한 시험 출력으로 채점. V112보다 새 방 오차가 높았습니다."],
            ["V130C", 36.30, "V88 대비 95% 구간 −0.75°~+1.43°. 90° 이상 88건, 20° 이내 485건."]
          ]
        },
        {
          label: "기존 방 A · 1,461구간",
          context: "훈련에 사용된 방 환경에서 별도로 녹음한 고정 시험 4개입니다. 20°를 목표로, 같은 구간의 전체 3차원 각도 오차를 비교했습니다.",
          rows: [
            ["V49", 26.56, "초기 음향 단독 기준."],
            ["V60 고정 결합", 24.21, "초기 기준 대비 평균 2.35° 감소."],
            ["V83", 24.50, "90° 이상 22건."],
            ["V88", 24.10, "90° 이상 24건, 20° 이내 757건. 평균 도래 방향 오차는 3.09°.", "데모 기본"],
            ["V112", 23.94, "V88 대비 95% 구간 −0.40°~+0.03°."],
            ["V116", 23.54, "저장한 시험 출력으로 채점. 90° 이상 17건."],
            ["V130C", 22.95, "V88 대비 95% 구간 −1.73°~−0.64°. 90° 이상 15건, 20° 이내 793건."]
          ]
        }
      ]
    },
    {
      title: "V88 · 실제 속도 WAV 재생의 출력 지연", unit: " ms", max: 100,
      views: [{
        context: "48kHz 4채널 float32 녹음 8개, 약 126분 40초를 0.1초 간격으로 재생했습니다. 준비 이후 입력 도착부터 로컬 JSON이 기록되기까지 측정했습니다. 마이크 장치와 화면 표시 지연은 포함하지 않습니다.",
        rows: [
          ["중앙값", 72.58, "새 추정 76,003회의 절반이 이 시간 안에 발행됐습니다."],
          ["95백분위", 73.81, "전체 새 추정의 95%가 이 시간 안에 발행됐습니다."],
          ["99백분위", 75.85, "최댓값 84.08ms. 100ms 초과와 누락은 0회였습니다."]
        ]
      }]
    },
    {
      title: "V82 · 약 1,000만 가중치 공간 모델과 초기화", selector: "평가 환경", unit: "°", max: 60,
      views: [
        ["새 방 B · 1,598구간", 37.20, 36.84, 36.53],
        ["기존 방 A · 1,461구간", 26.56, 25.98, 26.10]
      ].map(([label, baseline, transferred, programmed]) => ({
        label,
        context: "기존 V49 결합에서 공간 모델만 교체하는 같은 시험입니다. 이식과 이식+WSP는 각각 세 초기값의 방향을 합쳤습니다.",
        rows: [
          ["V49", baseline, "원래 공간 모델을 쓴 비교 기준."],
          ["Large 이식", transferred, "기존 가중치를 이식한 공간 모델만 대입."],
          ["Large 이식 + WSP", programmed, "초기 가중치 설계 효과는 기존 방과 새 방에서 엇갈려 교체를 보류했습니다."]
        ]
      }))
    },
    {
      title: "4채널 음향 단독 · 평균 3차원 발화 방향 오차 ↓", selector: "평가 환경", unit: "°", max: 60, goal: 20,
      views: [
        {
          label: "새 방 B · 1,598개",
          context: "학습에서 제외한 방의 고정 시험입니다. 연속 음향을 먼저 추론한 뒤 같은 1,598개 평가 창에서 채점했습니다. 20°는 평균 오차 목표입니다.",
          rows: [
            ["V48", 39.58, "4채널 음향 단독 비교 기준."],
            ["V49", 37.20, "V48 대비 −2.38°. 녹음 묶음별 차이의 95% 구간은 −3.17°~−1.79°입니다. 도래 방향(DOA)은 별도 평균 5.41°입니다.", "기준 모델"],
            ["V53", 38.52, "직접음과 반사음의 시간차를 활용한 후보. V49보다 새 방 오차가 1.32° 높았습니다.", "비교 후보"],
            ["V60 고정 결합", 37.00, "V49 대비 −0.20°. 녹음 묶음별 차이의 95% 구간이 −0.95°~+0.98°로, 새 방 개선 여부는 불확실합니다.", "비교 후보"]
          ]
        },
        {
          label: "기존 방 A · 1,461개",
          context: "훈련에 포함된 방 환경의 별도 시험 녹음입니다. 같은 1,461개 평가 창에서 전체 평균을 냈습니다. 20°는 평균 오차 목표입니다.",
          rows: [
            ["V48", 28.30, "4채널 음향 단독 비교 기준."],
            ["V49", 26.56, "V48 대비 −1.74°. 녹음 묶음별 차이의 95% 구간은 −3.42°~−0.48°입니다. 도래 방향(DOA)은 별도 평균 3.23°입니다.", "기준 모델"],
            ["V53", 23.71, "V49 대비 −2.85°. 새 방에서는 오차가 증가했습니다.", "비교 후보"],
            ["V60 고정 결합", 24.21, "V49 대비 −2.35°. 녹음 묶음별 차이의 95% 구간은 −3.33°~−1.44°입니다.", "비교 후보"]
          ]
        }
      ]
    },
    {
      title: "기존 발화 시점 평가 · 평균 3차원 발화 방향 오차 ↓", selector: "평가 환경", unit: "°", max: 60,
      views: [
        {
          label: "새 방 B · 1,598개",
          context: "기존 녹음의 발화 시점 표시를 호출 또는 추적 상태 갱신에 사용한 평가입니다. 4채널 음향 단독 조건은 위 그래프에서 확인할 수 있습니다.",
          rows: [
            ["V45 R3+추적", 38.47, "V10 40.26° 대비 −1.79°. 도래 방향(DOA)은 별도 평균 5.88°입니다."],
            ["V46 M3", 39.46, "학습형 추적기로 V46 M2의 40.98°에서 감소했습니다."],
            ["V46 보조 결합", 37.96, "개발 검증에서 결합 방식을 고정했습니다."],
            ["V47 L3", 47.26, "개발용 방을 교대로 제외해 학습한 추적기. 같은 버전의 이동평균 47.84°보다 낮았습니다."],
            ["V47 보조 결합", 40.97, "방 교차검증 모델을 결합했습니다. 전체 평균은 V46 보조 결합보다 높았습니다."],
            ["V48 기존 시점", 37.52, "V46 보조 결합 대비 −0.44°. 녹음 묶음별 차이의 95% 구간은 −1.46°~+0.42°입니다."],
            ["V49 기존 시점", 37.28, "발화 시점 표시를 쓴 대조입니다. 음향 단독 V49의 37.20°는 위 그래프에 표시했습니다."]
          ]
        },
        {
          label: "기존 방 A · 1,461개",
          context: "기존 녹음의 발화 시점 표시를 사용한 평가입니다. 두 방에서 같은 버전별 구성을 비교했습니다.",
          rows: [
            ["V45 R3+추적", 29.52, "새 방 그래프와 같은 구성입니다. 기존 방에서 별도 V45 R1은 28.85°였습니다."],
            ["V46 M3", 26.75, "도래 방향(DOA)은 별도 평균 3.24°입니다."],
            ["V46 보조 결합", 25.87, "개발 검증에서 고정한 결합입니다."],
            ["V47 L3", 35.87, "개발용 방을 교대로 제외해 학습한 추적기입니다."],
            ["V47 보조 결합", 29.44, "방 교차검증 모델을 결합한 결과입니다."],
            ["V48 기존 시점", 26.59, "같은 평가 조건의 V46 보조 결합보다 0.72° 높았습니다."],
            ["V49 기존 시점", 25.84, "발화 시점 표시를 쓴 대조입니다. 음향 단독 V49의 26.56°는 위 그래프에 표시했습니다."]
          ]
        }
      ]
    },
    {
      title: "초기 기준선과 V43·V44 발화 방향 평균 오차 ↓", selector: "평가 환경", unit: "°", max: 60, goal: 20,
      views: [
        {
          label: "새 방 · 1,598개", context: "test_B · 4채널 48 kHz · 현재 1초와 과거 2초 · 초기값 3개의 예측 벡터 결합. V10과 같은 시험 표본을 사용했습니다. 20°는 연구 목표입니다.",
          rows: [
            ["V10", 40.26, "20° 이내 25.72%. 이 비교에서 새 방 평균 오차가 가장 낮습니다.", "기존 기준선"],
            ["V43 E1", 44.24, "발화 방향 단독 학습. 20° 이내 23.59%."],
            ["V43 E2", 42.75, "도래 방향 공동 학습. 도래 방향 평균 오차 6.87°."],
            ["V43 E3", 44.27, "구면·각도 손실을 결합한 방식. 20° 이내 22.22%."],
            ["V44 H1", 40.51, "코히어런스와 과거 교체를 적용. 90° 이상 오차 6.57%."],
            ["V44 H2", 40.35, "E2보다 2.40° 감소. V10보다 0.09° 높습니다."],
            ["V44 H3", 41.17, "과거 표본으로 보정. 도래 방향 평균 오차 6.53°."]
          ]
        },
        {
          label: "기존 방 · 1,461개", context: "test_A · 4채널 48 kHz · 현재 1초와 과거 2초 · 초기값 3개의 예측 벡터 결합. 새 방과 시험 표본이 다릅니다.",
          rows: [
            ["V10", 35.57, "20° 이내 32.65%.", "기존 기준선"],
            ["V43 E1", 39.21, "발화 방향만 학습했을 때의 기준."],
            ["V43 E2", 36.40, "E1보다 2.81° 감소. 도래 방향 평균 오차 4.34°."],
            ["V43 E3", 36.41, "20° 이내 34.91%."],
            ["V44 H1", 34.54, "E2보다 1.86° 감소."],
            ["V44 H2", 34.57, "20° 이내 36.14%."],
            ["V44 H3", 34.22, "20° 이내 37.78%. 도래 방향 평균 오차 4.23°."]
          ]
        }
      ]
    },
    {
      title: "새 방에서 발화 방향별 오차 분포", selector: "모델", unit: "%", max: 100,
      legend: ["20° 이하", "20° 초과 90° 미만", "90° 이상"],
      views: [
        { label: "V44 H2", context: "test_B · 1,598개. 화자가 마이크를 향한 각도별로 나눴습니다. 오른쪽 수치는 90° 이상 오차 비율입니다.", rows: soundrErrorRows([[35.27, 25.2336, 4.6729], [42.46, 29.1667, 8.3333], [41.41, 26.4476, 8.7637], [38.54, 21.3415, 3.8618]]) },
        { label: "V43 E2", context: "test_B · 1,598개. H2·V10과 같은 방향 구간과 표본을 사용했습니다.", rows: soundrErrorRows([[34.07, 29.9065, 2.8037], [36.10, 32.50, 5.2778], [45.25, 21.9092, 10.9546], [46.26, 18.4959, 11.1789]]) },
        { label: "V10 기준선", context: "test_B · 1,598개. H2·E2와 같은 방향 구간과 표본을 사용했습니다.", rows: soundrErrorRows([[30.14, 34.5794, 0.9346], [44.02, 29.4444, 10.8333], [38.60, 28.0125, 6.8858], [41.87, 18.0894, 4.6748]]) }
      ]
    },
    {
      title: "V43 통제 짝 방향 구별률 ↑", unit: "%", max: 100,
      views: [{
        context: "새 방 5,722짝 · 도래 방향 차이 ≤5° · 거리 차이 ≤0.25 m · 발화 방향 차이 ≥60° · 음성 구간 사이 간격 ≥5초.",
        rows: [
          ["고정 방향", 50.00, "두 발화에 항상 같은 방향을 내는 대조군.", "대조군"],
          ["V41 DOA만", 63.28, "도래 방향 정보만 사용하는 대조군.", "대조군"],
          ["V10", 93.78, "통제 짝의 평균 발화 방향 각도 오차 43.22°.", "기존 기준선"],
          ["V43 E2", 94.83, "두 발화의 방향을 상대적으로 구별한 비율. 이 짝에서 평균 각도 오차는 40.65°."]
        ]
      }]
    }
  ]
};

function cmuErrorRows(counts) {
  return counts.map(([exact, near, large], i) => {
    const total = exact + near + large;
    const shares = [exact, near, large].map((count) => 100 * count / total);
    return [`${i * 45}°`, shares[2], `${total}개 중 일치 ${exact}개 · 45° 오차 ${near}개 · 90° 이상 오차 ${large}개.`, "≥90°", shares];
  });
}

const cmuExperiments = {
  source: "근거 · CMU DoV 원자료 감사, C1–C4 비교·분할·혼동표, V119·V126·V129 결과 보고서와 채점표.",
  methods: [
    ["V42 MLP", "기존 특징에 다층 신경망을 적용한 기준선."],
    ["C1", "4채널의 로그 스펙트럼 크기로 8방향 분류."],
    ["C2", "위상과 채널 간 위상차(IPD)를 추가해 마이크 사이의 도착 시간 차이 활용."],
    ["C3", "C2에 마이크 기준 도래 방향(DOA) 공동 학습 추가."],
    ["C4", "원형 각도 손실을 더해 0°와 360°의 연속성을 반영. 발화 방향만 학습."],
    ["C4+DOA", "원형 벡터·방향 구간 분류와 도래 방향을 함께 학습. 연속 벡터는 45° 단위로 환산해 분류 모델과 비교."],
    ["V119 · V126", "고정 1m 위치의 8방향 참조 음성을 등록했습니다. V126은 잘못된 위치의 등록을 거르는 음향 검사까지 비교했습니다."],
    ["V129", "등록 없이 위상 모델과 전체 발화 공간 모델의 8방향 확률을 같은 비중으로 결합했습니다."]
  ],
  charts: [
    {
      title: "후속 비교 · 8방향 전체 정확도 ↑", selector: "시험 조건", unit: "%", max: 100,
      views: [
        {
          label: "같은 자리 1m · 960건",
          context: "두 사람씩 학습에서 제외한 짧은 호출입니다. 등록 방식은 사용자가 같은 위치를 확인하고 여덟 방향을 미리 등록한 경우입니다.",
          rows: [
            ["등록 없이", 66.15, "635/960건 정답 · 평균 수평 오차 16.97° · 90° 이상 29건."],
            ["V119 · 등록", 77.40, "743/960건 정답 · 평균 수평 오차 11.53° · 90° 이상 19건."],
            ["V126 · 자동 위치 검사", 76.46, "45° 옆 지점의 잘못된 등록을 76/1,280건 받아들여 사전 한도 64건을 초과했습니다. 자동 적용 보류."]
          ]
        },
        {
          label: "같은 사람 · 두 시행 교대 11,520건",
          context: "같은 참가자·문장·공간에서 두 시행을 교대로 학습·평가했습니다. 마이크 거리 1·3·5m를 합산했습니다.",
          rows: [
            ["V119 기존 모델", 67.99, "7,833건 정답 · 평균 수평 오차 17.29° · 90° 이상 490건."],
            ["V129 확률 결합", 78.54, "9,048건 정답 · 평균 수평 오차 11.46° · 90° 이상 313건."]
          ]
        },
        {
          label: "새 화자와 짧은 호출 · 2,880건",
          context: "두 사람씩 학습에서 제외하고, 훈련 문장과 다른 짧은 호출을 등록 없이 평가했습니다.",
          rows: [
            ["V119 기존 모델", 54.27, "1,563건 정답 · 평균 수평 오차 26.25° · 90° 이상 242건."],
            ["V129 위상 단독 대조", 57.85, "평균 수평 오차 24.36° · 90° 이상 230건."],
            ["V129 확률 결합", 57.08, "1,644건 정답 · 평균 수평 오차 26.17° · 90° 이상 302건."]
          ]
        }
      ]
    },
    {
      title: "모델별 8방향 균형 정확도 ↑", unit: "%", max: 100,
      views: [{
        context: "2세션 학습 · 훈련 3,456개 / 검증 768개 / 처음 보는 화자·문장 시험 1,131개. 4채널 48 kHz, 발화 중앙 1초, 초기값 3개 결합. 균형 정확도는 방향별 정답률의 평균입니다.",
        rows: [
          ["고정 구간", 12.50, "늘 같은 구간을 예측하는 8방향 대조군.", "대조군"],
          ["V42 MLP", 22.41, "평균 구간 오차 70.58°. 90° 이상 오차 48.48%.", "기존 기준선"],
          ["C1", 19.62, "로그 크기만 사용. 평균 구간 오차 69.47°."],
          ["C2", 38.28, "위상·채널 간 위상차 추가. 평균 구간 오차 39.76°."],
          ["C3", 47.81, "V42보다 25.40%p 증가. 평균 구간 오차 31.79°, 90° 이상 오차 11.87%."],
          ["C4 분류", 39.80, "평균 구간 오차 39.12°."],
          ["C4+DOA 벡터", 45.11, "구간 오차 31.96°, 90° 이상 11.28%. 연속 각도 자체로 계산하면 34.06°, 90° 이상 5.98%."]
        ]
      }]
    },
    {
      title: "새 화자·문장·세션으로 바꿨을 때의 균형 정확도 ↑", selector: "시험 조건", unit: "%", max: 100,
      views: [
        ["S1 · 기존 화자, 다른 세션", "1,728개", 53.53, 54.63],
        ["S2 · 기존 화자, 새 문장", "1,412개", 17.12, 49.45],
        ["S3 · 새 화자, 기존 문장", "1,152개", 30.21, 44.27],
        ["S4 · 새 화자, 새 문장", "1,131개", 20.05, 41.30]
      ].map(([label, count, baseline, score]) => ({
        label, context: `1세션·긴 문장 1종으로 1,728개를 학습하고 ${count}를 시험했습니다. 선택한 조건 안에서 재학습 V42와 C3을 비교합니다.`,
        rows: [
          ["재학습 V42 MLP", baseline, "선택한 시험 분할의 균형 정확도.", "기준선"],
          ["C3", score, "공동 학습 모델의 균형 정확도. 새 화자와 새 문장이 함께 나오는 조건에서 41.30%."]
        ]
      }))
    },
    {
      title: "지정된 발화 방향별 오차 분포", selector: "모델", unit: "%", max: 100,
      legend: ["정답 구간", "45° 오차", "90° 이상"],
      views: [
        { label: "기존 V42 MLP", context: "2세션 학습 · 새 화자·새 문장 1,131개. 45° 간격 8구간의 짧은 원형 각도 차이로 집계했습니다. 오른쪽 수치는 90° 이상 오차 비율입니다.", rows: cmuErrorRows([[98, 41, 0], [17, 61, 63], [1, 40, 102], [23, 12, 107], [12, 31, 100], [12, 7, 123], [1, 88, 54], [86, 49, 3]]) },
        { label: "C3", context: "2세션 학습 · V42와 같은 시험 1,131개. 지정된 발화 자세를 참값으로 사용했습니다.", rows: cmuErrorRows([[77, 56, 6], [97, 41, 3], [80, 54, 9], [60, 70, 12], [43, 52, 48], [60, 54, 28], [54, 67, 22], [69, 62, 7]]) }
      ]
    }
  ]
};

window.PORTFOLIO_DATA = {
  profile: {
    nameKo: "김동찬",
    nameEn: "Dongchan Kim",
    photo: "assets/profile-dongchan.jpg",
    heroArt: "assets/art-hero-acoustic.jpg",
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
    ...sodaFigures.map((figure) => ({ ...figure, href: "#/project/proj-soda", linkLabel: "SODA 보기" })),
    { ...unlearningFigures[1], href: "#/project/proj-unlearning", linkLabel: "Unlearning 보기" },
    { ...song2Figures[0], href: "#/project/proj-song2", linkLabel: "SONG2 보기" },
    { ...authFlowFigures[1], href: "#/project/proj-auth-flow", linkLabel: "AUTH FLOW 보기" },
    { ...kslFigure, href: "#/project/proj-ksl", linkLabel: "KSL 보기" }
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
      story: {
        oneLiner: "마이크 4개만으로 '화자가 어디에 있고 어느 쪽을 보고 말하는지' 동시에 맞히는 4MB 초경량 공간 음향 AI",
        why: "거실에 TV·스피커·에어컨이 여러 대 있을 때, 사용자가 누구를 보며 말했는지 알아내려면 기존에는 마이크 16개짜리 대형 장비가 필요했습니다.",
        how: "새 녹음 없이 기존 3D 위치 좌표로 '소리 도래 방향(DOA)' 정답을 새로 만들어내고, 화자 위치를 먼저 추정한 뒤 방향을 예측하는 통합 모델과 4단계 경량화(139MB→4MB)를 설계했습니다.",
        result: "동일 4채널 기준 거리 오차를 0.43m에서 0.13m로 줄이고, 4MB 초경량 INT8 모델에서도 기존 대비 거리 63%·방향 79% 오차 절감을 달성해 세계 최대 음향학회 ICASSP 2026 제1저자로 채택됐습니다."
      },
      figures: sodaFigures,
      metrics: [
        { label: "동일 4ch Z-DOV 거리 오차", value: "0.43m → 0.13m", note: "재현 Soundr 대비 Single-task SODA" },
        { label: "공동 학습 DOV 오차 개선", value: "7.2° → 5.8°", note: "4ch 단일 과제 대비 멀티태스크 효과 (Table 1)" },
        { label: "공동 학습 DOA 오차 개선", value: "9.5° → 6.1°", note: "4ch 공동 추정 검증 결과 (Table 1)" }
      ],
      links: [
        { label: "IEEE DOI", url: "https://doi.org/10.1109/ICASSP55912.2026.11460456" },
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
      story: {
        oneLiner: "'내 목소리는 복제하지 마' 요청을 AI 음성 모델에 반영해 특정 화자만 선택적으로 잊게 만드는 프라이버시 기술",
        why: "요즘 AI는 3초짜리 샘플만 있어도 누구의 목소리든 복제합니다. 하지만 특정인이 복제를 거부할 때마다 거대 AI 모델을 처음부터 다시 학습시키는 건 사실상 불가능합니다.",
        how: "거부 요청된 화자 음성이 입력되면 원래 목소리 대신 무작위 화자 음색으로 출력하도록 유도하는 Guided Unlearning을 제안하고, 기존 기준 기법(NG·KL)을 직접 재현해 '망각 효과 vs 일반 품질 유지' 균형을 검증했습니다.",
        result: "지정된 10명의 목소리 복제 유사도를 0.169까지 크게 낮추면서도 다른 사람들의 음성 품질은 원본 대비 2.8% 수준만 변화시켜 ICML 2025·NeurIPS 2025 Workshop 게재 및 특허 출원으로 이어졌습니다."
      },
      figures: unlearningFigures,
      metrics: [
        { label: "Forget 화자 유사도 (SIM-F)", value: "0.169", note: "LibriHeavy 10명 forget 팀 결과 (TGU, Table 1)" },
        { label: "Remain 화자 유사도 (SIM-R)", value: "0.631", note: "원본 0.649 대비 2.8% 수준만 변화 (팀 결과)" }
      ],
      links: [
        { label: "ICML / PMLR", url: "https://proceedings.mlr.press/v267/kim25l.html" },
        { label: "Author Demo", url: "https://speechunlearn.github.io/" },
        { label: "GitHub", url: "https://github.com/mokcho/spk_id_unlearn_icml2025" },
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
      story: {
        oneLiner: "네트워크 트래픽의 시간 흐름과 서비스 간 연결 구조를 함께 읽어 사이버 공격 유형을 더 정확히 잡아내는 하이브리드 AI",
        why: "사이버 공격은 단일 서버가 아니라 여러 포트와 프로토콜을 타고 퍼집니다. 기존 모델은 시간 흐름만 보느라 서비스 간 연결 관계를 놓치는 한계가 있었습니다.",
        how: "트래픽의 시간·공간 패턴을 읽는 ConvLSTM에 프로토콜·포트 간 연결망을 학습하는 그래프 어텐션(GAT)과 불균형 공격을 잘 잡는 Focal Loss를 결합했습니다.",
        result: "CICIDS2018 벤치마크에서 공격 분류 성능(Macro F1)을 13.3% 상대 향상(0.5008→0.5675)시켰고, 트래픽 예측 오차와의 균형(trade-off)까지 분석해 IMCOM 2025 공동 제1저자로 발표했습니다."
      },
      figures: [trafficFigure],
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
    // --- 개인 프로젝트 ---
    {
      id: "proj-song2",
      scope: "personal",
      scopeLabel: "개인 프로젝트",
      tone: "studio",
      toneLabel: "Multimodal Character AI · Voice UX",
      cover: "assets/cover-song2-ui.png",
      title: "SONG2: 개인화 멀티모달 캐릭터 AI (Multimodal Character AI)",
      category: "멀티모달 AI · 음성",
      status: "진행 중",
      period: "2026.12 — 현재",
      organization: "Personal Project · Independent Research Prototype",
      summary: "페르소나·대화 맥락·메모리 기반의 캐릭터 대화에 감정별 시각 표현(6종)과 동의 기반 개인화 음성 합성(Qwen3-TTS)을 결합한 멀티모달 캐릭터 AI 프로토타입입니다.",
      story: {
        oneLiner: "대화 맥락을 기억하고 6가지 표정과 개인화된 목소리로 자연스럽게 답하는 캐릭터 AI",
        why: "기존 캐릭터 챗봇은 텍스트만 주고받거나, 음성이 붙어도 기다리는 시간이 길고 화자 동의·권한 관리가 느슨해 실제 서비스로 쓰기 어려웠습니다.",
        how: "한 번의 Gemini 호출로 대사·감정·말투를 동시에 뽑아 텍스트와 감정 표정을 먼저(3.08초) 보여주고, 뒤이어 동의 검수를 통과한 참조 음성으로 Qwen3-TTS 음성을 재생하는 순차 응답 UX를 만들었습니다.",
        result: "로컬 TTS 처리 시간을 14.2%(18.05초→15.49초) 단축하고, 음성 분석·복제·공개 권한을 분리한 검수 화면과 소스 코드·시연 영상을 공개했습니다.",
        metrics: [
          { value: "-14.2%", label: "로컬 TTS 처리 단축", sub: "18.05s → 15.49s (warm 5회)" },
          { value: "3.08s", label: "텍스트·표정 우선 응답", sub: "대기 체감 완화 순차 UX" },
          { value: "6종", label: "감정별 시각 표현", sub: "동의 검수 기반 참조 음성" }
        ],
        takeaway: "음성 모델 최적화뿐 아니라 '기다림을 덜 느끼게 하는 UX'와 '윤리적 음성 동의 체계'까지 제품 단위로 설계했습니다."
      },
      update: {
        title: "12월 15~16일 · 로컬 통화와 한국어 합성 비교",
        body: "발화 종료와 끼어들기를 감지하고, 끝까지 재생된 답변만 대화에 반영했습니다. 같은 문장과 가상 음성을 기준으로 세 합성 엔진을 비교해 발음과 파형 차이를 확인했습니다. 자연스러움은 별도 청취 평가 과제입니다."
      },
      followUp: {
        title: "12월 16일 · 한국어 합성 음높이 계측과 장면음 실험",
        body: "로컬 합성 실험에 기본 발화 대비 음높이(F0) 차이를 계산하는 계측 코드와 중단된 배치를 이어가는 스크립트를 추가하고 단계별 실행 기록을 남겼습니다. 앞서 만든 장면음 청취 시제품에서는 대사와 환경음의 배치를 따로 비교했습니다. 이번 합성 실험의 청취 선호와 앱 적용은 검증 과제로 남았습니다."
      },
      recentUpdates: [
        {
          title: "12월 18일 새벽 · ECHO 서사형 대화 모델 비교",
          body: "같은 맥락에서 마지막 사용자 지시만 다른 두 입력을 짝지어, 모델이 두 갈래 모두에서 지시를 따르는지 평가했습니다. 작품을 분리한 시험 240쌍에서 Kanana는 기본 17쌍에서 추가 지도학습 90쌍으로, Qwen3는 14쌍에서 75쌍으로 늘었습니다. 선호학습 후보는 이번 조건에서 채택을 보류했습니다. 로컬 모델과 장면 선택·복귀를 브라우저에서 확인했습니다."
        },
        {
          title: "12월 18일 새벽 · 한국어 대사 로컬 합성",
          body: "같은 두 문장으로 CosyVoice2 한국어판의 발화 지시와 StyleTTS2의 참조 운율을 비교했습니다. VITS와 Qwen은 기본 발화만 비교했습니다. 16개 파형에서 발화 길이와 자동 전사를 대조했고, 독립 청취 평가는 남아 있습니다."
        }
      ],
      figures: [song2Figures[1]],
      highlights: [
        "Gemini LLM 구조화 출력(대사·감정·발화 스타일)과 음성 합성 대기 중 텍스트·표정을 먼저 보여주는 순차 응답 UX 설계",
        "pyannote.audio · Faster-Whisper 기반 동의 검증 참조 음성 후보 검토·비교 파이프라인 구축",
        "로컬 TTS 프로바이더 처리 시간 14.2% 단축 (18.05s → 15.49s, warm 5회 평균 기준) 및 소스 코드·시연 영상 공개"
      ],
      links: [
        { label: "Project Page", url: "https://fromm-finnn.github.io/song2/" },
        { label: "GitHub", url: "https://github.com/fromm-finnn/song2" },
        { label: "Demo Video", url: "https://fromm-finnn.github.io/song2/videos/SONG2_Main_Demo_Final.mp4" }
      ],
      stack: ["Python", "Gradio", "Gemini", "Qwen3-TTS", "pyannote.audio", "Faster-Whisper"]
    },
    {
      id: "proj-auth-flow",
      scope: "personal",
      scopeLabel: "개인 프로젝트",
      tone: "fintech",
      toneLabel: "Authentication UX · Operations AI",
      cover: "assets/fig-authflow-home.png",
      title: "AUTH FLOW: 지능형 비대면 인증 UX & 운영 관제 프로토타입",
      category: "서비스 기획 · AI UX",
      status: "진행 중",
      period: "2026.12 — 현재",
      organization: "Personal Project · Service Planning Prototype",
      summary: "모바일 금융 비대면 신분증 촬영 실패 원인을 브라우저 Canvas 2D에서 실시간 진단해 원인별 행동 안내와 대체 인증 경로를 제시하고, 운영 퍼널 대시보드와 개선 리포트까지 통합 설계한 독립 프로토타입입니다.",
      story: {
        oneLiner: "비대면 촬영이 자꾸 실패해 포기하는 고객을 원인을 짚어 도와주고, 운영팀에 개선 리포트까지 주는 인증 UX",
        why: "모바일 금융에서 신분증 촬영이 실패하면 '다시 찍어주세요'만 반복돼 고객이 원인을 모른 채 이탈하는 문제가 잦습니다.",
        how: "브라우저 안에서 이미지를 저장하지 않고 실시간으로 빛 반사·흐림·기울기·어두움을 진단해 '카드를 살짝 기울여 보세요'처럼 한 번에 하나의 행동을 안내하고, 연속 2회 실패 시 상담원 대체 경로를 열어주며 운영 대시보드로 병목을 집계합니다.",
        result: "합성 고정 평가 180장에서 저조도·과노출·기울기 20/20, 빛 반사 19/20, 흐림 17/20을 검출했고, 정상 이미지 오탐(2/20)까지 투명하게 분석해 개선 실험을 문서화했습니다.",
        metrics: [
          { value: "19/20", label: "빛 반사 후보 검출", sub: "합성 고정 평가 180장 검증" },
          { value: "17/20", label: "흐림(Blur) 검출", sub: "저조도·과노출·기울기 20/20" },
          { value: "Zero", label: "서버 이미지 저장", sub: "브라우저 내 로컬 분석 설계" }
        ],
        takeaway: "AI 품질 지표(검출률·오탐률)를 고객 행동 안내, 예외 정책, 운영 대시보드 KPI까지 하나의 서비스 흐름으로 연결했습니다."
      },
      figures: authFlowFigures,
      highlights: [
        "촬영 품질 분석과 모의 본인확인 절차를 분리하고, 연속 2회 실패 시 상담원 대체 경로를 제공하는 인증 UX·정책 설계 (브라우저 내 비저장 처리)",
        "합성 고정 평가 180장 검증: 저조도·과노출·기울기 20/20, 반사 후보 19/20, 흐림 17/20 검출 및 정상 이미지 오탐(2/20) 개선 과제 도출",
        "인증 퍼널·실패 원인 분석용 Operations 대시보드 및 규칙 기반·Gemini 연동 AI Copilot 리포트 프로토타입 구현"
      ],
      links: [
        { label: "Project Page", url: "https://fromm-finnn.github.io/auth-flow/" },
        { label: "Live Demo", url: "https://fromm-finnn.github.io/auth-flow/app/" },
        { label: "GitHub", url: "https://github.com/fromm-finnn/auth-flow" }
      ],
      stack: ["HTML5", "CSS3", "JavaScript", "Canvas 2D", "MediaDevices", "Node.js"]
    },
    {
      id: "proj-my-portfolio",
      scope: "personal",
      scopeLabel: "개인 프로젝트",
      tone: "editorial",
      toneLabel: "Editorial Web Archive · Static SPA",
      cover: "assets/art-hero-acoustic.jpg",
      title: "개인 포트폴리오 & 날짜별 작업 블로그 아카이브",
      category: "웹 개발 · AI 워크플로",
      status: "운영 중",
      period: "2026.12 — 현재",
      organization: "Personal Project",
      summary: "연구 이력과 매일의 개발·자동화·창작 기록을 날짜별·프로젝트별 개별 페이지로 연동해 쌓아가는 정적 웹사이트입니다.",
      update: {
        title: "12월 15~16일 · 한글 상세 화면과 브리프 연동",
        body: "한글 제목의 자간·행간을 따로 조정하고 프로젝트 상세의 대표 도판과 본문 레이아웃을 정리했습니다. 날짜별 기록에는 연구·구현 분야 필터와 항목별 링크를 두고, Daily Brief와는 메뉴와 테마를 연결했습니다."
      },
      figures: [portfolioArtFigure],
      story: {
        oneLiner: "논문·프로젝트 이력과 매일의 성장 기록을 서버 없이 한눈에 탐색하는 나만의 에디토리얼 웹 아카이브",
        why: "PDF 이력서는 정적이고, 매일 진행하는 실험과 개발 기록은 노트에 흩어져 '내가 무엇을 꾸준히 만들어왔는지' 한곳에서 보여주기 어려웠습니다.",
        how: "데이터 파일 1개(portfolio-data.js)만 갱신하면 홈·날짜별 블로그·프로젝트 전용 페이지·연구·이력이 양방향으로 자동 연결되는 무설치 정적 멀티페이지 웹을 설계하고, Claude Code Opus와 Codex 협업으로 디자인을 고도화했습니다.",
        result: "프로젝트 19개와 날짜별 기록을 분야·유형으로 탐색할 수 있고, 개별 프로젝트와 관련 개발일지를 오갈 수 있습니다. 정적 사이트는 서버 설치 없이 브라우저에서 열립니다.",
        metrics: [
          { value: "19개", label: "수록 프로젝트", sub: "개인 11 · 대학·산학 8" },
          { value: "7개", label: "전용 페이지 라우트", sub: "날짜별 · 프로젝트별 양방향 연동" },
          { value: "0초", label: "서버 설치 비용", sub: "로컬 즉시 실행 · Private 백업" }
        ],
        takeaway: "AI 에이전트와 협업해 콘텐츠 구조화, 디자인 시스템, 자동 기록 스킬까지 하나로 묶은 지속 가능한 개인 플랫폼입니다."
      },
      diagramKeys: ["ai-architecture"],
      highlights: [
        "서버 설치 없이 즉시 열리는 해시 라우팅 멀티 페이지 구조(홈 · 연구 · 프로젝트 상세 · 날짜별 블로그 · 이력)",
        "frontend-design · web-design-guidelines · taste-skill · impeccable · ui-ux-pro-max 5종 스킬 기반 Claude Code·Codex 협업 리디자인",
        "각 프로젝트 페이지와 날짜별 작업 일지가 양방향으로 자동 연결되며 Private GitHub(kdcpf)에 백업"
      ],
      stack: ["HTML5", "CSS3", "Vanilla JS", "Hash Routing", "Agent Skills", "Git"]
    },
    {
      id: "proj-ai-workspace-hub",
      scope: "personal",
      scopeLabel: "개인 프로젝트",
      tone: "command",
      toneLabel: "Multi-Agent Orchestration · AI-Native OS",
      cover: "assets/art-workspace-hub.jpg",
      title: "통합 AI 작업 환경 허브 (ai-workspace-hub)",
      category: "AI 워크플로",
      status: "운영 중",
      period: "2026.12 — 현재",
      organization: "Personal Project",
      summary: "Orca 관제탑 아래에서 Claude Code, Codex, Antigravity와 전담 매니저 봇(송이)을 공통 규칙(AGENTS.md)과 인수인계 문서(STATUS.md), 전역 스킬, MCP 4종으로 통합 운영하는 개인 AI-Native 작업 허브입니다.",
      figures: [workspaceHubFigure],
      story: {
        oneLiner: "Claude · Codex · Antigravity 3대 AI를 하나의 팀처럼 지휘하고 맥락이 끊기지 않게 만든 개인 AI 관제실",
        why: "AI 도구를 여러 개 쓰다 보면 대화 맥락이 흩어지고, 파일 폴더가 어지러워 매번 처음부터 다시 설명해야 하는 비효율이 컸습니다.",
        how: "모든 AI가 공통으로 읽는 규칙서(AGENTS.md), 인수인계서(STATUS.md), 폴더 지도(WORKSPACE_MAP.md)를 만들고 Orca 병렬 오케스트레이션 + 전담 봇(송이) + MCP 4종(GitHub·Drive·Notion·Figma)을 연결했습니다.",
        result: "Codex와 Claude Code가 충돌 없이 동시 협업하는 워크플로를 실전 검증했고, 로컬 PC를 3구역 AI-Native 구조로 대통합해 C드라이브 201.9GB를 확보했습니다.",
        metrics: [
          { value: "3대장+봇", label: "멀티 에이전트 팀", sub: "Claude · Codex · Antigravity · 송이" },
          { value: "MCP 4종", label: "외부 도구 연결", sub: "GitHub · Drive · Notion · Figma" },
          { value: "+201.9 GB", label: "로컬 환경 정비", sub: "3구역 아키텍처 · Downloads 루트 0개" }
        ],
        takeaway: "AI를 단순 채팅 도구가 아니라 '규칙·지도·안전장치로 움직이는 병렬 엔지니어링 조직'으로 운영하는 시스템을 구축했습니다."
      },
      diagramKeys: ["ai-architecture", "three-zone-cleanup"],
      highlights: [
        "Orca 병렬 오케스트레이션 검증(Codex + Claude Code 동시 협업) 및 충돌 방지 규칙 정립",
        "전역 스킬 4종(orchestration · baoyu-youtube-transcript · init-project · file-organizer)과 MCP 4종(GitHub · Google Drive · Notion · Figma) 연동",
        "사람+AI 공용 3구역 폴더 아키텍처(projects · Documents/Archive · Downloads) 및 WORKSPACE_MAP.md 구축"
      ],
      stack: ["Orca", "Claude Code", "Codex", "Antigravity", "MCP", "Git Worktree"]
    },

    // --- 대학 · 산학 프로젝트 (CV 기준 8개 전체) ---
    {
      id: "proj-soda",
      update: {
        title: "12월 15일 · 독립 평가에서 발화각과 도래각 분리",
        body: "Soundr 후속 실험에서 화자 기준 발화 방향과 마이크 기준 도래 방향을 같은 물리 좌표로 환산했습니다. 4채널 재학습에서 도래각 오차는 낮아졌고, 측면 발화를 정면으로 오판하는 문제는 남았습니다."
      },
      followUp: {
        title: "12월 16~17일 · 공개 음성 및 새 방 후속 실험",
        body: "CMU DoV에서는 지정된 8방향을 분류하고, Soundr에서는 연속적인 3차원 방향을 추정했습니다. 아래 두 후속 연구에서 각 데이터의 평가 조건과 결과를 확인할 수 있습니다."
      },
      recentUpdates: [{
        title: "12월 18~22일 · 논문 후속 검증",
        body: "Soundr 데모 기본 경로 V88은 기존 방 24.10°·새 방 35.91°의 평균 발화 방향 오차를 기록했습니다. CMU의 8방향 분류는 고정 1m 위치 등록과 무등록 조건을 구분해 검증했습니다. 논문 수치는 아래 대표 결과에, 후속 평가 조건과 그래프는 각 하위 연구에 있습니다."
      }, {
        title: "12월 17~18일 · 새 방에서 4채널 연속 방향 추정",
        body: "Soundr 후속 연구에서 발화 방향(DOV)은 화자가 향한 쪽, 도래 방향(DOA)은 마이크 기준으로 소리가 오는 쪽으로 따로 채점했습니다. 4채널 음향만으로 비교한 새 방 평균 DOV 오차는 V48 39.58°에서 V49 37.20°로 줄었습니다. 고정 발화 시점을 쓰는 이전 평가와 비교 그래프를 구분했습니다."
      }],
      scope: "academic",
      scopeLabel: "대학 · 산학",
      tone: "acoustic",
      toneLabel: "Spatial Acoustics · ICASSP 2026 First Author",
      cover: "assets/fig-soda-scenario.png",
      title: "SODA: 화자 발화 방향(DOV) 및 도래 방향(DOA) 공동 추정",
      category: "공간 음향 · 모델 경량화",
      status: "ICASSP 2026 제1저자",
      period: "2024.09 — 2025.07",
      organization: "성균관대학교 / 삼성리서치 · 석사학위 연구 (기여도 100%)",
      summary: "2–4채널 소수 마이크 환경에서 화자의 위치·발화 방향(DOV)과 소리 도래 방향(DOA)을 하나의 경량 모델로 공동 추정하는 석사학위 및 삼성리서치 전략산학 연구입니다.",
      story: {
        oneLiner: "마이크 4개만으로 '화자가 어디에 있고 어느 기기를 보며 말했는지' 동시에 맞히는 4MB 초경량 공간 음향 AI",
        why: "거실에 TV·스피커·에어컨이 여러 대 있을 때 사용자가 어느 기기를 보고 말했는지 파악하려면 기존에는 마이크 16개짜리 무거운 장비와 별도 모델 2개가 필요했습니다.",
        how: "새 녹음 없이 기존 3D 위치 좌표를 기하학적으로 재해석해 소리 도래 방향(DOA) 정답을 생성하고, 화자 3D 위치를 먼저 예측한 뒤 그 위치를 조건으로 두 방향을 함께 추정하는 통합 모델과 4단계 경량화(139MB→4MB)를 주도했습니다.",
        result: "동일 4채널 환경에서 거리 오차를 0.43m→0.13m로 대폭 줄이고, 4MB INT8 초경량 모델에서도 기존 대비 거리 63%·방향 79% 오차 절감을 달성해 ICASSP 2026 제1저자로 채택됐습니다.",
        metrics: [
          { value: "139 → 4 MB", label: "모델 크기 ~97% 절감", sub: "3.8M params · INT8 경량화" },
          { value: "0.43 → 0.13m", label: "동일 4ch 거리 오차", sub: "Table 1 Single-task SODA" },
          { value: "5.8° / 6.1°", label: "공동 학습 DOV / DOA", sub: "단일 과제 대비 동시 개선" }
        ],
        takeaway: "데이터가 부족할 때는 좌표를 재해석하고, 모델이 무거울 때는 4단계 경량화로 끝까지 실사용 크기로 줄여낸 대표 연구입니다."
      },
      figures: [...sodaFigures, sodaCompressionFigure],
      highlights: [
        "DOV 단독 레이블 한계를 새 녹음 없이 기존 3D 좌표 재해석으로 해결: DOA 라벨 생성 및 배열 기준 상대 좌표계(M-DOV) 재구성",
        "공유 CNN–LSTM–Attention 백본과 3D 위치 조건부(Position-Conditioned) DOV·DOA 듀얼 헤드 설계·검증 주도",
        "동일 4채널 비교(Table 1): 단일 과제 대비 멀티태스크로 DOV 7.2° → 5.8°, DOA 9.5° → 6.1° 개선 (최고 Joint M-DOV: 0.08m / 6.1° / 6.3°)",
        "단계별 온디바이스 경량화(Base 139 MB → +DS 129 MB → +LLC 51 MB → +CR 14 MB → +INT8 4 MB, 3.8M params, ~97% 절감) · ICASSP 2026 제1저자"
      ],
      links: [
        { label: "IEEE DOI", url: "https://doi.org/10.1109/ICASSP55912.2026.11460456" },
        { label: "ICASSP Program", url: "https://www.cmsworkshops.com/ICASSP2026/view_paper.php?PaperNum=17253&bare=1" }
      ],
      stack: ["PyTorch", "CNN-LSTM-Attention", "Spatial Audio", "INT8 PTQ", "Pruning"]
    },
    {
      id: "proj-unlearning",
      scope: "academic",
      scopeLabel: "대학 · 산학",
      tone: "privacy",
      toneLabel: "Voice Privacy · ICML 2025 & Patent",
      cover: "assets/fig-unlearning-concept.png",
      title: "Speaker Identity Unlearning for Zero-Shot TTS",
      category: "음성 프라이버시 · 머신 언러닝",
      status: "ICML · NeurIPS WS · 특허 출원",
      period: "2024.10 — 2025.03",
      organization: "성균관대 IRIS Lab / 고려대 VGI Lab 공동연구 (기여도 20%)",
      summary: "Zero-Shot 음성 합성 모델에서 특정 화자의 음성 복제 능력만 선택적으로 제거하면서 나머지 화자의 합성 품질은 보존하는 화자 언러닝 공동 연구입니다.",
      story: {
        oneLiner: "'내 목소리는 복제하지 마세요' 요청을 AI에 반영해 특정 화자만 선택적으로 잊게 만드는 음성 프라이버시 기술",
        why: "몇 초짜리 음성만으로 누구의 목소리든 흉내 내는 Zero-Shot TTS가 보급되면서, 무단 보이스 피싱·초상권 침해를 막기 위해 '특정 화자만 복제 금지'하는 안전장치가 필요해졌습니다.",
        how: "지정된 화자 음성이 들어오면 원음 대신 무작위 화자 음색으로 유도하는 Guided Unlearning 연구팀에서, 선행 문헌 분석과 Negative Gradient·KL-divergence 기준 방법 재현 및 품질-망각 균형(trade-off) 평가를 담당했습니다.",
        result: "Forget 대상 10명의 목소리 유사도를 0.169까지 억제하면서도 Remain 화자 품질은 원본 대비 2.8% 수준만 변화시켜 ICML 2025·NeurIPS 2025 Workshop 게재 및 국내 특허 출원(KR 10-2026-0034387)을 달성했습니다.",
        metrics: [
          { value: "0.169", label: "Forget 화자 유사도", sub: "특정 화자 복제 강하게 억제" },
          { value: "0.631", label: "Remain 화자 유사도", sub: "원본 0.649 대비 2.8%만 변화" },
          { value: "ICML · 특허", label: "학회 & 국내 출원", sub: "KR 10-2026-0034387 출원" }
        ],
        takeaway: "생성형 AI의 성능만큼 중요한 '프라이버시·안전성 제어' 문제를 정량 기준(WER·SIM·spk-ZRF)으로 엄밀히 검증했습니다."
      },
      figures: unlearningFigures,
      highlights: [
        "선행 문헌 조사 및 VoiceBox 기반 Negative Gradient · KL-divergence 언러닝 베이스라인 재현·trade-off 비교 평가 담당",
        "팀 결과(LibriHeavy 10명 forget, TGU): Forget 화자 유사도(SIM-F) 0.169로 억제, Remain 화자 유사도(SIM-R) 0.631 유지(원본 0.649 대비 2.8% 변화)",
        "ICML 2025 · NeurIPS 2025 Workshop 공저자 및 국내 특허 출원 (KR 10-2026-0034387)"
      ],
      links: [
        { label: "ICML / PMLR", url: "https://proceedings.mlr.press/v267/kim25l.html" },
        { label: "Author Demo", url: "https://speechunlearn.github.io/" },
        { label: "GitHub", url: "https://github.com/mokcho/spk_id_unlearn_icml2025" }
      ],
      stack: ["VoiceBox", "Zero-Shot TTS", "Negative Gradient", "KL-Divergence", "PyTorch"]
    },
    {
      id: "proj-speech-deepfake",
      scope: "academic",
      scopeLabel: "대학 · 산학",
      tone: "security",
      toneLabel: "Audio Anti-Spoofing · Samsung Research",
      cover: "assets/fig-deepfake-moe.png",
      title: "Speech Deepfake Detection (생성 음성 위변조 탐지)",
      category: "음성 보안 · 위변조 탐지",
      status: "산학 연구 완료",
      period: "2025.08 — 2026.08",
      organization: "성균관대학교 / 삼성리서치 전략산학 (기여도 100%)",
      summary: "상용·오픈소스 TTS로 생성된 합성 음성과 실제 발화(Bonafide)를 판별하기 위해 Seen(ASVspoof) · Unseen Open-set(DFADD) · Unseen Closed-set(상용 LLM TTS) 3단계 평가 체계를 구축하고, Wav2Vec + AASIST 및 Self-Routed MoE 탐지 구조를 연구한 산학 과제입니다. (사내 비공개 수치 제외)",
      story: {
        oneLiner: "사람 목소리인지 최신 AI가 만든 가짜 음성인지 가려내는 차세대 음성 딥페이크 탐지 연구",
        why: "ElevenLabs·Gemini 같은 최신 AI 음성 모델은 귀로 구별하기 힘들 만큼 자연스럽습니다. 기존 탐지기는 학습 때 본 옛날 TTS만 잡을 뿐, 처음 보는 신형 TTS에서는 성능이 급락했습니다.",
        how: "표준 데이터(ASVspoof)뿐 아니라 최신 Diffusion·Flow-Matching(DFADD)과 상용 LLM TTS까지 3단계 평가망을 직접 만들고, Wav2Vec 음향 특징 + AASIST 그래프 인코더에 '여러 전문가가 나눠 판별하는 Self-Routed MoE' 구조를 결합했습니다.",
        result: "단일 모델 대비 Seen/Unseen 환경 전반의 일반화 개선과 코덱 도메인 격차 원인을 규명하고, 산학 완료검수 기준 충족 및 직무발명서 1건 제출로 이어졌습니다. (보안상 사내 실험 수치는 비공개)",
        metrics: [
          { value: "100%", label: "연구·실험 주도", sub: "데이터 구축 · 모델 비교 · MoE 설계" },
          { value: "3-Tier", label: "Seen/Unseen 평가망", sub: "ASVspoof · DFADD · 상용 LLM TTS" },
          { value: "직무발명", label: "신규 구조 고안", sub: "Bonafide-Centric Self-Routed MoE" }
        ],
        takeaway: "'학습 때 못 본 최신 생성 공격에도 버티는가?'라는 실전 보안 관점에서 평가 체계와 모델 구조를 함께 설계했습니다."
      },
      figures: [deepfakeFigure],
      highlights: [
        "스펙트럼·위상 불연속성 및 고주파 왜곡 단서를 기반으로 ASVspoof 2019/2021/5(LA), DFADD(Diffusion D1–D3 · Flow-Matching F1–F2), 상용 LLM TTS(ElevenLabs · Gemini) 평가 파이프라인 구축",
        "단일 AASIST 대비 Wav2Vec 2.0 SSL 특징 추출기 결합으로 Seen/Unseen 일반화 성능 향상 검증 및 t-SNE 기반 코덱 도메인 격차(Dev ↔ Eval) 분석",
        "공유 AASIST 인코더 + Bonafide Expert(One-Class) + Self-Routed Unsupervised MoE(Load Balancing · Bonafide-Centric Fusion) 구조 설계 및 직무발명서 제출"
      ],
      stack: ["Wav2Vec", "AASIST", "MoE", "Speech Security", "PyTorch"]
    },
    {
      id: "proj-timeseries-ad",
      scope: "academic",
      scopeLabel: "대학 · 산학",
      tone: "blueprint",
      toneLabel: "Foundation Model Adaptation · Samsung Research",
      cover: "assets/fig-timeseries-chronos.png",
      title: "Mixed-Type Multivariate Time-Series Anomaly Detection",
      category: "시계열 이상 탐지 · 파운데이션 모델",
      status: "산학 연구 완료",
      period: "2026.04 — 2026.08",
      organization: "성균관대학교 / 삼성리서치 산학연구 (기여도 100%)",
      summary: "연속형·이진·범주형 변수가 섞인 다변량 시계열에서 백본 재학습 없이 예측 기반 시계열 파운데이션 모델(Chronos-2)을 이상 탐지에 적용하는 방법을 설계·주도한 산학 연구입니다. (사내 비공개 수치는 제외)",
      story: {
        oneLiner: "온도(연속)·스위치(ON/OFF)·상태코드(범주)가 뒤섞인 센서 데이터에서 재학습 없이 이상 징후를 찾아내는 AI",
        why: "실제 산업 장비 로그는 숫자 센서뿐 아니라 ON/OFF 스위치와 상태 코드가 한꺼번에 섞여 있습니다. 이걸 같은 자로 재면 큰 숫자 센서 하나가 전체 알람을 왜곡하는 문제가 생깁니다.",
        how: "거대 시계열 파운데이션 모델(Chronos-2)을 비싼 재학습 없이 그대로 동결(Freeze)해 두고, 변수 유형마다 다른 오차 스케일을 보정한 뒤 안정적으로 합치는 Score Fusion 알고리즘을 단독 설계했습니다.",
        result: "모델 재학습 비용 0원으로 혼합형 다변량 이상 탐지 벤치마크(TSB-AD-M)에서 뚜렷한 탐지력 개선을 입증했습니다. (보안상 세부 사내 실험 수치는 비공개)",
        metrics: [
          { value: "100%", label: "단독 설계·주도", sub: "채널 보정 · 유형별 스코어 · Fusion" },
          { value: "Zero", label: "백본 재학습 비용", sub: "Frozen Chronos-2 추론 적응" },
          { value: "3 Types", label: "혼합 변수 통합", sub: "Continuous · Binary · Categorical" }
        ],
        takeaway: "거대 파운데이션 모델을 무작정 파인튜닝하지 않고, 도메인 데이터 특성에 맞춘 영리한 후처리·보정으로 한계를 돌파했습니다."
      },
      figures: [timeseriesFigure],
      highlights: [
        "Chronos-2 백본을 동결(Freeze)한 상태에서 연속형·이진·범주형 각 변수 특성에 맞는 채널별 보정 기법 설계",
        "변수 유형마다 다른 오차 분포를 보정하는 Type-Aware 이상 스코어링 및 안정적 점수 결합(Stable Score Fusion) 단독 설계·구현",
        "TSB-AD-M 혼합형 다변량 이상 탐지 벤치마크에서 추론 단계 적응만으로 유의미한 성능 향상 검증 (세부 사내 실험 수치 비공개)"
      ],
      stack: ["Chronos-2", "PyTorch", "Time-Series", "Anomaly Detection", "Score Fusion"]
    },
    {
      id: "proj-network-traffic",
      scope: "academic",
      scopeLabel: "대학 · 산학",
      tone: "cyber",
      toneLabel: "Spatiotemporal Graph · IMCOM 2025 Co-First",
      cover: "assets/fig-traffic-arch.png",
      title: "Network Traffic and Cyberattack Prediction",
      category: "시공간 그래프 · 네트워크 보안",
      status: "IMCOM 2025 공동 제1저자",
      period: "2024.08 — 2024.12",
      organization: "성균관대학교 (기여도 40%)",
      summary: "패킷 트래픽의 시공간 패턴(ConvLSTM)과 네트워크 서비스·포트 간 관계 표현(GAT)을 결합해 리소스 수요 예측과 사이버 공격 유형 분류를 함께 수행한 하이브리드 딥러닝 연구입니다.",
      story: {
        oneLiner: "네트워크의 '시간 흐름'과 '서비스 연결 지도'를 함께 읽어 사이버 공격을 정밀 분류하는 하이브리드 AI",
        why: "DDoS·Botnet 같은 사이버 공격은 특정 포트와 프로토콜 연결을 타고 번집니다. 시간 그래프만 보는 기존 모델은 드물지만 치명적인 공격 유형을 놓치기 쉬웠습니다.",
        how: "트래픽의 시간·공간 격자를 보는 ConvLSTM과 프로토콜·포트 연결망을 보는 그래프 어텐션(GAT)을 융합하고, 소수 공격 클래스에 집중하도록 Focal Loss를 적용했습니다.",
        result: "CICIDS2018 평가에서 ConvLSTM 단독 대비 Macro F1 13.3% 상대 향상(0.5008→0.5675), Weighted F1 0.8805를 달성하고 예측 오차와의 균형까지 분석해 IMCOM 2025 공동 제1저자로 발표했습니다.",
        metrics: [
          { value: "+13.3%", label: "Macro F1 상대 향상", sub: "0.5008 → 0.5675 (CICIDS2018)" },
          { value: "0.8805", label: "Weighted F1", sub: "기존 ConvLSTM 0.8417 대비 개선" },
          { value: "IMCOM 25", label: "공동 제1저자", sub: "IEEE 정식 출판 및 DOI 등재" }
        ],
        takeaway: "격자(Grid) 표현과 관계(Graph) 표현의 장점을 결합하고, 성능 향상뿐 아니라 예측 오차 trade-off까지 투명하게 검증했습니다."
      },
      figures: [trafficFigure],
      diagramKeys: ["traffic-hybrid"],
      highlights: [
        "트래픽 데이터 전처리 및 ConvLSTM(그리드 표현) + Graph Attention Network(관계 표현) + Focal Loss 융합 구조 연구 참여",
        "CICIDS2018 평가(Table II): ConvLSTM 단독 대비 Macro F1 0.5008 → 0.5675 (+13.3% 상대 향상), Weighted F1 0.8417 → 0.8805 개선",
        "예측 오차(Forecast MAE 0.0506 → 0.0597)와의 trade-off 분석 포함 · IMCOM 2025 공동 제1저자 게재"
      ],
      links: [
        { label: "IEEE DOI", url: "https://doi.org/10.1109/IMCOM64595.2025.10857558" }
      ],
      stack: ["ConvLSTM", "GAT", "Focal Loss", "Spatiotemporal", "PyTorch"]
    },
    {
      id: "proj-industrial-ad",
      scope: "academic",
      scopeLabel: "대학 · 산학",
      tone: "industrial",
      toneLabel: "Industrial Vision & Synthesis · SEMES",
      cover: "assets/fig-industrial-ad.png",
      title: "Industrial Anomaly Detection & Defect Image Synthesis",
      category: "산업 비전 · 이상 탐지·합성",
      status: "산학 연구 · 논문 투고",
      period: "2023.09 — 2026.08",
      organization: "성균관대학교 / SEMES 산학연구 (기여도 20%)",
      summary: "산업 공정 영상에서 검사 영역(ROI)을 탐지해 결함을 검출하고, 희소한 결함 데이터를 보완하기 위해 정상·결함 특징을 결합한 이상 이미지 합성을 연구한 장기 산학 프로젝트입니다. (사내 비공개 수치·이미지 제외)",
      story: {
        oneLiner: "반도체·공정 현장의 드문 불량을 정확히 찾아내고, 부족한 불량 사진까지 직접 만들어 학습시키는 산업 비전 AI",
        why: "실제 제조 라인은 99% 이상이 정상 제품이라 AI를 가르칠 '불량 사례 사진'이 턱없이 부족하고, 고해상도 영상에서 검사 영역을 먼저 정교하게 잘라내야 합니다.",
        how: "YOLO로 검사 관심 영역(ROI)을 찾아낸 뒤 연속 메모리 기반 이상 탐지기(CRAD)로 결함을 판정하는 파이프라인에 기여하고, 정상 특징과 결함 특징을 결합해 학습용 이상 이미지를 합성하는 연구에 참여했습니다.",
        result: "약 3년간의 장기 산학 과제를 통해 공정 검사 파이프라인 검증에 기여하고, 2025년 이상 이미지 합성 관련 학회 논문 투고에 참여했습니다. (보안상 사내 수치·이미지 비공개)",
        metrics: [
          { value: "3년", label: "장기 산학 수행", sub: "2023.09 — 2026.08 (SEMES)" },
          { value: "Dual-Track", label: "탐지 + 합성 결합", sub: "YOLO·CRAD 검출 & 결함 이미지 합성" },
          { value: "2025", label: "학회 논문 투고", sub: "이상 이미지 합성 연구 참여" }
        ],
        takeaway: "현장 데이터 불균형 문제를 '검사 파이프라인 정밀화'와 '합성 데이터 생성' 두 축으로 풀어낸 실전 산업 비전 경험입니다."
      },
      figures: [industrialAdFigure],
      highlights: [
        "YOLO 기반 검사 영역(ROI) 자동 탐지 및 CRAD(Continuous Memory Representation for Anomaly Detection) 결함 검출 파이프라인 기여",
        "희소 결함 데이터 부족을 보완하기 위해 정상 영상 특징과 결함 특징을 결합하는 이상 이미지 합성 연구 참여",
        "산업 공정 데이터 대상 팀 검증 완료 및 2025년 이상 이미지 합성 학회 논문 투고 참여 (사내 정량 수치 비공개)"
      ],
      stack: ["YOLO", "CRAD", "Anomaly Detection", "Defect Synthesis", "PyTorch"]
    },
    {
      id: "proj-ksl",
      scope: "academic",
      scopeLabel: "대학 · 산학",
      tone: "vision",
      toneLabel: "Real-Time Video AI · Best Capstone Award",
      cover: "assets/fig-ksl-system.png",
      title: "한국수어(KSL) 실시간 인식 및 GPU 웹 서빙",
      category: "컴퓨터 비전 · 배포",
      status: "최우수작품상",
      period: "2023.09 — 2024.01",
      organization: "성균관대학교 종합설계프로젝트 · 4인 팀 (기여도 60%)",
      summary: "일상 한국수어 9개 단어(안녕하세요·연락하다·반갑다·수고하다·다음·감기·다시·조심하세요·만나다)를 영상으로 실시간 분류하고 GPU 웹 서비스로 배포한 종합설계 최우수작품상 프로젝트입니다.",
      story: {
        oneLiner: "웹캠 앞에서 수어로 말하면 실시간 자막으로 번역해 주는 24배 GPU 가속 수어 인식 웹 서비스",
        why: "농인과 청인이 일상에서 소통할 때 별도 장비 없이 웹 브라우저만으로 수어 동작을 실시간 인식해 주면 좋겠지만, 영상 AI는 CPU에서 너무 느려(초당 8프레임) 실시간 서비스가 불가능했습니다.",
        how: "팀원들과 다양한 각도로 9개 수어 영상을 직접 촬영하고 7종 동영상 증강으로 데이터를 불린 뒤, ResNet + BiLSTM으로 동작 시퀀스를 학습시켰습니다. 이어 MATLAB 모델을 ONNX로 변환하고 FastAPI·NVIDIA-Docker로 GPU 가속 웹 서버를 구축했습니다.",
        result: "9개 수어 단어 테스트 정확도 99.3%(경량 ResNet-18도 증강으로 92.2%→98.1%)를 달성했고, 추론 속도를 120ms(CPU)에서 5ms(GPU·200 FPS)로 24배 끌어올려 2023 졸업작품 최우수작품상을 받았습니다.",
        metrics: [
          { value: "99.3%", label: "9개 단어 정확도", sub: "ResNet-101 · 경량 ResNet-18 98.1%" },
          { value: "24× 가속", label: "GPU 추론 단축", sub: "CPU 120ms(8 FPS) → GPU 5ms(200 FPS)" },
          { value: "최우수상", label: "졸업작품 수상", sub: "성균관대 전자전기공학부 (2023)" }
        ],
        takeaway: "데이터 촬영·증강 실험부터 모델 변환(ONNX), Docker GPU 웹 서빙까지 End-to-End로 완주해 수상한 프로젝트입니다."
      },
      figures: [kslFigure],
      highlights: [
        "다양한 각도로 9개 수어 단어 영상 자체 촬영(Train:Val:Test = 6:2:2) 및 7종 동영상 단위 증강(밝기·노이즈·속도 0.5–2×·그레이스케일·컬러지터·인코딩·회전 ±10°) 설계",
        "6종 CNN 백본(AlexNet 59.4% ~ ResNet-101 94.1%) 및 하이퍼파라미터(FPS·Batch·Optimizer·LR·BiLSTM Units·Dropout) 체계적 비교: 증강 적용 ResNet-101 99.3%(672 MB), 경량 ResNet-18 98.1%(187 MB, +5.9%p 향상)",
        "MATLAB(.mat) 모델을 ONNX로 변환 후 NVIDIA-Docker(CUDA·cuDNN) + FastAPI 실시간 스트리밍 추론 서버 구축: 모델 추론 시간 0.12s(CPU, 8 FPS) → 0.005s(GPU, 200 FPS, 24배 가속)"
      ],
      stack: ["MATLAB", "ResNet", "BiLSTM", "ONNX", "FastAPI", "CUDA", "Docker"]
    },
    {
      id: "proj-ai-scanner",
      scope: "academic",
      scopeLabel: "대학 · 산학",
      tone: "retail",
      toneLabel: "Multi-View Retail Vision · Tech Transfer",
      cover: "assets/fig-ai-scanner.png",
      title: "AI Scanner for Unmanned Retail Systems (무인결제 상품 인식)",
      category: "컴퓨터 비전 · 무인결제",
      status: "산학 연구 · 기술이전 참여",
      period: "2022.03 — 2023.05",
      organization: "성균관대학교 / 기산전자 산학연구 (기여도 50%)",
      summary: "다중 카메라 무인결제 환경에서 여러 상품이 함께 놓인 장면으로부터 개별 상품을 자동 크롭·분리하고, 카메라별 분류기 결과를 앙상블해 상품을 인식하는 파이프라인을 개발한 산학 프로젝트입니다. (사내 비공개 수치·이미지 제외)",
      story: {
        oneLiner: "무인매장 계산대 위에 물건을 여러 개 올려두어도 카메라 3대가 각 상품의 종류를 한 번에 맞히는 AI 스캐너",
        why: "무인결제 트레이에 과자·음료를 한꺼번에 올리면 상품끼리 서로 가리거나 라벨이 뒤집혀 단일 카메라와 기본 분류기만으로는 오인식이 잦았습니다.",
        how: "OpenCV 배경 차영상과 형태학 연산으로 겹친 상품을 개별 이미지로 자동 분리(Detectron2·Mask R-CNN 대안과 비교 검증)하고, 좌·우·상단 3개 카메라 전용 분류기의 판단을 앙상블로 결합했습니다.",
        result: "다중 상품 환경의 인식 안정성을 크게 끌어올려 기산전자 산학 기술이전 1건에 참여하며 실제 산업 적용으로 이어졌습니다. (보안상 사내 정량 수치·이미지 비공개)",
        metrics: [
          { value: "50%", label: "핵심 파이프라인 기여", sub: "자동 크롭·분리 & 3시점 앙상블" },
          { value: "3-View", label: "다중 시점 카메라", sub: "Left · Right · Top 가림 보완" },
          { value: "기술이전", label: "산학 성과 1건", sub: "기산전자 무인결제 시스템 적용" }
        ],
        takeaway: "고전 영상처리(OpenCV)와 딥러닝 대안(Mask R-CNN)을 냉정히 비교해 현장 속도와 확장성에 맞는 해법을 선택한 경험입니다."
      },
      figures: [aiScannerFigure],
      highlights: [
        "L/R/T 3시점 RGB·Depth 다중 상품 장면에서 OpenCV 배경 차영상 및 형태학(Morphology) 연산으로 개별 상품 자동 크롭·객체 분리 파이프라인 개발",
        "신규 상품 추가 환경에서의 일반화·속도 비교를 위해 PyTorch Detectron2 · Mask R-CNN 기반 객체 분할 대안 모델 성능 평가 수행",
        "가림(Occlusion)·라벨 회전 보완용 3시점 카메라별 분류기 앙상블 결합 기여 및 기산전자 산학 기술이전 1건 참여"
      ],
      stack: ["OpenCV", "Detectron2", "Mask R-CNN", "Multi-View Ensemble", "PyTorch"]
    },
    // --- 독립 연구 및 구현 ---
    {
      id: "proj-ax-monitor",
      scope: "personal",
      tone: "command",
      cover: axMonitorFigure.src,
      title: "AX Monitor",
      category: "AI 시스템 · 개발 도구",
      status: "관측 중",
      period: "2026.12 — 현재",
      summary: "AI 작업의 사용량과 PC 자원을 로컬에서 관측하고, AX Guard로 검토할 진단 신호를 고르는 개발 도구입니다.",
      experiments: axExperiments,
      followUp: {
        title: "12월 16~17일 · 1분 자동 수집 관측",
        body: "한국 시각 12월 16일 05:10:25부터 17일 03:28:49까지 로컬 수집기가 기록한 시스템 자원 표본 1,338개를 확인했습니다. CPU·메모리·GPU 계측의 지속 여부를 점검했습니다. 실험과 일상 사용을 구분한 효율 비교는 후속 분석 과제입니다."
      },
      recentUpdates: [{
        title: "12월 18일 · AX Guard v1.1 경보 우선순위와 피드백",
        body: "반복이 적은 실시간·병렬 조회와 장기 세션의 완만한 재압축은 우선순위를 낮췄습니다. 60분 이내 급속 재압축은 즉시 검토 대상으로 유지하고, 경보에 수동 판정을 남기는 기능을 추가했습니다. 단위 테스트 19건을 통과했고, 동일 48시간 기록에서 조회 5건과 장기 재압축 7건의 우선순위를 낮췄습니다. 일일 알림 한도 초과로 낮아진 건수는 14건에서 3건으로 줄었습니다. 수동 라벨 1건으로는 전체 정밀도를 추정하기 어렵습니다."
      }, {
        title: "12월 18~21일 · 일일 자원 샘플링",
        body: "매일 22:02경 약 35초에 10회씩 기록한 최근 4회 자원 관측을 확인했습니다. 21일 표본의 평균 CPU 사용률은 19.74%, GPU 보드 전력은 161.43 W였습니다. 순간 표본을 하루 평균이나 전체 PC 전력으로 환산하지 않았습니다."
      }, {
        title: "12월 17일 · AX Guard v1 실시간 진단",
        body: "사용량 한도, 반복 상태 조회, 대화 문맥 급증, 연속 중단, 메모리 부족을 살피는 로컬 진단 엔진을 구현했습니다. 관측 저장소는 읽기 전용으로 열고 진단을 별도 저장했습니다. 단위 테스트 15건과 최근 48시간 기록 재검증을 마쳤으며, 관측 모드에서 알림 후보를 계산해 로컬에 남겼습니다."
      }],
      story: {
        why: "AI 작업량과 PC 자원 변화가 따로 기록돼 어떤 업무에 사용량이 집중되는지 비교하기 어려웠습니다.",
        how: "CPU·메모리·GPU 전력과 토큰 사용량을 1분 단위로 모았습니다. 작업을 자동 분류하고, 분류가 어려운 작업은 별도로 남겼습니다. 자원 사용과 토큰 급증을 후보로 표시하고, 요청에 관련 요약을 붙이는 자동 문맥 연동도 시험했습니다.",
        result: "기본 환경, AX 자동 문맥, 외부 문맥 도구, 두 기능을 함께 쓴 환경에서 같은 과제 5개씩을 비교했습니다. 답변 20개는 모두 정답과 일치했지만 캐시와 도구 재시도의 영향이 섞였습니다. 자동 문맥은 일시 정지하고 외부 연동을 해제한 뒤 로컬 수집을 계속했습니다.",
        metrics: [
          { value: "19 / 19", label: "AX Guard v1.1 단위 테스트", sub: "경보 규칙과 피드백 저장 검증" },
          { value: "14건 → 3건", label: "일일 알림 한도 초과 건수", sub: "v1 → v1.1 · 동일한 최근 48시간 기록 재평가" },
          { value: "1분", label: "자원 수집 주기", sub: "첫날 중간 집계 145개 표본" },
          { value: "4개 조건", label: "문맥 전달 방식 비교", sub: "캐시된 입력과 새로 처리한 입력을 구분해 집계" }
        ]
      },
      figures: axMonitorFigures,
      stack: ["Python", "Windows", "로컬 자원 계측", "토큰 집계"],
      links: []
    },
    {
      id: "proj-soundr-orientation",
      parentId: "proj-soda",
      scope: "personal",
      tone: "acoustic",
      title: "Soundr 발화 방향 실험",
      category: "공간 음향",
      status: "실험 중",
      period: "2026.12 — 현재",
      summary: "4채널 음성으로 화자가 바라보며 말하는 방향을 추정하고, 기존 방과 학습에서 제외한 새 방에서 오차를 검증했습니다.",
      experiments: soundrExperiments,
      recentUpdates: [{
        title: "12월 20일 · 기본 데모 V88의 실제 속도 재생",
        body: "48kHz 4채널 float32 WAV 8개를 약 126분 40초 동안 실제 속도로 재생했습니다. 0.1초마다 새 추정 76,003개를 출력했고, 입력 도착부터 로컬 JSON 발행까지 95%가 73.81ms 이내였습니다. 이 경로의 100ms 초과와 누락은 0회였습니다. 데스크톱 예제의 마이크 연결·오류 처리는 모의 장치로 확인했으며 실물 마이크와 전체 표시 지연은 파일 처리 수치에 포함되지 않습니다."
      }, {
        title: "12월 21~22일 · 새 방의 개선 폭과 지연 검증",
        body: "V112는 고정 시험에서 A 23.94°·B 35.66°였지만 녹음 단위 오차 차이의 95% 구간은 두 방 모두 0을 포함했고, 전체 재생에서 최대 438ms가 걸렸습니다. V116과 V130C는 저장된 시험 출력을 결합해 채점했습니다. V130C는 A 22.95°·B 36.30°였고, 별도 개발 녹음의 실속도 재생 1,800회 중 10회가 100ms에 도달하거나 넘었습니다. 기본 데모는 V88을 유지했습니다."
      }, {
        title: "12월 18~19일 · V81 검산과 대형 모델 대조",
        body: "같은 시험 3,059구간의 통합 DOV 평균은 V49 32.12°, V60 고정 결합 30.89°였습니다. V81은 개발에서 기준에 못 미쳐 A/B를 다시 채점하지 않았습니다. V82는 15회 본학습과 별도 방 제외 학습 6회를 마쳤습니다. V49에 대형 모델을 대입하면 이식만 A 25.98°·B 36.84°, 이식에 초기 가중치 설계를 더하면 A 26.10°·B 36.53°였습니다. 한 방 전체를 뺀 별도 대조에서는 72.29°에서 67.48°로 줄었지만 본시험과 학습·조향 조건이 다릅니다."
      }, {
        title: "12월 17~18일 · 4채널 추적 기준 모델과 후보 검증",
        body: "개발 검증에서 정한 V49를 당시 공통 기준 모델로 유지했습니다. V53의 기존 방 개선은 새 방에서 재현되지 않았습니다. V60 고정 결합 후보는 기존 방에서 오차를 줄였으나 새 방의 변화는 불확실했습니다."
      }],
      story: {
        why: "소리가 들어오는 방향은 마이크 기준으로 비교적 잘 잡혀도, 화자가 어느 쪽을 향해 말하는지는 새 방에서 추정하기 어려웠습니다.",
        how: "고정 시험 두 곳에서 기존 발화 시점 표시를 이용한 추적과 마이크 음향만으로 갱신하는 연속 추적을 따로 평가했습니다. 발화 방향(DOV)은 화자가 향한 쪽, 도래 방향(DOA)은 배열에서 소리가 오는 쪽입니다.",
        result: "같은 A/B 음향 시험에서 V83 대비 데모 기본 경로 V88의 발화 방향 평균 오차가 24.50°→24.10°, 36.37°→35.91°로 줄었습니다. 90° 이상 오판은 각각 22→24건, 91→92건으로 늘었습니다. 새 방은 두 화자의 녹음 4개에 한정되며 평균 20°는 후속 연구 목표입니다.",
        metrics: [
          { value: "36.37° → 35.91°", label: "새 방 평균 발화 방향 오차", sub: "V83 → V88 · 4채널 · 같은 시험 1,598구간" },
          { value: "24.50° → 24.10°", label: "기존 방 평균 발화 방향 오차", sub: "V83 → V88 · 4채널 · 같은 시험 1,461구간" },
          { value: "5.27°", label: "새 방 평균 도래 방향 오차", sub: "V88 · 마이크 배열 기준 · 같은 시험 1,598구간" },
          { value: "73.81 ms", label: "입력 도착 → JSON 발행 95백분위", sub: "V88 · 8개 녹음 실제 속도 재생 · 76,003회 · 장치와 화면 지연 제외" }
        ]
      },
      stack: ["4채널 음성", "다중 과제 학습", "방 분리 평가"],
      links: []
    },
    {
      id: "proj-cmu-dov-audit",
      parentId: "proj-soda",
      scope: "personal",
      tone: "acoustic",
      title: "CMU 발화 방향 추정 모델 연구",
      category: "공간 음향 · 발화 방향 추정",
      status: "실험 검증 완료",
      period: "2026.12",
      summary: "공개 CMU DoV의 방향 라벨을 검증하고 4채널 발화 방향 추정 모델을 학습했습니다. 새 화자와 문장을 분리해 8방향 예측 성능을 평가했습니다.",
      experiments: cmuExperiments,
      recentUpdates: [{
        title: "12월 22일 · 고정 1m 등록과 무등록 발화 평가",
        body: "같은 지점에서 8방향을 등록한 V119는 960건의 8방향 정확도를 66.15%에서 77.40%로 높였습니다. 다른 자리의 등록을 적용했을 때 90° 이상 오판은 277건이었고 자동 위치 검사 V126은 오수락 한도를 초과했습니다. 무등록 V129는 두 시행 교대에서 67.99%→78.54%, 새 화자와 짧은 호출에서 54.27%→57.08%였습니다. 후자의 90° 이상 오판은 242→302건으로 늘어 연구용에 한정했습니다."
      }, {
        title: "12월 17일 · CMU 발화 방향 특징의 Soundr 전이",
        body: "CMU의 같은 문장으로 녹음한 학습 발화 3,456개에서 배열에 대한 상대 각도 특징을 학습해 Soundr에 적용했습니다. Soundr의 고정 시험에서 V56은 기존 방 27.08°·새 방 39.11°로 V49 기준 모델보다 오차가 커 채택을 보류했습니다. CMU의 기존 8방향 평가와 점수 단위가 다릅니다."
      }],
      story: {
        why: "발화 내용이나 화자에 익숙해져서 얻은 점수와 음향으로 방향을 추정한 성능을 가려내기 위해 화자·문장·녹음 세션을 분리했습니다.",
        how: "초기 감사에서 6채널 WAV 69,120개를 검사해 1초 이상인 발화 후보 10,776개를 찾았습니다. 후속 학습에서는 무결성을 확인한 원음 4채널 발화 9,641개에서 각 발화의 가운데 1초를 사용했습니다.",
        result: "같은 V42 시험 1,131개에서 균형 정확도는 22.41%에서 C3의 47.81%로 올랐습니다. 참값은 45° 단위로 지정한 발화 자세입니다. 연속 3차원 자세와 새 방 성능은 Soundr에서 따로 평가했습니다.",
        metrics: [
          { value: "22.41% → 47.81%", label: "8방향 균형 정확도", sub: "잠금 V42 MLP → C3 · 새 화자와 새 문장 1,131개" },
          { value: "70.58° → 31.79°", label: "8구간 평균 각도 오차", sub: "같은 시험 · 방향별 평균을 동일하게 반영" }
        ]
      },
      stack: ["Python", "원음 4채널", "위상·IPD", "DOV·DOA 공동 학습"],
      links: [{ label: "공개 데이터 출처", url: "https://github.com/FIGLAB/DirectionOfVoice" }]
    },
    {
      id: "proj-dialogue-qa",
      scope: "personal",
      tone: "studio",
      title: "한국어 대화 분기 검증",
      category: "생성형 AI · 평가 도구",
      status: "실험 중",
      period: "2026.12",
      summary: "로컬 언어 모델이 대화에서 맥락을 유지하고 종료 요청을 따르는지 재현 가능한 테스트로 검증했습니다.",
      story: {
        why: "잘 나온 단일 답변만으로는 입력 하나가 달라졌을 때와 여러 턴이 지난 뒤에도 맥락을 지킬지 알기 어려웠습니다.",
        how: "동일한 앞선 턴에서 다음 입력만 바꾼 사례와 대기·종료 요청을 포함한 시험을 구성했습니다. 모델과 생성 조건을 고정하고 요청 이력과 응답 종료 상태를 비교했습니다.",
        result: "9개 사례의 응답 32개에 잘림이 없었습니다. 일부 종료 요청에 질문을 덧붙인 사례가 있어 중단 의사 준수는 과제로 남겼습니다.",
        metrics: [
          { value: "9개", label: "대화 분기 사례", sub: "같은 문맥에서 후속 입력을 바꿔 비교" },
          { value: "32개", label: "응답 종료 상태 확인", sub: "잘림 0건 · 맥락 유지 및 종료 요청 별도 판정" }
        ]
      },
      stack: ["Python", "로컬 언어 모델", "회귀 테스트"],
      links: []
    },
    {
      id: "proj-daily-brief",
      scope: "personal",
      tone: "editorial",
      title: "Daily Brief",
      category: "웹 애플리케이션",
      status: "운영 중",
      period: "2026.12 — 현재",
      summary: "발행일별 자료를 탐색할 수 있는 정적 브리핑 사이트입니다.",
      story: {
        why: "브리핑이 쌓여도 과거 호와 개별 항목으로 바로 이동하고, 포트폴리오에서도 같은 탐색 경험을 유지할 필요가 있었습니다.",
        how: "발행일·분류·항목을 주소로 구분하고 검색, 아카이브, 북마크를 구현했습니다. 편집자 해설은 분리한 데이터로 표시하고 포트폴리오와 공통 테마를 사용했습니다.",
        result: "데스크톱과 모바일에서 두 사이트 사이의 메뉴 이동을 확인했습니다. 브리핑은 정적 데이터와 브라우저 기능으로 동작합니다."
      },
      stack: ["HTML", "CSS", "JavaScript", "브라우저 저장소"],
      links: [{ label: "Daily Brief 열기", url: "./manduk-briefing/index.html" }]
    },

    // --- 개인 프로젝트 (전체 보기 맨 마지막 배치) ---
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
    "2026-12-22": {
      title: "새 방 방향 추적과 CMU 8방향 검증",
      lead: "Soundr의 고정 결합 후보를 새 방까지 검산하고, CMU의 고정 위치 등록과 무등록 8방향 실험을 정리했습니다."
    },
    "2026-12-21": {
      title: "방향 보정 후보와 일일 자원 관측",
      lead: "Soundr 방향 보정 후보를 같은 시험 녹음에서 비교하고, AX Monitor의 최근 4회 자원 관측을 확인했습니다."
    },
    "2026-12-20": {
      title: "4채널 실속도 재생과 데스크톱 데모",
      lead: "기존 4채널 녹음과 모의 장치에서 Soundr 데모를 검증했습니다. 파일을 실제 속도로 재생해 새 추정값의 처리시간을 측정했습니다."
    },
    "2026-12-19": {
      title: "공간 모델 초기화와 방향 갱신",
      lead: "Soundr의 대형 공간 모델 초기화와 0.1초 추정 갱신을 각각 검증했습니다."
    },
    "2026-12-18": {
      title: "로컬 경보 튜닝과 4채널 방향 검산",
      lead: "한국 시각 02:16 이후 기록입니다. AX Guard v1.1의 경보와 피드백을 검증하고 Soundr 4채널 고정 기준의 오차를 재검산했습니다."
    },
    "2026-12-17": {
      title: "새 방 발화 방향 추적과 로컬 진단 검증",
      lead: "한국 시각 12월 17일 03:29 이후부터 18일 02:16까지의 개발 기록입니다. Soundr의 연속 음향 추적과 CMU 데이터 전이를 검증하고, AX Monitor의 로컬 진단을 점검했습니다. 18일 새벽에는 서사형 대화 모델과 한국어 대사 합성을 비교했습니다.",
      periods: {
        daytime: "12월 17일 · 03:29 이후",
        overnight: "12월 18일 새벽 · 02:16까지"
      }
    },
    "2026-12-16": {
      title: "발화 방향 모델 검증과 로컬 시제품 실험",
      lead: "한국 시각 12월 16일 05:10 이후부터 17일 03:29까지의 기록입니다. CMU와 Soundr의 발화 방향 평가를 각각 검산했고, AX Monitor의 자동 수집과 SONG2 음높이 계측을 확인했습니다.",
      periods: {
        daytime: "12월 16일 · 05:10 이후",
        overnight: "12월 17일 새벽 · 03:29까지"
      }
    },
    "2026-12-15": {
      title: "발화 방향 검증과 로컬 도구 개발",
      lead: "12월 15일에는 공간 음향 모델과 외부 평가 자료를 검증하고, 웹 화면과 로컬 음성·대화 도구를 다듬었습니다. 16일 새벽에는 자원 관측 도구와 정적 브리핑을 확인하고, 4채널 음향 모델을 비교했습니다.",
      periods: {
        daytime: "12월 15일",
        overnight: "12월 16일 새벽"
      },
      figures: [axMonitorFigure]
    },
    "2026-12-14": {
      title: "오프라인 여행 가이드 제작과 음향 실험",
      lead: "14일에는 연결 없이도 열 수 있는 여행 가이드를 만들었습니다. 15일 새벽에는 3D 음향 포트폴리오 미리보기, 단일 마이크 방향 판별을 실험했습니다.",
      figures: [
        {
          src: "assets/fig-devlog-1214-travel-guide.png",
          alt: "여행 가이드가 코스와 지도를 보여주고, 브라우저 저장과 독립 HTML 두 방식으로 오프라인 열람을 지원하는 개념도",
          badge: "12월 14일 · 여행 가이드",
          title: "연결이 끊겨도 열 수 있는 여행 가이드",
          caption: "코스와 지도는 브라우저에 미리 저장하거나, 독립 HTML로 내려받아 인터넷 없이 열 수 있습니다."
        },
        {
          src: "assets/fig-devlog-1214-acoustic-directions.png",
          alt: "왼쪽은 화자가 바라보며 말하는 쪽, 오른쪽은 마이크 배열에서 음원 쪽을 가리키는 방향을 보여 주는 두 그림",
          badge: "12월 15일 새벽 · 포트폴리오",
          title: "발화 방향과 소리의 도래 방향",
          caption: "발화 방향은 화자의 시점을, 도래 방향은 마이크 배열의 시점을 기준으로 합니다."
        }
      ],
      insights: [
        {
          title: "12월 14일 · SONG2 Studio 대화와 기억 검수",
          body: "로컬 메신저형 화면에서 대화 노트와 선택한 기억을 새 대화로 가져가는 흐름을 점검했습니다. 호칭 제안, 조언을 원치 않는 요청, 원고 속 사건의 전후 관계를 구분하도록 응답 규칙을 고치고, 같은 질문을 다시 실행해 이전 오류가 재현되는지 확인했습니다."
        },
        {
          title: "12월 14일 · SONG2 Studio 모델 선택과 대사 편집",
          body: "후보 모델을 같은 질문과 원고 조건에서 비교했습니다. 익숙한 대화의 자연스러움과 새 문장에서의 화자·사실 혼동을 함께 살핀 뒤 기존 모델을 유지했습니다. 대사 선택과 오류 점검은 내부 검수 단계였으며, 독립 사용자 평가는 남아 있습니다."
        },
        {
          title: "12월 14일 · SONG2 Studio 한국어 음성 합성 예비 실험",
          body: "참조 음성에 따라 같은 문장이 얼마나 또렷하게 들리는지 비교하고, 같은 대사를 반가움과 걱정으로 읽는 청취 샘플을 만들었습니다. 자동 평가와 대조 청취 자료는 후속 검수용이며, 개인화 음성의 표현력에 대한 최종 판정은 보류했습니다."
        },
        {
          title: "12월 15일 새벽 · SONG2 Studio 개인화 음성 연결",
          body: "새 문장으로 참조 음성 선택을 재검증하고, 숫자·약어 읽기와 상황별 강세를 비교했습니다. 로컬 대화 화면에 개인화 음성 재생을 연결해 첫 재생까지의 시간을 점검했습니다. 장면별 대사를 비교할 웹툰형 화면 시안과 평가 문항을 만들었고, 다인물 음성과 감정 전달은 후속 청취 검증 과제로 남겼습니다."
        }
      ]
    },
    "2026-12-10": {
      title: "에이전트 역할 인수인계와 작업 기록 정리",
      lead: "공통 규칙과 상태 문서를 통해 역할을 인계하고 포트폴리오의 날짜별 기록을 연결했습니다."
    },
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
          body: "휴지통 이동, undo_log.json 기록, 비공개 자료 분리 규칙을 AGENTS.md에 박아두면 빠르고 안전합니다."
        }
      ]
    }
  },

  logs: [
    {
      id: "log-20261222-02", date: "2026-12-22",
      title: "CMU 8방향 · 고정 위치 등록과 무등록 비교",
      category: "학습", projectIds: ["proj-soda", "proj-cmu-dov-audit"], projectLinks: true,
      summary: "같은 1m 위치 등록, 같은 사람의 시행 교대, 새 화자와 짧은 호출을 각각 평가했습니다.",
      done: [
        "같은 1m 위치 960건의 평균 수평 오차를 16.97°→11.53°로 줄였습니다. 자동 위치 확인은 잘못된 등록을 76/1,280건 받아들여 사전 한도를 넘었습니다.",
        "같은 사람·문장·공간에서 시행을 교대한 11,520건은 67.99%→78.54%였습니다. 새 화자의 짧은 호출 2,880건은 별도로 평가했습니다."
      ],
      learned: "고정 위치에서 방향을 등록한 결과는 등록 없이 처음 듣는 화자를 맞히는 성능과 구분했습니다.",
      tags: ["CMU DoV", "V119", "V129", "고정 위치", "8방향"]
    },
    {
      id: "log-20261222-01", date: "2026-12-22",
      title: "Soundr V130C · 고정 결합과 지연 검산",
      category: "학습", projectIds: ["proj-soda", "proj-soundr-orientation"], projectLinks: true,
      summary: "사전에 정한 결합을 고정 시험의 저장 출력과 별도 개발 녹음에서 검산했습니다.",
      done: [
        "같은 3,059구간 채점에서 기존 방의 90° 이상 오판은 24→15건, 새 방은 92→88건이었습니다.",
        "별도 개발 녹음 세 개를 1분씩 실제 속도로 재생했습니다. 입력 도착→JSON 발행 95백분위는 녹음별 95.82~97.64ms였으며 1,800회 중 10회가 100ms에 도달하거나 넘었습니다."
      ],
      learned: "새 방의 녹음 단위 짝 차이 95% 구간은 −0.75°~+1.43°입니다. 시험의 정확도는 저장 출력의 결합으로 계산했고, 지연은 개발에서 따로 측정했습니다.",
      tags: ["Soundr", "V130C", "DOV", "재생 지연", "새 방"]
    },
    {
      id: "log-20261221-02", date: "2026-12-21",
      title: "AX Monitor · 4일 일일 자원 관측",
      category: "자동화", projectIds: ["proj-ax-monitor"], projectLinks: true,
      summary: "12월 18~21일 22:02경에 매일 약 35초 동안 자원을 10회씩 표본으로 모았습니다.",
      done: [
        "4회 모두 CPU·메모리와 GPU 보드 전력의 측정 범위를 확인했습니다.",
        "GPU 보드 전력의 표본 평균은 날짜순으로 24.07 W, 178.84 W, 56.14 W, 161.43 W였습니다."
      ],
      learned: "이 표본으로 하루 평균이나 PC 전체 소비전력을 추정할 수 없습니다.",
      tags: ["AX Monitor", "시스템 자원", "관측", "GPU"]
    },
    {
      id: "log-20261221-01", date: "2026-12-21",
      title: "Soundr V112·V116 · 보정 후보의 정확도와 지연",
      category: "학습", projectIds: ["proj-soda", "proj-soundr-orientation"], projectLinks: true,
      summary: "두 대형 모델의 음성 추적 결합과 반사음 보정을 V88과 같은 시험에서 비교했습니다.",
      done: [
        "V112는 녹음 8개를 실제 속도로 재생해 전량을 처리했습니다. 입력 도착부터 결과까지 최대 438ms였습니다.",
        "V116은 기존 76,003개 방향 출력을 고정 규칙으로 결합해 평가했습니다. 실속도는 별도 개발 녹음에서 점검했습니다."
      ],
      learned: "V112의 녹음 단위 오차 차이 95% 구간은 두 방 모두 0을 포함했습니다.",
      tags: ["Soundr", "V112", "V116", "추적", "반사음"]
    },
    {
      id: "log-20261220-01", date: "2026-12-20",
      title: "Soundr V88 · 4채널 재생과 데스크톱 데모",
      category: "학습", projectIds: ["proj-soda", "proj-soundr-orientation"], projectLinks: true,
      summary: "48kHz 4채널 float32 WAV 8개를 실제 속도로 재생하고 데스크톱 예제를 점검했습니다.",
      done: [
        "고정 3,059구간에서 V83 대비 기존 방 24.50°→24.10°, 새 방 36.37°→35.91°를 확인했습니다.",
        "데스크톱 24초 예제의 240개 방향 출력과 모의 입력 장치의 선택·오류 처리를 검증했습니다."
      ],
      learned: "파일 재생의 처리시간은 실물 마이크와 화면 표시까지의 지연을 포함하지 않습니다.",
      tags: ["Soundr", "V88", "V102", "4채널", "WAV", "데모"]
    },
    {
      id: "log-20261219-02", date: "2026-12-19",
      title: "Soundr V86 · 0.1초 방향 갱신 검증",
      category: "학습", projectIds: ["proj-soda", "proj-soundr-orientation"], projectLinks: true,
      summary: "세 개발 녹음의 처음 3분씩을 실제 속도로 재생해 0.5초 방식과 비교했습니다.",
      done: [
        "기존 0.5초 공통 시점에서 V83의 추정 방향을 그대로 재현했습니다.",
        "실제 표시 시각 기준의 별도 개발 200구간에서 평균 오차는 39.33°→38.09°였습니다."
      ],
      learned: "갱신 주기 비교는 개발 녹음이며 A/B 새 시험이나 실물 마이크 측정은 별도입니다.",
      tags: ["Soundr", "V86", "실속도 재생", "갱신 주기"]
    },
    {
      id: "log-20261219-01", date: "2026-12-19",
      title: "Soundr V82 · 대형 공간 모델 초기화 비교",
      category: "학습", projectIds: ["proj-soda", "proj-soundr-orientation"], projectLinks: true,
      summary: "약 1,000만 가중치 규모에서 기존 가중치 이식과 음향 지식 기반 초기화를 같은 시험으로 비교했습니다.",
      done: [
        "본학습 15회, 방 하나를 통째로 뺀 추가 실험 6회를 검산했습니다.",
        "방 제외 실험 6,428구간은 세 초기값을 합쳐 72.29°→67.48°였습니다."
      ],
      learned: "가중치 설계 효과는 방마다 달랐고, 방 제외 실험의 학습과 조향 조건은 본시험과 다릅니다.",
      tags: ["Soundr", "V82", "Large", "가중치 초기화", "WSP"]
    },
    {
      id: "log-20261218-02", date: "2026-12-18",
      title: "AX Guard v1.1 · 경보 정밀도 튜닝과 판정 라벨",
      category: "자동화", projectIds: ["proj-ax-monitor"], projectLinks: true,
      summary: "정상 반복 조회와 완만한 장기 재압축의 경보 우선순위를 조정하고, 수동 라벨과 집계를 붙였습니다.",
      done: [
        "반복 조회 5건과 완만한 장기 재압축 7건의 우선순위를 낮췄습니다.",
        "60분 이내의 급속 재압축 우선순위와 읽기 전용 기준선 수집이 유지되는지 확인했습니다."
      ],
      learned: "수동 라벨은 1건으로, 전체 정밀도 비율을 추정하기에는 표본이 부족합니다.",
      tags: ["AX Monitor", "AX Guard", "경보", "피드백", "백테스트"]
    },
    {
      id: "log-20261218-01", date: "2026-12-18",
      title: "Soundr V81 · 방향 후보 검산과 고정 기준 정리",
      category: "학습", projectIds: ["proj-soda", "proj-soundr-orientation"], projectLinks: true,
      summary: "고해상도 입력의 다중 방향 후보를 개발에서 검증하고 기존 4채널 기준을 정리했습니다.",
      done: [
        "방향 출력 33,486개를 검산하고 미래 음향이 결과에 미치는 영향을 점검했습니다.",
        "V60 후보의 새 방 90° 이상 오판 98개 중 59개가 30~60° 참조 구간에 집중됐습니다."
      ],
      learned: "기존 방 개선이 새 방에서 그대로 나타나지 않았습니다. 전체 평균 20°는 목표로 남았습니다.",
      tags: ["Soundr", "V81", "DOV", "검산", "새 방"]
    },
    {
      id: "log-20261217-01", date: "2026-12-17", periodKey: "daytime",
      title: "Soundr V45–V47 발화 시점 기준 추적과 방 교차검증",
      category: "학습", projectIds: ["proj-soundr-orientation", "proj-soda"], projectLinks: true,
      summary: "고정 발화 시점을 사용하는 시험에서 방향별 신호 강조, 잔향 처리, 추적을 비교했습니다. 새 방 B의 평균 3차원 DOV 오차는 V45 추적 38.47°, V46 보조 결합 37.96°, V47 보조 결합 40.97°였습니다.",
      done: [
        "V45는 추정한 도래 방향을 기준으로 좌표를 바꾸고 여러 마이크의 신호를 합쳐 특정 방향을 강조했습니다. 새 방 V10 기준선 40.26°와 같은 시험 1,598개로 비교했습니다.",
        "V46은 64개 가상 방의 벽 반사와 학습형 추적을 적용했습니다. 개발 검증에서 고정한 보조 결합은 기존 방 A에서 25.87°, 새 방 B에서 37.96°였습니다.",
        "V47은 개발용 방을 한 곳씩 제외해 교차 검증했습니다. 새 방에서 L3 추적은 같은 버전의 이동평균을 47.84°에서 47.26°로 낮췄지만, V46 보조 결합보다 오차가 컸습니다."
      ],
      learned: "발화 방향(DOV)은 화자가 향한 방향, 도래 방향(DOA)은 배열 기준으로 소리가 들어오는 방향입니다. 같은 방에서 두 값을 따로 채점했습니다.",
      tags: ["Soundr", "DOV", "DOA", "새 방", "방 교차검증"]
    },
    {
      id: "log-20261217-02", date: "2026-12-17", periodKey: "daytime",
      title: "Soundr V49 연속 음향 추적과 기준 모델 선정",
      category: "학습", projectIds: ["proj-soundr-orientation", "proj-soda"], projectLinks: true,
      summary: "4채널 음향 단독으로 추적한 V49의 평균 DOV 오차는 기존 방 A 26.56°, 새 방 B 37.20°였습니다. 같은 조건의 V48보다 각각 1.74°, 2.38° 줄었습니다.",
      done: [
        "연속 녹음에서 0.5초마다 방향을 추정하고 0.1초 간격의 출력에는 최근 값을 유지했습니다. 추론이 끝난 뒤 기존 방 1,461개와 새 방 1,598개의 고정 구간을 채점했습니다.",
        "새 방의 V49 도래 방향(DOA) 평균은 5.41°였습니다. 발화 시점 표시를 사용한 비교에서는 같은 V49의 DOV가 A 25.84°·B 37.28°였습니다.",
        "V51 후보는 개발 오차를 33.525°에서 33.407°로 낮췄지만 사전에 정한 0.15° 개선 기준에 미달했습니다. V53은 A 23.71°·B 38.52°였고, 두 환경에 공통으로 쓰는 기준 모델은 V49를 유지했습니다."
      ],
      learned: "모델을 고른 개발 검증과 고정 시험을 구분했습니다. 연속 녹음의 오프라인 재생으로 검증했으며 실제 장치 지연은 아직 측정하지 않았습니다.",
      tags: ["Soundr", "DOV", "DOA", "4채널", "연속 추적"]
    },
    {
      id: "log-20261217-03", date: "2026-12-17", periodKey: "daytime",
      title: "CMU 발화 방향 특징의 Soundr 전이 평가",
      category: "학습", projectIds: ["proj-cmu-dov-audit", "proj-soundr-orientation"], projectLinks: true,
      summary: "CMU DoV의 동일 문장 녹음으로 배운 배열 상대 각도 특징을 Soundr V56에 적용했습니다. 고정 시험에서 기존 방과 새 방 모두 V49보다 오차가 커 채택을 보류했습니다.",
      done: [
        "CMU 학습 발화 3,456개로 마이크 배열 기준 상대 각도를 학습했습니다. 양쪽 배열의 차이를 고려해 마이크 쌍의 시간차를 보정하고 Soundr 데이터에 전이했습니다.",
        "Soundr의 동일 고정 시험에서 V56의 3차원 평균 DOV는 A 27.08°·B 39.11°였습니다. 비교 기준 V49는 A 26.56°·B 37.20°였습니다."
      ],
      learned: "CMU의 8방향 분류와 Soundr의 연속 3차원 각도 추정은 별도의 평가입니다. 다른 배열에서 학습한 특징의 효과는 적용 대상의 고정 시험으로 확인했습니다.",
      tags: ["CMU DoV", "Soundr", "전이 학습", "마이크 배열"]
    },
    {
      id: "log-20261217-04", date: "2026-12-17", periodKey: "daytime",
      title: "AX Monitor 일일 관측과 AX Guard v1 실시간 진단",
      category: "자동화", projectIds: ["proj-ax-monitor"], projectLinks: true,
      summary: "AX Monitor 아래에 사용량과 PC 자원의 이상 징후를 판별하는 로컬 엔진 AX Guard v1을 구현했습니다. 관측 모드에서 외부 알림 없이 진단 후보를 기록했습니다.",
      done: [
        "사용량 한도, 상태 조회 반복, 문맥 급증, 연속 작업 중단, 메모리 부족을 규칙으로 탐지했습니다. 중복 알림 방지와 일일 상한을 적용했습니다.",
        "단위 테스트 15건을 통과했습니다. 과거 48시간 기록을 다시 적용했을 때 PC 표본 2,784개를 읽었고, 기존 계측 저장소는 읽기 전용으로 유지했습니다.",
        "17일 22:02 KST부터 약 35초 동안 PC 자원 표본 10개를 수집했습니다. 이 표본의 평균 CPU 부하는 19.66%, GPU 부하는 48.40%였습니다."
      ],
      learned: "사용량 일일 집계는 직전 24시간을, PC 부하는 관측 시점의 짧은 표본을 뜻합니다. 진단 효과는 실제 운영 평가 과제로 남았습니다.",
      tags: ["AX Monitor", "AX Guard", "실시간 진단", "로컬 계측"]
    },
    {
      id: "log-20261217-05", date: "2026-12-17", periodKey: "overnight",
      title: "한국어 대사 로컬 합성 모델 비교",
      category: "학습", projectIds: ["proj-song2"], projectLinks: true,
      summary: "같은 한국어 두 문장으로 CosyVoice2 한국어판, StyleTTS2, VITS와 Qwen 대조군을 로컬에서 비교했습니다.",
      done: [
        "CosyVoice2는 발화 지시를, StyleTTS2는 참조 음성의 운율을 바꿔 각각 6개를 합성했습니다. VITS와 Qwen은 기본 발화만 비교했습니다.",
        "합성 파형 16개에서 발화 구간과 자동 전사를 대조했습니다. CosyVoice2와 StyleTTS2는 각각 6개 모두 Whisper 전사가 일치했으나 두 번째 인식기에서는 일치가 각각 0개와 1개였습니다."
      ],
      learned: "자동 전사와 파형은 발음과 길이를 점검하는 보조 수단입니다. 표현력과 자연스러움을 판단하는 독립 청취 평가는 남아 있습니다.",
      tags: ["한국어 대사", "음성 합성", "TTS", "자동 전사"]
    },
    {
      id: "log-20261217-06", date: "2026-12-17", periodKey: "overnight",
      title: "ECHO 서사형 대화 모델의 사용자 선택 검증",
      category: "학습", projectIds: ["proj-song2"], projectLinks: true,
      summary: "ECHO와 SONG2의 연구를 이어 같은 대화 맥락에서 마지막 지시 한 줄만 바꾼 쌍을 만들고, 두 갈래에서 모두 올바르게 이어가는 응답을 평가했습니다.",
      done: [
        "작품 단위로 학습·개발·시험을 분리했습니다. 미관측 작품의 시험 240쌍에서 기본 모델과 추가 지도학습을 비교한 결과, 두 분기 동시 성공은 Kanana 17→90쌍, Qwen3 14→75쌍이었습니다.",
        "선호학습(DPO)은 각각 7쌍과 0쌍에 그쳤습니다. 개발 24쌍에서 응답 한도를 32에서 128토큰으로 늘린 대조에서도 성공 건수는 그대로여서 이번 후보는 채택을 보류했습니다.",
        "격리 브라우저에서 실제 로컬 대화, 사용자 선택에 따른 장면 분기, 앞선 선택 지점으로의 복귀와 Windows 대사 합성 경로를 확인했습니다."
      ],
      learned: "모델 원응답과 앱의 규칙 교정을 구분해 평가했습니다. 외부 API 실호출과 독립 사람 평가는 별도 검증으로 남았습니다.",
      tags: ["ECHO", "서사형 대화", "지도학습", "선호학습", "분기 평가"]
    },
    {
      id: "log-20261217-07", date: "2026-12-17", periodKey: "overnight",
      title: "Soundr V60 방향 전환 추적과 고정 결합 대조",
      category: "학습", projectIds: ["proj-soundr-orientation", "proj-soda"], projectLinks: true,
      summary: "4채널 음향 단독 시험에서 V60 고정 결합 후보의 DOV는 기존 방 A 24.21°, 새 방 B 37.00°였습니다. 새 방 개선 여부가 불확실해 V49를 기준으로 유지했습니다.",
      done: [
        "검증에서 서로 다른 방향 후보를 다시 고르는 추적과 가중치를 고정한 결합을 비교했습니다. 전환 신호로 기존 방향 투표를 다시 계산한 방식이 검증에서 바꾼 출력은 1,449개 중 5개였습니다.",
        "V49 대비 고정 결합의 평균 차이는 A −2.35°·B −0.20°였습니다. 새 방의 녹음 묶음별 차이 95% 구간은 −0.95°~+0.98°였습니다."
      ],
      learned: "모델 채택은 사전에 정한 검증 기준으로 판단했습니다. 새 방 20°는 전체 평균 오차 목표입니다.",
      tags: ["Soundr", "DOV", "방향 전환", "고정 결합", "새 방"]
    },
    {
      id: "log-20261216-01", date: "2026-12-16", periodKey: "daytime",
      title: "Soundr V9–V17 30에포크 비교와 통제 짝 검증",
      category: "학습", projectIds: ["proj-soundr-orientation", "proj-soda"], projectLinks: true,
      summary: "방을 분리한 Soundr 실험에서 93회 학습을 검산하고, 위치 차이가 작은 발화 짝으로 방향을 판별할 수 있는지 따로 확인했습니다.",
      done: [
        "V9–V17 훈련 이력에서 93회 × 30에포크, 총 2,790에포크를 확인했습니다. 에포크는 훈련 자료 한 바퀴를 뜻합니다.",
        "V43에서 4채널 3초 입력에 도래 방향 공동 학습을 더했습니다. 새 방 전체 평균 오차는 E1 44.24°에서 E2 42.75°로 줄었습니다.",
        "새 방 통제 짝 5,722개에서 E2의 방향 구별률은 94.83%였습니다. 위치 각도 차이 최대 5°, 거리 차이 최대 0.25 m, 발화 방향 차이 최소 60° 조건입니다."
      ],
      learned: "방향이 다른 두 발화를 구별하는 능력과 실제 각도를 정확히 맞히는 능력은 각각 측정해야 합니다.",
      tags: ["Soundr", "DOV", "DOA", "새 방", "통제 짝"]
    },
    {
      id: "log-20261216-02", date: "2026-12-16", periodKey: "daytime",
      title: "CMU 원음 4채널로 발화 방향 모델 비교",
      category: "학습", projectIds: ["proj-cmu-dov-audit", "proj-soda"], projectLinks: true,
      summary: "같은 미관측 화자·문장 시험 1,131개에서 균형 정확도가 잠금 V42 MLP 22.41%에서 C3 47.81%로 올랐습니다.",
      done: [
        "원시 4채널의 중앙 1초를 사용해 신호 크기, 위상차, 도래 방향 공동 학습, 원형 각도 손실을 비교했습니다.",
        "고정된 두 세션 학습 시험과 한 세션 학습 후 네 가지 조건을 분리한 시험을 진행했습니다. 한 세션 학습에서 C3은 새 화자와 새 문장이 겹칠 때 41.30%였습니다."
      ],
      learned: "공개 데이터의 지정된 45° 단위 자세로 검증했습니다. 별도 자세 센서를 사용한 연속 3차원 각도 추정과는 평가 범위가 다릅니다.",
      tags: ["CMU DoV", "DOV", "DOA", "미관측 화자", "균형 정확도"]
    },
    {
      id: "log-20261216-03", date: "2026-12-16", periodKey: "daytime",
      title: "AX Monitor 로컬 자동 수집 관측",
      category: "자동화", projectIds: ["proj-ax-monitor"], projectLinks: true,
      summary: "KST 12월 16일 05:10:25~17일 03:28:49 구간에 1분 단위로 저장된 시스템 자원 표본 1,338개를 확인했습니다.",
      done: [
        "기존 수집기의 표본 개수와 최초·최종 시각을 읽기 전용으로 집계했습니다.",
        "CPU·메모리·GPU 계측이 일지 마감 이후에도 이어지고 있음을 확인했습니다."
      ],
      learned: "이 집계는 자동 수집 여부를 점검한 결과입니다. 비교 실험으로 효율 변화나 비용을 판단하는 단계는 남아 있습니다.",
      tags: ["AX Monitor", "로컬 계측", "자동 수집"]
    },
    {
      id: "log-20261216-04", date: "2026-12-16", periodKey: "daytime",
      title: "SONG2 한국어 합성 음높이 계측",
      category: "학습", projectIds: ["proj-song2"], projectLinks: true,
      summary: "음높이 차이를 수치로 기록하고 합성 실험을 중단 지점부터 이어갈 수 있도록 실험 도구를 보강했습니다.",
      done: [
        "기본 발화 대비 기본주파수(F0)의 차이를 Hz로 집계하는 코드와 단계별 실행 기록을 확인했습니다.",
        "장면음은 앞서 만든 청취 시제품에서 대사·환경음을 구분해 비교하는 방식까지 확인했습니다. 이번에는 합성 계측과 배치 실행을 진행했습니다."
      ],
      learned: "음높이의 변화, 연기의 자연스러움, 장면에 맞는 음향은 서로 다른 평가가 필요합니다.",
      tags: ["SONG2", "한국어 합성", "음높이", "장면음"]
    },
    {
      id: "log-20261216-06", date: "2026-12-16", periodKey: "overnight",
      title: "Soundr V44 잔향 분리와 V45 후속 실험",
      category: "학습", projectIds: ["proj-soundr-orientation", "proj-soda"], projectLinks: true,
      summary: "V44 H2의 새 방 평균 오차는 40.35°였습니다. 기존 V10 40.26°와 새 방 20° 목표를 함께 비교했습니다.",
      done: [
        "위상차를 코히어런스로 바꾸고 잔향을 분리한 H2에서 E2 대비 새 방 평균 오차가 2.40°, 후면 오차가 7.72° 줄었습니다.",
        "V45는 도래 방향을 기준으로 좌표를 바꾸고 특정 방향 소리를 강조하는 기법을 적용해 학습을 시작했습니다. 03:29까지 확인된 것은 개별 학습 이력입니다."
      ],
      learned: "기존 방과 새 방의 오차 차이가 남습니다. 새 방의 20°는 후속 실험 목표입니다.",
      tags: ["Soundr", "새 방", "잔향", "보정", "DOV"]
    },
    {
      id: "log-20261215-01",
      date: "2026-12-15",
      periodKey: "daytime",
      title: "포트폴리오 상세 화면과 분류 개편",
      category: "웹 개발",
      projectIds: ["proj-my-portfolio"],
      tags: ["타이포그래피", "분야 필터", "딥링크", "반응형"],
      summary: "한글 제목의 획 겹침을 해소하고, 프로젝트와 기록을 분야별로 탐색하도록 정리했습니다.",
      done: [
        "한글 제목의 자간과 행간을 분리하고 상세의 도판 배치를 프로젝트 유형별로 구성했습니다.",
        "3D 조형물과 홈 소개 열 사이의 간격을 보정하고, 프로젝트와 날짜별 기록에 분야 필터를 적용했습니다."
      ],
      learned: "레이아웃 변경 뒤에도 항목별 직접 링크와 모바일 헤더를 확인했습니다."
    },
    {
      id: "log-20261215-02",
      date: "2026-12-15",
      periodKey: "daytime",
      title: "발화 방향 평가에서 마이크 채널과 좌표 검증",
      category: "학습",
      projectIds: ["proj-soundr-orientation", "proj-soda"],
      tags: ["Soundr", "단일 마이크", "발화 방향", "도래 방향"],
      summary: "정면 발화 판별의 임계값을 고정하고 검증 세트와 시험 세트를 분리했습니다. 4채널 재학습에서 좌표 변환을 교정해 발화각과 도래각을 같은 조건으로 채점했습니다.",
      done: [
        "단일 마이크에서 기존 음량 특징과 주파수·시간 특징을 비교했습니다.",
        "4채널 실험에서 화자의 전방과 마이크에서 본 소리 방향을 분리했습니다."
      ],
      learned: "시험 세트에서 정면 통과율 90% 이상과 측면 오판율 20% 이하를 동시에 충족한 조건은 없었습니다."
    },
    {
      id: "log-20261215-03",
      date: "2026-12-15",
      periodKey: "daytime",
      title: "공개 발화 방향 데이터의 라벨과 신호 검증",
      category: "학습",
      projectIds: ["proj-cmu-dov-audit", "proj-soundr-orientation"],
      tags: ["CMU", "WAV", "원시 마이크", "외부 검증"],
      summary: "외부 자료에서 위치각과 발화각을 구분하고, 원시 마이크와 후처리·재생 참조 채널을 식별했습니다.",
      done: [
        "WAV 69,120개를 디코딩해 형식과 채널 정합성을 점검했습니다.",
        "원시 마이크 한 채널을 고정하고, 1초 미만의 발화 744개를 제외했습니다."
      ],
      learned: "10,776개 발화가 품질 조건을 충족했습니다. 각도 라벨은 실험에서 지시한 방향입니다."
    },
    {
      id: "log-20261215-04",
      date: "2026-12-15",
      periodKey: "daytime",
      title: "SONG2 Studio 실시간 통화와 재생 제어",
      category: "창작",
      projectIds: ["proj-song2"],
      tags: ["음성 통화", "발화 경계", "스트리밍", "Web Audio"],
      summary: "수동 녹음과 실시간 통화를 분리하고, 발화 종료와 끼어들기를 감지하도록 통화 처리를 정리했습니다.",
      done: [
        "짧은 맞장구에는 재생을 유지하고 중단 요청에는 현재 음성 스트림을 정지합니다.",
        "음성이 끝까지 재생된 답변만 다음 대화 문맥에 반영합니다."
      ],
      learned: "로컬 실측에서 재생 블록·수신 샘플과 첫 소리까지 걸린 시간을 대조했습니다. 짧은 화자 전환의 지연은 추가 재현이 필요합니다."
    },
    {
      id: "log-20261215-05",
      date: "2026-12-15",
      periodKey: "daytime",
      title: "로컬 언어 모델의 대화 분기 재현 시험",
      category: "학습",
      projectIds: ["proj-dialogue-qa"],
      tags: ["멀티턴", "대화 분기", "회귀 테스트"],
      summary: "같은 대화 이력에서 다음 입력만 바꾸고, 대기·종료 신호에 응답하는 방식을 비교했습니다.",
      done: [
        "로컬 실행기의 모델과 생성 파라미터를 고정했습니다.",
        "9개 사례에서 32개 응답의 이력 순서와 잘림 여부를 확인했습니다."
      ],
      learned: "응답 잘림은 없었습니다. 일부 종료 요청에서 대화를 이어가는 실패가 나타났습니다."
    },
    {
      id: "log-20261215-06",
      date: "2026-12-15",
      periodKey: "overnight",
      title: "Daily Brief 정적 탐색과 포트폴리오 연결",
      category: "웹 개발",
      projectIds: ["proj-daily-brief", "proj-my-portfolio"],
      tags: ["정적 웹", "검색", "북마크", "테마"],
      summary: "브리핑의 발행일과 항목을 주소로 열 수 있게 하고, 두 사이트의 메뉴와 테마를 연결했습니다.",
      done: [
        "시간순 아카이브와 검색, 브라우저에 저장되는 북마크를 구성했습니다.",
        "정적 데이터의 편집자 해설을 본문과 구분했습니다."
      ],
      learned: "320~1440px에서 헤더와 모바일 메뉴를 통한 양방향 이동을 확인했습니다."
    },
    {
      id: "log-20261215-07",
      date: "2026-12-15",
      periodKey: "overnight",
      title: "AX Monitor 첫날 수집과 네 가지 문맥 조건 비교",
      category: "자동화",
      projectIds: ["proj-ax-monitor"],
      tags: ["AX Monitor", "자원 수집", "업무 분류", "토큰 계측", "문맥 관리"],
      summary: "1분 수집기에 업무 자동 분류와 비효율 후보 표시를 붙이고, 요청 시 요약을 추가하는 자동 문맥 연동을 시험했습니다.",
      done: [
        "첫날 중간 집계에서 1분 단위 자원 표본 145개를 기록했습니다.",
        "기본, 자동 문맥, 외부 문맥 도구, 두 기능 결합의 네 환경에서 동일한 5개 과제를 비교했습니다."
      ],
      learned: "답변 20개는 정답과 일치했습니다. 캐시와 재시도의 영향을 분리하기 어려워 자동 문맥을 일시 정지하고 외부 연동을 해제했습니다."
    },
    {
      id: "log-20261215-08",
      date: "2026-12-15",
      periodKey: "overnight",
      title: "SONG2 한국어 음성 엔진 비교",
      category: "학습",
      projectIds: ["proj-song2"],
      tags: ["한국어 합성", "가상 음성", "발음", "음높이"],
      summary: "같은 가상 음성과 문장을 바탕으로 세 합성 엔진의 발음·음높이·쉼을 비교하는 도구를 만들었습니다.",
      done: [
        "2개 문장과 6개 표현으로 36개 합성 결과를 수집했습니다.",
        "파형에서 음높이와 쉼을 비교하고, 두 음성 인식기의 전사 차이를 표시했습니다."
      ],
      learned: "발음과 표현에 대한 자동 지표를 분리했습니다. 자연스러움과 같은 화자로 들리는지는 청취 평가가 필요합니다."
    },
    {
      id: "log-20261215-10",
      date: "2026-12-15",
      periodKey: "overnight",
      title: "Soundr 4채널 발화 방향 추정의 새 방 검증",
      category: "학습",
      projectIds: ["proj-soundr-orientation", "proj-soda"],
      tags: ["4채널", "증강", "확률 분포", "새 방 평가"],
      summary: "음량 증강과 방향 확률 출력을 결합하고, 수평·수직 분리 및 여러 방향 후보를 내는 방식과 대조했습니다.",
      done: [
        "기존 방과 새 방을 나누고 동일한 4채널 1초 입력에서 평균 각도 오차를 비교했습니다.",
        "수평·수직 분리 방식과 여러 후보 중 하나를 고르는 방식의 전체 3차원 오차를 점검했습니다."
      ],
      learned: "음량 증강과 확률 출력을 결합한 모델의 기존 방·새 방 오차가 3.40°·2.60° 줄었습니다. 전체 3차원 오차가 더 낮은 기존 기준을 후속 실험에서도 유지했습니다."
    },
    {
      id: "log-20261214-01",
      date: "2026-12-14",
      title: "12월 14일 · 여행 가이드 웹의 코스 전환과 오프라인 열람",
      category: "웹 개발",
      projectIds: [],
      summary: "두 가지 코스의 일정과 지도를 비교하는 화면을 만들고, 저장한 코스와 안내를 인터넷 없이 다시 열 수 있게 구성했습니다.",
      done: [
        "코스를 바꾸면 해당 일정과 지도가 함께 갱신되도록 연결하고, 여행 기록 화면에 메모와 사진을 남기는 흐름을 구성했습니다.",
        "지도와 안내를 포함한 독립 HTML을 만들고, 웹에서는 브라우저가 다음 열람을 위해 안내를 저장하도록 구현했습니다.",
        "웹 빌드와 내려받기 파일을 만들고, 기존 코스가 저장된 경우와 데이터 절약 모드에서 저장 기능의 동작을 점검했습니다."
      ],
      learned: "오프라인 저장을 갱신할 때는 방문자가 고른 코스도 유지해야 합니다. 연결을 아끼는 환경에서는 저장 시점을 사용자가 선택할 수 있게 했습니다.",
      tags: ["여행 가이드", "오프라인 HTML", "브라우저 캐시"]
    },
    {
      id: "log-20261214-02",
      date: "2026-12-14",
      title: "12월 15일 새벽 · 포트폴리오 3D 음향 조형물 미리보기",
      category: "웹 개발",
      projectIds: ["proj-my-portfolio"],
      summary: "스크롤에 따라 3D 음향 조형물이 변하며 발화 방향과 도래 방향을 소개하는 홈을 로컬에서 시연했습니다.",
      done: [
        "화자가 바라보며 말하는 방향(DOV)과 마이크 배열이 바라본 음원 방향(DOA)을 서로 다른 장면에서 보여주었습니다.",
        "흰색 중심 화면에서 프로필과 대표작으로 바로 이동할 수 있게 배치하고, 모바일 문장 배치와 애니메이션 대체 화면을 다듬었습니다."
      ],
      learned: "두 방향의 기준점을 장면마다 고정하고 표시를 파면과 떨어뜨리면, 관점이 어떻게 바뀌는지 따라가기 쉽습니다.",
      tags: ["WebGL", "공간 음향", "로컬 미리보기"]
    },
    {
      id: "log-20261214-04",
      date: "2026-12-14",
      title: "12월 15일 새벽 · Soundr 단일 마이크 방향 판별 평가",
      category: "학습",
      projectIds: [],
      summary: "Soundr 음성과 머리 자세를 정렬해 단일 마이크 신호만으로 정면 발화를 가려낼 수 있는지 평가했습니다. 한 시험에서 정면 발화 검출 기준을 충족하지 못해 후속 적용을 보류했습니다.",
      done: [
        "배포 음성과 원본 자세 기록의 시간축과 좌표를 대조하고, 화자와 녹음 환경을 나눠 시험했습니다.",
        "음량, 주파수 특징, 여러 마이크의 채널 간 차이를 쓰는 모델을 발췌본과 전체 전처리본에서 비교했습니다.",
        "주파수 특징을 쓰면 측면 발화를 정면으로 잘못 통과시키는 빈도가 줄었습니다. 한 시험에서 정면 발화도 더 놓쳐, 평가 결과와 재생 시연에 그 차이를 남겼습니다."
      ],
      learned: "정면 발화를 잡아내는 비율과 측면 발화가 잘못 통과하는 비율을 함께 확인해야 실제 적용 여부를 판단할 수 있습니다.",
      tags: ["Soundr", "단일 마이크", "발화 방향"]
    },
    {
      id: "log-20261214-05",
      date: "2026-12-14",
      title: "12월 15일 새벽 · AI Workspace Hub 인수인계 갱신",
      category: "AI 환경",
      projectIds: ["proj-ai-workspace-hub"],
      summary: "프로젝트 인수인계 문서를 갱신했습니다.",
      done: [
        "포트폴리오 게시본의 버전을 기록했습니다.",
        "앞선 검수 기록과 이번에 반영한 기록의 범위를 정리했습니다."
      ],
      tags: ["AI Workspace Hub", "인수인계"]
    },
    {
      id: "log-20261210-03",
      date: "2026-12-10",
      title: "에이전트 역할 인수인계와 작업 기록 정리",
      category: "AI 환경",
      projectIds: ["proj-ai-workspace-hub", "proj-my-portfolio"],
      summary: "공통 작업 규칙과 상태 문서를 바탕으로 다른 에이전트에 역할을 인계하고, 포트폴리오의 날짜별 기록을 갱신했습니다.",
      done: [
        "도구 전환에 필요한 작업 상태와 확인 기준을 정리했습니다.",
        "날짜별 기록과 프로젝트 상세를 연결했습니다."
      ],
      learned: "역할을 바꿀 때는 완료한 내용과 다음 단계, 검증 기준까지 함께 넘겨야 같은 작업을 반복하지 않습니다.",
      tags: ["Orca", "인수인계", "포트폴리오"]
    },
    {
      id: "log-20261209-04",
      date: "2026-12-09",
      title: "Orca 3대장 오케스트레이션 · 송이 봇 · MCP 4종 & PC +202 GB 대통합",
      category: "AI 환경",
      projectIds: ["proj-ai-workspace-hub", "proj-my-portfolio"],
      summary: "Claude Code·Codex·Antigravity 병렬 오케스트레이션과 전담 매니저 봇(송이), MCP 4종 연결을 완료하고, 로컬 PC를 사람+AI 공용 3구역 구조로 대통합하며 C드라이브 201.9 GB를 확보했습니다.",
      done: [
        "전역 스킬 3종 구축: baoyu-youtube-transcript(유튜브 5편 분석), init-project(새 프로젝트 3초 생성기), file-organizer",
        "첫 Orca 병렬 오케스트레이션 성공(Codex 구성 점검 + Claude 설계 동시 실행) 및 개선안 AGENTS.md 반영",
        "전담 매니저 봇 '송이'(Claude Opus 5.5 + 커스텀 토끼 아바타) 생성 및 MCP 4종(GitHub·Google Drive·Notion·Figma) 연동",
        "로컬 PC 3구역 AI-Native 대통합 및 C드라이브 +201.9 GB 확보",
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
