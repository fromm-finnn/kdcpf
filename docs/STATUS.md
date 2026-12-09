# 프로젝트 상태 및 인수인계 노트 (STATUS)

> 마지막 업데이트: 2026-12-09 (2차 에디토리얼 리디자인 — 인덱스 컬럼 레이아웃·파면 도식·로그 검색 UX 고도화)

## 1. 프로젝트 목표
- **목적**: 성균관대학교 IRIS Lab 김동찬의 **AI 연구 포트폴리오(논문·특허·이력·프로젝트)**와 **데일리 작업 일지**를 함께 축적하는 개인 아카이브 웹사이트
- **기술 스택**: 순수 정적 웹 (`index.html`, `styles.css`, `app.js`, `data/portfolio-data.js`) — 무설치 로컬 실행 및 GitHub Pages 무료 배포 호환
- **디자인 시스템**: `ui-ux-pro-max` · `design-taste-frontend (taste-skill)` · `impeccable` 원칙을 결합한 **에디토리얼 리서치 아카이브** (Warm Paper Ivory + Acoustic Cobalt & Signal Amber / Obsidian Slate 다크 모드)

## 2. 현재 완료된 항목
- [x] `ai-workspace-hub` 표준 구조 및 스킬 적용 (`AGENTS.md`, `CLAUDE.md`, `docs/STATUS.md`, `handoff`, `add-work-log`)
- [x] UI/UX 디자인 스킬 3종 로컬 설치 (`.agents/skills/ui-ux-pro-max`, `design-taste-frontend`, `impeccable` — `.gitignore`로 저장소 분리 관리)
- [x] `Downloads\취준` 이력 정제 반영 (민감 개인정보 및 사내 미공개 수치 제외):
  - 대표 논문 3편 (ICASSP 2026 제1저자 SODA, ICML 2025 / NeurIPS Workshop Unlearning, IMCOM 2025 공동 제1저자) + 특허 출원 1건 (`KR 10-2026-0034387`)
  - 프로젝트 (한국수어 KSL 최우수작품상, 포트폴리오 아카이브, ai-workspace-hub, 산학 연구 공개 안전 요약)
  - 학력(성균관대 석사·학사 최우등), 수상·장학, 조교·강의 경력
  - 데일리 작업 일지 타임라인 (검색·카테고리 필터·SVG 아이콘·오늘 기록 3건 수록)
- [x] 공간 음향(DOV/DOA) 기하학 SVG 다이어그램, 커스텀 SVG 아이콘, 키보드 포커스·`prefers-reduced-motion` 접근성 반영
- [x] 2026-12-09 `feat/claude-design-upgrade` 브랜치: 2차 에디토리얼 리디자인 (`index.html`·`styles.css`·`app.js`만 변경, 데이터 파일 무수정)
  - 섹션마다 좌측 고정 인덱스(제목·필터·검색) + 우측 본문 그리드, 한글 세리프(Noto Serif KR) 디스플레이 + 영문 논문 제목 Instrument Serif
  - Fig. 1 도식: 각도 눈금 극좌표 + 화자→마이크 어레이 파면 애니메이션(페이지 유일 모션, 감속 모드에선 정지 상태로 표시)
  - 논문은 인용 형식(저자→학회·날짜·역할) + 수치 정의 목록, 데일리 로그는 날짜별 그룹·검색어 하이라이트·결과 수 안내·초기화 버튼·`/` 단축키·Esc 지우기
  - 필터는 `aria-pressed` 버튼 + 개수 표시(재렌더 없이 포커스 유지), 상단 내비 스크롤 위치 표시, 테마 깜빡임 방지 스크립트
  - 주의: 이번 세션에선 셸 권한 제한으로 브라우저 렌더 확인을 못 했음 → 다음 작업 시 `index.html` 직접 열어 확인 필요

- [x] GitHub 비공개 원격 저장소(`https://github.com/fromm-finnn/kdcpf`, `Private`) 생성 및 `main` 백업 완료 (외부 노출 없음, 로컬 `index.html` 브라우저 북마크로 열람)

## 3. 앞으로 확장할 로드맵
- [ ] 매일 한 일 기록 습관화 (`"오늘 한 일 기록해줘"`로 `add-work-log` 스킬 활용 → 커밋 후 `kdcpf` 비공개 백업)
- [ ] 추후 공개 공유가 필요해지면 Vercel/Cloudflare Pages 또는 GitHub Pages로 전환 검토
- [ ] 추후 SONGI 등 신규 프로젝트가 정리되면 프로젝트 섹션에 추가

## 4. 다음 액션
1. 브라우저에서 `index.html`을 열어 북마크(즐겨찾기)해 두고 나만의 작업 아카이브로 활용합니다.
2. 매일 작업 후 `"오늘 한 일 기록해줘"`로 기록을 쌓고 `kdcpf` 비공개 저장소에 백업합니다.
