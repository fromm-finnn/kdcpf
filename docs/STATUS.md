# 프로젝트 상태 및 인수인계 노트 (STATUS)

> 마지막 업데이트: 2026-12-09 (4차 플래그십 업그레이드 — Claude Code Opus 화이트×딥 네이비 Awwwards/Httpster/GDWEB 리디자인 · 전 프로젝트 비전공자용 3막 스토리텔링 · 전용 3D 아트워크 & 키네틱 음향 히어로)

## 1. 프로젝트 목표
- **목적**: 성균관대학교 IRIS Lab 김동찬의 **AI 연구 포트폴리오(논문·특허·이력·프로젝트 13개)**와 **날짜별·프로젝트별 작업 블로그**를 비전공자도 직관적으로 이해할 수 있게 축적하는 플래그십 아카이브 웹사이트
- **기술 스택**: 순수 정적 웹 (`index.html`, `styles.css`, `app.js`, `data/portfolio-data.js`, `assets/*`) — 무설치 로컬 실행(`file://`) 및 비공개 GitHub(`kdcpf`) 백업 호환
- **디자인 시스템**: **Crisp Pure White (`#FFFFFF`) × Deep Midnight Navy (`#0B1B3B`)** + Obsidian Navy 다크 모드 (`#071124`) + 13종 프로젝트별 맞춤 `data-tone` 무드 팔레트 (`frontend-design`, `web-design-guidelines`, `design-taste-frontend`, `impeccable`, `ui-ux-pro-max` 5종 스킬 + Claude Code Opus 적용)

## 2. 현재 완료된 항목
- [x] `ai-workspace-hub` 표준 구조 및 스킬 적용 (`AGENTS.md`, `CLAUDE.md`, `docs/STATUS.md`, `handoff`, `add-work-log`)
- [x] UI/UX·웹개발 디자인 스킬 5종 로컬 설치 (`.agents/skills/` — `.gitignore` 분리 관리)
- [x] **화이트·네이비 전용 아트워크 3종 + 고해상도 도판 16종 (총 19개 자산, 누락 0건)**
  - 신규 3D 스튜디오 아트워크: 히어로 공간 음향 조각(`art-hero-acoustic.jpg`), AI 관제 허브(`art-workspace-hub.jpg`), SRPG 전술 디오라마(`art-srpg.jpg`)
  - 내 프로필 사진(`profile-dongchan.jpg`), 논문/데모 원본 도판, 및 2× Retina 화이트×네이비 기술 도판 7종(KSL·SODA 경량화·Deepfake MoE·Time-Series Chronos-2·SEMES·AI Scanner·SONG2)
- [x] **비전공자도 직관적으로 이해하는 3막 스토리텔링 적용** (전 프로젝트 13개 · 논문 3편)
  - 모든 프로젝트에 `한 줄 요약(oneLiner)` + `01 왜 했을까(Why) → 02 어떻게 풀었을까(How) → 03 어떤 결과가 나왔을까(Result)` + `핵심 KPI 3종` + `핵심 인사이트(Takeaway)` 수록
  - 모든 논문에 `비전공자를 위한 3줄 요약` 카드 추가
- [x] **Claude Code Opus (`model=opus · effort=high`) 플래그십 리디자인 & 54/54 반응형 검증**
  - 히어로 인터랙티브 60fps 캔버스(마우스 포인터 화자 → 조형물 센서로 실시간 DOA 파면·각도 표시, 감속 모드 자동 정지)
  - 2px 상단 읽기 진행률 바, `IntersectionObserver` 스태거 스크롤 리빌, 프로스트 글래스 헤더, 모바일 드로어, 라이트박스(포커스 복원)
  - 9개 라우트 × 6개 뷰포트(`375·768·1024·1280·1360·1440px`) 54/54 가로 넘침 0건 · 콘솔 에러 0건 · 개인정보 유출 0건 검증 완료
- [x] **프로젝트 2트랙 분리 (총 13개)**
  - 개인 프로젝트 5개 (`SONG2`, `AUTH FLOW`, `my-portfolio`, `ai-workspace-hub`, `srpg`)
  - 대학 · 산학 프로젝트 8개 (`SODA`, `Speaker Identity Unlearning`, `Speech Deepfake Detection`, `Mixed-Type Time-Series AD`, `Network Traffic & Cyberattack`, `Industrial AD`, `한국수어(KSL)`, `AI Scanner`)

## 3. 앞으로 확장할 로드맵
- [ ] 매일 한 일 기록 습관화 (`"오늘 한 일 포트폴리오 날짜별 페이지로 기록해줘"` → `portfolio-data.js` 갱신 → 커밋 & `kdcpf` 백업)
- [ ] Chrome/Edge 바로가기("창으로 열기")로 Windows 작업 표시줄 고정
- [ ] 추후 `SRPG` 실제 플레이 스크린샷·영상이나 신규 프로젝트 진행 시 `portfolio-data.js`에 추가

## 4. 다음 액션
1. 브라우저에서 `index.html`을 열어 마우스를 히어로 위에서 움직이며 인터랙티브 음향 파면(DOA)과 13개 프로젝트별 맞춤 톤 페이지를 직접 체험합니다.
2. 원할 때 `git push`로 비공개 GitHub(`kdcpf`) 원격 백업을 동기화합니다.
