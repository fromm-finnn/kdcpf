// 화면 표시용 편집 문구 레이어입니다.
// 원본 기록·수치·논문 정보는 data/portfolio-data.js에 그대로 두고, 이 파일은 방문자가 읽는
// 짧은 제목·주제·핵심 변화만 덧씌웁니다. 항목이 없으면 화면은 원본 문구를 그대로 씁니다.
// 원문 기록은 각 상세 페이지의 "원문 기록" 펼침에서 모두 열람할 수 있습니다.
// 수치는 원본에 있는 값과 조건만 옮기며, 다른 모델·실험의 수치를 섞지 않습니다.

window.PORTFOLIO_EDITORIAL = {
  profile: {
    fields: ["공간 음향", "음성 프라이버시", "멀티모달 AI"],
    affiliation: "성균관대학교 IRIS Lab · 전기컴퓨터공학 석사"
  },

  // 홈 첫 화면의 SODA 개념 장면 문구
  hero: {
    projectId: "proj-soda",
    title: "SODA",
    subject: "화자 발화 방향·소리 도래 방향 동시 추정",
    venue: "ICASSP 2026 · 제1저자",
    dov: { abbr: "DOV", name: "발화 방향", basis: "화자 기준" },
    doa: { abbr: "DOA", name: "도래 방향", basis: "마이크 배열 기준" },
    phases: {
      turn: "머리 회전 · 발화 방향만 변화",
      move: "원호 이동 · 도래 방향만 변화",
      manual: "직접 조작"
    },
    hint: "화자 끌기 · 방향 고리 회전",
    description:
      "SODA 개념 장면. 화자 한 명과 4채널 마이크 배열. 청록 파면은 화자가 바라보며 말하는 발화 방향, 주황 바늘은 마이크 배열에서 본 소리 도래 방향."
  },

  // 홈 대표 작업 (연구 2 · 구현 1)
  featured: [
    {
      projectId: "proj-soda",
      kind: "연구",
      image: "assets/fig-soda-scenario.png",
      result: { value: "7.2° → 5.8°", label: "발화 방향 각도 오차", condition: "4채널 · 단일 과제 대비 공동 학습" },
      links: [{ label: "IEEE 논문", url: "https://doi.org/10.1109/ICASSP55912.2026.11460456" }]
    },
    {
      projectId: "proj-unlearning",
      kind: "연구",
      image: "assets/fig-unlearning-concept.png",
      result: { value: "0.169", label: "망각 대상 화자 유사도", condition: "LibriHeavy 10명 · 팀 결과 · 유지 대상 0.631" },
      links: [{ label: "데모", url: "https://speechunlearn.github.io/" }]
    },
    {
      projectId: "proj-song2",
      kind: "구현",
      image: "assets/fig-song2-demo.png",
      result: { value: "18.05초 → 15.49초", label: "로컬 음성 합성 처리 시간", condition: "warm 5회 평균" },
      links: [
        { label: "프로젝트 페이지", url: "https://fromm-finnn.github.io/song2/" },
        { label: "GitHub", url: "https://github.com/fromm-finnn/song2" }
      ]
    }
  ],

  // 프로젝트 이름·주제 (목록·상세·기록 공통)
  projects: {
    // cover: 캐릭터 없는 실제 대화 UI + 음성 파형 표지 (원본 figures는 그대로 보존)
    "proj-song2": { name: "SONG2 Studio", subject: "서사형 대화 분기 · 로컬 한국어 대사 합성", cover: "assets/cover-song2-ui.png" },
    "proj-auth-flow": { name: "AUTH FLOW", subject: "비대면 신분증 인증 UX · 운영 대시보드" },
    "proj-my-portfolio": { name: "포트폴리오 아카이브", subject: "연구 포트폴리오 · 날짜별 작업 기록" },
    "proj-ai-workspace-hub": { name: "AI 작업 허브", subject: "멀티 에이전트 공통 작업 환경" },
    "proj-soda": {
      name: "SODA",
      subject: "화자 발화 방향·소리 도래 방향 동시 추정",
      publicationId: "pub-soda",
      // 개요의 결과 문장: 각도와 거리, 모델별 조건을 분리해 표기 (원문은 "기술 상세 · 원문 설명"에 유지)
      story: {
        result: "4채널 공동 학습으로 단일 과제 대비 발화 방향 각도 오차 7.2° → 5.8°, 도래 방향 각도 오차 9.5° → 6.1° (논문 Table 1). 화자 위치 거리 오차는 재현 Soundr 0.43 m → SODA 단일 과제 0.13 m. 4MB INT8 경량 모델은 재현 Soundr 대비 거리 오차 63%, 발화 방향 오차 79% 감소 (Table 2). ICASSP 2026 제1저자."
      }
    },
    "proj-unlearning": {
      name: "화자 언러닝",
      subject: "제로샷 음성 합성의 특정 화자 복제 차단",
      publicationId: "pub-unlearning"
    },
    "proj-speech-deepfake": { name: "음성 딥페이크 탐지", subject: "생성 음성 위변조 탐지" },
    "proj-timeseries-ad": { name: "혼합형 시계열 이상 탐지", subject: "연속·이진·범주형 다변량 시계열 이상 탐지" },
    "proj-network-traffic": {
      name: "트래픽 공격 예측",
      subject: "네트워크 트래픽 예측 · 사이버 공격 유형 분류",
      publicationId: "pub-traffic"
    },
    "proj-industrial-ad": { name: "산업 결함 검출", subject: "산업 결함 검출 · 결함 이미지 합성" },
    "proj-ksl": { name: "한국수어 인식", subject: "한국수어 실시간 인식 · GPU 웹 서빙" },
    "proj-ai-scanner": { name: "무인결제 상품 인식", subject: "다중 시점 카메라 상품 인식" },
    "proj-ax-monitor": { name: "AX Monitor", subject: "AI 업무 분류 · PC 자원 계측 · 로컬 진단" },
    "proj-soundr-orientation": { name: "Soundr 발화 방향 실험", subject: "4채널 연속 발화 방향 추적 · 새 방 평가" },
    "proj-cmu-dov-audit": { name: "CMU 발화 방향 추정 모델 연구", subject: "공개 4채널 음성 · 8방향 추정 · 새 화자와 문장 평가" },
    "proj-dialogue-qa": { name: "한국어 대화 분기 검증", subject: "로컬 모델의 문맥 유지·종료 요청 검사" },
    "proj-daily-brief": { name: "Daily Brief", subject: "발행일별 정적 브리핑 · 검색과 북마크" },
  },

  // 논문: 쉬운 주제 → 학회·역할 → 본인 기여 → 대표 결과(비교 조건)
  // Figure captions shown on screen (raw captions stay in portfolio-data.js).
  figures: {
    "assets/fig-soda-compression.png": {
      caption: "경량화 단계별 모델 크기 · 4MB INT8 모델 오차: 거리 0.16 m(재현 Soundr 0.43 m), 발화 방향 8.9°(재현 Soundr 41.8°), 도래 방향 9.4° · 4채널 · 논문 Table 2"
    }
  },

  publications: {
    "pub-soda": {
      topic: "화자가 바라보는 방향과 소리가 들어오는 방향의 동시 추정",
      terms: [
        { term: "발화 방향 (DOV, Direction of Voice)", def: "화자가 바라보며 말하는 방향. 화자 기준." },
        { term: "도래 방향 (DOA, Direction of Arrival)", def: "마이크 배열에서 본 소리가 들어오는 방향. 배열 기준." }
      ],
      contribution: [
        "3D 위치 좌표 기반 도래 방향 라벨 생성 (추가 녹음 없음)",
        "공유 백본(CNN–LSTM–Attention)과 위치 조건부 2방향 추정 헤드 설계",
        "단계별 경량화 및 정량 검증"
      ],
      results: [
        { label: "발화 방향 각도 오차", value: "7.2° → 5.8°", condition: "4채널 · 단일 과제 학습 대비 공동 학습 · 논문 Table 1" },
        { label: "도래 방향 각도 오차", value: "9.5° → 6.1°", condition: "4채널 · 단일 과제 학습 대비 공동 학습 · 논문 Table 1" },
        { label: "화자 위치 거리 오차 (각도 아님, 미터)", value: "0.43 m → 0.13 m", condition: "4채널 · 재현한 기존 방법(Soundr) 대비 SODA 단일 과제 모델 · 논문 Table 1" },
        { label: "모델 크기", value: "139 MB → 4 MB", condition: "4단계 경량화(INT8 양자화 포함) · 파라미터 3.8M · 논문 Table 2" }
      ]
    },
    "pub-unlearning": {
      topic: "음성 합성 모델에서 특정 화자의 목소리만 잊게 하는 기술",
      terms: [
        { term: "제로샷 음성 합성 (Zero-Shot TTS)", def: "몇 초 분량의 음성만으로 새 화자의 목소리를 합성하는 모델." },
        { term: "머신 언러닝 (Machine Unlearning)", def: "학습된 모델에서 특정 데이터의 영향만 제거하는 기법." }
      ],
      contribution: [
        "선행 문헌 조사",
        "기준 방법 재현 (Negative Gradient, KL-divergence)",
        "망각 효과와 합성 품질의 균형 평가"
      ],
      results: [
        { label: "망각 대상 화자 유사도 (SIM-F)", value: "0.169", condition: "LibriHeavy 망각 대상 10명 · 제안 방법(TGU) · 팀 결과 · 낮을수록 복제 억제" },
        { label: "유지 대상 화자 유사도 (SIM-R)", value: "0.649 → 0.631", condition: "원본 모델 대비 · 같은 실험 · 변화 2.8%" }
      ]
    },
    "pub-traffic": {
      topic: "네트워크 트래픽 예측과 사이버 공격 유형 분류",
      terms: [
        { term: "ConvLSTM", def: "시간 흐름과 공간 패턴을 함께 학습하는 순환 신경망." },
        { term: "GAT (Graph Attention Network)", def: "서비스·포트 사이 연결 관계를 학습하는 그래프 신경망." }
      ],
      contribution: ["ConvLSTM + GAT 하이브리드 모델 연구 참여"],
      results: [
        { label: "공격 유형 분류 Macro F1", value: "0.5008 → 0.5675", condition: "CICIDS2018 · ConvLSTM 단독 대비 하이브리드 · 논문 Table II" },
        { label: "공격 유형 분류 Weighted F1", value: "0.8417 → 0.8805", condition: "같은 비교" },
        { label: "트래픽 예측 오차 (MAE)", value: "0.0506 → 0.0597", condition: "같은 비교 · 분류 향상과 예측 오차 증가의 상충" }
      ]
    }
  },

  // 날짜별 기록: 날짜 제목 + 핵심 변화
  days: {
    "2026-12-22": {
      title: "새 방 방향 추적과 CMU 8방향 검증",
      changes: [
        { text: "고정 1m와 무등록 CMU 8방향 비교", logId: "log-20261222-02" },
        { text: "Soundr 고정 결합의 새 방 검산", logId: "log-20261222-01" }
      ]
    },
    "2026-12-21": {
      title: "방향 보정 후보와 일일 자원 관측",
      changes: [
        { text: "AX Monitor 일일 자원 관측", logId: "log-20261221-02" },
        { text: "Soundr V112·V116 채점과 지연 비교", logId: "log-20261221-01" }
      ]
    },
    "2026-12-20": {
      title: "4채널 실속도 재생과 데스크톱 데모",
      changes: [
        { text: "Soundr V88 원음과 데스크톱 검증", logId: "log-20261220-01" }
      ]
    },
    "2026-12-19": {
      title: "공간 모델 초기화와 방향 갱신",
      changes: [
        { text: "Soundr V86의 0.1초 갱신", logId: "log-20261219-02" },
        { text: "Soundr V82 대형 모델 초기화 비교", logId: "log-20261219-01" }
      ]
    },
    "2026-12-18": {
      title: "로컬 경보 튜닝과 4채널 방향 검산",
      changes: [
        { text: "AX Guard v1.1 판정 규칙", logId: "log-20261218-02" },
        { text: "Soundr V81 후보 검산", logId: "log-20261218-01" }
      ]
    },
    "2026-12-17": {
      title: "새 방 발화 방향 추적과 로컬 진단 검증",
      changes: [
        { links: [
          { text: "Soundr 4채널 연속 추적", logId: "log-20261217-02" },
          { text: "새벽 방향 전환 대조", logId: "log-20261217-07" }
        ] },
        { text: "CMU 발화 방향 특징의 전이 평가", logId: "log-20261217-03" },
        { text: "AX Guard 로컬 진단", logId: "log-20261217-04" },
        { links: [
          { text: "ECHO 대화 분기 검증", logId: "log-20261217-06" },
          { text: "한국어 대사 로컬 합성", logId: "log-20261217-05" }
        ] }
      ]
    },
    "2026-12-16": {
      title: "발화 방향 모델 검증과 로컬 시제품 실험",
      changes: [
        { text: "CMU 8방향 모델의 화자·문장 일반화", logId: "log-20261216-02" },
        { text: "Soundr 새 방 오차와 잔향 분리", logId: "log-20261216-06" },
        { text: "AX Monitor 1분 자동 수집 관측", logId: "log-20261216-03" },
        { text: "SONG2 음높이·장면음", logId: "log-20261216-04" }
      ]
    },
    "2026-12-15": {
      title: "발화 방향 검증과 로컬 도구 개발",
      changes: [
        "공개 음향 데이터와 4채널 방향 추정 검증",
        "로컬 한국어 통화와 대화 분기 시험",
        "AX Monitor 첫날 계측과 문맥 조건 비교"
      ]
    },
    "2026-12-14": {
      title: "오프라인 여행 가이드 · 음향 조형물",
      changes: [
        "인터넷 없이 여는 여행 가이드",
        "3D 음향 조형물 홈 미리보기",
        "단일 마이크 정면 발화 판별 평가"
      ]
    },
    "2026-12-10": {
      title: "에이전트 역할 인수인계와 작업 기록 정리",
      changes: [{ text: "공통 문서를 통한 역할 인계", logId: "log-20261210-03" }]
    },
    "2026-12-09": {
      title: "AI 작업 환경 구축 및 포트폴리오 첫 버전",
      changes: [
        "Orca 기반 에이전트 병렬 작업",
        "MCP 4종 연결 · 작업 폴더 정리",
        "포트폴리오 웹사이트 첫 버전"
      ]
    }
  },

  // 개별 기록: 작업명 · 변경 내용 · 결정/결과
  logs: {
    "log-20261222-02": {
      title: "CMU 8방향 · 고정 위치 등록과 무등록 비교",
      change: "같은 1m 위치 등록, 같은 사람의 시행 교대, 새 화자와 짧은 호출을 각각 평가했습니다.",
      result: "1m 등록 66.15%→77.40%. 무등록 V129의 새 화자 정확도는 54.27%→57.08%, 90° 이상 오판은 242→302건."
    },
    "log-20261222-01": {
      title: "Soundr V130C · 고정 결합과 지연 검산",
      change: "사전에 정한 결합을 고정 시험의 저장 출력과 별도 개발 녹음에서 검산했습니다.",
      result: "기존 방 22.95°·새 방 36.30°. 새 방 오차가 V88보다 0.39° 높아 기본 경로를 유지했습니다."
    },
    "log-20261221-02": {
      title: "AX Monitor · 4일 일일 자원 관측",
      change: "12월 18~21일 22:02경에 매일 약 35초 동안 자원을 10회씩 표본으로 모았습니다.",
      result: "21일 평균 CPU 19.74%, GPU 보드 평균 161.43 W. 같은 창의 순간 표본입니다."
    },
    "log-20261221-01": {
      title: "Soundr V112·V116 · 보정 후보의 정확도와 지연",
      change: "두 대형 모델의 음성 추적 결합과 반사음 보정을 V88과 같은 시험에서 비교했습니다.",
      result: "V112 A 23.94°·B 35.66°, V116 A 23.54°·B 35.82°. 데모는 V88을 유지했습니다."
    },
    "log-20261220-01": {
      title: "Soundr V88 · 4채널 재생과 데스크톱 데모",
      change: "48kHz 4채널 float32 WAV 8개를 실제 속도로 재생하고 데스크톱 예제를 점검했습니다.",
      result: "0.1초 간격 새 출력 76,003회, 누락 및 100ms 초과 0회. 입력 도착→JSON 95백분위 73.81ms."
    },
    "log-20261219-02": {
      title: "Soundr V86 · 0.1초 방향 갱신 검증",
      change: "세 개발 녹음의 처음 3분씩을 실제 속도로 재생해 0.5초 방식과 비교했습니다.",
      result: "새 추정 처리시간 95백분위 211.63→70.11ms. 0.1초 새 출력 5,400개가 모두 100ms 안에 도착했습니다."
    },
    "log-20261219-01": {
      title: "Soundr V82 · 대형 공간 모델 초기화 비교",
      change: "약 1,000만 가중치 규모에서 기존 가중치 이식과 음향 지식 기반 초기화를 같은 시험으로 비교했습니다.",
      result: "V49 대입 시 이식 A 25.98°·B 36.84°, 이식+가중치 설계 A 26.10°·B 36.53°."
    },
    "log-20261218-02": {
      title: "AX Guard v1.1 · 경보 정밀도 튜닝과 판정 라벨",
      change: "정상 반복 조회와 완만한 장기 재압축의 경보 우선순위를 조정하고, 수동 라벨과 집계를 붙였습니다.",
      result: "단위 테스트 19/19. 동일 48시간 재평가에서 일일 한도 초과로 낮아진 경보 14→3건."
    },
    "log-20261218-01": {
      title: "Soundr V81 · 방향 후보 검산과 고정 기준 정리",
      change: "고해상도 입력의 다중 방향 후보를 개발에서 검증하고 기존 4채널 기준을 정리했습니다.",
      result: "고정 시험 3,059구간 통합 평균 V49 32.12°, V60 고정 결합 30.89°. V81은 새 시험에 올리지 않았습니다."
    },
    "log-20261217-01": {
      title: "기존 발화 시점에서 추적 방식 비교",
      change: "V45–V47의 방향별 신호 처리와 방 교차검증",
      result: "새 방 1,598개에서 V45 추적 38.47°, V46 보조 결합 37.96°, V47 보조 결합 40.97°"
    },
    "log-20261217-02": {
      title: "4채널 음향 단독 연속 방향 추적",
      change: "발화 시점 표시 없이 연속 녹음으로 V48·V49 비교",
      result: "새 방 DOV 39.58° → 37.20°. 개발 검증에서 V49를 공통 기준으로 선정"
    },
    "log-20261217-03": {
      title: "CMU 발화 방향 특징의 Soundr 전이",
      change: "다른 마이크 배열에서 학습한 상대 각도 특징의 효과 검증",
      result: "Soundr 기존 방 27.08°·새 방 39.11°로 V49보다 오차 증가"
    },
    "log-20261217-04": {
      title: "AX Guard v1 실시간 진단 검증",
      change: "읽기 전용 관측 데이터에서 사용량·문맥·자원 이상 판별",
      result: "단위 테스트 15건과 48시간 기록 재검증 완료"
    },
    "log-20261217-05": {
      title: "한국어 대사 로컬 합성 비교",
      change: "발화 지시와 참조 운율을 바꿔 같은 두 문장 합성",
      result: "네 모델의 파형 16개와 자동 전사 대조"
    },
    "log-20261217-06": {
      title: "ECHO 서사형 대화 분기 검증",
      change: "같은 맥락에서 사용자 지시 하나를 바꾼 두 분기 평가",
      result: "시험 240쌍에서 추가 지도학습의 동시 성공 증가. 로컬 분기와 복귀 확인"
    },
    "log-20261217-07": {
      title: "방향 전환 추적과 고정 결합 대조",
      change: "새벽 고정 시험에서 기존 방과 새 방의 V60 후보 비교",
      result: "기존 방 24.21°·새 방 37.00°. 새 방 개선 불확실로 V49 유지"
    },
    "log-20261216-01": {
      title: "Soundr 학습 이력과 통제 짝으로 본 발화 방향",
      change: "V9–V17의 30에포크 학습 이력과 V43 위치 통제 시험 검산",
      result: "새 방 통제 짝 5,722개에서 E2 구별률 94.83%"
    },
    "log-20261216-02": {
      title: "CMU 4채널 발화 방향 모델 비교",
      change: "화자·문장·세션을 분리한 8방향 평가",
      result: "동일한 새 화자·새 문장 시험에서 V42 대비 C3 균형 정확도 22.41% → 47.81%"
    },
    "log-20261216-03": {
      title: "AX Monitor 로컬 자동 수집 관측",
      change: "일지 마감 이후의 1분 시스템 자원 계측 지속 여부 확인",
      result: "12월 16일 05:10:25~17일 03:28:49 KST, 표본 1,338개"
    },
    "log-20261216-04": {
      title: "SONG2 음높이 계측과 합성 실험 재개",
      change: "기본 발화 대비 음높이 차이 집계와 단계별 실험 재개",
      result: "단계별 실행 기록 확인. 장면음은 기존 청취 시제품으로 비교"
    },
    "log-20261216-06": {
      title: "Soundr 새 방 잔향 분리와 후속 학습",
      change: "V44 잔향 분리 비교와 V45 방향 기준 좌표 실험 착수",
      result: "E2 42.75° → H2 40.35°. 같은 새 방에서 기존 V10은 40.26°, 연구 목표는 20°"
    },
    "log-20261215-01": {
      title: "한글 상세 화면과 분야별 탐색 개편",
      change: "한글 제목 자간·행간 조정, 유형별 대표 도판 배치, 기록 분야 필터 적용.",
      result: "3D 조형물과 소개 열의 안전 간격, 모바일 헤더, 기록 항목 직접 링크 확인."
    },
    "log-20261215-02": {
      title: "정면 발화 판별과 방향 좌표 교정",
      change: "단일 마이크의 새 음향 특징을 비교하고, 4채널 실험의 발화각과 도래각을 같은 물리 좌표로 평가.",
      result: "4채널 재학습에서 도래각 오차 감소. 단일 마이크는 정면 통과율과 측면 오판율 목표를 함께 달성하지 못함."
    },
    "log-20261215-03": {
      title: "공개 발화 방향 데이터 전수 점검",
      change: "WAV 69,120개 형식·채널 정합성 검증. 발화 방향과 화자 위치 라벨 구분.",
      result: "1초 이상 발화 10,776개를 외부 평가 후보로 확보. 지시 각도를 기준으로 사용."
    },
    "log-20261215-04": {
      title: "실시간 통화의 발화 경계와 재생 제어",
      change: "맞장구와 중단 요청을 구분하고, 끝까지 재생된 답변만 다음 대화 문맥에 반영.",
      result: "첫 소리와 재생 샘플 대조 완료. 짧은 화자 전환의 지연은 추가 재현이 필요."
    },
    "log-20261215-05": {
      title: "로컬 모델의 대화 분기 재현 시험",
      change: "같은 문맥에서 입력 한 턴만 바꾸고, 대기·종료 요청을 따르는지 비교.",
      result: "9개 사례의 32개 응답에서 잘림 0건. 일부 종료 요청에 추가 질문을 붙이는 오류 확인."
    },
    "log-20261215-06": {
      title: "Daily Brief와 포트폴리오 탐색 연동",
      change: "정적 브리핑에 발행일별 아카이브, 검색, 북마크, 편집자 해설 적용.",
      result: "320~1440px에서 양방향 메뉴 이동 확인. 두 사이트가 같은 테마 설정 사용."
    },
    "log-20261215-07": {
      title: "AX Monitor 첫날 수집과 문맥 조건 비교",
      change: "1분 자원 수집, 업무 자동 분류, 비효율 후보 표시, 요청 시 관련 요약 전달 구현.",
      result: "네 조건에서 같은 과제 5개씩 비교. 자동 문맥 단독의 미캐시 입력과 출력 합계는 기본보다 1.77% 증가. 자동 문맥은 일시 정지하고 외부 연동 해제."
    },
    "log-20261215-08": {
      title: "동일한 한국어 문장으로 세 합성 엔진 비교",
      change: "2개 문장과 6개 표현의 합성 결과를 모아 음높이·쉼·전사를 비교.",
      result: "36개 음성에서 발음과 파형 차이 확인. 자연스러움은 청취 평가가 필요."
    },
    "log-20261215-10": {
      title: "Soundr 4채널 발화 방향 추정 비교",
      change: "음량을 바꿔 학습하고 방향을 확률로 출력. 기존 방과 새 방을 나눠 재평가.",
      result: "기존 방과 새 방 평균 오차가 각각 3.40°·2.60° 감소. 새 방 오차는 51.48°로, 후속 비교에서도 이 모델을 기준으로 유지."
    },
    "log-20261210-03": {
      title: "에이전트 역할 인수인계와 작업 기록 정리",
      change: "공통 규칙과 상태 문서를 넘겨 도구 전환 후 역할 인계.",
      result: "날짜별 기록과 프로젝트 상세 연결."
    },
    "log-20261209-04": {
      title: "에이전트 병렬 작업 환경 및 PC 폴더 정리",
      change: "Claude Code·Codex·Antigravity 병렬 실행, 매니저 봇, MCP 4종(GitHub·Google Drive·Notion·Figma) 연결.",
      result: "작업 폴더 3구역 통합. C 드라이브 여유 공간 201.9GB 확보."
    },
    "log-20261209-03": {
      title: "이력·논문 반영 및 디자인 개선",
      change: "논문 3편·특허·학력·수상 정리. 비공개 수치 제외.",
      result: "디자인 스킬 3종 적용 화면 개편, main 병합."
    },
    "log-20261209-02": {
      title: "포트폴리오 웹사이트 첫 버전",
      change: "데이터 파일과 화면 분리, 로컬에서 바로 열리는 구조.",
      result: "기록 추가용 add-work-log 스킬 작성, 첫 커밋."
    },
    "log-20261209-01": {
      title: "작업 환경 인수인계 및 첫 Git 커밋",
      change: "Orca에서 공통 규칙·상태 문서로 인수인계. GitHub CLI 연결.",
      result: "Worktree 브랜치에서 첫 커밋. 작업 흐름 다이어그램 작성."
    }
  },

  // ---------------------------------------------------------------------------
  // 프로젝트 분류: 주 분야(한 프로젝트는 한 분야에만 표시) + 유형(개인 · 대학 · 산학)
  // 유형 근거는 portfolio-data.js의 organization 필드(산학 협력 기관 명시 여부)
  projectFields: [
    { key: "spatial-audio", label: "공간 음향" },
    { key: "voice-security", label: "음성 프라이버시 · 보안" },
    { key: "multimodal-vision", label: "멀티모달 AI · 컴퓨터 비전" },
    { key: "timeseries-anomaly", label: "시계열 · 이상 탐지" },
    { key: "ai-systems-web", label: "AI 시스템 · 웹" },
  ],
  projectTypes: [
    { key: "industry", label: "산학" },
    { key: "university", label: "대학" },
    { key: "personal", label: "개인" }
  ],
  projectMeta: {
    "proj-soda": { field: "spatial-audio", type: "industry", basis: "석사학위 연구 · 삼성리서치 전략산학" },
    "proj-unlearning": { field: "voice-security", type: "university", basis: "성균관대 IRIS Lab · 고려대 VGI Lab 공동연구" },
    "proj-speech-deepfake": { field: "voice-security", type: "industry", basis: "삼성리서치 전략산학" },
    "proj-song2": { field: "multimodal-vision", type: "personal", basis: "개인 연구 프로토타입" },
    "proj-ksl": { field: "multimodal-vision", type: "university", basis: "성균관대 종합설계프로젝트" },
    "proj-ai-scanner": { field: "multimodal-vision", type: "industry", basis: "기산전자 산학연구" },
    "proj-timeseries-ad": { field: "timeseries-anomaly", type: "industry", basis: "삼성리서치 산학연구" },
    "proj-network-traffic": { field: "timeseries-anomaly", type: "university", basis: "성균관대 연구 · IMCOM 2025" },
    "proj-industrial-ad": { field: "timeseries-anomaly", type: "industry", basis: "SEMES 산학연구" },
    "proj-auth-flow": { field: "ai-systems-web", type: "personal", basis: "개인 프로젝트" },
    "proj-my-portfolio": { field: "ai-systems-web", type: "personal", basis: "개인 프로젝트" },
    "proj-ai-workspace-hub": { field: "ai-systems-web", type: "personal", basis: "개인 프로젝트" },
    "proj-ax-monitor": { field: "ai-systems-web", type: "personal", basis: "개인 AX 프로젝트" },
    "proj-soundr-orientation": { field: "spatial-audio", type: "personal", basis: "독립 음향 실험" },
    "proj-cmu-dov-audit": { field: "spatial-audio", type: "personal", basis: "공개 데이터 기반 독립 연구" },
    "proj-dialogue-qa": { field: "ai-systems-web", type: "personal", basis: "독립 대화 모델 평가" },
    "proj-daily-brief": { field: "ai-systems-web", type: "personal", basis: "개인 프로젝트" },
  },

  // ---------------------------------------------------------------------------
  // 기록 분야: 각 기록 내용을 대조해 지정(원자료 category는 원문 기록에 그대로 보존).
  // 연구 분야를 먼저, 구현 분야를 다음에 둡니다. 기록이 없는 분야는 화면에 나오지 않습니다.
  // 새 기록: logArea[로그 id] 또는 원자료 log.area에 아래 key 중 하나를 넣습니다.
  logAreas: [
    { key: "spatial-audio", label: "공간 음향", group: "연구" },
    { key: "voice-privacy", label: "음성 프라이버시", group: "연구" },
    { key: "voice-ai", label: "음성 AI", group: "연구" },
    { key: "multimodal-ai", label: "멀티모달 AI", group: "연구" },
    { key: "web", label: "웹 애플리케이션", group: "구현" },
    { key: "ai-infra", label: "AI 개발 인프라", group: "구현" }
  ],
  logArea: {
    "log-20261222-02": "spatial-audio",
    "log-20261222-01": "spatial-audio",
    "log-20261221-02": "ai-infra",
    "log-20261221-01": "spatial-audio",
    "log-20261220-01": "spatial-audio",
    "log-20261219-02": "spatial-audio",
    "log-20261219-01": "spatial-audio",
    "log-20261218-02": "ai-infra",
    "log-20261218-01": "spatial-audio",
    "log-20261217-01": "spatial-audio",
    "log-20261217-02": "spatial-audio",
    "log-20261217-03": "spatial-audio",
    "log-20261217-04": "ai-infra",
    "log-20261217-05": "voice-ai",
    "log-20261217-06": "multimodal-ai",
    "log-20261217-07": "spatial-audio",
    "log-20261216-01": "spatial-audio",
    "log-20261216-02": "spatial-audio",
    "log-20261216-03": "ai-infra",
    "log-20261216-04": "voice-ai",
    "log-20261216-06": "spatial-audio",
    "log-20261215-01": "web",
    "log-20261215-02": "spatial-audio",
    "log-20261215-03": "spatial-audio",
    "log-20261215-04": "voice-ai",
    "log-20261215-05": "ai-infra",
    "log-20261215-06": "web",
    "log-20261215-07": "ai-infra",
    "log-20261215-08": "voice-ai",
    "log-20261215-10": "spatial-audio",
    "log-20261214-01": "web",            // 여행 가이드 웹 · 오프라인 열람
    "log-20261214-02": "web",            // 포트폴리오 3D 조형물 홈
    "log-20261214-04": "spatial-audio",  // Soundr 단일 마이크 정면 발화 판별
    "log-20261214-05": "ai-infra",       // AI Workspace Hub 인수인계
    "log-20261210-03": "ai-infra",       // 에이전트 역할 전환 · 기록 체계
    "log-20261209-04": "ai-infra",       // Orca 오케스트레이션 · MCP
    "log-20261209-03": "web",
    "log-20261209-02": "web",
    "log-20261209-01": "ai-infra"
  },
  // 날짜 글(dailyArticles)의 연구 메모를 기록 항목으로 노출 — insight: 원문 insights 배열 순번
  dayNotes: {
    "2026-12-14": [
      {
        id: "note-20261214-song2-dialogue", insight: 0, area: "multimodal-ai", projectIds: ["proj-song2"],
        title: "SONG2 Studio — 대화 기억 · 응답 규칙 검수",
        change: "대화 노트와 선택한 기억을 새 대화로 넘기는 흐름 점검. 호칭 제안 · 조언 거절 · 원고 사건 순서를 구분하도록 응답 규칙 수정 후 재실행 확인."
      },
      {
        id: "note-20261214-song2-model", insight: 1, area: "multimodal-ai", projectIds: ["proj-song2"],
        title: "SONG2 Studio — 대화 모델 비교 · 대사 편집",
        change: "같은 질문 · 원고 조건으로 후보 모델 비교 후 기존 모델 유지.",
        result: "내부 검수 단계 · 독립 사용자 평가는 남음."
      },
      {
        id: "note-20261214-song2-tts", insight: 2, area: "voice-ai", projectIds: ["proj-song2"],
        title: "SONG2 Studio — 한국어 음성 합성 예비 실험",
        change: "참조 음성별 명료도 비교. 같은 대사를 반가움 · 걱정으로 읽는 청취 샘플 제작.",
        result: "표현력 최종 판정 보류 · 후속 청취 검수용 자료."
      },
      {
        id: "note-20261214-song2-voice", insight: 3, area: "voice-ai", projectIds: ["proj-song2"],
        title: "SONG2 Studio — 개인화 음성 연결",
        change: "참조 음성 선택 재검증, 숫자 · 약어 읽기와 강세 비교, 대화 화면에 개인화 음성 재생 연결.",
        result: "다인물 음성 · 감정 전달은 후속 청취 검증 과제."
      }
    ]
  }
};
