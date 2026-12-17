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

const srpgFigure = {
  src: "assets/art-srpg.jpg",
  alt: "네이비 석재 타일과 도자기 피규어, 전술 카드가 떠 있는 인디 SRPG 아이소메트릭 디오라마 아트",
  badge: "Concept Diorama",
  title: "SRPG 전술 보드 · 피규어 · 카드 시스템 컨셉",
  caption: "3D 피규어·카드 물리 흔들림과 캠프·의상 스탯을 결합해 개발 중인 인디 전략 게임 프로토타입"
};

const portfolioArtFigure = {
  src: "assets/art-hero-acoustic.jpg",
  alt: "순백 배경 위 딥 네이비 음향 파동 조각과 정밀 센서 배열을 표현한 에디토리얼 3D 아트워크",
  badge: "Editorial Art",
  title: "Spatial Acoustics & Minimal Archive 키 비주얼",
  caption: "음성·공간 음향 연구와 매일의 엔지니어링 기록을 화이트·네이비 에디토리얼 미감으로 엮은 대표 아트워크"
};

const fruitFigures = [
  {
    src: "assets/fig-fruit-opening.png",
    alt: "구름 해무 한가운데 살구와 수첩 카드 2장만 놓인 Project Fruit 1일차 오프닝 인게임 화면",
    badge: "Plate 01 · Fog Opening",
    title: "표류 서사형 2장 해무 오프닝 (FBM Shader)",
    caption: "시작 보드를 구름 해무(FBM Shader) 한가운데 [살구 + 수첩] 실물 카드 2장으로 압축하고 초기 HUD를 비워 표류 직후의 몰입감을 형성"
  },
  {
    src: "assets/fig-fruit-fog.png",
    alt: "살구가 안개를 수색해 열매 덤불을 발견하고 상단 식량 HUD와 우측 해금 알림이 열린 인게임 화면",
    badge: "Plate 02 · Causal Discovery",
    title: "0.9초 해무 수색 · 사물 발견 & 인과적 HUD 해금",
    caption: "행동 카드 없이 캐릭터를 안개 속으로 드래그해 0.9초 수색하면 해무가 걷히며 열매 덤불·타자기 독백이 드러나고 식량 HUD와 수첩 알림이 인과적으로 개방"
  },
  {
    src: "assets/fig-fruit-palette.png",
    alt: "좌측 목표·아이디어 수첩 서랍과 모닥불·열매 덤불·바위·나무 상자·나무·돌·열매 등 역할별 투톤 카드가 배치된 인게임 화면",
    badge: "Plate 03 · 60-30-10 Palette & UI",
    title: "수첩 서랍 UI & 60-30-10 역할별 투톤 카드 체계",
    caption: "세이지 민트 보드 매트(60%) 위에서 채집(모스그린)·건물(테라코타)·특수(골든오커)·재료(슬레이트)·식량(황토) 투톤 카드와 좌측 [목표 | 아이디어] 서랍으로 정보 위계 정리"
  },
  {
    src: "assets/fig-fruit-workforce.png",
    alt: "솜인형 일꾼이 텃밭과 통발에서 작업하고 살구가 바위를 채굴하며 상단에 식량 0/6과 인원 3이 표시된 인게임 화면",
    badge: "Plate 04 · Workforce Economy",
    title: "솜인형 노동력 증식 vs 매일 밤 식량 유지비 경제 루프",
    caption: "재봉대에서 제작한 솜인형 일꾼들이 텃밭·통발을 자동 분담(24px 계단식 스택)하고, 상단 HUD(식량 0/6 · 인원 3)로 매일 밤 인원당 식량 2 유지비 긴장감을 전달"
  }
];

const fruitUiCompareFigure = {
  src: "assets/fig-fruit-ui-compare.png",
  alt: "Project Fruit 탈스택랜드 UI/UX 4종 시안(별빛 천구의, 목재 작업대, 공간 마법진 링, 봉랍 두루마리)을 1280x720 기준으로 한눈에 비교한 시트",
  badge: "UI Concept · A/B/C/D Compare",
  title: "탈스택랜드 UI/UX 4종 시안 비교 → 시안 A 채택",
  caption: "별빛 천구의·목재 작업대·공간 마법진 링·순수도트 봉랍 두루마리 4종을 실플레이 1:1 해상도로 비교해 평소 보드 95%를 개방하는 『시안 A』 확정"
};

const fruitNightHearthFigure = {
  src: "assets/fig-fruit-night-hearth.png",
  alt: "밤 시간대에 모닥불, 횃불, 용광로, 마녀의 오두막 창문에서 따뜻한 방사형 빛이 퍼지고 좌측 책갈피 마도서 조합법과 우상단 황동 천구의가 열린 Project Fruit 인게임 화면",
  badge: "Lighting & UI · Plan A Live",
  title: "60fps 야간 방사형 광원 셰이더 & 시안 A 천구의·책갈피 마도서",
  caption: "최대 32개 방사형 광원·창문/화염 일렁임 셰이더(HUD 상위 레이어 분리)와 우상단 회전 황동 천구의·좌측 3색 천 책갈피 마도서 조합법 본적용"
};

const fruitTitleHdFigure = {
  src: "assets/fig-fruit-title-hd.png",
  alt: "별빛 밤바다 위 9명의 과일 마녀와 마녀의 오두막, 모닥불, 공방이 어우러진 Project Fruit HD 리마스터 타이틀 화면",
  badge: "HD Final · Title Diorama",
  title: "9마녀 세계관 & Style A Ultra-Clean HD 타이틀 디오라마",
  caption: "아홉 과일 마녀의 합동 마법 대폭발 서사와 황동 나침반 엠블럼, 40° 탑다운 HD 리마스터 에셋을 한 장면에 담은 공식 타이틀 화면"
};

const fruitDayVillageFigure = {
  src: "assets/fig-fruit-day-village.png",
  alt: "낮 시간대 세이지 초원 위에 마녀의 오두막, 임시 천막, 수호 결계탑, 마녀의 공방, 사역마, 40도 탑다운 HD 카드들과 시안 A 천구의·3색 책갈피가 배치된 인게임 화면",
  badge: "HD Final · Day Settlement",
  title: "낮 마을 정착지 & 1섬 플레이 카드 106/106 100% HD 전환",
  caption: "임시 천막→마녀의 오두막 정착 라인, 역할 문양 봉인 카드, 3색 책갈피와 황동 천구의가 어우러진 최종 HD 인게임 정착지 화면"
};

const fruitMacro4xFigure = {
  src: "assets/fig-fruit-macro-4x.png",
  alt: "4.0배 초근접 커서 줌으로 마녀의 오두막, 살구 캐릭터, 모닥불, 마도서 카드의 픽셀 그리드와 외곽선을 확인하는 인게임 화면",
  badge: "HD Final · 4.0× Macro Audit",
  title: "4.0× 초근접 커서 줌 칼도트 검증 (Mixel 0%)",
  caption: "0.15×~4.0× 17단계 커서 줌의 최대 근접 배율에서도 #38262E 1px 외곽선 꺾임과 Mixel(혼합 픽셀)이 0%인 Style A Ultra-Clean 정제 품질 확인"
};

const fruit9WitchesFigure = {
  src: "assets/fig-fruit-9witches-hd.png",
  alt: "9명의 과일 마녀(살구, 홍시, 복숭아, 오렌지, 블루베리, 포도, 레몬, 멜론, 사과)를 0도 평면에서 40도 탑다운 원근과 9인 9색 고유 표정으로 재설계한 Before/After 비교 시트",
  badge: "Stage 3-R · 9 Witches 40° Top-Down",
  title: "9마녀 40° 탑다운(2-Shifts) & 9인 9색 눈·표정 전면 재설계",
  caption: "정수리 윗면과 U자 곡선 밑단의 40° 탑다운 원근을 전 캐릭터에 통일하고 9인 9색 고유 눈매·표정과 21종 실시간 걷기/작업/대기 모션 시트를 연결"
};

const fruitParchmentBookFigure = {
  src: "assets/fig-fruit-parchment-book.png",
  alt: "살구 Lv.1 프로필과 보유 3/13 변신 예장실, 상단 오늘 식사 완료 배지, 하단 열람 중 시간 정지 안내가 양피지 2쪽 펼침면으로 정돈된 시안 A 마녀 수첩 화면",
  badge: "Wave 2 · Plan A Parchment Book",
  title: "시안 A 2쪽 양피지 마녀 수첩 전면 리디자인",
  caption: "원정·항로·접합선 웹 폼 위젯과 px 기술 문구를 0건으로 청산하고, 2쪽 양피지 펼침면에서 9마녀 능력·13벌 예장 실착·열람 중 자동 일시정지까지 통합"
};

const fruit3dConceptFigure = {
  src: "assets/fig-fruit-3d-concept.png",
  alt: "토이 디오라마, 지브리 수채 툰, 스토리북 2.5D 전환 바와 노을 조명 아래 킨츠기 금빛 접합선이 빛나는 Project Fruit 순수 WebGL2 3D 카툰렌더링 R&D 시안 화면",
  badge: "Concept R&D · WebGL2 59.97fps",
  title: "3D 카툰렌더링 WebGL2 R&D 비교 시안 (→ 2D 본편 재확정)",
  caption: "Nano Banana 3종 툰 비교 보드와 순수 WebGL2 59.97fps 100% 오프라인 3D 툰 셰이더 시안을 병렬 검증한 뒤, 9마녀×13예장 확장성을 위해 2D 픽셀 본편 노선 재확정"
};

const fruitLooksEverydayFigure = {
  src: "assets/fig-fruit-looks-everyday.png",
  alt: "살구, 홍시, 복숭아, 오렌지, 블루베리, 포도, 레몬, 멜론, 사과 9명의 과일 마녀 일상복 14프레임 전체 시트를 투명 배경과 초원 배경으로 나란히 검증한 스프라이트 보드",
  badge: "Target 95 · 9 Witches 14-Frame Sheet",
  title: "9마녀 일상복 전 14프레임 — 원화 특징 & 실루엣 분리 완결",
  caption: "포도 안경·복숭아 토끼귀 등 원화 핵심 특징과 9마녀 고유 실루엣(>=145px 차, 작업 폭 차 0px)을 감정 45종·1,638 실착 프레임 체계로 통일"
};

const fruitContinentJoinFigure = {
  src: "assets/fig-fruit-continent-join.png",
  alt: "서리 호수 섬 대륙 봉합 금테 리본 배너 아래 살구와 홍시가 금빛 킨츠기 접합선으로 이어지며 갈라진 대륙이 합체되는 클라이맥스 인게임 화면",
  badge: "Target 95 · Kintsugi Continent Join",
  title: "대륙 킨츠기 합체 리본 클라이맥스 (14_join)",
  caption: "외해 섬 현장 복구 완료 시 금테 리본과 금빛 마력선(킨츠기)으로 보로노이 대륙이 봉합되며 전용 대륙 합체곡이 재생되는 클라이맥스 연출"
};

