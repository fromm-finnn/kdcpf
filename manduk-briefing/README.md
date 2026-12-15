# 만덕이 브리핑

`index.html`을 파일 탐색기에서 더블클릭하면 열립니다. 화면, 브리핑 원고, 서체를 폴더 안에 함께 두었습니다. 원문 링크를 열 때는 인터넷 연결이 필요합니다.

- 상단 날짜 메뉴와 **이전 호**에서 12월 16일 새벽판과 15일 저녁판 시안을 오갈 수 있습니다.
- 검색은 모든 날짜의 제목, 본문, 상세 메모, 출처를 대상으로 합니다. 분야가 선택되어 있으면 해당 분야로 좁혀집니다.
- 기사 제목을 누르면 상세가 열립니다. 기사 옆 북마크로 저장하고 **보관함**에서 다시 읽거나 해제할 수 있습니다.
- 테마와 북마크는 같은 브라우저 프로필에서 같은 `index.html` 경로를 열 때 보존됩니다. 로컬 파일의 저장 동작은 브라우저에 따라 달라질 수 있습니다.

공개 주소는 [Daily Brief](https://fromm-finnn.github.io/kdcpf/manduk-briefing/)입니다. 포트폴리오 상단의 브리핑 메뉴에서 들어올 수 있습니다. 두 화면은 같은 브라우저에서 테마 설정을 공유합니다.

## 새 날짜 추가

`data/briefings.js`를 UTF-8로 열고 `window.BRIEFING_ISSUES` 배열 안에 새 날짜 객체를 추가한 다음 페이지를 새로고침합니다. 최신 날짜가 첫 화면에 열리고 이전 호와 검색에도 자동으로 추가됩니다.

```js
{
  date: '2026-12-17',
  edition: '새벽판',
  time: '01:30',
  title: '브리핑 제목',
  intro: '중요한 소식과 그 영향을 짧게 정리합니다.',
  entries: [
    {
      id: 'release-name',
      section: 'tech',
      title: '기사 제목',
      tag: '공개 미리보기',
      body: '무엇이 바뀌었고 어디에 쓸 수 있는지 적습니다.',
      sources: [['발표 원문', 'https://example.org/announcement']]
    }
  ]
}
```

- `section`에는 `tech`(AI 신기술), `git`(GitHub), `kr-ai`(국내 AI), `global-ai`(해외 AI), `dom`(국내 뉴스), `world`(세계 뉴스), `talk`(커뮤니티)를 사용합니다. `id`는 한 날짜 안에서 영문 소문자, 숫자, 하이픈으로 고유하게 정합니다. 이미 저장된 기사를 찾을 수 있도록 기존 `id`는 유지합니다.
- `time`은 한국시간 `HH:MM` 형식입니다. 발행 시각이 원고에 없으면 필드를 생략합니다. `stars`는 조회 당시의 정수형 누적 스타를, `growth`는 출처에서 확인한 정수형 당일 증가량을 적습니다. 기록이 없는 숫자는 생략합니다.
- 첫 화면 실험은 `experiment`에 `title`, `body`, `sources`를 적습니다. 짧은 진행 순서가 있으면 `sequence`를, 핵심 후속 기사와 오른쪽 요약은 `followups`와 `rail`에 같은 날짜의 기사 `id`를 넣습니다. 12월 16일 원고에 실제 예가 있습니다.
- 기사의 활용 조건은 `notes: [['활용 조건', '본문']]`, 커뮤니티 해설은 `notes: [["Editor's Note", "본문"]]`로 적습니다. 커뮤니티의 본문 성격은 `bodyLabel`로 표시하고, 관련 기사와 후기는 한 곳씩 작성한 뒤 `related`에 상대 기사의 `id`를 넣습니다.

## 서체 출처

마루 부리, Instrument Serif, IBM Plex Sans KR을 로컬에서 불러옵니다. 각 글꼴의 SIL Open Font License는 `fonts/`에 있습니다. [네이버 마루 부리 라이선스](https://help.naver.com/service/11029/contents/18088?lang=ko&osType=PC), [Instrument Serif](https://github.com/google/fonts/tree/main/ofl/instrumentserif), [IBM Plex Sans KR](https://github.com/google/fonts/tree/main/ofl/ibmplexsanskr)
