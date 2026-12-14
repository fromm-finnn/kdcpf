---
name: add-work-log
description: 사용자가 오늘 한 일이나 새 프로젝트를 포트폴리오 웹사이트(data/portfolio-data.js)에 보기 좋게 추가해달라고 요청할 때 사용하는 스킬
---

# Add Work Log (데일리 작업 일지 & 프로젝트 기록) 스킬

사용자가 "오늘 한 일 기록해줘", "작업 로그 추가해줘", "프로젝트 하나 등록해줘"라고 요청하면 아래 순서대로 실행합니다.

## 절차
1. `data/portfolio-data.js`를 읽고 기존 데이터 형식(`logs`, `projects`)과 최신 항목 ID를 확인합니다.
2. 사용자의 설명을 바탕으로 깔끔한 기록 초안을 작성해 `data/portfolio-data.js`의 배열 **맨 앞(최신순)**에 추가합니다:
   - **작업 로그 (`logs`) 필수 필드**:
     - `id`: `"log-YYYYMMDD-NN"`
     - `date`: `"YYYY-MM-DD"` (오늘 날짜 기본)
     - `title`: 한눈에 들어오는 요약 제목
     - `category`: `"AI 환경" | "웹 개발" | "자동화" | "창작" | "학습"` 중 선택
     - `summary`: 1~2문장 핵심 요약
     - `done`: 완료한 일 배열 (2~5개)
     - `learned`: 배운 점이나 인사이트 (1~2문장)
     - `next`: 다음에 이어갈 일 (선택)
     - `tags`: 검색·필터용 키워드 배열
     - `projectId`: 연결된 프로젝트 ID (있으면 기입, 없으면 `null`)
   - **프로젝트 (`projects`) 추가 시**:
     - `id`, `title`, `subtitle`, `category`, `status`(`"진행 중" | "완료" | "운영 중"`), `period`, `summary`, `highlights`(배열), `stack`(배열), `links`(배열)
2-1. **화면 문구 레이어 갱신**: `data/editorial-copy.js`의 `days[날짜]`(제목 "Project — 핵심 변화" + 주요 변화 3~4개)와 `logs[로그 id]`(title · change · result)에 짧은 명사구 문구를 함께 추가합니다. 비워 두면 원문 제목·요약이 그대로 노출됩니다. 또한 `logArea[로그 id]`에 기록 분야 key(`spatial-audio`·`voice-privacy`·`voice-ai`·`multimodal-ai`·`game`·`web`·`ai-infra`)를 내용에 맞게 지정합니다(미지정 시 "기타"). 날짜 글 안의 연구 메모를 따로 찾게 하려면 `dayNotes[날짜]`에 추가합니다. 새 프로젝트는 `projectMeta[id]`에 주 분야(field)·유형(type: personal·university·industry)·근거(basis)를 넣습니다. 제목·요약에는 PASS 표기, 점수 목록, 내부 용어를 넣지 않습니다(원문은 펼침 영역에 유지).
3. JavaScript 문법 오류가 없는지 `node -c data/portfolio-data.js`와 `node -c data/editorial-copy.js`로 검증합니다.
4. 변경된 요약 내용을 사용자에게 보여주고, 원하면 `docs: add work log YYYY-MM-DD` 형식으로 커밋합니다. *(외부 푸시/배포는 반드시 확인 후 실행)*