const fruitBossArenaFigure = {
  src: "assets/fig-fruit-boss-arena.png",
  alt: "최종 보스 폭주한 대마법핵 1페이즈 아레나에서 서리 싹둑 가로 예고선, 4마녀 참전과 1:1 픽셀 이름표·밥공기 0/2 배지, 좌하단 사과 대사가 정돈된 인게임 화면",
  badge: "Target 95 · Final Boss Arena",
  title: "최종 보스전 정돈 아레나 & 다중 패턴 예고 (22_boss)",
  caption: "폭주한 대마법핵 3페이즈 보스전의 다중 가로 예고·거신 보호막 분리·동료 참전 연출과 1:1 픽셀 이름표·밥공기 배지를 정돈된 아레나에 통합"
};

const fruitV5EndingFigure = {
  src: "assets/fig-fruit-v5-ending.png",
  alt: "아홉 조각의 바다를 다시 하나로 되돌렸어요 회고 만화 4컷, 41일 차 항해 최종 통계, 자동 스크롤 엔딩 크레딧과 하단 9마녀 정렬 화면",
  badge: "Target 95 · V5 Style A Ending",
  title: "V5 Style A 4컷 회고 엔딩 & 항해 최종 통계 (24_credits)",
  caption: "아홉 마녀의 대륙 복원 4컷 회고 만화, 41일 항해 최종 통계, 자동 스크롤 크레딧과 9마녀 정렬 화면까지 V5 Style A로 마감한 그랜드 피날레"
};

