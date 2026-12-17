# 프로젝트 상태 및 인수인계 노트 (STATUS)

> 마지막 업데이트: 2026-12-18 (Codex · 12월 17일 일지와 18일 새벽 기록)
> 이전 업데이트: 2026-12-17 (Codex · 12월 16일 일지와 SODA 후속 실험 시각화)
> 이전 업데이트: 2026-12-16 (Claude Code Opus 5.5 · SODA 후속 연구 묶음 · AX Monitor 기능별 화면 도판)
> 이전 업데이트: 2026-12-16 (Codex · 12월 15일 개발일지와 16일 새벽 기록)
> 이전 업데이트: 2026-12-16 (Codex · 포트폴리오와 Daily Brief 연결 및 Editor's Note 적용)
> 이전 업데이트: 2026-12-15 (Gemini 4 Neon — 시안 C(마루 부리 + Instrument Serif + IBM Plex Sans KR) 기본 타이포, 프로젝트 14개 상세 에디토리얼 개편, 한글 자간 근본 수정, 공통 헤더 `Dongchan Kim / R&D Portfolio` 적용 및 GitHub Pages `main` 배포)
> 이전 업데이트: 2026-12-15 (Claude Code Opus 5.5 — 첫 화면 조형물 안전 간격, 기록·프로젝트 연구 분야 중심 재분류와 개인·대학·산학 배지, GitHub Pages 배포)

## 1. 프로젝트 목표
- **목적**: 성균관대학교 IRIS Lab 김동찬의 **AI 연구 포트폴리오(논문·특허·이력·프로젝트 14개)**와 **날짜별·프로젝트별 작업 블로그**를 비전공자도 직관적으로 이해할 수 있게 축적하는 플래그십 아카이브 웹사이트
- **기술 스택**: 순수 정적 웹 (`index.html`, `styles.css`, `app.js`, `data/portfolio-data.js`, `assets/*`) — 무설치 로컬 실행(`file://`) 및 비공개 GitHub(`kdcpf`) 백업 호환
- **디자인 시스템**: **Crisp Pure White (`#FFFFFF`) × Deep Midnight Navy (`#0B1B3B`)** + Obsidian Navy 다크 모드 (`#071124`) + 14종 프로젝트별 맞춤 `data-tone` 무드 팔레트 (`frontend-design`, `web-design-guidelines`, `design-taste-frontend`, `impeccable`, `ui-ux-pro-max` 5종 스킬 + Claude Code Opus 적용)

## 2. 현재 완료된 항목
- [x] **2026-12-17 03:29 이후~18일 02:16 KST 작업 일지와 프로젝트 상세**
  - 새 일지 7건을 17일과 18일 새벽으로 나누고, SODA·Soundr·CMU·AX Monitor·SONG2 상세에 관련 기록을 연결했습니다. AX Guard v1은 AX Monitor에 포함했고 한국어 대사 합성과 서사형 대화 평가는 SONG2 상세에 기록했습니다.
  - Soundr은 기존 발화 시점과 4채널 음향 단독 조건의 비교 그래프를 분리했습니다. 음향 단독 V49의 DOV는 A 26.56°·B 37.20°이며 V60 고정 결합 후보의 새 방 차이는 불확실합니다. CMU 특징을 Soundr로 옮겨 학습한 V56 후보는 두 시험 모두 오차가 증가했습니다.
  - 관측은 집계와 검증 범위만 공개했습니다. Project Fruit의 해당 기간에 완료를 확인한 기술 변경은 없었습니다. 새 링크와 표는 기존 정적 렌더링을 사용합니다.
- [x] **2026-12-16 05:10 이후~17일 03:29 KST 작업 일지와 프로젝트 상세**
  - 16일 일지에 17일 새벽 구간을 나누고, 요약·항목·프로젝트 상세를 연결했습니다. AX Monitor는 해당 기간의 자동 수집 표본 수와 범위만 공개했습니다. SONG2는 음높이 계측과 기존 장면음 시제품을, Project Fruit는 정면 보행 프레임 분석과 브라우저 시제품을 기록했습니다.
  - Soundr·CMU 두 후속 연구에 조건별 비교 그래프, 방향별 오차 분포, 방법 표를 추가했습니다. CMU 22.41%→47.81%와 Soundr E2→H2 42.75°→40.35°는 동일 시험 내 비교입니다. Soundr 새 방 기준선은 V10 40.26°이고 20°는 목표입니다. 근거는 두 연구 폴더의 원보고서와 비교·분포 CSV, 랑지 항목 186·189·191·192입니다.
  - SODA 논문 성과와 후속 연구 URL 2개, 전체 프로젝트 목록 17개, 시안 C·3D 조형물을 유지했습니다. V45의 마감 시점에는 개별 학습 이력만 있어 최종 점수를 게시하지 않았습니다.
- [x] **2026-12-16 · SODA 후속 연구 묶음과 AX Monitor 화면 도판**
  - Soundr 발화 방향 실험과 CMU 데이터 점검에 `parentId: "proj-soda"`를 지정했습니다. 두 항목은 목록·필터·건수·홈·이전/다음 이동에서 빠져 프로젝트는 17개로 표시됩니다. SODA 상세 하단의 `후속 연구 · Further Research`에서 가로형 썸네일 링크 2개(모바일 1열)로 엽니다.
  - 두 상세 페이지는 기존 URL을 유지하고 상위 연구 안내, SODA 복귀 링크, 원 논문 결과와 구분한다는 문구, 상위/형제 연구로 가는 이동 카드를 표시합니다. 일지의 링크도 그대로 동작합니다.
  - AX Monitor는 원본 6장(`Documents/AX-Records/2026-12-16/screenshots/`, 저장소 밖에 보존)에서 공개용 사본 `assets/fig-ax-*.png`를 만들었습니다. 03의 작업 ID 열 전체와 하단 ID, 02의 업무 항목 이름 하나를 불투명하게 가렸고 메타데이터 없이 다시 저장했습니다. 01 업무 대시보드를 대표 이미지로 쓰고, 기존 흐름도를 포함해 기능별 도판으로 구성했습니다.
  - 라이트박스에서 그림을 누르면 원본 크기로 보며 스크롤할 수 있어 모바일에서도 확대할 수 있습니다.
- [x] **2026-12-15 · 개발일지와 16일 새벽 작업 정리**
  - 기록 10건을 날짜 안의 두 구간으로 나눴습니다. 독립 프로젝트 5개(AX Monitor, Soundr 발화 방향 실험, CMU 발화 방향 데이터 점검, 한국어 대화 분기 검증, Daily Brief)를 등록해 총 19개 프로젝트를 탐색할 수 있습니다.
  - AX Monitor는 로컬 자원 수집과 문맥 관리 비교를 기록했습니다. Project Fruit에는 이동·금실·카메라 실험의 게임 캡처를, SONG2 Studio에는 로컬 통화와 합성 비교를 반영했습니다. SODA와 포트폴리오 상세에도 관련 기록을 연결했습니다.
  - 여행 가이드는 해당 기간의 후속 변경이 없었고, AI 작업 허브에서는 인수인계 문서 갱신만 확인했습니다. 두 프로젝트의 기존 기록을 이어서 열 수 있습니다.
- [x] **2026-12-16 · [Daily Brief](../manduk-briefing/README.md) 연동**
  - 상단 메뉴로 두 화면을 오갈 수 있고 테마를 공유합니다. 16일 새벽판 38건과 15일 시안 10건을 수록하고 커뮤니티 해설 5곳에 Editor's Note를 적용했습니다.
  - 320~1440px에서 헤더와 모바일 메뉴 이동을 확인했습니다. 정적 페이지로 운영하며 다음 호는 공개용 원고를 검토한 뒤 `manduk-briefing/data/briefings.js`에 추가합니다.
- [x] **2026-12-14 날짜별 개발일지 작성**
  - 여행 가이드와 한국어 대화·음성 실험을 14일 기록으로 수록했습니다. 15일 새벽 03:47까지의 3D 음향 포트폴리오 미리보기, Project Fruit 실험판, Soundr 평가와 인수인계 갱신도 같은 날짜 페이지에 구분해 담았습니다.
- [x] `ai-workspace-hub` 표준 구조 및 스킬 적용 (`AGENTS.md`, `CLAUDE.md`, `docs/STATUS.md`, `handoff`, `add-work-log`)
- [x] UI/UX·웹개발 디자인 스킬 5종 로컬 설치 (`.agents/skills/` — `.gitignore` 분리 관리)
- [x] **화이트·네이비 전용 아트워크 3종 + 고해상도 도판 32종 (총 35개 자산, 누락 0건)**
  - 신규 3D 스튜디오 아트워크: 히어로 공간 음향 조각(`art-hero-acoustic.jpg`), AI 관제 허브(`art-workspace-hub.jpg`), SRPG 전술 디오라마(`art-srpg.jpg`)
  - 내 프로필 사진(`profile-dongchan.jpg`), 논문/데모 원본 도판, 2× Retina 화이트×네이비 기술 도판 7종(KSL·SODA 경량화·Deepfake MoE·Time-Series Chronos-2·SEMES·AI Scanner·SONG2), `Project Fruit` 2026-12-10 인게임 도판 4종(`fig-fruit-opening/fog/palette/workforce.png`), 2026-12-11~12 HD 리마스터 도판 6종(`fig-fruit-title-hd/day-village/night-hearth/macro-4x/ui-compare/9witches-hd.png`), 및 **2026-12-12 후반~2026-12-13 상업 마감 도판 6종(`fig-fruit-parchment-book/3d-concept/looks-everyday/continent-join/boss-arena/v5-ending.png`, 전량 200KB 이하 최적화)**
- [x] **비전공자도 직관적으로 이해하는 3막 스토리텔링 적용** (전 프로젝트 14개 · 논문 3편)
  - 모든 프로젝트에 `한 줄 요약(oneLiner)` + `01 왜 했을까(Why) → 02 어떻게 풀었을까(How) → 03 어떤 결과가 나왔을까(Result)` + `핵심 KPI 3종` + `핵심 인사이트(Takeaway)` 수록
  - 모든 논문에 `비전공자를 위한 3줄 요약` 카드 추가
- [x] **Claude Code Opus (`model=opus · effort=high`) 플래그십 리디자인 & 반응형 검증**
  - 히어로 인터랙티브 60fps 캔버스(마우스 포인터 화자 → 조형물 센서로 실시간 DOA 파면·각도 표시, 감속 모드 자동 정지)
  - 2px 상단 읽기 진행률 바, `IntersectionObserver` 스태거 스크롤 리빌, 프로스트 글래스 헤더, 모바일 드로어, 라이트박스(포커스 복원)
  - 데스크톱(`1440px`)·모바일(`375px`) 실브라우저 렌더링 검증 완료 (가로 넘침 0건 · 이미지 누락 0건 · 개인정보 유출 0건)
- [x] **프로젝트 2트랙 분리 (총 14개)**
  - 개인 프로젝트 6개 (`SONG2`, `AUTH FLOW`, `my-portfolio`, `ai-workspace-hub`, `srpg`, `Project Fruit` — 홈 대표 개인 프로젝트는 기존 3개 유지, `Project Fruit`는 프로젝트 전체 보기·개인 필터 맨 마지막 배치)
  - 대학 · 산학 프로젝트 8개 (`SODA`, `Speaker Identity Unlearning`, `Speech Deepfake Detection`, `Mixed-Type Time-Series AD`, `Network Traffic & Cyberattack`, `Industrial AD`, `한국수어(KSL)`, `AI Scanner`)
- [x] **2026-12-10 `Project Fruit` 케이스 스터디 & 날짜별 기록 3부작 통합 및 GitHub Pages 배포**
  - 해무 2장 오프닝 · 인과적 수첩 해금 · 솜인형 노동력 vs 식량 경제 · 60-30-10 투톤 카드 · 코어-뷰 분리 & 46× 성능 최적화 3막 스토리 및 전용 `tabletop` 톤 팔레트 적용 · 홈 `대표 프로젝트` 제외 및 `프로젝트 전체 보기` 맨 마지막 배치 완료
  - `2026-12-10` 날짜별 기록 아티클(인게임 도판 4종 + 멀티에이전트 무중단 전환 다이어그램 + 주제별 3개 상세 로그: 엔드투엔드 데모·3축 감사 / 생존 UX 전면 재설계 / 에이전트 한도 소진 무중단 전환 및 아카이빙) 완성 및 `origin/main` GitHub Pages 배포 완료
- [x] **2026-12-11~12 `Project Fruit` V3/V4 전면 전환 & Style A Ultra-Clean HD 풀 리마스터 완결 누적 배포**
  - `2026-12-10` 기존 기록을 100% 보존한 채 `2026-12-11`(4개 상세 로그 · UI 4종 비교 및 야간 조명 도판 2종 · `fruit-v4-architecture` 다이어그램)과 `2026-12-12`(HD 리마스터 2개 상세 로그 · HD 도판 4종 · `fruit-hd-gate` 다이어그램)을 역순 누적
- [x] **2026-12-12 후반~2026-12-13 `Project Fruit` Wave 1·2 상업성 신뢰 복구, 3D R&D→2D 재확정 & 49/49 이중 만장일치 PASS 누적 배포**
  - 기존 `2026-12-10~12` 기록을 100% 보존한 채 `2026-12-12` 후반 3편(줌아웃 1:1 픽셀 이름표 & GPT-6.3-Astra 7축 감사 `31/70`→Wave 1 P0 5건 / 실플레이 4건 & 시안 A 2쪽 양피지 수첩 & Claude Code `44/70 PASS` / 3D WebGL2 `59.97fps` R&D→2D 재확정 · 도판 2종 · Fig. F)과 `2026-12-13` 신규 날짜 섹션(10대 영역 49개 세부 항목 95점 자율 마라톤 — Gemini 4 Neon & Claude Code Opus 5.5 4라운드 `49/49` 이중 만장일치 PASS · 48kHz 19곡 · 1,638 프레임 · V5 226카드 · 8섬 데이터 주도화 · `25/25` 테스트 `22,685 checks` · `ProjectFruit.exe 214.45MB` · 도판 4종 · Fig. G) 누적
  - `Project Fruit` 상세 KPI를 최신 상업 마감 지표(`49 / 49 PASS`, `22,685 checks`, `19곡 · V5 226+`)로 동기화하되 홈 `대표 프로젝트` 제외 및 `프로젝트 전체 보기` 맨 마지막(14번째) 위치·`noindex` 가드·특허 `"출원"` 표기 100% 유지

- [x] **2026-12-15 화면 정리·디자인 개편 (브랜치 `fromm-finnn/portfolio-design-clarity` → main 병합·배포)**
  - 디자인 스킬 3종 설치: `.claude/skills/emil-design-eng`, `impeccable`, `design-taste-frontend` (고정 커밋, 각 폴더 `SOURCE.md`에 출처·라이선스 기록, `.gitignore`의 `.claude/`로 공개 산출물 제외)
  - `data/editorial-copy.js` 신규: 원본 데이터는 그대로 두고 화면용 짧은 명사구 문구(프로젝트 주제, 논문 쉬운 주제·용어·기여·조건 명시 결과, 날짜/로그 제목·변화·결과)를 덮어쓰는 레이어. 항목이 없으면 원문 표시
  - 홈 히어로: 이름·분야 + SODA 인터랙티브 장면(DOV=화자 기준 파면, DOA=마이크 배열 기준 방위 바늘, 머리 회전/원호 이동 시퀀스, 포인터·터치·키보드 조작, 감속 모드 정지 화면)
  - 후속 보정: DOV·DOA 라벨을 파면 없는 위치로 옮기고 배경색 halo를 넣어 12초 전 구간 겹침 0, 1024px 두 열 배치, SODA 수치 표기 정리(DOV 7.2°→5.8°·DOA 9.5°→6.1° 각도 / 0.43 m→0.13 m 거리 오차 분리, 경량 모델 Table 2 수치는 별도 조건으로 표기)
  - 2차 아트 디렉션: 홈을 풀블리드 3D 음향 조각 스토리로 교체(`sculpture.js` — 의존성 없는 WebGL2, 그림자 맵·재질·필름 그레인, 스크롤 1뷰포트=1장: 조형물 → 층의 분해 → 발화 방향(DOV) → 도래 방향(DOA) → 동시 추정), 아이보리·네이비 톤과 Instrument Serif 영문 이탤릭, 떠 있는 프로젝트 갤러리·인물 섹션, View Transitions 이미지 전환, 두 방향 직접 조작 도식은 SODA 상세로 이동, 연구·상세의 본인 기여/기여도 표시 제거(원본 데이터 보존). 모션 감소=장별 정지 장면, 저사양·WebGL 불가=원본 조형물 사진
  - 3차 마감: 뉴트럴 화이트(`#F7F8FA`)·실버 그림자·잉크 글자·코발트 포인트로 CSS와 WebGL 바닥·안개·대체 배경 통일(베이지·거친 그레인 제거, 다크 유지). 첫 화면에 프로필 사진·이름·소속·이력 링크 칩, 대표작 3개(SODA·화자 언러닝·음성 딥페이크 탐지)와 "전체 작업" 즉시 이동. 홈 갤러리는 데스크톱 균등 2열·모바일 1열, 16:10 표지와 캡션 정렬선 통일, 논문 도판은 읽히는 부분을 확대한 표지. SONG2는 홈 전 경로에서 제외하고 목록·상세 표지는 캐릭터 없는 대화 UI+음성 파형(`assets/cover-song2-ui.png`). 모바일 정착 장면은 조각을 위, 글을 불투명 하단 띠에 배치. WebGL 불가 시 조형물 → DOV·DOA 원리 도판 액자 표시
  - 4차: 첫 화면 텍스트 열 오른쪽 경계를 측정해 WebGL 렌즈 이동·화각을 조정(모든 폭·포인터 극값에서 간격 ≥ 59px). 날짜별 기록을 연구(공간 음향·음성 AI·멀티모달 AI)·구현(게임 개발·웹 애플리케이션·AI 개발 인프라) 분야로 항목별 재분류(`editorial-copy.js`의 `logAreas`·`logArea`, 원자료 category 보존), 12/14 글 속 SONG2 메모 4건을 `dayNotes`로 기록 항목화, 기록 상단에 석사·연구 분야 표기. 프로젝트는 주 분야 6개로 그룹·필터하고 유형(산학 5·대학 3·개인 6, 근거 organization) 배지를 목록·상세·홈 갤러리 제목 옆에 표시
  - `index.html`·`styles.css`·`app.js` 전면 정리(장식 번호·eyebrow 제거, `#/day/날짜#로그id` 딥링크)
- [x] **2026-12-15 프로젝트 14개 상세 에디토리얼 개편 · 한글 자간 겹침 해결 · 시안 C 타이포 & 헤더 워드마크 배포**
  - **한글 자간 겹침 근본 수정**: 기존 `1039350`에서 Pretendard 800 큰 제목(`-0.055em~-0.065em`, `line-height: 0.9~0.98`)으로 발생하던 `'프'+'로'` 획 물리적 겹침 및 줄바꿈 충돌을 제거. 한국어 제목 전용 토큰(`--track-display-ko`, `--track-h1-ko`, `--lead-display-ko`, `--lead-h1-ko`) 신설 및 영문 이탤릭 `em[lang="en"]` 플렉스/블록 분리 적용. 홈 화이트·실버·잉크·코발트, 3D 조형물 스크롤 및 안전 여백 유지.
  - **사용자 확정 서체 시안 C 실제 기본 적용**: Pretendard·SUIT·Wanted Sans·Noto Sans KR 및 시안 A/B 전용 서체(`Elice DX Neolli`, `Space Grotesk`, `42dot Sans`, `Orbit`, `IBM Plex Mono`)를 제품 파일(`index.html`, `styles.css`)에서 모두 제거하고, **마루 부리(`Maru Buri` 700/600, 한글 제목) + `Instrument Serif`(영문 이탤릭) + `IBM Plex Sans KR`(400–700, 본문·UI·수치)**만 기본 URL에서 쿼리/저장 상태 없이 단독 로드하도록 적용. 자간 `-0.012em`·행간 `1.12~1.22` 튜닝.
  - **프로젝트 14개 상세(`#/project/:id`) 에디토리얼 케이스 스터디 개편**: 상단 뒤로가기/유형 표기 바, 논문 영문 원제(학회 논문 연동 시), 원라인 스펙 레일+외부 링크 CTA, 유형별 맞춤 대표 미디어 쇼케이스(연구형 뮤지엄 매트·파노라마 / 제품형 UI 에지 프레임 / 게임형 다크 매트 풀폭 쇼케이스 + 중복 도판 제거), 비대칭 2열 에디토리얼 밴드(`260px` 고정 레일 + `1fr` 본문), 2/4항목 균형 메트릭 그리드 적용. SODA DOV/DOA 직접 조작·라이트박스 확대·원문/근거 `<details>`·관련 기록·View Transitions·본인 기여 제외·SONG2 무캐릭터 표지(`cover-song2-ui.png`) 및 홈 미노출 모두 유지.
  - **공통 헤더 워드마크 개편 및 GitHub Pages 배포**: 최상단 공통 헤더 로고 옆 문구를 `Dongchan Kim / R&D Portfolio`(이름 `Instrument Serif` 이탤릭 + `/` 및 `R&D Portfolio` 작은 `IBM Plex Sans KR`, 접근성 이름 `Dongchan Kim / R&D Portfolio 홈`, 본문 프로필 한글 이름 `김동찬` 보존)로 반영. 360·390·1024·1440px 라이트·다크 모드 한 줄 배치·겹침 0·홈 복귀 검증 후 `main` fast-forward 푸시 및 공개 사이트 반영 완료.

## 3. 앞으로 확장할 로드맵
- [ ] 매일 한 일 기록 습관화 (`"오늘 한 일 포트폴리오 날짜별 페이지로 기록해줘"` → `portfolio-data.js` 갱신 → 커밋 & `kdcpf` 백업)
- [ ] Chrome/Edge 바로가기("창으로 열기")로 Windows 작업 표시줄 고정
- [ ] 추후 `SRPG` 실제 플레이 스크린샷·영상이나 신규 프로젝트 진행 시 `portfolio-data.js`에 추가

## 4. 다음 액션
0. 하위 연구는 프로젝트 데이터에 `parentId`를 지정하면 목록에서 빠지고 상위 상세의 Further Research에 표시됩니다. 썸네일은 `app.js`의 `FURTHER_THUMBS`에서 관리합니다. 새 기록을 추가할 때는 `data/editorial-copy.js`에 화면용 문구와 기록 분야(`logArea`)를, 새 프로젝트는 `projectMeta`(분야·유형·근거)를 넣습니다. 홈에는 완성작만 노출합니다(`app.js`의 `ATLAS`·`HOME_HIDDEN`, SONG2·Project Fruit 제외). 진행 중 프로젝트 표지는 `editorial-copy.js`의 `projects[id].cover`로 덮어씁니다.
1. 라이브 [`2026-12-14 개발일지`](https://fromm-finnn.github.io/kdcpf/#/day/2026-12-14)에서 날짜별 목록 연결과 가이드 도판을 확인할 수 있습니다.
2. [`2026-12-15 개발일지`](https://fromm-finnn.github.io/kdcpf/#/day/2026-12-15)는 자정을 넘긴 작업을 별도 구간으로 표시합니다. 새 구간에는 날짜 아티클의 `periods`와 기록의 `periodKey`를 맞춥니다.
3. 이후 작업도 `add-work-log` 절차에 따라 날짜별 기록에 꾸준히 누적합니다.
