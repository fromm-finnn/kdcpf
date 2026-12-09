# 프로젝트 상태 및 인수인계 노트 (STATUS)

> 마지막 업데이트: 2026-12-09 (3차 업그레이드 — 날짜별·프로젝트별 개별 페이지 라우팅 + 프로필 사진·논문/프로젝트 피규어 통합 + Claude Code & Codex 병렬 반응형 리디자인)

## 1. 프로젝트 목표
- **목적**: 성균관대학교 IRIS Lab 김동찬의 **AI 연구 포트폴리오(논문·특허·이력·프로젝트)**와 **날짜별·프로젝트별 작업 블로그**를 함께 축적하는 개인 아카이브 웹사이트
- **기술 스택**: 순수 정적 웹 (`index.html`, `styles.css`, `app.js`, `data/portfolio-data.js`, `assets/*`) — 무설치 로컬 실행(`file://`) 및 비공개 GitHub(`kdcpf`) 백업 호환
- **디자인 시스템**: 5종 디자인·웹개발 스킬(`frontend-design`, `web-design-guidelines`, `design-taste-frontend`, `impeccable`, `ui-ux-pro-max`)을 결합한 **에디토리얼 리서치 아카이브** (Warm Paper Ivory + Cobalt/Vermilion/Emerald 포인트 / Obsidian Slate 다크 모드)

## 2. 현재 완료된 항목
- [x] `ai-workspace-hub` 표준 구조 및 스킬 적용 (`AGENTS.md`, `CLAUDE.md`, `docs/STATUS.md`, `handoff`, `add-work-log`)
- [x] UI/UX·웹개발 디자인 스킬 5종 로컬 설치 (`.agents/skills/` — `.gitignore`로 Git 저장소 분리 관리):
  - `frontend-design` (Anthropic, 1.2M installs)
  - `web-design-guidelines` (Vercel Labs, 959.8K installs)
  - `design-taste-frontend` (`taste-skill`, 880.2K installs)
  - `impeccable` (Paul Bakaus)
  - `ui-ux-pro-max`
- [x] `career-hub` 안전 사진·피규어 자산 검증 및 배치 (`assets/`):
  - 내 프로필 사진 (`assets/profile-dongchan.jpg`)
  - SODA ICASSP 2026 Fig. 1·2 (`assets/fig-soda-scenario.png`, `assets/fig-soda-arch.png`)
  - Speaker Unlearning ICML 2025 Fig. 3 t-SNE (`assets/fig-unlearning-tsne.png`)
  - 한국수어(KSL) 실시간 웹 데모 UI 익명화 도식 (`assets/fig-ksl-ui.png`)
  - ※ `SOURCE_INVENTORY.md` 기준으로 개인정보(휴대폰 번호·증빙서류) 및 산학 미공개 수치/이미지는 100% 제외
- [x] **멀티 페이지 해시 라우팅 아키텍처 전환** (탭 클릭 시 스크롤 대신 개별 페이지 전환 + 뒤로/앞으로 가기 지원):
  - `#/home` (홈: 프로필 사진 히어로 + SODA 극좌표 도식 + 연구·프로젝트 도판 4종 + 최근 날짜·주요 프로젝트 요약)
  - `#/logs` (날짜별 기록 인덱스: 검색·필터·날짜 바로가기) & `#/day/YYYY-MM-DD` (날짜별 블로그·KPI·다이어그램·인사이트 전용 페이지)
  - `#/projects` (프로젝트 인덱스) & `#/project/<id>` (프로젝트 상세·도판·연결된 날짜별 작업 일지 자동 연동)
  - `#/research` (논문 3편 + 도판 갤러리 + IMCOM 2025 자체 SVG 비교 도식 + 특허 출원 `KR 10-2026-0034387`)
  - `#/cv` (학력·수상·조교/강의 이력)
- [x] **Orca 멀티 에이전트 병렬 오케스트레이션 검증 완료**:
  - **Claude Code 워커**: `index.html`, `styles.css` 반응형 리디자인, 모바일 드로어, 라이트박스, 화이트 매트 피규어, 375/768/1280px 가로 넘침 0건 확인
  - **Codex 워커**: `data/portfolio-data.js`, `app.js` 데이터/라우팅/확대보기/모바일 메뉴 연동, `node -c` 통과, 개인정보 0건 검증, Orca 브라우저 `file://` 7개 경로 검증
- [x] **프로젝트 2트랙 분리 및 전체 13개 · 16종 고해상도 도판 완성** (취준 PDF·PPT 상세 내용 반영):
  - **개인 프로젝트 (5개)**: `SONG2`(Project Page · GitHub · Demo Video + 실제 UI & 아키텍처/TTS 최적화 도판), `AUTH FLOW`(Project Page · Live Demo · GitHub + 고객/운영 대시보드), `my-portfolio`, `ai-workspace-hub`, `srpg`
  - **대학 · 산학 프로젝트 (8개, CV 전체 반영)**: `SODA`(Fig.1·2 + 단계별 139→4MB 경량화 도판), `Speaker Identity Unlearning`(Guided Unlearning 개념도 + t-SNE + Demo/GitHub), `Speech Deepfake Detection`(Wav2Vec+AASIST+Self-Routed MoE & 3단계 평가 도판), `Mixed-Type Time-Series AD`(Frozen Chronos-2 파이프라인 도판), `Network Traffic & Cyberattack`(IMCOM 구조도 + 비교 SVG), `Industrial AD & Defect Synthesis`(YOLO·CRAD + 결함 합성 이중 트랙 도판), `한국수어(KSL)`(기존 단순 그림 교체 → 고해상도 End-to-End 아키텍처 & 99.3%·24× GPU 벤치마크 도판), `AI Scanner`(3시점 자동 크롭·앙상블 파이프라인 도판)
- [x] GitHub 비공개 원격 저장소(`https://github.com/fromm-finnn/kdcpf`, `Private`) 연동

## 3. 앞으로 확장할 로드맵
- [ ] 매일 한 일 기록 습관화 (`"오늘 한 일 기록해줘"`로 `data/portfolio-data.js`의 `logs` 및 `dailyArticles` 갱신 → 커밋 후 `kdcpf` 비공개 백업)
- [ ] Chrome/Edge 바로가기("창으로 열기")로 Windows 작업 표시줄에 고정해 매일 1클릭으로 열람
- [ ] 추후 SONGI·SRPG 등 신규 프로젝트 진행 내역 및 데모 화면 추가

## 4. 다음 액션
1. Chrome/Edge에서 `index.html`을 열고 북마크 또는 작업 표시줄 앱 바로가기로 고정합니다.
2. 매일 작업을 마친 뒤 송이 봇이나 에이전트에게 `"오늘 한 일 포트폴리오 날짜별 페이지로 기록해줘"`라고 요청합니다.