const fruitV4Figures = [fruitUiCompareFigure, fruitNightHearthFigure];
const fruitV5FinalFigures = [
  fruitTitleHdFigure,
  fruitDayVillageFigure,
  fruitMacro4xFigure,
  fruit9WitchesFigure,
  fruitParchmentBookFigure,
  fruit3dConceptFigure
];
const fruitTarget95Figures = [
  fruitLooksEverydayFigure,
  fruitContinentJoinFigure,
  fruitBossArenaFigure,
  fruitV5EndingFigure
];
const fruitCourtyardFigure = {
  src: "assets/fig-fruit-courtyard-gameplay.png",
  alt: "게임에서 물레로 금실을 당겨 두 판자를 움직이는 화면. 아래에 이동과 시점 조작 안내가 보입니다.",
  badge: "게임 캡처",
  title: "근거리 금실 상호작용",
  caption: "물레 근처에서 입력하면 판자 두 장을 당깁니다. 동작 중 이동하면 취소되고, 카메라는 근접 보기와 전체 보기 사이를 전환합니다."
};
const axMonitorFigure = {
  src: "assets/fig-ax-monitor-flow.png",
  alt: "AX Monitor 구조도. 1분마다 자원과 토큰 사용량을 수집해 업무를 분류하고 비효율 후보를 표시합니다. 자동 문맥 연동은 비교 후 일시 정지했습니다.",
  badge: "시스템 구조",
  title: "로컬 자원 관측과 자동 문맥 전달",
  caption: "자원 수집은 계속하고, 네 조건의 실험에 사용한 자동 문맥과 외부 연동은 정지했습니다."
};
// AX Monitor 화면 캡처: 원본은 로컬 기록 폴더에 보존하고, 공개 사본은 작업 ID 등 식별자를 불투명하게 가린 뒤 메타데이터 없이 저장했습니다.
const axWorkloadFigure = {
  src: "assets/fig-ax-workload.png",
  alt: "AX Monitor 업무 대시보드. 선택 표본 145개, 평균 PC CPU 40.5%, 평균 GPU 전력 95.6W와 업무 유형별 작업 수·기록 수·토큰 표가 보입니다.",
  badge: "업무 대시보드",
  title: "업무 유형별 토큰과 PC 자원",
  caption: "1분 단위 표본을 업무 유형으로 묶어 작업 수, 총 토큰, 캐시 입력, 새로 처리한 입력과 출력을 함께 봅니다."
};
const axResourcesFigure = {
  src: "assets/fig-ax-resources.png",
  alt: "AX Monitor 자원 모니터링 화면. 대표 업무와 시스템별 평균 CPU, 평균·최대 메모리, 토큰 사용량 표가 보입니다. 한 업무 항목 이름은 가렸습니다.",
  badge: "자원 모니터링",
  title: "업무별 CPU·메모리 사용",
  caption: "작업이 함께 쓰는 CPU와 메모리를 대표 업무, 수집기, 앱 단위로 나눠 봅니다. 공개본에서는 업무 항목 이름 하나를 가렸습니다."
};
const axDiagnosticsFigure = {
  src: "assets/fig-ax-diagnostics.png",
  alt: "AX Monitor 비효율 탐지 화면. 검토 신호, 첫 표본과 마지막 표본 시각, 관측값, 우선순위가 표로 보이며 작업 ID 열은 회색 막대로 가렸습니다.",
  badge: "비효율 탐지",
  title: "검토할 비효율 후보",
  caption: "동종 작업 대비 급증과 동일 요청 반복을 후보로 표시하고 확인 방법을 안내합니다. 후보 수는 낭비량이나 절감액을 뜻하지 않습니다. 공개본에서는 작업 ID를 모두 가렸습니다."
};
const axAutoPausedFigure = {
  src: "assets/fig-ax-auto-paused.png",
  alt: "AX Monitor 자동 문맥 화면. 일시 중지 상태와 22건 확인, 15건 추가, 7건 생략 기록, 요청별 주제와 처리 시간 표가 보입니다.",
  badge: "자동 문맥 중지",
  title: "자동 문맥 일시 중지와 처리 이력",
  caption: "요청마다 관련 요약을 붙였는지, 생략했는지와 처리 시간을 남깁니다. 비교 실험 뒤 자동 문맥은 일시 중지했고 자원 수집은 계속합니다."
};
const axContextFigure = {
  src: "assets/fig-ax-context.png",
  alt: "AX Monitor 문맥 설정 화면. 새 요청 입력란, 기존 대화 유지 선택, 전송 미리보기와 보내기 버튼이 보입니다.",
  badge: "문맥 설정",
  title: "요청 전 문맥 확인",
  caption: "보낼 요청과 추가될 문맥을 미리 보고, 기존 대화를 유지할지 고른 뒤 전송합니다."
};
const axComparisonFigure = {
  src: "assets/fig-ax-comparison.png",
  alt: "4개 환경에서 같은 과제 5개를 수행한 비교 표. 환경별 전체 토큰, 새로 처리한 입력과 출력, 기본 대비 변화율, 경과 시간, 모델 호출, 도구 실패 횟수가 보입니다.",
  badge: "4조건 비교 실험",
  title: "문맥 관리 방식 4조건 비교",
  caption: "환경마다 과제 5개를 한 번씩 수행한 단일 실측입니다. 캐시와 도구 재시도의 영향이 섞여 있어 절감 효과로 단정하지 않습니다."
};
const axMonitorFigures = [
  axWorkloadFigure,
  axResourcesFigure,
  axDiagnosticsFigure,
  axAutoPausedFigure,
  axContextFigure,
  axComparisonFigure,
  axMonitorFigure
];
const fruitProjectFigures = [
  fruitTitleHdFigure,
  fruitCourtyardFigure,
  fruitDayVillageFigure,
  fruitParchmentBookFigure,
  fruitNightHearthFigure,
  fruitContinentJoinFigure,
  fruitBossArenaFigure,
  fruitV5EndingFigure,
  fruit3dConceptFigure,
  fruitLooksEverydayFigure
];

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
  source: "근거 · Soundr V43–V51 완료 보고서, 후속 재현 기록과 비교표(comparison.csv), 모델 선택 기록 및 녹음별 오차 집계. 방향 분포와 통제 짝은 V43·V44의 기존 집계입니다.",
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
    ["V50 → V60", "학습 창 확대, 직접음과 반사음 분리, 다른 마이크 배열에서 학습한 특징의 전이, 방향 전환 때의 가중치 조정을 비교했습니다. 공통 기준 모델은 V49입니다."]
  ],
  charts: [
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
  source: "근거 · CMU DoV 원자료 감사 및 C1–C4 실험 보고서, comparison.csv, four-splits.csv, confusion.csv의 집계값.",
  methods: [
    ["V42 MLP", "기존 특징에 다층 신경망을 적용한 기준선."],
    ["C1", "4채널의 로그 스펙트럼 크기로 8방향 분류."],
    ["C2", "위상과 채널 간 위상차(IPD)를 추가해 마이크 사이의 도착 시간 차이 활용."],
    ["C3", "C2에 마이크 기준 도래 방향(DOA) 공동 학습 추가."],
    ["C4", "원형 각도 손실을 더해 0°와 360°의 연속성을 반영. 발화 방향만 학습."],
    ["C4+DOA", "원형 벡터·방향 구간 분류와 도래 방향을 함께 학습. 연속 벡터는 45° 단위로 환산해 분류 모델과 비교."]
  ],
  charts: [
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
    {
      id: "proj-srpg",
      scope: "personal",
      scopeLabel: "개인 프로젝트",
      tone: "tactical",
      toneLabel: "Indie Tactical Game · Interactive Prototype",
      cover: "assets/art-srpg.jpg",
      title: "SRPG 인디 게임 프로토타입 (srpg)",
      category: "게임 · 창작",
      status: "진행 중",
      period: "2026.12 — 현재",
      organization: "Personal Project",
      summary: "AI 에이전트와 협업해 제작 중인 3D 피규어·카드·캠프·RPG 스탯 기반 인디 전략 게임 프로젝트입니다.",
      figures: [srpgFigure],
      story: {
        oneLiner: "손맛 있는 피규어·카드 물리 연출과 캠프·의상 육성을 결합해 AI와 함께 만드는 인디 전략 RPG",
        why: "연구와 엔지니어링 역량을 넘어, 직접 재미있게 플레이할 수 있는 인터랙티브 게임 세계를 AI 협업 개발로 완성해 보고 싶었습니다.",
        how: "카드와 3D 피규어가 자연스럽게 흔들리는 물리 감각(dangle physics)과 의상·RPG 스탯, 캠프 확장 및 핸드북 UI를 모듈별로 쪼개 전용 Git 워크스페이스에서 반복 프로토타이핑하고 있습니다.",
        result: "핵심 인터랙션·스탯·캠프 시스템을 동작하는 프로토타입으로 구현했고, 향후 Orca Worktree 기반으로 기능·아트·밸런스를 병렬 확장할 준비를 마쳤습니다.",
        metrics: [
          { value: "Physics", label: "피규어·카드 손맛", sub: "Dangle Physics 인터랙션" },
          { value: "RPG Loop", label: "육성·캠프 시스템", sub: "의상 스탯 · 캠프 확장 · 핸드북" },
          { value: "Git + AI", label: "전용 워크스페이스", sub: "projects/srpg 이관 완료" }
        ],
        takeaway: "복잡한 인터랙티브 상태와 시각 연출을 AI 에이전트와 함께 빠르게 프로토타이핑하고 검증하는 창작 실험실입니다."
      },
      highlights: [
        "카드·피규어 물리 흔들림(dangle physics), RPG·의상 스탯, 캠프 확장 및 핸드북 UI 구현",
        "전용 projects/srpg 워크스페이스로 이관 완료(Git 히스토리 및 AGENTS.md 보존)",
        "향후 Orca Worktree 기반으로 기능·아트·밸런스 병렬 개발 예정"
      ],
      stack: ["Game Dev", "Pixel & 3D Assets", "AGENTS.md", "Git"]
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
      cover: axWorkloadFigure.src,
      title: "AX Monitor",
      category: "AI 시스템 · 개발 도구",
      status: "관측 중",
      period: "2026.12 — 현재",
      summary: "AI 작업에서 쓰는 토큰과 PC 자원을 로컬에서 관측하고, 검토할 비효율 후보를 찾는 개인 AX 프로젝트입니다.",
      followUp: {
        title: "12월 16~17일 · 1분 자동 수집 관측",
        body: "한국 시각 12월 16일 05:10:25부터 17일 03:28:49까지 로컬 수집기가 기록한 시스템 자원 표본 1,338개를 확인했습니다. CPU·메모리·GPU 계측의 지속 여부를 점검했습니다. 실험과 일상 사용을 구분한 효율 비교는 후속 분석 과제입니다."
      },
      recentUpdates: [{
        title: "12월 17일 · AX Guard v1 실시간 진단",
        body: "사용량 한도, 반복 상태 조회, 대화 문맥 급증, 연속 중단, 메모리 부족을 살피는 로컬 진단 엔진을 구현했습니다. 관측 저장소는 읽기 전용으로 열고 진단을 별도 저장했습니다. 단위 테스트 15건과 최근 48시간 기록 재검증을 마쳤으며, 관측 모드에서 알림 후보를 계산해 로컬에 남겼습니다."
      }],
      story: {
        why: "AI 작업량과 PC 자원 변화가 따로 기록돼 어떤 업무에 사용량이 집중되는지 비교하기 어려웠습니다.",
        how: "CPU·메모리·GPU 전력과 토큰 사용량을 1분 단위로 모았습니다. 작업을 자동 분류하고, 분류가 어려운 작업은 별도로 남겼습니다. 자원 사용과 토큰 급증을 후보로 표시하고, 요청에 관련 요약을 붙이는 자동 문맥 연동도 시험했습니다.",
        result: "기본 환경, AX 자동 문맥, 외부 문맥 도구, 두 기능을 함께 쓴 환경에서 같은 과제 5개씩을 비교했습니다. 답변 20개는 모두 정답과 일치했지만 캐시와 도구 재시도의 영향이 섞였습니다. 자동 문맥은 일시 정지하고 외부 연동을 해제한 뒤 로컬 수집을 계속했습니다.",
        metrics: [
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
        title: "12월 17~18일 · 4채널 추적 기준 모델과 후보 검증",
        body: "개발 검증에서 정한 V49를 공통 기준 모델로 유지했습니다. V53의 기존 방 개선은 새 방에서 재현되지 않았습니다. V60의 고정 결합 후보도 기존 방에서 오차를 줄였으나 새 방의 변화는 불확실했습니다. 연속 녹음의 오프라인 추론을 평가했으며 실제 장치 지연은 측정 전입니다."
      }],
      story: {
        why: "소리가 들어오는 방향은 마이크 기준으로 비교적 잘 잡혀도, 화자가 어느 쪽을 향해 말하는지는 새 방에서 추정하기 어려웠습니다.",
        how: "고정 시험 두 곳에서 기존 발화 시점 표시를 이용한 추적과 마이크 음향만으로 갱신하는 연속 추적을 따로 평가했습니다. 발화 방향(DOV)은 화자가 향한 쪽, 도래 방향(DOA)은 배열에서 소리가 오는 쪽입니다.",
        result: "같은 4채널 음향 단독 조건에서 V48의 발화 방향 오차는 기존 방 A 28.30°·새 방 B 39.58°, V49는 A 26.56°·B 37.20°였습니다. V49의 도래 방향 평균은 A 3.23°·B 5.41°입니다. 새 방의 DOV 평균 20°는 후속 연구 목표로 남았습니다.",
        metrics: [
          { value: "39.58° → 37.20°", label: "새 방 평균 발화 방향 오차", sub: "V48 → V49 · 음향 단독 · 같은 시험 1,598개" },
          { value: "28.30° → 26.56°", label: "기존 방 평균 발화 방향 오차", sub: "V48 → V49 · 음향 단독 · 같은 시험 1,461개" },
          { value: "5.41°", label: "새 방 평균 도래 방향 오차", sub: "V49 · 마이크 배열 기준 · DOV와 별도 채점" },
          { value: "94.83%", label: "새 방 통제 짝 방향 구별률", sub: "V43 E2 · 5,722짝 · 고정 방향 50.00%, 도래 방향만 63.28%" }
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
    {
      id: "proj-fruit",
      scope: "personal",
      scopeLabel: "개인 프로젝트",
      tone: "tabletop",
      toneLabel: "9-Witch Tabletop Survival · Godot 4.7 & 49/49 Commercial Polish",
      cover: "assets/fig-fruit-title-hd.png",
      title: "Project Fruit — 9마녀 심리스 대륙 생존 카드 게임 (Godot 4)",
      category: "게임 개발 · 멀티에이전트 디렉팅",
      status: "49/49 이중 PASS",
      period: "2026.12 — 현재",
      organization: "Personal Project · Game Directing, Core Engineering & HD Pixel Pipeline",
      summary: "9명의 과일 마녀 합동 마법 대폭발 서사를 중심으로 판게아 V4 심리스 대륙(10,240×7,680px 보로노이 퍼즐 도킹), 시안 A(별빛 천구의·3색 책갈피·2쪽 양피지 마녀 수첩) 고유 UI, 60fps 32광원 낮·밤 셰이더, V5 Style A 226+ 카드·48kHz 다성부 BGM 19곡을 완결한 Godot 4 테이블탑 생존 게임입니다. 10대 영역 49개 세부 항목 95점 자율 마라톤에서 Gemini 4 Neon·Claude Code Opus 5.5 4라운드 이중 만장일치 PASS(49/49)와 25/25 테스트(22,685 checks, 0 failures)를 통과해 공식 Windows 실행 파일(ProjectFruit.exe, 214.45MB)로 빌드했습니다.",
      update: {
        title: "12월 16일 새벽 · 이동과 금실 상호작용 실험",
        body: "카드 보드와 분리한 마당에서 충돌을 반영한 이동 거리를 걷기 애니메이션에 연결했습니다. 물레 근처의 고정 입력으로 금실을 당기고, 이동하면 중단됩니다. Windows 실행본에서 금실 동작 완료와 두 카메라 시점, 메뉴 복귀를 확인했습니다."
      },
      followUp: {
        title: "12월 16일 · 정면 보행의 발 디딤 프레임 분석",
        body: "정면 걷기 24프레임을 발 지지 두 구간으로 나누고, 프레임마다 몸통 이동과 발의 상대 좌표를 비교했습니다. 좌우 각 12프레임 동안 기준 발의 화면 위치가 일정하도록 브라우저 시제품을 만들었습니다. 본편 적용보다 먼저 발 미끄러짐을 확인하기 위한 실험입니다."
      },
      story: {
        oneLiner: "9명의 과일 마녀가 흩어진 보로노이 심리스 대륙을 봉합해 나가는 V5 칼도트·48kHz 19곡 상업 마감 테이블탑 생존 게임",
        why: "초기 프로토타입은 부스터 팩 뽑기·직사각형 바둑판 섬·웹 폼형 HUD와 0° 평면 도트 때문에 상업 인디 게임 기준에 미달했고, HD 리마스터 직후에도 GPT-6.3-Astra 7축 독설 감사(31/70)에서 배식 규칙·줌아웃 가독성·실플레이 마찰·외해 섬 반복 구조 등 냉정한 상업성 한계가 드러났습니다.",
        how: "① 9마녀 서사·마녀의 공방·60fps 32광원·판게아 V4 심리스 대륙·211 HD PNG(54/60 PASS)를 구축한 뒤, 줌아웃 1:1 픽셀 이름표(CardLabelOverlay)와 Wave 1·2 P0 복구, 실플레이 4대 불편 완치 및 시안 A 2쪽 양피지 마녀 수첩 리디자인(31→38→44/70 PASS)을 완료하고, 3D 카툰 WebGL2(59.97fps) R&D 비교 끝에 9마녀×13예장 확장성을 위해 2D 픽셀 본편 노선을 재확정했습니다. ② 이어 10대 영역 49개 세부 항목 전부 >= 95점(NOT ASSESSED 봉쇄) 루브릭 아래 GPT-6.3-Astra 구현 ↔ Gemini 4 Neon + Claude Code Opus 5.5 4라운드 이중 냉철 검수 마라톤을 수행하며 48kHz 19곡 오디오(0.38 LU)·원화 특징 1,638 실착 프레임·V5 카드 226종·8개 외해 섬 데이터 주도화를 완결했습니다.",
        result: "Gemini 4 Neon(R1 3→R2 16→R3 46→R4 49/49 PASS, 평균 95.6·최저 95)과 Claude Code Opus 5.5(R1 3→R2 18→R3 41→R4 49/49 PASS, 10/10 전 영역 95+) 이중 만장일치 합격을 달성했습니다. Godot 4.7.2 헤드리스 테스트 25/25 스위트(22,685 checks), 193장 보드 p95 13.101ms, 중앙 이탈 0/24 · 라벨 교차 0/1,793 · 확대 도트 불일치 0/7,054, 공식 ProjectFruit.exe(214.45MB, OpenGL 3.3 120프레임 스모크 EXIT=0)까지 실측 검증을 마쳤습니다.",
        metrics: [
          { value: "49 / 49 PASS", label: "이중 만장일치 95+ 검수", sub: "Gemini 4 Neon(평균 95.6) · Claude Opus 5.5(10/10)" },
          { value: "22,685 checks", label: "25/25 테스트 & 공식 EXE", sub: "193장 보드 p95 13.1ms · EXE 214.45MB" },
          { value: "19곡 · V5 226+", label: "48kHz 오디오 · V5 카드", sub: "LUFS 0.38 · 1,638프레임 · 8섬 데이터 주도" }
        ],
        takeaway: "평균 점수의 함정을 없앤 49개 개별 95점 루브릭과 다중 모델 적대적 교차 QA, 실플레이 피드백·정량 계측(22,685 checks · 실창 126컷)을 결합해 1인 디렉팅으로 상업 마감 기준을 끝까지 돌파한 사례입니다."
      },
      figures: fruitProjectFigures,
      diagramKeys: ["fruit-target95-marathon", "fruit-hd-gate"],
      highlights: [
        "9마녀 세계관 & 판게아 V4 심리스 대륙: 9명의 과일 마녀 합동 마법 대폭발 서사·마녀의 공방 4탭 UI(진행률 100% 보존)·60fps 32광원 낮/노을/밤/여명 셰이더·10,240×7,680px 도메인 워핑 보로노이 역산 분할(overlap=0, missing=0)·16×16 청크 컬링·0.15×~4.0× 17단계 커서 줌·시안 A 별빛 천구의 & 3색 책갈피 구현",
        "Style A Ultra-Clean HD 풀 리마스터(211 HD PNG · 54/60 PASS) → Wave 1·2 상업성 신뢰 복구(31→38→44/70 PASS): CardLabelOverlay(0.30x~1.15x 1:1 픽셀 이름표 + 1.15x+ MSDF), GPT-6.3-Astra 7축 감사 P0 5건 완치, 실플레이 4대 불편(황금 점선·초반 밀도·양방향 식사/fed_today·시안 A 2쪽 양피지 마녀 수첩 px 문구 0건) 완치 및 54일 무치트 식량 경제 89/89인분 검증",
        "3D 카툰렌더링 컨셉 R&D → 2D 픽셀 본편 노선 재확정: 본편 무수정 상태로 Nano Banana 3종 툰 비교 보드(토이 디오라마·지브리 수채 툰·팝업북 2.5D/3D)와 순수 WebGL2 59.97fps 오프라인 플레이어블 3D 시안을 병렬 비교한 뒤 9마녀×13예장 확장성을 위해 2D 본편 노선 확정",
        "10대 영역 49개 세부 항목 95점 자율 마라톤 49/49 이중 만장일치 PASS: GPT-6.3-Astra ↔ Gemini 4 Neon(R1 3→R2 16→R3 46→R4 49/49, 평균 95.6·최저 95) + Claude Code Opus 5.5(R1 3→R2 18→R3 41→R4 49/49, 10/10 전 영역 95+) 4라운드 교차 검증(NOT ASSESSED 봉쇄·실창 126컷)",
        "상업 마감 도약 & 공식 릴리스 검증: 48kHz 다성부 BGM 19곡(대륙 합체곡·승리곡 분리, LUFS 편차 0.38 LU, 20전환 드롭 0)+12종 SFX, 원화 특징(포도 안경·복숭아 토끼귀)·9마녀 고유 실루엣(>=145px 차, 작업 폭 차 0px)·감정 45종·편지 54통·1,638 실착 프레임, 레거시 pixel_v3 VFX 0건 청산 + V5 카드 226종 + V5 회고 엔딩(24_credits), 8개 외해 섬 2단계 현장 복구·8규칙·8수호자 데이터 주도화(island_* 하드코드 0), 1섬 중반 공백 561.6s→173.9s 단축, 193장 보드 p95 13.101ms, 25/25 테스트 22,685 checks, 공식 ProjectFruit.exe(214.45MB, OpenGL 3.3 120프레임 스모크 EXIT=0)"
      ],
      stack: ["Godot 4.7", "GDScript", "GLSL Lighting Shader", "Voronoi Seamless World", "48kHz Multi-Stem Audio", "Pixelbanana V5 Pipeline", "Orca Multi-Agent"]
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
      lead: "한국 시각 12월 16일 05:10 이후부터 17일 03:29까지의 기록입니다. CMU와 Soundr의 발화 방향 평가를 각각 검산했고, AX Monitor의 자동 수집, SONG2 음높이 계측, Project Fruit 보행 시제품을 확인했습니다.",
      periods: {
        daytime: "12월 16일 · 05:10 이후",
        overnight: "12월 17일 새벽 · 03:29까지"
      }
    },
    "2026-12-15": {
      title: "발화 방향 검증과 로컬 도구 개발",
      lead: "12월 15일에는 공간 음향 모델과 외부 평가 자료를 검증하고, 웹 화면과 로컬 음성·대화 도구를 다듬었습니다. 16일 새벽에는 자원 관측 도구와 정적 브리핑을 확인하고, 4채널 음향 모델과 Windows 게임 실험판을 비교했습니다.",
      periods: {
        daytime: "12월 15일",
        overnight: "12월 16일 새벽"
      },
      figures: [axMonitorFigure, fruitCourtyardFigure]
    },
    "2026-12-14": {
      title: "오프라인 여행 가이드 제작과 음향·게임 실험",
      lead: "14일에는 연결 없이도 열 수 있는 여행 가이드를 만들었습니다. 15일 새벽에는 3D 음향 포트폴리오 미리보기, 단일 마이크 방향 판별, Project Fruit의 첫 맵을 실험했습니다.",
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
    "2026-12-13": {
      title: "Project Fruit 10대 영역 49개 세부 항목 95점 달성 자율 마라톤 — 49/49 이중 만장일치 PASS",
      lead: "기능·재미·스토리·음악·애니메이션·연출·아트·UI/UX·캐릭터 매력·게임 설계 10대 영역을 49개 세부 항목(영역 평균이 아닌 개별 항목 전부 >= 95/100)으로 세분화하고, NOT ASSESSED 거짓 합격을 원천 봉쇄한 적대적 QA 기준으로 GPT-6.3-Astra ↔ Gemini 4 Neon + Claude Code Opus 5.5 4라운드 이중 교차 검증을 완주했습니다. 48kHz 19곡 오디오, 원화 특징 1,638 실착 프레임, V5 카드 226종·회고 엔딩, 8개 외해 섬 데이터 주도화까지 상업 마감 기준을 돌파하며 49/49 이중 만장일치 PASS와 25/25 테스트(22,685 checks)·공식 ProjectFruit.exe(214.45MB)를 달성한 기록입니다.",
      kpis: [
        { label: "이중 냉철 검수 (R4)", value: "49 / 49 만장일치 PASS" },
        { label: "헤드리스 테스트 스위트", value: "25/25 · 22,685 checks" },
        { label: "48kHz 오디오 & V5 아트", value: "19곡(0.38 LU) · V5 226종" },
        { label: "성능 & 공식 EXE 빌드", value: "p95 13.101ms · 214.45MB" }
      ],
      figures: fruitTarget95Figures,
      diagrams: ["fruit-target95-marathon"],
      insights: [
        {
          title: "평균의 함정을 깬 49개 개별 >= 95점 루브릭과 NOT ASSESSED 봉쇄",
          body: "영역 평균 95점은 치명적 약점 1~2개를 가리기 쉽습니다. 10대 영역을 49개 세부 항목으로 쪼개 모든 단일 항목 >= 95점과 실증 캡처·수치 기반 채점(NOT ASSESSED 불합격 처리)을 강제하자 진짜 상업 마감 과제가 정밀하게 드러났습니다."
        },
        {
          title: "이중 적대적 교차 QA가 끌어올린 4라운드 수직 도약 (3/49 → 49/49)",
          body: "GPT-6.3-Astra 구현물을 Gemini 4 Neon(R1 3→R2 16→R3 46→R4 49/49, 평균 95.6·최저 95)과 Claude Code Opus 5.5(R1 3→R2 18→R3 41→R4 49/49, 10/10 전 영역 95+)가 독립 교차 검증하자 서로 다른 맹점이 동시에 보완되며 실창 126컷 전수 기준을 돌파했습니다."
        },
        {
          title: "오디오(48kHz 19곡)·원화 특징(1,638프레임)·V5 연출의 동시 마감",
          body: "대륙 합체곡·승리곡을 분리한 48kHz 다성부 BGM 19곡(LUFS 편차 0.38 LU, 20전환 드롭 0)과 12종 SFX, 포도 안경·복숭아 토끼귀·실루엣 >=145px 차·감정 45종·편지 54통·1,638 실착 프레임, 레거시 pixel_v3 VFX 0건 청산과 V5 226카드·회고 엔딩까지 전 감각 축의 완성도를 통일했습니다."
        },
        {
          title: "8개 외해 섬 데이터 주도화와 193장 보드 p95 13.101ms 실측 보증",
          body: "외해 8섬에 2단계 현장 복구·고유 8규칙·고유 8수호자를 데이터 주도화(island_* 하드코드 0)하고 1섬 중반 공백을 561.6s→173.9s로 단축하면서도, 라벨 1,793쌍 교차 0·확대 도트 7,054개 불일치 0·193장 보드 p95 13.101ms와 214.45MB EXE OpenGL 3.3 120프레임 스모크(EXIT=0)를 달성했습니다."
        }
      ]
    },
    "2026-12-12": {
      title: "Project Fruit HD 풀 리마스터(54/60 PASS) → 7축 상업 감사 Wave 1·2(44/70 PASS) & 3D R&D 탐색",
      lead: "오전에는 9마녀 40° 탑다운(2-Shifts) 9인 9색 재설계와 211 HD PNG(1섬 106/106, Mixel 0%)로 독립 상업 품질 게이트 54/60 PASS를 완결했고, 오후~밤에는 줌아웃 1:1 픽셀 이름표와 GPT-6.3-Astra 7축 독설 감사(31/70) 수용 → Wave 1 P0 5건 복구·실플레이 제보 4대 불편 완치·시안 A 2쪽 양피지 마녀 수첩 전면 리디자인으로 Claude Code 교차 검증 44/70 PASS(21,162 checks)까지 돌파했습니다. 이어 3D 카툰렌더링 WebGL2(59.97fps) R&D 시안을 병렬 비교한 뒤 2D 픽셀 본편 노선을 최종 재확정했습니다.",
      kpis: [
        { label: "HD 게이트 & 7축 검증", value: "54/60 · 44/70 PASS" },
        { label: "HD 칼도트 & 양피지 UI", value: "211 PNG · px 0건" },
        { label: "회귀 테스트 & 54일 경제", value: "21,162 checks · 89/89" },
        { label: "3D R&D 비교 → 본편 확정", value: "WebGL2 → 2D 확정" }
      ],
      figures: fruitV5FinalFigures,
      diagrams: ["fruit-hd-gate", "fruit-wave-audit"],
      insights: [
        {
          title: "시점 통일(40° 탑다운)과 9인 9색 실루엣이 캐릭터 생동감을 가른다",
          body: "0° 평면 동일 눈매에서 정수리 윗면과 U자 곡선 밑단의 40° 탑다운 원근(2-Shifts) 및 9인 9색 고유 표정·21종 모션 시트로 교체하자, 카드와 지형 위에 섰을 때의 입체감과 개성이 한 번에 살아났습니다."
        },
        {
          title: "엄격 픽셀 자동 감사(Mixel 0%)로 211종 에셋의 품질 바닥을 고정",
          body: "단순 육안 확인에 의존하지 않고 격자 정렬·팔레트·외곽선 꺾임·혼합 픽셀(Mixel)을 전수 검사하는 엄격 게이트(EXIT=0)를 통과시키자 4.0× 초근접 줌에서도 단 하나의 이질적 에셋이 남지 않았습니다."
        },
        {
          title: "제작자와 분리된 독립 60점 상업 검수 게이트의 힘",
          body: "Art·UI/UX·Atmosphere 3축 60점 기준의 독립 검수(39 → 49 → 54/60, P0=0, P1=0)를 반복 적용하자, 작업자가 익숙해져 놓치기 쉬운 시각 위계와 야간 분위기 결함까지 객관적으로 걸러낼 수 있었습니다."
        },
        {
          title: "16,909개 자동 체크 + 실창 OpenGL 3.3 스모크로 릴리스 신뢰성 확보",
          body: "24/24 헤드리스 로직 테스트와 167.87MB 공식 Windows EXE 실창 스모크(EXIT=0), 1280×720 60fps 개발일지 3·4화 MP4 아카이빙을 한 사이클로 묶어 재현 가능한 최종 산출물을 남겼습니다."
        },
        {
          title: "독설 감사(31/70)와 실플레이 제보 4건이 만든 진짜 상업성 도약 (44/70 PASS)",
          body: "HD 합격에 안주하지 않고 GPT-6.3-Astra 7축 무삭제 감사(31/70)와 직접 플레이 제보 4건(첫 3분 황금 점선·초반 밀도·양방향 식사/fed_today·시안 A 2쪽 양피지 수첩)을 정면 수용하자, Claude Code R1 24건 적발 → 전수 수정 → R2 44/70 PASS와 54일 무치트 식량 경제 89/89인분·사역마 손실 0까지 끌어올렸습니다."
        },
        {
          title: "3D 카툰 WebGL2(59.97fps)를 직접 띄워 비교하고 2D 픽셀 본편을 확신하다",
          body: "추측 대신 본편 무수정 상태로 Nano Banana 3종 툰 비교 보드와 순수 WebGL2 59.97fps 플레이어블 3D 시안을 나란히 비교해 본 결과, 9마녀×13예장 확장성과 본편 밀도를 극대화할 최적 노선이 2D 픽셀 아트임을 명확히 재확정하고 3D 시안은 R&D 아카이브로 보존했습니다."
        }
      ]
    },
    "2026-12-11": {
      title: "Project Fruit 9마녀 세계관 · 시안 A 천구의 UI · 판게아 V4 심리스 대륙 & Pixelbanana 파이프라인",
      lead: "부스터 카드팩과 바둑판 섬 격자를 과감히 걷어내고, 9마녀 합동 마법 대폭발 서사와 2시간 22분 V3 정석 본편, UI 4종 비교 끝에 채택한 『시안 A: 별빛 천구의 & 3색 책갈피』, 10,240×7,680px 보로노이 퍼즐 도킹 심리스 대륙, 그리고 4-pass 결정론적 칼도트 정제 파이프라인(Pixelbanana Style A)까지 게임성·월드·UI·아트 기반을 하루 만에 전면 전환한 기록입니다.",
      kpis: [
        { label: "무치트 1섬 출항 실측", value: "141.99분 (2시간 22분)" },
        { label: "판게아 V4 영토 & 분할", value: "5.12× · overlap=0, missing=0" },
        { label: "시안 A UI 보드 개방률", value: "95% 개방 · 17단계 0.15×~4.0× 줌" },
        { label: "4-pass 칼도트 정제", value: "외곽선 꺾임 0 · 잡티 -98~100%" }
      ],
      figures: fruitV4Figures,
      diagrams: ["fruit-v4-architecture"],
      insights: [
        {
          title: "랜덤 카드팩을 버리고 9마녀 서사와 정착 루프를 세우니 고유성이 생겼다",
          body: "9명의 과일 마녀 합동 마법 대폭발 인트로와 진행률 100% 보존형 『마녀의 공방』, 임시 천막→마녀의 오두막 정착, 5일 주기 붉은 균열의 밤·3페이즈 거신 보스전을 엮어 2시간 22분 분량의 정석 생존 본편을 완성했습니다."
        },
        {
          title: "UI는 4종을 실해상도로 나란히 비교해야 최선의 절제가 보인다",
          body: "천구의·목재 작업대·공간 마법진 링·봉랍 두루마리 4종을 1280×720에서 직접 비교한 결과, 텍스트 버튼과 바닥 간판을 걷어내고 보드 95%를 열어두는 『시안 A: 별빛 천구의 & 3색 책갈피』가 가장 선명한 해답이었습니다."
        },
        {
          title: "보로노이 역산 분할과 16×16 컬링으로 5.12배 심리스 대륙을 60fps에 담다",
          body: "거대 대륙(10,240×7,680px)을 도메인 워핑 보로노이로 overlap=0, missing=0 역산 분할해 섬 해금 시 암벽 절단면이 금빛 마력선(킨츠기)으로 맞물리게 하고, 16×16 청크 뷰포트 컬링으로 9섬 합체 후에도 60fps를 유지했습니다."
        },
        {
          title: "생성 AI 도트의 한계는 4-pass 결정론적 픽셀 정제 엔진으로 돌파한다",
          body: "Lab 팔레트 압축·대각선 보존 잡티 제거·1px #38262E L-jaggy 제거·이진 알파 4단계 후처리를 자동화하자 외곽선 꺾임 0·잡티 -98~100%의 일관된 코지 아틀리에 동화풍(Style A) 대량 생산 기반이 완성됐습니다."
        }
      ]
    },
    "2026-12-10": {
      title: "Project Fruit 9섬 데모 완주 · 생존 UX 전면 재설계 · 무중단 멀티에이전트 전환",
      lead: "9개 조각섬·9동료·3페이즈 보스까지 완주하는 Windows EXE 데모와 3축 병렬 감사·46배 코어 최적화를 마무리하고, 직접 플레이한 첫 3분 감각을 기준으로 해무 2장 오프닝·Stacklands형 카드 문법·솜인형 노동력 경제까지 전면 재설계한 하루의 기록입니다. 작업 중 모델 한도 소진에도 무중단 역할 전환으로 완주해 포트폴리오에 아카이빙했습니다.",
      kpis: [
        { label: "보드 자동 정리", value: "199.4 → 4.332ms (46×)" },
        { label: "6축 UX 감사 점수", value: "29 → 38 → 44 / 60" },
        { label: "P0 결함 & 모듈화", value: "15건 해결 · 1,052→377줄" },
        { label: "데모 & 멀티에이전트", value: "9섬 EXE · 무중단 전환" }
      ],
      figures: fruitFigures,
      diagrams: ["fruit-orchestration"],
      insights: [
        {
          title: "자동 테스트 통과가 곧 직관적인 재미는 아니다",
          body: "9개 섬 완주 데모와 3축 병렬 감사로 기술적 완성도를 높인 뒤에도, 첫 3분을 직접 플레이해 보면 초반 7개 퀘스트와 은유적 카드가 주는 인지 부하가 즉시 드러납니다."
        },
        {
          title: "튜토리얼 대신 해무·수첩의 물리적 인과관계로 가르치기",
          body: "구름 해무 속에 [살구 + 수첩] 단 2장만 두고 직접 안개를 수색하고 실물 수첩을 줍게 하자, 가이드 원이나 바닥 라벨 없이도 조작과 목표가 자연스럽게 체득됐습니다."
        },
        {
          title: "솜인형 노동력 증식과 야간 식량 유지비의 경제 줄다리기",
          body: "재봉대에서 솜인형 일꾼을 늘릴수록 채집·제작 속도는 빨라지지만 매일 밤 인원×2 식량을 감당해야 하며, 굶으면 해진 천으로 풀리고 살구까지 굶으면 생존 실패에 이르는 긴장감이 살아났습니다."
        },
        {
          title: "모델 한도가 닿아도 멈추지 않는 멀티에이전트 관제",
          body: "Claude Code 한도 소진 즉시 송이 봇이 설계·UI·검수 역할을 Gemini 4 Carbon(Antigravity)에 인계하고 Codex가 코어·빌드를 맡아 맥락 손실 없이 개발 리듬을 지켰습니다."
        }
      ]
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
          body: "휴지통 이동, undo_log.json 기록, 민감 증빙 격리(04_면접_증빙_비공개) 규칙을 AGENTS.md에 박아두면 빠르고 안전합니다."
        }
      ]
    }
  },

  logs: [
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
      id: "log-20261216-05", date: "2026-12-16", periodKey: "daytime",
      title: "Project Fruit 정면 보행 24프레임 분석",
      category: "창작", projectIds: ["proj-fruit"], projectLinks: true,
      summary: "정면 보행의 몸통과 발 위치를 프레임별로 대조하고 지지발이 미끄러지는지 확인할 브라우저 시제품을 만들었습니다.",
      done: [
        "정면 걷기 24프레임을 두 발의 지지 구간 12프레임씩으로 나눴습니다.",
        "접촉표에서 몸통 좌표와 발의 상대 좌표를 합쳐 각 지지 구간의 발 위치가 일정한 것을 확인했습니다."
      ],
      learned: "발의 화면 좌표를 프레임별로 비교하면 몸통 이동과 그림의 발 움직임 차이로 생기는 미끄러짐을 찾을 수 있습니다.",
      tags: ["Project Fruit", "보행", "발 디딤", "프레임 분석"]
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
      id: "log-20261215-09",
      date: "2026-12-15",
      periodKey: "overnight",
      title: "Project Fruit 마당에서 이동·금실·시점 조작 검증",
      category: "창작",
      projectIds: ["proj-fruit"],
      tags: ["Godot", "충돌", "카메라", "8방향 걷기", "Windows 빌드"],
      summary: "본편 저장과 분리한 마당에서 직접 이동, 금실 상호작용, 시점 전환을 구현했습니다.",
      done: [
        "충돌 처리 후 실제 이동 거리로 8방향 걷기 프레임을 진행합니다.",
        "물레 근처에서 금실로 판자 두 장을 당기고, 동작 중 이동하면 취소합니다.",
        "캐릭터를 따라가는 근접 시점과 섬 전체 보기의 전환을 제공합니다."
      ],
      learned: "Windows 실행본의 입력 기록에서 이동, 금실 완료, 시점 전환과 본편 메뉴 복귀를 확인했습니다."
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
      id: "log-20261214-03",
      date: "2026-12-14",
      title: "12월 15일 새벽 · Project Fruit 첫 맵과 아트 시안 실험",
      category: "창작",
      projectIds: ["proj-fruit"],
      summary: "간단한 도형으로 만든 세 가지 플레이 시안에서 조작감을 비교하고, 육각 타일의 연쇄 작동을 중심으로 첫 맵 실험판을 만들었습니다.",
      done: [
        "시설을 차례로 활성화하고, 떨어진 시설을 실로 연결하며, 섬을 합치는 규칙을 첫 맵에서 구현했습니다.",
        "선택과 보드 연출을 엮은 이야기 초안을 만들고, 추천 진행 경로에서 섬 합류와 결말까지 확인했습니다. 플레이 규칙과 내부 브라우저 테스트의 결과를 정리했습니다.",
        "조각보 자수판, 2D 조명, 원형 식탁의 조작형 아트 시안을 만들었습니다. 첫 맵과 아트 방향 모두 실험판 단계입니다."
      ],
      learned: "규칙 계산과 화면 연출을 나누면, 시각 효과를 바꾸면서도 같은 조작으로 연쇄와 자원 정산을 점검할 수 있습니다.",
      tags: ["Project Fruit", "육각 타일", "플레이 프로토타입"]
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
      summary: "12월 12일과 13일 게임 개발일지의 게시 상태를 프로젝트 인수인계 문서에 동기화했습니다.",
      done: [
        "포트폴리오 게시본과 게임 작업본이 각각 어느 버전인지 기록해 다음 작업이 이어질 기준을 남겼습니다.",
        "앞선 개발·검수 기록과 이번에 반영한 일지·도판의 범위를 함께 정리했습니다."
      ],
      tags: ["AI Workspace Hub", "인수인계"]
    },
    {
      id: "log-20261213-02",
      date: "2026-12-13",
      title: "상업 마감 핵심 도약 — 48kHz 19곡 · 9마녀 1,638프레임 · 8섬 데이터 주도화 · EXE 214.45MB",
      category: "창작",
      projectIds: ["proj-fruit", "proj-my-portfolio"],
      summary: "48kHz 다성부 BGM 19곡·12종 SFX, 9마녀 원화 특징과 1,638 실착 프레임, 레거시 VFX 청산·V5 카드 226종·회고 엔딩, 8개 외해 섬 데이터 주도화와 193장 보드 p95 13.101ms 성능 검증까지 상업 출시 수준의 마감을 완결하고 공식 ProjectFruit.exe(214.45MB)를 빌드했습니다.",
      done: [
        "오디오 전면 업그레이드: 48kHz 다성부 BGM 19곡(전용 대륙 합체곡·승리곡 분리, LUFS 편차 0.38 LU, 20전환 드롭 0) + 전용 12종 SFX 완비",
        "캐릭터·아트·연출 마감: 원화 특징(포도 안경·복숭아 토끼귀)·9마녀 고유 실루엣(>=145px 차, 작업 폭 차 0px)·감정 45종·편지 54통·1,638 실착 프레임 구축, 레거시 pixel_v3 VFX 0건 청산 + V5 카드 226종 + V5 회고 엔딩(24_credits), 대륙 합체 금테 리본(14_join) 및 보스 아레나 정돈(22_boss)",
        "게임 설계·리듬 고도화: 8개 외해 섬 필수 현장 복구(2단계) + 고유 8규칙 + 고유 8수호자 + 데이터 주도화(island_* 하드코드 0), 시드 604/605·3전략 분기(12.89~28.27%), 1섬 중반 공백 561.6s → 173.9s 단축",
        "정량 품질 & 릴리스 검증: 25/25 테스트 22,685 checks · 실창 126컷 · 중앙 이탈 0/24 · 라벨 1,793쌍 교차 0 · 확대 도트 7,054개 불일치 0 · 193장 보드 p95 13.101ms · 공식 ProjectFruit.exe(214.45MB, OpenGL 3.3 120프레임 스모크 EXIT=0)"
      ],
      learned: "오디오 음압 편차(0.38 LU), 라벨 교차(0/1,793), 확대 도트 불일치(0/7,054), 193장 보드 p95 프레임타임(13.101ms)처럼 체감 품질을 전 항목 계량화하면 감에 의존하지 않고도 상업 완성도를 일관되게 끌어올릴 수 있습니다.",
      next: "최신 제작일지·신규 도판 6종을 포트폴리오에 반영하고 후속 플레이테스트·배포 준비 이어가기",
      tags: ["Project Fruit", "48kHz Audio", "V5 226 Cards", "1,638 Frames", "Data-Driven", "22,685 Checks"]
    },
    {
      id: "log-20261213-01",
      date: "2026-12-13",
      title: "10대 영역 49개 세부 항목 95점 루브릭 & 4라운드 이중 냉철 검수 49/49 만장일치 PASS",
      category: "AI 환경",
      projectIds: ["proj-fruit", "proj-ai-workspace-hub"],
      summary: "게임 완성도를 기능·재미·스토리·음악·애니메이션·연출·아트·UI/UX·캐릭터 매력·게임 설계 10대 영역 49개 세부 항목(개별 전부 >= 95/100)으로 분해하고, NOT ASSESSED 거짓 합격을 봉쇄한 적대적 QA로 Gemini 4 Neon과 Claude Code Opus 5.5 4라운드 이중 만장일치 PASS(49/49)를 달성했습니다.",
      done: [
        "10대 영역 49개 세부 항목 95점 루브릭 수립: 영역 평균이 아닌 49개 개별 항목 전부 >= 95/100 기준과 NOT ASSESSED 거짓 합격 봉쇄·실창 126컷 증빙 의무화 적용",
        "GPT-6.3-Astra 구현 ↔ Gemini 4 Neon + Claude Code Opus 5.5 이중 독립 검수 4라운드 자율 마라톤 수행",
        "Gemini 4 Neon 4라운드 추이: R1 3/49 → R2 16/49 → R3 46/49 → R4 49/49 PASS (평균 95.6 · 최저 95)",
        "Claude Code Opus 5.5 4라운드 추이: R1 3/49 → R2 18/49 → R3 41/49 → R4 49/49 PASS (10/10 전 영역 95+)"
      ],
      learned: "단일 모델 자가 채점은 낙관 편향에 빠지기 쉽지만, 두 독립 심사 모델이 적대적 QA와 미평가 항목 불합격(NOT ASSESSED 봉쇄) 규칙으로 교차 검수하면 4라운드 만에 전 49개 세부 축의 실효 결함을 빈틈없이 걷어낼 수 있습니다.",
      next: "49/49 이중 만장일치 PASS 빌드 기반의 오디오·아트·성능·EXE 최종 마감 기록 정리",
      tags: ["Target 95", "49/49 PASS", "Adversarial QA", "GPT-6.3-Astra", "Gemini 4 Neon", "Claude Opus 5.5"]
    },
    {
      id: "log-20261212-05",
      date: "2026-12-12",
      title: "3D 카툰렌더링 컨셉 R&D(WebGL2 59.97fps) 병렬 탐색 → 2D 픽셀 본편 노선 재확정",
      category: "창작",
      projectIds: ["proj-fruit", "proj-ai-workspace-hub"],
      summary: "본편 코드를 일절 건드리지 않은 채 Nano Banana 3종 카툰렌더링 비교 보드와 순수 WebGL2 59.97fps 플레이어블 3D 툰 셰이더 시안을 병렬 제작·비교한 뒤, 9마녀×13예장 확장성과 본편 완성도 집중을 위해 2D 픽셀 아트 노선을 최종 재확정했습니다.",
      done: [
        "본편 무수정 상태로 Nano Banana 부드러운 카툰렌더링 3종(토이 디오라마 · 지브리 수채 툰 · 팝업북 2.5D/3D) 시각 비교 보드 제작",
        "GPT-6.3-Astra로 순수 WebGL2 59.97fps 100% 오프라인 플레이어블 3D 툰 셰이더 시안(낮/노을/밤 전환·킨츠기 도킹·카메라 40° 비교) 병렬 구현",
        "실제 3D 시안과 2D HD 픽셀 본편을 나란히 비교해 9마녀×13예장(117벌 조합) 제작 확장성과 본편 완성도 집중 관점에서 2D 픽셀 아트 본편 노선 최종 재확정",
        "3D 카툰렌더링 시안 및 비교 캡처는 별도 R&D 아카이브로 안전 보관"
      ],
      learned: "아트 방향 전환 고민은 말로 논쟁하는 대신 본편을 오염시키지 않는 독립 R&D 시안을 빠르게 띄워 직접 비교해야, 2D 본편 노선에 대한 확신과 향후 활용 가능한 기술 아카이브를 동시에 얻을 수 있습니다.",
      next: "재확정된 2D 픽셀 본편을 10대 영역 49개 세부 항목 95점 기준으로 전면 마감하기",
      tags: ["Project Fruit", "3D Concept R&D", "WebGL2", "Toon Shader", "2D Pixel Art", "Direction"]
    },
    {
      id: "log-20261212-04",
      date: "2026-12-12",
      title: "실플레이 제보 4건 완치 · 시안 A 2쪽 양피지 마녀 수첩 리디자인 & Claude Code 교차 검증 44/70 PASS",
      category: "창작",
      projectIds: ["proj-fruit"],
      summary: "직접 플레이하며 찾은 4대 불편과 시안 A 2쪽 양피지 마녀 수첩 전면 리디자인, 첫 10분 홍시 잔상 금실 소형 봉합 체험을 완결하고, Claude Code R1(38/70, 24건 적발) → GPT-6.3-Astra 24/24 전수 수정 → R2 44/70 PASS(21,162 checks)를 달성했습니다.",
      done: [
        "직접 플레이 제보 4대 불편 완치: 첫 3분 보드 위 황금 점선·발자국 유도 / 초반 수집 카드 밀도 절제 / 양방향 열매 먹기·fed_today 당일 포만 누적·밥공기 0/2 · ✓ 배지 / 시안 A 2쪽 양피지 마녀 수첩 전면 리디자인(원정·항로·접합선 웹 폼 위젯 및 px 문구 0건 청산)",
        "초반 훅 및 실착 강화: 첫 10분 홍시 잔상 금실 소형 봉합 체험, 균열 선취 이벤트, 살구 예장 실착 6시트 + 옷감 팔레트 스왑 구현",
        "교차 검증 돌파: Claude Code R1(38/70, 24건 적발) → GPT-6.3-Astra 24/24 전수 수정 → Claude Code R2 44/70 PASS",
        "21,162 checks 전량 통과 및 살구나무 미발견 조건 54일 무치트 식량 경제 89/89인분 · 사역마 손실 0 실측 확인"
      ],
      learned: "웹 폼 위젯과 px 기술 문구를 0건으로 청산한 2쪽 양피지 마녀 수첩처럼 UI를 세계관 소품으로 완전히 통합하고, 살구나무 미발견 같은 악조건 54일 무치트 경제까지 검증해야 플레이어 신뢰가 완성됩니다.",
      next: "2D 픽셀 본편 대비 3D 카툰렌더링 컨셉 R&D를 본편 무수정 상태로 병렬 비교 검증",
      tags: ["Project Fruit", "Wave 2", "Parchment UI", "44/70 PASS", "21,162 Checks", "Playtest"]
    },
    {
      id: "log-20261212-03",
      date: "2026-12-12",
      title: "줌아웃 1:1 픽셀 이름표 & GPT-6.3-Astra 7축 독설 감사(31/70) → Wave 1 P0 신뢰 복구 5건",
      category: "창작",
      projectIds: ["proj-fruit", "proj-ai-workspace-hub"],
      summary: "CardLabelOverlay(CanvasLayer 5)로 0.30x~1.15x 줌아웃 한글 가독성을 해결하고, GPT-6.3-Astra 7축 상업성 무삭제 감사(31/70, 유료 출시 보류 판정)를 전면 수용해 P0 치명 결함 5건을 즉시 완치(24/24 테스트 17,003 checks)했습니다.",
      done: [
        "CardLabelOverlay(CanvasLayer 5) 도입으로 0.30x~1.15x 줌아웃 구간에서 1:1 스크린 픽셀 한글 이름표 유지 + 1.15x 이상 MSDF 인카드 자연 전환 구현",
        "GPT-6.3-Astra 7축 상업성 무삭제 감사(31/70, 유료 출시 보류 판정) 수용 및 Wave 1 P0 신뢰 복구 5건 즉시 착수·완치",
        "P0 5건 완치 내역: 실제 배식 순서 복제 경고(오늘 1/2명 · 사역마 1 위험) / 돌 ×4 1~5장 실두께·빈 서랍 제거·단일 헤더 0px 정합 / 첫날 Space 기본 정지·모달 열람 자동 정지 / 기사단장 다중 가로 예고·거신 보호막 분리 / 저장 시 예약 큐 보존",
        "Godot 4.7.2 24/24 테스트 스위트 17,003 checks 전량 통과로 Wave 1 회귀 0건 확인"
      ],
      learned: "54/60 비주얼 합격 이후에도 '유료 출시 보류(31/70)'라는 냉정한 7축 상업성 감사를 정면으로 받아들여 배식 규칙·일시정지·예고선·저장 큐 같은 신뢰의 바닥부터 고칠 때 게임의 체급이 달라집니다.",
      next: "직접 플레이 제보 4건 완치 및 시안 A 2쪽 양피지 마녀 수첩 리디자인(Wave 2) 착수",
      tags: ["Project Fruit", "CardLabelOverlay", "7-Axis Audit", "Wave 1", "P0 Fix", "17,003 Checks"]
    },
    {
      id: "log-20261212-02",
      date: "2026-12-12",
      title: "독립 상업 품질 게이트 54/60 PASS · 24/24 테스트 · Windows EXE & 개발일지 아카이빙",
      category: "창작",
      projectIds: ["proj-fruit", "proj-ai-workspace-hub", "proj-my-portfolio"],
      summary: "Claude Code 기반 독립 60점 상업 품질 게이트를 39 → 49 → 54/60(P0=0, P1=0)으로 최종 통과하고, Godot 4.7.2 전체 24/24 테스트 스위트(16,909 checks, 0 failures)와 공식 Windows EXE 빌드(167.87MB), 1280×720 60fps 개발일지 3·4화 MP4 아카이빙 및 포트폴리오 갱신을 완결했습니다.",
      done: [
        "Claude Code 독립 상업 검수 게이트 단계별 개선 및 최종 PASS 달성: 39/60 → 49/60 → 54/60 FINAL GATE: PASS (Art 18 · UI/UX 19 · Atmosphere 17, P0=0, P1=0)",
        "Godot 4.7.2 전체 헤드리스 테스트 24/24 스위트 16,909 checks / 0 failures / 0 script errors 전량 통과 확인",
        "공식 Windows 실행 파일 ProjectFruit.exe(167.87MB) 패키징 및 OpenGL 3.3 실창 스모크 테스트 EXIT=0 검증 완료",
        "1280×720 60fps 개발일지 3·4화 MP4 영상 아카이빙 및 최신 HD 도판 6종을 포트폴리오(my-portfolio)에 반영해 GitHub Pages 배포"
      ],
      learned: "제작 루프와 분리된 독립 60점 상업 검수 게이트와 16,909개 헤드리스 회귀 테스트, 실창 스모크 검증을 함께 돌려야 시각적 완성도와 실행 안정성을 동시에 보증할 수 있습니다.",
      next: "2~9섬 확장 콘텐츠 실플레이 밸런스 검증 및 후속 개발일지 연재 준비",
      tags: ["Project Fruit", "Quality Gate", "54/60 PASS", "Godot 4.7", "Windows EXE", "Devlog"]
    },
    {
      id: "log-20261212-01",
      date: "2026-12-12",
      title: "9마녀 40° 탑다운(2-Shifts) 9인 9색 전면 재설계 & Style A Ultra-Clean 211 HD PNG 100% 완성",
      category: "창작",
      projectIds: ["proj-fruit"],
      summary: "9명의 과일 마녀 전원을 40° 탑다운 3D 원근과 각기 다른 9인 9색 눈매·표정으로 전면 재설계하고, 랜드마크·보스·적·카드 아이콘·UI·지형 악센트까지 총 211종의 HD PNG를 오류 0건·Mixel 0%로 100% 완성했습니다.",
      done: [
        "9명의 과일 마녀(살구·홍시·복숭아·오렌지·블루베리·포도·레몬·멜론·사과) 전원을 40° 탑다운(2-Shifts: 정수리 윗면 + U자 곡선 밑단) 3D 원근과 9인 9색 고유 눈매·표정으로 전면 재설계",
        "캐릭터별 실시간 걷기·작업·대기 21종 모션 시트 연결 및 인게임 카드·지형 원근 정합 검증 완료",
        "128×128 랜드마크·보스 8종 + 적 18종 + 40° 탑다운 카드 아이콘 122종(자연 계열 57/57 + 제작 계열 65/65 = 1섬 플레이 카드 106/106 100.0% HD) + HD UI 23종 + 지형 악센트 9종 총 211 HD PNG 완성",
        "엄격 픽셀 전수 감사 스크립트(--strict-full) EXIT=0 통과 (오류 0건, Mixel 0%)"
      ],
      learned: "캐릭터·아이콘·지형 전 에셋을 단일 40° 탑다운 시점과 #38262E 1px 외곽선 규칙 아래 자동 감사로 통제하면 4.0× 초근접 줌에서도 상업 인디 게임 수준의 밀도를 유지할 수 있습니다.",
      next: "211 HD PNG 전면 적용 빌드 대상 독립 60점 상업 품질 게이트 및 24/24 전체 회귀 테스트 실행",
      tags: ["Project Fruit", "Pixel Art", "211 HD PNG", "40° Top-Down", "9 Witches", "Mixel 0%"]
    },
    {
      id: "log-20261211-04",
      date: "2026-12-11",
      title: "Pixelbanana 5단계 고해상도 칼도트 파이프라인 구축 & Style A Ultra-Clean 확정",
      category: "AI 환경",
      projectIds: ["proj-fruit", "proj-ai-workspace-hub"],
      summary: "격자 정밀 도트 생성 파이프라인(pixelbanana)과 4-pass 결정론적 픽셀 정제 엔진을 구축하고, A/B/C 3종 컨셉 레퍼시트 비교 끝에 코지 아틀리에 동화풍 『Style A Ultra-Clean』을 최종 아트 바이블로 확정했습니다.",
      done: [
        "격자 정밀 도트 파이프라인(pixelbanana) 전용 Python 가상환경 직결 및 5단계 대량 생성·검수 워크플로 구축",
        "4-pass 결정론적 픽셀 정제 엔진(Lab 색공간 팔레트 압축 · 대각선 보존 잡티 제거 · 1px #38262E L-jaggy 제거 · 이진 알파) 구현",
        "컨셉 시트 및 레퍼시트 A/B/C 3종 후보를 동일 조건으로 비교해 코지 아틀리에 동화풍 『Style A』 확정",
        "4-pass 칼도트 정제 적용 결과 외곽선 꺾임(L-jaggy) 0건 및 픽셀 잡티 -98~100% 절감 실측 검증"
      ],
      learned: "AI로 도트 초안을 만들 때 성패를 가르는 것은 프롬프트보다 '결정론적 4-pass 픽셀 후처리(Lab 팔레트·L-jaggy·이진 알파)'로 모든 에셋을 동일한 수학적 기준에 정렬하는 파이프라인입니다.",
      next: "Style A Ultra-Clean 기준으로 9마녀 40° 탑다운 재설계 및 전 게임 에셋 211 HD PNG 양산",
      tags: ["Pixelbanana", "Pixel Art Pipeline", "4-Pass Cleaner", "Style A", "Art Bible"]
    },
    {
      id: "log-20261211-03",
      date: "2026-12-11",
      title: "판게아 V4 심리스 대륙(5.12배 영토) · 100% 퍼즐 도킹 & 7단계 순차 온보딩",
      category: "창작",
      projectIds: ["proj-fruit"],
      summary: "직사각형 바둑판 섬 격자를 폐기하고 10,240×7,680px 거대 대륙을 보로노이로 역산 분할(overlap=0, missing=0)해 섬 해금 시 금빛 마력선으로 맞물리는 심리스 대륙과 16×16 청크 컬링·17단계 커서 줌·7단계 순차 온보딩을 완성했습니다.",
      done: [
        "직사각형 바둑판 섬 격자 전면 폐기 → 10,240×7,680px(5.12배 영토) 거대 대륙을 도메인 워핑 보로노이로 역산 분할(overlap=0, missing=0)하여 섬 해금 시 암벽 절단면이 퍼즐처럼 맞물리며 금빛 마력선(킨츠기)으로 봉합되는 심리스 월드 구축",
        "16×16 청크 뷰포트 컬링 적용으로 9개 섬이 모두 합체한 상태에서도 안정적인 60fps 렌더링 성능 유지",
        "0.15×(광역 군도 조망) ~ 4.0×(초근접 도트 감상) 17단계 커서 중심 줌 확장",
        "1섬 내부 인위적 구획을 철거하고 [살구 + 마도서] 1장 출발 기반 7단계 순차 온보딩과 국소 다중 원형 해무 시스템 적용"
      ],
      learned: "9개 섬을 각각 그려 이어 붙이는 대신 하나의 완성 대륙을 보로노이로 역산 분할하면 기하학적 틈새와 겹침이 원천 제거되어, 해금 순간의 '대륙 복원' 쾌감이 극대화됩니다.",
      next: "심리스 대륙과 4.0× 초근접 줌에 대응하는 고해상도 Style A 칼도트 에셋 파이프라인 구축",
      tags: ["Project Fruit", "Voronoi", "Seamless World", "Chunk Culling", "Onboarding", "Godot 4"]
    },
    {
      id: "log-20261211-02",
      date: "2026-12-11",
      title: "탈스택랜드 고유 UI/UX 4종 비교 프로토타이핑 → 『시안 A: 별빛 천구의 & 3색 책갈피』 본적용",
      category: "창작",
      projectIds: ["proj-fruit"],
      summary: "기존 카드 생존 게임의 틀을 벗어나기 위해 4종의 인터랙티브 UI/UX 시안을 동일 해상도에서 제작·비교한 뒤, 평소 보드 95%를 개방하는 『시안 A: 별빛 천구의 & 3색 책갈피 마도서』를 인엔진에 1:1 정합 적용했습니다.",
      done: [
        "인터랙티브 UI/UX 4종 시안(A 별빛 천구의 & 책갈피 마도서 · B 아틀리에 목재 작업대 · C 아케인 공간 마법진 링 · D 순수도트 봉랍 두루마리) 프로토타이핑 및 1280×720 1:1 나란히 비교 검증",
        "웹게임형 텍스트 버튼·바닥 구역 간판·이중 토스트를 전면 철거하고 『시안 A』를 최종 채택해 인엔진 1:1 정합 구현",
        "우상단 회전 황동 천구의 다이얼(낮/노을/밤/취침 통합) + 좌측 3색 천 책갈피(평소 보드 95% 개방) + 상단 역할 문양 봉인 카드 체계 확립",
        "매트 슬레이트 바다와 저노이즈 세이지 초원 팔레트로 배경 시각 잡음을 정리해 카드·캐릭터 시인성 극대화"
      ],
      learned: "UI 컨셉을 말로 논의하는 대신 4종을 동일한 실제 게임 보드 위에 올려 나란히 비교하면, 보드 개방률과 세계관 몰입감을 동시에 만족시키는 정답이 즉각 드러납니다.",
      next: "시안 A UI 위에서 9개 섬이 하나로 이어지는 판게아 V4 심리스 대륙 및 17단계 커서 줌 연동",
      tags: ["Project Fruit", "UI/UX", "Concept Comparison", "Celestial Dial", "Grimoire Bookmark"]
    },
    {
      id: "log-20261211-01",
      date: "2026-12-11",
      title: "9마녀 세계관 전면 개편 · 60fps 자연 조명 셰이더 & V3 1섬 정석 본편(2시간 22분) 완결",
      category: "창작",
      projectIds: ["proj-fruit"],
      summary: "부스터 카드팩 컨셉을 전면 폐기하고 9명의 과일 마녀 합동 마법 대폭발 서사와 『마녀의 공방』 4탭 UI, 60fps 32광원 낮·밤 조명 셰이더, 정착 집 시스템, 5일 주기 균열 방어 및 3페이즈 거신 보스전을 완비해 무치트 1섬 출항 141.99분(2시간 22분) 본편을 완성했습니다.",
      done: [
        "부스터 카드팩(랜덤 뽑기) 컨셉 전면 폐기 → 9명의 과일 마녀 합동 카드 수납 마법 대폭발 서사 & 4컷 실시간 원형 소환진 인트로 구축",
        "『마녀의 공방』 4탭 UI(사역마 소환 55초 · 변신 예장 · 공방 연성 · 마력 환원) 구현 및 탭 전환·작업 중단 시 진행률 100% 보존",
        "60fps 연속 낮→노을→밤→여명 자연 조명 셰이더(최대 32개 방사형 광원 · 화염/창문 일렁임 · HUD 상위 레이어 분리) 및 정착 집 시스템(임시 천막 → 마녀의 오두막: 정원 확장·야간 창문 불빛·체력 회복·평온한 밤 4배속 취침) 구현",
        "5일 주기 『붉은 균열의 밤』 마물 웨이브 방어와 3페이즈 『대지의 수호 거신』 보스전 완비 — 무치트 1섬 출항 실측 141.99분(2시간 22분) 완결"
      ],
      learned: "랜덤 카드팩을 걷어내고 마녀 공방의 결정론적 연성·정착 오두막·5일 주기 균열 방어로 리듬을 재설계하자, 2시간 이상 몰입해 출항까지 이어지는 독자적 생존 본편 루프가 완성됐습니다.",
      next: "탈스택랜드 고유 UI/UX 4종 비교 프로토타이핑으로 시각적 독창성까지 완성하기",
      tags: ["Project Fruit", "9 Witches", "Lighting Shader", "Boss Fight", "V3 Playthrough"]
    },
    {
      id: "log-20261210-03",
      date: "2026-12-10",
      title: "에이전트 한도 소진 무중단 역할 전환과 포트폴리오 기록 체계화",
      category: "AI 환경",
      projectIds: ["proj-ai-workspace-hub", "proj-my-portfolio", "proj-fruit"],
      summary: "집중 이터레이션 도중 Claude Code 사용량 한도가 소진되자 매니저 봇(송이)이 설계·UI·검수 역할을 Gemini 4 Carbon(Antigravity)으로 즉시 인계하고 Codex가 코어·밸런스·빌드를 전담하는 무중단 체제로 전환해 완주한 뒤, 포트폴리오에 체계적으로 기록했습니다.",
      done: [
        "Claude Code 사용량 한도 소진 즉시 송이 봇 관제로 설계·UI/아트·시각 검수 역할을 Gemini 4 Carbon(Antigravity)에 인계하고, 코어 엔진·밸런스·Windows 릴리스 빌드는 Codex가 분담하는 무중단 멀티에이전트 체제 운영",
        "공통 규칙 문서(AGENTS.md)와 상태 기록(STATUS.md)을 축으로 맥락 손실 없이 수십 차례의 실창 빌드·시각 캡처 검증을 이어감",
        "Project Fruit 3막 케이스 스터디와 1280×720 인게임 도판 4종, 2026-12-10 날짜별 기록 아티클을 my-portfolio에 체계적으로 통합",
        "홈 화면 대표 프로젝트는 기존 개인 3개(SONG2 · AUTH FLOW · 개인 포트폴리오)로 유지하고 Project Fruit는 프로젝트 전체 보기 맨 마지막(14번째)에 배치한 뒤 GitHub Pages에 라이브 반영"
      ],
      learned: "특정 AI 모델의 사용량 한도가 닿더라도 공통 작업 규칙과 자동 검증 기준이 문서화되어 있으면 다른 에이전트로 역할을 매끄럽게 넘겨 개발 리듬을 멈추지 않을 수 있습니다.",
      next: "후속 플레이테스트와 개선 작업도 날짜별 기록에 꾸준히 누적하며 아카이브 확장하기",
      tags: ["Orca", "Multi-Agent", "Failover", "Antigravity", "Codex", "Portfolio"]
    },
    {
      id: "log-20261210-02",
      date: "2026-12-10",
      title: "해무 2장 표류 오프닝, Stacklands형 카드 문법, 솜인형 노동력 경제 전면 재설계",
      category: "창작",
      projectIds: ["proj-fruit"],
      summary: "초반 인지 부하를 키우던 7개 퀘스트와 은유적 카드를 모두 걷어내고, 구름 해무 속 [살구 + 수첩] 단 2장 오프닝·인과적 지형 배치·역할별 투톤 팔레트·솜인형 노동력 대 야간 식량 유지비 경제 루프로 생존 게임성을 전면 재설계했습니다.",
      done: [
        "초반 인지 부하 압축 & 해무(Fog-of-War) 탐색 오프닝: 구름 해무 한가운데 [살구 + 수첩] 단 2장으로 시작해 눈뜸 비네트·비차단 독백 말풍선·실시간 시야 랜턴·4회 수색 시 섬 전체 개방, 퀘스트 1개씩 순차 해금('첫 끼니 구하기' 1개 + 초기 아이디어 '모닥불·돌도끼' 2개) 구현",
        "인과적 지형 배치 & 시각 언어 정립: 비직관적 '모래사장' 카드·자동 카드 소환·재료 스포일러 말풍선·바닥 구역 라벨·가이드 원을 모두 제거하고 일상 명사(나무·돌·열매·조개·나무 상자·끊어진 다리)와 Noto Sans KR 가변 서체·역할별 투톤 카드 팔레트(채집원 모스 그린·시설 테라코타 로즈·특수 황토 골드) 확립",
        "실물 '수첩' 습득 시 좌측 서랍 UI가 열리는 인과적 해금과, 카드·목표·아이디어에 커서를 올렸을 때만 남은 시간(X.X초 남음)과 레시피가 뜨는 인스펙터 UX 완성",
        "살구 좌우 반전 52px 오프셋 0px 교정, 시작 카메라 줌(0.57× → 1.18×) 조정, 1,052줄 메인 씬 컨트롤러를 377줄 + 5개 역할 모듈로 분리",
        "노동력 증식 vs 야간 식량 유지비 균형 완성: 12벌 의상 고유 특성에 더해 다리 수리 후 재봉대에서 '솜인형'(천 2 + 목화 2 + 마력 단추 1, 8초)을 제작해 채집·제작·전투를 분담시키되 매일 밤 인원×2 식량(텃밭·통발 연계)을 소비하고, 부족 시 인형이 '해진 천'으로 풀리며 살구까지 굶으면 [생존 실패] 게임오버가 되는 리스크-리턴 구조 구현"
      ],
      learned: "가이드 원이나 튜토리얼 팝업으로 조작을 설명하는 대신, 안개를 헤쳐 사물을 발견하고 실물 수첩을 줍는 물리적 인과관계와 솜인형 확장 대 야간 식량 유지비의 경제 긴장감을 직접 체감시킬 때 첫 3분 몰입감이 살아납니다.",
      next: "후반부 섬 경제 곡선과 12종 의상·솜인형 조합 밸런스 실플레이 폴리싱",
      tags: ["Project Fruit", "Game Design", "Fog of War", "Stacklands", "Workforce Economy", "UX"]
    },
    {
      id: "log-20261210-01",
      date: "2026-12-10",
      title: "9개 조각섬 엔드투엔드 데모 구축과 3축 병렬 감사 · 코어 46배 최적화",
      category: "창작",
      projectIds: ["proj-fruit", "proj-ai-workspace-hub"],
      summary: "타이틀·프롤로그 4컷 만화부터 3×3 대륙 9개 섬·9동료 수집·3페이즈 최종 보스('대재단 가위')·엔딩까지 완주 가능한 Windows EXE 빌드를 완성하고, 아트·기능·재미 3축 병렬 감사로 핵심 결함 15건 해결과 46배 성능 최적화를 달성했습니다.",
      done: [
        "타이틀 → 프롤로그 4컷 만화 → 3×3 대륙 9개 조각섬·9동료 수집 → 3페이즈 최종 보스('대재단 가위') → 엔딩·통계·심화 재대결까지 끊김 없이 완주 가능한 공식 Windows EXE 빌드(ProjectFruit.exe) 완성",
        "아트·기능·재미 3인 병렬 게이트 감사로 치명 결함(P0) 15건을 전량 해결하고, 6축 UX 평가 점수를 29점 → 38점 → 44/60점으로 단계적 개선",
        "156장 카드 보드 자동 정리 연산 병목을 199.4ms에서 4.332ms로 약 46배 단축하고, 세이브 스키마 v2 → v7 하위 호환 마이그레이션 검증 완료"
      ],
      learned: "3축 병렬 감사와 코어 성능 최적화로 기술적 바닥을 단단히 다져두면, 이후 첫 3분 생존 게임성과 UX를 과감하게 전면 재설계할 때도 회귀 부담 없이 고속 반복이 가능합니다.",
      next: "완주 데모 실플레이에서 확인한 초반 인지 부하와 경제 긴장감 과제를 중심으로 생존 UX 전면 개편",
      tags: ["Project Fruit", "Godot 4", "Performance", "Parallel Audit", "Windows Build", "UX"]
    },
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
