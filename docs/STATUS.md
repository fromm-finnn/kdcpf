# 프로젝트 상태 및 인수인계 노트 (STATUS)

> 마지막 업데이트: 2026-12-15 (Claude Code Opus 5.5 — `fromm-finnn/portfolio-design-clarity` 화면 정리·SODA DOV/DOA 히어로·기록/연구 재편집, 미커밋·미배포)
> 이전 업데이트: 2026-12-13 (Antigravity — Project Fruit 2026-12-12 후반 Wave 1·2·3D R&D + 2026-12-13 49/49 이중 만장일치 PASS 제작일지 · 신규 도판 6종 · Fig. F~G 누적 및 GitHub Pages 라이브 배포 완료)

## 1. 프로젝트 목표
- **목적**: 성균관대학교 IRIS Lab 김동찬의 **AI 연구 포트폴리오(논문·특허·이력·프로젝트 14개)**와 **날짜별·프로젝트별 작업 블로그**를 비전공자도 직관적으로 이해할 수 있게 축적하는 플래그십 아카이브 웹사이트
- **기술 스택**: 순수 정적 웹 (`index.html`, `styles.css`, `app.js`, `data/portfolio-data.js`, `assets/*`) — 무설치 로컬 실행(`file://`) 및 비공개 GitHub(`kdcpf`) 백업 호환
- **디자인 시스템**: **Crisp Pure White (`#FFFFFF`) × Deep Midnight Navy (`#0B1B3B`)** + Obsidian Navy 다크 모드 (`#071124`) + 14종 프로젝트별 맞춤 `data-tone` 무드 팔레트 (`frontend-design`, `web-design-guidelines`, `design-taste-frontend`, `impeccable`, `ui-ux-pro-max` 5종 스킬 + Claude Code Opus 적용)

## 2. 현재 완료된 항목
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

- [x] **2026-12-15 화면 정리 작업 (브랜치 `fromm-finnn/portfolio-design-clarity`, 푸시·배포 전)**
  - 디자인 스킬 3종 설치: `.claude/skills/emil-design-eng`, `impeccable`, `design-taste-frontend` (고정 커밋, 각 폴더 `SOURCE.md`에 출처·라이선스 기록, `.gitignore`의 `.claude/`로 공개 산출물 제외)
  - `data/editorial-copy.js` 신규: 원본 데이터는 그대로 두고 화면용 짧은 명사구 문구(프로젝트 주제, 논문 쉬운 주제·용어·기여·조건 명시 결과, 날짜/로그 제목·변화·결과)를 덮어쓰는 레이어. 항목이 없으면 원문 표시
  - 홈 히어로: 이름·분야 + SODA 인터랙티브 장면(DOV=화자 기준 파면, DOA=마이크 배열 기준 방위 바늘, 머리 회전/원호 이동 시퀀스, 포인터·터치·키보드 조작, 감속 모드 정지 화면)
  - 후속 보정: DOV·DOA 라벨을 파면 없는 위치로 옮기고 배경색 halo를 넣어 12초 전 구간 겹침 0, 1024px 두 열 배치, SODA 수치 표기 정리(DOV 7.2°→5.8°·DOA 9.5°→6.1° 각도 / 0.43 m→0.13 m 거리 오차 분리, 경량 모델 Table 2 수치는 별도 조건으로 표기)
  - 2차 아트 디렉션(로컬 커밋, 미배포): 홈을 풀블리드 3D 음향 조각 스토리로 교체(`sculpture.js` — 의존성 없는 WebGL2, 그림자 맵·재질·필름 그레인, 스크롤 1뷰포트=1장: 조형물 → 층의 분해 → 발화 방향(DOV) → 도래 방향(DOA) → 동시 추정), 아이보리·네이비 톤과 Instrument Serif 영문 이탤릭, 떠 있는 프로젝트 갤러리·인물 섹션, View Transitions 이미지 전환, 두 방향 직접 조작 도식은 SODA 상세로 이동, 연구·상세의 본인 기여/기여도 표시 제거(원본 데이터 보존). 모션 감소=장별 정지 장면, 저사양·WebGL 불가=원본 조형물 사진
  - `index.html`·`styles.css`·`app.js` 전면 정리(Pretendard 단일 서체, 장식 번호·eyebrow 제거, `#/day/날짜#로그id` 딥링크)

## 3. 앞으로 확장할 로드맵
- [ ] 매일 한 일 기록 습관화 (`"오늘 한 일 포트폴리오 날짜별 페이지로 기록해줘"` → `portfolio-data.js` 갱신 → 커밋 & `kdcpf` 백업)
- [ ] Chrome/Edge 바로가기("창으로 열기")로 Windows 작업 표시줄 고정
- [ ] 추후 `SRPG` 실제 플레이 스크린샷·영상이나 신규 프로젝트 진행 시 `portfolio-data.js`에 추가

## 4. 다음 액션
0. `portfolio-design-clarity` 브랜치 결과를 검토한 뒤 main 병합·배포 여부를 결정합니다. 새 기록을 추가할 때는 `data/editorial-copy.js`에도 문구를 넣습니다.
1. 라이브 URL(`https://fromm-finnn.github.io/kdcpf/`)에서 홈 대표 프로젝트(Project Fruit 제외), 프로젝트 전체 보기 맨 마지막(14번째) `Project Fruit` 상세, `날짜별 기록` 2026-12-13 · 2026-12-12 · 2026-12-11 · 2026-12-10 아티클을 확인합니다.
2. 이후 작업도 `add-work-log` 절차에 따라 날짜별 기록에 꾸준히 누적합니다.
