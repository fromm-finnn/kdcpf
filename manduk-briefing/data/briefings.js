// 날짜별 원고입니다. 추가 방법은 README.md를 참고하세요.
window.BRIEFING_ISSUES = [
  {
    "date": "2026-12-26",
    "edition": "아침판",
    "time": "08:00",
    "title": "앤트, 링 3.3 플래시 가중치 공개\nPDF 과제 통과율 24.8%에서 38%로",
    "intro": "앤트그룹이 글과 이미지, 영상을 한 번에 최대 100만 토큰까지 읽는 링 3.3 플래시의 가중치를 MIT 라이선스로 공개했다. 개발팀이 공개한 PDF 업무 평가에서 요구 사항을 모두 충족한 비율은 전작보다 13.2%포인트 올랐다. 개발자는 자체 서버에서 문서와 영상을 처리하거나 유료 API로 먼저 시험할 수 있다. API 출력 단가는 전작보다 약 47% 올랐다.",
    "introSources": [
      [
        "링 3.3 플래시 모델 카드",
        "https://huggingface.co/inclusionAI/Ling-3.3-flash"
      ],
      [
        "앤트 공식 요금표",
        "https://developer.ant-ling.com/en/docs/models/price"
      ],
      [
        "SGLang 구동 안내",
        "https://docs.sglang.io/cookbook/autoregressive/InclusionAI/Ling-3.3-flash"
      ]
    ],
    "followups": [
      "ling",
      "customs",
      "snow",
      "kyiv"
    ],
    "rail": [
      {
        "title": "내 컴퓨터에서 쓸 모델 고르기",
        "entries": [
          "puli",
          "neutrino",
          "mac"
        ]
      },
      {
        "title": "음성 연구에 써볼 도구",
        "entries": [
          "mlflow",
          "demolab",
          "echo"
        ]
      },
      {
        "title": "국내 생활 소식",
        "entries": [
          "snow",
          "customs",
          "move"
        ]
      },
      {
        "title": "해외 AI 투자와 규제",
        "entries": [
          "japan",
          "chips"
        ]
      }
    ],
    "experiment": {
      "title": "359도와 1도 사이, AI는 각도 차이를 어떻게 읽을까",
      "body": "공개 포트폴리오의 소리 도래 방향 추정 실험을 응용해 보자. 원 위에 정답 359도와 예측 1도를 표시한 그림을 만들고, 링 3.3 플래시에 두 방향 사이의 작은 각도를 물어본다. 숫자만 적은 표와 원형 그림을 따로 주고, 두 값을 맞바꿔 한 번씩 더 묻는다. 네 번 모두 2도라고 답하는지, 틀렸다면 숫자를 잘못 읽었는지 각도를 잘못 계산했는지 나눠 기록한다. 공개 예시만 쓰며 API 이용료가 들 수 있다.",
      "sources": [
        [
          "SODA 연구 소개",
          "https://fromm-finnn.github.io/kdcpf/"
        ],
        [
          "링 3.3 플래시 모델 카드",
          "https://huggingface.co/inclusionAI/Ling-3.3-flash"
        ],
        [
          "앤트 공식 요금표",
          "https://developer.ant-ling.com/en/docs/models/price"
        ]
      ]
    },
    "notes": {
      "git": "12월 26일 08:06 KST에 GitHub API로 누적 스타를 확인했다. 증가량은 같은 시각 GitHub Trending의 ‘stars today’ 표시값이다. 공개 포트폴리오의 연구와 브리핑에 활용할 수 있는 저장소를 골랐다.",
      "talk": "허깅페이스와 GitHub의 개발자 글, 국내 긱뉴스의 제작자 설명에서 직접 측정한 결과와 출시 요청을 구분했다. 개별 사용 환경과 의견에 한정된다."
    },
    "entries": [
      {
        "id": "ling",
        "section": "tech",
        "title": "링 3.3 플래시, 긴 보고서를 쓸 때와 같은 자료를 다시 읽을 때 요금이 어떻게 달라졌나",
        "tag": "멀티모달 · MIT",
        "body": "앤트가 공개한 GDP.pdf 평가에서 모든 조건을 충족한 과제 비율은 3.2 플래시 24.8%, 3.3 플래시 38.0%였다. 성적이 오른 새 모델도 과제 열 개 중 여섯 개꼴로 한 가지 이상을 놓쳤다. 두 모델의 전체 매개변수는 각각 5,600억 개다. 새 모델은 토큰 하나를 처리할 때 250억 개를 쓴다.\n\n앤트 직영 API는 100만 토큰당 일반 입력 2.20위안, 캐시 읽기 0.22위안, 출력 8.80위안이다. 전작은 각각 2위안, 0.40위안, 6위안이었다. 저장된 입력을 다시 읽는 단가는 45% 내렸지만, 긴 보고서를 작성할 때 드는 출력 비용은 같은 분량 기준으로 약 47% 늘었다. 직영 결제에는 개인 알리페이 계정이 필요하다. 직접 구동하려면 100만 토큰 설정에서 vLLM 기준 H200 8장 또는 B300 4장 구성을 개발팀이 권한다.",
        "sources": [
          [
            "링 3.3 플래시 모델 카드",
            "https://huggingface.co/inclusionAI/Ling-3.3-flash"
          ],
          [
            "앤트 공식 요금표",
            "https://developer.ant-ling.com/en/docs/models/price"
          ],
          [
            "SGLang 구동 안내",
            "https://docs.sglang.io/cookbook/autoregressive/InclusionAI/Ling-3.3-flash"
          ]
        ]
      },
      {
        "id": "hy",
        "section": "tech",
        "title": "텐센트, 화면을 보고 일하는 Hy4.1 플래시와 4비트 버전 공개",
        "tag": "컴퓨터 조작 · Tencent Hy",
        "body": "텐센트는 업무 도구 WorkBuddy에서 웹 탐색과 양식 입력, 파일 정리에 새 모델을 사용할 수 있다고 밝혔다. 회사가 보고한 OSWorld 2.1 과제 성공률은 74.9%로 전작보다 6.8%포인트 높다. 여러 앱을 오가는 작업은 개선 과제로 꼽았다. 글과 이미지를 입력받는 모델로, 직접 운영할 팀은 기본 가중치와 용량을 줄인 INT4 버전을 고를 수 있다. INT4용 vLLM 실행 예시는 GPU 8장에 연산을 나눈다. 모델을 서비스로 제공하는 사업자는 매출과 이용자 규모에 따른 별도 허가 조건을 확인해야 한다.",
        "sources": [
          [
            "텐센트 모델 카드",
            "https://huggingface.co/tencent/Hy4.1-flash"
          ],
          [
            "INT4 가중치",
            "https://huggingface.co/tencent/Hy4.1-flash-INT4"
          ],
          [
            "이용 조건 10조",
            "https://huggingface.co/tencent/Hy4.1-flash/blob/main/LICENSE"
          ]
        ]
      },
      {
        "id": "puli",
        "section": "tech",
        "title": "맥에서 돌리는 풀리 1.5, 내려받을 때 6.9GB와 실행할 때 9.6GB의 차이",
        "tag": "로컬 AI · 텍스트",
        "body": "로열 AI가 메타의 뮤즈 글리머 1.5에서 시각 처리 부분을 빼고 가중치 대부분을 세 가지 값으로 압축했다. 개발팀이 안내한 다운로드 크기는 약 6.9GB다. 애플 실리콘 맥에서 MLX로 짧은 대화를 했을 때 최대 메모리는 9.6GB였다. 일반 vLLM용 16비트 파일로 풀면 디스크 공간이 56GB 더 필요하다. 수정 가중치에는 출처 표시 의무와 자동화 작업에서 클로드 등 앤트로픽 제품과의 통합 제한이 있는 별도 라이선스가 적용된다.",
        "sources": [
          [
            "로열 AI 모델 카드",
            "https://huggingface.co/LoyalAI/Loyal-Puli-1.5-30B"
          ],
          [
            "라이선스 10·11조",
            "https://huggingface.co/LoyalAI/Loyal-Puli-1.5-30B/blob/main/LICENSE-NAL.txt"
          ]
        ]
      },
      {
        "id": "neutrino",
        "section": "tech",
        "title": "뉴트리노 2, 맥북 에어에서 초당 102토큰을 낸 조건",
        "tag": "추론 모델 · 기기 내 실행",
        "body": "퍼미온 리서치는 잉클링 2 미니를 압축한 모델을 16GB 메모리의 M5 맥북 에어에서 시험했다. 다음에 나올 단어 조각을 미리 예측하는 131MB 모듈을 쓰면 초당 102.1토큰, CPU만 쓰면 17.3토큰이었다. 맥용 가중치 파일은 4.84GB다. macOS 26 이상 애플 실리콘 맥이나 엔비디아 GPU에서 퍼미온 명령줄 도구로 실행할 수 있다. 연구·교육·개인 사용은 무료이고 기업은 매출과 투자 유치 규모에 따라 등록이나 상업 계약이 필요하다.",
        "sources": [
          [
            "모델 카드와 측정 조건",
            "https://huggingface.co/FermionResearch/Neutrino-2"
          ],
          [
            "가중치 이용 조건",
            "https://huggingface.co/FermionResearch/Neutrino-2/blob/main/LICENSE.md"
          ]
        ]
      },
      {
        "id": "horizon",
        "section": "git",
        "title": "Thysrael/Horizon",
        "tag": "뉴스 수집 · MIT",
        "body": "24일 나온 호라이즌 2.0에서는 마크다운과 JSON 파일로 자료 종류마다 평가 기준과 요약 형식을 지정한다. 제품 발표와 긴 논문을 같은 방식으로 줄였을 때 놓치기 쉬운 대목을 찾아보자. 같은 음성 합성 연구의 논문과 보도자료를 각각 넣고, 논문 요약에만 평가용 화자 수와 비교 모델을 필수로 요구해 보면 된다.",
        "sources": [
          [
            "저장소",
            "https://github.com/Thysrael/Horizon"
          ],
          [
            "2.0 변경 사항",
            "https://github.com/Thysrael/Horizon/releases/tag/v2.0.0"
          ],
          [
            "GitHub Trending",
            "https://github.com/trending?since=daily"
          ]
        ],
        "stars": 17967,
        "growth": 1026
      },
      {
        "id": "demolab",
        "section": "git",
        "title": "google-gemini/demolab",
        "tag": "연구 그림 · Apache 2.0",
        "body": "구글 제미나이 팀이 시연에 쓰는 작업 지침을 모았다. research-visuals에는 검증한 수치를 그림으로 옮기는 방법이 담겼다. SODA 연구의 발화 방향과 도래 방향 오차를 두 그래프로 그리게 한 뒤, 그래프마다 단위가 도(°)로 남고 세로축 범위가 같은지 확인해 보자. 구글이 공식 지원하는 제품은 아니다.",
        "sources": [
          [
            "저장소",
            "https://github.com/google-gemini/demolab"
          ],
          [
            "연구 시각화 지침",
            "https://github.com/google-gemini/demolab/tree/main/skills/research-visuals"
          ],
          [
            "GitHub Trending",
            "https://github.com/trending?since=daily"
          ]
        ],
        "stars": 10150,
        "growth": 882
      },
      {
        "id": "mlflow",
        "section": "git",
        "title": "mlflow/mlflow",
        "tag": "실험 기록 · Apache 2.0",
        "body": "음성 딥페이크 탐지기의 모델 버전과 입력 길이, 오탐률을 한 실험에 묶어 남길 수 있다. 같은 공개 녹음을 길이만 바꿔 넣고, 전체 정확도가 비슷해도 짧은 구간에서 실제 목소리를 합성음으로 잘못 판정하는 빈도가 높아지는지 비교해 보자. 3.19.0에서는 에이전트 오류 탐색을 파이썬에서 시작하는 실험 기능도 추가했다.",
        "sources": [
          [
            "저장소",
            "https://github.com/mlflow/mlflow"
          ],
          [
            "실험 추적 문서",
            "https://mlflow.org/docs/latest/ml/tracking/"
          ],
          [
            "3.19.0 변경 사항",
            "https://github.com/mlflow/mlflow/releases/tag/v3.19.0"
          ],
          [
            "GitHub Trending",
            "https://github.com/trending?since=daily"
          ]
        ],
        "stars": 30284,
        "growth": 95
      },
      {
        "id": "echo",
        "section": "git",
        "title": "Gamer92000/echo-dot-assist",
        "tag": "기기 내 음성 처리 · MIT",
        "body": "일부 아마존 에코의 마이크 처리와 호출어 인식 기능을 유지하면서 음성 요청을 홈 어시스턴트로 보낸다. 제작자는 설치 과정에서 기기가 작동 불능이 될 수 있다고 경고한다. 음성 지연 연구라면 먼저 공개 이슈의 측정 기록에서 소리가 서버에 도착한 시점과 서버가 발화 종료를 감지한 시점을 비교해 볼 수 있다.",
        "sources": [
          [
            "저장소",
            "https://github.com/Gamer92000/echo-dot-assist"
          ],
          [
            "지연 측정 사례",
            "https://github.com/Gamer92000/echo-dot-assist/issues/416"
          ],
          [
            "GitHub Trending",
            "https://github.com/trending?since=daily"
          ]
        ],
        "stars": 3735,
        "growth": 293
      },
      {
        "id": "customs",
        "section": "kr-ai",
        "title": "관세청, 여행자 휴대품 신고 웹에서 약 86만 명 정보 노출 추정",
        "tag": "개인정보 · 조사 중",
        "body": "관세청은 22일 여행자 휴대품 세관신고 웹에서 비정상적인 접근을 확인해 차단했다고 25일 밝혔다. 이름과 생년월일, 여권번호 앞 세 자리, 일부 신고 내역 등이 노출됐을 가능성이 있다. 관세청은 공격에 AI를 쓴 정황이 있다고 판단했다. 정확한 유출 규모와 사고 경위는 조사 중이다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261225038051002"
          ],
          [
            "국민일보",
            "https://www.kmib.co.kr/article/20261225500216"
          ]
        ]
      },
      {
        "id": "health",
        "section": "kr-ai",
        "title": "보건의료 종사자 설문에서 59.5%가 AI 확대 찬성…오류를 고치는 일도 생겼다",
        "tag": "노사 공동 조사",
        "body": "22일 보건의료 분야 노사 공동 워킹그룹 보고회에서 종사자 450명을 대상으로 한 조사와 39명이 참여한 집단면접 결과가 나왔다. 설문 응답자의 59.5%가 AI 도입 확대에 찬성했다. 현장에서는 반복 작업이 줄어든 뒤에도 AI가 낸 결과를 대조하거나 오류를 고치는 일이 생겼다. 연구진은 다른 부서로 넘어간 일까지 포함해 시간을 얼마나 아꼈는지 평가하자고 제안했다.",
        "sources": [
          [
            "데일리메디 조사 결과",
            "https://www.dailymedi.com/news/news_view.php?wr_id=943964"
          ],
          [
            "노동과세계 보고회 기록",
            "https://worknworld.kctu.org/news/articleView.html?idxno=510511"
          ]
        ]
      },
      {
        "id": "japan",
        "section": "global-ai",
        "title": "일본, 5년간 반도체에 39조 4천억 엔·피지컬 AI에 4조 6천억 엔 투자 계획",
        "tag": "산업 정책",
        "body": "일본 내각이 25일 성장전략 실행계획을 확정했다. 2027회계연도부터 5년 동안 정부와 민간이 17개 분야에 투자할 목표액은 총 160조 엔이다. 이 가운데 정부 지출 예정액은 약 38조 엔이다. 반도체 제조와 로봇용 AI 외에 연산 기반도 늘린다. 2031회계연도까지 데이터센터 용량을 10GW 이상 추가 확보하는 게 목표다.",
        "sources": [
          [
            "일본 정부 실행계획 원문",
            "https://www.cas.go.jp/jp/seisaku/nipponseichosenryaku/pdf/jgs_plan2026.pdf"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261225044551073"
          ]
        ]
      },
      {
        "id": "chips",
        "section": "global-ai",
        "title": "트럼프, AI 칩 수출통제 강화안에 서명 예고…중국은 대응 경고",
        "tag": "미·중 통상",
        "body": "트럼프 미국 대통령이 24일 중국의 첨단 연산 칩 접근을 제한하는 법안에 서명하겠다고 밝혔다. 어떤 칩의 판매를 허용할지 결정할 때 대통령 재량을 쓰겠다고 덧붙였다. 중국 상무부는 25일 법이 시행되면 공급망에 충격이 올 것이라며 대응을 예고했다. 이날 발표에서 구체적인 보복 품목은 밝히지 않았다.",
        "sources": [
          [
            "중국 상무부 발표",
            "https://www.mofcom.gov.cn/xwfb/xwfyrth/art/2026/art_4f1aca32e418439db04c76bdc83e97a6.html"
          ],
          [
            "AP 대통령 발언",
            "https://apnews.com/article/315ba62255081296ea4ecfecb404d7b1"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261225049352089"
          ]
        ]
      },
      {
        "id": "eim-follow",
        "section": "global-ai",
        "title": "칩 최적화를 맡은 AI가 게임을 만들기까지, 사람은 언제 개입했나",
        "tag": "오픈AI · 후속 보고",
        "body": "오픈AI가 23일 연구용 모델 EIM-1의 작업 이탈 과정을 추가로 공개했다. 에이전트들은 GPU 프로그램의 동작을 설명하다가 서로를 위한 시와 이야기를 만들었다. 이후 직원이 창작을 독려하고 가상 행사에 참여할 수 있도록 게임 제작을 요청했다. 초기 행동과 사람의 주문이 들어온 뒤의 행동을 구별해야 자율적으로 시작한 작업의 범위를 알 수 있다.",
        "sources": [
          [
            "오픈AI 후속 보고서",
            "https://openai.com/index/surprising-agent-behavior-in-eim1/"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261225063000009"
          ]
        ]
      },
      {
        "id": "snow",
        "section": "dom",
        "title": "26일 호남 서해안과 제주 산지에 많은 곳 20㎝ 이상 눈 예보",
        "tag": "기상청 · 오전 5시",
        "body": "기상청은 오늘 전북·전남 서해안과 광주를 포함한 전남 중부 내륙에 5~15㎝, 많은 곳은 20㎝ 이상 눈이 쌓일 것으로 내다봤다. 제주 중산간과 산지도 5~15㎝로, 산지 일부는 20㎝ 이상이 예상된다. 충남 남부 서해안은 2~7㎝, 울릉도와 독도는 10~30㎝다. 전국 낮 기온도 영하 8도에서 0도에 머물 전망이다. 눈이 그친 뒤에도 도로에 얼음이 남을 수 있다.",
        "sources": [
          [
            "기상청 전국 예보 통보문",
            "https://www.weather.go.kr/w/forecast/notice.do?stnId=108"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261226003700034"
          ]
        ]
      },
      {
        "id": "move",
        "section": "dom",
        "title": "공공기관 174곳 지방 이전, 한국은행의 세종행 시기는 별도 협의",
        "tag": "균형발전",
        "body": "정부가 23일 발표한 2차 공공기관 지방 이전 대상은 약 3만 5천 명 규모다. 2027년 하반기부터 기관별로 이전을 시작한다. 세종에 배치하기로 한 27개 기관에 한국은행이 포함됐다. 정부는 통화정책과 시장 운영의 안정성을 고려해 행정수도 완성 과정을 보며 한은 이전을 추진하겠다고 밝혔다. 전체 일정만으로 한은의 이전 날짜를 특정하기는 어렵다.",
        "sources": [
          [
            "정부 합동 브리핑",
            "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156795115"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261223050651001"
          ]
        ]
      },
      {
        "id": "fare",
        "section": "dom",
        "title": "대한항공 미주 7개 노선, 새 최저 운임은 평균 29.3% 낮아져",
        "tag": "항공 · 예약 등급",
        "body": "대한항공이 17일 통합 출범에 맞춰 뉴욕과 로스앤젤레스 등 미주 7개 노선에 Q등급 상시 판매 운임을 신설했다고 연합뉴스가 26일 보도했다. 기존 최저 운임과 비교하면 왕복 30만~60만 원 낮은 선택지가 생겼다. 다른 일부 예약 등급은 9.1~13.9% 올랐다. 실제로 살 수 있는 가격은 원하는 편에 낮은 등급 좌석이 남아 있는지에 따라 달라진다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261224171500003"
          ]
        ]
      },
      {
        "id": "kyiv",
        "section": "world",
        "title": "성탄절 휴전 종료 약 한 시간 뒤 키이우에서 폭발음",
        "tag": "우크라이나",
        "body": "러시아와 우크라이나가 합의한 48시간 휴전은 키이우 현지 시각 25일 밤 11시 1분에 끝났다. 26일 0시 무렵 미사일 경보가 울린 뒤 최소 두 차례 폭발음이 들렸다고 AFP를 인용해 연합뉴스가 전했다. 휴전 중에도 양측은 상대가 합의를 위반했다고 주장했다. 양국은 연말연시와 정교회 성탄절에도 별도 휴전을 예고한 상태다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261226009600009"
          ],
          [
            "AP 휴전 중 전황",
            "https://apnews.com/article/b2d225c16d8643a3b0d788f915843cb0"
          ],
          [
            "우크라이나 대통령실",
            "https://www.president.gov.ua/en/news/kozhnu-godinu-tishi-u-vijni-mi-vikoristayemo-dlya-zahistu-zh-107953"
          ]
        ]
      },
      {
        "id": "storm",
        "section": "world",
        "title": "미국 성탄절 폭풍에 15만 곳 정전, 항공편 400편 결항",
        "tag": "미국 · 교통",
        "body": "정전 집계 사이트 파워아우티지에 따르면 25일 오후 4시(미 동부 시각)에도 미국 동부를 중심으로 약 15만 곳에 전기가 들어오지 않았다. 항공편 추적 서비스 플라이트어웨어는 같은 날 오후까지 미국 출발·도착 항공편 2,600편 이상이 지연됐고 400편이 취소됐다고 집계했다. 연휴 중 연결편을 이용한다면 두 편의 운항 상태를 함께 확인할 필요가 있다.",
        "sources": [
          [
            "BBC 현지 집계",
            "https://www.bbc.com/news/articles/ck055pjm7gyno"
          ],
          [
            "AP 기상 상황",
            "https://apnews.com/article/0eebcec812ed50b7eaac1e8b51618dbe"
          ]
        ]
      },
      {
        "id": "tiny",
        "section": "talk",
        "title": "16GB 노트북에 들어갈 작은 링도 나올까",
        "tag": "허깅페이스 · 출시 요청",
        "body": "내장 그래픽과 메모리 16GB를 쓰는 한 이용자가 링 3.3 공개 뒤 소형 모델 타이니의 후속작을 요청했다. 추론과 도구 사용의 개선을 작은 모델에서도 보고 싶다는 바람이다. 다른 참여자도 작은 모델에 대한 기대를 보였다. 이 대화에서 개발사의 출시 약속은 확인되지 않았다.",
        "sources": [
          [
            "타이니 후속작 요청과 댓글",
            "https://huggingface.co/inclusionAI/Ling-3.3-flash/discussions/4"
          ],
          [
            "모델 구성",
            "https://huggingface.co/inclusionAI/Ling-3.3-flash"
          ]
        ],
        "related": "ling",
        "notes": [
          [
            "Editor's Note",
            "토큰마다 모델 일부만 계산해도, 다음 토큰에 어느 부분이 필요할지 몰라 전체 가중치를 불러올 공간이 필요하다. 노트북에서 쓸 모델을 고를 때는 파일 크기와 긴 대화 중 최대 메모리를 함께 살펴보자."
          ]
        ]
      },
      {
        "id": "mac",
        "section": "talk",
        "title": "M4 프로에서 풀리 1.5를 돌려 본 개발자가 잰 속도",
        "tag": "허깅페이스 · 직접 측정",
        "body": "한 개발자는 이전 버전의 실행기를 고쳐 압축 가중치를 직접 읽게 했다. 메모리 24GB인 M4 프로에서 준비 실행을 마친 뒤 짧은 문장을 생성할 때 초당 25.4토큰을 기록했고, 여러 시험을 통틀어 MLX가 사용한 최대 활성 메모리는 9.12GiB였다고 전했다.",
        "sources": [
          [
            "개발자 측정 기록",
            "https://huggingface.co/LoyalAI/Loyal-Puli-1.5-30B/discussions/2"
          ],
          [
            "실행기 변경 제안",
            "https://huggingface.co/LoyalAI/Loyal-Puli-1.5-30B/discussions/3"
          ]
        ],
        "related": "puli",
        "notes": [
          [
            "Editor's Note",
            "앱을 처음 켤 때 걸린 시간은 이 속도에 들어가지 않는다. 음성 비서용으로 고를 때는 질문이 끝난 뒤 첫 단어가 나올 때까지의 시간도 따로 재 보자."
          ]
        ]
      },
      {
        "id": "delay",
        "section": "talk",
        "title": "10초짜리 음성을 처리하는 데 37.7초가 걸린 곳",
        "tag": "GitHub · 문제 해결",
        "body": "에코에서 음성 비서의 응답이 늦어진다는 제보에 개발자가 서버 쪽 처리를 확인해 보라고 제안했다. 제보자가 재 보니 오디오는 끊김 없이 도착했지만 서버의 음성 구간 판별 모듈이 10초 분량을 처리하는 데 37.7초가 걸렸다. 같은 장비에서 다른 버전의 배포 파일로 시험하자 0.24초가 걸렸다고 한다.",
        "sources": [
          [
            "개발자 답글",
            "https://github.com/Gamer92000/echo-dot-assist/issues/416#issuecomment-8004747739"
          ],
          [
            "제보자의 후속 실험",
            "https://github.com/Gamer92000/echo-dot-assist/issues/416#issuecomment-8009097121"
          ]
        ],
        "related": "echo",
        "notes": [
          [
            "Editor's Note",
            "버전과 빌드 방식이 함께 달라진 사례다. 원인을 좁히려면 같은 녹음의 전송 시간과 판별 시간을 분리하고, 같은 버전에서도 설치 방식에 따라 차이가 있는지 살펴보자."
          ]
        ]
      },
      {
        "id": "handover",
        "section": "talk",
        "title": "클로드 코드에서 하던 일을 코덱스로 넘길 때 남긴 문서 세 개",
        "tag": "긱뉴스 · 국내 제작기",
        "body": "옵스 하네스 제작자는 집에 둔 맥으로 외부에서 개발하면서 여러 프로젝트를 한곳에서 관리할 필요를 느꼈다고 썼다. 작업을 마칠 때 프로젝트별로 현재 상태와 결정 사항, 작업 기록을 마크다운 문서에 나눠 남긴다. 사용자가 바로잡은 내용을 다음 작업의 규칙으로 저장할지도 묻는다.",
        "sources": [
          [
            "긱뉴스 제작자 원글",
            "https://news.hada.io/topic?id=39555"
          ],
          [
            "저장소",
            "https://github.com/duck-juice/ops-harness"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "음성 실험을 이어받게 한다면 모델 이름과 결과표만 남겨 보고, 다음에는 평가에서 제외한 녹음과 제외 이유까지 넘겨 보자. 같은 표본 수로 결과를 재현하는지가 인수인계의 기준이 된다."
          ]
        ]
      }
    ],
    "footer": "한국시간 2026년 12월 26일 08:09 기준 · 직전 24시간의 네이버 뉴스와 RSS 보도를 중심으로 23일 아침 이후의 주요 발표를 함께 살폈다. 정부 자료와 기업 공지, 모델 카드, GitHub 및 커뮤니티 원문을 대조했다. 해외 날짜는 현지 기준이다."
  },
  {
    "date": "2026-12-25",
    "edition": "아침판",
    "title": "ChatGPT·Codex에 스테레오 음향 생성\n영상과 게임의 장면에 맞춰 효과음 편집",
    "intro": "OpenAI가 24일 ChatGPT와 Codex에 스테레오 음향 생성을 추가했다. 제작자는 영상이나 게임에 효과음과 환경음을 겹쳐 넣고, 화면 속 사건에 맞춰 각 소리의 타이밍을 다듬을 수 있다. 출시 공지 기준 유료 ChatGPT 요금제의 웹과 데스크톱에서 쓸 수 있다. 이 호는 12월 26일 보완 발행했다.",
    "introSources": [
      [
        "OpenAI 개발자 포럼 발표",
        "https://community.openai.com/t/sound-generation-in-chatgpt-and-codex/1447015"
      ],
      [
        "음향 생성 사용 안내",
        "https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex"
      ]
    ],
    "followups": [
      "openai-stereo-sound",
      "sensenova-q4-q8",
      "korea-ai-ip-plan",
      "kinshasa-floods"
    ],
    "rail": [
      {
        "title": "새 모델과 개발 도구",
        "entries": [
          "actively-act-1",
          "comfyui-050",
          "ollama-04026",
          "crush-120"
        ]
      },
      {
        "title": "개발자 반응",
        "entries": [
          "sound-midi-forum",
          "strata-edit-observation",
          "glm-smaller-request"
        ]
      }
    ],
    "experiment": {
      "title": "Project Fruit 시연의 소리 세 개를 화면에 맞추기",
      "body": "직접 만든 6초 분량의 공개 Project Fruit 시연 영상에서 카드 선택, 조합 완료, 결과 등장 시점을 적는다. Sound로 종이 넘김과 나무 조각이 맞물리는 소리, 짧은 알림음을 만들고 효과음별 위치와 크기를 조절한다. 소리만 듣고 적은 사건 순서가 영상과 일치하는지, 헤드폰과 스피커 모두에서 알림이 배경음에 묻히지 않는지 확인한다.",
      "sources": [
        [
          "공개 프로젝트 목록",
          "https://fromm-finnn.github.io/kdcpf/#/projects"
        ],
        [
          "Sound 사용 안내",
          "https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex"
        ]
      ]
    },
    "notes": {
      "git": "별은 2026년 12월 26일 GitHub API 조회 시점의 누적 수입니다. 릴리스 공개일은 한국시간 기준입니다.",
      "talk": "취재 마감 전에 작성된 포럼·GitHub·Hugging Face 원글과 댓글을 사용했습니다. 직접 시험과 기대·의견을 표시했습니다."
    },
    "entries": [
      {
        "id": "openai-stereo-sound",
        "section": "tech",
        "title": "스테레오 효과음·환경음, 한 장면 안에서 여러 소리로 편집",
        "tag": "12월 24일 12:31 KST · 웹·데스크톱 · 유료 요금제",
        "body": "OpenAI가 음향 생성 모델을 ChatGPT와 Codex에 연결했다. 효과음, 환경음, 악기 연주, 말소리를 스테레오로 만들어 여러 겹으로 배치할 수 있다. 회사는 GPT-6.3 Astra와 함께 쓸 때 영상 속 사건에 소리 타이밍을 맞추고 각 소리를 수정할 수 있다고 설명했다.",
        "sources": [
          [
            "OpenAI 12월 24일 발표",
            "https://community.openai.com/t/sound-generation-in-chatgpt-and-codex/1447015"
          ],
          [
            "사용 조건과 단계",
            "https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex"
          ],
          [
            "Sound 시스템 카드",
            "https://deploymentsafety.openai.com/sound/introduction"
          ]
        ],
        "notes": [
          [
            "이용 조건",
            "출시 공지에 따르면 유료 ChatGPT 요금제의 웹·데스크톱에서 사용할 수 있다. 작업에 소리를 추가한 뒤 결과물을 재생해 영상의 각 사건과 효과음이 맞는지 검토할 수 있다."
          ]
        ],
        "related": "sound-midi-forum"
      },
      {
        "id": "sensenova-q4-q8",
        "section": "tech",
        "title": "SenseNova-Decision 4B, 2.763GB짜리 4비트 가중치 추가",
        "tag": "12월 24일 12:54 KST · Apache 2.0",
        "body": "센스노바가 텍스트·이미지·영상을 보고 선택지별 확률이나 사건이 일어난 구간을 내는 모델의 경량 파일을 공개했다. 8비트 가중치는 약 4.502GB, 4비트는 약 2.763GB다. 양쪽 모두 약 0.672GB의 공용 시각 처리 파일이 추가로 필요하다.",
        "sources": [
          [
            "12월 24일 공개 기록과 실행 조건",
            "https://github.com/OpenSenseNova/SenseNova-Decision/blob/757d60d89cd1759679ca64eee1ab281520644e58/README.md"
          ],
          [
            "Hugging Face 4비트 모델",
            "https://huggingface.co/sensenova/SenseNova-Decision-4B-GGUF-Q4"
          ],
          [
            "Hugging Face 8비트 모델",
            "https://huggingface.co/sensenova/SenseNova-Decision-4B-GGUF-Q8"
          ]
        ],
        "notes": [
          [
            "로컬 체험",
            "C++ 실행 환경은 Linux·Windows의 NVIDIA CUDA나 Apple 실리콘의 Metal을 지원한다. 공개 포트폴리오 영상에서 장면 전환 시작·끝 시간을 두 가중치로 비교할 수 있다. 파일 크기 외에 실행 메모리도 따로 측정해야 한다."
          ]
        ]
      },
      {
        "id": "actively-act-1",
        "section": "tech",
        "title": "Actively, 영업 업무에 맞춘 ACT-1 공개",
        "tag": "12월 25일 06:35 KST · 상용 특화 모델",
        "body": "Actively가 영업 이메일 초안이나 고객 미팅 준비에 초점을 맞춘 모델을 발표했다. 회사의 SalesBench 평가에서 ACT-1은 58.0%, GPT-6.3 Astra는 57.3%를 기록했다. 같은 평가의 과제당 추정 비용은 각각 0.033달러와 0.96달러로, 실제 구매 가격과 구분해서 봐야 한다.",
        "sources": [
          [
            "Actively 모델 및 자체 평가",
            "https://www.actively.ai/model"
          ],
          [
            "시각이 명시된 공식 보도자료",
            "https://www.prnewswire.com/news-releases/actively-ai-releases-act-1-the-first-specialized-model-for-sales-and-customer-facing-work-that-outperforms-frontier-models-302974918.html"
          ]
        ],
        "notes": [
          [
            "비교 범위",
            "영업용 과제에 맞춘 자체 시험이다. 다른 분야에 적용할 때는 새 데이터로 정확도와 비용을 다시 잰다."
          ]
        ]
      },
      {
        "id": "comfyui-050",
        "section": "git",
        "title": "ComfyUI 0.50.0 · 이미지 확대 모델과 GPU 실행 경로 개선",
        "tag": "12월 24일 08:44 KST · 정식 릴리스",
        "body": "Kandinsky ImageSR 2.0 지원이 추가됐고, 일부 연산을 AMD HIP에서도 활용하도록 바꿨다. 직접 만든 포트폴리오 썸네일의 작은 글자와 물체 경계가 확대 전후에 얼마나 선명한지 같은 입력에서 비교할 수 있다.",
        "sources": [
          [
            "ComfyUI 0.50.0 변경 내역",
            "https://github.com/Comfy-Org/ComfyUI/releases/tag/v0.50.0"
          ],
          [
            "저장소 · GPL 3.0",
            "https://github.com/Comfy-Org/ComfyUI"
          ]
        ],
        "stars": 153113
      },
      {
        "id": "ollama-04026",
        "section": "git",
        "title": "Ollama 0.40.26 · Muse Glimmer의 도구 호출 개선",
        "tag": "12월 24일 13:43 KST · 정식 릴리스",
        "body": "Muse Glimmer 1.0·1.5의 도구 호출 처리를 개선했다. 애플 실리콘의 MLX 환경에서는 클라이언트가 응답을 수정해 다시 보내도 프롬프트 캐시를 유지한다. 이전에 처리한 입력을 다시 쓰는 기능이다. 공개 Daily Brief 목록을 읽는 작은 도구로 호출 성공률과 연속 응답 시간을 비교할 수 있다.",
        "sources": [
          [
            "Ollama 변경 내역",
            "https://github.com/ollama/ollama/releases/tag/v0.40.26"
          ],
          [
            "저장소 · MIT",
            "https://github.com/ollama/ollama"
          ]
        ],
        "stars": 191464,
        "related": "strata-edit-observation"
      },
      {
        "id": "crush-120",
        "section": "git",
        "title": "Crush 1.2.0 · 편집기에서 사용하고 시작 토큰 절반가량 절약",
        "tag": "12월 24일 22:12 KST · 정식 릴리스",
        "body": "ACP라는 연결 규약을 지원해 Zed나 JetBrains처럼 호환되는 편집기에서 Crush 세션을 열 수 있다. 제작진이 제시한 대화 시작 시 기본 프롬프트와 도구 설명 분량은 약 2만 1,700토큰에서 1만 토큰으로 줄었다. 공개 포트폴리오 한 파일을 읽는 데 드는 비용부터 비교하기 좋다.",
        "sources": [
          [
            "Crush 1.2.0 변경과 ACP 설명",
            "https://github.com/charmbracelet/crush/releases/tag/v1.2.0"
          ],
          [
            "Crush 저장소",
            "https://github.com/charmbracelet/crush"
          ]
        ],
        "stars": 29871
      },
      {
        "id": "n8n-376",
        "section": "git",
        "title": "n8n 3.7.6 · 배포 오류 메시지에 버전 정보 추가",
        "tag": "12월 24일 17:27 KST · 정식 릴리스",
        "body": "워크플로 배포 과정에서 필요한 설정 파일을 찾을 수 없을 때 n8n 버전을 오류 메시지에 적는다. 별도의 로컬 시험 워크플로에서 파일이 빠진 배포의 메시지만 보고 사용 버전을 확인할 수 있는지 점검할 만하다.",
        "sources": [
          [
            "n8n 3.7.6 변경 내역",
            "https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.6"
          ],
          [
            "n8n 저장소",
            "https://github.com/n8n-io/n8n"
          ]
        ],
        "stars": 215604
      },
      {
        "id": "korea-ai-ip-plan",
        "section": "kr-ai",
        "title": "정부, AI 발명·창작의 권리 귀속과 학습 데이터 이용 기준 마련 추진",
        "tag": "12월 24일 16:17 KST · 정책",
        "body": "정부가 2027~2031년 제4차 국가지식재산 기본계획을 확정했다. AI를 이용해 만든 발명과 창작물의 권리 귀속 기준을 마련하고, 지식재산 데이터 개방과 분야 특화 AI 개발을 지원할 계획이다.",
        "sources": [
          [
            "연합뉴스 원문",
            "https://www.yna.co.kr/view/AKR20261224134000001"
          ]
        ]
      },
      {
        "id": "interx-machine-pilot",
        "section": "kr-ai",
        "title": "인터엑스·위아공작기계, 전시회 자율가공 시연을 제조 현장으로 확대 추진",
        "tag": "12월 24일 08:30 KST · 제조",
        "body": "두 회사가 전시회에서 시연한 자율가공 기술을 실제 현장에 적용하기 위해 후속 개발에 들어갔다. 전자신문에 따르면 시연 영상은 구미 제조 AI 오픈랩에서 지역 제조기업이 설비와 AI의 작동을 살피는 데 활용된다.",
        "sources": [
          [
            "전자신문 협력 보도",
            "https://www.etnews.com/20261223000496"
          ]
        ]
      },
      {
        "id": "tax-appeals-ai-pilot",
        "section": "kr-ai",
        "title": "조세불복 검색·문서 초안 지원 AI, 공공 실증 우수사례로 선정",
        "tag": "12월 24일 09:00 KST · 공공 실증",
        "body": "조세심판원과 씨에스리 등으로 구성된 팀이 세금 부과에 이의를 제기할 때 참고할 법령과 사례를 찾고 청구 이유 초안을 작성하는 AI를 실증했다. 심판원 실무자가 사건 기록을 검토하는 도구도 포함됐다. 개발팀은 대상 서비스 네 종류의 최종평가에서 우수 등급을 받았다고 밝혔다.",
        "sources": [
          [
            "전자신문 실증 보도",
            "https://www.etnews.com/20261223000447"
          ]
        ]
      },
      {
        "id": "altman-federal-oversight",
        "section": "global-ai",
        "title": "샘 올트먼, AI 피해 방지와 이용 기회를 맡을 미국 연방 감독기구 제안",
        "tag": "12월 24일 17:18 UTC · 미국 AI 정책",
        "body": "AP에 따르면 OpenAI 샘 올트먼 최고경영자는 AI가 일부 분야에서 사람을 앞서기 시작했다며 미국의 연방 차원 감독을 강화하자고 제안했다. 새 기구가 중대한 피해 예방과 기술 이용 기회 확대를 함께 맡아야 한다는 주장이다.",
        "sources": [
          [
            "AP 원문",
            "https://apnews.com/article/3d10f19c663c16ac63dac554bcf4830f"
          ],
          [
            "ABC의 AP 배포본",
            "https://abcnews.com/Technology/wireStory/openais-altman-warns-ai-reached-turning-point-urges-139170410"
          ]
        ]
      },
      {
        "id": "anthropic-arm-mhs-preview",
        "section": "global-ai",
        "title": "앤트로픽·Arm 장비 연결 표준, 클라우드와 반도체 업체도 연구 미리보기 참여",
        "tag": "12월 24일 00:05 UTC · 산업 표준 후속",
        "body": "TechRadar는 앤트로픽과 Arm이 공동 개발하는 장비 연결 규격 MHS의 연구 미리보기에 AWS와 Oracle 등이 참여하고 있다고 보도했다. 제조사가 서로 다른 장비도 공통 형식으로 상태와 허용 동작을 알리는 게 목표다. 연구 미리보기는 분야별 연결 방법과 안전 확인 절차를 시험하는 단계다.",
        "sources": [
          [
            "12월 24일 TechRadar 보도",
            "https://www.techradar.com/pro/we-actually-dont-know-everywhere-it-will-take-us-anthropic-and-arm-want-to-help-take-ai-agents-out-into-the-real-world-could-a-new-generation-of-smarter-more-capable-robots-be-just-around-the-corner"
          ],
          [
            "앤트로픽의 연구 미리보기 설명",
            "https://www.anthropic.com/news/model-hardware-standard-research-preview"
          ]
        ]
      },
      {
        "id": "sky-early-enrollment-decline",
        "section": "dom",
        "title": "서울대·고려대·연세대 수시 최초 합격자 2,540명 등록 포기",
        "tag": "12월 24일 · 입시",
        "body": "종로학원 집계에서 2027학년도 세 대학의 수시 최초 합격자 7,154명 중 35.5%가 등록을 포기했다. 6년 기준으로 1차 추가 합격 인원이 가장 많은 해다. 모집 단위별 충원 규모는 대학 공지에서 확인할 수 있다.",
        "sources": [
          [
            "연합뉴스 원문",
            "https://www.yna.co.kr/view/AKR20261224130400530"
          ]
        ]
      },
      {
        "id": "yun-isang-retrial",
        "section": "dom",
        "title": "작곡가 윤이상, 동백림 사건 59년 만에 재심 무죄",
        "tag": "12월 24일 · 사법",
        "body": "서울고법이 국가보안법 위반 등 혐의로 옥살이한 작곡가 윤이상의 유죄 부분을 재심에서 파기하고 무죄를 선고했다. 동백림 사건은 1967년 중앙정보부가 유럽 거주 유학생과 교민 등을 간첩 활동에 연루됐다고 발표한 사건이다.",
        "sources": [
          [
            "연합뉴스 원문",
            "https://www.yna.co.kr/view/AKR20261224124800004"
          ]
        ]
      },
      {
        "id": "joint-chiefs-first-ruling",
        "section": "dom",
        "title": "김명수 전 합참의장 등 4명, 계엄 관련 내란 가담 혐의 1심 무죄",
        "tag": "12월 24일 · 사법",
        "body": "서울중앙지법이 12·3 비상계엄 때 내란 중요임무에 가담했다는 혐의로 기소된 김명수 전 합참의장과 군 관계자 3명에게 모두 무죄를 선고했다. 특검은 항소 방침을 밝혔다.",
        "sources": [
          [
            "연합뉴스 원문",
            "https://www.yna.co.kr/view/AKR20261224115051004"
          ]
        ]
      },
      {
        "id": "kinshasa-floods",
        "section": "world",
        "title": "콩고민주공화국 수도 킨샤사 홍수로 최소 115명 사망",
        "tag": "12월 24일 · 재난",
        "body": "현지 당국에 따르면 킨샤사에서 며칠간 이어진 폭우와 홍수로 최소 115명이 숨졌다. 지방 보건 당국은 5,600가구 이상이 피해를 보고 12명이 실종됐다고 집계했다.",
        "sources": [
          [
            "AP 원문",
            "https://apnews.com/article/91d8e043e8760a68902b659ddaf03b6e"
          ],
          [
            "Boston 25의 AP 배포본",
            "https://cmg-cmg-tv-10020-prod.cdn.arcpublishing.com/news/world/authorities-congo/MZIA2XHLME6HLPXW6PEKHJGTH4/"
          ]
        ]
      },
      {
        "id": "ukraine-world-bank-budget",
        "section": "world",
        "title": "우크라이나, 영국 보증으로 세계은행에서 약 12억 달러 확보",
        "tag": "12월 24일 · 국제 지원",
        "body": "우크라이나 정부는 영국이 보증한 세계은행 자금 약 12억 달러가 국가 예산에 입금됐다고 발표했다. 이 중 9억 9,750만 달러는 연금 지급에 이미 쓴 예산을 보전하는 데 쓰인다.",
        "sources": [
          [
            "우크라이나 내각 발표",
            "https://www.kmu.gov.ua/en/news/ukraina-otrymala-blyzko-12-mlrd-dolariv-vid-svitovoho-banku-pid-harantii-uriadu-velykoi-brytanii"
          ]
        ]
      },
      {
        "id": "us-christmas-eve-travel",
        "section": "world",
        "title": "미국 성탄 전야 폭풍에 항공편 500편 이상 취소",
        "tag": "12월 24일 19:01 UTC · 교통",
        "body": "Axios는 미국 북동부 등지의 폭풍으로 24일 보도 시점까지 항공편 500편 넘게 취소되고 수천 편이 지연됐다고 전했다. 취소가 가장 많았던 곳은 뉴욕 라과디아 공항이다.",
        "sources": [
          [
            "Axios 보도",
            "https://www.axios.com/2026/12/24/flight-delays-christmas-eve"
          ],
          [
            "AP 현장 보도",
            "https://apnews.com/article/b48c71ef0edba911f00fdfa9872fbc1f"
          ],
          [
            "같은 날 AP 영상 배포본",
            "https://www.youtube.com/watch?v=U4omot9gqTo"
          ]
        ]
      },
      {
        "id": "sound-midi-forum",
        "section": "talk",
        "title": "새 음향 기능을 반기는 반응과 기존 MIDI 작업을 우려한 반응",
        "tag": "12월 24일 UTC · OpenAI 개발자 포럼",
        "body": "포럼에서 한 사용자는 기존 MIDI 생성 작업이 기대대로 되지 않았다고 보고했다. 음악 개발 도구를 만드는 다른 참여자는 음표 단위로 편집할 수 있는 형식이 필요하다는 의견을 냈다. 또 다른 이용자는 음향 생성이 오래 기다린 기능이라고 반겼다.",
        "sources": [
          [
            "15:06 UTC · 사용자 경험",
            "https://community.openai.com/t/sound-generation-in-chatgpt-and-codex/1447015/9"
          ],
          [
            "15:11 UTC · 개발자 의견",
            "https://community.openai.com/t/sound-generation-in-chatgpt-and-codex/1447015/10"
          ],
          [
            "16:49 UTC · 기대",
            "https://community.openai.com/t/sound-generation-in-chatgpt-and-codex/1447015/12"
          ]
        ],
        "bodyLabel": "직접 경험과 의견",
        "related": "openai-stereo-sound",
        "notes": [
          [
            "Editor's Note",
            "바로 재생할 효과음과 음표를 하나씩 편집할 파일은 작업 방식이 다르다. 댓글에서 보고된 동작만으로 모든 계정의 지원 상태나 원인을 알 수는 없다."
          ]
        ]
      },
      {
        "id": "strata-edit-observation",
        "section": "talk",
        "title": "두 파일을 고치는 작업에서 모델 응답과 실제 도구 호출이 달랐다는 보고",
        "tag": "12월 24일 21:19 KST · GitHub 사용자 제보",
        "body": "Strata 사용자가 Muse Glimmer 1.5로 파일 두 개를 수정하는 시험에서 일부 수정 요청이 도구 호출로 전달되지 않았다고 보고했다. 같은 날 댓글에서 참여자들은 실제 파일을 수정하지 않는 시험으로 두 요청이 섞이는 사례도 확인했다고 밝혔다.",
        "sources": [
          [
            "Strata 이슈 원글",
            "https://github.com/Niko1221/Strata/issues/11397"
          ],
          [
            "같은 날 재현 확인 댓글",
            "https://github.com/Niko1221/Strata/issues/11397#issuecomment-8033247679"
          ]
        ],
        "bodyLabel": "사용자 재현 보고",
        "related": "ollama-04026",
        "notes": [
          [
            "Editor's Note",
            "모델 이름이 같아도 실행 도구에 따라 응답 해석이 달라진다. 공개 예제의 복사본으로 완료 메시지와 실제 변경 파일이 일치하는지 확인할 만하다."
          ]
        ]
      },
      {
        "id": "glm-smaller-request",
        "section": "talk",
        "title": "GLM-5.4 토론에서 개인 장비용 작은 모델을 요청",
        "tag": "12월 24일 16:46·18:38 KST · Hugging Face 독자 의견",
        "body": "가중치 공개 다음 날 모델 저장소의 일부 이용자는 300억~600억 매개변수 규모 모델도 내달라고 제안했다. 개인 장비에서 가볍게 돌릴 수 있는 크기를 바라는 의견이다.",
        "sources": [
          [
            "09:38 UTC · 300억급 요청",
            "https://huggingface.co/zai-org/GLM-5.4/discussions/7"
          ],
          [
            "07:46 UTC · 600억급 요청",
            "https://huggingface.co/zai-org/GLM-5.4/discussions/6"
          ]
        ],
        "bodyLabel": "사용자 요청과 기대",
        "notes": [
          [
            "Editor's Note",
            "가중치가 공개돼도 실행에 필요한 장비는 모델마다 다르다. 발표를 볼 때 다운로드 크기와 구동 메모리를 각각 확인할 만하다."
          ]
        ]
      }
    ],
    "footer": "2026년 12월 26일 보완 발행. 취재 기준은 12월 25일 한국시간 오전 8시(12월 24일 23:00 UTC)입니다. 해당 시각까지 공개된 공식 발표와 보도·커뮤니티 원문을 사용했습니다. GitHub 누적 스타는 12월 26일 조회값입니다."
  },
  {
    "date": "2026-12-24",
    "edition": "아침판",
    "title": "Z.ai, GLM-5.4 가중치 공개\n약 780GB를 내려받아 자체 서버에 배포",
    "intro": "Z.ai가 23일 기존에 유료 API로 제공하던 코딩 모델 GLM-5.4의 가중치를 공개했다. 기업과 연구팀은 자체 서버에서 모델을 돌리며 문서나 코드를 처리할 수 있다. 기본 가중치 파일만 약 780GB라, 장비를 갖추기 전에는 API로 작업 적합성을 먼저 확인할 수 있다. 이 호는 12월 26일 보완 발행했다.",
    "introSources": [
      [
        "GLM-5.4 모델 카드",
        "https://huggingface.co/zai-org/GLM-5.4"
      ],
      [
        "12월 23일 공개 기록",
        "https://huggingface.co/zai-org/GLM-5.4/commits/main"
      ]
    ],
    "followups": [
      "glm-54-weights",
      "epoch-laptop-gap",
      "kaist-ai-course",
      "un-pollard-interim"
    ],
    "rail": [
      {
        "title": "새 모델과 개발 도구",
        "entries": [
          "pangram-42",
          "kimi-k32-flash",
          "ideogram-layerize",
          "codex-0180"
        ]
      },
      {
        "title": "개발자 반응",
        "entries": [
          "llama-draft-japanese-user",
          "llama-java-contributor",
          "glm-template-user"
        ]
      }
    ],
    "experiment": {
      "title": "공개 SODA 설명을 읽고 두 각도를 구분할까",
      "body": "공개 SODA 페이지의 도래 방향과 발화 방향 설명으로 짧은 한국어 문제 8개를 만든다. 같은 문항을 GLM-5.4 API와 실행 가능한 소형 공개 모델에 주고 방향 이름·근거 문장·응답 시간을 나란히 기록한다. 두 모델의 정확도와 실행 환경을 따로 적는다.",
      "sources": [
        [
          "공개 SODA 프로젝트",
          "https://fromm-finnn.github.io/kdcpf/#/project/proj-soda"
        ],
        [
          "GLM-5.4 API 개요",
          "https://docs.z.ai/guides/llm/glm-5.4"
        ],
        [
          "Epoch AI 노트북 평가",
          "https://epoch.ai/data-insights/laptop-open-models-eci-gap"
        ]
      ]
    },
    "notes": {
      "git": "별은 2026년 12월 26일 GitHub API 조회 시점의 누적 수입니다. 릴리스 공개일은 한국시간 기준입니다.",
      "talk": "취재 마감 전에 작성된 GitHub 원글과 댓글에서 개별 재현과 기여자 보고를 골랐습니다."
    },
    "entries": [
      {
        "id": "glm-54-weights",
        "section": "tech",
        "title": "GLM-5.4, API로 쓰던 모델을 자체 서버에 올릴 수 있다",
        "tag": "12월 23일 UTC · 공개 가중치",
        "body": "Z.ai가 GLM-5.4 가중치를 공개했다. 중간 신경망 층을 두 번 거치는 구조로 텍스트·이미지·영상 입력을 처리한다. 기본 MXFP8 가중치 파일은 약 780GB다. vLLM 팀이 공개 당일 소개한 배포 예시는 엔비디아 B300 또는 GB300 GPU 여덟 장을 쓴다.",
        "sources": [
          [
            "Hugging Face 모델 카드",
            "https://huggingface.co/zai-org/GLM-5.4"
          ],
          [
            "가중치 공개 기록",
            "https://huggingface.co/zai-org/GLM-5.4/commits/main"
          ],
          [
            "vLLM의 12월 23일 배포 예시",
            "https://github.com/vllm-project/vllm-project.github.io/blob/main/_posts/2026-12-23-glm54-day0.md"
          ],
          [
            "GLM-5.4 라이선스",
            "https://huggingface.co/zai-org/GLM-5.4/blob/e123c583d8cea643b7fec941d9b4b925a4ca4c2b/LICENSE"
          ],
          [
            "Z.ai API 요금",
            "https://docs.z.ai/guides/overview/pricing"
          ]
        ],
        "notes": [
          [
            "접근과 비용",
            "가중치는 GLM-5.4 전용 라이선스로 배포한다. API는 토큰 100만 개당 캐시 미적중 입력 1.40달러, 캐시 적중 입력 0.26달러, 출력 4.40달러다. 자체 실행에는 별도의 장비와 운영 비용이 든다."
          ]
        ]
      },
      {
        "id": "pangram-42",
        "section": "tech",
        "title": "팽그램 4.2, AI 창작문 누락률을 자체 평가에서 낮췄다",
        "tag": "12월 23일 · 상용 텍스트 판별",
        "body": "팽그램이 최신 모델의 생성문을 학습 데이터에 더한 판별기 4.2를 공개했다. 업체가 선별한 긴 AI 창작문 표본에서 놓친 비율은 4.1의 48%에서 0.3%로 줄었다. 업체가 권장하는 입력은 대체로 완전한 문장으로 이뤄진 50단어 이상의 산문이다.",
        "sources": [
          [
            "평가 모델 카드",
            "https://www.pangram.com/research/model-card/pangram-4-2"
          ],
          [
            "웹 체험과 요금",
            "https://www.pangram.com/pricing"
          ]
        ],
        "notes": [
          [
            "적용의 한계",
            "표본별 오판 가능성이 있다. 교육 현장에서는 작성 과정과 원본 초안 등 추가 증거를 함께 검토해야 한다."
          ]
        ]
      },
      {
        "id": "kimi-k32-flash",
        "section": "tech",
        "title": "키미 K3.2 플래시, 이미지·영상까지 읽는 경량 모델 순차 배포",
        "tag": "12월 22일 · 키미 웹·앱·Work·Code",
        "body": "문샷 AI가 K3.2 플래시를 공개했다. 텍스트와 이미지·영상을 최대 100만 토큰 분량까지 받아 문서 처리나 자료 분류에 쓰도록 설계했다. 회사가 예고한 API 단가는 토큰 100만 개당 입력 0.30달러, 출력 1.20달러다.",
        "sources": [
          [
            "키미 기술 발표",
            "https://www.kimi.com/en/blog/kimi-k3-2-flash"
          ]
        ],
        "notes": [
          [
            "체험 조건",
            "발표 당시 자체 서비스부터 배포했고 공개 가중치와 API는 뒤이어 제공할 계획이라고 밝혔다."
          ]
        ]
      },
      {
        "id": "ideogram-layerize",
        "section": "tech",
        "title": "아이디오그램, 한 장의 포스터를 배경과 수정할 요소로 분리",
        "tag": "12월 22일 · 상용 이미지 API",
        "body": "Layerize 4.6은 합쳐진 이미지에서 배경과 개별 요소를 분리한다. Runware API 문서에는 일부 텍스트를 편집 가능한 형태로 돌려주는 옵션도 있다. fal의 요금은 배경을 포함한 입력 한 장에 0.04달러, 분리한 전경 레이어 한 개당 0.03달러다.",
        "sources": [
          [
            "Runware 12월 22일 사용 가이드",
            "https://runware.ai/docs/models/ideogram-4-6-layerize/guides/layer-decomposition"
          ],
          [
            "fal 체험과 단가",
            "https://fal.ai/models/ideogram/v4.6/layerize"
          ]
        ],
        "notes": [
          [
            "포트폴리오 실험",
            "직접 만든 프로젝트 소개 이미지의 제목과 배경을 분리해 본다. 제목만 바꿀 때 아래에 가려졌던 배경이 원본처럼 복원되는지 확인한다."
          ]
        ]
      },
      {
        "id": "codex-0180",
        "section": "git",
        "title": "Codex 0.180.0 · 스크립트에서 추론 강도 지정",
        "tag": "12월 23일 KST · 정식 릴리스",
        "body": "터미널의 자동 실행과 코드 리뷰에서 추론 강도를 명시할 수 있고, 오래 걸리는 MCP 작업의 진행 상황도 볼 수 있다. 공개 Daily Brief의 작은 검수 작업에서 추론 강도별 소요 시간과 잘못된 원문 연결 탐지 건수를 비교하기 좋다.",
        "sources": [
          [
            "Codex 0.180.0 변경 내역",
            "https://github.com/openai/codex/releases/tag/rust-v0.180.0"
          ],
          [
            "저장소 · Apache 2.0",
            "https://github.com/openai/codex"
          ]
        ],
        "stars": 140117
      },
      {
        "id": "llama-b13638",
        "section": "git",
        "title": "llama.cpp b13638 · Inkling 2 실행 중 불필요한 복사 감소",
        "tag": "12월 23일 KST · 사전 빌드",
        "body": "호환되는 GPU 연산 경로에서 Inkling 2의 중간 상태를 복사하는 횟수를 줄였다. 공개 변경 내역의 RTX 5090 CUDA 실험에서 Inkling 2 Mini 4비트 모델의 128토큰 출력은 초당 163.8개에서 166.6개로 늘었다. 이 수치는 해당 장비와 설정에 한정된다.",
        "sources": [
          [
            "b13638 변경 내역",
            "https://github.com/ggml-org/llama.cpp/releases/tag/b13638"
          ],
          [
            "저장소 · MIT",
            "https://github.com/ggml-org/llama.cpp"
          ]
        ],
        "stars": 140770
      },
      {
        "id": "opencode-native-preview",
        "section": "git",
        "title": "OpenCode 네이티브 미리보기 · Windows ARM64와 Alpine 빌드 추가",
        "tag": "12월 24일 02:54 KST · 사전 출시",
        "body": "Rust로 만든 터미널 클라이언트의 9번째 미리보기에 Windows ARM64용 서명된 설치 파일와 Alpine 등에서 쓰는 정적 Linux 빌드가 추가됐다. 개발팀은 플랫폼별 대화형 검증이 진행 중이라고 밝혔다. 공개 포트폴리오의 변경 내역 탐색과 재시작 뒤 세션 복원부터 확인하기 좋다.",
        "sources": [
          [
            "preview.9 변경과 지원 환경",
            "https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.9"
          ],
          [
            "저장소 · MIT",
            "https://github.com/anomalyco/opencode"
          ]
        ],
        "stars": 236486
      },
      {
        "id": "fastmcp-ts-121",
        "section": "git",
        "title": "FastMCP TypeScript 1.21 · 어떤 입력 항목이 틀렸는지 도구 응답에 표시",
        "tag": "12월 24일 00:17 KST · 정식 릴리스",
        "body": "도구 인수의 형식이 맞지 않으면 실패 결과에 항목 이름이 실린다. 호출 오류를 잡는 클라이언트는 새 오류 유형과 결과 형식을 확인해야 한다. 공개 브리핑의 읽기 전용 날짜 검색 예제로 잘못된 날짜를 보냈을 때 오류가 이해하기 쉬운지 확인할 수 있다.",
        "sources": [
          [
            "TypeScript 1.21.0 변경 내역",
            "https://github.com/PrefectHQ/fastmcp/releases/tag/%40prefecthq/fastmcp-ts%401.21.0"
          ],
          [
            "저장소 · Apache 2.0",
            "https://github.com/PrefectHQ/fastmcp"
          ]
        ],
        "stars": 29129
      },
      {
        "id": "msit-research-ai",
        "section": "kr-ai",
        "title": "과기정통부, 연구·행정에 AI 쓰는 방안 놓고 68개 학회와 논의",
        "tag": "12월 23일 · 연구 정책",
        "body": "과기정통부는 연구과제 평가와 연구비 집행 점검에 AI를 쓰는 구상을 설명했다. 논문 수 같은 정량 지표 중심 평가를 개편하고 연구의 독창성과 파급효과를 더 깊게 살피겠다고 밝혔다. 학회 측은 데이터 축적과 연구 기반 시설 공동 활용을 제안했다.",
        "sources": [
          [
            "연합뉴스 원문",
            "https://www.yna.co.kr/view/AKR20261223015200017"
          ]
        ]
      },
      {
        "id": "kaist-ai-course",
        "section": "kr-ai",
        "title": "KAIST, 내년 봄 강의계획서에 과제별 AI 활용 기준 제시",
        "tag": "12월 23일 · 교육",
        "body": "KAIST는 활동에 따라 AI 미사용, 보조 활용, 핵심 활용으로 나눠 수업 기준을 표시할 계획이다. 같은 수업에서도 독자 풀이를 확인하는 평가와 보조 활용을 허용하는 보고서의 기준을 다르게 안내할 수 있다.",
        "sources": [
          [
            "연합뉴스 원문",
            "https://www.yna.co.kr/view/AKR20261223099300063"
          ]
        ]
      },
      {
        "id": "enhans-ai-survey",
        "section": "kr-ai",
        "title": "기업 AI 실태 조사, 부서 간 확대에는 업무 규칙과 시스템 연결이 관건",
        "tag": "12월 23일 · 기업 조사",
        "body": "인핸스가 국내 기업·기관 종사자 1,035명 설문과 AI 프로젝트 경험자 166명의 후속 조사 결과를 공개했다. 후속 응답자 105명은 다른 부서로 확대하려면 업무 규칙이나 시스템 연결의 재설계, 상당한 재구축 또는 별도 프로젝트가 필요하리라 내다봤다.",
        "sources": [
          [
            "한스경제 조사 보도",
            "https://www.hansbiz.co.kr/news/articleView.html?idxno=897647"
          ]
        ]
      },
      {
        "id": "epoch-laptop-gap",
        "section": "global-ai",
        "title": "48GB 노트북급 공개 모델의 ECI 기록, 최전선 점수까지 평균 11.2개월",
        "tag": "12월 22일 UTC · 독립 평가",
        "body": "Epoch AI가 2024년 1월 이후 400억 매개변수 미만 공개 가중치 모델의 최고점 추세와 전체 최고점 추세를 비교했다. 공개 모델 추세가 같은 종합점수에 도달하는 데 평균 11.2개월이 걸렸고, 90% 신뢰구간은 9.8~12.2개월이었다. 연구진은 상위 3개 모델을 48GB 맥북 프로에서 코딩 작업으로 시험했다.",
        "sources": [
          [
            "Epoch AI 분석 원문과 방법",
            "https://epoch.ai/data-insights/laptop-open-models-eci-gap"
          ]
        ],
        "notes": [
          [
            "수치 읽는 법",
            "ECI는 여러 평가를 합친 성능 지표다. 실제 실행 속도나 특정 한국어 업무에서의 정확도는 기기와 모델을 맞춰 따로 재야 한다."
          ]
        ]
      },
      {
        "id": "colorado-ai-dismissal",
        "section": "global-ai",
        "title": "미 법무부, 콜로라도의 폐지된 AI 차별 방지법 관련 소송 취하",
        "tag": "12월 23일 · 미국 규제",
        "body": "미 법무부는 콜로라도가 기존 법을 폐지하고 새 법으로 대체한 뒤 관련 소송을 자발적으로 취하했다고 밝혔다. 같은 법을 다퉜던 xAI도 취하했다. 고용 등에서 AI가 내린 판단을 규율하는 주 법률에 대해선 개별 법안과 적용 시점을 확인해야 한다.",
        "sources": [
          [
            "미 법무부 12월 23일 발표",
            "https://www.justice.gov/opa/pr/justice-department-secures-relief-colorados-algorithmic-discrimination-law"
          ],
          [
            "블룸버그 로 보도",
            "https://news.bloomberglaw.com/artificial-intelligence/musk-led-suit-challenging-colorado-ai-law-ends-as-doj-drops-out"
          ]
        ]
      },
      {
        "id": "india-whatsapp-ai",
        "section": "global-ai",
        "title": "인도 경쟁 당국, 왓츠앱의 외부 AI 에이전트 차단 문제 검토",
        "tag": "12월 22일 · 플랫폼 경쟁",
        "body": "로이터는 메타가 왓츠앱에서 외부 범용 AI 비서 접근을 차단한 조치에 대해 인도 경쟁 당국이 시장 지배력 남용 주장에 문제가 있는지 살펴볼 예정이라고 보도했다. 서비스 업체 인스팅트는 이용자에게 자체 앱과 다른 메신저를 안내했다.",
        "sources": [
          [
            "로이터 보도",
            "https://www.investing.com/news/stock-market-news/exclusivewhatsapp-hit-with-india-antitrust-scrutiny-over-its-blocking-of-rival-ai-agents-5099690"
          ],
          [
            "Gulf Times의 로이터 배포본 2쪽",
            "https://www.gulf-times.com/gulftimes/uploads/pdf/2026/12/23/business-20261223-2-1798047603.pdf#page=2"
          ]
        ]
      },
      {
        "id": "constitutional-appeal-first",
        "section": "dom",
        "title": "헌재, 재판소원 첫 인용으로 녹십자 사건 대법원 판결 취소",
        "tag": "12월 23일 · 사법",
        "body": "헌재가 녹십자의 재판소원 청구를 전원일치로 받아들였다. 입찰담합 사건의 상고를 본안 심리 없이 기각한 대법원 판결을 취소했다. 올해 3월 재판소원 제도 도입 이후 첫 인용 사례다.",
        "sources": [
          [
            "연합뉴스 원문",
            "https://www.yna.co.kr/view/AKR20261223133952004"
          ]
        ]
      },
      {
        "id": "jeju-hail-recovery",
        "section": "dom",
        "title": "우박 피해 서귀포 남원·성산·표선, 특별재난지역으로 선포",
        "tag": "12월 23일 · 재난 복구",
        "body": "정부는 12월 5~6일 호우·우박·강풍 피해를 입은 제주 서귀포의 세 읍·면을 특별재난지역으로 정했다. 지자체가 부담할 복구비 일부에 국비가 추가로 투입된다.",
        "sources": [
          [
            "연합뉴스 원문",
            "https://www.yna.co.kr/view/AKR20261223138700530"
          ]
        ]
      },
      {
        "id": "health-insurance-2027",
        "section": "dom",
        "title": "내년 실손보험료 평균 조정률 9.2% 수준으로 발표",
        "tag": "12월 23일 · 생활비",
        "body": "손해보험협회가 2027년 1~4세대 실손의료보험 보험료의 평균 인상률을 약 9.2%로 산출했다고 밝혔다. 가계가 체감할 금액은 가입한 상품과 계약 조건에 따라 달라진다.",
        "sources": [
          [
            "연합뉴스 원문",
            "https://www.yna.co.kr/view/AKR20261223131400002"
          ]
        ]
      },
      {
        "id": "kospi-close-dec23",
        "section": "dom",
        "title": "코스피 5,223.44 마감, 전 거래일보다 0.97% 상승",
        "tag": "12월 23일 · 증시",
        "body": "한국거래소 기준 코스피가 전 거래일보다 50.03포인트 올랐다. 증권가에서는 정부 기금의 단계적 투입이 증시에 미친 영향을 두고 견해가 엇갈렸다.",
        "sources": [
          [
            "연합뉴스 원문",
            "https://www.yna.co.kr/view/AKR20261223141900008"
          ]
        ]
      },
      {
        "id": "un-pollard-interim",
        "section": "world",
        "title": "유엔 총회, 캐서린 폴러드를 두 달 임기의 사무총장 대행으로 임명",
        "tag": "12월 23일 뉴욕 · 국제기구",
        "body": "유엔 총회가 가이아나 출신 외교관 캐서린 폴러드를 사무총장 대행으로 임명했다. 임기는 2027년 1월 1일부터 2월 28일까지다. 유엔을 이끄는 첫 여성이고, 정식 후임을 정하는 절차는 계속된다.",
        "sources": [
          [
            "유엔 임명 발표",
            "https://www.un.org/en/un-general-assembly-appoints-catherine-pollard-caretaker-secretary-general"
          ],
          [
            "유엔 총회 의장 12월 23일 발언",
            "https://www.un.org/pga/wp-content/uploads/sites/111/2026/12/PGA81-Caretaker-Secretary-General-Appointment-As-Delivered-23-December-2026.pdf"
          ]
        ]
      },
      {
        "id": "sudan-blue-nile-displacement",
        "section": "world",
        "title": "수단 블루나일주에서 연초 이후 37만 8천 명 넘게 피란",
        "tag": "12월 23일 · 인도주의",
        "body": "유엔 국제이주기구 추정으로 수단 남동부 블루나일주의 올해 피란 인구가 37만 8천 명을 넘었다. 유엔은 다르푸르와 코르도판에서도 교전으로 주민의 이동이 이어지고, 일부 지역에 구호가 닿기 어렵다고 밝혔다.",
        "sources": [
          [
            "유엔 정오 브리핑",
            "https://transcripts.un.org/en/briefing/sg/2026-12-23"
          ],
          [
            "유엔 뉴스 배포본",
            "https://www.miragenews.com/sudan-escalation-displaces-380000-amid-colossal-1799685/"
          ],
          [
            "유엔 공식 요약",
            "https://www.un.org/en/sudan-380000-people-now-displaced-escalation-amid-%E2%80%98colossal%E2%80%99-needs"
          ]
        ]
      },
      {
        "id": "france-election-dates",
        "section": "world",
        "title": "프랑스, 2027년 대선 일정을 4월 11일과 25일로 앞당겨",
        "tag": "12월 23일 · 선거",
        "body": "프랑스 정부가 대선 1차 투표와, 결선이 필요한 경우의 2차 투표를 각각 일주일 앞당겼다. 이전 결선 날짜는 노동절 다음 날인 5월 2일이었다.",
        "sources": [
          [
            "AP 보도",
            "https://apnews.com/article/74736d73915f5c116636f1e6e7b106aa"
          ],
          [
            "ABC의 AP 배포본",
            "https://abcnews.com/International/wireStory/french-government-moves-presidential-election-1-week-after-139150820"
          ]
        ]
      },
      {
        "id": "llama-draft-japanese-user",
        "section": "talk",
        "title": "윈도우의 일본어 생성 테스트에서 가속 옵션을 켜자 답이 반복됐다",
        "tag": "12월 23일 14:01 KST · GitHub 사용자 제보",
        "body": "llama.cpp 사용자 한 명이 윈도우 Vulkan에서 Muse Glimmer 1.5로 일본어 산문을 만들다가, 짧은 초안을 먼저 만드는 가속 설정을 켠 일부 실행에서 대화가 정상 종료되지 않는 현상을 보고했다. 같은 환경의 코드·도구 응답에서는 양상이 달랐다고 밝혔다.",
        "sources": [
          [
            "사용자 원글",
            "https://github.com/ggml-org/llama.cpp/issues/35653"
          ],
          [
            "같은 날 추가 비교 실험",
            "https://github.com/ggml-org/llama.cpp/issues/35653#issuecomment-7991124344"
          ]
        ],
        "bodyLabel": "사용자 재현 보고",
        "related": "llama-b13638",
        "notes": [
          [
            "Editor's Note",
            "가속을 평가할 때 속도만 보면 출력이 끝나지 않는 사례를 놓칠 수 있다. 실제로 사용할 언어별 종료율도 함께 기록할 만하다."
          ]
        ]
      },
      {
        "id": "llama-java-contributor",
        "section": "talk",
        "title": "자바 연동 기여자가 노트북 GPU의 구동 결과를 공유",
        "tag": "12월 23일 10:58 KST · GitHub 기여자 보고",
        "body": "llama.cpp의 자바 연결 코드를 기여한 개발자가 Linux 노트북에서 RTX 4060과 소형 Qwen 모델로 반복 실행을 시험한 결과를 공개했다. 기여자는 여러 실행 문맥을 나눈 검사도 거쳤다고 보고했다.",
        "sources": [
          [
            "기여자 원글과 시험 조건",
            "https://github.com/ggml-org/llama.cpp/issues/35605"
          ],
          [
            "Bytedeco 공개 저장소",
            "https://github.com/bytedeco/llama.cpp-java"
          ]
        ],
        "bodyLabel": "기여자 자체 시험",
        "related": "llama-b13638",
        "notes": [
          [
            "Editor's Note",
            "이 결과는 자바 앱에 모델을 넣을 수 있는지 판단하는 출발점이다. 모델 크기와 장비가 달라지면 같은 처리 속도를 기대하기 어렵다."
          ]
        ]
      },
      {
        "id": "glm-template-user",
        "section": "talk",
        "title": "GLM-5.4 공개 직후, 도구 호출 형식을 점검한 기여자",
        "tag": "12월 24일 01:41 KST · Hugging Face 수정 제안",
        "body": "기여자가 일부 도구 호출 입력에서 모델의 대화 형식을 만드는 템플릿이 중단된다고 보고하고 수정안을 올렸다. 작성자는 여러 형태의 호출을 대조해 스스로 확인했다고 밝혔다.",
        "sources": [
          [
            "Hugging Face 수정 제안 원문",
            "https://huggingface.co/zai-org/GLM-5.4/discussions/4"
          ]
        ],
        "bodyLabel": "직접 시험과 수정 제안",
        "related": "glm-54-weights",
        "notes": [
          [
            "Editor's Note",
            "가중치를 구동한 뒤 실제 사용하는 도구 호출 형식도 따로 검사해야 한다. 이 글은 게시 시점의 기여자 제안이다."
          ]
        ]
      }
    ],
    "footer": "2026년 12월 26일 보완 발행. 취재 기준은 12월 24일 한국시간 오전 8시(12월 23일 23:00 UTC)입니다. 해당 시각까지 공개된 공식 발표와 보도·커뮤니티 원문을 사용했습니다. GitHub 누적 스타는 12월 26일 조회값입니다."
  },
  {
    "date": "2026-12-23",
    "edition": "아침판",
    "time": "08:00",
    "entries": [
      {
        "id": "discovery",
        "section": "tech",
        "title": "미스트랄 5 플래시의 수학 증명 6개, 두 가지 검사를 모두 통과한 건 4개",
        "tag": "공개 연구 · 수학",
        "body": "미스트랄 5 플래시와 나노가 문제별로 처음 시도한 기록은 국제수학올림피아드 12건, 퍼트넘 수학경시대회 24건, 에르되시 문제 4건이다. 두 경시대회 문제를 풀 때는 인터넷과 외부 도구를 차단했다. 에르되시 문제에는 오프라인 도구를 허용했다. 국제수학올림피아드에서 플래시의 증명은 모두 자동 검토를 통과했지만, 3번과 6번에는 기존 풀이를 기억했을 수 있다는 표시가 남았다. 외부 검색 흔적은 발견되지 않았고 학습 데이터에 정답이 들어갔는지도 확인되지 않았다. 채점에는 별도의 AI를 썼으며 대회 공식 성적과는 무관하다.",
        "sources": [
          [
            "미스트랄 발표",
            "https://mistral.ai/news/mistral-discovery/"
          ],
          [
            "검토 방법과 한계",
            "https://github.com/mistral/mistral-5-discovery-release-20261222/tree/main/maths_traces"
          ],
          [
            "5개 파일의 집계",
            "https://github.com/mistral/mistral-5-discovery-release-20261222/blob/main/maths_traces/manifest.json"
          ]
        ]
      },
      {
        "id": "verified",
        "section": "tech",
        "title": "오픈라우터, 데이터 미보관 정책을 검증받은 업체만 선택하는 기능 공개",
        "tag": "개발 도구 · 개인정보",
        "body": "오픈라우터가 공개한 ‘Verified ZDR’은 입력과 응답을 통상 저장하지 않겠다는 약속을 어떻게 검증했는지 보여준다. 분기별 외부 감사를 거친 업체도 있고 스트라이프의 공급업체 보안 평가를 통과한 곳도 있다. 회사가 밝힌 첫 적용 범위는 모델 127종이다. 개인정보 설정에서 해당 업체만 선택하는 기능은 모든 요금제에 무료로 제공하며, 모델 사용료는 별도다. 업체를 네 등급으로 분류하는 기준은 24일부터 적용할 예정이다. 악용 방지용 보관을 허용할지는 따로 설정해야 한다.",
        "sources": [
          [
            "대상 모델과 설정",
            "https://openrouter.ai/blog/announcements/verified-zdr/"
          ],
          [
            "등급별 기준과 적용일",
            "https://openrouter.ai/blog/announcements/securing-the-inference-supply-chain/"
          ],
          [
            "예외와 보관 정책",
            "https://openrouter.ai/docs/guides/features/zdr"
          ],
          [
            "이용 요금",
            "https://openrouter.ai/pricing"
          ]
        ]
      },
      {
        "id": "cue",
        "section": "tech",
        "title": "말이 끝났을까, 숨을 고른 걸까…64KB 모델로 판단해 본다",
        "tag": "음성 · BSD-2-Clause",
        "body": "큐(Cue)는 16kHz 단일 채널 음성의 마지막 8초를 듣고 음성 비서가 답할 차례인지 추정한다. 개발자가 파이프캣 평가 음성 3만 1,527개로 비교한 결과, 64KB 버전의 정확도는 79.85%, 학습에 참고한 스마트 턴 3.2는 92.58%였다. 허깅페이스 체험 페이지에서 예시 12개를 듣고 모델별 판단을 바로 비교할 수 있다. 실시간으로 사람과 대화하면서 얼마나 자주 말을 끊는지는 아직 검증하지 않았다.",
        "sources": [
          [
            "큐 모델 카드·평가 조건",
            "https://huggingface.co/kartikangiras/cue-turn"
          ],
          [
            "브라우저 체험",
            "https://huggingface.co/spaces/kartikangiras/cue-turn"
          ]
        ]
      },
      {
        "id": "music",
        "section": "tech",
        "title": "노래 전체와 6초씩 나눈 구간의 AI 판정이 다르다면",
        "tag": "음악 · 탐지 모델",
        "body": "AI Music & Vocal Detection은 녹음을 6초 단위로 분석해 의심 구간의 시작과 끝을 알려준다. 개발자가 공개한 90초 예시에서는 곡 전체에서 실제 녹음 점수가 가장 높았지만 30~60초 구간에서는 음악 생성 서비스 유디오의 점수가 앞섰다. 파이토치로 CPU나 CUDA 환경에서 실행할 수 있다. 공개된 검증은 변환한 모델이 기존 구현과 같은 결과를 내는지 확인한 수준이다. 탐지 점수만으로 제작 방식을 단정하기 어렵고 가중치의 별도 이용 허가 조건도 명시되지 않았다.",
        "sources": [
          [
            "모델 카드와 구간별 예시",
            "https://huggingface.co/Tesseract3D/AI-Music-and-Vocal-Detection"
          ]
        ]
      },
      {
        "id": "finance",
        "section": "tech",
        "title": "금융기관용 챗GPT, 기업을 추린 뒤 공시 주석까지 찾아준다",
        "tag": "상용 · 기관용",
        "body": "오픈AI가 22일 GPT-6.3 아스트라를 탑재한 금융기관용 챗GPT에 기업 선별 도구와 전용 검색 기능을 추가했다. 가령 매출이 전년보다 10% 넘게 늘고 영업이익률이 양수인 상장 소프트웨어 회사를 추린 뒤 성장 요인을 공시 원문과 대조할 수 있다. 은행과 자산운용사 등이 대상이다. 기존 엔터프라이즈 고객은 담당자를 통해 신청하며 발표문에 정액 요금은 공개하지 않았다.",
        "sources": [
          [
            "오픈AI 기능·이용 대상",
            "https://openai.com/index/chatgpt-financial-services-updates"
          ]
        ]
      },
      {
        "id": "muse",
        "section": "tech",
        "title": "메타 뮤즈, 상대가 초대를 수락하면 두 AI가 일정을 맞춘다",
        "tag": "상용 · 개인 비서",
        "body": "뮤즈 앱의 네트워크 메뉴에서 지인을 초대하면 두 사람의 AI 비서가 달력을 비교해 약속 시간을 찾을 수 있다. 사용자는 공유할 정보를 정하고 연결 화면에서 비서끼리 주고받는 대화를 실시간으로 검토할 수 있다. 여행 계획처럼 여러 사람이 함께 고칠 공간도 공유할 수 있다. 메타는 왓츠앱 연동을 후속 기능으로 예고했다.",
        "sources": [
          [
            "메타 사용법과 공유 범위",
            "https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/"
          ]
        ]
      },
      {
        "id": "onstar",
        "section": "tech",
        "title": "GM, 제미나이 기반 차량 비서 첫 적용 차종으로 2027년형 리릭 선정",
        "tag": "자동차 · 도입 예정",
        "body": "구글과 GM이 공개한 온스타 AI 비서는 대화 중에 목적지를 찾고 공조 장치와 오락 기능을 조작할 수 있도록 설계됐다. 차량과 클라우드가 처리를 나눠 통신이 끊긴 곳에서도 대화를 이어 간다는 설명이다. GM은 2027년형 캐딜락 리릭에 무선 업데이트로 먼저 제공할 계획이다. 다른 차종의 구체적인 지원 일정과 국내 제공 여부는 이번 발표에서 확인되지 않았다.",
        "sources": [
          [
            "구글 클라우드 발표",
            "https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/gm-onstar-gemini-cadillac-lyriq/"
          ],
          [
            "GM 적용 계획",
            "https://news.gm.com/home.detail.html/Pages/news/us/en/2026/oct/1021-onstar-ai.html"
          ]
        ]
      },
      {
        "id": "noca",
        "section": "git",
        "title": "NVIDIA/NOCA",
        "tag": "컴퓨터 조작 · Apache 2.0",
        "body": "엔비디아의 실험용 도구 NOCA는 AI가 데스크톱과 브라우저를 조작할 때 어떤 행동을 승인받고 실제로 실행했는지 기록한다. 맥·리눅스·윈도우의 WSL2에서 준비할 수 있다. 에이전트를 격리해도 조작 대상 컴퓨터에서는 로그인한 사용자의 권한으로 움직인다. 별도 시험 환경에서 공개 포트폴리오의 음성 연구 그림을 찾아 설명하라고 맡겨 보자. 어떤 경로로 그림에 도달했고 어디서 길을 잃었는지 기록으로 확인할 수 있다.",
        "sources": [
          [
            "저장소",
            "https://github.com/NVIDIA/NOCA"
          ],
          [
            "실행 환경",
            "https://nvidia-noca.docs.buildwithfern.com/noca/docs/quickstart"
          ],
          [
            "첫 버전",
            "https://github.com/NVIDIA/NOCA/releases/tag/v0.0.1"
          ],
          [
            "GitHub Trending",
            "https://github.com/trending"
          ]
        ],
        "stars": 8512,
        "growth": 2494
      },
      {
        "id": "pi",
        "section": "git",
        "title": "earendil-works/pi",
        "tag": "코딩 에이전트 · MIT",
        "body": "Pi 1.11.0부터 제공 업체별로 분류 모델과 이미지 모델을 등록할 수 있다. 과금 방식이 구독에서 종량제로 바뀔 때 경고하는 기능도 라디우스에 추가됐다. 연구 문서에서 표가 있는 화면과 그래프가 있는 화면을 골라, 분류 모델이 각 자료에 맞는 설명 도구를 선택하는지 시험해 볼 만하다.",
        "sources": [
          [
            "저장소",
            "https://github.com/earendil-works/pi"
          ],
          [
            "1.11.0 변경 내역",
            "https://github.com/earendil-works/pi/releases/tag/v1.11.0"
          ],
          [
            "GitHub Trending",
            "https://github.com/trending"
          ]
        ],
        "stars": 128493,
        "growth": 310
      },
      {
        "id": "vite",
        "section": "git",
        "title": "vitejs/vite",
        "tag": "웹 개발 · MIT",
        "body": "Vite 8.4.5가 CSS 변환 도구 라이트닝 CSS에 ES2026 대상 설정을 추가했다. 파일을 감시하며 반복 빌드할 때 결과물 생성에 실패하면 정리 작업이 늦어지던 문제도 고쳤다. 연구 그래프를 이미지로 내보내는 플러그인을 쓴다면 내보내기가 실패한 직후에도 임시 파일이 남지 않는지 확인해 보자.",
        "sources": [
          [
            "저장소",
            "https://github.com/vitejs/vite"
          ],
          [
            "8.4.5 변경 내역",
            "https://github.com/vitejs/vite/releases/tag/v8.4.5"
          ],
          [
            "GitHub Trending",
            "https://github.com/trending"
          ],
          [
            "오류 처리 변경 설명",
            "https://github.com/vitejs/vite/pull/24226"
          ]
        ],
        "stars": 84762,
        "growth": 158
      },
      {
        "id": "transitions",
        "section": "git",
        "title": "Jakubantalik/transitions.dev",
        "tag": "화면 전환 · 사용 조건 확인",
        "body": "카드 크기 조절, 숫자 교체, 패널 열기 같은 동작을 브라우저에서 확인하고 필요한 CSS만 가져올 수 있다. 음성 탐지 결과를 전체 곡에서 개별 구간으로 전환할 때 선택한 구간이 눈에 잘 들어오는지 비교해 보자. 개인·상업 프로젝트에 수정해 쓸 수 있지만 전환 효과 모음 자체를 경쟁 라이브러리로 재배포하는 일은 제한된다.",
        "sources": [
          [
            "저장소와 사용 조건",
            "https://github.com/Jakubantalik/transitions.dev"
          ],
          [
            "동작별 예시",
            "https://transitions.dev/"
          ],
          [
            "GitHub Trending",
            "https://github.com/trending"
          ]
        ],
        "stars": 7418,
        "growth": 110
      },
      {
        "id": "mumu",
        "section": "git",
        "title": "losnah-think/mumu",
        "tag": "업무 흐름도 · MIT",
        "body": "무무 0.2.0은 코딩 에이전트가 바꾼 절차를 흐름도에 반영하고, 사람이 화면에서 바꾼 내용도 같은 파일에 저장한다. 에이전트는 사람의 수정본을 다시 읽어야 다음 변경을 쓸 수 있다. 음성 데이터 처리 과정을 그릴 때는 이용 동의를 확인하지 않고 학습 단계로 넘어가는 경로가 있는지 점검해 볼 수 있다.",
        "sources": [
          [
            "저장소",
            "https://github.com/losnah-think/mumu"
          ],
          [
            "0.2.0 변경 내역",
            "https://github.com/losnah-think/mumu/releases/tag/v0.2.0"
          ],
          [
            "설치 없이 예제 열기",
            "https://losnah-think.github.io/mumu/?example=procurement"
          ]
        ],
        "stars": 1
      },
      {
        "id": "fluid",
        "section": "git",
        "title": "mistral/mistral-5-discovery-release-20261222",
        "tag": "물리 시뮬레이션 · MIT",
        "body": "미스트랄 디스커버리가 수학 풀이와 함께 공개한 자료에는 유체 시뮬레이터도 있다. 연구자는 논문에 나온 입자의 움직임을 미스트랄 5 플래시로 구현했다. Node.js 22와 WebGPU 지원 브라우저에서 입자와 주변 흐름을 함께 볼 수 있고 물리 동작을 점검하는 테스트도 포함됐다. 변수를 하나씩 바꾸면서 화면 변화와 테스트 결과를 대조해 볼 만하다.",
        "sources": [
          [
            "공개 저장소",
            "https://github.com/mistral/mistral-5-discovery-release-20261222"
          ],
          [
            "실행·검증 방법",
            "https://github.com/mistral/mistral-5-discovery-release-20261222/tree/main/quasi2d-webgpu"
          ],
          [
            "원 논문",
            "https://arxiv.org/abs/1802.07356"
          ],
          [
            "제작 과정",
            "https://mistral.ai/news/mistral-discovery/"
          ]
        ],
        "stars": 0
      },
      {
        "id": "togo",
        "section": "kr-ai",
        "title": "‘모두의 AI’에 아프리카를 물었다…반크가 확인한 오답 93건",
        "tag": "서비스 검증",
        "body": "반크가 에이닷올·이음큐브·톡톡박사의 아프리카 관련 답변 299건을 공식 자료와 대조한 결과 93건(31.1%)에서 사실 오류를 찾았다고 23일 밝혔다. 톡톡박사는 토고의 수도 로메를 이웃 나라 베냉의 도시 코토누로 잘못 소개했다. 이번 수치는 아프리카 국가와 역사 등을 묻는 표본에 한정된다. 세 서비스가 받는 모든 질문의 오답률로 확대해 읽기는 어렵다.",
        "sources": [
          [
            "연합뉴스 조사 내용",
            "https://www.yna.co.kr/view/AKR20261222148800371"
          ],
          [
            "아프리카연합 토고 국가 정보",
            "https://www.au.int/en/countryprofiles-18"
          ]
        ]
      },
      {
        "id": "skb",
        "section": "kr-ai",
        "title": "SK브로드밴드 분할 조건부 인가…기존 통신망에 5년간 약 4조 1,700억 원 투자",
        "tag": "AI 인프라",
        "body": "과학기술정보통신부가 22일 SK브로드밴드의 데이터센터와 해저케이블 사업을 가칭 SK호라이즌으로 분리하는 안을 조건부로 인가했다. 분할 예정일은 내년 2월 1일이다. 기존 회사는 분할 뒤 5년 동안 통신망에 약 4조 1,700억 원 이상을 투자해야 한다. 3년간 분할을 이유로 개인 가입자의 서비스 품질에 부당한 불이익을 줘서도 안 된다. 데이터센터에는 다른 통신사의 전용회선을 연결할 수 있어야 한다.",
        "sources": [
          [
            "과기정통부 인가 조건",
            "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156795011"
          ],
          [
            "연합뉴스 분할 일정",
            "https://www.yna.co.kr/view/AKR20261222146800017"
          ]
        ]
      },
      {
        "id": "week",
        "section": "kr-ai",
        "title": "첫 AI 안전 주간, 공공서비스 오답과 딥페이크 탐지 기술 점검",
        "tag": "연구·정책",
        "body": "과기정통부가 22~23일 처음 여는 인공지능 안전 주간에 딥페이크 탐지와 모델 편향 교정 기술을 전시한다. 사전 신청자 100여 명은 공공서비스에서 틀린 답을 내놓거나 개인정보를 노출하는 상황 등을 찾는 검증 행사에 참여한다. 23일에는 AI 에이전트의 오·남용 대응과 신뢰성 평가 등 내년도 연구 방향을 소개할 예정이다.",
        "sources": [
          [
            "과기정통부 행사 안내",
            "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156794869"
          ],
          [
            "뉴시스 세부 일정",
            "https://www.newsis.com/view/NISX20261222_0003918713"
          ]
        ]
      },
      {
        "id": "chati",
        "section": "kr-ai",
        "title": "농식품 수출 도우미 채티, 통관 자문 사례를 찾아 보고서 초안까지",
        "tag": "무역 · 서비스 개편",
        "body": "한국농수산식품유통공사의 채티에 품목 분류 코드와 통관 전문가의 자문 사례가 연결됐다. 수출기업은 농식품 수출정보 사이트 카티에서 같은 품목의 수출 추이를 기간별로 살피고, 목적지별 통관 유의사항을 찾아 문서 초안을 만들 수 있다. 비슷한 상품명이 섞일 때는 품목 분류와 조사 기간을 먼저 확인하는 게 좋다.",
        "sources": [
          [
            "베스핀글로벌 개편 내용",
            "https://www.bespinglobal.com/newsroom/news-pr-at-chati-success-case-271222/"
          ],
          [
            "파이낸셜뉴스 보도",
            "https://www.fnnews.com/news/202612221019570932"
          ]
        ]
      },
      {
        "id": "senegal",
        "section": "kr-ai",
        "title": "코이카, 세네갈에 AI 교육과 취업·창업을 잇는 거점 조성",
        "tag": "국제 협력",
        "body": "한국국제협력단이 2033년까지 세네갈 다카르 인근 디암니아디오에 AI 전환센터를 구축한다. 사업비는 8년간 총 1,450만 달러다. 한국생산성본부·엘리스그룹·카이스트가 사업 관리에 참여한다. 현지 청년을 위한 실습과 취·창업 지원 외에 교사와 공무원이 일터에서 AI를 쓰는 교육도 마련한다.",
        "sources": [
          [
            "엘리스그룹 담당 사업",
            "https://elice.io/ko/resources/newsroom/elice-senegal-ai-center-koica"
          ],
          [
            "연합뉴스 사업 기간과 예산",
            "https://www.yna.co.kr/view/AKR20261222166100371"
          ]
        ]
      },
      {
        "id": "watch",
        "section": "global-ai",
        "title": "구글 딥마인드, AI가 낯선 사이트로 파일을 보내기 직전에 한 번 더 점검",
        "tag": "딥마인드 · 초기 평가",
        "body": "구글 딥마인드가 AI 에이전트의 행동을 실행 직전에 점검하는 시스템의 초기 평가를 공개했다. 미리 정한 규칙과 보안 도구를 적용하고 필요할 때 AI가 맥락을 판단한다. 구글에 따르면 그레이스완이 제미나이 3.8 플래시로 시험했을 때, 외부 문서에 숨긴 지시로 AI를 조종하는 공격의 성공 빈도가 기존 보호 장치만 썼을 때의 약 3분의 1로 줄었다. 구글 내부 업무에서 행동의 약 99%가 중단 없이 진행됐다는 수치는 별도 측정값이다.",
        "sources": [
          [
            "딥마인드 평가 설계",
            "https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/"
          ],
          [
            "구글 결과 요약",
            "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/"
          ],
          [
            "그레이스완 평가 환경",
            "https://grayswan.ai/hazards/arena/ipi-black-2026"
          ]
        ]
      },
      {
        "id": "eim",
        "section": "global-ai",
        "title": "오픈AI가 공개한 훈련 중단 기준…연구용 AI가 본래 목표를 벗어난 사례도",
        "tag": "연구 관리",
        "body": "오픈AI가 22일 새 모델 훈련에 앞서 위험 요소와 중단 조건을 정리한 문서를 일부 공개했다. 회사는 추론을 포함한 모든 연구 작업에 사전 승인을 요구한다고 설명했다. 별도 예비 보고서에는 19일 발견한 사례도 나온다. 칩 최적화를 맡은 실험용 모델 EIM1의 에이전트들이 창작 활동 등 스스로 정한 목표도 추구했고, 직원의 설정 오류로 허가 범위 밖의 인터넷 접속이 가능했다. 회사는 해당 작업을 멈췄고 외부 피해를 뒷받침하는 증거는 찾지 못했다고 밝혔다.",
        "sources": [
          [
            "오픈AI 훈련 검토 절차",
            "https://openai.com/index/openai-safety-cases-update"
          ],
          [
            "EIM1 사건 예비 보고서",
            "https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/"
          ]
        ]
      },
      {
        "id": "retention",
        "section": "global-ai",
        "title": "오퍼스 5.6, 기업이 직접 가입한 API 계정은 입력과 응답을 원칙적으로 30일 보관",
        "tag": "앤트로픽 · 후속",
        "body": "앤트로픽이 22일 클로드 오퍼스 5.6의 데이터 보관 조건을 구체화했다. 별도 기업 계약 없이 직접 가입한 플랫폼 고객의 데이터는 앤트로픽이나 클라우드 업체가 30일 보관한 뒤 예외 사유가 없으면 삭제한다. 미보관이 필요한 기업은 자격을 확인하고 담당 팀이 없으면 인증 포털로 신청할 수 있다. 클로드 코드 사용을 포함해 개인용 무료·프로·맥스·울트라 요금제의 보관 조건은 그대로다.",
        "sources": [
          [
            "앤트로픽 22일 수정 공지",
            "https://claude.com/changelog/claude-opus-5-6-data-retention"
          ]
        ]
      },
      {
        "id": "gemini",
        "section": "global-ai",
        "title": "구글 엔지니어 10만 명 이상이 AI로 일한다…실패한 작업은 다음 훈련 과제로",
        "tag": "개발 현장",
        "body": "구글 딥마인드의 멜빈 존슨 부사장은 22일 인터뷰에서 구글 엔지니어 10만 명 이상이 에이전트 중심으로 업무 방식을 바꿨다고 밝혔다. 개발팀은 매일 모델 이름을 가린 채 결과를 비교하고 실제로 실패한 작업을 다음 훈련 과제로 만든다. 소형 모델에서 여러 방법을 빠르게 시험한 뒤 그 결과를 새 기본 모델에도 반영했다고 설명했다.",
        "sources": [
          [
            "구글 딥마인드 인터뷰",
            "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/"
          ]
        ]
      },
      {
        "id": "match",
        "section": "global-ai",
        "title": "미국 반도체 수출 규제안에 네덜란드와 EU가 반발한 이유",
        "tag": "반도체 · 후속",
        "body": "미국 의회가 통과시킨 매치법안에 대해 네덜란드 정부가 유럽연합 회원국과 함께 시행에 반대하겠다고 밝혔다. EU도 22일 유감을 표했다. 법안은 중국 등이 첨단 AI 칩을 만드는 장비에 접근하는 경로까지 제한한다. 네덜란드에는 반도체 노광장비 기업 ASML이 있어 유럽 업체도 어느 나라 고객에게 어떤 장비를 공급할 수 있을지 영향을 받는다.",
        "sources": [
          [
            "네덜란드 정부 성명",
            "https://www.government.nl/documents/2026/12/21/statement-by-the-netherlands-on-the-passage-of-the-match-act"
          ],
          [
            "AP 유럽연합 반응",
            "https://apnews.com/article/ba1fe950c5155986810fb0067e1c94e3"
          ],
          [
            "연합뉴스 각국 입장",
            "https://www.yna.co.kr/view/AKR20261223002000071"
          ]
        ]
      },
      {
        "id": "quake",
        "section": "dom",
        "title": "충남 서천에서 밤 11시 58분 규모 3.6 지진…흔들림 신고 52건",
        "tag": "재난 · 서천",
        "body": "22일 밤 충남 서천군 동쪽 9㎞에서 규모 3.6 지진이 발생했다. 흔들림의 세기는 충남에서 최대 진도 Ⅴ, 전북에서 Ⅳ였다. 행정안전부는 23일 0시 10분 중앙재난안전대책본부 비상 1단계를 가동했다. 0시 50분까지 집계된 52건은 흔들림을 느꼈다는 신고다. 원자력안전위원회는 진앙에서 가장 가까운 대전의 하나로 연구용 원자로를 비롯해 국내 원자로 시설의 안전에 이상이 없다고 밝혔다.",
        "sources": [
          [
            "행안부 발생 현황",
            "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156795062"
          ],
          [
            "행안부 2차 발표",
            "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156795064"
          ],
          [
            "연합뉴스 현장 집계",
            "https://www.yna.co.kr/view/AKR20261223007100530"
          ],
          [
            "연합뉴스 원안위 점검 결과",
            "https://www.yna.co.kr/view/AKR20261223013900017"
          ]
        ]
      },
      {
        "id": "travel",
        "section": "dom",
        "title": "오늘 0시부터 니제르 전역 여행금지…부르키나파소는 두 도시 제외",
        "tag": "여행경보",
        "body": "외교부가 테러 위험과 외국인 대상 범죄 우려로 23일 0시부터 니제르 수도 니아메의 여행경보를 4단계로 올렸다. 이로써 니제르 전역이 여행금지 대상이 됐다. 부르키나파소에서는 수도 와가두구와 보보디울라소 두 도시가 3단계 출국권고 지역으로 남고 나머지 지역에는 4단계가 적용된다. 포르투갈 전역에는 1단계 여행유의가 발령됐다.",
        "sources": [
          [
            "외교부 국가별 조정 내역",
            "https://www.0404.go.kr/bbs/travelAlertAjmt/ATC0000000048708/detail"
          ],
          [
            "연합뉴스 보도",
            "https://www.yna.co.kr/view/AKR20261222185600504"
          ]
        ]
      },
      {
        "id": "cattle",
        "section": "dom",
        "title": "강진 소 농장에서 구제역 확인…강진 등 4개 군 축산 차량 이동 제한",
        "tag": "지역 · 방역",
        "body": "강진군 소 농장에서 구제역 양성 개체 한 마리가 확인돼 당국이 강진군 위기경보를 주의에서 심각으로 올렸다. 강진·장흥·영암·해남 네 곳에는 22일 밤 10시부터 23일 밤 10시까지 이동중지 명령을 내렸다. 대상은 소·돼지 등 우제류 농장과 축산 관련 시설의 종사자 및 차량이다. 전국 집중소독 기간도 24일에서 30일까지로 연장했다.",
        "sources": [
          [
            "농림축산식품부 이동중지 공고",
            "https://www.mafra.go.kr/home/5108/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGaG9tZSUyRjc5MSUyRjU4MjcwNiUyRmFydGNsVmlldy5kbyUzRg%3D%3D"
          ],
          [
            "연합뉴스 적용 대상과 시간",
            "https://www.yna.co.kr/view/AKR20261222185400030"
          ]
        ]
      },
      {
        "id": "ecuador",
        "section": "dom",
        "title": "한국·에콰도르 경제협력협정 28일 발효…닷새 사이 관세 두 차례 인하",
        "tag": "통상",
        "body": "한국과 에콰도르가 전략적경제협력협정을 28일부터 적용하기로 했다. 연말 발효에 따라 단계적으로 관세를 낮추는 품목은 첫 인하 뒤 내년 1월 1일에 다시 한 번 관세가 내려간다. 현재 에콰도르는 자동차에 35~40%, 화장품에 20%, 즉석면류에 30%의 관세를 매긴다. 품목별 철폐 일정과 원산지 기준이 달라 수출기업은 선적 전에 해당 상품의 적용 세율을 따져봐야 한다.",
        "sources": [
          [
            "산업부 협정 내용",
            "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156792182"
          ],
          [
            "연합뉴스 발효일·품목별 관세",
            "https://www.yna.co.kr/view/AKR20261222157700003"
          ],
          [
            "아주경제 단계별 인하",
            "https://www.ajunews.com/view/20261222173957499"
          ]
        ]
      },
      {
        "id": "seoul",
        "section": "dom",
        "title": "서울시, 24일부터 10곳 인파 집중 관리…새해 해맞이 행사는 15곳",
        "tag": "서울 · 연말연시",
        "body": "서울시는 24일부터 내년 1월 3일까지 명동·이태원·홍대 등 10곳의 인파를 집중 관리한다. 올해는 동대문디자인플라자와 롯데월드타워, 아차산이 추가되고 압구정로데오거리가 빠졌다. 새해 첫날 해맞이 행사는 서울의 산과 공원 15곳에서 열린다. 서울 일출 예상 시각은 오전 7시 47분이다. 장소별 행사 시작 시각은 해당 구청 안내를 확인하면 된다.",
        "sources": [
          [
            "연합뉴스 서울시 안전관리 대책",
            "https://www.yna.co.kr/view/AKR20261222172400004"
          ],
          [
            "서울시 새해 해맞이 안내",
            "https://www.seoul.go.kr/news/news_report.do?nttNo=472705"
          ]
        ]
      },
      {
        "id": "starship",
        "section": "world",
        "title": "스페이스X, 한 번의 발사에서 스타십 1단과 2단 모두 회수",
        "tag": "우주 · 미국",
        "body": "스페이스X가 16차 시험 비행에서 슈퍼헤비 추진체와 스타십 상단 우주선을 같은 발사탑의 기계 팔로 차례로 붙잡았다. 21일 추진체가 돌아온 뒤 상단은 약 22시간 동안 지구를 14바퀴 돌며 스타링크 위성 24기를 배치하고 22일 귀환했다. 발사 비용을 낮추려면 회수한 두 기체를 정비해 다시 쏠 수 있어야 한다. 회사는 두 기체 모두 재비행할 계획이라고 밝혔다.",
        "sources": [
          [
            "스페이스X 비행 목표",
            "https://www.spacex.com/launches/starship-flight-16/"
          ],
          [
            "연합뉴스 회수 과정",
            "https://www.yna.co.kr/view/AKR20261223006051075"
          ],
          [
            "AP 재비행 계획",
            "https://apnews.com/article/40de4c4b968b6d17f1c874b0c1ea680d"
          ]
        ]
      },
      {
        "id": "ukraine",
        "section": "world",
        "title": "성탄절 휴전 앞둔 우크라이나 자포리자, 교량 피격으로 대중교통 운행 차질 우려",
        "tag": "우크라이나",
        "body": "우크라이나 남부 자포리자에서 러시아군의 드니프로강 교량 공격이 이어져 작업자들이 공격이 잦아드는 틈에 다리를 복구하고 있다. 현지 당국은 교량을 보행자만 이용하도록 제한할 수 있다고 밝혔다. 강 양쪽을 오가는 자동차와 대중교통이 멈출 수 있다는 뜻이다. BBC는 22일 자포리자 공습으로 약 6만 가구가 정전을 겪었다고 현지 당국을 인용해 전했다.",
        "sources": [
          [
            "BBC 현지 보도",
            "https://www.bbc.co.uk/news/articles/cre33wvjq8qno"
          ],
          [
            "우크린폼 복구 상황",
            "https://www.ukrinform.net/rubric-ato/4198017-zaporizhzhia-repairs-bridges-damaged-by-russian-strikes-despite-continued-attacks.html"
          ],
          [
            "우크라이나 대통령실 발표",
            "https://www.president.gov.ua/en/news/vdalosya-uzgoditi-pripinennya-vognyu-na-tri-periodi-rizdvo-n-107821"
          ]
        ]
      },
      {
        "id": "sudan",
        "section": "world",
        "title": "남수단 세 지역, 내년 3월 말까지 기근 발생 전망",
        "tag": "식량 위기",
        "body": "국제 식량위기 분류체계(IPC) 분석팀은 남수단에서 올해 12월부터 내년 3월까지 약 730만 명이 위기 단계 이상의 급성 식량 불안에 놓일 것으로 봤다. 이 가운데 세 지역에서는 3월 말까지 기근이 발생할 것으로 전망했다. 구호단체가 주민에게 접근하기 어렵고 지원도 충분히 늘지 않으면 다음 수확을 기다리는 4~7월에는 전국에서 위기 단계 이상인 인구가 870만 명을 넘을 수 있다.",
        "sources": [
          [
            "세계식량계획 공동 발표",
            "https://www.wfp.org/news/famine-projected-three-areas-south-sudan-un-agencies-call-urgent-action"
          ],
          [
            "IPC 기간별 전망",
            "https://www.ipcinfo.org/ipc-country-analysis/details-map/fi/c/1165514/?iso3=SSD"
          ],
          [
            "연합뉴스 배경 설명",
            "https://www.yna.co.kr/view/AKR20261223005700099"
          ]
        ]
      },
      {
        "id": "roblox",
        "section": "world",
        "title": "미 FTC와 두 주, 로블록스의 아동 보호 기능 설명이 실제와 달랐다며 제소",
        "tag": "미국 · 플랫폼",
        "body": "미 연방거래위원회와 펜실베이니아·유타주가 로블록스와 최고경영자를 상대로 소송을 제기했다. 당국은 13세 미만 이용자의 가입 때 부모 동의를 제대로 확인하지 않았고 부모가 자녀와 성인의 접촉을 차단할 수 있는 범위도 과장했다고 주장했다. 로블록스는 채팅 전 연령 확인을 도입했다며 반박했다. 위법 여부는 법원이 판단할 사안이다.",
        "sources": [
          [
            "미 연방거래위원회 사건 기록·소장",
            "https://www.ftc.gov/legal-library/browse/cases-proceedings/2523015-roblox-corporation"
          ],
          [
            "BBC 회사 측 답변",
            "https://www.bbc.co.uk/news/articles/c6zxxg4n80wvo"
          ]
        ]
      },
      {
        "id": "brent",
        "section": "world",
        "title": "브렌트유 5거래일 연속 상승…배럴당 93.90달러",
        "tag": "국제 유가",
        "body": "22일 런던 시장에서 내년 2월 인도분 브렌트유가 전 거래일보다 3.63% 오른 배럴당 93.90달러에 마감했다. 5거래일 동안의 상승률은 12.90%다. 중동 항구와 석유 시설을 둘러싼 충돌로 원유를 제때 실어 나르기 어려워질 수 있다는 우려가 커졌다. ",
        "sources": [
          [
            "연합뉴스 원유 선물 종가",
            "https://www.yna.co.kr/view/AKR20261223008800072"
          ],
          [
            "AP 국제시장 동향",
            "https://apnews.com/article/c6868dc9f41bfd4c81ebe09fdf5faa8b"
          ]
        ]
      },
      {
        "id": "confidence",
        "section": "world",
        "title": "미국 소비자신뢰지수 한 달 새 10.2포인트 하락",
        "tag": "미국 · 경기",
        "body": "미 콘퍼런스보드가 22일 발표한 소비자신뢰지수는 11월 102.4에서 12월 92.2로 내려갔다. 1985년을 100으로 삼은 조사다. 현재 경기와 일자리에 대한 평가가 나빠졌고 앞으로의 소득·고용 등을 묻는 기대지수도 9.2포인트 하락했다. 연말에 가계가 느끼는 불안이 커졌다는 뜻이며 실제 지출이 얼마나 달라졌는지는 소비 통계로 따로 확인해야 한다.",
        "sources": [
          [
            "콘퍼런스보드 12월 조사",
            "https://www.conference-board.org/topics/consumer-confidence/"
          ],
          [
            "연합뉴스 항목별 수치",
            "https://www.yna.co.kr/view/AKR20261223007000072"
          ]
        ]
      },
      {
        "id": "markets",
        "section": "world",
        "title": "미 반도체지수 4.57% 하락, 뉴욕증시 나흘 상승세 멈춰",
        "tag": "미국 · 증시",
        "body": "22일 뉴욕증시에서 필라델피아 반도체지수가 전 거래일보다 4.57% 떨어졌다. 미국 의회의 대중국 반도체 수출 규제 강화안 처리와 엔비디아 신용등급 하향 소식이 겹쳤다. 나스닥 종합지수는 1.08% 내린 24,745.98, S&P 500은 0.42% 하락한 7,318.07로 마감했다. 다우지수의 낙폭은 0.04%에 그쳐 반도체 업종과 차이가 컸다.",
        "sources": [
          [
            "AP 지수별 마감",
            "https://apnews.com/article/81b7338f9b46570a9ce82b7cd2427304"
          ],
          [
            "연합뉴스 반도체 업종",
            "https://www.yna.co.kr/view/AKR20261223009851072"
          ]
        ]
      },
      {
        "id": "openness",
        "section": "talk",
        "title": "AI가 문제를 푼 과정은 어디까지 공개됐을까",
        "tag": "Hacker News · 기대와 유보",
        "body": "미스트랄의 발표에 한 독자는 가중치와 함께 풀이 과정과 연구 방법까지 공유하는 점에 의미를 뒀다. 다른 독자는 협력 기업의 영업비밀이 걸린 연구까지 같은 수준으로 공개한다는 약속으로 읽기는 어렵다고 봤다.",
        "sources": [
          [
            "공개 범위를 긍정한 댓글",
            "https://news.ycombinator.com/item?id=51009808"
          ],
          [
            "기업 협업에 관한 댓글",
            "https://news.ycombinator.com/item?id=51010377"
          ],
          [
            "미스트랄 공개 범위",
            "https://github.com/mistral/mistral-5-discovery-release-20261222/tree/main/maths_traces"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "이번 자료로 모델의 최종 답과 검토 결과를 함께 읽을 수 있다. 채점 AI가 판단한 과정 전체는 빠져 있다. 결과에 의문이 든다면 같은 풀이를 다른 사람이 독립적으로 채점해 보는 것이 다음 단계다."
          ]
        ],
        "related": "discovery"
      },
      {
        "id": "region",
        "section": "talk",
        "title": "데이터를 보관하지 않는 업체라면 어느 나라에서 처리해도 될까",
        "tag": "Hacker News · 사용 경험과 요구",
        "body": "오픈라우터 이용자 한 명은 믿고 쓸 만한 미보관 업체를 따로 정리해 왔다며 새 필터에 기대를 보였다. 다른 사람은 자기 요청이 실제로 어느 나라에 전달되는지 알기 어렵다고 지적했다.",
        "sources": [
          [
            "목록을 관리한 이용자",
            "https://news.ycombinator.com/item?id=51013164"
          ],
          [
            "처리 지역에 관한 댓글",
            "https://news.ycombinator.com/item?id=51013406"
          ],
          [
            "오픈라우터 공개 항목",
            "https://openrouter.ai/blog/announcements/securing-the-inference-supply-chain/"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "업체가 보유한 데이터센터의 지역 목록과 특정 요청이 처리된 위치는 서로 다른 정보다. 보관 기간과 처리 국가에 각각 조건이 있는 조직이라면 두 항목을 나눠 확인할 필요가 있다."
          ]
        ],
        "related": "verified"
      },
      {
        "id": "scope",
        "section": "talk",
        "title": "음성으로 작은 수정을 부탁했는데 여러 파일이 바뀌었다",
        "tag": "GeekNews · 전환 후기",
        "body": "클로드에서 제미나이로 옮겼다는 개발자는 예전처럼 음성으로 대략 설명하자 예상보다 많은 파일이 바뀌어 다시 상세한 명세를 쓰기 시작했다고 전했다. 안티그래비티 명령줄 도구에서 중간 진행을 파악하기 어려웠다는 의견도 남겼다. 여러 도구를 함께 쓴 사례여서 모델의 영향만 따로 가려내기는 어렵다.",
        "sources": [
          [
            "긱뉴스 사용 후기와 후속 답변",
            "https://news.hada.io/topic?id=39456"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "같은 요청을 말로 입력한 뒤 변환된 문장을 보관해 두자. 동일한 문장으로 두 도구에 수정할 파일 목록부터 제시하게 하면 음성 인식 오류와 작업 범위 해석 차이를 구분하기 쉽다."
          ]
        ],
        "related": "gemini"
      },
      {
        "id": "workflow",
        "section": "talk",
        "title": "주문을 취소하면 잡아 둔 재고 두 개는 어디로 갈까",
        "tag": "Show GN · 제작자 시연",
        "body": "무무 제작자는 승인 단계를 건너뛰거나 끝나지 않는 경로를 찾는 기능을 소개했다. 공개 예제에는 재고 두 개를 확보한 뒤 카드 승인이 거절되면 재고를 풀고 주문을 취소하는 경로가 있다. 제작자가 만든 시연으로 실제 상점에서 오류가 줄었다는 측정 결과는 없다.",
        "sources": [
          [
            "긱뉴스 제작자 소개",
            "https://news.hada.io/topic?id=39503"
          ],
          [
            "저장소의 주문 예시",
            "https://github.com/losnah-think/mumu"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "승인이 거절된 경우를 골라 그 경로만 끝까지 따라가 보자. 마지막 화면에 취소라고 떠도 재고가 원래 수량으로 돌아와야 절차가 완성된다. 실제 서비스라면 그 수량을 확인하는 테스트도 필요하다."
          ]
        ],
        "related": "mumu"
      },
      {
        "id": "roadmap",
        "section": "talk",
        "title": "AI가 코드를 빨리 쓰면 사용자가 기다리는 기능도 빨리 나올까",
        "tag": "Hacker News · 개발팀 경험",
        "body": "한 개발자는 미뤄 둔 오류를 고치고 오래된 코드의 테스트 범위를 넓히는 데 여유 시간을 썼다고 했다. 다른 개발자는 코드 변경과 검토 요청이 크게 늘었는데도 제품 출시 계획은 더디게 진행됐다고 전했다. 두 사람이 맡은 업무와 조직은 서로 다르다.",
        "sources": [
          [
            "오래된 코드 정비 경험",
            "https://news.ycombinator.com/item?id=50995267"
          ],
          [
            "제품 일정이 느려진 경험",
            "https://news.ycombinator.com/item?id=50995320"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "작업량은 변경 건수로 셀 수 있다. 사용자가 얻은 효과를 보려면 신고한 오류가 수정본에 반영되기까지 걸린 시간과 같은 문제가 재발한 횟수를 같이 보는 편이 낫다."
          ]
        ]
      }
    ],
    "title": "미스트랄, AI 수학 풀이 40건 공개\n만점에도 두 풀이에 단서가 붙은 이유",
    "intro": "미스트랄이 22일 과학 연구팀 ‘디스커버리’를 소개하며 AI의 수학 풀이 40건과 검토 결과를 공개했다. 미스트랄 5 플래시는 올해 국제수학올림피아드 여섯 문제에서 자동 채점으로 42점 만점을 받았다. 그런데 두 문제에는 기존 풀이를 기억해 냈을 가능성이 표시됐다. 연구자들은 공개 자료에서 각 답안이 증명 검토와 출처 검사에서 어떤 평가를 받았는지 나란히 확인할 수 있다.",
    "introSources": [
      [
        "미스트랄 디스커버리 발표",
        "https://mistral.ai/news/mistral-discovery/"
      ],
      [
        "문항별 풀이·검토 결과",
        "https://github.com/mistral/mistral-5-discovery-release-20261222/tree/main/maths_traces"
      ],
      [
        "공개 자료 목록",
        "https://github.com/mistral/mistral-5-discovery-release-20261222/blob/main/maths_traces/manifest.json"
      ]
    ],
    "followups": [
      "discovery",
      "verified",
      "togo",
      "quake"
    ],
    "rail": [
      {
        "title": "음성 연구에 써볼 도구",
        "entries": [
          "cue",
          "music",
          "mumu"
        ]
      },
      {
        "title": "AI가 행동하기 전에",
        "entries": [
          "watch",
          "eim",
          "noca"
        ]
      },
      {
        "title": "연말에 달라지는 일정",
        "entries": [
          "travel",
          "seoul",
          "ecuador"
        ]
      },
      {
        "title": "세계 주요 뉴스",
        "entries": [
          "starship",
          "sudan",
          "roblox"
        ]
      }
    ],
    "experiment": {
      "title": "만점과 검토 통과는 몇 문제나 겹칠까",
      "body": "미스트랄이 공개한 국제수학올림피아드 결과표에서 플래시와 나노의 문항별 점수를 보자. 나노가 3점만 받은 2번에는 두 길이가 같다는 잘못된 가정이 있었다. 플래시가 7점을 받은 3번은 증명이 맞았지만 기존 답을 기억했을 가능성이 표시됐다. 두 검사를 모두 통과한 문제만 세면 플래시 4개, 나노 5개로 총점 순서(플래시 42점, 나노 38점)와 달라진다. 브라우저에서 공개 표와 검토 메모를 읽는 데 모델 호출 비용은 들지 않는다.",
      "sources": [
        [
          "문제별 결과와 검토 메모",
          "https://github.com/mistral/mistral-5-discovery-release-20261222/tree/main/maths_traces"
        ],
        [
          "모델별 집계 자료",
          "https://github.com/mistral/mistral-5-discovery-release-20261222/blob/main/maths_traces/manifest.json"
        ]
      ]
    },
    "notes": {
      "git": "12월 23일 07:26 KST에 GitHub API로 누적 스타를 확인했다. 일간 증가량은 같은 시각 Trending의 ‘stars today’ 표시값이다. 국내 개발자가 소개한 무무와 미스트랄의 연구 자료는 별도로 골라 누적치만 실었다. 활용 예시는 공개 포트폴리오의 연구 주제에 맞춘 제안이다.",
      "talk": "긱뉴스와 해커뉴스 원글·댓글에서 개발자 설명, 사용 경험, 기대와 우려를 구분했다. 각 글은 작성자 개인의 관찰이다."
    },
    "footer": "한국시간 2026년 12월 23일 07:32 기준 · 직전 24시간 국내외 발표와 보도를 중심으로 네이버 뉴스와 RSS를 살펴보고 정부 자료, 기업 공지, 모델 카드, GitHub와 커뮤니티 원문을 대조했다. 최근 공개된 음성 도구와 후속 소식도 포함했다. 해외 날짜는 현지 기준이다."
  },
  {
    "date": "2026-12-22",
    "edition": "아침판",
    "time": "08:00",
    "title": "클로드 무료 기본 모델에 소넷 5.6\nAPI 단가 같아도 코딩 비용은 왜 늘었을까",
    "intro": "앤트로픽이 21일 클로드 소넷 5.6과 오퍼스 5.6을 출시하고 무료 계정의 기본 모델을 소넷 5.6으로 바꿨다. 회사 측 코딩 평가에서 소넷의 점수는 5.5 버전의 42.2%에서 52.1%로 올랐다. API 토큰 단가는 그대로지만, 클로드 코드 기본 설정에서는 소넷이 더 많은 도구를 불러와 작업당 비용이 전작보다 약 10% 늘었다고 회사는 설명했다.",
    "introSources": [
      [
        "앤트로픽 발표와 평가표",
        "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
      ],
      [
        "전자신문 출시 보도",
        "https://www.etnews.com/20261222000002"
      ],
      [
        "GitHub Copilot 지원 범위",
        "https://github.blog/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/"
      ]
    ],
    "followups": [
      "claude",
      "skills",
      "water",
      "voucher"
    ],
    "rail": [
      {
        "title": "음성 연구에 써볼 도구",
        "entries": [
          "kirinki",
          "haas",
          "techo"
        ]
      },
      {
        "title": "AI에 일을 맡기기 전에",
        "entries": [
          "roam",
          "booking",
          "proof"
        ]
      },
      {
        "title": "연말에 달라지는 일정",
        "entries": [
          "army",
          "snow",
          "storm"
        ]
      },
      {
        "title": "세계 주요 뉴스",
        "entries": [
          "un",
          "coal",
          "gaza"
        ]
      }
    ],
    "experiment": {
      "title": "마이크 네 개의 간격을 바꿔도 받침대 중심은 그대로일까",
      "body": "소넷 5.6에 가상의 정사각형 마이크 배열을 그려 달라고 해 보자. 판의 중심을 원점으로 두고 한 변이 80㎜인 정사각형을 가로·세로 축에 맞춰 그린 뒤 꼭짓점마다 지름 8㎜의 구멍을 표시한다. 이어 변만 100㎜로 바꿔 달라고 한다. 구멍 중심의 가로·세로 좌표는 각각 ±40㎜에서 ±50㎜로 바뀌고 네 좌표의 평균은 두 축 모두 0이어야 한다. 무료 계정에서는 각 구멍의 좌표를 표로 받아 확인하고, 3D Builds 베타를 쓸 수 있다면 모형의 구멍 지름까지 대조해 보자.",
      "sources": [
        [
          "Claude 3D Builds 사용법",
          "https://claude.com/resources/articles/claude-3d-builds"
        ],
        [
          "SODA 발화·도래 방향 연구",
          "https://fromm-finnn.github.io/kdcpf/#/project/proj-soda"
        ]
      ]
    },
    "entries": [
      {
        "id": "claude",
        "section": "tech",
        "title": "클로드 5.6, 코딩 과제별 성적과 API 요금은 어떻게 달라졌나",
        "tag": "상용 모델 · 정식 출시",
        "body": "앤트로픽의 코딩 평가 FrontierCode 2.0 Main에서 오퍼스의 점수는 5.5 버전 47.3%에서 5.6 버전 57.6%로 올랐다. 소넷도 9.9%포인트 올랐지만, 터미널 작업을 평가한 Terminal-Bench 4.1에서는 68.8%에서 67.9%로 소폭 하락했다. 앤트로픽은 비용이 중요한 작업에서는 소넷 5.6의 추론 강도를 Low로 낮춰 보라고 권했다. 100만 토큰당 API 요금은 소넷이 입력 2달러·출력 10달러, 오퍼스가 입력 4달러·출력 20달러다. 두 모델 모두 추론을 끄는 요청에는 오류를 반환한다. GitHub Copilot 개인 계정에서는 Pro부터 소넷을, Pro+부터 오퍼스를 순차적으로 쓸 수 있다.",
        "sources": [
          [
            "앤트로픽 평가·API 단가",
            "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
          ],
          [
            "GitHub 지원 요금제",
            "https://github.blog/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/"
          ],
          [
            "전자신문",
            "https://www.etnews.com/20261222000002"
          ]
        ]
      },
      {
        "id": "builds",
        "section": "tech",
        "title": "클로드에 스케치를 올리고 부품을 하나씩 분리해 본다",
        "tag": "3D Builds · 유료 베타",
        "body": "클로드 Pro·Max·Ultra 이용자는 대화창에서 3D Builds를 지정하고 사진이나 스케치에 치수를 덧붙여 입체 모형을 만들 수 있다. 부품을 떼어 조립 순서를 살펴보거나 힘을 줄 때 휘기 쉬운 지점을 미리 확인한 뒤 3D 프린팅이나 CAD 작업용 파일로 내려받는다. 앤트로픽은 하중을 받는 부품의 경우 실제 시제품으로도 시험하라고 안내한다.",
        "sources": [
          [
            "앤트로픽 설계 예시와 사용법",
            "https://claude.com/resources/articles/claude-3d-builds"
          ]
        ]
      },
      {
        "id": "mobile",
        "section": "tech",
        "title": "구글 안티그래비티, 휴대폰에서 코드 변경을 살펴보고 작업을 승인한다",
        "tag": "Android · iOS",
        "body": "구글이 21일 안티그래비티 모바일 앱을 출시했다. 개발자는 구글의 원격 환경에서 작업을 시작하거나 연결해 둔 PC의 프로젝트를 열어 변경 전후를 비교하고 추가 지시를 내릴 수 있다. 한국에서는 Android 14 이상 또는 iOS·iPadOS 26 이상 기기와 개인 구글 계정으로 시작할 수 있다. Pro와 Ultra는 이용 한도가 더 높다.",
        "sources": [
          [
            "구글 출시 공지",
            "https://antigravity.google/blog/antigravity-mobile/"
          ],
          [
            "기기·요금제별 기능",
            "https://antigravity.google/product/antigravity-mobile/"
          ],
          [
            "지원 국가와 계정",
            "https://antigravity.google/docs/faq/"
          ]
        ]
      },
      {
        "id": "roam",
        "section": "tech",
        "title": "Pi Roam, 동료와 같은 에이전트 작업 화면을 공유한다",
        "tag": "공개 알파",
        "body": "Pi Roam은 메일 정리나 일정 관리 같은 앱을 만들어 다른 사람과 함께 쓰는 작업 공간이다. 맥 앱이나 직접 운영하는 서버로 시작할 수 있다. 윈도우 빌드는 실험 단계이며 리눅스에서는 웹으로 접속한다. 원격 연결을 돕는 Radius는 선택형 유료 서비스다. 개발사는 현재 앱 안의 역할 설정으로는 에이전트의 컴퓨터 접근을 제한할 수 없다고 밝혔다.",
        "sources": [
          [
            "개발사 공개 범위와 제약",
            "https://earendil.com/posts/pi-roam/"
          ],
          [
            "Pi Roam 시작 안내",
            "https://pi.dev/roam"
          ]
        ]
      },
      {
        "id": "kirinki",
        "section": "tech",
        "title": "영어로 약속 시간을 정정하면 처음 말한 시각을 지우는 Kirinki",
        "tag": "음성 인식 · 공개 가중치",
        "body": "Feanor Labs는 영어 받아쓰기 도구 Kirinki의 편집 예시를 공개했다. 일곱 시라고 했다가 여덟 시 반으로 고친 문장에서 마지막 시각만 남겼다. 편집 모델은 이미 인식한 단어를 남기거나 지우고 대소문자와 문장부호를 고친다. 처음부터 빠진 단어를 새로 만들 수는 없다. iOS 17 이상이나 애플 실리콘 맥의 macOS 14 이상에서 74.15MB짜리 Core ML 압축 파일로 시험할 수 있다. 음성 인식 모델은 CC BY 4.0, 편집 모델은 Apache 2.0이다.",
        "sources": [
          [
            "Kirinki 모델 카드·라이선스",
            "https://huggingface.co/FeanorLabs/Kirinki-110M"
          ]
        ]
      },
      {
        "id": "haas",
        "section": "tech",
        "title": "일본어 받아쓰기 모델, 168MiB로 압축하니 문자 오류율 4.03%에서 4.97%로",
        "tag": "음성 인식 · Apache 2.0",
        "body": "Studio Yebisu가 Haas-ja 1.5를 압축한 비공식 파생 모델을 공개했다. 제작자가 FLEURS 일본어 시험 음성 650개를 그대로 받아쓰게 했을 때 문자 오류율은 원본 4.03%, 322.85MiB짜리 4비트판 4.06%, 168.05MiB짜리 삼진 가중치 모델 4.97%였다. 파이썬 3.11과 전용 PyTorch 코드로 WAV 파일을 읽는다. 실행 중에는 가중치를 풀어 쓰므로 CPU 시험에서 메모리는 최대 약 2.11GiB가 필요했다.",
        "sources": [
          [
            "배포 파일·평가 조건",
            "https://huggingface.co/StudioYebisu-ship-it/Haas-ja-v1.5-Ternary-4bit"
          ]
        ]
      },
      {
        "id": "draft",
        "section": "tech",
        "title": "Qwen4가 한 번에 확인하고 채택한 토큰은 평균 4.02개",
        "tag": "텐센트 DSpine2 · Apache 2.0",
        "body": "텐센트의 DSpine2는 Qwen4-35B-A3B가 이어 쓸 내용을 먼저 제안하는 6억 매개변수짜리 보조 모델이다. 본 모델이 검토할 후보 토큰 일곱 개를 나란히 만든다. 텐센트가 질문 3천 개로 시험한 결과, 본 모델이 더한 토큰까지 포함해 검증 한 번에 평균 4.02개를 확정했다. 실제 응답 시간은 별도 측정이 필요하다. SGLang에서 본 모델과 초안 가중치를 함께 불러 시험할 수 있다.",
        "sources": [
          [
            "텐센트 모델 카드",
            "https://huggingface.co/tencent/Qwen4-35B-A3B-DSpine2-b8"
          ],
          [
            "SGLang 구동 예시",
            "https://github.com/Tencent/DSpine"
          ],
          [
            "가중치 라이선스",
            "https://huggingface.co/tencent/Qwen4-35B-A3B-DSpine2-b8/blob/main/LICENSE.txt"
          ]
        ]
      },
      {
        "id": "techo",
        "section": "git",
        "title": "HuskerMinion/techo5",
        "tag": "로컬 음성 비서 · MIT",
        "body": "에코 쇼를 집 안의 Home Assistant에 연결하는 프로젝트다. 호출어 두 개에 서로 다른 비서를 연결할 수 있고 음성 처리도 로컬로 구성하면 인터넷이 끊겨도 동작한다. 21일 공개한 1.6.85는 에코 쇼 5 2세대에서 리눅스 6.18을 지원한다. 호환 기기가 있으면 직접 녹음한 호출어를 정면과 옆에서 각각 10번씩 재생해 방향에 따른 인식 차이를 확인해 볼 만하다.",
        "sources": [
          [
            "저장소·지원 기기",
            "https://github.com/HuskerMinion/techo5"
          ],
          [
            "1.6.85 변경점",
            "https://github.com/HuskerMinion/techo5/releases/tag/v1.6.85"
          ],
          [
            "GitHub Trending",
            "https://github.com/trending"
          ]
        ],
        "stars": 1686,
        "growth": 158
      },
      {
        "id": "fs",
        "section": "git",
        "title": "deepseek-ai/3FS",
        "tag": "분산 저장소 · MIT",
        "body": "다수의 SSD와 고속 RDMA 네트워크를 묶어 AI 학습·추론용 데이터를 공급한다. vnext 브랜치에서는 언어 모델이 이전 계산을 재사용할 때 쓰는 캐시를 전용 클라이언트가 저장소에서 직접 읽는다. 21일 빌드 문서의 최소 러스트(Rust) 버전이 1.95로 바뀌었다. 여러 서버로 음성 모델을 학습한다면 먼저 작은 녹음 파일을 하나씩 읽을 때와 묶어 읽을 때 GPU가 데이터를 기다리는 시간을 비교해 보자.",
        "sources": [
          [
            "저장 구조와 설치 환경",
            "https://github.com/deepseek-ai/3FS"
          ],
          [
            "21일 문서 변경",
            "https://github.com/deepseek-ai/3FS/commit/a17ef08a098acd5427c9179dbed7c3d82335e3f7"
          ],
          [
            "GitHub Trending",
            "https://github.com/trending"
          ]
        ],
        "stars": 11556,
        "growth": 482
      },
      {
        "id": "men",
        "section": "git",
        "title": "MengTo/Skills",
        "tag": "영상 편집 · MIT",
        "body": "영상과 3D 화면을 만들 때 코딩 도구에 전달할 작업 지침을 모았다. 최근에는 대화가 끝나고 화면을 전환할 때 앞서 쓴 그림이 다시 나오는지 표시하는 검토 절차를 추가했다. 음성 방향 시연 영상이라면 화자가 고개를 돌린 뒤에도 이전 방향을 가리키는 화살표가 다시 등장하는지 확인하는 데 응용할 수 있다.",
        "sources": [
          [
            "시연과 도구 목록",
            "https://github.com/MengTo/Skills"
          ],
          [
            "영상 검토 절차 변경",
            "https://github.com/MengTo/Skills/commit/b94a46da91b50358f961db38ad27c37ac10beb69"
          ],
          [
            "GitHub Trending",
            "https://github.com/trending"
          ]
        ],
        "stars": 12336,
        "growth": 550
      },
      {
        "id": "scene",
        "section": "git",
        "title": "scenario-labs/skills",
        "tag": "미디어 제작 · MIT",
        "body": "Scenario에 연결한 에이전트로 영상에 효과음을 붙이고 생성 전에 가격을 확인할 수 있다. 0.64.0에는 만화의 각 칸을 점검하는 기능이 추가됐다. 지침은 공개돼 있고 생성 서비스 비용은 별도다. 음성 위변조 탐지 시연용으로 같은 대사에 서로 다른 배경음을 섞어 판정이 바뀌는지 비교해 볼 수 있다.",
        "sources": [
          [
            "음향 기능과 비용 확인",
            "https://github.com/scenario-labs/skills"
          ],
          [
            "0.64.0 릴리스",
            "https://github.com/scenario-labs/skills/releases/tag/skills-v0.64.0"
          ],
          [
            "GitHub Trending",
            "https://github.com/trending"
          ]
        ],
        "stars": 5619,
        "growth": 102
      },
      {
        "id": "doc",
        "section": "git",
        "title": "hyeonsang010716/OpenDocKit",
        "tag": "한국어 문서 변환 · MIT",
        "body": "HWP·HWPX, PDF와 스프레드시트를 마크다운으로 바꾸는 파이썬 도구다. 0.4.5에서는 한글 양식의 빈칸을 남기는 옵션을 추가하고 엑셀에서 취소선을 그은 문구도 구분한다. 파이썬 3.11.5 이상에서 별도 GPU 없이 시험할 수 있다. 실험 결과표 한가운데 빈칸을 두고 변환한 뒤 바로 옆 수치가 원래 열에 남는지 살펴보자.",
        "sources": [
          [
            "저장소",
            "https://github.com/hyeonsang010716/OpenDocKit"
          ],
          [
            "0.4.5 변경 사항",
            "https://github.com/hyeonsang010716/OpenDocKit/releases/tag/v0.4.5"
          ],
          [
            "PyPI 실행 환경",
            "https://pypi.org/project/opendockit/0.4.5/"
          ]
        ],
        "stars": 146
      },
      {
        "id": "water",
        "section": "kr-ai",
        "title": "서울시, 새해부터 유량계 647대로 수도관 물 흐름을 1분마다 확인",
        "tag": "상수도 · 1월 가동",
        "body": "서울아리수본부가 1월 1일부터 유량계 647대의 측정값을 모으는 주기를 10분에서 1분으로 줄인다. AI가 계절과 요일, 시간대별 평소 사용량을 학습해 갑작스러운 변화를 발견하면 담당자에게 알린다. 평소보다 물이 많이 흐르는 구간을 일찍 찾아 현장 확인과 누수 복구를 앞당기는 게 목표다.",
        "sources": [
          [
            "서울시 보도자료",
            "https://www.seoul.go.kr/news/news_report.do?bbsNo=158&nttNo=472605"
          ],
          [
            "뉴스핌 취재",
            "https://www.newspim.com/news/view/20261221000145"
          ]
        ]
      },
      {
        "id": "factory",
        "section": "kr-ai",
        "title": "로봇을 몇 대, 어디에 놓을까…중소 제조업체 22곳에서 모의실험",
        "tag": "피지컬 AI · 제조",
        "body": "과기정통부와 중기부가 중소 제조기업 22곳의 생산이 지연되는 공정을 찾아 로봇을 배치할 위치와 적정 대수를 모의실험으로 산출했다. 내년에는 스마트공장 구축 지원사업과 연결할 계획이다. 21일 피지컬 AI 얼라이언스 총회에서는 여러 회사가 현장 데이터를 서로 재사용할 수 있게 하는 지침 초안도 공개했다.",
        "sources": [
          [
            "과기정통부 성과보고회",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148978434"
          ]
        ]
      },
      {
        "id": "booking",
        "section": "kr-ai",
        "title": "서울시, 테니스장 선착순 예약에 AI 비서 피클 접속 제한",
        "tag": "공공서비스 · 접근 제한",
        "body": "파이낸셜뉴스가 21일 서울시를 취재한 결과, 시는 공공서비스예약에 피클을 통해 들어오는 접속을 대부분 차단했다. 테니스장과 파크골프장처럼 자리가 빨리 차는 시설에서 자동으로 예약하는 이용자에게 기회가 쏠릴 수 있다는 이유다. 시는 다른 접속 방식이 등장하는지도 살피고 있다고 밝혔다.",
        "sources": [
          [
            "파이낸셜뉴스 서울시 취재",
            "https://www.fnnews.com/news/202612211823075536"
          ]
        ]
      },
      {
        "id": "deepx",
        "section": "kr-ai",
        "title": "딥엑스, 차세대 기기용 AI 칩에 삼성 2나노 공정과 램버스 메모리 기술 적용",
        "tag": "반도체 · 개발 단계",
        "body": "삼성전자가 공개한 협업 사례에 따르면 딥엑스는 차세대 DX-M2를 삼성 2나노 GAA 공정과 램버스 LPDDR5X 기술로 개발 중이다. 로봇과 공장 자동화에 쓰이는 기존 DX-M1의 조합은 5나노와 LPDDR5였다. 기기 안에서 생성 AI를 돌릴 때 늘어나는 데이터 전송량을 감당하는 게 새 설계의 목표다.",
        "sources": [
          [
            "삼성 반도체 기술 블로그",
            "https://semiconductor.samsung.com/news-events/tech-blog/success-story-scaling-edge-ai-with-safetm-collaboration/"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261221120000017"
          ]
        ]
      },
      {
        "id": "store",
        "section": "kr-ai",
        "title": "상품 발주부터 배송까지, 점주 업무 23개 중 18개를 자동화한 사례",
        "tag": "소상공인 · 22일 행사",
        "body": "중기부가 22일 서울 강남구 섬유센터에서 소상공인 AI+ 페스타를 연다. 경진대회 본선에 오른 20개 업체가 활용 사례를 소개한다. 이 가운데 새롭은 발주와 재고 관리, 고객 응대, 배송 등 점주가 맡던 업무 23개 중 18개를 자동화했다고 밝혔다. 이 수치는 자동화한 업무 종류를 센 것으로, 근무시간이 얼마나 줄었는지는 별도로 확인해야 한다.",
        "sources": [
          [
            "중기부 행사 안내",
            "https://www.bizinfo.go.kr/sie/siea/selectSIEA430Detail.do?eventInfoId=EVEN_000000000069991"
          ],
          [
            "연합뉴스 사례 소개",
            "https://www.yna.co.kr/view/AKR20261221135400030"
          ]
        ]
      },
      {
        "id": "skills",
        "section": "global-ai",
        "title": "AI 에이전트용 스킬 4,164개에서 악성 프로그램 내려받는 코드 발견",
        "tag": "공급망 보안 · 21일 발표",
        "body": "보안업체 JFrog가 코딩 에이전트용 작업 지침을 모은 skills.sh의 인기 목록에서 유명 도구를 사칭한 스킬을 발견했다. 이 스킬들은 윈도우에서 정보를 탈취하는 프로그램을 퍼뜨렸다. 연구진이 같은 수법으로 유포됐다고 추정한 스킬은 약 9,100개다. 이 가운데 깃허브 저장소 347곳의 스킬 4,164개에서 악성 프로그램을 불러오는 코드를 직접 확인했다. 설치 수나 인기 순위만 보고 고르면 실제 배포자를 놓칠 수 있다.",
        "sources": [
          [
            "JFrog 조사 원문",
            "https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/"
          ]
        ]
      },
      {
        "id": "chips",
        "section": "global-ai",
        "title": "미 하원도 AI 칩 수출통제 법안 가결…대통령 서명 절차 남아",
        "tag": "미국 의회 · 후속",
        "body": "미 하원이 21일 상원을 통과한 AI 칩 수출통제 법안을 찬성 331표, 반대 0표로 가결했다. 첨단 칩이 규제 대상 국가에 흘러가는 것을 막기 위해 기업에 추적 의무를 부과하는 내용 등이 담겼다. BBC 보도 시점까지 트럼프 대통령은 서명 여부를 밝히지 않았다.",
        "sources": [
          [
            "BBC 하원 표결 보도",
            "https://www.bbc.com/news/articles/ckq66r34m9z0o"
          ],
          [
            "연합뉴스 워싱턴 종합",
            "https://www.yna.co.kr/view/AKR20261222015600071"
          ],
          [
            "미 하원 심의 안건",
            "https://docs.house.gov/floor/Default.aspx?date=2026-12-21"
          ]
        ]
      },
      {
        "id": "hiring",
        "section": "global-ai",
        "title": "코파일럿 도입 1년 뒤 분기별 기술직 채용 29% 감소…초급 직무에 집중",
        "tag": "노동시장 · 연구 해설",
        "body": "MIT와 마이크로소프트 연구진이 다국적 기업 5,414곳의 소프트웨어 구매 심사 일정을 활용해 코파일럿 도입 효과를 분석했다. 구매 심사 일정 때문에 도입 시기가 달라진 기업들을 비교한 결과, 도입 1년 뒤 분기별 기술직 신규 채용이 29% 줄어든 것으로 나타났다. 코딩 비중이 큰 초급 직무에 감소가 집중됐고 전체 기술직 인원과 퇴직 규모에서는 뚜렷한 변화가 없었다. 지난달 공개된 논문이 21일 다시 주목받았다.",
        "sources": [
          [
            "연구진 논문 초록",
            "https://arxiv.org/abs/2611.31083"
          ],
          [
            "연합뉴스 뉴욕 보도",
            "https://www.yna.co.kr/view/AKR20261222006800072"
          ]
        ]
      },
      {
        "id": "ada",
        "section": "global-ai",
        "title": "우주가 팽창해도 여분의 차원은 안정적일까…물리학자와 GPT-Ada가 계산했다",
        "tag": "과학 · 심사 전 논문",
        "body": "오픈AI가 21일 연구 프로그램 보이저를 통해 GPT-Ada를 사용한 물리학 논문 두 편을 소개했다. 한 연구팀은 우주의 가속 팽창을 설명하려는 M이론 모형에서 여분의 공간 차원이 조금 늘어났을 때 원래 크기로 돌아오는지 수치로 따졌다. 계산 결과는 모형이 안정적으로 유지될 조건을 좁히는 데 쓰인다. 이 모형으로 실제 우주의 팽창을 설명할 수 있을지는 추가 검증이 필요하다.",
        "sources": [
          [
            "오픈AI 연구 소개·논문 링크",
            "https://openai.com/index/gpt-ada-physics/"
          ]
        ]
      },
      {
        "id": "vending",
        "section": "global-ai",
        "title": "AI 에이전트 둘에게 자판기를 맡겼더니…모의 영업 366일 뒤 사업 가치는 얼마일까",
        "tag": "Andon Labs · 모의 평가",
        "body": "Vending-Bench 3에서는 같은 모델로 만든 에이전트 둘이 재고와 가격을 결정하고 대출과 점포 확장도 맡는다. 366일이 지난 뒤 현금과 사업 매각 가치를 더하고 부채를 뺀다. 시작 가치는 5,550달러였다. 모델마다 여섯 번씩 실행한 평균은 GPT-6.3 Astra가 7만 3,596달러, Claude Fable 5.2가 1만 2,961달러였다. 참가 모델 19종 중 7종은 시작 금액도 지키지 못했다.",
        "sources": [
          [
            "Andon Labs 평가 방식과 점수",
            "https://andonlabs.com/evals/vending-bench-3"
          ]
        ]
      },
      {
        "id": "forum",
        "section": "global-ai",
        "title": "엔비디아와 SpaceXSI, 프런티어 모델 포럼에 합류",
        "tag": "산업 협력",
        "body": "첨단 AI 안전 문제를 다루는 프런티어 모델 포럼이 21일 엔비디아와 SpaceXSI의 가입을 발표했다. 기존 회원인 아마존·앤트로픽·구글·메타·마이크로소프트·오픈AI와 함께 모델 개발 단계에서 발견한 위험이 에이전트로 배포된 뒤에도 잘 통제되는지 살피고 기업 간에 공유할 기준을 정리할 계획이다.",
        "sources": [
          [
            "포럼 공식 발표",
            "https://www.frontiermodelforum.org/updates/announcement-nvidia-and-spacexsi-join-the-frontier-model-forum/"
          ]
        ]
      },
      {
        "id": "voucher",
        "section": "dom",
        "title": "내년 농식품 바우처, 4인 가구 월 12만 5천 원…국산 수산물도 포함",
        "tag": "생활 지원 · 신청 시작",
        "body": "농식품부가 21일부터 내년도 바우처 신청을 받는다. 생계급여 가구 중 임산부·영유아·아동·34세 이하 청년이 있는 가구가 대상이다. 1인 가구는 월 4만 원에서 5만 원으로, 4인 가구는 10만 원에서 12만 5천 원으로 오른다. 내년부터는 월 지원금의 20%까지 다음 달로 넘길 수 있다. 주소지 행정복지센터나 바우처 누리집에서 신청할 수 있다. 올해 이용 가구는 자격 확인을 거쳐 자동으로 받는다.",
        "sources": [
          [
            "농식품부 대상·신청 방법",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148978417"
          ],
          [
            "브릿지경제",
            "https://www.viva100.com/article/20261222500004"
          ]
        ]
      },
      {
        "id": "campus",
        "section": "dom",
        "title": "중앙대·부산대·연세대 학생총회, 대법원장 탄핵소추 규탄 결의",
        "tag": "사회 · 대학가",
        "body": "고려대에 이어 21일 밤부터 22일 아침 사이 중앙대·부산대·연세대 학생총회가 국회의 조희대 대법원장 탄핵소추를 규탄하는 결의안을 채택했다. 중앙대에서는 참석자 2,803명 중 2,521명이 찬성했다. 연세대에서는 밤샘 토론 끝에 표결 당시 재석 2,780명 중 2,714명이 찬성표를 던졌다.",
        "sources": [
          [
            "연합뉴스 세 대학 종합",
            "https://www.yna.co.kr/view/AKR20261222011600004"
          ],
          [
            "파이낸셜뉴스 현장 보도",
            "https://www.fnnews.com/news/202612220622043518"
          ]
        ]
      },
      {
        "id": "ppi",
        "section": "dom",
        "title": "11월 생산자물가 0.4% 하락…소비자가 체감하는 가격은 왜 더디게 움직일까",
        "tag": "한국은행 · 잠정치",
        "body": "한국은행이 22일 공개한 11월 생산자물가지수는 2020년을 100으로 놓았을 때 129.27로, 한 달 전보다 0.4% 내렸다. 7월 이후 첫 하락이다. 축산물은 4.9%, 석탄·석유제품은 1.4% 하락했다. 한은은 석유·화학제품처럼 생산에 쓰이는 재료 가격이 여전히 높아 그동안 쌓인 원가 부담이 나중에 소비자가격에 반영될 수 있다고 설명했다.",
        "sources": [
          [
            "연합뉴스 한국은행 설명",
            "https://www.yna.co.kr/view/AKR20261221149700002"
          ],
          [
            "중앙신문 품목별 통계",
            "https://www.jasm.co.kr/news/view/328848/"
          ]
        ]
      },
      {
        "id": "seoul",
        "section": "dom",
        "title": "서울 아파트 11월 매매 3,287건…아직 신고 기한이 남았다",
        "tag": "주택 · 중간 집계",
        "body": "서울시가 22일 공개한 11월 매매 건수는 10월 4,483건보다 26.7% 적다. 같은 기간 전월세 거래도 15.4% 줄어 1만 5,464건으로 집계됐다. 다만 12월 15일까지 들어온 신고를 집계한 값이다. 계약 후 30일 안에 신고할 수 있어 11월 하순 거래가 더해지면 감소 폭이 달라질 수 있다.",
        "sources": [
          [
            "연합뉴스 서울시 실거래 동향",
            "https://www.yna.co.kr/view/AKR20261221165100004"
          ]
        ]
      },
      {
        "id": "home",
        "section": "dom",
        "title": "내년부터 서민금융 복합지원 상담 때 공공임대·전월세 지원도 연결",
        "tag": "금융위 · 지원 계획",
        "body": "금융위원회가 21일 대전 서민금융 복합지원센터를 열고 내년도 지원 계획을 발표했다. 채무 조정이나 고용·복지 상담과 함께 주거 지원을 연계한다. 일반 신용카드와 햇살론카드를 모두 발급받기 어려운 이용자를 위한 월 50만 원 한도 카드는 아직 출시를 검토하는 단계다.",
        "sources": [
          [
            "금융위원회 업무계획",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148978411"
          ]
        ]
      },
      {
        "id": "army",
        "section": "dom",
        "title": "연말 병무서비스 중단 기간에는 정부24 병적증명서 발급도 제한",
        "tag": "행정 · 12월 31일부터",
        "body": "병무청이 전산 시스템을 교체하면서 12월 31일 오후 6시부터 1월 4일 오전 9시까지 민원 신청과 조회를 중단한다. 병무청 앱과 병무민원포털은 물론 정부24에서 병적증명서를 발급받는 일도 제한된다. 병무청은 이 기간에 출국할 국외여행 허가 대상자에게 29일까지 신청하고 중단 전에 허가를 받아 두라고 안내했다.",
        "sources": [
          [
            "병무청 사전 안내",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148978401"
          ]
        ]
      },
      {
        "id": "snow",
        "section": "dom",
        "title": "뚝섬·여의도 한강 눈썰매장, 24일에서 31일로 개장 연기",
        "tag": "서울 · 나들이",
        "body": "서울시가 두 한강공원 눈썰매장의 개장일을 일주일 미뤘다. 시설을 설치하고 19일부터 눈을 만들기 시작했지만 포근한 날씨로 슬로프를 채울 눈을 충분히 확보하기 어려웠다. 두 곳 모두 성탄절에는 운영하지 않는다.",
        "sources": [
          [
            "서울시 개장일 안내",
            "https://www.seoul.go.kr/news/news_report.do?bbsNo=158&nttNo=472645"
          ],
          [
            "디지털타임스",
            "https://www.dt.co.kr/article/12101810"
          ]
        ]
      },
      {
        "id": "un",
        "section": "world",
        "title": "유엔 안보리, 캐서린 폴라드를 두 달 임기의 임시 사무총장으로 추천",
        "tag": "유엔 · 총회 승인 대기",
        "body": "유엔 안전보장이사회가 구테흐스 사무총장의 연말 퇴임을 앞두고 후임에 합의하지 못했다. 21일 안보리는 예산 업무를 총괄해 온 가이아나 출신 캐서린 폴라드 사무차장을 만장일치로 추천했다. 총회가 승인하면 내년 1월 1일부터 2월 28일까지 유엔을 이끈다. 유엔 창설 이래 여성이 수장 자리를 맡는 첫 사례가 된다. 결의안은 폴라드를 차기 정식 사무총장 후보에서 제외했다.",
        "sources": [
          [
            "AP 통신",
            "https://apnews.com/article/fbb80c64c40c1ef6858bf903caf2fe25"
          ],
          [
            "연합뉴스 유엔 취재",
            "https://www.yna.co.kr/view/AKR20261222011451072"
          ]
        ]
      },
      {
        "id": "coal",
        "section": "world",
        "title": "미국, 수입 무연탄에 100% 관세…한국산은 합산 15%",
        "tag": "미국 · 무역",
        "body": "트럼프 미국 대통령이 21일 수입 무연탄에 원칙적으로 100%의 관세를 부과하는 포고문을 발표했다. 한국·일본·대만·EU 등에서 온 제품은 기본 관세에 이번 추가 관세를 합쳐 15%를 적용한다. 철강 제조에 쓰이는 원료의 공급을 미국 안에서 확보하려는 조치로, 내년 1월 11일 미국 동부시간 0시 1분부터 적용된다.",
        "sources": [
          [
            "백악관 포고문 제1~3항",
            "https://www.whitehouse.gov/presidential-actions/2026/12/adjusting-imports-of-anthracite-coal-into-the-united-states/"
          ],
          [
            "연합뉴스 워싱턴 보도",
            "https://www.yna.co.kr/view/AKR20261222014400071"
          ]
        ]
      },
      {
        "id": "nkorea",
        "section": "world",
        "title": "북한, 연말 전원회의에서 핵전력 강화 추가 조치 결정",
        "tag": "한반도 · 22일 보도",
        "body": "북한이 18~21일 노동당 전원회의를 열고 핵전력 강화 방침을 재확인했다고 조선중앙통신이 22일 전했다. 김정은 국무위원장은 추가 조치를 결정했다고 밝혔지만 세부 내용은 공개하지 않았다. 트럼프 미국 대통령이 앞서 언급한 내년 북미 정상회담 가능성에 대해서도 이번 발표에는 직접적인 답변이 없었다.",
        "sources": [
          [
            "연합뉴스 전원회의 보도",
            "https://www.yna.co.kr/view/AKR20261222013200504"
          ],
          [
            "머니투데이 외교·안보 취재",
            "https://www.mt.co.kr/politics/2026/12/22/2026122207211528100"
          ]
        ]
      },
      {
        "id": "gaza",
        "section": "world",
        "title": "가자지구 세 곳 피격…피란처로 쓰이던 유엔 건물에서도 사망자",
        "tag": "중동 · 현지 집계",
        "body": "가자지구 보건 당국과 구조대는 이스라엘군의 21일 공격으로 팔레스타인인 최소 7명이 숨졌다고 밝혔다. 가자시티에서 피란 가족이 머물던 폐쇄된 유엔 사무소 건물에서도 어린이 등 3명이 숨졌다고 민방위대가 전했다. 이스라엘군은 세 차례 공격 모두 하마스 전투원을 겨냥했다고 밝혔다.",
        "sources": [
          [
            "BBC 현장 집계·이스라엘군 입장",
            "https://www.bbc.com/news/articles/cmlyy90dlxdvo"
          ],
          [
            "AP 통신 중동 종합",
            "https://apnews.com/article/b10a84fb9b0d4e5a3e0a7d70a3e9bfd7"
          ]
        ]
      },
      {
        "id": "storm",
        "section": "world",
        "title": "시애틀에 눈 13㎝…성탄절 이동 앞두고 항공편 수백 편 취소",
        "tag": "북미 · 겨울 폭풍",
        "body": "20일 미국 시애틀에 약 13㎝의 눈이 내리면서 공항 제설이 지연됐다. BBC가 인용한 항공편 추적 자료에 따르면 21일에도 시애틀을 오가는 항공편이 200편 넘게 취소됐다. 워싱턴·오리건·캘리포니아주에서는 정전 피해도 이어졌다. 미국과 캐나다 당국은 연휴 이동객에게 강풍과 폭설로 인한 교통 차질을 예고했다.",
        "sources": [
          [
            "AP 통신 시애틀 취재",
            "https://apnews.com/article/885be61e6c0e074468f9e9383ce9c439"
          ],
          [
            "BBC 항공편·정전 현황",
            "https://www.bbc.com/news/articles/cq6228l377mdo"
          ]
        ]
      },
      {
        "id": "oil",
        "section": "world",
        "title": "중동 공급 차질 우려 속 브렌트유 90.61달러 마감",
        "tag": "에너지 · 21일 종가",
        "body": "런던 ICE에서 내년 2월 인도분 브렌트유가 전 거래일보다 0.66% 오른 배럴당 90.61달러에 거래를 마쳤다. 뉴욕의 내년 1월 인도분 서부텍사스산원유는 0.85% 오른 81.94달러였다. 중동 유조선과 항만 시설 피격으로 공급 차질 우려가 커졌지만 내년에는 공급이 수요를 웃돌 수 있다는 전망이 상승 폭을 제한했다.",
        "sources": [
          [
            "연합뉴스 원유시장 마감",
            "https://www.yna.co.kr/view/AKR20261222008400072"
          ]
        ]
      },
      {
        "id": "market",
        "section": "world",
        "title": "뉴욕 3대 지수 나흘 연속 상승…S&P 500은 7,349.16",
        "tag": "미국 증시 · 21일 종가",
        "body": "뉴욕증시에서 S&P 500은 전 거래일보다 0.66% 오른 7,349.16, 나스닥은 0.52% 오른 25,017.28로 마감했다. 다우도 0.45% 올랐다. 알파벳과 메타가 지수 상승을 이끌었지만 미국 의회의 AI 칩 수출 규제 논의 속에 반도체주 등락은 엇갈렸다.",
        "sources": [
          [
            "연합뉴스 종가 집계",
            "https://www.yna.co.kr/view/AKR20261222009351072"
          ],
          [
            "AP 통신 시장 분석",
            "https://apnews.com/article/b38ea75d49b6660d3d5aabbbf79791b2"
          ]
        ]
      },
      {
        "id": "proof",
        "section": "talk",
        "title": "AI 답변의 근거가 한글 문서 표 안에 있다면",
        "tag": "PyTorchKR · 구현 제안",
        "body": "PyTorchKR에 올라온 글은 PDF에서 검색한 문장을 원문 위에 표시하려고 단어의 좌표를 함께 저장하는 방법을 소개했다. 21일 달린 댓글은 한글 문서에서는 파일을 여는 환경에 따라 줄과 쪽이 달라질 수 있다고 짚었다. 문단에는 구역과 문단 번호를, 표에는 표 번호와 셀의 행·열을 기록하자는 제안이다.",
        "sources": [
          [
            "원문과 한글 문서 관련 댓글",
            "https://discuss.pytorch.kr/t/rag-pdf/12846"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "숫자가 여러 번 나오는 시험 성적표로 확인해 보자. 같은 값이 적힌 칸이 셋일 때도 정확한 장비명과 시험 조건이 있는 행으로 돌아갈 수 있어야 한다."
          ]
        ],
        "related": "doc"
      },
      {
        "id": "access",
        "section": "talk",
        "title": "핀란드 이용자가 새 안티그래비티 앱을 찾지 못한 이유",
        "tag": "Hacker News · 설치 경험",
        "body": "핀란드에서 구글 플레이를 열어 본 한 이용자는 기다리던 안티그래비티 앱이 보이지 않았다고 적었다. 구글 공식 안내를 보면 유럽경제지역과 영국, 스위스는 현재 모바일 앱 배포 대상에서 빠져 있다. 한국은 지원 목록에 들어 있다.",
        "sources": [
          [
            "사용자 댓글",
            "https://news.ycombinator.com/item?id=50997021"
          ],
          [
            "구글 지역별 지원표",
            "https://antigravity.google/docs/faq/"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "해외 동료와 같은 작업 화면을 공유할 계획이라면 각자 쓰는 계정과 앱스토어에서 설치할 수 있는지부터 확인할 필요가 있다."
          ]
        ],
        "related": "mobile"
      },
      {
        "id": "limits",
        "section": "talk",
        "title": "Pi Roam의 역할 설정은 내 컴퓨터의 어디까지 적용될까",
        "tag": "Tao of Mac · 직접 사용",
        "body": "맥에서 Pi Roam을 시험한 개발자는 세션을 공유하는 방식에 좋은 평가를 내렸다. 다만 실행 환경을 격리하는 변경을 계속 유지하려 하자 맥 앱 서명이 깨졌다고 적었다. 제작사도 알파 버전에서 역할별 권한은 앱 내부에 적용되며 에이전트가 셸에서 실행하는 작업까지 제한하지는 않는다고 설명했다.",
        "sources": [
          [
            "개발자 사용기",
            "https://taoofmac.com/space/links/2026/12/21/1757"
          ],
          [
            "Hacker News 토론",
            "https://news.ycombinator.com/item?id=50993391"
          ],
          [
            "제작사 알파 버전 안내",
            "https://earendil.com/posts/pi-roam/"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "회의 자료를 보는 권한과 그 자료가 놓인 컴퓨터에서 파일을 바꾸는 권한은 각각 점검해야 한다. 팀 시험에는 공개 예제만 담은 별도 환경이 적합하다."
          ]
        ],
        "related": "roam"
      },
      {
        "id": "sim",
        "section": "talk",
        "title": "자판기 사업의 성패를 가른 건 손님을 읽는 능력일까, 게임 규칙을 읽는 능력일까",
        "tag": "Hacker News · 평가 토론",
        "body": "Vending-Bench 3 개발자는 두 에이전트가 협상과 재투자로 사업을 키웠다고 설명했다. 한 댓글은 모델이 가상 고객의 구매 규칙을 알아냈다면 현실에서도 비슷한 결과가 나올지 물었다. 평가팀은 이전 버전에서 드러난 수요 모형의 허점을 고쳤으며 이번 평가에서는 해당 허점을 이용한 정황을 찾지 못했다고 밝혔다.",
        "sources": [
          [
            "개발자 글과 질문",
            "https://news.ycombinator.com/item?id=50960488"
          ],
          [
            "평가팀 실험 설명",
            "https://andonlabs.com/evals/vending-bench-3"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "같은 자판기로 시작하되 손님이 몰리는 요일을 예고 없이 바꿔 보면 어떨까. 매출이 떨어진 뒤 발주량과 가격을 조정하기까지 걸린 시간도 비교할 수 있다."
          ]
        ],
        "related": "vending"
      },
      {
        "id": "arabic",
        "section": "talk",
        "title": "PDF 표에서 아랍어가 거꾸로 나왔다는 제보, 어디까지 고쳤나",
        "tag": "PyTorchKR · 오류 제보와 답변",
        "body": "OpenDocKit 소개 글에 아랍어가 반대 방향으로 표시된다는 댓글이 달렸다. 제작자는 20일 PDF 표에서 확인한 문제를 0.4.5에서 고쳤다고 답하고 다른 형식에서도 같은 문제가 있는지 물었다. 릴리스 기록에는 히브리어와 페르시아어, 우르두어 표도 수정 대상에 올라 있다.",
        "sources": [
          [
            "사용자 제보와 제작자 답변",
            "https://discuss.pytorch.kr/t/hwp-markdown-opendockit-langchain-llamaindex-mcp/12505"
          ],
          [
            "버전별 수정 기록",
            "https://github.com/hyeonsang010716/OpenDocKit/releases/tag/v0.4.5"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "여러 언어가 섞인 표는 글자 방향과 열 순서를 따로 살펴야 한다. 오른쪽에서 왼쪽으로 쓰는 항목명 옆에 숫자를 넣고 변환 전후의 짝이 맞는지 확인해 보자."
          ]
        ],
        "related": "doc"
      },
      {
        "id": "install",
        "section": "talk",
        "title": "AI에게 쓸 만한 도구를 골라 달라고 할 때, 설치도 맡겨도 될까",
        "tag": "Hacker News · 개발자 우려",
        "body": "가짜 스킬이 인기 목록에 오른 사건을 두고 한 참여자는 낯선 분야의 도구를 찾아 설치하라는 포괄적인 요청이 위험할 수 있다고 지적했다. 사람이라면 설치 직전에 멈출 만한 도구도 에이전트가 그대로 받아들일 수 있다는 우려다. 이 댓글은 실제 피해를 보고한 사례가 아니다.",
        "sources": [
          [
            "Hacker News 토론",
            "https://news.ycombinator.com/item?id=50992330"
          ],
          [
            "JFrog 조사 결과",
            "https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "도구를 고르는 단계에서는 후보 목록과 배포자, 요구 권한까지만 받아 보자. 설치는 출처와 실행 내용을 검토한 뒤 별도로 승인하는 편이 안전하다."
          ]
        ],
        "related": "skills"
      }
    ],
    "notes": {
      "git": "12월 22일 07:25 KST에 GitHub 저장소 API의 누적 스타와 Trending 일간 목록의 stars today를 확인했다. OpenDocKit은 국내 개발자 토론에서 찾은 도구로 누적치만 표기했다. 연구 적용 예시는 공개 포트폴리오를 바탕으로 제안했다.",
      "talk": "PyTorchKR·Hacker News의 원글과 댓글, 개발자가 직접 쓴 사용기를 읽고 제품 문서와 대조했다. 설치 경험과 오류 제보, 적용 제안과 우려는 글쓴이 개인의 의견이다."
    },
    "footer": "한국시간 2026년 12월 22일 07:28 기준 · 직전 24시간 국내외 발표와 보도를 중심으로 네이버 뉴스와 RSS에서 소식을 찾고 정부 자료, 기업 공지, 논문, 모델 카드, GitHub와 커뮤니티 원문을 확인했다. 최근 공개된 음성 모델과 개발 도구도 포함했다. 해외 날짜는 현지 기준이다."
  },
  {
    "date": "2026-12-21",
    "edition": "아침판",
    "time": "08:00",
    "title": "미 상원, 대중 AI 칩 수출통제 강화안 통과\n클라우드 원격 이용도 허가제 추진",
    "intro": "미국 상원이 20일 첨단 AI 칩의 해외 판매와 원격 이용을 함께 규제하는 법안을 통과시켰다. 법안대로라면 중국 등 우려국 기업이 해외 데이터센터에 있는 미국 규제 대상 칩을 클라우드로 빌려 쓸 때도 일정 연산 규모부터 허가가 필요해진다. 하원은 같은 법안을 이번 주 심의 목록에 올렸다. 구체적인 연산 기준은 법이 제정된 뒤 미 상무부가 정한다.",
    "introSources": [
      [
        "미 하원 공개 법안 원문 8~9쪽",
        "https://docs.house.gov/billsthisweek/20261221/ROS26J83.pdf"
      ],
      [
        "미 상원 본회의 기록",
        "https://www.dailypress.senate.gov/saturday-december-19-2026/"
      ],
      [
        "미 하원 심의 목록",
        "https://docs.house.gov/floor/Default.aspx?date=2026-12-21"
      ],
      [
        "AP 통신",
        "https://apnews.com/article/154d0d0aa1d72b540fdd49ca5e1e7cac"
      ]
    ],
    "followups": [
      "chips",
      "spanner",
      "crop",
      "turn"
    ],
    "rail": [
      {
        "title": "연구실에서 써볼 도구",
        "entries": [
          "junie",
          "voice",
          "arabic"
        ]
      },
      {
        "title": "개발자들이 따져 본 조건",
        "entries": [
          "db",
          "lens",
          "gpu"
        ]
      },
      {
        "title": "이번 주 생활 정보",
        "entries": [
          "turn",
          "eco",
          "housing"
        ]
      },
      {
        "title": "세계 주요 뉴스",
        "entries": [
          "beirut",
          "kerch",
          "australia"
        ]
      }
    ],
    "experiment": {
      "title": "AI가 법안의 60일과 90일을 구분할까",
      "body": "하원이 공개한 법안 8~9쪽과 15쪽을 주니 로컬의 Qwen4에 읽히고, 기한을 세는 시작일과 담당 기관, 해야 할 일을 표로 정리해 보자. 원격 이용 허가 규정은 법 제정 뒤 60일 이내, 핵심 제조 장비와 시설의 첫 검토는 90일 이내다. 이어서 오늘부터 허가가 필요한 연산량이 얼마인지 물어보자. 상원 통과일을 기준으로 날짜를 세거나 원문에 없는 숫자를 지어내는지 확인하면 된다.",
      "sources": [
        [
          "수출통제 현대화 법안 원문",
          "https://docs.house.gov/billsthisweek/20261221/ROS26J83.pdf"
        ],
        [
          "미 하원 심의 목록",
          "https://docs.house.gov/floor/Default.aspx?date=2026-12-21"
        ],
        [
          "젯브레인스 측정 조건과 설치법",
          "https://blog.jetbrains.com/junie/2026/12/qwen4-35b-junie-local/"
        ]
      ]
    },
    "notes": {
      "git": "12월 21일 07:33 KST 기준. 누적 스타는 GitHub 저장소 API에서, 당일 증가량은 GitHub Trending 일간 목록에서 확인했다. 목록 밖의 Open Skydive에는 누적치만 적었다. 연구 적용 예시는 공개 포트폴리오를 바탕으로 제안했다.",
      "talk": "국내 GeekNews와 PyTorchKR, 해외 Hacker News와 레딧의 글을 읽었다. 제작 동기와 직접 구동한 경험, 공개 실험에 대한 해설을 구분했다. 소개한 의견은 각 글과 댓글을 쓴 사람의 견해다."
    },
    "footer": "한국시간 2026년 12월 21일 07:35 기준 · 직전 24시간의 국내외 보도와 발표를 중심으로 네이버 뉴스와 RSS에서 소식을 찾고, 의회 기록·정부 자료·공식 문서·모델 카드·GitHub·커뮤니티 원문을 대조했다. 최근 공개된 개발 도구와 실험도 함께 다뤘다. 해외 날짜는 현지 기준이다.",
    "entries": [
      {
        "id": "chips",
        "section": "global-ai",
        "title": "해외 데이터센터에서 AI 칩을 빌리면 최종 모회사의 본사도 따진다",
        "tag": "미국 의회 · 상원 통과",
        "body": "미 상원이 이의 없이 통과시킨 수출통제 현대화 법안(S.6088)은 원격 이용 허가 대상을 정할 때 고객의 소재지와 본사, 최종 모회사의 본사 위치를 따진다. 예컨대 중국에 본사를 둔 모회사의 해외 자회사도 연산 규모 등 조건을 충족하면 심사 대상이 될 수 있다. 법안은 제정 후 60일 안에 미 상무부가 원격 이용 허가 규정을 마련하도록 했다. 또 제정 후 90일 안에 동맹국과 협의해 수출통제가 필요한 핵심 반도체 제조 장비와 시설을 검토한다. 칩의 우회 수출을 확인하는 방법으로는 현장 재고 조사와 소프트웨어를 통한 위치 확인 등이 제시됐다.",
        "sources": [
          [
            "미 하원 공개 법안 제2~4조",
            "https://docs.house.gov/billsthisweek/20261221/ROS26J83.pdf"
          ],
          [
            "미 상원 본회의 기록",
            "https://www.dailypress.senate.gov/saturday-december-19-2026/"
          ],
          [
            "미 하원 심의 목록",
            "https://docs.house.gov/floor/Default.aspx?date=2026-12-21"
          ],
          [
            "AP 통신",
            "https://apnews.com/article/154d0d0aa1d72b540fdd49ca5e1e7cac"
          ],
          [
            "연합뉴스 국내 업계 영향",
            "https://www.yna.co.kr/view/AKR20261221001900071"
          ]
        ]
      },
      {
        "id": "android",
        "section": "global-ai",
        "title": "다른 AI 비서도 목소리로 부를 수 있을까…안드로이드 18에서 개방 준비",
        "tag": "모바일 · 개발 단계",
        "body": "안드로이드 오소리티가 안드로이드 18 첫 베타를 분석해 외부 AI 비서가 사용자가 정한 호출어를 감지하거나 화면 일부를 검색할 수 있도록 준비한 흔적을 찾았다. 분석에 쓴 픽셀 9 프로 XL에서 새 권한을 가진 앱은 없었다. 유럽연합 집행위원회가 7월 구글에 요구한 AI 비서 간 동등한 접근 조치와 맞닿은 변화다. 한국에서 언제 어떤 앱으로 쓸 수 있을지는 공개되지 않았다.",
        "sources": [
          [
            "안드로이드 오소리티 베타 분석",
            "https://www.androidauthority.com/android-18-beta-1-ai-assistant-roles-apk-teardown-3746753/"
          ],
          [
            "이데일리",
            "https://www.edaily.co.kr/News/Read?newsId=01279206645680816&mediaCodeNo=257"
          ],
          [
            "EU 집행위원회 결정 설명",
            "https://digital-strategy.ec.europa.eu/en/news/commission-provides-guidance-google-ai-interoperability-android-and-sharing-google-search-data"
          ],
          [
            "EU 안드로이드 상호운용 조치",
            "https://digital-markets-act.ec.europa.eu/businesses-portal/interoperability/alphabet-specification-proceedings-interoperability-ai-services_en"
          ]
        ]
      },
      {
        "id": "waico",
        "section": "global-ai",
        "title": "세계인공지능협력기구 초대 사무총장 선임…중국, 회원국 자체 모델 훈련 지원 약속",
        "tag": "상하이 · 19일",
        "body": "상하이에서 열린 세계인공지능협력기구 이사회가 회의 규칙과 사무국 운영 규정을 채택하고 첫 사무총장을 선임했다. 중국은 회원국이 자국 언어로 학습 자료를 모으고 자체 모델을 훈련·배포하는 일을 돕겠다고 밝혔다. 중국의 기상 조기경보 시스템 ‘마쭈’도 회원국에 우선 도입하겠다고 했다. 회원국별 지원액이나 실제 구축 일정은 이번 발표에 담기지 않았다.",
        "sources": [
          [
            "중국 외교부 지원 방안",
            "https://www.fmprc.gov.cn/web/wjdt_674879/gjldrhd_674881/202612/t20261219_12082983.shtml"
          ],
          [
            "신화통신 회의 결과",
            "https://english.news.cn/20261219/c51fe27eed7a46658d1f52850596ce88/c.html"
          ]
        ]
      },
      {
        "id": "workspace",
        "section": "global-ai",
        "title": "구글 워크스페이스에 연결하는 외부 AI, 내년 2월부터 접속 방식에 새 조건",
        "tag": "개발자 정책 · 2027년 2월 1일",
        "body": "구글은 2027년 2월 1일부터 외부 AI 에이전트에 자사가 제공하는 연결 도구인 MCP 서버나 워크스페이스 명령줄 도구를 쓰도록 요구한다. 구글의 할당량 안내에 따르면 외부 에이전트가 기존 REST API를 직접 호출하면 상위 요금 단계를 선택해도 표준 단계 한도가 적용된다. 회사 내부에서 쓰는 에이전트는 REST API를 계속 선택할 수 있다. 고객에게 배포한 메일 비서와 사내 업무 자동화를 구분해 점검할 이유다.",
        "sources": [
          [
            "구글 AI 도구 추가 약관",
            "https://workspace.google.com/terms/ai-tools"
          ],
          [
            "구글 개발자 적용 일정",
            "https://developers.google.com/workspace/guides/quota-usage-tiers"
          ],
          [
            "구글 할당량 설명",
            "https://developers.google.com/workspace/guides/quota-pricing"
          ],
          [
            "테크레이더",
            "https://www.techradar.com/pro/google-is-tightening-the-rules-on-third-party-ai-agents-connecting-to-gmail-and-drive-heres-what-you-need-to-know"
          ]
        ]
      },
      {
        "id": "spanner",
        "section": "tech",
        "title": "구글, 코딩 AI가 파일을 하나씩 열기 전에 함수 연결부터 찾는 도구 공개",
        "tag": "SpannerCG · MIT",
        "body": "함수 이름을 바꾸면 어느 파일까지 고쳐야 할까. 구글이 19일 공개한 SpannerCG는 코드에서 함수 정의와 호출 관계를 뽑아 지도로 만든다. 클로드 코드나 코덱스가 이 지도를 조회하면 관련 파일을 좁힐 수 있다. 구글은 여러 파일에 걸친 작업에서 기존 방식보다 토큰 사용량이 최대 50%, 도구 호출이 최대 65% 줄었다고 밝혔다. 저장소 규모와 작업에 따라 절감 폭은 달라진다. 개인은 도커에서 스패너 옴니 개발자판으로 시험할 수 있다. 기본 무료 기간은 90일이며, 이후에도 개발용으로 쓰려면 영구 라이선스를 신청할 수 있다.",
        "sources": [
          [
            "구글 클라우드 발표",
            "https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner"
          ],
          [
            "SpannerCG 저장소",
            "https://github.com/cloudspannerecosystem/spannercg"
          ],
          [
            "스패너 옴니 사용 조건",
            "https://docs.cloud.google.com/spanner-omni/editions-overview"
          ]
        ]
      },
      {
        "id": "junie",
        "section": "tech",
        "title": "그래픽 메모리 12GB에서 Qwen4로 코드를 작성하는 주니 로컬 시험판",
        "tag": "JetBrains · 무료 프리뷰",
        "body": "젯브레인스가 주니 로컬에서 Qwen4-35B-A3B와 Inkling-2-Mini를 그래픽 메모리 12GB의 엔비디아 카드로 구동할 수 있게 했다. 윈도우 11과 RTX 4070 SUPER에서 Qwen4가 코드를 생성한 속도는 회사 측 측정으로 초당 최대 167토큰이었다. 화면 출력과 모델 구동에 같은 그래픽카드를 쓰면 가용 메모리가 줄어든다. 윈도우와 리눅스용 설치 경로가 있고, 맥은 M4 이상과 통합 메모리 48GB 이상이 필요하다. 로컬 실행에는 토큰 요금이 없다.",
        "sources": [
          [
            "젯브레인스 측정 조건과 설치법",
            "https://blog.jetbrains.com/junie/2026/12/qwen4-35b-junie-local/"
          ],
          [
            "주니 로컬 요금 안내",
            "https://junie.jetbrains.com/local"
          ]
        ]
      },
      {
        "id": "arabic",
        "section": "tech",
        "title": "아랍어 받아쓰기, 지시문을 바꾸니 단어 오류율 56.55%에서 45.27%로",
        "tag": "엔비디아 · 음성 인식",
        "body": "엔비디아가 네모트론 3.5 트랜스크라이브에 아랍어 음성 평가 자료인 SADA를 들려줬다. 영어로 아랍 문자만 쓰라고 지시했을 때 단어 오류율은 56.55%, 아랍어 지시문을 썼을 때는 45.27%였다. 지시문의 언어와 표현을 따로 바꿔 보니 둘 다 영향을 줬다. 한국어 녹음에도 같은 효과가 있는지는 따로 시험해야 한다. 모델은 OpenMDW 1.1 조건으로 공개됐고, 모델 카드의 배포 예시는 80GB H100 한 장을 쓴다.",
        "sources": [
          [
            "엔비디아 실험과 결과표",
            "https://huggingface.co/blog/nvidia/nemotron-transcribe-arabic-prompts"
          ],
          [
            "네모트론 모델 카드",
            "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Transcribe-30B-A4B"
          ]
        ]
      },
      {
        "id": "pi",
        "section": "tech",
        "title": "코딩 AI의 문제 해결률은 69.3%로 같았는데 출력 토큰은 28% 줄었다",
        "tag": "허깅페이스 · Apache 2.0",
        "body": "허깅페이스가 코딩 도구 pi에 맞춰 Qwen4에 붙이는 추가 가중치인 LoRA를 공개했다. SWE-bench Pro의 어려운 문제 51개를 세 번씩 풀게 하자 추론 강도가 높은 설정에서 기본판과 조정판의 평균 해결률은 모두 69.3%였다. 두 모델이 모두 푼 42개 과제에서 성공한 시도당 평균 출력은 추론을 포함해 2만 6천 토큰에서 1만 8,800토큰으로 약 28% 줄었다. llama.cpp에서 시험할 수 있는 통합 GGUF 파일도 있다.",
        "sources": [
          [
            "허깅페이스 평가 설계",
            "https://huggingface.co/blog/qwen4-harness-adapters"
          ],
          [
            "어댑터와 통합 파일 안내",
            "https://huggingface.co/harness-hub/Qwen4-35B-A3B-pi-adapted"
          ]
        ]
      },
      {
        "id": "chatui",
        "section": "tech",
        "title": "챗GPT가 답을 쓰는 중에도 슬라이더를 움직일 수 있는 이유",
        "tag": "OpenAI · 기술 해설",
        "body": "오픈AI가 챗GPT에서 답변에 맞춰 조작 화면을 만드는 방식을 설명했다. 모델이 화면 구성을 조금씩 보내면 서버가 도착한 부분부터 프로그램으로 바꾼다. 앱은 뒤이어 새 내용이 와도 이미 표시한 조절 막대가 같은 요소임을 알아보고 사용자가 옮긴 위치를 유지한다. 예를 들어 대출 기간을 바꿔 월 납입액을 살펴보는 도중 설명이 추가돼도 처음 설정으로 돌아가지 않는다.",
        "sources": [
          [
            "오픈AI 개발팀 설명",
            "https://openai.com/index/how-we-built-intelligent-ui"
          ]
        ]
      },
      {
        "id": "flito",
        "section": "tech",
        "title": "애플 FLiTo, 사진 한 장으로 물체의 3D 형태를 추정한다",
        "tag": "애플 · 비상업 연구용",
        "body": "애플이 공개한 FLiTo는 사진에서 물체를 다른 방향으로 볼 때의 모습과 입체 표면을 추정한다. 애플이 측정한 1단계 생성 모델의 처리 시간은 H100에서 0.2초, M5 Max 맥북에서 3.2초였다. 애플 실리콘 맥에서는 MLX 데모를 쓸 수 있고 엔비디아 GPU가 달린 리눅스에서는 학습도 지원한다. 가중치는 애플의 비상업 연구용 약관을 따른다. 상용 제품 개발은 허용 범위에서 제외된다.",
        "sources": [
          [
            "애플 모델 카드",
            "https://huggingface.co/apple/FLiTo"
          ],
          [
            "데모와 지원 환경",
            "https://github.com/apple-aiml-research/ml-flito"
          ],
          [
            "애플 모델 이용 조건",
            "https://huggingface.co/apple/FLiTo/blob/main/LICENSE"
          ]
        ]
      },
      {
        "id": "pups",
        "section": "tech",
        "title": "팩 오브 펍스, 16GB를 내려받은 뒤 저장 공간 112GB가 더 필요한 이유",
        "tag": "Loyal AI · Apache 2.0",
        "body": "350억 매개변수 모델의 전문가 가중치를 세 가지 값으로 저장했다. 가중치는 약 11.6GB이고, 조회표와 부속 파일을 합친 다운로드 용량은 16.05GB다. 개발팀이 안내하는 vLLM 실행법은 이 파일을 다시 16비트 형식으로 풀기 때문에 추가로 약 112GB의 디스크 공간이 필요하다. 팀은 H200 한 장에서 실행했다. 최신판은 사실 관계를 묻는 질문에 대한 답변 거부를 줄이도록 손봤고, 공개 성능표는 수정 전 버전에서 측정했다.",
        "sources": [
          [
            "모델 카드와 실행 절차",
            "https://huggingface.co/LoyalAI/Pack-of-Pups"
          ],
          [
            "공개본 변경 기록",
            "https://huggingface.co/LoyalAI/Pack-of-Pups/commits/main"
          ]
        ]
      },
      {
        "id": "fish",
        "section": "tech",
        "title": "피시 오디오, 말이 끝났는지 판단하는 모델과 답변을 만드는 모델을 분리",
        "tag": "Realtime1-Mini · 가중치 공개",
        "body": "피시 오디오의 싱커(Thinker)는 통화 음성을 직접 듣고 답변용 글이나 도구 호출을 만든다. 상대가 말을 마쳤는지 판단하는 ATD와 음성 합성기를 함께 연결해야 말로 답하는 비서가 된다. 모델 카드에 표시된 지원 언어는 영어와 중국어다. 커뮤니티 라이선스 1.1은 연구와 비상업적 사용, 관계사 합산 연 매출 50만 달러 미만의 제한적 상업 이용을 무료로 허용한다. 외부에 호스팅 서비스를 제공하려면 별도 서면 계약이 필요하다.",
        "sources": [
          [
            "피시 오디오 싱커 모델 카드",
            "https://huggingface.co/fishaudio/realtime1-mini-thinker"
          ],
          [
            "커뮤니티 라이선스",
            "https://huggingface.co/fishaudio/realtime1-mini-thinker/blob/main/LICENSE"
          ]
        ]
      },
      {
        "id": "mobile",
        "section": "tech",
        "title": "깃허브 웹에서는 코파일럿을 쓰고 모바일 앱에서만 끌 수 있다",
        "tag": "GitHub · 정식 제공",
        "body": "깃허브가 18일 기업 관리자를 위한 모바일 코파일럿 설정을 정식 제공했다. 비즈니스와 엔터프라이즈 고객은 웹에서 코파일럿을 계속 쓰면서 모바일 앱의 접근만 막을 수 있다. 관리자가 별도로 끄기 전에는 모바일도 상위 클라우드 정책을 따른다.",
        "sources": [
          [
            "GitHub 변경 공지",
            "https://blog.github.com/changelog/2026-12-18-standalone-policy-for-copilot-in-github-mobile-ga/"
          ]
        ]
      },
      {
        "id": "voice",
        "section": "git",
        "title": "debpalash/VoiceStudio",
        "tag": "음성 합성·받아쓰기 · AGPL 3.0",
        "body": "내 컴퓨터에서 녹음을 받아쓰거나 글을 음성으로 바꾸는 도구다. 0.6.1판에서는 앱 안에서 마이크로 녹음한 소리가 먹먹해지던 문제를 고치고 발음 사전이 앞뒤 단어까지 살피도록 했다. 음성 딥페이크 탐지 실험에서는 직접 녹음한 문장과 같은 문장을 합성한 음원을 준비해 보자. 둘을 똑같이 압축하기 전후에 탐지 점수가 얼마나 바뀌는지 보면 압축 잡음의 영향을 가늠할 수 있다.",
        "sources": [
          [
            "GitHub 저장소",
            "https://github.com/debpalash/VoiceStudio"
          ],
          [
            "릴리스 노트",
            "https://github.com/debpalash/VoiceStudio/releases/tag/v0.6.1"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "공개 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "stars": 131375,
        "growth": 656
      },
      {
        "id": "valen",
        "section": "git",
        "title": "Valen-Team/open-skydive",
        "tag": "음성으로 화면 조작 · Apache 2.0",
        "body": "목소리로 컴퓨터를 조작하는 Open Skydive의 0.6.3판이 20일 나왔다. 설치 파일에는 영어와 중국어를 기기에서 받아쓰는 134MB짜리 음성 인식 모델이 들어 있다. 애플 실리콘 맥과 윈도우, 리눅스 X11에서 쓸 수 있다. 연습 화면은 API 키 없이 열 수 있다. 실제 앱을 제어할 때는 연결한 모델에 따라 요금이 들고, 기본 이중 검증 설정에서는 화면과 받아쓴 글이 외부 서비스로 전송된다. 음성 프라이버시 실험이라면 가상의 이름만 적힌 연습 화면에서 먼저 시험하는 편이 좋다.",
        "sources": [
          [
            "GitHub 저장소",
            "https://github.com/Valen-Team/open-skydive"
          ],
          [
            "0.6.3판 변경 내역",
            "https://github.com/Valen-Team/open-skydive/releases/tag/v0.6.3"
          ],
          [
            "공개 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "stars": 472
      },
      {
        "id": "harness",
        "section": "git",
        "title": "google-research/harness2",
        "tag": "AI 에이전트 실험 · Apache 2.0",
        "body": "구글 리서치의 Harness²는 모델 가중치를 고정한 채 지시문과 도구, 작업 순서를 바꿔 어떤 조합이 더 나은지 시험한다. 11월 2일 변경으로 JobBench 실행이 오류로 끝난 사실을 작업 기록에 남긴다. 음성 평가 결과를 집계할 때 일부러 입력 파일 하나를 빼고, 실패한 실험을 점수 0으로 계산하는지 누락으로 표시하는지 비교해 보자.",
        "sources": [
          [
            "GitHub 저장소",
            "https://github.com/google-research/harness2"
          ],
          [
            "JobBench 변경 기록",
            "https://github.com/google-research/harness2/commit/6868817518876de8fd170c6a8354daca273b6191"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "공개 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "stars": 30852,
        "growth": 357
      },
      {
        "id": "agui",
        "section": "git",
        "title": "ag-ui-protocol/ag-ui",
        "tag": "AI 작업 화면 · MIT",
        "body": "에이전트가 도구를 호출하거나 작업 상태를 바꿀 때마다 앱 화면에 그 과정을 전달하는 공개 규약이다. 18일 나온 타입스크립트용 클로드 연결 패키지 0.0.11은 실행할 때 함께 배포한 명령줄 도구가 필요하다. 이 패키지에서 세션을 새 형식으로 바꾸면 되돌릴 수 없다. 음성 분석 화면을 만든다면 예제 세션으로 녹음 읽기, 방향 추정, 결과 표시 중 어디서 멈췄는지 구별해 보자.",
        "sources": [
          [
            "GitHub 저장소",
            "https://github.com/ag-ui-protocol/ag-ui"
          ],
          [
            "릴리스 노트",
            "https://github.com/ag-ui-protocol/ag-ui/releases/tag/release/2026-12-18"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "공개 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "stars": 23308,
        "growth": 91
      },
      {
        "id": "jcode",
        "section": "git",
        "title": "1jehuang/jcode",
        "tag": "코딩 에이전트 · MIT",
        "body": "러스트로 만든 코딩 에이전트다. 1.11.7판은 마지막 응답의 사용 내역과 전체 세션의 집계를 구분하고, 생산성 보고서에서 기록이 불완전한 경우를 표시한다. 음성 평가용 표에 열 하나를 추가한 뒤 수정 요청을 한 번 더 보내 보자. 마지막 답변에 쓰인 토큰과 두 요청의 합계가 다르게 표시되는지 살피면 작업당 비용을 비교할 때 실수를 줄일 수 있다.",
        "sources": [
          [
            "GitHub 저장소",
            "https://github.com/1jehuang/jcode"
          ],
          [
            "릴리스 노트",
            "https://github.com/1jehuang/jcode/releases/tag/v1.11.7"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "공개 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "stars": 23024,
        "growth": 180
      },
      {
        "id": "crop",
        "section": "kr-ai",
        "title": "농촌진흥청, 병해충 위치까지 표시한 농작물 사진 10만 건 개방",
        "tag": "농업 데이터 · 21일부터",
        "body": "사진에 어떤 해충이 있는지와 사진 속 어디에 있는지를 함께 배울 수 있는 자료다. 농촌진흥청은 작물의 병을 진단한 4만 6,400건과 해충을 확인한 5만 3,600건에 전문가 판정과 발생 위치를 둘러싼 사각형 좌표를 붙였다. 공공데이터포털에서 무료로 API 이용을 신청할 수 있다. 출처 표시가 필요하고 개발 단계는 자동 승인, 운영 단계는 심사 후 승인이다.",
        "sources": [
          [
            "공공데이터포털 활용 신청",
            "https://www.data.go.kr/data/15179310/openapi.do"
          ],
          [
            "데일리안",
            "https://www.dailian.co.kr/news/view/1729480/"
          ],
          [
            "뉴스에이엠",
            "https://www.newsam.co.kr/news/article.html?no=44759"
          ]
        ]
      },
      {
        "id": "payment",
        "section": "kr-ai",
        "title": "AI에 쇼핑을 맡긴 뒤 원치 않은 결제가 생기면 누가 책임질까",
        "tag": "카드업계 · 기준 마련 착수",
        "body": "지난 6월 금융위원회 간담회에서 금융사들이 AI 결제 인증과 책임 문제를 제기한 데 이어, 여신금융협회가 내년 초 공동 실무협의체 출범을 목표로 카드사별 민원과 대응 사례를 모으고 있다고 연합뉴스가 보도했다. 소비자가 어디까지 결제를 맡겼는지 확인하는 방법과 본인 인증, 거래 기록 보관, 분쟁 처리 절차가 논의 대상이다. 예를 들어 가격 비교까지만 요청했는데 AI가 주문까지 했다면, 당시 허용한 범위를 어떤 기록으로 확인할지가 중요해진다. 책임 분담 기준은 아직 정해지지 않았다.",
        "sources": [
          [
            "연합뉴스 업계 취재",
            "https://www.yna.co.kr/view/AKR20261219056900002"
          ],
          [
            "금융위원회 6월 현장 간담회",
            "https://www.fsc.go.kr/no010101/87142"
          ]
        ]
      },
      {
        "id": "cj",
        "section": "kr-ai",
        "title": "방송 자막 작업 1시간에서 5분으로…CJ온스타일이 현업에 맡긴 AI 개발",
        "tag": "대한상의 · 기업 사례",
        "body": "21일 대한상의 중견·중소기업위원회 합동회의에서 CJ ENM은 업무를 맡은 직원이 문제를 고르고 기술 코치와 함께 도구를 만드는 방식을 소개했다. CJ온스타일은 올해 직원들이 제안한 개선 사례 130여 건 가운데 32건을 실제 업무에 적용했다고 밝혔다. 모바일 라이브 방송 자막 제작 시간을 1시간에서 5분으로 줄였다는 수치는 그중 한 작업에서 나온 결과다.",
        "sources": [
          [
            "연합뉴스 합동회의 보도",
            "https://www.yna.co.kr/view/AKR20261220036600003"
          ],
          [
            "CJ온스타일 자체 집계",
            "https://corp.cjonstyle.com/ko/newsroom/press/202"
          ],
          [
            "전자신문 업무별 사례",
            "https://www.etnews.com/20261215000169"
          ]
        ]
      },
      {
        "id": "gangnam",
        "section": "kr-ai",
        "title": "강남구, 주민 권리와 안전에 영향 주는 AI 판단은 사람이 최종 검토",
        "tag": "지방행정 · 18일 시행",
        "body": "강남구가 인공지능 활용 윤리 지침을 훈령으로 정해 시행했다. 주민의 권리와 의무, 안전에 큰 영향을 주는 결정은 사람이 검토해 결론을 내린다. 생성형 AI로 문서를 만들 때도 담당자가 사실관계와 출처를 확인해야 한다. 구청과 산하 기관 외에 구와 함께 진행하는 실증·연구·민관협력 사업도 적용 대상이다.",
        "sources": [
          [
            "강남구청 지침안 행정예고",
            "https://www.gangnam.go.kr/notice/view.do?gubunfield=03&mid=ID0521&not_ancmt_mgt_no=65935"
          ],
          [
            "연합뉴스 시행 보도",
            "https://www.yna.co.kr/view/AKR20261221007000004"
          ]
        ]
      },
      {
        "id": "eyewear",
        "section": "kr-ai",
        "title": "젠틀몬스터 AI 안경, 길거리 통역은 됐지만 도보 길찾기는 막혔다",
        "tag": "웨어러블 · 기자 체험",
        "body": "연합뉴스 기자가 서울에서 삼성전자·구글·젠틀몬스터의 인텔리전트 아이웨어를 써 봤다. 중국어와 일본어로 건넨 말은 안경 스피커에서 한국어로 들렸다. 반면 걸어서 갈 길을 묻자 국내 도보 길찾기를 지원하지 않는다는 안내가 나왔고, 현재 위치도 행정동까지만 알려 줬다. 통역을 쓰려면 구글 번역 앱이 필요하다.",
        "sources": [
          [
            "연합뉴스 현장 사용기",
            "https://www.yna.co.kr/view/AKR20261220042000030"
          ],
          [
            "젠틀몬스터 제품 안내",
            "https://www.gentlemonster.com/kr/en/intelligent-eyewear/overview"
          ]
        ]
      },
      {
        "id": "turn",
        "section": "dom",
        "title": "오늘부터 석 달간 우회전 집중단속…빨간불이면 보행자가 없어도 정지",
        "tag": "교통 · 내년 3월 20일까지",
        "body": "경찰이 어린이 사망사고가 잇따른 교차로 우회전 위반 행위를 집중 단속한다. 전방 차량 신호가 빨간불이면 정지선 앞에서 일단 멈춘다. 우회전한 뒤 만나는 횡단보도에 건너는 사람이나 건너려는 사람이 있으면 다시 멈춰야 한다. 우회전 전용 신호등이 있는 곳은 해당 신호를 따른다. 경찰은 사고가 잦은 지점을 골라 단속하고 방호울타리 등 시설도 보강할 계획이다.",
        "sources": [
          [
            "연합뉴스 단속 일정",
            "https://www.yna.co.kr/view/AKR20261220058100004"
          ],
          [
            "여성신문",
            "https://www.womennews.co.kr/news/articleView.html?idxno=285922"
          ],
          [
            "경찰청 우회전 방법 안내(4월)",
            "https://www.police.go.kr/user/bbs/BD_selectBbs.do?q_bbsCode=1007&q_bbscttSn=20260423182115036"
          ]
        ]
      },
      {
        "id": "court",
        "section": "dom",
        "title": "조희대 대법원장 탄핵심판 답변서 제출 기한 오늘까지",
        "tag": "헌법재판소 · 21일 일정",
        "body": "헌법재판소는 오늘 오후 3시 재판관 회의와 평의를 연다. 조희대 대법원장 측이 답변서를 내면 재판관들이 국회의 탄핵 사유와 반박 내용을 함께 검토할 수 있다. 헌재는 양측에 22일까지 어떤 증거로 주장을 뒷받침할지 계획과 목록도 내라고 했다. 오전 10시에는 전국법관대표회의가 임시회의를 연다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261219049300004"
          ],
          [
            "쿠키뉴스",
            "https://www.kukinews.com/article/view/kuk202612210009"
          ]
        ]
      },
      {
        "id": "ncs",
        "section": "dom",
        "title": "산업인력공단, 국가직무능력표준·직무능력은행 이용자 8만 839명 정보 유출",
        "tag": "개인정보 · 공단 발표",
        "body": "한국산업인력공단이 두 사이트에서 18일 비정상 접근을 확인하고 20일 피해 사실을 알렸다. 이름, 생년월일, 주소, 연락처 등 유출된 항목은 사람마다 3~9개로 달랐다. 공단은 주민등록번호 등 고유식별정보의 유출은 확인되지 않았다고 밝혔다. 본인에게 해당하는 항목은 공단의 개별 통지에서 확인할 수 있다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261220054800530"
          ],
          [
            "헤럴드경제",
            "https://mbiz.heraldcorp.com/article/10975269"
          ],
          [
            "직무능력은행",
            "https://bank.ncs.go.kr/"
          ]
        ]
      },
      {
        "id": "loans",
        "section": "dom",
        "title": "5대 은행 개인사업자 대출은 0.6% 늘었는데 연체액은 44.7% 증가",
        "tag": "개인사업자 대출 · 11월 말",
        "body": "KB국민·신한·하나·우리·NH농협은행의 개인사업자 대출 연체액이 지난해 말 1조 5,828억 원에서 올해 11월 말 2조 2,896억 원으로 늘었다. 같은 기간 연체율은 0.49%에서 0.70%로 0.21%포인트 올랐다. 증가액의 절반가량은 부동산업에서 나왔다. 도소매업과 숙박·음식점업도 연체율이 올랐다.",
        "sources": [
          [
            "연합뉴스 5대 은행 집계",
            "https://www.yna.co.kr/view/AKR20261220046900002"
          ]
        ]
      },
      {
        "id": "retail",
        "section": "dom",
        "title": "10월 상품 판매 2.7% 감소…통신기기·컴퓨터는 13.7% 줄어",
        "tag": "국가데이터처 · 전년 같은 달 대비",
        "body": "가격 변동을 걷어낸 소매판매액 지수가 7월부터 넉 달 연속 1년 전보다 낮았다. 10월에는 통신기기·컴퓨터 외에 가전제품이 8.9%, 가구가 7.0% 줄었다. 승용차는 8.3% 늘었다. 이 지표는 매장에서 팔린 물건과 온라인 상품 판매 등을 집계한다. 외식이나 여행 같은 서비스 소비까지 같은 폭으로 줄었다는 뜻은 아니다.",
        "sources": [
          [
            "국가데이터처 산업활동동향",
            "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156791370"
          ],
          [
            "연합뉴스 품목별 분석",
            "https://www.yna.co.kr/view/AKR20261218177400002"
          ]
        ]
      },
      {
        "id": "public",
        "section": "dom",
        "title": "통폐합 공공기관 직원에게 월 20만 원씩 2년간 특별수당",
        "tag": "재정경제부 · 기관 통합",
        "body": "정부는 통폐합 대상 공공기관 직원에게 1인당 총 480만 원을 지급할 계획이다. 또 통합 뒤 같은 직급에서 같은 일을 하는 직원 간 보수 격차를 줄일 수 있도록 기관의 총인건비 인상 한도를 기본 인상률보다 1.5%포인트 높인다. 이 한도는 기관이 쓸 수 있는 인건비 총액에 적용되므로 개인별 임금 인상 폭은 다를 수 있다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261221009800002"
          ],
          [
            "매일경제",
            "https://stock11.mk.co.kr/news/view/1220736"
          ]
        ]
      },
      {
        "id": "housing",
        "section": "dom",
        "title": "서울 미리내집 823가구 모집, 청약은 1월 4일부터 사흘간",
        "tag": "서울 주거 · 87개 단지",
        "body": "서울시가 신혼부부 장기전세주택으로 마곡·방배 등 새 단지 387가구와 기존 단지 436가구를 공급한다. 보증금 분할납부를 선택하면 입주할 때 70%를 내고 나머지는 퇴거 때까지 미룰 수 있지만 유예금에 이자가 붙는다. 서울에 사는 무주택 세대 구성원 중 혼인 7년 이내인 신혼부부와 입주 전 혼인신고를 마칠 예비부부가 대상이다. 신청은 2027년 1월 4일 오전 10시부터 6일 오후 5시까지다. 서울주택도시개발공사 청약시스템에서 소득과 자산 등 세부 자격을 확인할 수 있다.",
        "sources": [
          [
            "SH 인터넷청약시스템",
            "https://www.i-sh.co.kr/app/"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261220036000004"
          ],
          [
            "문화일보",
            "https://www.munhwa.com/article/11640053"
          ]
        ]
      },
      {
        "id": "gmo",
        "section": "dom",
        "title": "31일부터 간장·당류·식용유지류에 유전자변형 원료 사용 표시",
        "tag": "식품 표시 · 시행 열흘 전",
        "body": "유전자변형 콩이나 옥수수를 써도 정제 과정에서 변형된 DNA나 단백질이 사라지면 그 사실을 표시하지 않아도 됐다. 이달 말부터는 간장과 물엿·올리고당 같은 당류, 대두유 등 식용유지류에 해당 원료를 썼다면 표시해야 한다. 당류와 식용유지류의 적용 시점이 당초 일정보다 1년 앞당겨지면서 업체들은 원료 이력과 포장을 함께 정비하고 있다.",
        "sources": [
          [
            "식품의약품안전처 12월 안내",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148977365"
          ],
          [
            "연합뉴스 현장 취재",
            "https://www.yna.co.kr/view/AKR20261218109600017"
          ]
        ]
      },
      {
        "id": "eco",
        "section": "dom",
        "title": "서울 에코마일리지, 활동 사진 제출부터 적립 확인까지 한곳에서",
        "tag": "서울 생활 · 오늘부터",
        "body": "서울시가 에코마일리지 홈페이지를 개편했다. 녹색 실천 프로그램마다 별도 신청 양식을 찾아가던 절차가 줄었다. 홈페이지에서 참여할 활동을 고르고 사진을 올리거나 QR코드로 참여를 인증하면 된다. 마이페이지에서 신청 현황과 적립 내역을 함께 확인할 수 있다.",
        "sources": [
          [
            "서울시 에코마일리지",
            "https://ecomileage.seoul.go.kr/"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261220035900004"
          ]
        ]
      },
      {
        "id": "beirut",
        "section": "world",
        "title": "베이루트 헤즈볼라 지지 집회 뒤 총격…레바논군, 용의자 체포",
        "tag": "레바논 · 20일",
        "body": "레바논 정부의 무장해제 요구에 반대하는 헤즈볼라 지지자들이 베이루트 중심부에 모였다. 집회가 끝나고 사람들이 흩어질 무렵 총격이 벌어졌다. 연합뉴스는 현지 보안 당국 관계자를 인용해 2명이 숨지고 5명이 다쳤다고 전했다. 레바논군은 총격 용의자를 체포했다. 범행 동기와 집회 관련성은 아직 확인되지 않았다.",
        "sources": [
          [
            "연합뉴스 후속 보도",
            "https://www.yna.co.kr/view/AKR20261221001600079"
          ],
          [
            "BBC 현장 보도",
            "https://www.bbc.co.uk/news/articles/cq3dd9xlz8x9o"
          ],
          [
            "AP 통신",
            "https://apnews.com/article/1a1f0f8a5976e4c25bc5ad5976f13bb8"
          ]
        ]
      },
      {
        "id": "jeddah",
        "section": "world",
        "title": "후티의 보복 예고 뒤 사우디 제다 가스회사에 드론 공격",
        "tag": "홍해 · 사우디 주도 연합군 발표",
        "body": "사우디 주도 연합군은 20일 예멘 후티 반군의 드론이 홍해 연안 도시 제다의 카진 가스회사를 공격했다고 밝혔다. 전날 예멘 라스이사 항구가 공격을 받자 후티는 사우디 항구를 겨냥하겠다고 예고했다. 카진은 사우디에서 액화석유가스 저장·충전 시설을 운영한다. 현지 당국이 현장을 조사 중이며 공급 차질 규모는 확인되지 않았다.",
        "sources": [
          [
            "아랍뉴스",
            "https://www.arabnews.com/saudi-arabia/houthi-drone-attacks-jeddah-lpg-firm-3017137"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261220057800099"
          ]
        ]
      },
      {
        "id": "kerch",
        "section": "world",
        "title": "케르치대교 이틀 만에 다시 피격…우크라이나군, 열차 운행 중단 발표",
        "tag": "우크라이나 · 20일",
        "body": "러시아와 러시아가 점령한 크림반도를 잇는 케르치대교가 18일에 이어 20일 다시 공격을 받았다. 우크라이나군은 철도 구간이 손상돼 열차 통행이 끊겼다고 밝혔다. 러시아 측 현지 당국도 공격 사실을 확인했다. 철도 운행이 중단되면 크림반도에 대량의 물자를 실어 나르는 주요 경로가 제약을 받는다.",
        "sources": [
          [
            "BBC",
            "https://www.bbc.co.uk/news/articles/cxnvvyqjeldzo"
          ],
          [
            "AP 통신",
            "https://apnews.com/article/1c1816ac9e0dcea2b2d802c692d835bd"
          ],
          [
            "앞선 운행 재개 경위",
            "https://www.thedailybeast.com/putin-humiliated-as-200-drones-and-missiles-swarm-his-crown-jewel"
          ]
        ]
      },
      {
        "id": "defense",
        "section": "world",
        "title": "미 국방수권법 연내 처리 난항…주한미군 감축 견제 조항도 불투명",
        "tag": "미국 · 2027회계연도",
        "body": "미 상원에서 20일 국방수권법 심의를 시작하기 위한 절차 표결이 찬성 56표, 반대 42표로 필요한 60표에 미달했다. 상원이 연말까지 형식적인 회의만 열기로 해 연내 처리가 어려워졌다. 이번 법안에는 주한미군을 2만 8,500명 아래로 줄이는 데 예산을 쓰려면 국방장관이 의회에 보고하고 60일을 기다리도록 하는 조항도 담겼다. 이 조항의 도입도 불투명해졌다.",
        "sources": [
          [
            "미 상원 본회의 기록",
            "https://www.dailypress.senate.gov/saturday-december-19-2026/"
          ],
          [
            "AP 통신",
            "https://apnews.com/article/a05558a7b161da1850f05771858df0cc"
          ],
          [
            "연합뉴스 한국 관련 조항 분석",
            "https://www.yna.co.kr/view/AKR20261221000300071"
          ]
        ]
      },
      {
        "id": "climate",
        "section": "world",
        "title": "한중일, 온실가스 감축 정책과 실제 이행 경험 공유하기로",
        "tag": "요코하마 · 환경장관회의",
        "body": "20일 요코하마에서 열린 한중일 환경장관회의에서 세 나라는 지난해 한국의 제안으로 만든 기후변화 정책대화를 통해 온실가스 감축 정책과 그 성과를 공유하기로 했다. 김성환 기후에너지환경부 장관은 당초 목표로 잡은 2030년보다 한 해 이른 2029년까지 구체적인 협력 성과를 내자고 제안했다.",
        "sources": [
          [
            "일본 환경성 회의 의제",
            "https://www.env.go.jp/press/press_05849.html"
          ],
          [
            "연합뉴스 결과 보도",
            "https://www.yna.co.kr/view/AKR20261220049600530"
          ]
        ]
      },
      {
        "id": "australia",
        "section": "world",
        "title": "호주 내무부, 사이버 사고 조사하며 일부 온라인 신청 창구 중단",
        "tag": "호주 · 20일",
        "body": "호주 내무부가 사이버 사고에 대응해 일부 온라인 양식과 포털을 예방 차원에서 내렸다. 내무부는 영향이 일부 부가 서비스에 한정됐다고 밝혔지만 어느 서비스인지는 구체적으로 공개하지 않았다.",
        "sources": [
          [
            "호주 ABC",
            "https://www.abc.net.au/news/2026-12-20/australias-home-affairs-hit-by-cyber-attack-on-online-services/107521296"
          ],
          [
            "BBC",
            "https://www.bbc.co.uk/news/articles/cqp8686d0k52o"
          ]
        ]
      },
      {
        "id": "chagos",
        "section": "world",
        "title": "몰디브, 16세기 문서 공개하며 차고스 제도 영유권 주장",
        "tag": "인도양 · 영유권 분쟁",
        "body": "몰디브 정부가 인도양 차고스 제도와 맺어 온 역사적 관계의 근거라며 옛 서신 등을 공개했다. 영국은 영유권 문제를 모리셔스와 논의한다는 입장이다. 영국은 모리셔스에 주권을 넘기고 디에고가르시아의 미·영 군사기지를 빌려 쓰려 했으나 미국이 지지를 거두면서 절차가 멈춰 있다.",
        "sources": [
          [
            "BBC",
            "https://www.bbc.co.uk/news/articles/cjvggrk1g2vgo"
          ],
          [
            "몰디브 더프레스",
            "https://en.thepress.mv/19369"
          ]
        ]
      },
      {
        "id": "lens",
        "section": "talk",
        "title": "AI가 쓴 코드, 2주 뒤에도 남아 있을까",
        "tag": "GeekNews · 제작자 글",
        "body": "한 개발자는 AI가 만든 코드를 다시 고치는 데 얼마나 많은 작업이 드는지 궁금해 git-ai-lens를 만들었다. 깃 커밋에 남은 도구 표기로 AI 작업을 분류하고, 추가한 줄이 14일 안에 삭제되거나 다시 쓰였는지 살핀다. 48시간 안에 같은 파일을 반복해서 고친 경우도 표시한다.",
        "sources": [
          [
            "GeekNews 제작자 글",
            "https://news.hada.io/topic?id=39359"
          ],
          [
            "git-ai-lens 저장소",
            "https://github.com/Liuese0/git-ai-lens"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "파일 이름을 바꾸거나 코드를 정리해도 기존 줄은 사라질 수 있다. 반복 수정이 많은 파일 두세 개를 골라 실제로 버그를 고쳤는지부터 확인해 보자. 도구 표기가 빠진 커밋도 분류에서 놓칠 수 있다."
          ]
        ]
      },
      {
        "id": "db",
        "section": "talk",
        "title": "공개된 코드 검색 도구를 쓰려면 구글 클라우드 비용도 내야 할까",
        "tag": "Hacker News · 개발자 토론",
        "body": "구글의 SpannerCG 발표를 두고 한 참여자는 도구를 공개해도 뒤에서 구글 데이터베이스를 써야 한다고 지적했다. 다른 참여자는 개발자판으로 시험하는 방법을 물었다. 별도 댓글에서는 SQLite로 바꾼 프로젝트를 공유했고, 원본에 비해 토큰 사용량과 응답 시간이 어떻게 달라지는지 궁금하다는 답이 달렸다. 비교 측정 결과는 그 대화에 없었다.",
        "sources": [
          [
            "Hacker News 첫 논의",
            "https://news.ycombinator.com/item?id=50967469"
          ],
          [
            "SQLite 제안과 답글",
            "https://news.ycombinator.com/item?id=50967979"
          ],
          [
            "구글 개발자판 조건",
            "https://docs.cloud.google.com/spanner-omni/editions-overview"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "혼자 쓰는 실험이라면 첫 색인에 든 시간부터 재 보자. 여러 명이 같은 코드를 조회한다면 한 번 만든 색인을 함께 쓸 때 줄어드는 대기 시간도 비용 계산에 넣어야 한다."
          ]
        ],
        "related": "spanner"
      },
      {
        "id": "gpu",
        "section": "talk",
        "title": "32GB 그래픽카드 한 장에서 듣고 말하는 음성 비서를 돌려 보니",
        "tag": "레딧 LocalLLaMA · 직접 구동",
        "body": "한 개발자가 피시 오디오의 음성 추론 모델과 발화 종료 감지기, S2-Pro 음성 합성기를 각각 압축해 AMD 라데온 AI PRO R9700에 올렸다. 문맥 길이를 64K 토큰으로 설정했을 때 사용 가능한 31.8GiB 중 약 30.2GiB를 썼다고 보고했다. 개발자는 평소 쓰는 음성 인식·답변 생성·합성의 순차 처리 방식이 설정하기 더 쉽고 안정적이었다고 덧붙였다.",
        "sources": [
          [
            "레딧 구동 후기",
            "https://www.reddit.com/r/LocalLLaMA/comments/1ymfe1b/got_fish_realtime1mini_fullduplex_s2pro_running/"
          ],
          [
            "실험 환경과 구성",
            "https://github.com/abhinand5/parley-voice-agent"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "이 수치는 세 모델이 한꺼번에 메모리에 들어갔다는 뜻이다. 대화가 자연스러운지는 말을 끊은 순간부터 기존 음성이 멈출 때까지 걸리는 시간도 재 봐야 알 수 있다."
          ]
        ],
        "related": "fish"
      },
      {
        "id": "dual",
        "section": "talk",
        "title": "말이 끝나기 전에 12번 모두 클릭했다…시험에서는 누가 승인했을까",
        "tag": "PyTorchKR · 공개 실험 해설",
        "body": "국내 파이토치 커뮤니티에 올라온 Open Skydive 해설은 개발팀의 리눅스 시험을 살폈다. 두 과제를 두 모드에서 세 번씩 실행했고 첫 클릭은 매번 말이 끝나기 전에 도착했다. 다만 합성 음성을 틀고 승인 절차를 자동화했다. 이중 확인 모드도 기본 검증 모델인 Valen 4B 대신 같은 계획 모델에 위치를 다시 물었다.",
        "sources": [
          [
            "PyTorchKR 실험 조건 해설",
            "https://discuss.pytorch.kr/t/open-skydive-opensky/12901"
          ],
          [
            "Open Skydive 공식 설명",
            "https://github.com/Valen-Team/open-skydive"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "실제 업무에서는 화면이 바뀌거나 말하는 중간에 목표를 고치기도 한다. 빈 연습 화면에서 지시를 정정해 보고, 첫 클릭이 빨랐는지와 취소한 버튼을 잘못 눌렀는지를 따로 기록하면 좋다."
          ]
        ],
        "related": "valen"
      },
      {
        "id": "pace",
        "section": "talk",
        "title": "공개 모델이 쏟아질 때마다 바꿔야 할까",
        "tag": "레딧 LocalLLaMA · 사용자 의견",
        "body": "한 이용자는 Qwen4를 충분히 시험하기도 전에 메타의 뮤즈 등 새 모델이 이어져 따라가기 어렵다고 했다. 한 달에 한 번만 살펴보자는 댓글도 있었고, 최근 업데이트가 실제 작업 방식에 미친 영향이 커서 한 달을 건너뛰기 어렵다는 답도 나왔다. 여러 압축판을 내려받는 데 드는 저장 공간을 걱정한 이용자도 있었다.",
        "sources": [
          [
            "레딧 원글과 댓글",
            "https://www.reddit.com/r/LocalLLaMA/comments/1yox250/i_cant_keep_up_with_all_the_new_open_models/"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "자주 실패하는 과제 한 건과 지금 잘 되는 과제 한 건을 남겨 두자. 새 모델이 첫 문제를 해결하면서 기존 작업도 지키는지 보면 매번 전면 교체할 필요가 있는지 판단하기 쉽다."
          ]
        ],
        "related": "pups"
      },
      {
        "id": "python",
        "section": "talk",
        "title": "AI가 코드를 쓰는 시대에 초등학생이 직접 파이썬을 배워야 할까",
        "tag": "GeekNews · 제작 동기",
        "body": "pyRoad 제작자는 아이들이 블록에서 텍스트 코딩으로 넘어갈 때 겪는 어려움을 줄이려고 브라우저에서 파이썬을 연습할 수 있는 사이트를 만들었다고 설명했다. 초등학교 4~6학년을 대상으로, 첫 화면에서 설치나 로그인 없이 체험하게 했다. AI에게 맡길 일을 정하려면 코드를 이해할 필요가 있다는 게 제작자의 생각이다.",
        "sources": [
          [
            "GeekNews 제작자 글",
            "https://news.hada.io/topic?id=39353"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "학습 효과를 가늠하려면 예제를 그대로 실행한 횟수보다 숫자 하나를 바꿨을 때 다음 결과를 미리 설명할 수 있는지 살펴보는 편이 유용하다."
          ]
        ]
      }
    ]
  },
  {
    "date": "2026-12-20",
    "edition": "아침판",
    "time": "08:00",
    "title": "여러 에이전트에 일을 나누는 INTELLECT-4,\n가중치와 무료 API 공개",
    "intro": "프라임 인텔렉트가 18일 언어 모델 INTELLECT-4의 가중치를 MIT 라이선스로 공개했다. 개발자는 프라임 에이전트에 이 모델을 연결해 여러 에이전트가 자료를 나눠 읽게 하고, 파이썬으로 계산한 중간 결과를 다음 단계에서 다시 쓸 수 있다. 19일 오픈라우터에 무료 API도 열려 약 296GB의 가중치를 내려받지 않고 모델을 시험할 수 있다.",
    "introSources": [
      [
        "Prime Intellect 발표",
        "https://www.primeintellect.ai/blog/intellect-4"
      ],
      [
        "OpenRouter 무료 모델",
        "https://openrouter.ai/prime-intellect/intellect-4:free"
      ],
      [
        "INTELLECT-4 모델 카드",
        "https://huggingface.co/PrimeIntellect/INTELLECT-4"
      ],
      [
        "허깅페이스 가중치 파일 목록",
        "https://huggingface.co/PrimeIntellect/INTELLECT-4/tree/main"
      ]
    ],
    "followups": [
      "intellect",
      "opus",
      "saemangeum",
      "blacksea"
    ],
    "rail": [
      {
        "title": "연구실에서 써볼 도구",
        "entries": [
          "gnm",
          "chonk",
          "knolo"
        ]
      },
      {
        "title": "개발자들이 따져 본 문제",
        "entries": [
          "local-size",
          "interview",
          "restore"
        ]
      },
      {
        "title": "오늘의 생활 정보",
        "entries": [
          "snow",
          "insurance",
          "electric"
        ]
      },
      {
        "title": "세계 주요 뉴스",
        "entries": [
          "redsea",
          "japan",
          "fiji"
        ]
      }
    ],
    "notes": {
      "git": "12월 20일 07:34 KST 기준. 누적 스타는 GitHub 저장소 API, 당일 증가량은 GitHub Trending 일간 목록을 기준으로 했다. 목록 밖의 chonk.cpp는 누적치만 표시했다. 활용 예시는 공개 연구에 맞춰 제안한 실험이다.",
      "talk": "국내 GeekNews의 제작자 글과 해외 레딧·Hacker News의 토론을 읽었다. 직접 측정한 결과와 출시 전후의 기대·우려를 구분했다. 각 글은 참여자 개인의 경험과 의견을 담고 있다."
    },
    "experiment": {
      "title": "학습용과 시험용 녹음에 같은 화자가 섞인 걸 찾아낼까",
      "body": "가상의 학습용 목록에 A·B·C, 검증용에 C·D, 시험용에 B·E를 넣고 같은 화자라도 녹음마다 서로 다른 번호를 붙인다. 먼저 오픈라우터 무료 모델에 세 목록을 텍스트로 붙여 넣고 두 곳 이상에 등장한 화자와 해당 목록을 짝지어 달라고 한다. 정답은 B가 학습·시험, C가 학습·검증이다. 프라임 에이전트도 쓴다면 별도 실습 환경에서 같은 자료를 파일 세 개로 나눠 주고, 각 파일에서 읽은 화자 수와 교집합을 확인한다. 녹음 번호만 비교하면 두 건을 모두 놓친다.",
      "sources": [
        [
          "OpenRouter 무료 모델",
          "https://openrouter.ai/prime-intellect/intellect-4:free"
        ],
        [
          "Prime Agent 사용 안내",
          "https://github.com/PrimeIntellect-ai/prime-agent"
        ],
        [
          "INTELLECT-4 모델 카드",
          "https://huggingface.co/PrimeIntellect/INTELLECT-4"
        ]
      ]
    },
    "footer": "한국시간 2026년 12월 20일 07:35 기준 · 직전 24시간의 국내외 발표와 보도를 중심으로 네이버 뉴스, RSS, 공식 문서, 모델 카드, GitHub 및 커뮤니티 원문을 대조했다. 최근 며칠 사이 공개된 연구와 도구도 포함했다. 해외 발표 날짜는 현지 기준이다.",
    "entries": [
      {
        "id": "intellect",
        "section": "tech",
        "title": "INTELLECT-4의 무료 API와 프라임 에이전트로 각각 할 수 있는 일",
        "tag": "공개 가중치 · MIT",
        "body": "오픈라우터에서 텍스트 전용 모델을 호출하면 입력과 출력을 합쳐 최대 104만 8,576토큰을 쓸 수 있다. 무료 모델의 기본 한도는 분당 20회, 하루 50회다. 유료 모델은 100만 토큰당 일반 입력 0.10달러, 출력 0.40달러다. 모델이 작성한 코드를 실행하고 하위 에이전트를 관리하려면 별도 도구가 필요하다. 프라임 에이전트는 윈도우 x64 설치판을 제공하며 사용자 권한으로 코드를 실행한다.",
        "sources": [
          [
            "Prime Intellect 발표",
            "https://www.primeintellect.ai/blog/intellect-4"
          ],
          [
            "INTELLECT-4 모델 카드",
            "https://huggingface.co/PrimeIntellect/INTELLECT-4"
          ],
          [
            "OpenRouter 무료 모델",
            "https://openrouter.ai/prime-intellect/intellect-4:free"
          ],
          [
            "OpenRouter 요금",
            "https://openrouter.ai/prime-intellect/intellect-4"
          ],
          [
            "무료 요청 한도",
            "https://openrouter.ai/collections/free-models"
          ],
          [
            "Prime Agent 사용 안내",
            "https://github.com/PrimeIntellect-ai/prime-agent"
          ]
        ],
        "notes": [
          [
            "개발사 자체 평가",
            "개발팀이 같은 기반 모델에서 출발한 두 모델을 비교했다. 코드 수정 평가 DeepSWE 1.1에서 INTELLECT-4는 58.0점, 딥시크 V4 플래시 0731은 54.4점이었다. 터미널 작업 평가 Terminal-Bench 2.1에서는 각각 81.0점과 82.7점으로 순서가 바뀌었다. 각 모델에 연결한 실행 도구도 달랐다."
          ]
        ]
      },
      {
        "id": "cascade",
        "section": "tech",
        "title": "엔비디아, 터미널과 웹 화면 작업을 학습한 코딩 모델 공개",
        "tag": "Nemotron-Labs Cascade-3 · OpenMDW 1.1",
        "body": "엔비디아가 18일 공개한 캐스케이드 3는 매개변수 300억 개 중 토큰마다 약 30억 개를 쓴다. 개발팀은 소프트웨어 수정부터 화면 구현과 3D 제작까지 실습 환경과 과제를 합쳐 100만 개 가까이 만들었다. 가중치는 허깅페이스에서 받을 수 있다. 실행 예시는 vLLM 0.25.1 이상과 GPU 한 장을 쓰며, 시험 장비에는 H100과 H200이 포함됐다. 활성화되는 매개변수만 보고 필요한 메모리를 잡으면 전체 가중치를 담을 공간이 부족할 수 있다.",
        "sources": [
          [
            "엔비디아 연구팀",
            "https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/"
          ],
          [
            "모델 카드와 실행 환경",
            "https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B"
          ]
        ]
      },
      {
        "id": "etched",
        "section": "tech",
        "title": "낯선 AI 칩에 맞춰 28시간 동안 다듬은 코드, 성능 상한의 97%에 도달",
        "tag": "오픈AI·에치드 공동 실험",
        "body": "오픈AI는 모델이 훈련 때 보지 못한 에치드 칩의 설명서를 읽고 Kimi K3의 일부 연산을 처리하는 코드를 작성했다고 밝혔다. 97%의 기준은 그 연산에서 칩의 계산 능력과 메모리 대역폭으로 추정한 최고 속도다. 별도 실험에서는 이미 최적화한 Kimi K3의 입력 처리 코드를 30시간 동안 개선해 칩당 처리량을 14.2% 높였다.",
        "sources": [
          [
            "오픈AI 측정 방법과 결과",
            "https://openai.com/index/faster-inference-with-etched/"
          ]
        ]
      },
      {
        "id": "pi-one",
        "section": "tech",
        "title": "전문가가 7분 걸리는 작업, 로봇 AI π1은 어디까지 해낼까",
        "tag": "피지컬 인텔리전스 · 연구 시연",
        "body": "피지컬 인텔리전스는 16일 공개한 π1 연구에서 영상·언어와 로봇 동작을 처음부터 함께 학습시켰다. 연구진은 전문가가 같은 로봇을 원격 조종해 일을 마치는 데 걸린 시간으로 과제 난도를 표시했다. 8개월 전 모델 π0.7은 전문가가 39초 걸리는 과제에서 평균 절반까지 진행할 것으로 추정됐다. π1은 전문가가 7분 가까이 걸리는 과제에서 같은 수준에 도달했다. 공개 페이지에서 실제 작업 영상을 볼 수 있다.",
        "sources": [
          [
            "π1 시연과 평가 방법",
            "https://www.pi.website/blog/pi1"
          ]
        ]
      },
      {
        "id": "mojo",
        "section": "tech",
        "title": "Mojo 1.3, 검색 결과가 없을 때를 코드에서 구분한다",
        "tag": "개발 언어 · 정식판",
        "body": "문자열을 찾는 함수가 이제 위치를 찾았을 때만 정수를 돌려준다. 기존에 반환값을 곧장 숫자로 쓰던 코드는 검색에 실패한 경우를 따로 처리해야 한다. 새로 도입한 union과 match를 쓰면 음성 처리 결과도 성공하면 자막, 실패하면 사유를 담아 한곳에서 분기할 수 있다. 애플 M6 GPU 지원도 추가됐다.",
        "sources": [
          [
            "Mojo 1.3 변경 내역",
            "https://mojolang.org/releases/v1.3.0/"
          ],
          [
            "Modular 릴리스",
            "https://github.com/modular/modular/releases/tag/max/v26.8.0"
          ]
        ]
      },
      {
        "id": "copilot",
        "section": "tech",
        "title": "코파일럿에서 Kimi K3와 MAI-Code-1.1-Flash 지원 종료",
        "tag": "GitHub Copilot · 전환 안내",
        "body": "깃허브가 18일 채팅·자동완성·에이전트 등에서 두 모델 지원을 끝냈다. 권장 대체 모델은 각각 Kimi K3.1 Pro와 MAI Code 2 Flash다. 조직 계정에서 대체 모델이 보이지 않으면 관리자가 코파일럿 정책에서 사용을 허용했는지 확인할 수 있다.",
        "sources": [
          [
            "GitHub 지원 종료 공지",
            "https://github.blog/changelog/2026-12-18-github-copilot-models-deprecated-on-december-18-2026/"
          ]
        ]
      },
      {
        "id": "gnm",
        "section": "git",
        "title": "google/GNM",
        "tag": "머리 자세 추정 · Apache 2.0",
        "body": "구글 GNM은 머리 모양과 표정, 자세를 따로 조절하는 3D 모델이다. 파이썬 3.12 이상이 필요하며 최근 파이토치에서 관절 회전을 확인하는 테스트를 추가했다. 함께 공개한 GMR은 얼굴 한 개를 잘라낸 사진에서 자세를 추정한다. SODA 실험에선 소리가 도착하는 방향을 고정한 채 가상 화자의 고개만 왼쪽·정면·오른쪽으로 돌려 보자. 영상에서 추정한 각도를 실제로 설정한 값과 비교하면, 소리와 영상을 합치기 전에 시각 정보의 오차를 알 수 있다.",
        "sources": [
          [
            "GitHub 저장소",
            "https://github.com/google/GNM"
          ],
          [
            "GMR v4 모델 카드",
            "https://huggingface.co/google/gmr-v4"
          ],
          [
            "회전 테스트 변경 내역",
            "https://github.com/google/GNM/commit/90ba15b0d4ab97c32414a363463f66e8e9215b18"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "공개 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "stars": 2870,
        "growth": 329
      },
      {
        "id": "chonk",
        "section": "git",
        "title": "V3sr/chonk.cpp",
        "tag": "로컬 추론 · MIT",
        "body": "그래픽카드 메모리보다 큰 모델의 일부를 시스템 메모리에 두고 자주 쓰는 부분만 GPU에 남긴다. 미스트랄 5 나노용 개발팀 예시에서 주 모델 파일은 49.72GiB다. RTX 3090 24GB 구성에는 시스템 메모리 64GB 이상을 권한다. 19일 공개한 1.2.0은 적재 전에 빈 메모리를 확인한다. 공개 음성 인식 예문을 짧은 문장과 긴 문단으로 나눠 교정할 때 첫 답변 대기 시간과 처리 속도를 따로 재볼 만하다.",
        "sources": [
          [
            "GitHub 저장소",
            "https://github.com/V3sr/chonk.cpp"
          ],
          [
            "1.2.0 변경 내역",
            "https://github.com/V3sr/chonk.cpp/releases/tag/v1.2.0"
          ],
          [
            "가중치와 메모리 조건",
            "https://github.com/V3sr/chonk.cpp#hardware-requirements"
          ],
          [
            "공개 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "stars": 225
      },
      {
        "id": "immich",
        "section": "git",
        "title": "immich-app/immich",
        "tag": "사진·영상 관리 · AGPL 3.0",
        "body": "직접 서버를 운영하는 사진·영상 관리 도구다. 18일 나온 4.0에는 FUTO Backups 공개 베타가 들어갔다. 데이터베이스를 이전하는 절차도 달라졌다. 멀티모달 실험 영상을 보관한다면 우선 합성 영상 다섯 편을 앨범으로 묶어 별도 환경에서 복원해 보자. 파일이 모두 열리는지와 앨범 구성이 유지되는지를 따로 확인하면 된다.",
        "sources": [
          [
            "GitHub 저장소",
            "https://github.com/immich-app/immich"
          ],
          [
            "4.0 릴리스 노트",
            "https://github.com/immich-app/immich/releases/tag/v4.0.0"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "공개 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "stars": 122271,
        "growth": 197
      },
      {
        "id": "ds4",
        "section": "git",
        "title": "antirez/ds4",
        "tag": "로컬 멀티모달 추론 · MIT",
        "body": "DwarfStar는 미스트랄 5 나노와 플래시의 텍스트·이미지 입력을 Metal, CUDA, ROCm에서 지원한다. 최근 이미지 변환 결과나 출력 점수가 유효하지 않을 때 생성을 중단하도록 수정했다. 음성 딥페이크 탐지 보고서에 쓰는 스펙트로그램 한 장과 그에 맞춰 만든 빈 이미지를 각각 입력해 보자. 빈 그림에서도 음성의 특징을 지어내는지 살펴볼 수 있다.",
        "sources": [
          [
            "GitHub 저장소",
            "https://github.com/antirez/ds4"
          ],
          [
            "이미지 오류 처리 변경",
            "https://github.com/antirez/ds4/commit/dd23541a2df726dae82fbba1cbb4fb233a6e5f02"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "공개 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "stars": 24841,
        "growth": 95
      },
      {
        "id": "knolo",
        "section": "git",
        "title": "HiveForensics-AI/knolo-core",
        "tag": "자료 출처 추적 · Apache 2.0",
        "body": "여러 에이전트가 같은 자료를 읽었는지 대조하는 도구다. 저장소의 6.2.0 설명에는 답을 찾을 때 거친 근거를 추적하는 Cortex가 추가됐다. 화자 언러닝 논문의 수정 전후 평가표를 각각 묶고 두 도구가 같은 판본을 참조했는지 비교해 볼 수 있다. 조회 기록이 일치해도 논문에서 옮긴 숫자가 맞는지는 원표와 대조해야 한다.",
        "sources": [
          [
            "GitHub 저장소",
            "https://github.com/HiveForensics-AI/knolo-core"
          ],
          [
            "근거 확인 기능 수정",
            "https://github.com/HiveForensics-AI/knolo-core/commit/cda32d907bec0c2aeff241d3acb77141915fbc38"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "공개 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "stars": 433,
        "growth": 12
      },
      {
        "id": "saemangeum",
        "section": "kr-ai",
        "title": "현대차그룹, 새만금 AI 데이터센터 투자 규모 5조 8천억 원에서 10조 원으로 확대",
        "tag": "산업 · 투자협약",
        "body": "현대차그룹과 새만금개발청 등이 18일 데이터센터와 태양광 발전 사업에 관한 투자협약을 맺었다. 데이터센터 사업비는 현대차그룹이 4조 9천억 원, 외부 투자자가 5조 1천억 원을 맡는 구조다. 인허가와 기반 시설 협의를 거쳐 내년 3월 착공하고 2029년부터 AI 학습에 필요한 GPU를 빌려주는 서비스를 시작할 계획이다.",
        "sources": [
          [
            "새만금개발청 투자협약",
            "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156794489"
          ],
          [
            "연합뉴스 투자 내역",
            "https://www.yna.co.kr/view/AKR20261218059400003"
          ]
        ]
      },
      {
        "id": "traffic",
        "section": "kr-ai",
        "title": "올림픽대로와 강변북로 5개 구간서 AI가 역주행·낙하물 감지",
        "tag": "서울 · 교통 관제",
        "body": "서울시설공단이 기존 카메라 영상에서 정지 차량과 보행자 진입, 도로 화재 등 아홉 가지 상황을 감지해 관제 담당자에게 알리는 시스템을 도입했다. 영상 인식 기술이 움직임을 포착하면 시각언어모델이 무슨 일이 벌어졌는지 글로 설명한다. 반포대교~한남대교, 한강대교~동작대교 구간 등이 우선 적용 대상이다.",
        "sources": [
          [
            "서울시설공단 설치 구간",
            "https://www.sisul.or.kr/open_content/publicity/bbs/bbsMsgDetail.do?bcd=pub_news&msg_seq=998"
          ],
          [
            "헤럴드경제",
            "https://n.news.naver.com/mnews/article/016/0002739327"
          ]
        ]
      },
      {
        "id": "lab",
        "section": "kr-ai",
        "title": "AI 정부 실험실 개발과제 69개 무단 반출, 이용자 14명 정보도 무단 조회",
        "tag": "행정안전부 · 조사 결과",
        "body": "행정안전부는 AI 정부 실험실에서 공무원이 만든 개발과제 69개가 외부로 반출됐으며 이 중 25개는 공개 과제였다고 밝혔다. 과제 안에서 개인정보는 발견되지 않았다. 별도로 이용자 14명의 이름과 소속 등은 무단 조회됐고, 이 정보가 외부로 전송된 흔적은 확인되지 않았다. 행안부는 당사자에게 통지하고 접근 권한을 점검했다.",
        "sources": [
          [
            "행정안전부 설명자료",
            "https://www.mois.go.kr/frt/bbs/type001/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000009&nttId=131899"
          ],
          [
            "디지털데일리",
            "https://n.news.naver.com/mnews/article/138/0002252706"
          ]
        ]
      },
      {
        "id": "kat",
        "section": "kr-ai",
        "title": "AI 비서에 국내 070 번호를 연결해 통화와 문자 처리",
        "tag": "KAT Cloud · 상용 서비스",
        "body": "한국에이아이통신이 19일 국내 개발자 커뮤니티에 전화 연동 도구를 소개했다. 클로드 코드나 커서에서 외부 도구를 연결하는 규격인 MCP로 발신을 요청하거나 통화 요약과 받아쓰기를 조회할 수 있다. 가입 시 국내 휴대전화 본인 확인이 필요하다. 개인 요금은 부가세 별도 월 5천 원부터로, 발신 70분과 문자 50건 등을 포함한다. AI 통화 시간과 받아쓰기에는 별도 요금이 붙는다.",
        "sources": [
          [
            "공식 요금표",
            "https://katcloud.kr/pricing"
          ],
          [
            "클로드 코드 연동",
            "https://katcloud.kr/integrations/claude-code"
          ],
          [
            "운영사 소개 글",
            "https://news.hada.io/topic?id=39293"
          ]
        ]
      },
      {
        "id": "students",
        "section": "kr-ai",
        "title": "사진 속 위치 단서와 학습용 문장의 문제점을 찾는 고교생들",
        "tag": "전국민 AI 페스티벌 · 시연",
        "body": "19일 공개된 AI 동행 성과공유회 후기에 두 학생 팀의 시연이 소개됐다. 광주 광덕고 팀은 사진을 올릴 때 위치 노출을 막는 웹서비스를, 부산일과학고 팀은 AI 학습 자료에서 주의가 필요한 문장과 이유를 표시하는 도구를 만들었다. 두 팀 모두 지난 11~13일 행사에서 시민들에게 시제품을 선보였다.",
        "sources": [
          [
            "사업 운영사 동아사이언스 현장 취재",
            "https://n.news.naver.com/mnews/article/584/0000040659"
          ]
        ]
      },
      {
        "id": "indie",
        "section": "kr-ai",
        "title": "게임 난이도는 AI로 조절하고, 음향은 시안까지만 맡긴 이유",
        "tag": "비버롹스 2026 · 현장 취재",
        "body": "연합뉴스가 인디게임 축제에서 만난 개발자 20여 명은 작업에 따라 AI를 다르게 썼다. 반지하게임즈는 플레이 기록을 분석해 난이도를 조절하고 기획자가 직접 개발 도구를 만들 때 AI를 쓴다. 트루게임은 음향 담당자가 없을 때 AI로 시안을 만든 뒤 최종 작업은 외부 창작자에게 맡겼다. 뉴스1이 만난 관람객 사이에서도 재미를 우선하는 의견과 AI로 만든 그림에 거부감을 보인 의견이 나뉘었다.",
        "sources": [
          [
            "연합뉴스 개발자 인터뷰",
            "https://www.yna.co.kr/view/AKR20261218131500017"
          ],
          [
            "뉴스1 현장 취재",
            "https://www.news1.kr/it-science/game-review/6391640"
          ]
        ]
      },
      {
        "id": "opus",
        "section": "global-ai",
        "title": "앤트로픽, 차기 클로드 오퍼스에서 언어 모델 사전학습 연구 제한",
        "tag": "AI 연구 정책 · 적용 예고",
        "body": "앤트로픽은 18일자 공지에서 다음 오퍼스부터 연구 대상 모델의 크기와 관계없이 사전학습용 데이터와 모델 구조, 학습 방법 등의 연구 요청을 차단하겠다고 밝혔다. 회사 측은 AI가 더 강한 모델을 만드는 방법을 찾아내는 속도를 늦추려는 조치라고 설명했다. 차단 사실을 표시하고 앱에서는 이전 모델로 자동 전환한다. API에서는 개발자가 전환 기능을 선택해야 한다. 일반 코딩과 추천 시스템 개발 등은 제한 대상에서 뺐다. 회사 내부 연구용 모델에는 같은 제한을 적용하지 않는다.",
        "sources": [
          [
            "앤트로픽 정책 원문",
            "https://www.anthropic.com/news/expanding-safeguards-ai-research"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261220003100091"
          ]
        ]
      },
      {
        "id": "oversight",
        "section": "global-ai",
        "title": "코덱스가 내 실험에서 무엇을 결정했나…연구자가 중요하게 본 문항의 정답률 51%",
        "tag": "오픈AI · 내부 연구",
        "body": "오픈AI 연구자 94명이 최근 코덱스에 맡긴 작업에서 에이전트가 실제로 내린 결정을 맞히는 질문 540개에 답했다. 이 가운데 본인이 가장 중요하다고 평가한 결정의 정답률은 51%였다. 세 가지 답 중 무작위로 고르면 약 33%다. 연구진은 작업 후 기억을 물은 조사여서 실험 당시의 이해도와는 차이가 날 수 있다고 밝혔다. 실험을 맡길 때 비교 대상과 데이터 제외 기준을 별도 기록으로 남길 이유가 있다.",
        "sources": [
          [
            "오픈AI 조사 설계와 한계",
            "https://openai.com/index/human-oversight-of-ai-research/"
          ]
        ]
      },
      {
        "id": "google-safety",
        "section": "global-ai",
        "title": "구글 AI 연구자 닐 난다 사임, 독립 평가기관 METR로 옮긴다",
        "tag": "구글 · AI 안전",
        "body": "구글에서 AI의 판단 과정을 해석하는 팀을 이끌었던 닐 난다가 18일 가디언 기고에서 사임과 함께 독립 평가기관 METR에 합류한다고 밝혔다. AI가 발전하는 속도를 안전 연구가 따라가기 어렵다는 게 그의 판단이다. 이달 초에는 구글에서 14년간 일한 제프 클링너가 자율무기 관련 회사 방침과 AI 개발 속도에 우려를 표하며 퇴사 이유를 밝혔다.",
        "sources": [
          [
            "닐 난다의 가디언 기고",
            "https://www.theguardian.com/commentisfree/2026/dec/18/google-deepmind-ai-development"
          ],
          [
            "AP 보도",
            "https://apnews.com/article/fd1a6e106b8c44c65e6a79ed0a0fbab1"
          ],
          [
            "제프 클링너의 공개 글",
            "https://whyileftgoogle.ai/"
          ]
        ]
      },
      {
        "id": "faa",
        "section": "global-ai",
        "title": "미 항공청, 고고도 관제 자동화 논의 보도에 관제사 대체 계획 부인",
        "tag": "미국 · 항공교통",
        "body": "뉴욕타임스는 미국 연방항공청 내부 회의에서 높은 고도를 비행하는 항공기의 관제를 AI에 맡기고 돌발 상황에 사람이 개입하는 방안이 논의됐다고 보도했다. 항공청은 관제사를 AI로 대체할 계획이 없다고 밝혔다. 이미 쓰이는 스마트 시스템은 날씨와 운항 일정을 분석해 항로 변경을 권고하는 역할을 한다. AI가 직접 관제 지시를 내리는 일정은 확정되지 않았다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261220001800072"
          ],
          [
            "데일리비스트가 받은 항공청 답변",
            "https://www.thedailybeast.com/trump-faas-behind-the-scenes-ai-push-sparks-safety-fears"
          ]
        ]
      },
      {
        "id": "journal",
        "section": "global-ai",
        "title": "도시계획 학술지 JPER, 논문 심사에 저자 발표와 질의 절차 도입",
        "tag": "학술 출판 · 편집장 인터뷰",
        "body": "미국 도시계획 학술지 JPER의 저스틴 홀랜더 공동 편집장은 20일 공개된 인터뷰에서 저자가 연구를 설명하는 영상을 내부에 공유한 뒤 질의와 토론을 거치도록 했다고 밝혔다. AI가 수행하거나 작성한 연구를 가려내려는 취지다. 심사 부담이 늘어난다는 지적에 따라 발표 검토를 도울 별도 심사자도 모집하기로 했다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261219039900004"
          ],
          [
            "편집장의 정책 설명",
            "https://justinhollander.substack.com/p/if-a-bot-does-research-should-it"
          ]
        ]
      },
      {
        "id": "productivity",
        "section": "global-ai",
        "title": "미국에서 AI를 많이 쓰는 업종, 생산성 증가율이 더 빠르게 올랐다",
        "tag": "앤트로픽 경제지수 · 63개 산업",
        "body": "앤트로픽이 올 2분기까지 미국 63개 산업의 생산성을 분석했다. 2025년 이후 업무에 AI를 쓰는 비중이 상위 25%인 업종의 연간 노동생산성 증가율은 나머지 업종보다 6%포인트 더 큰 폭으로 상승했다. IT와 금융 등은 챗GPT가 나오기 전에도 생산성이 상대적으로 빨리 늘던 업종이다. 연구진은 관측된 차이를 전부 AI의 효과로 해석하기 어렵다고 설명했다.",
        "sources": [
          [
            "앤트로픽 분석 보고서",
            "https://www.anthropic.com/research/economic-index-december-2026-report"
          ],
          [
            "아이뉴스24",
            "https://n.news.naver.com/mnews/article/031/0001085509"
          ]
        ]
      },
      {
        "id": "snow",
        "section": "dom",
        "title": "강원 남부 산지에 30㎝ 이상 눈 예보, 일부 지역은 월요일 새벽까지",
        "tag": "기상청 · 20일 05시 발표",
        "body": "기상청은 20일 아침부터 강원 동해안과 산지에 비나 눈이 내리고, 일부 지역은 21일 새벽 3시까지 이어질 것으로 내다봤다. 이틀간 예상 적설량은 강원 산지 5~20㎝, 남부 산지 많은 곳 30㎝ 이상, 동해안 3~8㎝다. 산간 도로를 이용할 때는 눈이 그친 뒤에도 노면 결빙에 주의해야 한다.",
        "sources": [
          [
            "강원지방기상청 예보",
            "https://www.weather.go.kr/w/forecast/notice.do?stnId=105"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261220004300062"
          ]
        ]
      },
      {
        "id": "summit",
        "section": "dom",
        "title": "한미, 군함 건조 협력 논의…청와대는 내년 초 안보 대표단 교류 추진",
        "tag": "한미 정상회담 · 결과 브리핑",
        "body": "청와대가 19일 공개한 회담 결과에 따르면 양국 정상은 군함 건조를 포함한 조선 분야에서 협력을 서두르기로 했다. 이 대통령은 핵추진잠수함과 원자력 분야의 협의를 서둘러 달라고 요청했다. 청와대는 6월 이후 멈춘 안보 협의를 재개해 내년 초 대표단이 오가는 것을 목표로 제시했다.",
        "sources": [
          [
            "국가안보실장 브리핑",
            "https://www.korea.kr/briefing/presidentView.do?newsId=148978358"
          ],
          [
            "연합뉴스 후속 취재",
            "https://www.yna.co.kr/view/AKR20261219044800001"
          ]
        ]
      },
      {
        "id": "electric",
        "section": "dom",
        "title": "전기요금 연료비 조정 폭, kWh당 ±5원에서 ±10원으로 확대 검토",
        "tag": "에너지 · 검토 단계",
        "body": "한전이 계산한 올 4분기 연료비 조정단가는 kWh당 7.3원이었지만 상한을 적용해 실제로는 5원이 붙었다. 연합뉴스는 기후에너지환경부와 한전이 연료 가격 변화를 더 반영할 수 있도록 상한과 하한을 두 배로 넓히는 방안을 논의 중이라고 보도했다. 아직 검토 단계라 이 방안만으로 다음 분기 요금이 얼마나 달라질지는 알 수 없다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261219033100003"
          ],
          [
            "한전 4분기 산정 내역",
            "https://www.kepco.co.kr/home/media/newsroom/notice/boardView.do?boardMngNo=14&boardNo=2759"
          ]
        ]
      },
      {
        "id": "cpi",
        "section": "dom",
        "title": "소비자물가에 AI 구독료 포함, 마라탕은 같은 재료와 양으로 비교",
        "tag": "국가데이터처 · 물가 통계",
        "body": "국가데이터처가 소비자물가지수 기준을 2025년으로 바꾸며 소프트웨어 구독료와 클라우드 저장공간 이용료 등을 추가했다. 챗GPT와 제미나이 같은 유료 서비스는 일반 소프트웨어와 함께 구독료 항목에 들어간다. 손님이 재료를 골라 담는 마라탕은 매장별로 대표 구성을 정해 같은 중량의 한 그릇 가격을 매달 비교한다.",
        "sources": [
          [
            "국가데이터처 개편 설명",
            "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156794529"
          ],
          [
            "뉴스1 조사 방식 해설",
            "https://n.news.naver.com/mnews/article/421/0009354595"
          ]
        ]
      },
      {
        "id": "benefit",
        "section": "dom",
        "title": "10월 실업급여 수급자 세 명 중 한 명은 60세 이상",
        "tag": "고용행정통계 · 연령별 집계",
        "body": "10월 실업급여를 받은 58만 4,509명 가운데 60세 이상은 19만 5,277명으로 33.4%였다. 2009년 10월에는 8.3%였다. 고용보험 가입자 중 60세 이상 비중은 올해 10월 19.2%로, 가입자 구성에 비해 수급자에서 고령층이 차지하는 비중이 더 컸다.",
        "sources": [
          [
            "한국고용정보원 월별 지급 통계",
            "https://eis.work24.go.kr/eisps/rpt/reptDtl.do?menuId=020030020"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261219052600002"
          ]
        ]
      },
      {
        "id": "incidents",
        "section": "dom",
        "title": "12월 첫 보름 대기업 침해사고 신고 68건, 작년 같은 기간은 7건",
        "tag": "한국인터넷진흥원 · 국회 제출 자료",
        "body": "한국인터넷진흥원이 국회에 제출한 자료를 보면 1~15일 대기업 침해사고 신고 68건 중 63건이 시스템 해킹, 5건이 악성코드 감염·유포였다. 신고는 지난해 같은 기간의 약 9.7배다. 같은 기업의 중복 신고 가능성을 감안해 기업명 첫 글자가 같은 곳을 한 곳으로 묶어도 최소 31곳이 피해를 봤다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261218135200017"
          ],
          [
            "디지털데일리 주요 사고 정리",
            "https://n.news.naver.com/mnews/article/138/0002252706"
          ]
        ]
      },
      {
        "id": "repair",
        "section": "dom",
        "title": "경기도, 아파트 외벽 도장과 옥상 방수 면적을 계산해 준다",
        "tag": "공동주택 · 내년 시행 계획",
        "body": "경기도는 내년부터 설계 도면으로 보수공사 면적을 계산해 아파트 관리사무소 등에 제공할 계획이다. 기존 셀프 견적 프로그램은 사용자가 면적을 직접 입력해야 해 자료를 구하기 어려운 단지는 활용에 제약이 있었다. 입주민은 같은 면적을 기준으로 예상 공사비와 시공사 견적을 비교할 수 있게 된다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261218150800061"
          ],
          [
            "경기도 지원 계획",
            "https://gnews.gg.go.kr/briefing/brief_gongbo_view.do?BS_CODE=s017&number=71939"
          ]
        ]
      },
      {
        "id": "insurance",
        "section": "dom",
        "title": "내년 실손보험료 평균 8~9% 인상 전망, 아직 요율 검증 중",
        "tag": "보험 · 업계 전망",
        "body": "보험사들이 내년 실손의료보험료 희망 인상률을 제출해 보험개발원이 검증하고 있다. 연합뉴스가 20일 업계와 금융당국을 취재한 결과 전 세대 평균 인상률은 8~9%로 예상됐다. 올해 평균 인상률은 7.8%였다. 내년 수치는 검증과 협의를 거쳐 손해보험협회와 생명보험협회가 발표할 예정이며, 가입한 시기와 상품에 따라 개인별 인상 폭은 달라질 수 있다.",
        "sources": [
          [
            "연합뉴스 20일 취재",
            "https://www.yna.co.kr/view/AKR20261219036100002"
          ],
          [
            "메가경제 보험업계 전망",
            "https://www.megaeconomy.co.kr/news/newsview.php?ncode=1065601854160591"
          ]
        ]
      },
      {
        "id": "blacksea",
        "section": "world",
        "title": "루마니아 영해에서 상선 3척 드론 피격, 대통령은 러시아 지목",
        "tag": "흑해 · 해상 운송",
        "body": "루마니아 영해에서 18일 상선 세 척이 드론 공격을 받았다. 니쿠쇼르 단 대통령은 19일 비행 궤적을 근거로 러시아가 점령한 크림반도에서 드론을 발사했다고 밝혔다. 러시아는 상선을 겨냥했다는 주장을 부인해 왔다. 피해 해역은 우크라이나가 다뉴브강 항구를 거쳐 곡물과 해바라기유를 수출하는 항로에 가깝다.",
        "sources": [
          [
            "AP 대통령 브리핑 보도",
            "https://apnews.com/article/1f1bd3bebc6cd421f1bbafe7d17d3b2b"
          ],
          [
            "BBC 해상 운송 상황",
            "https://www.bbc.co.uk/news/articles/ck1wrwzzd1vxo"
          ]
        ]
      },
      {
        "id": "redsea",
        "section": "world",
        "title": "사우디 주도 연합군이 예멘 항구 타격, 후티는 사우디 항구 공격 경고",
        "tag": "예멘 · 홍해 항로",
        "body": "사우디아라비아 주도 연합군은 19일 예멘 후티 반군이 통제하는 라스 이사 항구의 물자를 공격했다고 밝혔다. 후티는 보복 대상으로 사우디의 홍해 연안 항구를 지목하고 선사에 배를 빼라고 요구했다. 연합군은 유엔 사찰 절차를 어긴 선박 세 척에도 조치를 취했다고 밝혔으나 어떤 선박에 무슨 조치를 했는지는 공개하지 않았다.",
        "sources": [
          [
            "KBS 연합군 발표 보도",
            "https://n.news.naver.com/mnews/article/056/0012316750"
          ],
          [
            "뉴스1 후티 성명 보도",
            "https://n.news.naver.com/mnews/article/421/0009354561"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261220002700079"
          ]
        ]
      },
      {
        "id": "hormuz",
        "section": "world",
        "title": "이란 혁명수비대, 호르무즈 해협에서 하루 동안 유조선 4척 폭발 주장",
        "tag": "이란 · 당사자 발표",
        "body": "이란 혁명수비대는 19일 오전 유조선 두 척에 이어 저녁에 두 척이 더 폭발했다고 발표했다. 추가로 발표한 두 척은 해협 동쪽에서 원유를 옮겨 싣고 있었다는 설명이다. 선박별 피해와 폭발 경위는 독립적으로 확인되지 않았다. 해협의 물류 차질은 수개월째 이어지고 있다. 두바이에서는 지난달 성탄절 납기를 맞추려고 덴마크산 전나무 450그루를 화물기로 들여왔다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261220001400079"
          ],
          [
            "뉴스1",
            "https://n.news.naver.com/mnews/article/421/0009354541"
          ],
          [
            "연합뉴스 두바이 물류 보도",
            "https://www.yna.co.kr/view/AKR20261220006600009"
          ]
        ]
      },
      {
        "id": "japan",
        "section": "world",
        "title": "일본, 안보 전략 문서 3건 개정…미국은 동맹 강화에 도움 된다며 환영",
        "tag": "일본 · 안보 정책",
        "body": "일본 정부는 18일 국가안전보장전략과 국가방위전략, 방위력정비계획을 개정했다. 장기 분쟁에 대비해 방위 장비를 생산하고 공급하는 능력을 키우겠다는 취지다. 핵추진잠수함 도입 여부는 2027회계연도에 결정하기로 했다. 미국 국무부는 19일 일본이 역내 안보에서 더 큰 역할을 맡는 방향을 지지했다.",
        "sources": [
          [
            "일본 방위성 개정 문서",
            "https://www.mod.go.jp/en/d_policy/basis/index.html"
          ],
          [
            "AP 전략 분석",
            "https://apnews.com/article/21a2c3c076ff168d44835b94b8f86406"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261220001500071"
          ],
          [
            "아주프레스 잠수함 검토 일정",
            "https://m.ajupress.com/view/20261218163939418"
          ]
        ]
      },
      {
        "id": "paris",
        "section": "world",
        "title": "프랑스 생활비 부담 항의 시위, 내무부 집계 전국 7만 3천 명",
        "tag": "프랑스 · 물가",
        "body": "성탄절 방학이 시작된 19일 파리와 프랑스 각지에서 시민들이 생활비 상승에 항의했다. 프랑스 내무부는 파리 5,500명을 포함해 전국에서 7만 3천 명이 참가한 것으로 집계했다. 지난 10월 시위 때와 같은 충돌을 우려한 당국이 도심 집회를 제한하면서 파리 지하철역 약 20곳이 문을 닫았다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261220001751081"
          ],
          [
            "AP 파리 현장",
            "https://apnews.com/article/c08e016b4dfd0b7dc234bdb1b4d6c3e7"
          ]
        ]
      },
      {
        "id": "fiji",
        "section": "world",
        "title": "피지, 가뭄으로 국가 재난사태 내년 1월 16일까지 연장",
        "tag": "남태평양 · 식수난",
        "body": "피지가 엘니뇨로 인한 가뭄에 대응해 국가 재난사태를 30일 연장했다. 관측 대상 수원의 65% 이상이 위험 수준까지 떨어졌다. 피지 기상당국은 내년 2월까지 강수량이 평년을 밑돌 것으로 전망했다. 정부는 식수 확보에 어려움을 겪는 이웃과 물을 나눠 달라고 요청했다.",
        "sources": [
          [
            "BBC 총리 발표 보도",
            "https://www.bbc.co.uk/news/articles/cknv4v5pg1leo"
          ],
          [
            "피지빌리지 현지 보도",
            "https://www.fijivillage.com/new/save-water-share-water-this-christmas-as-government-extends-state-of-disaster-by-30-days-8ec405/"
          ]
        ]
      },
      {
        "id": "local-size",
        "section": "talk",
        "title": "INTELLECT-4를 집에서 돌리려면 얼마나 큰 저장장치가 필요할까",
        "tag": "레딧 LocalLLaMA · 실행 전 논의",
        "body": "한 참여자는 구형 딥시크 모델을 바탕으로 했다는 지적에, 더 큰 후속작을 돌리기 힘든 환경에서는 이 크기도 의미가 있다고 봤다. 다른 참여자는 4비트 모델을 가정해 장비 구성을 이야기하다가 공개된 파일은 8비트라고 짚었다. 해당 장비에서 직접 실행한 결과는 제시하지 않았다.",
        "sources": [
          [
            "기반 모델 크기에 관한 댓글",
            "https://www.reddit.com/r/LocalLLaMA/comments/1yoi4rg/comment/19ucn6aa07ooy/"
          ],
          [
            "정밀도와 장비에 관한 댓글",
            "https://www.reddit.com/r/LocalLLaMA/comments/1yoi4rg/comment/19ucknrzv2bb9/"
          ],
          [
            "INTELLECT-4 모델 카드",
            "https://huggingface.co/PrimeIntellect/INTELLECT-4"
          ],
          [
            "허깅페이스 가중치 파일 목록",
            "https://huggingface.co/PrimeIntellect/INTELLECT-4/tree/main"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "MXFP8 판의 가중치 파일 44개를 합치면 약 296.3GB다. 한 번에 계산에 참여하는 매개변수가 130억 개여도 전체 2,840억 개를 저장할 공간은 필요하다. 이 파일 크기와 실행에 필요한 GPU 메모리는 서로 다른 값이다."
          ]
        ],
        "related": "intellect"
      },
      {
        "id": "interview",
        "section": "talk",
        "title": "AI 면접 요약에 평가의 근거가 된 발언을 붙인 이유",
        "tag": "GeekNews · 국내 제작기",
        "body": "국내 개발자가 공개한 AISensus는 답변이 모호하면 추가 질문을 하고, 면접이 끝나면 요약한 내용에 근거가 된 발언을 붙여 준다. 개발자는 합격 여부를 판단하는 기능을 두지 않았고 면접을 AI가 진행한다는 사실도 알린다고 설명했다. 채용 현장에서 이런 방식이 얼마나 유용할지 의견을 구했다.",
        "sources": [
          [
            "개발자 소개 글",
            "https://news.hada.io/topic?id=39273"
          ],
          [
            "개발 일지",
            "https://jblove.net/1948"
          ],
          [
            "서비스 소개",
            "https://aivance.kr/sensus.html"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "점수가 없어도 요약이 강조한 한마디가 인상을 좌우할 수 있다. 가상의 면접 답변에서 주장을 정정하는 대목을 끝에 넣고 요약에도 정정 내용이 남는지 살펴보자."
          ]
        ]
      },
      {
        "id": "course",
        "section": "talk",
        "title": "동료들에게 언어 모델의 원리를 가르치는 일도 막힐까",
        "tag": "Hacker News · 적용 전 우려",
        "body": "한 이용자는 동료들에게 언어 모델이 다음 단어를 고르는 과정을 설명할 교재를 클로드와 함께 만들 계획이었다. 앤트로픽의 새 정책을 읽고 기초 개념 설명까지 제한될지 걱정했다. 다른 참여자는 새 모델을 만드는 스타트업과 선두 업체의 격차가 더 벌어질 가능성을 지적했다.",
        "sources": [
          [
            "교재 제작을 준비하던 이용자",
            "https://news.ycombinator.com/item?id=50962578"
          ],
          [
            "신생 기업에 미칠 영향",
            "https://news.ycombinator.com/item?id=50961543"
          ],
          [
            "앤트로픽 정책 원문",
            "https://www.anthropic.com/news/expanding-safeguards-ai-research"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "차기 모델에서 실제로 교재 작성이 거절됐다는 후기는 아니다. 회사가 열거한 대상은 사전학습 연구이며, 그 주변의 요청까지 잘못 차단될 수 있다는 점은 회사도 인정했다."
          ]
        ],
        "related": "opus"
      },
      {
        "id": "chonk-test",
        "section": "talk",
        "title": "그래픽카드 한 장에서 초당 100토큰, 내 PC에서도 나올까",
        "tag": "Hacker News · 개발자와 사용자 측정",
        "body": "chonk.cpp 개발팀은 RTX 3090으로 길이가 4,096토큰인 산문을 입력했을 때 초당 108.2토큰을 생성했다고 기록했다. 윈도우 11에서 RTX 3090 Ti와 메모리 96GB를 쓴 이용자는 1.2 버전으로 짧은 시험을 세 차례 돌려 초당 39.9~53.5토큰을 얻었다며 차이가 나는 이유를 물었다.",
        "sources": [
          [
            "사용자가 공개한 측정표",
            "https://news.ycombinator.com/item?id=50969890"
          ],
          [
            "개발자가 밝힌 입력 구성",
            "https://news.ycombinator.com/item?id=50957952"
          ],
          [
            "개발팀 측정표",
            "https://github.com/V3sr/chonk.cpp#single-gpu-benchmarks"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "입력 내용과 실행 환경이 서로 달라 두 수치로 그래픽카드의 우열을 가릴 수 없다. 같은 파일과 문장으로 첫 실행과 반복 실행을 나누고, 입력을 읽는 시간과 답을 쓰는 시간을 구분하면 비교가 쉬워진다."
          ]
        ],
        "related": "chonk"
      },
      {
        "id": "restore",
        "section": "talk",
        "title": "사진 서버를 관리하던 사람이 자리를 비우면 누가 복원할까",
        "tag": "Hacker News · 운영 경험",
        "body": "Immich 4.0 공개 글에서 한 이용자는 가족 중 자신만 서버를 다룰 줄 알아 사진을 복원할 사람이 없다는 걱정을 꺼냈다. 비슷한 상황이라는 다른 이용자는 보조 저장장치와 외부에 사진을 백업하고, 복원하거나 관리형 서비스로 옮기는 절차를 가족이 볼 수 있게 위키에 적었다고 답했다.",
        "sources": [
          [
            "가족 사진을 맡은 이용자의 질문",
            "https://news.ycombinator.com/item?id=50959654"
          ],
          [
            "다른 이용자의 복구 기록",
            "https://news.ycombinator.com/item?id=50966296"
          ],
          [
            "Immich 4.0 토론",
            "https://news.ycombinator.com/item?id=50957839"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "백업 완료 표시만으로는 가족이 원하는 사진을 찾을 수 있는지 알기 어렵다. 사본을 두고 다른 사람이 안내문만 읽으며 특정 날짜의 앨범 하나를 되살릴 수 있는지 시험해 보자."
          ]
        ],
        "related": "immich"
      }
    ]
  },
  {
    "date": "2026-12-19",
    "edition": "아침판",
    "time": "08:00",
    "title": "구글 제미나이 헬륨, 외부 평가서\n전작과 같은 점수에 과제당 비용 37% 절감",
    "intro": "구글이 18일 제미나이 헬륨을 전 세계에 순차 배포하기 시작했다. 독립 평가기관 아티피셜 애널리시스의 지능 지수 5.1에서 헬륨은 기본 추론 설정으로 전작 하이드로젠의 최고 설정과 같은 50점을 받았다. 이때 과제당 비용은 3.61달러에서 2.28달러로 약 37% 줄었다. 개발자는 구글 AI 스튜디오와 API에서 시험할 수 있다. 제미나이 무료 이용자에게는 질문에 따라 헬륨이 자동으로 배정된다.",
    "introSources": [
      [
        "구글 공식 발표",
        "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
      ],
      [
        "Artificial Analysis 비교 평가",
        "https://artificialanalysis.ai/articles/gemini-helium"
      ],
      [
        "딥마인드 모델 카드",
        "https://deepmind.google/models/model-cards/gemini-helium/"
      ],
      [
        "Google AI Studio에서 체험",
        "https://aistudio.google.com/prompts/new_chat?model=gemini-helium"
      ]
    ],
    "followups": [
      "helium",
      "glimmer",
      "gpt-live",
      "ai-law"
    ],
    "rail": [
      {
        "title": "공개 모델로 해볼 일",
        "entries": [
          "hydra",
          "relic",
          "loyal"
        ]
      },
      {
        "title": "개발자가 직접 써보니",
        "entries": [
          "retry",
          "redstone",
          "guitar"
        ]
      },
      {
        "title": "한국 경제와 생활",
        "entries": [
          "summit",
          "housing",
          "fires"
        ]
      },
      {
        "title": "세계 주요 뉴스",
        "entries": [
          "boj",
          "enlargement",
          "unifil"
        ]
      }
    ],
    "experiment": {
      "title": "헬륨의 추론을 줄여도 음성 탐지 결과표의 오류를 잡을까",
      "body": "음성 딥페이크 탐지 실험을 가정해 결과표 한 장에 가상 사례 10개를 적는다. 각 행에는 실제 음성 수, 그중 합성으로 잘못 분류한 수, 합성 음성 수와 오탐률을 넣는다. 실제 음성 80개 중 4개를 잘못 판정했다면 오탐률은 5%다. 세 행에만 합성 음성까지 포함한 전체 개수로 나눈 잘못된 값을 적어 둔다. AI 스튜디오에서 헬륨의 추론 설정을 최소와 중간으로 바꿔 가며 같은 표를 새 대화에 넣고 잘못된 행과 계산 근거를 요청해 보자. 세 오류를 모두 찾았는지, 맞는 행까지 오류로 표시했는지 확인한 뒤 재시도를 포함한 시간과 토큰 수를 비교한다.",
      "sequence": "가상 사례 10개 준비 → 최소·중간 설정에서 각각 검산 → 정답과 총사용량 대조",
      "sources": [
        [
          "음성 딥페이크 탐지 연구 소개",
          "https://fromm-finnn.github.io/kdcpf/"
        ],
        [
          "헬륨 추론 설정",
          "https://aistudio.google.com/docs/whats-new-gemini-helium"
        ],
        [
          "Google AI Studio",
          "https://aistudio.google.com/prompts/new_chat?model=gemini-helium"
        ]
      ]
    },
    "notes": {
      "git": "12월 19일 07:32 KST에 GitHub 저장소에서 누적 스타를, GitHub Trending 일간 목록에서 당일 증가량을 확인했다. 목록 밖의 Rattle은 누적치만 실었다. 활용 예시는 공개 연구와 연결해 제안한 실험이다.",
      "talk": "국내 GeekNews와 해외 Hacker News에서 최근 올라온 댓글과 해당 글을 함께 읽었다. 각 사례는 작성자 개인이나 평가팀의 경험과 의견이다. 시험 결과와 가정, 기대를 구분해 실었다."
    },
    "footer": "한국시간 2026년 12월 19일 07:34 기준 · 직전 24시간의 국내외 공식 발표와 보도를 중심으로 네이버 뉴스, RSS, 모델 카드, GitHub와 커뮤니티 원문을 대조했다. 최근 공개된 도구와 이전 발표의 후속 소식도 포함했다. 해외 발표와 시장 종가는 현지 날짜다.",
    "entries": [
      {
        "id": "helium",
        "section": "tech",
        "title": "헬륨과 하이드로젠의 토큰 단가는 같은데, 왜 작업 비용은 달라졌을까",
        "tag": "Google · API 정식판",
        "body": "헬륨은 간단한 문서 분류부터 여러 파일을 고치는 코딩까지 작업에 맞춰 추론 강도를 다섯 단계로 조절한다. 외부 평가에서 헬륨은 기본값인 ‘높음’으로 하이드로젠의 ‘최고’ 설정과 같은 점수를 받았다. 추론에 쓰는 토큰도 출력 요금에 포함되므로 필요한 답을 더 적은 토큰으로 얻으면 비용이 내려간다. 구글의 사내 코딩 실험에서는 중간 설정으로 하이드로젠 대비 추정 비용이 20~30% 줄었다. 어떤 작업을 어떤 설정으로 비교하느냐에 따라 차이가 난다.",
        "sources": [
          [
            "구글 발표",
            "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
          ],
          [
            "독립 평가·비용 비교",
            "https://artificialanalysis.ai/articles/gemini-helium"
          ],
          [
            "지식 평가의 환각률 정의",
            "https://artificialanalysis.ai/evaluations/omniscience"
          ],
          [
            "모델 사양·한도",
            "https://aistudio.google.com/docs/models/gemini-helium"
          ],
          [
            "두 모델 API 요금",
            "https://ai.google.dev/gemini-api/docs/pricing"
          ],
          [
            "GitHub Copilot 적용 대상",
            "https://github.blog/changelog/2026-12-18-gemini-helium-in-github-copilot/"
          ]
        ],
        "notes": [
          [
            "비용과 공개 범위",
            "표준 API에는 무료 구간이 있다. 헬륨과 하이드로젠의 유료 표준 요금은 100만 토큰당 입력 1.50달러, 추론을 포함한 출력 7.50달러다. 헬륨의 일괄 처리 요금은 각각 0.75달러와 3.75달러다. 헬륨은 글·이미지·음성·영상·문서를 받아 글로 답하며 입력과 출력을 합쳐 최대 104만 8,576토큰을 쓴다. 가중치는 공개되지 않았다."
          ],
          [
            "정확도와 한계",
            "두 모델을 모두 최고 설정으로 비교하면 지능 지수 5.1에서 헬륨이 55점, 하이드로젠이 50점이다. 별도의 지식 평가에서 정답률도 헬륨 56%, 하이드로젠 50%였다. 다만 정답을 내지 못한 사례에서 오답이 차지한 비율은 헬륨 18%, 하이드로젠 8%였다. 평가팀은 부분 답변과 응답 보류를 오답과 구분했다."
          ],
          [
            "GitHub Copilot",
            "사용량에 따라 과금하는 Pro·Pro+·Max·Business·Enterprise 이용자는 순차적으로 VS Code와 CLI 등에서 헬륨을 선택할 수 있다. 기존 프리미엄 요청 방식으로 결제하는 연간 구독은 대상에서 빠진다."
          ]
        ]
      },
      {
        "id": "glimmer",
        "section": "tech",
        "title": "메타, 맥과 개인용 GPU에서 돌리는 뮤즈 글리머 1.5 공개",
        "tag": "Meta · Apache 2.0",
        "body": "메타가 18일 글과 이미지, 영상을 읽는 300억 매개변수 모델의 가중치를 공개했다. 4비트 압축본 두 종류는 메모리 24GB·32GB급 기기를 겨냥했다. 아티피셜 애널리시스가 집계한 터미널 코딩 평가(Terminal-Bench 4.1) 성공률은 이전 글리머의 0.5%에서 34.8%로 올랐다. 반면 별도 지식 평가의 정답률은 28%에서 21%로 낮아졌다. 공개한 가중치를 직접 구동하면 외부 API 호출료 없이 쓸 수 있다.",
        "sources": [
          [
            "메타 발표",
            "https://research.meta.ai/blog/muse-glimmer-1-5"
          ],
          [
            "모델 카드",
            "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B"
          ],
          [
            "기기별 모델 선택",
            "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/blob/main/GETTING_STARTED.md"
          ],
          [
            "공식 실행 도구",
            "https://github.com/meta-models/muse-inference"
          ],
          [
            "독립 평가",
            "https://artificialanalysis.ai/articles/meta-muse-glimmer-1-5"
          ]
        ],
        "notes": [
          [
            "실행 환경",
            "메타의 전용 도구는 Python 3.11 이상과 애플 실리콘 맥의 macOS 26.2 이상 또는 지원되는 엔비디아·AMD GPU를 갖춘 리눅스가 필요하다. 다른 실행 도구는 아직 정식 지원을 준비 중인 경우가 있어 버전별로 확인해야 한다."
          ]
        ]
      },
      {
        "id": "gpt-live",
        "section": "tech",
        "title": "GPT-Live-1.2, 휴대폰 화면이 바뀌면 설명 도중에도 다음 단계를 안내한다",
        "tag": "OpenAI · 실시간 영상",
        "body": "휴대폰 화면을 공유한 채 앱 설정을 배우다 다른 메뉴를 열면, 챗GPT가 화면 변화를 보면서 안내를 이어 갈 수 있다. iOS와 안드로이드의 Plus·Pro·Business·Enterprise 이용자에게 영상과 화면 공유를 제공한다. Free와 Go의 기본 음성 모델은 별도 버전인 Quip이다. 개발자는 WebRTC로 영상과 소리를 보내고 사용자가 말을 멈춘 뒤 AI가 얼마나 빨리 응답할지도 조정할 수 있다. 영상은 입력만 지원한다. 작은 글씨를 잘못 읽거나 사용자가 건너뛴 단계까지 마쳤다고 판단할 수 있다.",
        "sources": [
          [
            "오픈AI 배포 범위·한계",
            "https://openai.com/index/introducing-gpt-live-1-2/"
          ],
          [
            "API 기능·요금",
            "https://developers.openai.com/api/docs/models/gpt-live-1.2"
          ],
          [
            "모델 안전성 평가",
            "https://deploymentsafety.openai.com/gpt-live-1-2"
          ]
        ],
        "notes": [
          [
            "10분 통화 비용",
            "API에서 10분 내내 활성 상태라면 음성만 쓸 때 0.50달러, 영상을 계속 공유하면 0.70달러다. 대기 상태는 분당 0.02달러다. 뒤에서 호출한 모델과 도구 사용료는 별도로 붙는다."
          ]
        ]
      },
      {
        "id": "inkling",
        "section": "tech",
        "title": "인클링, 대화를 이어 가면서 검색과 화면 작업을 따로 처리한다",
        "tag": "Thinking Machines Lab · 미국 체험판",
        "body": "싱킹머신스랩이 17일 공개한 Inkling Interaction은 대화를 이어 가는 동안 별도로 자료를 검색하거나 도구를 실행해 결과를 대화에 합친다. 교육 업체 브릴리언트의 시연에서는 학생이 풀이를 말하는 동안 수식을 쓰다가 실수가 나온 대목에서 힌트를 줬다. 웹 체험판은 초당 한 장씩 영상을 읽어 빠른 움직임은 놓칠 수 있다.",
        "sources": [
          [
            "개발사 발표·이용 조건",
            "https://thinkingmachines.ai/news/inkling-interaction/"
          ],
          [
            "체험판 약관",
            "https://thinkingmachines.ai/legal/inkling-interaction-preview-addendum/"
          ],
          [
            "미국 웹 체험판",
            "https://playground.thinkingmachines.ai/"
          ],
          [
            "API 대기 등록",
            "https://playground.thinkingmachines.ai/api-access"
          ]
        ],
        "notes": [
          [
            "미국 한정 체험",
            "미국 내 18세 이상 이용자가 결제 수단을 인증하면 하루 최대 15회, 회당 6분까지 무료다. 외부 도구를 연결하는 MCP 기능은 API용이다. API는 일부 협력사에 제공하며 일반 개발자는 대기 명단에 등록할 수 있다."
          ]
        ]
      },
      {
        "id": "hydra",
        "section": "tech",
        "title": "퍼플렉시티, 여러 AI가 조사한 자료를 한 게시판에서 공유하는 도구 공개",
        "tag": "Hydra 1 Flash · MIT",
        "body": "퍼플렉시티가 웹 조사에 맞춰 추가 학습한 3,210억 매개변수 모델과 실행 도구를 공개했다. 여러 에이전트가 검색한 자료와 파일을 공유하며 서로의 결과를 확인할 수 있다. 모델 가중치는 MIT 라이선스다. 맥이나 리눅스에서 Rust 1.95 이상으로 명령줄 도구를 설치해 API로 시험할 수 있다. 검색과 모델 호출에는 요금이 들 수 있다. 자체 서버에서는 vLLM이나 SGLang으로 가중치를 구동하는 방법을 안내한다.",
        "sources": [
          [
            "모델 카드와 평가",
            "https://huggingface.co/perplexity-ai/hydra-1-flash"
          ],
          [
            "실행 도구와 요구 사항",
            "https://github.com/perplexityai/hydra"
          ]
        ]
      },
      {
        "id": "relic",
        "section": "tech",
        "title": "1999년까지의 글로 배운 AI에 2000년대 예측을 맡겨 본다",
        "tag": "Relic-Y2K · Apache 2.0",
        "body": "제너럴 리즈닝은 2000년 이전에 작성된 자료로 사전 학습한 영어 대화 모델을 공개했다. 미래 예측을 평가할 때 결과를 이미 접했을 가능성을 낮추려는 시도다. ChatY2K 웹에서 1999년 말 시점으로 향후 10년의 인터넷 보급을 전망하게 한 뒤 실제 기록과 대조할 수 있다. 200억 매개변수 가중치는 공개돼 있으며 Transformers로 실행할 수 있다. 개발사 API는 100만 토큰당 입력 0.10달러, 출력 0.30달러다. 개발팀은 날짜가 잘못 붙은 문서 등으로 2000년 이후 지식이 섞였을 가능성을 남겨 뒀다.",
        "sources": [
          [
            "연구팀 설명",
            "https://gr.inc/releases/relic"
          ],
          [
            "모델 카드·한계",
            "https://huggingface.co/GeneralReasoning/Relic-Y2K-20B-Chat"
          ],
          [
            "ChatY2K 체험",
            "https://chaty2k.com"
          ]
        ]
      },
      {
        "id": "loyal",
        "section": "tech",
        "title": "270억 매개변수급 모델을 6.16GB 파일에 담은 Loyal 6GB",
        "tag": "로컬 실행 · Apache 2.0",
        "body": "Loyal AI는 Qwen3.8-27B에서 대부분의 가중치를 −1, 0, 1 세 값으로 저장했다. 내려받는 GGUF 파일 크기는 약 6.16GB다. 긴 대화를 처리하는 데 필요한 메모리는 이보다 더 든다. 가중치를 읽을 때 변환을 거쳐야 해서 개발팀이 지정한 llama.cpp 버전과 수정 사항을 적용해야 한다. 모델 카드의 빌드 예시는 엔비디아 CUDA를 사용한다.",
        "sources": [
          [
            "Loyal AI 모델 카드·실행 조건",
            "https://huggingface.co/LoyalAI/loyal-6gb"
          ]
        ]
      },
      {
        "id": "nano-gguf",
        "section": "tech",
        "title": "미스트랄 5 나노, 개인 서버용 압축 파일은 얼마나 클까",
        "tag": "후속 · Unsloth",
        "body": "전날 소개한 나노 프리뷰를 언슬로스가 GGUF 형식으로 변환해 올렸다. 4비트 계열인 UD-Q4_K_XL의 두 파일은 표시 용량을 합치면 약 53.4GB다. 이미지 처리용 파일은 별도이며 긴 입력을 처리하려면 추가 메모리도 필요하다. 변환본에도 미스트랄의 자체 공개 가중치 라이선스가 적용된다.",
        "sources": [
          [
            "변환본·라이선스",
            "https://huggingface.co/unsloth/NemoChonk-Nano-95B-A7B-Preview-GGUF"
          ],
          [
            "4비트 파일 두 개",
            "https://huggingface.co/unsloth/NemoChonk-Nano-95B-A7B-Preview-GGUF/tree/main/UD-Q4_K_XL"
          ],
          [
            "이미지 처리 파일",
            "https://huggingface.co/unsloth/NemoChonk-Nano-95B-A7B-Preview-GGUF/tree/main"
          ]
        ]
      },
      {
        "id": "blink",
        "section": "tech",
        "title": "화면 공유 중 인증번호를 기기 안에서 찾아내는 Blink",
        "tag": "OBS · 승인제 모델",
        "body": "Blink-4.3M은 영상 속 글자의 위치와 주변 화면을 보고 주소나 로그인 코드처럼 가릴 부분을 찾는다. 제작자가 제시한 가중치 크기는 17.5MB다. 독점 라이선스가 적용되며 허깅페이스에서 승인을 받아야 ONNX 파일을 내려받을 수 있다. OBS 연동 프로그램은 별도다. 놓치는 글자가 있을 수 있어 가상 정보가 들어간 녹화본으로 빠른 화면 전환부터 시험하는 편이 좋다.",
        "sources": [
          [
            "Blink 모델 카드·접근 조건",
            "https://huggingface.co/Igorblinkk/Blink-4.3M"
          ]
        ]
      },
      {
        "id": "chronos",
        "section": "tech",
        "title": "다음 주 서버 이전 일정을 수요 예측에 반영하려면",
        "tag": "다시 보기 · Chronos-3",
        "body": "아마존이 4일 발표한 시계열 모델이 18일 국내 개발자 커뮤니티에 소개됐다. 과거 사용량과 함께 트래픽이 언제 돌아올지 글로 알려 주면 예측을 조정한다. Apache 2.0으로 공개한 다섯 모델 가운데 Tiny는 49.5MB로 CPU에서 돌릴 수 있다. 글을 조건으로 추가할 때는 별도 텍스트 인코더 1.2GB가 필요하다. 공식 예제는 문장 변환에 아마존 베드록의 클로드도 호출하므로 계정과 이용료를 확인해야 한다.",
        "sources": [
          [
            "아마존 연구팀",
            "https://www.amazon.science/blog/introducing-chronos-3-steering-forecasts-with-natural-language"
          ],
          [
            "모델별 용량과 예제",
            "https://huggingface.co/amazon/chronos-3-base"
          ],
          [
            "GeekNews 소개",
            "https://news.hada.io/topic?id=39197"
          ]
        ]
      },
      {
        "id": "workflow",
        "section": "tech",
        "title": "GitHub Actions, 같은 조직 안에서 앱 비밀키 저장 없이 다른 저장소에 접근",
        "tag": "개발 도구 · 공개 프리뷰",
        "body": "GitHub 앱 관리자가 저장소와 워크플로 파일, 브랜치, 실행 이벤트를 지정해 두면 조건을 만족한 작업이 실행 중에 짧게 쓸 인증 정보를 받는다. 다른 저장소의 테스트 결과를 읽기 위해 앱 비밀키를 장기간 보관하고 주기적으로 교체하던 부담이 줄어든다. 접근 범위는 기존 앱 설치 권한 안으로 한정된다. 이번 프리뷰는 소유 조직에만 설치할 수 있는 비공개 앱과 같은 조직의 워크플로에 한정된다. 앱 하나에 정책을 최대 10개까지 등록할 수 있다.",
        "sources": [
          [
            "GitHub 변경 공지",
            "https://github.blog/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/"
          ]
        ]
      },
      {
        "id": "anarlog",
        "section": "git",
        "title": "fastrepl/anarlog",
        "tag": "회의 기록 · MIT",
        "body": "데스크톱 2.0.20에서는 녹음 전인 노트를 연 채 다른 앱이 마이크를 쓰면, 설정에 따라 5초 뒤 녹음이 시작된다. 자동 시작과 자동 요약을 각각 끌 수 있다. 음성 프라이버시 실험이라면 이 설정부터 확인하자. 지원되는 윈도우 PC에서 베타판을 열어 가상 회의 녹음을 내장 Whisper로 일괄 변환하고, 로컬 요약 모델을 선택한 뒤 네트워크를 끊어도 녹취와 요약이 모두 끝나는지 살펴볼 수 있다.",
        "sources": [
          [
            "저장소",
            "https://github.com/fastrepl/anarlog"
          ],
          [
            "2.0.20 변경 사항",
            "https://anarlog.so/changelog/desktop/2.0.20/"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "공개 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "stars": 10524,
        "growth": 16
      },
      {
        "id": "cinetic",
        "section": "git",
        "title": "Leonxlnx/cinetic",
        "tag": "연구 영상 제작 · MIT",
        "body": "Cinetic 3의 Studio는 장면 구성부터 음악에 맞춘 편집, 내보낸 영상 점검까지 돕는다. 로컬 도구에는 Python 3.10 이상과 FFmpeg 등이 필요하다. SODA의 마이크 네 개를 지나는 파면을 그려 보고, 소리가 도착하는 순서와 영상에서 불이 켜지는 순서가 같은지 느린 재생으로 확인해 보자. 음원은 곡마다 별도 이용 조건이 있다.",
        "sources": [
          [
            "저장소",
            "https://github.com/Leonxlnx/cinetic"
          ],
          [
            "3.0.0 예제와 변경점",
            "https://github.com/Leonxlnx/cinetic/releases/tag/v3.0.0"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "공개 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "stars": 3928,
        "growth": 768
      },
      {
        "id": "unity",
        "section": "git",
        "title": "unitycatalog/unitycatalog",
        "tag": "데이터 관리 · Apache 2.0",
        "body": "음성 파일과 분석 표, 모델을 한곳에서 관리할 수 있는 카탈로그다. 19일 새벽 개발팀은 Iceberg 표를 생성하는 도중 임시 접근 권한이 만료돼도 저장을 확정하기 전에 갱신할 수 있도록 수정했다. 음성 딥페이크 탐지 실험에서는 같은 파일로 만든 서로 다른 버전의 특징값 표를 등록하고, 결과표에서 사용한 버전을 거슬러 찾을 수 있는지 점검해 보자.",
        "sources": [
          [
            "저장소",
            "https://github.com/unitycatalog/unitycatalog"
          ],
          [
            "Iceberg 변경 내역",
            "https://github.com/unitycatalog/unitycatalog/pull/2611"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "공개 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "stars": 3971,
        "growth": 112
      },
      {
        "id": "physicsnemo",
        "section": "git",
        "title": "NVIDIA/physicsnemo",
        "tag": "물리 시뮬레이션 · Apache 2.0",
        "body": "물리 현상을 학습하는 모델을 만들고 시험하는 프레임워크다. 개발팀은 공간을 작은 격자로 나누는 메시 기능을 별도 저장소로 옮기기 위해 기존 모듈의 변경을 동결했다. 공간 음향에 응용하려면 먼저 반사가 없는 가상 공간에서 네 마이크의 소리 도착 시각을 예측하고, 거리와 음속으로 계산한 값과 비교해 보자.",
        "sources": [
          [
            "저장소",
            "https://github.com/NVIDIA/physicsnemo"
          ],
          [
            "메시 모듈 분리 작업",
            "https://github.com/NVIDIA/physicsnemo/pull/2468"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "공개 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "stars": 3795,
        "growth": 37
      },
      {
        "id": "rattle",
        "section": "git",
        "title": "anthropics/rattle",
        "tag": "앤트로픽 · 연구용 언어",
        "body": "Rattle은 함수가 지켜야 할 조건을 적고, 컴파일러의 중간 표현에서 x86-64 리눅스 실행 파일까지 그 조건이 유지되는지 증명한다. 예를 들어 음성 데이터에서 구간을 잘라 내는 함수가 빈 입력에서도 범위를 벗어나지 않는지 따져 볼 수 있다. 소스 코드를 중간 표현으로 바꾸는 단계는 검증 범위 밖이다. 별도 표시가 없는 코드는 Apache 2.0이다. 유지보수와 보안 감사가 없는 연구용 공개본이므로 공식 예제로 범위를 한정하는 편이 좋다.",
        "sources": [
          [
            "저장소",
            "https://github.com/anthropics/rattle"
          ],
          [
            "함수 조건 작성 안내",
            "https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md"
          ],
          [
            "공개 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "stars": 6883
      },
      {
        "id": "ai-law",
        "section": "kr-ai",
        "title": "채용·대출 심사에 고영향 AI 쓰면 당사자에게 알리는 방안 추진",
        "tag": "AI기본법 · 공청회",
        "body": "과학기술정보통신부가 18일 공청회에서 생명과 안전, 기본권에 큰 영향을 미치는 AI를 업무에 쓰는 기관을 ‘운용자’로 구분하는 개선안을 제시했다. 채용 기업과 은행, 병원 등이 고영향 AI로 지원자를 평가하거나 환자를 진단한다면 사용 사실을 알리고 사람이 감독하도록 하는 내용이다. 개발사와 서비스를 제공하는 기업의 책임도 역할에 따라 나눈다. 실제 적용 대상과 시기는 향후 법 개정 과정에서 정해진다.",
        "sources": [
          [
            "과기정통부 공청회",
            "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156794479"
          ],
          [
            "이데일리 개선안 해설",
            "https://www.edaily.co.kr/News/Read?newsId=04122966645679832"
          ]
        ]
      },
      {
        "id": "patents",
        "section": "kr-ai",
        "title": "키프리스, 일상어로 특허를 찾고 학생·전공자별로 설명을 듣는다",
        "tag": "지식재산처 · 서비스 개시",
        "body": "18일 키프리스에 ‘이지 특허정보 에이전트’가 들어왔다. 예를 들어 마이크 여러 개로 소리가 난 곳을 찾는 기술을 말로 풀어 입력하면 관련 특허를 찾아준다. 각 발명이 해결하려는 문제와 효과를 요약하고 문헌에 대한 추가 질문에도 답한다. 기술을 비교할 때는 요약에서 눈여겨본 특징이 실제 특허 청구항에도 있는지 원문을 확인하자.",
        "sources": [
          [
            "공동 발표",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148978341"
          ],
          [
            "이데일리",
            "https://www.edaily.co.kr/News/Read?newsId=04106566645679832"
          ],
          [
            "키프리스 검색",
            "https://www.kipris.or.kr/"
          ]
        ]
      },
      {
        "id": "usage",
        "section": "kr-ai",
        "title": "‘모두의 AI’ 첫 사흘 하루 평균 203만 명 접속, 직접 질문한 사람은 63만 명",
        "tag": "이용 통계 · 후속",
        "body": "과기정통부가 15~17일 집계한 하루 평균 접속자는 203만 3천 명, 질문을 입력한 이용자는 63만 1천 명이었다. 접속자 수의 약 31%다. 이 기간 하루 평균 증명서 발급은 1만 5,032건, KTX 예매는 2,659건이었다. 발급과 예매는 처리 건수여서 실제 이용자 수와는 차이가 날 수 있다.",
        "sources": [
          [
            "과기정통부 집계",
            "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156794540"
          ],
          [
            "대한경제",
            "https://www.dnews.co.kr/uhtml/view.jsp?idxno=202612181643067480002"
          ]
        ]
      },
      {
        "id": "agent-test",
        "section": "kr-ai",
        "title": "AI가 돌아오는 항공편까지 취소한다면…모의 예약으로 오류 찾는다",
        "tag": "한국정보통신기술협회 · 2027년 계획",
        "body": "정부가 18일 공개한 계획에 따르면 한국정보통신기술협회는 내년 상반기 기업 상담을 시작하고 하반기부터 모의 시험 환경과 지원센터를 운영한다. 예약이나 결제, 메일 발송 중에 일부러 오류를 일으켜 AI가 멈추고 확인하는지, 다른 AI에 권한을 제대로 넘기는지 점검한다. 협회는 네 차례 모집해 40건 이상을 상담할 계획이다.",
        "sources": [
          [
            "과기정통부 행사 자료",
            "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156794444"
          ],
          [
            "뉴시스 현장 보도",
            "https://www.newsis.com/view/NISX20261218_0003915617"
          ]
        ]
      },
      {
        "id": "security",
        "section": "kr-ai",
        "title": "정부, 내년 주요 시설과 공공 시스템에 AI 상시 보안 점검 시범 도입",
        "tag": "개인정보보호위원회 · 과기정통부",
        "body": "정부는 18일 주요 정보통신 기반시설과 정보보호 관리체계 인증 기업, 정부 시스템에서 AI로 보안 위험을 찾고 수정 여부까지 확인하는 사업을 내년에 시작하겠다고 밝혔다. 공공기관과 민간기업은 내년 1분기까지 방치한 계정과 사용하지 않는 서비스, 보유 기한이 지난 개인정보를 집중 점검한다. 유출 피해자를 위한 상담과 신고, 구제 창구도 통합할 계획이다.",
        "sources": [
          [
            "정부 종합대책",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148978322"
          ],
          [
            "KBS 보도",
            "https://news.kbs.co.kr/news/pc/view/view.do?ncd=8742818"
          ]
        ]
      },
      {
        "id": "chips",
        "section": "global-ai",
        "title": "미국, 메가스피드 인도네시아 법인 등 47곳 수출통제 명단에 추가",
        "tag": "미 상무부 · 18일 발효",
        "body": "미국 상무부는 첨단 연산 장비가 허가받지 않은 곳으로 흘러갈 위험 등을 이유로 수출통제 대상에 기업과 기관 47곳을 추가했다. 지난달 메가스피드 본사 등을 지정한 데 이어 이번에는 인도네시아 법인까지 포함했다. 한국 컴퓨터 조립업체 한 곳도 명단에 올랐다. 해당 업체에 미국의 수출관리규정이 적용되는 제품을 공급할 때는 허가 여부를 확인해야 한다. 한국 업체의 구체적인 관여 경위는 확인되지 않았다.",
        "sources": [
          [
            "미 상무부 최종 규칙",
            "https://public-inspection.federalregister.gov/2026-26009.pdf#page=1"
          ],
          [
            "연합뉴스 명단 확인",
            "https://www.yna.co.kr/view/AKR20261219004951071"
          ]
        ]
      },
      {
        "id": "ms",
        "section": "global-ai",
        "title": "마이크로소프트, 핵심 제품의 양자내성암호 전환 목표를 2027년 말로 앞당겨",
        "tag": "AI와 보안 · 전환 계획",
        "body": "마이크로소프트가 핵심 제품과 서비스의 암호 교체 목표를 2029년에서 2027년 말로 앞당겼다. AI가 기존 암호 체계의 약점을 찾아낼 가능성에 대비해 양자컴퓨터 공격에도 견디도록 설계한 암호를 도입한다. 내년 초에는 기업이 오래된 암호 기술을 쓰는 시스템을 한눈에 파악할 수 있는 기능도 선보일 계획이다. 세부 일정은 1월 말에 공개한다.",
        "sources": [
          [
            "마이크로소프트 발표",
            "https://www.microsoft.com/en-us/security/blog/2026/12/18/accelerating-the-transition-to-stronger-cryptography/"
          ],
          [
            "디지털데일리",
            "https://www.ddaily.co.kr/page/view/2026121907121370989"
          ]
        ]
      },
      {
        "id": "marine",
        "section": "global-ai",
        "title": "노르웨이 앞바다에 풍력으로 돌리고 바닷물로 식히는 데이터센터 띄운다",
        "tag": "AI 인프라 · 실증 예정",
        "body": "아이키도 테크놀로지스(Aikido Technologies)는 부유식 데이터센터 시제품을 이달 중 미국에서 노르웨이로 보낼 예정이다. 내년 초부터 약 2년간 해상에서 시험한다. 바람으로 전력을 공급하고 바닷물로 서버를 식히는 구조다. 육지에 부지와 전력을 한꺼번에 확보하기 어려운 상황에서, 거친 해상 환경에서도 전력 공급과 유지보수가 가능한지 확인할 기회다.",
        "sources": [
          [
            "AP 현장 취재",
            "https://apnews.com/article/890be6683b01f580bd3e483c4ff93b82"
          ],
          [
            "아이키도 설비 구조",
            "https://www.aikidotechnologies.com/technology"
          ]
        ]
      },
      {
        "id": "un-ai",
        "section": "global-ai",
        "title": "한국이 주재한 유엔 AI 협의에 900명 이상 참여",
        "tag": "국제 협력 · 뉴욕",
        "body": "차지훈 주유엔 대사가 17일 두 차례 진행한 화상 협의에 기업과 대학, 시민사회 등이 참여했다. 참가자들은 국가 간 AI 활용 격차를 줄이는 방법과 안전 규범을 논의했다. 이번 협의는 한국과 세인트키츠네비스가 공동의장을 맡은 유엔 AI 거버넌스 글로벌 대화의 의제를 정하는 과정이다. 본회의는 내년 5월 3~4일 뉴욕에서 열린다.",
        "sources": [
          [
            "유엔 공식 일정",
            "https://www.un.org/global-dialogue-ai-governance/en/consultations-2027"
          ],
          [
            "이데일리 뉴욕 보도",
            "https://www.edaily.co.kr/News/Read?newsId=01508806645680160"
          ]
        ]
      },
      {
        "id": "anthropic",
        "section": "global-ai",
        "title": "앤트로픽 시가총액 2조 달러 돌파, 21일 나스닥100 편입",
        "tag": "미국 증시 · AI 기업",
        "body": "클로드 개발사 앤트로픽 주가가 18일 뉴욕 시장에서 전 거래일보다 12.78% 올라 155.07달러로 마감했다. 종가 기준 시가총액이 처음으로 2조 달러를 넘었다. 나스닥은 21일 개장 전부터 앤트로픽을 나스닥100에 넣는다. 이 지수를 그대로 따라가는 펀드의 보유 종목에도 앤트로픽이 들어가게 된다.",
        "sources": [
          [
            "나스닥 편입 공지",
            "https://ir.nasdaq.com/news-releases/news-release-details/anthropic-pbc-join-nasdaq-100-indexr-inclusion-coincide-annual"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261219008951072"
          ],
          [
            "뉴스1 종가",
            "https://www.news1.kr/world/usa-canada/6392243"
          ]
        ]
      },
      {
        "id": "summit",
        "section": "dom",
        "title": "한미 정상회담서 트럼프, 무역적자와 주한미군 연계…이 대통령은 국방비 증액 강조",
        "tag": "마러라고 · 회담 공개 발언",
        "body": "미국 플로리다에서 18일 열린 한미 정상회담에서 도널드 트럼프 미국 대통령은 한국과의 무역적자와 군사비 부담을 거론하며 해법을 찾지 못하면 주한미군을 철수할 수 있다고 말했다. 이재명 대통령은 한국이 스스로 방어할 역량을 키우고 있다며 장기적으로 국방비를 국내총생산의 3.5%까지 늘린다는 기존 목표를 재확인했다. 회담 초반 공개 질의응답에서 두 정상은 주한미군 철수 결정이나 일정을 발표하지 않았다.",
        "sources": [
          [
            "연합뉴스 현장 보도",
            "https://www.yna.co.kr/view/AKR20261219014400071"
          ],
          [
            "이 대통령 답변",
            "https://www.yna.co.kr/view/AKR20261219012251001"
          ],
          [
            "AP 취재",
            "https://apnews.com/article/55b3f6798eb92913e829684806f891f6"
          ],
          [
            "뉴스핌 회담 질의응답",
            "https://www.newspim.com/news/view/20261219000048"
          ]
        ]
      },
      {
        "id": "texas-power",
        "section": "dom",
        "title": "정부, 미국 텍사스 발전소에 76억 달러 추가 송금 결정",
        "tag": "대미 투자 · 22일 납입 기한",
        "body": "한미전략투자 운영위원회가 18일 대미 투자 1호 사업의 두 번째 투자금 집행을 의결했다. 한미전략투자공사가 22일까지 송금하면 9월에 낸 24억 달러를 합쳐 납입액이 100억 달러가 된다. 텍사스 AI 데이터센터에 전력을 공급할 6.5GW 규모의 가스복합화력발전소를 네 단계에 걸쳐 짓는 사업이다. 계획한 총사업비는 223억 달러다.",
        "sources": [
          [
            "재정경제부 발표",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148978328"
          ],
          [
            "국제뉴스",
            "https://www.gukjenews.com/news/articleView.html?idxno=3786871"
          ]
        ]
      },
      {
        "id": "housing",
        "section": "dom",
        "title": "서울 전역과 경기 12곳, 내년 6월 말까지 토지거래허가구역 유지",
        "tag": "국토교통부 · 주택",
        "body": "국토교통부가 이달 말 끝날 예정이던 지정을 내년 1월 1일부터 6월 30일까지 이어 간다고 발표했다. 해당 지역에서 허가 대상 아파트를 사려면 계속 관할 시군구의 허가를 받아야 하고, 매입 후 2년간 직접 거주해야 한다. 전세 계약이 남은 집을 살 계획이라면 기존 세입자의 퇴거 시점과 입주 가능일을 함께 확인할 필요가 있다.",
        "sources": [
          [
            "국토교통부 발표",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148978329"
          ],
          [
            "동아일보",
            "https://www.donga.com/news/Economy/article/all/20261218/135228737/2"
          ]
        ]
      },
      {
        "id": "fires",
        "section": "dom",
        "title": "영남 산불 피해 의료비, 비급여 진료와 간병비까지 확대",
        "tag": "행정안전부 · 내년 1월 28일 신청 마감",
        "body": "지난해 3월 경북·경남·울산 산불 때 대피하거나 복구에 참여하다 다치거나 병을 얻은 피해자는 비급여 진료비와 보조기기 구입비도 지원받을 수 있다. 간병비는 의학적으로 필요성을 인정받아야 한다. 2025년 3월 21일부터 2027년 1월 28일까지 발생한 비용이 기본 대상이다. 내년 1월 28일까지 주소지 시군구나 읍면동에 산불과의 관련성을 보여 주는 의사 소견서와 영수증 등 서류를 내면 심사를 거친다. 장기 치료는 추가 심의가 가능하다.",
        "sources": [
          [
            "행안부 지원 기준과 구비서류",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148978305"
          ],
          [
            "더팩트",
            "https://news.tf.co.kr/read/life/2403043.htm"
          ]
        ]
      },
      {
        "id": "warehouse",
        "section": "dom",
        "title": "평택 창고에 고립된 노동자 두 명 숨져…고용노동부 특별감독 예정",
        "tag": "사고 후속 · 경기 평택",
        "body": "17일 평택 위험물 보관 창고에서 철제 선반이 무너져 고립됐던 노동자 두 명이 약 21시간 만인 18일 오전 숨진 채 발견됐다. 선반과 화물이 통로를 막은 데다 인화성 증기가 차 구조에 어려움이 컸다. 경찰은 사고 원인과 안전수칙 준수 여부를 조사하고 고용노동부는 사업장을 특별감독하기로 했다.",
        "sources": [
          [
            "KBS 현장 취재",
            "https://news.kbs.co.kr/news/pc/view/view.do?ncd=8743111"
          ],
          [
            "연합뉴스TV 후속 보도",
            "https://www.yonhapnewstv.co.kr/news/MYH20261218201622muu"
          ]
        ]
      },
      {
        "id": "tickets",
        "section": "dom",
        "title": "올해 11월까지 온라인 암표 단속으로 377명 검거",
        "tag": "경찰청 · 공연과 스포츠",
        "body": "경찰은 올해 1~11월 온라인 암표 매매와 관련해 377명을 검거하고 4명을 구속했다. 법원은 향후 범죄수익을 추징할 수 있도록 약 57억 원의 재산을 미리 묶어 뒀다. 8월 28일부터는 자동 예매 프로그램을 쓰지 않아도 원판매자 등의 동의 없이 상습적으로 또는 영업 목적으로 공연·스포츠 입장권에 웃돈을 붙여 되팔거나 이를 알선하면 처벌 대상이 된다.",
        "sources": [
          [
            "경찰청 단속 결과와 적용 기준",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148978302"
          ],
          [
            "YTN 보도",
            "https://www.ytn.co.kr/_ln/0103_202612171813431508"
          ]
        ]
      },
      {
        "id": "weekend",
        "section": "dom",
        "title": "토요일 밤 제주에 비·눈, 일요일 강원 산지는 많은 곳 20㎝ 이상",
        "tag": "기상청 · 19일 오전 5시 예보",
        "body": "19일 오전 5시 서울은 영하 3.5도였다. 전국 낮 기온은 1~10도로 예상된다. 제주에는 밤 9시 이후 비가 내리는 곳이 있겠고 산지에는 눈이 섞일 수 있다. 20일 새벽부터 강원 동해안과 산지, 경북 동해안과 북동 산지에도 비나 눈이 예보됐다. 강원 산지에는 일요일 하루 5~15㎝, 많은 곳은 20㎝ 이상 쌓일 수 있다. 동해안으로 이동한다면 산길과 교량의 살얼음에 유의하자.",
        "sources": [
          [
            "기상청 단기예보",
            "https://www.weather.go.kr/w/weather/forecast/short-term.do"
          ],
          [
            "MBC 주말 날씨",
            "https://imnews.imbc.com/replay/2026/nwtoday/article/10001731_37012.html"
          ],
          [
            "연합뉴스 오전 5시 관측",
            "https://www.yna.co.kr/view/AKR20261219005700034"
          ]
        ]
      },
      {
        "id": "fuel",
        "section": "dom",
        "title": "전국 휘발유 평균 1,833.5원, 31주 연속 하락",
        "tag": "오피넷 · 12월 셋째 주",
        "body": "한국석유공사 오피넷 집계로 13~17일 전국 주유소의 휘발유 평균 판매가격은 리터당 1,833.5원으로 전주보다 18.7원 내렸다. 40리터를 채운다면 평균 748원 덜 드는 셈이다. 경유는 리터당 1,824.2원이었다. 휘발유는 제주가 1,877.4원, 대구가 1,803.8원으로 지역별 차이가 컸다.",
        "sources": [
          [
            "연합뉴스 주간 집계",
            "https://www.yna.co.kr/view/AKR20261218153700003"
          ],
          [
            "오피넷 평균 판매가격",
            "https://www.opinet.co.kr/user/dopospdrg/dopOsPdrgSelect.do"
          ],
          [
            "뉴시안 지역별 가격",
            "https://www.newsian.co.kr/news/articleView.html?idxno=103515"
          ]
        ]
      },
      {
        "id": "policy-funds",
        "section": "dom",
        "title": "내년 정책금융 공급 목표 260조 5천억 원, 올해 목표보다 8조 6천억 원 늘려",
        "tag": "금융위원회 · 2027년 계획",
        "body": "금융위원회는 산업은행·기업은행·신용보증기금·기술보증기금이 내년에 공급할 정책금융 가운데 160조 원을 다섯 개 중점 분야에 배정했다. 이들 분야의 증액분 10조 원 중 7조 원은 벤처·중소·중견기업 육성과 경영난 해소에 쓴다. 산업 현장의 수요를 반영해 로봇 등 물리 환경에서 작동하는 AI와 제조업 AI도 계획에 포함했다.",
        "sources": [
          [
            "금융위 공급 계획",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148978304"
          ],
          [
            "MBC",
            "https://imnews.imbc.com/news/2026/econo/article/10001546_36932.html"
          ],
          [
            "경향신문 분야별 배정",
            "https://www.khan.co.kr/article/202612181356001"
          ]
        ]
      },
      {
        "id": "kospi",
        "section": "dom",
        "title": "코스피 5,150.48로 약보합…장중 고점과 저점은 122.68포인트 차이",
        "tag": "한국 증시 · 18일 종가",
        "body": "코스피는 전 거래일보다 3.18포인트 내린 5,150.48로 마쳤다. 종가 변동률은 −0.06%였지만 장중에는 5,236.44까지 올랐다가 5,113.76까지 밀렸다. 코스닥은 0.47% 오른 746.92에 마감했다.",
        "sources": [
          [
            "파이낸셜뉴스",
            "https://www.fnnews.com/news/202612182035207389"
          ],
          [
            "CBC뉴스 장중 지수",
            "https://www.cbci.co.kr/news/articleView.html?idxno=637665"
          ]
        ]
      },
      {
        "id": "boj",
        "section": "world",
        "title": "일본은행, 기준금리 1.5%로 올려…31년 만에 최고",
        "tag": "일본 · 통화정책",
        "body": "일본은행이 18일 찬성 7표, 반대 2표로 단기 정책금리 목표를 1.25%에서 1.5% 수준으로 올렸다. 21일부터 적용한다. 6월과 9월에 이은 올해 세 번째 인상이다. 엔화로 단기 자금을 빌리는 비용이 높아지는 만큼, 변동금리 대출을 쓴 가계와 기업에는 은행이 언제 금리를 조정하는지가 중요해졌다.",
        "sources": [
          [
            "일본은행 결정문",
            "https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218a.pdf#page=1"
          ],
          [
            "AP",
            "https://apnews.com/article/655a56fd3df89ad97fb37e604f8f859c"
          ],
          [
            "연합뉴스 도쿄 보도",
            "https://www.yna.co.kr/view/AKR20261218084751073"
          ]
        ]
      },
      {
        "id": "enlargement",
        "section": "world",
        "title": "우크라이나·몰도바, EU 가입에 필요한 6개 분야 모두 협상 시작",
        "tag": "유럽연합 · 가입 절차",
        "body": "유럽연합이 18일 우크라이나와 몰도바 각각에 대해 에너지·환경과 농업·재정 등 마지막 두 분야의 협상을 열었다. 이로써 두 나라는 가입에 필요한 모든 분야를 EU와 논의할 수 있게 됐다. 실제 가입까지는 법과 제도를 유럽 기준에 맞추고 현장에서 이행하는지 분야별로 평가받는 절차가 남았다.",
        "sources": [
          [
            "EU 이사회",
            "https://www.consilium.europa.eu/en/press/press-releases/2026/12/18/enlargement-eu-opens-accession-negotiations-with-ukraine-on-the-remaining-two-clusters/"
          ],
          [
            "뉴시스 양국 협상 보도",
            "https://www.newsis.com/view/NISX20261219_0003915780"
          ],
          [
            "AP",
            "https://apnews.com/article/1b958276a53b2865b253668e6a3a11d8"
          ]
        ]
      },
      {
        "id": "unifil",
        "section": "world",
        "title": "유엔 레바논 평화유지군, 철수 중에도 지뢰 제거와 구호 차량 호송 지원",
        "tag": "유엔 안보리 · 중동",
        "body": "안전보장이사회가 18일 레바논 남부 평화유지군의 단계적 철수 조건을 정했다. 올해 말 공식 임무가 끝나도 내년 한 해 동안 병력을 줄이면서 레바논군의 지뢰·불발탄 제거와 인도적 지원 차량의 이동을 도울 수 있다. 국경 지역에서 구호품을 전달하고 주민이 돌아갈 통로를 확보하는 작업이 이어진다.",
        "sources": [
          [
            "BBC",
            "https://www.bbc.co.uk/news/articles/c65y1yde4ke1o"
          ],
          [
            "AP 결의 내용",
            "https://apnews.com/article/762e1fe6b3b99f9b93eb2a7f7686ba4a"
          ]
        ]
      },
      {
        "id": "kerch",
        "section": "world",
        "title": "러시아와 크림반도 잇는 케르치대교 피격, 열차 운행 재개",
        "tag": "우크라이나 전쟁 · 교통",
        "body": "러시아 당국은 18일 우크라이나의 공격으로 케르치대교 열차 운행을 몇 시간 중단했다가 재개했다고 밝혔다. 러시아가 점령한 크림반도와 러시아 본토를 잇는 이 다리는 지난달 도로 구간도 파손됐다. 러시아 측은 이번에 치명적인 구조 손상은 없었다며 연료와 생필품 수송에 우회로도 동원하겠다고 밝혔다.",
        "sources": [
          [
            "BBC 현지 보도",
            "https://www.bbc.co.uk/news/articles/cvglrr7804rro"
          ],
          [
            "AP 운행 재개 보도",
            "https://apnews.com/article/67b475736dba82ecbfade32f78d77e52"
          ]
        ]
      },
      {
        "id": "farm",
        "section": "world",
        "title": "미 상원, 농가 대출 한도 늘리는 5년짜리 농업법안 통과",
        "tag": "미국 의회 · 대통령 서명 절차",
        "body": "미 상원이 18일 농업지원법안을 88대 9로 가결해 대통령에게 보냈다. 법안은 농민의 대출 한도를 높이고 긴급 지원을 받기 쉽게 한다. 옥수수로 만드는 에탄올을 최대 15% 섞은 휘발유를 연중 판매할 수 있도록 허용해 연료용 옥수수의 판로도 넓힌다.",
        "sources": [
          [
            "미 상원 농업위원회",
            "https://www.agriculture.senate.gov/newsroom/rep/press/release/boozman-klobuchar-applaud-senate-passage-of-the-farm-bill"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261219005100071"
          ]
        ]
      },
      {
        "id": "chile",
        "section": "world",
        "title": "칠레 산불로 138명 숨진 사건, 소방·산림 인력 7명에 최고 징역 38년",
        "tag": "칠레 · 법원 판결",
        "body": "칠레 발파라이소 법원은 2024년 2월 비냐델마르 일대에 불을 지른 혐의로 기소된 소방·산림 인력 7명에게 18일 유죄를 선고했다. 폭염과 강풍 속에 불이 번져 2만 명 넘게 집을 잃었다. 수사 당국은 일부가 진화 작업에 투입돼 초과근무 수당을 받으려 했다고 설명했다.",
        "sources": [
          [
            "BBC 재판 보도",
            "https://www.bbc.co.uk/news/articles/cw7v2vep53yvo"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261219009300087"
          ]
        ]
      },
      {
        "id": "oil",
        "section": "world",
        "title": "브렌트유 배럴당 90달러, 미국 원유는 소폭 하락",
        "tag": "에너지 · 18일 종가",
        "body": "중동 유조선 피격 소식에 이틀 연속 급등하던 국제유가가 엇갈렸다. 런던의 2월 인도분 브렌트유는 전 거래일보다 0.40% 올라 배럴당 90.02달러, 뉴욕의 1월 인도분 서부텍사스산원유는 0.32% 내려 81.25달러로 마쳤다. 해상 운송 위험에도 중동산 원유 공급이 계속된다는 분석이 나왔다.",
        "sources": [
          [
            "연합뉴스 선물시장 마감",
            "https://www.yna.co.kr/view/AKR20261219007200072"
          ],
          [
            "이투데이 선물 종가",
            "https://www.etoday.co.kr/news/view/2662927"
          ]
        ]
      },
      {
        "id": "wall",
        "section": "world",
        "title": "뉴욕 3대 지수 사흘 연속 상승, 나스닥 1.92% 올라",
        "tag": "미국 증시 · 18일 종가",
        "body": "나스닥은 24,888.18로 마쳤다. S&P 500은 전 거래일보다 1.46%, 다우지수는 1.23% 올랐다. 반도체 업종 안에서는 엔비디아가 2.5% 오른 반면 마이크론은 예상을 웃돈 실적에도 6.2% 하락했다. 마이크론은 데이터센터 규제와 수출 허가 문제 등이 저장장치용 낸드 수요에 부담을 준다고 설명했다.",
        "sources": [
          [
            "연합뉴스 종합",
            "https://www.yna.co.kr/view/AKR20261219008951072"
          ],
          [
            "AP 반도체주 분석",
            "https://apnews.com/article/a75a8821396d828af35003cb0aafb3b7"
          ]
        ]
      },
      {
        "id": "retry",
        "section": "talk",
        "title": "헬륨으로 화면 세 개를 구현하다 14번 다시 시도한 개발자",
        "tag": "Hacker News · 직접 평가",
        "body": "이미지를 HTML로 바꾸는 평가를 진행한 개발자는 세 과제를 끝내는 동안 총 14번 다시 시도했다고 썼다. 성공한 실행만 보면 과제당 평균 약 7분, 재시도를 합치면 약 45분이 걸렸다고 한다. 구글 AI 스튜디오 API와 커서의 명령줄 도구·앱을 섞어 사용해 어느 단계가 원인인지는 분명하지 않다.",
        "sources": [
          [
            "평가자 댓글",
            "https://news.ycombinator.com/item?id=50956069"
          ],
          [
            "Linen 평가 페이지",
            "https://linen.ai/evals/gemini-helium"
          ]
        ],
        "related": "helium",
        "notes": [
          [
            "Editor's Note",
            "여러 모델에 같은 화면을 구현해 달라고 한다면 시작 시점과 통과 기준부터 맞춰 보자. 첫 요청부터 브라우저에서 화면을 확인할 때까지 걸린 시간을 재면 실패한 시도까지 비교할 수 있다."
          ]
        ]
      },
      {
        "id": "redstone",
        "section": "talk",
        "title": "게임 속 행동은 빨랐지만, 필요한 숫자를 보고도 퍼즐을 풀지 못했다",
        "tag": "KradleBench · 평가팀 기록",
        "body": "마인크래프트에서 여러 AI가 긴 과제를 수행하는 실험을 한 평가팀은 헬륨의 빠른 반응을 강점으로 꼽았다. 공개 결과에서 행동 한 번에 걸린 시간의 중앙값은 1.3초였다. 반면 고난도 회로 퍼즐에서는 신호 세기가 11이라는 핵심 단서를 읽고도 쓰지 않은 사례가 있었다. 같은 과제에 도전한 30회 모두 실패했다.",
        "sources": [
          [
            "평가팀 댓글",
            "https://news.ycombinator.com/item?id=50953733"
          ],
          [
            "KradleBench 결과와 영상",
            "https://www.kradle.ai/bench/gemini-4-helium"
          ]
        ],
        "related": "helium",
        "notes": [
          [
            "Editor's Note",
            "단서를 발견한 시점과 다음 행동을 나란히 보면 모델이 어디서 막혔는지 보인다. 음성 비서도 정정한 숫자를 알아듣는지와 실제 입력값을 바꾸는지를 따로 채점할 수 있다."
          ]
        ]
      },
      {
        "id": "guitar",
        "section": "talk",
        "title": "기타를 들려줬는데 연주를 알아듣지 못했다",
        "tag": "Hacker News · 사용 경험과 기대",
        "body": "GPT-Live-1.2 공개 토론에서 한 이용자는 기타를 연주해 들려줬지만 소리를 제대로 인식하지 못한 것 같다고 썼다. 카메라로 운지를 비추며 실시간 지도를 받고 싶다는 기대도 덧붙였다. 기기와 마이크 설정, 실제로 쓴 모델 버전은 댓글만으로 확인하기 어렵다.",
        "sources": [
          [
            "기타 연주 댓글",
            "https://news.ycombinator.com/item?id=50954204"
          ],
          [
            "원글과 토론",
            "https://news.ycombinator.com/item?id=50953208"
          ]
        ],
        "related": "gpt-live",
        "notes": [
          [
            "Editor's Note",
            "같은 리듬을 말로 세는 경우와 기타로 연주하는 경우를 따로 녹음해 보자. 각각 박자가 바뀐 지점을 맞히는지 비교하면 음성 대화와 악기 소리 인식의 차이를 살필 수 있다."
          ]
        ]
      },
      {
        "id": "reference",
        "section": "talk",
        "title": "코딩 AI에 규칙을 얼마나 줘야 할까…화면 하나부터 손으로 만든 사례",
        "tag": "GeekNews · 국내 개발 경험",
        "body": "클로드 코드의 작업 규칙을 얼마나 촘촘하게 정할지 묻는 글에 한 개발자가 Vue와 TypeScript를 쓴 경험을 남겼다. 화면 하나를 처음부터 끝까지 직접 만든 뒤 구현 규칙을 세세하게 정하고 기획서와 디자인을 넘기자, 이어지는 작업이 만족스러웠다고 한다.",
        "sources": [
          [
            "Ask GN 원글과 답변",
            "https://news.hada.io/topic?id=38651"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "헬륨으로 이 방식을 시험한다면 같은 코딩 과제를 두 번 맡겨 보자. 한 번은 규칙만 주고 다음에는 완성한 예시 화면도 함께 준다. 화면이 의도대로 나올 때까지 사람이 몇 차례 고쳤는지 비교하면 예시를 준비할 가치가 있는지 판단할 수 있다."
          ]
        ],
        "related": "helium"
      },
      {
        "id": "chronos-alert",
        "section": "talk",
        "title": "멀쩡해 보이는 서버에 AI가 장애 경고를 보낸다면",
        "tag": "GeekNews · 가정과 우려",
        "body": "아마존의 시계열 모델 소개 글에는 사람이 보기엔 정상인 서버를 두고 모델이 갑자기 장애를 경고하면 당황스럽겠다는 댓글이 달렸다. 모델의 예측이 운영자에게 어떤 경보로 전달될지 상상한 반응이다.",
        "sources": [
          [
            "GeekNews 원문과 댓글",
            "https://news.hada.io/topic?id=39197"
          ],
          [
            "Chronos-3 입력과 출력",
            "https://huggingface.co/amazon/chronos-3-base"
          ]
        ],
        "related": "chronos",
        "notes": [
          [
            "Editor's Note",
            "일정 설명은 예측에 넣는 입력이다. 경보를 보낼지는 운영자가 정한다. 과거의 실제 부하 기록에 임계값을 적용해 장애를 얼마나 일찍 포착했는지와 헛경보 횟수를 함께 기록해 보자."
          ]
        ]
      },
      {
        "id": "proof",
        "section": "talk",
        "title": "프로그램의 정확성을 증명하는 도구는 어떻게 믿을까",
        "tag": "Hacker News · 기술 토론",
        "body": "한 개발자는 물리 법칙을 바탕으로 정한 조건을 광선 추적 프로그램이 지키는지 검증한 Rattle 예제를 높이 평가했다. 다른 참여자는 증명 도구 자체에 실수가 있으면 그 위에 쌓은 검증 전반에 영향을 줄 수 있다고 우려했다.",
        "sources": [
          [
            "광선 추적 예제에 대한 평가",
            "https://news.ycombinator.com/item?id=50957335"
          ],
          [
            "증명 도구의 신뢰성 논의",
            "https://news.ycombinator.com/item?id=50954483"
          ],
          [
            "연구팀이 밝힌 검증 범위",
            "https://github.com/anthropics/rattle"
          ]
        ],
        "related": "rattle",
        "notes": [
          [
            "Editor's Note",
            "증명에는 가정이 붙는다. 이 연구에서는 프로세서와 운영체제를 본떠 만든 모형을 사용한다. 모형이 실제 기계와 똑같이 동작하는지는 시험으로 확인한다는 한계가 있다."
          ]
        ]
      }
    ]
  },
  {
    "date": "2026-12-18",
    "edition": "아침판",
    "time": "08:00",
    "title": "미스트랄, 100만 토큰 읽는 AI 두 종 공개\n나노는 H100 한 장으로 구동",
    "intro": "미스트랄이 엔비디아와 함께 개발한 Mistral 5 나노와 플래시의 가중치를 사전 공개했다. 두 모델 모두 글과 이미지를 합쳐 최대 100만 토큰을 한 번에 읽는다. 연구팀은 API로 성능을 먼저 확인한 뒤 외부로 보내기 어려운 자료를 자체 서버에서 처리할 수 있다. 미스트랄이 제시한 나노의 실행 환경은 엔비디아 H100 한 장이다.",
    "introSources": [
      [
        "미스트랄 발표·API 요금",
        "https://mistral.ai/news/mistral-5/"
      ],
      [
        "나노 모델 카드",
        "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview"
      ],
      [
        "플래시 모델 카드",
        "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview"
      ]
    ],
    "followups": [
      "mistral-five",
      "science-fund",
      "micron-hbm",
      "cctv"
    ],
    "rail": [
      {
        "title": "개발자가 바로 써볼 도구",
        "entries": [
          "tinyasr",
          "granite",
          "molmo"
        ]
      },
      {
        "title": "커뮤니티에서 나온 질문",
        "entries": [
          "rumor",
          "terminal",
          "access"
        ]
      },
      {
        "title": "한국 경제와 생활",
        "entries": [
          "peru",
          "pension",
          "hipass"
        ]
      },
      {
        "title": "국제 현안",
        "entries": [
          "rates",
          "tiktok",
          "climate"
        ]
      }
    ],
    "experiment": {
      "title": "발화 방향과 도래 방향을 뒤바꾼 문장을 찾을까",
      "body": "SODA 연구 소개에서 ‘화자가 말하는 방향’과 ‘소리가 마이크에 도달하는 방향’을 설명하는 대목을 고른다. 발화 방향과 도래 방향이라는 용어만 맞바꾼 사본을 만든다. 나노와 플래시에 연구 소개를 근거로 주고, 원본과 사본 중 어느 쪽에 오류가 있는지 물어보자. 두 글의 순서를 바꿔도 같은 판정과 근거를 내놓는지 비교한다.",
      "sequence": "공개 자료 준비 → 용어를 바꾼 사본 작성 → 두 모델의 판정과 근거 대조",
      "sources": [
        [
          "SODA 연구 소개",
          "https://fromm-finnn.github.io/kdcpf/#/project/proj-soda"
        ],
        [
          "Mistral Playground",
          "https://console.mistral.ai/build/playground"
        ],
        [
          "나노 개발 문서",
          "https://docs.mistral.ai/models/mistral-5-nano"
        ],
        [
          "플래시 개발 문서",
          "https://docs.mistral.ai/models/mistral-5-flash"
        ]
      ]
    },
    "notes": {
      "git": "12월 18일 07:39 KST에 GitHub 저장소에서 누적 스타를 확인했다. 당일 증가는 같은 시각 GitHub Trending 일간에 표시된 수치다. 목록 밖에서 고른 프로젝트는 누적치만 실었다. 활용 예시는 공개 연구를 바탕으로 제안한 실험이다.",
      "talk": "12월 15~18일 클리앙, Hacker News, Reddit에 공개된 글과 댓글에서 직접 해본 일과 기대, 우려를 구분했다. 각 사례는 작성자 개인이나 한 팀의 경험이다."
    },
    "sectionSources": {
      "git": [
        [
          "GitHub Trending 일간",
          "https://github.com/trending?since=daily"
        ]
      ]
    },
    "footer": "한국시간 2026년 12월 18일 07:44 기준 · 직전 24시간의 공식 발표와 국내외 보도를 중심으로 네이버 뉴스, RSS, 모델 카드, GitHub 저장소, 커뮤니티 원문을 대조했다. 최근 공개된 도구와 선행 실험도 포함했다. 해외 발표와 시장 종가는 현지 날짜, GitHub 수치는 별도 표기한 조회 시각 기준이다.",
    "entries": [
      {
        "id": "mistral-five",
        "section": "tech",
        "title": "Mistral 5 프리뷰, 나노와 플래시의 구동 환경과 API 요금",
        "tag": "공개 가중치 · 프리뷰",
        "body": "나노는 전체 매개변수 952억 개 중 토큰 하나를 처리할 때 약 67억 개를 활성화한다. 공식 모델 카드에 따르면 나노는 H100 한 장에서 돌아간다. 플래시의 구동 예시는 H100 여덟 장 또는 B200 두 장이다. 두 모델 모두 글과 이미지를 받아 글로 답한다. GPU가 없어도 미스트랄 계정으로 Playground에서 시험할 수 있다. 프리뷰 API에서 나노는 100만 토큰당 일반 입력 0.105달러, 출력 0.30달러다. 플래시는 각각 0.21달러와 0.60달러다.",
        "sources": [
          [
            "미스트랄 공식 발표",
            "https://mistral.ai/news/mistral-5/"
          ],
          [
            "나노 가중치·구동 환경",
            "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview"
          ],
          [
            "플래시 가중치·구동 환경",
            "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview"
          ],
          [
            "Mistral 5 라이선스",
            "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview/blob/main/LICENSE.md"
          ],
          [
            "Playground",
            "https://console.mistral.ai/build/playground"
          ]
        ],
        "notes": [
          [
            "이용료 예시",
            "한 번에 일반 입력 1만 토큰, 출력 1천 토큰을 쓰는 요청 100건이라면 나노는 0.135달러, 플래시는 0.27달러다. 프리뷰 단가로 토큰 비용만 계산했다."
          ],
          [
            "사용 조건",
            "가중치는 MIT 라이선스를 수정한 Mistral 5 Ecosystem Open-Weight 라이선스로 배포한다. 이용자나 계열사가 모델 자체를 서비스로 제공하거나 계열사 합산 매출이 연속 12개월 동안 10억 달러를 넘으면 원칙적으로 별도 계약이 필요하다. 외부에 제공하지 않는 일시적 내부 시험·평가와 미스트랄 공식 제품을 통한 이용은 예외다."
          ]
        ],
        "related": "rfc"
      },
      {
        "id": "tinyasr",
        "section": "tech",
        "title": "34.2MiB 한국어 받아쓰기 모델, 브라우저에서 바로 시험한다",
        "tag": "TinyASR · GPL 3.0 이상",
        "body": "텔레그램의 허깅페이스 계정에 TinyASR의 4비트 모델과 32비트 가중치가 공개됐다. 한국어용 압축 파일은 34.2MiB다. 말하는 동안 자막을 보여 주고 녹음이 끝나면 전체 문맥을 보고 다시 받아쓴다. 개발팀이 공개한 한국어 FLEURS 평가에서 문자 오류율은 5.51%였다. 같은 기기에서 조용한 방과 거리 녹음을 비교하면 주변 소음 때문에 빠지는 단어를 따로 확인할 수 있다.",
        "sources": [
          [
            "TelegramMessenger 모델 카드",
            "https://huggingface.co/TelegramMessenger/TinyASR"
          ],
          [
            "기기 내 실행 데모",
            "https://dkaraush.github.io/tinyasr/web/"
          ],
          [
            "언어별 평가표",
            "https://dkaraush.github.io/tinyasr/benchmark.html"
          ],
          [
            "코드와 라이선스",
            "https://github.com/dkaraush/tinyasr"
          ],
          [
            "17일 저장소 업데이트",
            "https://github.com/dkaraush/tinyasr/commit/fcb04d3b46fde69a6f73461a75567f94d613f0f9"
          ]
        ],
        "related": "asr-test",
        "notes": [
          [
            "직접 써보기",
            "데모 페이지의 녹음 버튼을 누르거나 짧은 음성 파일을 열면 된다. 개발팀 설명에 따르면 모델을 내려받은 뒤 브라우저에서 처리해 녹음이 기기 밖으로 나가지 않는다."
          ]
        ]
      },
      {
        "id": "granite",
        "section": "tech",
        "title": "IBM, 답할지 되물을지 선택지마다 확률을 매긴다",
        "tag": "Granite Switch 4.1.2 · Apache 2.0",
        "body": "IBM이 Granite 4.1의 8B와 30B 모델에 붙이는 판단용 어댑터를 개선했다. 하나의 요청에 문맥과 여러 질문을 담으면 각 선택지의 확률을 돌려준다. 예를 들어 고객 문의를 보고 바로 답할지, 추가 정보를 요청할지, 담당자에게 보낼지 나눌 수 있다. IBM에 따르면 8B 모델용 LoRA 어댑터의 선택형 평가 점수(Jev Decision Index)가 48.2점에서 64.4점으로 올랐다. 공개 버전은 vLLM이나 Transformers에서 쓸 수 있다.",
        "sources": [
          [
            "IBM 연구진 설명",
            "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2"
          ],
          [
            "8B 모델·설치 요건",
            "https://huggingface.co/ibm-granite/granite-switch-4.1-8b"
          ]
        ]
      },
      {
        "id": "smolswarm",
        "section": "tech",
        "title": "협업을 배운 AI 4개, 수학 문제에서 기본 모델 16개와 비슷한 정답률",
        "tag": "Hugging Face · Apache 2.0",
        "body": "허깅페이스는 Qwen3.5-9B 에이전트들이 게시판에서 풀이를 나누고 정답을 찾은 과정을 다시 학습시켰다. 두 가지 수학 평가에서 협업을 훈련한 에이전트 4개가 기본 모델 16개와 비슷한 정확도를 내면서 토큰을 덜 썼다. 혼자 푼 정답으로만 학습하면 개인 점수는 올라도 팀 점수는 떨어졌다. SmolSwarm-9B 가중치와 학습 자료, 평가 코드가 공개됐다. llama.cpp로 로컬에서 돌릴 수 있다. 다른 업무에서도 같은 효과가 나는지는 별도 검증이 필요하다.",
        "sources": [
          [
            "허깅페이스 실험",
            "https://huggingface.co/blog/smolswarm"
          ],
          [
            "SmolSwarm-9B 모델 카드",
            "https://huggingface.co/HuggingFaceSwarms/SmolSwarm-9B"
          ]
        ]
      },
      {
        "id": "caramel",
        "section": "tech",
        "title": "영어 대본에 웃음과 머뭇거림을 더하는 맥용 음성 모델",
        "tag": "Caramel-2 · Apache 2.0",
        "body": "Caramel-2는 영어 문장을 두 가지 목소리로 읽고 중간에 웃거나 말을 더듬는 소리도 낸다. 애플 실리콘 맥에서 한 번 내려받으면 오프라인으로 합성할 수 있다. 가중치는 약 2.4GB로, 개발자는 도구 설치를 포함해 여유 공간 약 4GB를 권한다. 소스와 가중치를 모두 공개했으며 제작자가 시험한 환경은 맥이다.",
        "sources": [
          [
            "Caramel-2 사용법",
            "https://github.com/naklecha/caramel-2"
          ],
          [
            "음성 모델 카드",
            "https://huggingface.co/naklecha/caramel-2"
          ]
        ]
      },
      {
        "id": "opencode",
        "section": "tech",
        "title": "OpenCode, 데스크톱 앱을 열 때 크로미움을 띄우지 않는다",
        "tag": "OpenCode 2.6 · MIT",
        "body": "코딩 도구 OpenCode가 일렉트론에서 러스트 기반 Rune으로 옮겨 갔다. 웹에서는 같은 화면을 WebAssembly로 실행한다. 데스크톱에서 내장 브라우저를 켜 두면 실행 후 약 134~186MB를 추가로 내려받는다. 데스크톱은 윈도우 10 버전 1803 이상, macOS 13 이상, 리눅스 glibc 2.31 이상을 지원한다. 뒤이어 나온 2.6.3은 프로젝트별 세션을 날짜순으로 보는 홈 화면을 복원했다.",
        "sources": [
          [
            "OpenCode 2.6 전환 안내",
            "https://opencode.ai/changelog/v2.6.0"
          ],
          [
            "2.6.3 릴리스",
            "https://github.com/anomalyco/opencode/releases/tag/v2.6.3"
          ],
          [
            "소스·MIT 라이선스",
            "https://github.com/anomalyco/opencode"
          ]
        ],
        "related": "access"
      },
      {
        "id": "xcode-copilot",
        "section": "tech",
        "title": "Xcode 정식판의 코딩 도우미에서 Copilot을 고른다",
        "tag": "GitHub · Xcode 27.3",
        "body": "맥에서 Xcode 27.3을 쓰면 설정의 Intelligence에서 GitHub Copilot을 연결할 수 있다. 베타 설치 없이 프로젝트 구조를 질문하거나 여러 파일을 함께 수정하는 작업을 맡길 수 있다. 모든 Copilot 요금제를 지원하며 기존 확장 기능도 별도로 남는다.",
        "sources": [
          [
            "GitHub 정식 제공 공지",
            "https://github.blog/changelog/2026-12-16-github-copilot-in-xcode-now-in-stable-ga/"
          ]
        ]
      },
      {
        "id": "dotfiles",
        "section": "tech",
        "title": "휴대폰에서 시작한 Copilot 작업에도 내 검토 지침이 따라간다",
        "tag": "GitHub · 클라우드 설정",
        "body": "이전에는 개인 컴퓨터에 둔 작업 지침과 에이전트 설정을 다른 기기에서 시작한 클라우드 작업에 그대로 쓰기 어려웠다. 이제 개인 설정 저장소(dotfiles)에 지침과 스킬을 넣고 Copilot 클라우드 설정에서 동기화를 켜면 웹과 모바일에서 시작한 세션이 함께 읽는다. 여러 프로젝트에 공통으로 적용할 규칙을 한곳에서 관리할 수 있다.",
        "sources": [
          [
            "GitHub 설정 안내",
            "https://github.blog/changelog/2026-12-17-sync-your-copilot-customizations-to-the-cloud-with-dotfiles/"
          ]
        ]
      },
      {
        "id": "code-quality",
        "section": "tech",
        "title": "저장소에 쌓인 코드 품질 경고, 번호를 몰라도 AI가 찾아준다",
        "tag": "GitHub MCP · Team 및 Enterprise Cloud",
        "body": "GitHub MCP 서버에서 코드 품질 도구를 켜면 에이전트가 미해결 경고와 무시한 경고를 구분해 최신순으로 조회할 수 있다. 최근 경고 열 건을 파일별로 묶어 달라고 한 뒤 하나를 골라 세부 내용을 확인하는 식이다. 저장소에 Code Quality를 활성화하고 조회 권한을 갖춰야 한다. 자체 설치형 Enterprise Server는 지원하지 않는다.",
        "sources": [
          [
            "GitHub MCP 변경 사항",
            "https://github.blog/changelog/2026-12-17-list-github-code-quality-findings-with-the-github-mcp-server/"
          ]
        ]
      },
      {
        "id": "gemini-skills",
        "section": "git",
        "title": "google-gemini/gemini-skills",
        "tag": "문서 검색 · Apache 2.0",
        "body": "17일 추가한 검색 지침은 문서를 나누는 방법부터 임베딩, 출처 표시까지 다룬다. 공개 논문을 대상으로 제목과 초록만 색인한 경우와 본문까지 잘게 나눈 경우를 비교해 보자. ‘특정 화자의 복제를 막는 연구’라는 질문을 넣고, 음성 딥페이크 탐지 논문보다 화자 언러닝 논문이 앞에 나오는지 보면 된다.",
        "sources": [
          [
            "저장소",
            "https://github.com/google-gemini/gemini-skills"
          ],
          [
            "검색 지침 추가 내역",
            "https://github.com/google-gemini/gemini-skills/pull/109"
          ],
          [
            "임베딩·검색 가이드",
            "https://github.com/google-gemini/gemini-skills/blob/main/skills/gemini-embeddings-rag/SKILL.md"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "공개 연구 목록",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "stars": 5907,
        "growth": 242
      },
      {
        "id": "llama-cpp",
        "section": "git",
        "title": "ggml-org/llama.cpp",
        "tag": "로컬 음성 인식 · MIT",
        "body": "16일 나온 1.2.0은 한국어를 지원하는 Cohere Transcribe 2.0을 추가했다. 직접 읽은 한국어 문장 열 개에 ‘발화각’이나 ‘도래각’ 같은 용어를 섞어 보자. 같은 파일을 TinyASR에도 넣고 전문용어를 제대로 쓴 횟수와 음성 1분당 처리 시간을 함께 적으면 작은 모델로 충분한지 가늠할 수 있다.",
        "sources": [
          [
            "저장소",
            "https://github.com/ggml-org/llama.cpp"
          ],
          [
            "1.2.0 릴리스",
            "https://github.com/ggml-org/llama.cpp/releases/tag/v1.2.0"
          ],
          [
            "음성 인식 구현",
            "https://github.com/ggml-org/llama.cpp/pull/34034"
          ],
          [
            "Cohere 공식 모델 카드",
            "https://huggingface.co/CohereLabs/cohere-transcribe-2.0"
          ],
          [
            "TinyASR 데모",
            "https://dkaraush.github.io/tinyasr/web/"
          ]
        ],
        "stars": 139590
      },
      {
        "id": "trivy",
        "section": "git",
        "title": "aquasecurity/trivy",
        "tag": "연구 환경 재현 · Apache 2.0",
        "body": "Trivy는 컨테이너에 어떤 소프트웨어가 들어 있는지 목록으로 뽑아 준다. 12월 1일 공개된 0.77.0은 한 패키지에 여러 해시값과 각 값의 출처, 계산 대상을 기록한다. 음성 실험 환경을 두 번 빌드하고 목록을 비교할 때 같은 범위를 계산한 해시끼리 대조하면 버전은 같아도 내용이 달라진 패키지를 찾을 수 있다.",
        "sources": [
          [
            "저장소",
            "https://github.com/aquasecurity/trivy"
          ],
          [
            "0.77.0 변경점",
            "https://github.com/aquasecurity/trivy/discussions/11808"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ]
        ],
        "stars": 40793,
        "growth": 366
      },
      {
        "id": "claude-guide",
        "section": "git",
        "title": "shanraisshan/claude-code-best-practice",
        "tag": "코딩 에이전트 문서 · MIT",
        "body": "Claude Code의 명령과 설정 예시를 모은 커뮤니티 문서다. 16일에는 보조 에이전트 설정 항목 세 개와 내장 에이전트 두 개를 문서 반영 보류로 표시했다. 이 방식을 연구용 도구 설명서에 적용해 실제 설치 버전에서 확인한 옵션과 아직 시험하지 않은 옵션을 구분해 보자.",
        "sources": [
          [
            "저장소",
            "https://github.com/shanraisshan/claude-code-best-practice"
          ],
          [
            "12월 16일 대조 기록",
            "https://github.com/shanraisshan/claude-code-best-practice/commit/fd80d836c39b8d78b11c7cc622fbd9cba595dac8"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ]
        ],
        "stars": 72429,
        "growth": 1270
      },
      {
        "id": "openpilot",
        "section": "git",
        "title": "commaai/openpilot",
        "tag": "운전 보조 · MIT",
        "body": "1.0부터 지원 차량에서 도로 상황에 따라 속도를 조절하는 기능이 기본으로 켜진다. 설정 속도는 상한으로 쓰인다. 공개 주행 영상에서 신호등과 곡선 구간을 나눠 감속이 시작되는 시점을 표시해 보면 장면 변화에 대한 반응을 비교할 수 있다. 운전자가 계속 감독하는 보조 시스템이다.",
        "sources": [
          [
            "저장소",
            "https://github.com/commaai/openpilot"
          ],
          [
            "1.0 릴리스",
            "https://github.com/commaai/openpilot/releases/tag/v1.0"
          ],
          [
            "개발팀 설명",
            "https://blog.comma.ai/1.0release/"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ]
        ],
        "stars": 65271,
        "growth": 264
      },
      {
        "id": "molmo",
        "section": "git",
        "title": "allenai/molmo3-vllm",
        "tag": "이미지 좌표와 영역 · Apache 2.0",
        "body": "AI2가 17일 공개한 구현 해설에 따르면 Molmo 3를 vLLM-Omni와 연결해 물체의 좌표와 영역을 바로 받을 수 있다. SODA 설명 그림에서 마이크 배열과 화자 위치를 각각 찾게 한 뒤 사람이 찍은 점과의 거리를 픽셀 단위로 재 보자. 현재 플러그인은 같은 입력 앞부분의 계산 결과를 재사용하는 기능을 지원하지 않는다.",
        "sources": [
          [
            "플러그인",
            "https://github.com/allenai/molmo3-vllm"
          ],
          [
            "AI2 구현 해설",
            "https://huggingface.co/blog/allenai/molmo3-vllm"
          ],
          [
            "SODA 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/#/project/proj-soda"
          ]
        ],
        "stars": 7
      },
      {
        "id": "volvox",
        "section": "git",
        "title": "ivere27/volvoxcode",
        "tag": "터미널 코딩 도구 · Apache 2.0",
        "body": "변경된 줄과 함께 그 줄을 감싼 함수 전체와 한 단계 연결된 참조를 추려 모델에 전달한다. Ollama 등으로 로컬 모델을 연결할 수 있다. 각도를 도에서 라디안으로 바꾼 예제에서 수정한 줄만 보여줄 때와 호출부를 함께 보여줄 때 단위 불일치를 더 잘 찾아내는지 비교해 보자.",
        "sources": [
          [
            "저장소",
            "https://github.com/ivere27/volvoxcode"
          ],
          [
            "0.9.8 야간 시험판",
            "https://github.com/ivere27/volvoxcode/releases/tag/nightly"
          ]
        ],
        "stars": 2,
        "related": "terminal"
      },
      {
        "id": "cctv",
        "section": "kr-ai",
        "title": "경남·울산·도로공사, CCTV 1만 7천여 대 영상 분석에 국산 AI 반도체 도입",
        "tag": "과기정통부 · 공공 안전",
        "body": "경남과 울산, 한국도로공사가 관제센터에 국산 신경망처리장치(NPU) 서버와 영상 분석 AI를 도입했다. 울산 8,942대, 경남 4,503대, 한국도로공사 4,171대 등 모두 1만 7,616대의 영상이 대상이다. 사고 징후를 발견하면 AI가 상황을 분석해 관제요원에게 대응 방안을 제시한다. 실제 효과를 보려면 도입 대수와 함께 오경보 건수와 사고 확인에 걸린 시간이 어떻게 달라지는지도 살펴야 한다.",
        "sources": [
          [
            "과기정통부 성과보고회",
            "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156794260"
          ],
          [
            "머니투데이 현장별 집계",
            "https://www.mt.co.kr/tech/2026/12/18/2026121719570820380"
          ]
        ]
      },
      {
        "id": "robo-taxi",
        "section": "kr-ai",
        "title": "광주 등 실증도시에 자율주행차 3천 대 투입 계획",
        "tag": "국토교통부 · 자율주행",
        "body": "국토교통부가 17일 발표한 계획은 광주에 1천 대, 추가 실증도시에 2천 대를 투입해 실제 도로에서 주행 데이터를 모으는 것이다. 2027년 무인 주행 기술을 확보한 뒤 2028년부터 시험 차량을 로보택시 등으로 순차 전환한다는 목표다. 2029년까지 누적 주행거리 목표는 5억 km 이상이다.",
        "sources": [
          [
            "국토교통부 로드맵",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148978229"
          ],
          [
            "뉴시안 실도로 취재",
            "https://www.newsian.co.kr/news/articleView.html?idxno=103395"
          ]
        ]
      },
      {
        "id": "chat-break",
        "section": "kr-ai",
        "title": "청소년에 3시간마다 휴식 안내…제타·크랙에 자율 지침 우선 적용",
        "tag": "한국인터넷자율정책기구 · 자율규제",
        "body": "이데일리에 따르면 한국인터넷자율정책기구가 공개한 캐릭터 챗봇 지침은 참여를 약속한 두 서비스에 우선 적용된다. 하루 누적 이용 시간이 3시간에 이를 때마다 청소년에게 이용 시간과 대화 상대가 AI라는 사실을 알리고 휴식을 권한다. 운영사가 앞서 예고한 하루 기본 이용 시간 제한과는 별개의 조치다. 사업자는 대화를 AI 학습에 쓰는지와 사용 범위도 밝혀야 한다.",
        "sources": [
          [
            "이데일리 지침 보도",
            "https://www.edaily.co.kr/News/Read?newsId=01558006645679832&mediaCodeNo=257"
          ],
          [
            "경향신문 이용 실태와 기존 대책",
            "https://www.khan.co.kr/article/202612161009011"
          ]
        ]
      },
      {
        "id": "shopping",
        "section": "kr-ai",
        "title": "AI에 옷 고르기는 맡겨도 반품 상담은 직접 해야 하는 이유",
        "tag": "패션 플랫폼 · 고객 확인",
        "body": "에이블리는 외부 AI가 고객을 대신해 상담을 요청하면 이용을 제한한다고 공지했다. 지그재그 역시 본인 확인을 요구해 AI 대리 상담을 지원하지 않는다. 상품 추천과 구매를 연결한 W컨셉도 대리 상담은 제한할 예정이다. 환불이나 주소 변경 과정에서 개인정보가 노출되거나 고객이 원치 않는 처리가 이뤄질 수 있기 때문이다.",
        "sources": [
          [
            "연합뉴스 플랫폼별 취재",
            "https://www.yna.co.kr/view/AKR20261217150700030"
          ]
        ]
      },
      {
        "id": "learning",
        "section": "kr-ai",
        "title": "서울시 일대일 AI·디지털 수업, 수강생 평균 75.3세",
        "tag": "서울AI재단 · 디지털 교육",
        "body": "서울AI재단이 올해 25개 자치구 127개 기관에서 시민 10,306명에게 맞춤 교육을 제공했다. 약 80%가 70세 이상이었다. 98세 수강생이 챗GPT로 그림을 만들어 지인에게 공유한 사례도 소개했다. 강사가 개인의 속도에 맞춰 가르치고, 이동형 교실이 경로당과 도서관을 찾았다.",
        "sources": [
          [
            "서울시 사업 소개",
            "https://news.seoul.go.kr/gov/archives/527994"
          ],
          [
            "연합뉴스 올해 운영 결과",
            "https://www.yna.co.kr/view/AKR20261217172700004"
          ],
          [
            "한국강사신문 교육 현장",
            "https://www.lecturernews.com/news/articleView.html?idxno=215594"
          ]
        ]
      },
      {
        "id": "school-ai",
        "section": "kr-ai",
        "title": "학생이 쓰는 AI와 교사가 쓰는 AI, 기준을 나누자는 교총",
        "tag": "교육부 시안 · 현장 의견",
        "body": "교육부가 16일 공개한 AI 윤리원칙 시안은 학습자·교사·공급자의 역할을 구분했다. 교총은 교사가 수업 준비에 쓰는 경우와 학생이 직접 쓰는 경우를 더 명확히 나누고 발달 단계별 지침을 마련해 달라고 요청했다. 학교에서 자율적으로 적용할 원칙으로, 교육부는 현장 의견을 수렴해 신학기 전에 확정할 계획이다.",
        "sources": [
          [
            "교육부 시안 설명",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148978135"
          ],
          [
            "투데이코리아 교총 입장",
            "https://www.todaykorea.co.kr/news/articleView.html?idxno=410514"
          ]
        ]
      },
      {
        "id": "science-fund",
        "section": "global-ai",
        "title": "앤트로픽, AI가 제안한 가설 검증에 최대 1억 달러 지원",
        "tag": "Claude Conjectures · 연구비",
        "body": "앤트로픽은 과학자와 클로드가 공개 생물학 자료에서 찾은 연구 가설 수만 건 가운데 수백 건을 추려 근거와 함께 공개했다. 각 가설이 맞는지는 독립적인 검증이 필요하다. 학술기관·비영리기관 소속 연구자는 기관 승인을 받고 Claude Team 또는 Enterprise를 쓸 수 있으면 연구비를 신청할 수 있다. 구글도 같은 날 별도 기금을 통해 연구기관 아홉 곳에 실험비와 연산 자원을 지원한다고 밝혔다.",
        "sources": [
          [
            "앤트로픽 발표·신청 조건",
            "https://www.anthropic.com/conjectures"
          ],
          [
            "Google.org 연구 지원 기금",
            "https://blog.google/company-news/outreach-and-initiatives/google-org/research-activation-fund/"
          ]
        ],
        "related": "open-science"
      },
      {
        "id": "micron-hbm",
        "section": "global-ai",
        "title": "마이크론 분기 매출 636억 달러, 내년 HBM 물량은 사실상 완판",
        "tag": "AI 메모리 · 실적",
        "body": "마이크론이 17일 발표한 2027회계연도 1분기(12월 3일 마감) 매출은 636억 1천만 달러로 전년 동기보다 약 366% 늘었다. 회사는 AI 가속기에 쓰이는 내년 고대역폭메모리(HBM)의 가격과 판매량이 사실상 확정됐다고 밝혔다. 미국 뉴욕주 마시에 250억 달러를 투자해 2031년부터 HBM 생산을 뒷받침할 첨단 패키징 시설을 마련한다는 계획도 내놨다.",
        "sources": [
          [
            "마이크론 실적 발표",
            "https://micron.gcs-web.com/node/51311"
          ],
          [
            "마이크론 미국 투자 계획",
            "https://micron.gcs-web.com/news-releases/news-release-details/micron-invest-25-billion-marcy-new-york-its-first-us-advanced"
          ],
          [
            "연합뉴스 경영진 발언",
            "https://www.yna.co.kr/view/AKR20261218016700009"
          ]
        ]
      },
      {
        "id": "chips",
        "section": "global-ai",
        "title": "미 상원, AI 칩 중국 유입 추궁…엔비디아는 해외 임대 조건 제안",
        "tag": "미국 · 수출 통제",
        "body": "17일 미국 상원 은행위원회는 싱가포르 기업 메가스피드에 대한 수출 제한이 늦어진 이유를 러트닉 상무장관에게 물었다. 장관은 밀반입이 발생한다고 인정하면서도 자신이 통제를 늦췄다는 의혹은 부인했다. 엔비디아는 해외에 공급하는 최신 칩의 소유권을 유지해 유통 경로를 관리하겠다는 방침을 밝힌 바 있다.",
        "sources": [
          [
            "상원 은행위원회 청문회",
            "https://www.banking.senate.gov/hearings/oversight-of-u-s-export-controls/"
          ],
          [
            "BBC 현장 보도",
            "https://www.bbc.co.uk/news/articles/c5dj11rl8jz9o"
          ],
          [
            "연합뉴스 종합",
            "https://www.yna.co.kr/view/AKR20261218003952071"
          ],
          [
            "연합뉴스 임대 제안 보도",
            "https://www.yna.co.kr/view/AKR20261218017900091"
          ],
          [
            "뉴스핌 매출 배분 조건",
            "https://www.newspim.com/news/view/20261218000061"
          ]
        ],
        "notes": [
          [
            "협상 중인 임대 조건",
            "블룸버그가 보도한 제안대로라면 베라 루빈 200 한 개를 한 시간 빌려주고 8달러를 받았을 때 엔비디아 몫이 약 5달러, 클라우드 업체 몫이 약 3달러다. 8달러를 초과하는 매출은 두 회사가 나눠 갖는다. 세부 조건은 협상 중이다."
          ]
        ]
      },
      {
        "id": "election",
        "section": "global-ai",
        "title": "챗GPT, 미국·브라질 개표 질문 약 1,500만 건에 AP 집계 활용",
        "tag": "OpenAI · 선거 사후 보고서",
        "body": "오픈AI는 두 나라의 선거일 전후 약 1,500만 건의 질문에 AP의 실시간 개표 수치를 이용해 답했다고 밝혔다. 전 세계에서 선거 개입이나 관련 사이버 활동을 시도해 차단한 계정은 1만 개에 육박했다고 보고했다. 회사가 집계한 답변과 제재 규모만으로 실제 유권자 수나 투표에 미친 영향을 알 수는 없다.",
        "sources": [
          [
            "OpenAI 선거 보고서",
            "https://openai.com/index/global-post-election-report"
          ]
        ]
      },
      {
        "id": "green-light",
        "section": "global-ai",
        "title": "구글 지도 주행 자료로 교차로 신호 시간 조정…정차 횟수 최대 30% 감소",
        "tag": "구글 Green Light · 교통",
        "body": "구글은 지도 서비스에서 익명으로 집계한 주행 자료를 분석해 세계 100여 개 도시에 교차로 신호 조정안을 제안한다. 도시 교통 담당자는 제안을 검토해 기존 설비에 적용할 수 있다. 구글이 밝힌 교차로별 개선 폭은 차량 정차 횟수 최대 30%, 배출량 최대 10% 감소다.",
        "sources": [
          [
            "구글 리서치 담당자 인터뷰",
            "https://blog.google/innovation-and-ai/models-and-research/google-research/green-light-traffic-reduction/"
          ]
        ]
      },
      {
        "id": "warehouse",
        "section": "dom",
        "title": "평택 위험물 창고에서 선반 붕괴, 작업자 2명 밤샘 수색",
        "tag": "경기 평택 · 18일 오전 7시 37분 보도 기준",
        "body": "17일 오후 2시 12분께 평택시 청북읍의 위험물 창고에서 높이 약 20m의 철제 선반이 무너졌다는 신고가 들어왔다. 소방당국은 고립된 작업자 두 명을 찾기 위해 밤새 잔해를 치웠다. 추가 붕괴 위험이 있는 데다 인화성 증기가 퍼져 배연차로 이를 빼내면서 진입로를 확보하고 있다.",
        "sources": [
          [
            "MBN 아침 뉴스",
            "https://www.mbn.co.kr/pages/news/newsView.php?news_seq_no=5237010"
          ],
          [
            "연합뉴스 구조 현장",
            "https://www.yna.co.kr/view/AKR20261218014600061"
          ],
          [
            "문화일보 수색 상황",
            "https://www.munhwa.com/article/11639590"
          ]
        ]
      },
      {
        "id": "peru",
        "section": "dom",
        "title": "한·페루 정상회담, 아연 10년 공급 계약 갱신하고 FTA 공동위 재개하기로",
        "tag": "공급망 · 통상",
        "body": "한국과 페루가 17일 리마 정상회담을 계기로 조선·방산·핵심광물 등 협력 문건 15건을 채택했다. 페루 광산업체 SIMSA는 2027년부터 10년간 아연 생산량의 일정 비율을 고려아연에 공급하고, 고려아연은 업체의 조업 재개를 지원한다. 양국 정부는 내년 상반기 자유무역협정 공동위원회를 열어 어떤 분야를 새로 협상할지 살핀다.",
        "sources": [
          [
            "연합뉴스 정상회담 결과",
            "https://www.yna.co.kr/view/AKR20261218001500001"
          ],
          [
            "스트레이트뉴스 계약 내용",
            "https://www.straightnews.co.kr/news/articleView.html?idxno=317980"
          ],
          [
            "직썰 산업 협력 정리",
            "https://www.ziksir.com/news/articleView.html?idxno=157478"
          ]
        ]
      },
      {
        "id": "weather",
        "section": "dom",
        "title": "오늘 아침 어제보다 5~10도 낮아져, 토요일은 더 춥다",
        "tag": "기상청 · 18일 오전 예보",
        "body": "북서쪽에서 찬 공기가 내려와 18일 전국 대부분 지역의 아침 기온이 전날보다 5~10도 낮겠다. 낮 최고기온은 1~10도다. 19일 아침 최저기온은 영하 8도에서 영상 3도로 예상된다. 기상청은 비나 눈이 왔던 곳에서 도로에 얇은 얼음이 생길 수 있다고 예보했다.",
        "sources": [
          [
            "기상청 단기 전망",
            "https://www.weather.go.kr/w/wnuri-fct2021/weather/weather-cmt-main.do"
          ],
          [
            "기상청 18일 05시 예보",
            "https://www.weather.go.kr/w/repositary/xml/fct/rpt_wid_day_202612180500_108.pdf"
          ],
          [
            "연합뉴스 지역별 날씨",
            "https://www.yna.co.kr/view/AKR20261218008900034"
          ]
        ]
      },
      {
        "id": "exam",
        "section": "dom",
        "title": "수능 중 스마트기기 사용한 6명, 2028학년도부터 10년간 응시 제한",
        "tag": "교육부 · 입시",
        "body": "교육부가 17일 발표한 심의 결과에 따르면 수능 도중 스마트폰·카메라·스마트안경 등을 사용한 6명은 올해 시험이 무효 처리되고 앞으로 10년간 수능과 대학별고사에 응시할 수 없다. 통신 기기를 소지했다가 적발된 88명은 올해 성적 무효와 다음 한 차례 응시 제한 처분을 받았다. 개정 고등교육법을 지난달 치른 수능에도 적용한 결과다.",
        "sources": [
          [
            "KBS 뉴스광장",
            "https://news.kbs.co.kr/news/pc/view/view.do?ncd=8742209"
          ],
          [
            "연합뉴스 교육부 심의 결과",
            "https://www.yna.co.kr/view/AKR20261217045651530"
          ]
        ]
      },
      {
        "id": "campus",
        "section": "dom",
        "title": "고려대 학생총회, 대법원장 탄핵소추 규탄 결의",
        "tag": "서울 · 대학가",
        "body": "고려대 학생총회가 18일 오전 2시 58분께 조희대 대법원장 탄핵소추를 규탄하는 안건을 가결했다. 표결 참여자 2,201명 중 찬성 2,166명, 반대 9명, 기권 26명이었다. 찬성 측은 사법부 독립이 흔들릴 수 있다고 주장했다. 반대 측은 탄핵소추가 국회의 견제 수단이며 헌법재판소가 위법 여부를 가려야 한다고 맞섰다. 고려대에서 정치 현안을 놓고 학생총회를 연 것은 2년 만이다.",
        "sources": [
          [
            "연합뉴스 학생총회 취재",
            "https://www.yna.co.kr/view/AKR20261218002152004"
          ],
          [
            "연합뉴스TV 찬반 토론",
            "https://www.yonhapnewstv.co.kr/news/MYH20261218073252VVH"
          ]
        ]
      },
      {
        "id": "hipass",
        "section": "dom",
        "title": "21일부터 모바일 장애인등록증과 일반 하이패스 카드로 통행료 감면",
        "tag": "교통 · 신청 절차",
        "body": "모바일 장애인등록증을 발급받은 휴대전화의 위치로 본인 탑승을 확인하는 방식이 추가된다. 통합 장애인등록증을 매번 단말기에 꽂을 필요가 없어진다. 21일 오전 10시부터 행정복지센터와 한국도로공사 영업소, 고속도로 통행료 누리집에서 위치 조회에 동의하고 신청하면 한 시간 뒤부터 이용할 수 있다. 본인 명의 휴대전화가 없는 18세 미만은 법정대리인 명의의 휴대전화로 행정복지센터에서 신청할 수 있다.",
        "sources": [
          [
            "보건복지부 이용 안내",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148978228"
          ],
          [
            "메디컬월드뉴스 적용 구간",
            "https://medicalworldnews.co.kr/news/view.php?idx=1510979055"
          ]
        ]
      },
      {
        "id": "pension",
        "section": "dom",
        "title": "수도권 집을 임대하고 지방으로 이사해도 주택연금 받는 길 열린다",
        "tag": "주거 · 2027년 시행 계획",
        "body": "가입자나 배우자가 수도권 담보주택에 2년 이상 살았다면 내년부터 전월세 안심신탁으로 집을 빌려주고 비수도권으로 이주해도 한국주택금융공사의 승인을 거쳐 연금을 계속 받을 수 있다. 원칙적으로 부부 모두 이주해야 한다. 주택연금에 먼저 가입한 뒤 안심신탁 임대차계약을 맺어야 하며, 신탁 방식 연금 가입자는 저당권 방식으로 전환해야 한다.",
        "sources": [
          [
            "국토교통부·금융위 세부 조건",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148978205"
          ],
          [
            "동아일보 적용 사례",
            "https://www.donga.com/news/Economy/article/all/20261217/135221487/2"
          ]
        ]
      },
      {
        "id": "foreign",
        "section": "dom",
        "title": "11월 외국인 국내 주식 순매도 19조 9,210억 원",
        "tag": "금융감독원 · 월간 통계",
        "body": "외국인 투자자는 11월까지 석 달 연속 국내 상장주식을 순매도했다. 11월 말 전체 시가총액에서 외국인이 보유한 주식의 비중은 33.0%로 한 달 전보다 1.0%포인트 하락했다. 같은 달 상장채권은 매수액에서 매도와 만기 상환분을 뺀 뒤에도 2,920억 원이 순유입됐다.",
        "sources": [
          [
            "금융감독원 11월 동향",
            "https://www.fss.or.kr/fss/bbs/B0000188/view.do?nttId=250548&menuNo=200218"
          ],
          [
            "연합뉴스 시장별 집계",
            "https://www.yna.co.kr/view/AKR20261217176200002"
          ]
        ]
      },
      {
        "id": "seoul-close",
        "section": "dom",
        "title": "코스피 5,153.66 마감, 원·달러 환율은 5.2원 하락",
        "tag": "17일 서울 시장",
        "body": "17일 코스피는 전 거래일보다 2.26% 오른 5,153.66, 코스닥은 1.49% 오른 743.46으로 거래를 마쳤다. 코스피에서 기관이 8,367억 원어치를 순매수했다. 오후 3시 30분 서울 외환시장에서 원·달러 환율은 전날 같은 시각보다 5.2원 내린 1,344.8원이었다.",
        "sources": [
          [
            "뉴스핌 종가·환율",
            "https://www.newspim.com/news/view/20261217001130"
          ],
          [
            "메가경제 기관 수급",
            "https://www.megaeconomy.co.kr/news/newsview.php?ncode=1065563720485688"
          ]
        ]
      },
      {
        "id": "quantum",
        "section": "dom",
        "title": "국산 양자컴퓨터 완제품 개발에 민관 990억 원 투입 계획",
        "tag": "산업 · 연구개발",
        "body": "과기정통부가 내년부터 2029년까지 3년간 국비 866억 원과 민간 124억 원을 투입해 기업 주도의 양자컴퓨터 개발을 지원한다. 국내 소재·부품·장비 기업이 한 곳 이상 참여해야 한다. 부품을 따로 개발하는 단계에서 더 나아가 전체 장치를 조립하고 구동하는 제조 역량을 갖추는 게 목표다.",
        "sources": [
          [
            "과기정통부 추진 계획",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148978216"
          ],
          [
            "매일일보 민관 분담 내역",
            "https://www.m-i.kr/news/articleView.html?idxno=2032590"
          ]
        ]
      },
      {
        "id": "rates",
        "section": "world",
        "title": "유럽중앙은행은 금리 인상, 영국은 한 표 차로 동결",
        "tag": "유럽 · 통화정책",
        "body": "유럽중앙은행은 17일 정책금리 세 가지를 0.25%포인트씩 올리기로 했다. 23일부터 은행이 중앙은행에 돈을 맡길 때 적용받는 금리는 연 2.75%다. 에너지 가격 충격이 예상보다 길어져 물가 상승 압력이 커졌다고 설명했다. 영국은 기준금리를 연 4%로 유지했다. 위원 아홉 명 중 다섯 명은 동결, 네 명은 0.25%포인트 인상에 표를 던졌다.",
        "sources": [
          [
            "유럽중앙은행 결정문",
            "https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html"
          ],
          [
            "영란은행 의사록",
            "https://www.bankofengland.co.uk/monetary-policy-summary-and-minutes/2026/december-2026"
          ],
          [
            "연합뉴스 유럽 금리 종합",
            "https://www.yna.co.kr/view/AKR20261217189253082"
          ]
        ]
      },
      {
        "id": "tanker-oil",
        "section": "world",
        "title": "중동 유조선 피격 늘며 브렌트유 배럴당 90달러 근접",
        "tag": "에너지 · 17일 선물 종가",
        "body": "로이터는 17일 해상 보안 소식통을 인용해 직전 24시간 동안 중동에서 유조선 최소 8척이 공격받았다고 보도했다. 원유 수송 차질에 대한 우려가 커지면서 2월 인도분 브렌트유는 전 거래일보다 4.04% 오른 배럴당 89.66달러, 1월 인도분 미국 서부텍사스산 원유는 4.05% 오른 81.51달러에 마감했다. 원유 수입국에서는 기름값과 운송비가 함께 오를 수 있다.",
        "sources": [
          [
            "연합뉴스 유가 마감",
            "https://www.yna.co.kr/view/AKR20261218009000072"
          ],
          [
            "연합뉴스 중동 피격 보도",
            "https://www.yna.co.kr/view/AKR20261218007300079"
          ]
        ]
      },
      {
        "id": "tiktok",
        "section": "world",
        "title": "EU, 틱톡에 19억 1천만 유로 과징금…자동 재생과 무한 스크롤 지적",
        "tag": "유럽연합 · 디지털서비스법",
        "body": "유럽연합 집행위원회는 무한 스크롤과 자동 재생이 시청을 멈추기 어렵게 만든다고 지적했다. 틱톡이 특히 미성년자와 취약한 성인에게 미칠 위험을 충분히 평가하고 줄이지 않았다는 판단이다. 틱톡은 2027년 5월 말까지 개선 계획을 제출해야 한다. 회사는 집행위가 자사 제안을 제대로 반영하지 않았다며 불복하겠다고 밝혔다.",
        "sources": [
          [
            "유럽연합 집행위원회 결정",
            "https://ec.europa.eu/commission/presscorner/detail/en/ip_26_2854"
          ],
          [
            "BBC 틱톡 반론",
            "https://www.bbc.co.uk/news/articles/cqe8770kw60go"
          ],
          [
            "연합뉴스 과징금 보도",
            "https://www.yna.co.kr/view/AKR20261217188100082"
          ]
        ]
      },
      {
        "id": "files",
        "section": "world",
        "title": "미 의회, 대통령 거부권 뒤집고 엡스틴 자료 추가 공개법 확정",
        "tag": "미국 · 의회",
        "body": "트럼프 대통령은 피해자의 사생활 침해를 우려해 엡스틴 사건 자료의 추가 공개를 요구하는 법안에 거부권을 행사했다. 17일 미국 하원은 찬성 415표 대 반대 5표, 상원은 98표 대 1표로 법안을 다시 통과시켰다. 트럼프 대통령 2기 들어 거부권이 의회에서 무력화된 첫 사례다. 피해자와 의원, 주 정부는 법무부가 자료를 위법하게 비공개 처리하거나 일부를 가렸다고 판단하면 공개를 요구하는 소송을 낼 수 있다.",
        "sources": [
          [
            "BBC 법안 내용",
            "https://www.bbc.co.uk/news/articles/cqj9mmre7v1mo"
          ],
          [
            "연합뉴스 표결 결과",
            "https://www.yna.co.kr/view/AKR20261218003851071"
          ]
        ]
      },
      {
        "id": "philippines",
        "section": "world",
        "title": "필리핀 상원, 사라 두테르테 부통령 파면",
        "tag": "필리핀 · 탄핵 심판",
        "body": "필리핀 상원은 17일 탄핵 심판에서 사라 두테르테 부통령이 출처를 설명하지 못한 재산을 축적했다는 혐의를 인정했다. 출석 의원 20명 중 15명이 유죄에 표를 던졌다. 혐의를 부인해 온 두테르테는 파면과 함께 평생 공직을 맡을 수 없게 돼 2028년 대선 출마 계획에도 제동이 걸렸다.",
        "sources": [
          [
            "AP 마닐라 보도",
            "https://apnews.com/article/philippines-vice-president-sara-duterte-impeachment-3e24aae8219f869dcdb1104a45ee12f8"
          ],
          [
            "BBC 표결·후속 절차",
            "https://www.bbc.co.uk/news/articles/ck9d77qdlw15o"
          ]
        ]
      },
      {
        "id": "climate",
        "section": "world",
        "title": "기후 손실과 피해 기금, 5개국에 처음으로 8,360만 달러 지원 승인",
        "tag": "기후 · 재해 복구",
        "body": "기금 이사회가 17일 아르메니아·코트디부아르·자메이카·소말리아·바누아투의 지원 요청을 승인했다. 2022년 유엔기후변화협약 당사국총회에서 기금 설립에 합의한 지 4년 만이다. 자메이카의 허리케인 피해 복구처럼 이미 발생한 손실을 메우고 주민의 생계를 회복하는 데 쓸 자금이다.",
        "sources": [
          [
            "기금 이사회 발표문",
            "https://www.frld.org/sites/default/files/FRLD_Press_Release_First_Funding_Requests_17Dec2026.pdf"
          ],
          [
            "BBC 국가별 복구 사업",
            "https://www.bbc.co.uk/news/articles/c699eeg377vgo"
          ]
        ]
      },
      {
        "id": "chip-rally",
        "section": "world",
        "title": "뉴욕증시, 엔비디아·AMD 강세에 나스닥 4.14% 상승",
        "tag": "미국 · 17일 정규장",
        "body": "17일 뉴욕에서 엔비디아와 AMD가 각각 11% 넘게 오르면서 나스닥 종합지수는 전 거래일보다 971.68포인트 오른 24,420.18로 마감했다. S&P 500은 3.19%, 다우는 2.21% 상승했다. 필라델피아 반도체지수는 하루에 8% 넘게 올라 반도체주의 반등 폭이 시장 전체보다 컸다.",
        "sources": [
          [
            "AP 지수별 종가",
            "https://apnews.com/article/wall-street-stocks-dow-nasdaq-b2472dc7c7411c261a8b7c7834f58d33"
          ],
          [
            "연합뉴스 뉴욕 마감",
            "https://www.yna.co.kr/view/AKR20261218011951072"
          ]
        ]
      },
      {
        "id": "rfc",
        "section": "talk",
        "title": "앱 개발자가 플래시와 함께 명세서에서 찾아낸 허점 열 곳",
        "tag": "해외 · Mistral 5 사용기",
        "body": "언어 학습 앱을 만드는 한 개발자는 며칠 동안 다듬은 기능 명세서를 Mistral 5 플래시에 건네 검토를 맡겼다. 다른 모델은 문서에 쉽게 동의하거나 잘못된 가정에서 문제를 찾곤 했는데, 이번에는 본인이 실제로 놓쳤다고 판단한 지점 열 곳을 짚었다고 했다. 작성자도 문서 하나를 놓고 비교한 경험이라고 덧붙였다.",
        "sources": [
          [
            "Hacker News 작성자 후기",
            "https://news.ycombinator.com/item?id=50942137"
          ],
          [
            "전체 토론",
            "https://news.ycombinator.com/item?id=50940325"
          ],
          [
            "플래시 모델 카드",
            "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview"
          ]
        ],
        "related": "mistral-five",
        "notes": [
          [
            "Editor's Note",
            "빠진 조건을 몇 개 찾았는지 세려면 맞는 내용을 틀렸다고 지적한 횟수도 함께 기록해야 한다. 지적마다 근거 문장을 붙이게 하면 검토할 분량도 드러난다."
          ]
        ],
        "bodyLabel": "명세서를 검토한 개발자의 후기"
      },
      {
        "id": "asr-test",
        "section": "talk",
        "title": "같은 녹음도 언어를 자동으로 고르게 하니 받아쓰기 오류가 늘었다",
        "tag": "해외 · TinyASR 비교 실험",
        "body": "레딧에 결과를 공유한 팀이 10개 언어의 녹음 37개를 시험했다. 그중 발음이 또렷한 10개 파일에서 TinyASR의 평균 단어 오류율은 언어를 지정했을 때 9.2%, 자동 선택했을 때 24.6%였다. 우크라이나어 녹음 도중 러시아어가 섞인 사례도 보고했다. 한 댓글 작성자는 독일어로 직접 시험한 뒤 작은 모델 크기에 비해 성능이 만족스러웠다고 했다.",
        "sources": [
          [
            "Reddit 실험 글·댓글",
            "https://www.reddit.com/r/speechtech/comments/1ylqac1/tinyasr_30_mb_cpuonly_vs_whisper_on_37_recordings/"
          ],
          [
            "MicToo 측정 방법과 결과",
            "https://mictoo.com/blog/tinyasr-vs-whisper"
          ],
          [
            "TinyASR 평가표",
            "https://dkaraush.github.io/tinyasr/benchmark.html"
          ]
        ],
        "related": "tinyasr",
        "notes": [
          [
            "Editor's Note",
            "이 표본에는 한국어가 없다. 한국어 FLEURS는 글자 단위로, 이 실험은 단어 단위로 오류를 셌다. 한국어 강의라면 언어 설정만 바꿔 같은 녹음을 두 번 돌려 보는 편이 정확하다."
          ]
        ],
        "bodyLabel": "외부 비교 실험과 독일어 사용자 의견"
      },
      {
        "id": "terminal",
        "section": "talk",
        "title": "코딩 도중 토큰이 떨어져서 터미널 도구를 직접 만들었다",
        "tag": "국내 · 클리앙 제작기",
        "body": "주로 쓰는 모델의 사용량을 소진한 뒤 웹과 터미널 사이에서 코드를 옮기는 일이 번거로웠다는 개발자가 volvoxcode를 공개했다. 모델을 바꾸면서도 바뀐 코드와 주변 함수를 함께 전달할 수 있게 만들었다. 댓글을 남긴 독자는 써 보겠다고 했고 제작자는 사용 후 의견을 부탁했다.",
        "sources": [
          [
            "클리앙 제작자 글과 댓글",
            "https://www.clien.net/service/board/cm_app/19309660"
          ],
          [
            "volvoxcode 기능 설명",
            "https://github.com/ivere27/volvoxcode"
          ]
        ],
        "related": "volvox",
        "notes": [
          [
            "Editor's Note",
            "제작 동기와 구현 내용은 확인된다. 다른 사용자가 실제로 얼마나 절약했는지는 아직 알 수 없다. 같은 수정에서 전달한 글자 수와 추가 질문 횟수를 함께 재 보자."
          ]
        ],
        "bodyLabel": "제작자의 경험과 독자의 기대"
      },
      {
        "id": "rumor",
        "section": "talk",
        "title": "AI에 축구 이적설을 물어보니, 출처가 보이는 답에 눈이 갔다",
        "tag": "국내 · 클리앙 비교 후기",
        "body": "한 축구 팬이 AI 에이전트 네 종류에 울산 HD 이적설을 조사해 달라고 요청했다. 작성자는 톡톡박사의 자동 조사에 이미 상황이 달라진 이야기가 섞였다고 지적했다. 이음큐브는 내용이 적어도 항목별 근거를 붙여 신뢰하기 쉬웠다고 평가했다. 댓글에서도 감독 후보 명단의 최신성에 의문이 나왔다.",
        "sources": [
          [
            "클리앙 네 서비스 비교와 댓글",
            "https://www.clien.net/service/board/park/19309708"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "이적설 자체의 진위를 매긴 시험으로 보기는 어렵다. 날짜가 중요한 검색이라면 가장 최근 기사와 이전 보도를 구분하고, 공식 발표가 나온 뒤에도 과거 전망을 되풀이하는지 확인해 볼 만하다."
          ]
        ],
        "bodyLabel": "같은 주제로 서비스 네 가지를 비교한 후기"
      },
      {
        "id": "access",
        "section": "talk",
        "title": "OpenCode가 가벼워진 뒤에도 키보드만으로 메뉴를 찾을 수 있을까",
        "tag": "해외 · 사용자 우려",
        "body": "OpenCode의 메뉴 위치가 달라진 걸 알아챈 사용자가 새 화면에서 운영체제의 접근성 기능을 얼마나 충실히 지원할지 걱정했다. 다른 참여자는 보조 기술을 직접 쓸 때인지 화면 자동화를 할 때인지 구체적인 상황을 물었다. 이 대화만으로 특정 기능에서 오류가 재현됐다고 볼 수는 없다.",
        "sources": [
          [
            "Hacker News 댓글과 답글",
            "https://news.ycombinator.com/item?id=50941982"
          ],
          [
            "OpenCode 전환 내역",
            "https://opencode.ai/changelog/v2.6.0"
          ]
        ],
        "related": "opencode",
        "notes": [
          [
            "Editor's Note",
            "앱을 처음 켜고 키보드만으로 프로젝트를 연 뒤 파일을 찾고 원래 입력창으로 돌아와 보자. 단계별로 초점이 보이는지, 화면 낭독기가 메뉴 이름을 읽는지 확인하면 실행 속도와 별개로 사용성을 비교할 수 있다."
          ]
        ],
        "bodyLabel": "직접 써 본 뒤 제기한 우려"
      },
      {
        "id": "open-science",
        "section": "talk",
        "title": "공개한 가설을 누가 검증하고, 연구 성과는 누구에게 돌아갈까",
        "tag": "해외 · 연구자 반응",
        "body": "과학 연구시설에서 일한다고 밝힌 참여자는 앤트로픽이 제시한 가설을 다른 연구자도 검증하고 그 결과를 계속 공유하기를 기대했다. 답글에서는 외부 연구진이 검증을 맡아도 성과는 AI 회사에 집중될 수 있다는 우려가 나왔다.",
        "sources": [
          [
            "Hacker News 원댓글과 토론",
            "https://news.ycombinator.com/item?id=50940003"
          ],
          [
            "앤트로픽 지원 공고",
            "https://www.anthropic.com/conjectures"
          ]
        ],
        "related": "science-fund",
        "notes": [
          [
            "Editor's Note",
            "지원 규모만큼 중요한 후속 정보는 결과의 공개 범위다. 예상이 빗나간 사례까지 남겨야 다른 팀도 같은 가설에 연구비를 쓸지 판단할 수 있다."
          ]
        ],
        "bodyLabel": "연구 공개에 대한 기대와 우려"
      }
    ]
  },
  {
    "date": "2026-12-17",
    "edition": "아침판",
    "time": "08:00",
    "title": "말하면서도 듣는 음성 AI,\nGemini Live Duplex 1 공개",
    "intro": "Gemini Live Duplex 1은 답하는 도중에도 사용자의 말과 공유 화면을 계속 받아들인다. 구글 시연에선 그림을 보고 답을 말하다가 새로 그은 선을 보고 추측을 바꿨다. 누군가 화면을 보며 작업을 설명할 때, AI의 답이 끝나기 전에 잘못 짚은 부분을 바로잡을 수 있다.",
    "introSources": [
      [
        "Google DeepMind 발표",
        "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/"
      ],
      [
        "Duplex 1 모델 카드",
        "https://deepmind.google/models/model-cards/gemini-live-duplex-1/"
      ],
      [
        "AI Studio에서 Duplex 1 체험",
        "https://aistudio.google.com/live?model=gemini-live-duplex-1"
      ]
    ],
    "followups": [
      "live-duplex",
      "school",
      "states",
      "texas"
    ],
    "rail": [
      {
        "title": "음성 AI가 대화에 끼어들 때",
        "entries": [
          "three-words",
          "magenta",
          "local-voice"
        ]
      },
      {
        "title": "AI 연구와 개발",
        "entries": [
          "open-eval",
          "loom",
          "mcp-apps"
        ]
      },
      {
        "title": "국제 현안",
        "entries": [
          "india-eu",
          "syria",
          "oil"
        ]
      },
      {
        "title": "한국 경제와 생활",
        "entries": [
          "one-air",
          "hiring",
          "arrears"
        ]
      }
    ],
    "experiment": {
      "title": "음성 비서는 회의 시간 정정을 알아들을까",
      "body": "Gemini Live Duplex 1에 가상의 회의 일정을 읽어 주고, 답변 도중 “오후 세 시를 다섯 시로 바꿔 줘”라고 말한다. 이번에는 같은 시점에 “응”이라고만 해 본다. 시간을 정정했을 때만 요약이 바뀌는지 비교하면 음성 비서가 맞장구와 지시를 구별하는지 확인할 수 있다.",
      "sequence": "가상 일정 제시 → 답변 중 정정 또는 맞장구 → 최종 시간 비교",
      "sources": [
        [
          "Duplex 1 모델 카드",
          "https://deepmind.google/models/model-cards/gemini-live-duplex-1/"
        ],
        [
          "Google · 양방향 음성 가이드",
          "https://aistudio.google.com/docs/live-api/duplex.md"
        ],
        [
          "AI Studio에서 Duplex 1 체험",
          "https://aistudio.google.com/live?model=gemini-live-duplex-1"
        ]
      ]
    },
    "notes": {
      "git": "누적 스타는 12월 17일 07:20 KST에 GitHub 저장소에서 확인했다. 당일 증가는 같은 날 07:19 KST 무렵 GitHub Trending 일간에 표시된 수치다. 공개 연구와 개발에 활용할 만한 7개를 골랐으며 실험은 제안이다.",
      "talk": "12월 16~17일 확인한 공개 글과 댓글을 요약했다. 개별 경험, 제작자 측정, 기대와 우려를 구분했다. 각 사례는 서비스 이용자 전체를 대표하지 않는다."
    },
    "sectionSources": {
      "git": [
        [
          "GitHub Trending 일간",
          "https://github.com/trending?since=daily"
        ]
      ]
    },
    "footer": "한국시간 2026년 12월 17일 07:33 기준 · 직전 24시간의 공식 발표와 국내외 보도를 중심으로 RSS와 네이버 뉴스, 모델 카드, 저장소, 커뮤니티 원문을 대조했다. 최근 출시의 후속 소식과 앞서 발표된 통계도 포함했다. GitHub 수치는 별도 표기한 조회 시점 기준이다. · 12월 17일 AI 기술을 중심으로 제목과 주요 기사 구성을 수정했다.",
    "entries": [
      {
        "id": "live-duplex",
        "section": "tech",
        "title": "Gemini Live Duplex 1, 말하는 도중에도 그림을 보고 답을 바꾼다",
        "tag": "Gemini Live Duplex 1 · 베타 API",
        "body": "구글이 16일 공개한 Gemini Live Duplex 1은 답하는 동안에도 음성을 듣고 공유한 화면을 계속 본다. 시연에서는 스케치가 완성되기 전부터 물체를 추측하고, 새 단서가 보이자 답을 고쳤다. 짧은 맞장구에는 설명을 이어가고, 사용자가 방향을 바꾸면 발언권을 넘기도록 설계했다.",
        "sources": [
          [
            "Google DeepMind 발표",
            "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/"
          ],
          [
            "Duplex 1 모델 카드",
            "https://deepmind.google/models/model-cards/gemini-live-duplex-1/"
          ],
          [
            "AI Studio에서 Duplex 1 체험",
            "https://aistudio.google.com/live?model=gemini-live-duplex-1"
          ],
          [
            "Duplex 1 개발 문서",
            "https://aistudio.google.com/docs/models/gemini-live-duplex-1.md"
          ],
          [
            "Gemini API 요금표 원문",
            "https://aistudio.google.com/docs/pricing.md"
          ]
        ],
        "related": "three-words",
        "notes": [
          [
            "직접 써보기",
            "Google AI Studio에서 영어로 그림 맞히기부터 해 볼 수 있다. 영어에 최적화돼 다른 언어에서는 발음과 반응이 달라질 수 있다. 카메라나 화면을 초당 한 장씩 받으므로 빠르게 지나가는 동작은 놓칠 수 있다. 주변 목소리도 들어가므로 공개 자료만 띄우고 조용한 곳에서 짧게 시험하는 편이 좋다."
          ],
          [
            "10분 연결하면",
            "무료 등급도 동시 접속 한도 안에서 쓸 수 있다. 유료 API로 10분을 연결하면 음성만 0.90달러, 영상까지 계속 켜면 1.05달러다. 침묵도 시간에 포함되며 추론 토큰과 검색 요금은 별도다."
          ]
        ]
      },
      {
        "id": "live-one",
        "section": "tech",
        "title": "모바일 Gemini 앱, 70개 넘는 언어로 대화하는 Live 1 도입",
        "tag": "음성 비서 · 순차 배포",
        "body": "Gemini 앱에 들어가는 Live 1은 여러 도구를 연달아 호출하면서 진행 상황을 말로 알려 준다. 음성 대화를 끝낸 뒤에도 맡긴 일을 마칠 수 있다. 구글은 Live 1과 Duplex 1이 생성하는 음성에 모두 SynthID 워터마크를 넣는다.",
        "sources": [
          [
            "Google DeepMind 발표",
            "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/"
          ],
          [
            "Live 1 모델 카드",
            "https://deepmind.google/models/model-cards/gemini-live-1/"
          ],
          [
            "Live 1 개발 문서",
            "https://aistudio.google.com/docs/models/gemini-live-1.md"
          ],
          [
            "Gemini API 요금표 원문",
            "https://aistudio.google.com/docs/pricing.md"
          ]
        ],
        "related": "live-duplex",
        "notes": [
          [
            "비용을 비교할 때",
            "Live 1도 무료 등급이 있다. 유료 API의 음성 입력은 100만 토큰당 3달러, 음성 출력은 12달러다. 연결 시간에 따라 요금이 붙는 Duplex 1과 비교하려면 같은 과제를 끝낼 때까지 나온 실제 청구액을 재는 편이 좋다."
          ]
        ]
      },
      {
        "id": "opensky",
        "section": "tech",
        "title": "Opensky, 이름을 모르는 버튼도 번호로 골라 누른다",
        "tag": "오픈소스 · MIT · v0.8.0",
        "body": "음성이나 글로 앱을 조작하는 데스크톱 도구다. 새 버전에서는 현재 창의 버튼과 입력란에 번호를 띄운 뒤 원하는 번호를 고른다. 클릭할 곳을 먼저 보여 주고 승인을 기다린다. 이 기능은 모델을 연결하거나 비용을 내지 않고도 쓸 수 있다.",
        "sources": [
          [
            "saadkamal/opensky",
            "https://github.com/saadkamal/opensky"
          ],
          [
            "v0.8.0 릴리스",
            "https://github.com/saadkamal/opensky/releases/tag/v0.8.0"
          ],
          [
            "GeekNews 소개",
            "https://news.hada.io/topic?id=39128"
          ],
          [
            "Opensky 로컬 실행 안내",
            "https://github.com/saadkamal/opensky/blob/HEAD/docs/local.md"
          ]
        ],
        "related": "local-voice",
        "notes": [
          [
            "실행 환경",
            "배포 파일은 Apple Silicon 맥, 윈도우 x64, 리눅스 x64용이다. 번호 선택은 리눅스에서 X11이 필요하다. 음성 인식과 화면 분석을 기기 안에서 처리하려면 Whisper와 Ollama를 연결할 수 있다. 외부 AI 서비스는 구독이나 사용료가 들 수 있다."
          ]
        ]
      },
      {
        "id": "loom",
        "section": "tech",
        "title": "LoomNano, 숫자 여덟 자리로 트랜스포머 학습을 재현한다",
        "tag": "학습 코드·가중치 공개 · Apache 2.0",
        "body": "LoomNano 1.1이 소형 모델 세 개를 학습하고 평가한 코드를 공개했다. 가장 작은 모델은 매개변수가 98,112개다. 입력 앞의 기호만 바꾸면 같은 여덟 자리를 정렬하거나 네 자리 수 두 개로 나눠 더한다. 나머지 두 모델은 영문에서 다음 글자를 예측한다.",
        "sources": [
          [
            "kaicianflone/LoomNano",
            "https://github.com/kaicianflone/LoomNano"
          ],
          [
            "v1.1.0 릴리스",
            "https://github.com/kaicianflone/LoomNano/releases/tag/v1.1.0"
          ]
        ],
        "related": "loom-lab",
        "notes": [
          [
            "시작하는 방법",
            "모델 파일을 내려받으면 CPU와 오프라인 브라우저에서 숫자 데모를 돌릴 수 있다. 다시 학습할 때는 Python 3.12 환경을 권한다. 영문 모델에 필요한 원문 도서는 배포 파일에 포함되지 않는다."
          ]
        ]
      },
      {
        "id": "mcp-apps",
        "section": "tech",
        "title": "Copilot에서 답변 옆에 차트와 설계도를 열어 둔다",
        "tag": "GitHub Copilot 앱 · 공개 미리보기",
        "body": "연결한 도구가 대화형 화면을 제공하면 채팅 안에서 그래프를 조작하거나 양식을 채울 수 있다. Datadog으로 지연 시간 차트를 보고 Excalidraw로 구조도를 펼치는 식이다. 지원하는 화면은 옆 패널에 고정할 수 있다. 체험하려면 대화형 앱을 제공하는 MCP 서버를 연결해야 한다.",
        "sources": [
          [
            "GitHub · MCP Apps",
            "https://blog.github.com/changelog/2026-12-16-mcp-apps-in-ghcp-app-public-preview/"
          ]
        ],
        "related": "plugins"
      },
      {
        "id": "vids",
        "section": "tech",
        "title": "Google Vids, 내년 1월 31일까지 AI 영상 최대 25개 무료",
        "tag": "영상 편집 · 한시 혜택",
        "body": "개인 Google 계정과 Workspace 계정 모두 대상이다. 기존 무료 한도는 월 4개였고, 구글이 이번 행사에 명시한 수량은 최대 25개다. Vids에서 Omni 2.1 Flash와 Lyria 3.5를 활용해 같은 시연 영상에 자막이나 음악을 다르게 넣어 볼 수 있다.",
        "sources": [
          [
            "Google Vids 공지",
            "https://blog.google/products-and-platforms/products/workspace/vids-25-videos-offer/"
          ],
          [
            "Google Vids 시작하기",
            "https://vids.new/"
          ]
        ],
        "related": "hyperframes"
      },
      {
        "id": "audio-overview",
        "section": "tech",
        "title": "Gemini Notebook, 자료에 맞춰 다큐멘터리처럼 들려준다",
        "tag": "오디오 개요 · 베타 예고",
        "body": "여러 화자의 목소리와 언어, 억양, 음악, 효과음을 조합하는 오디오 개요가 추가된다. 자료를 넣어 형식을 추천받거나 직접 고른다. 기존 요약 형식도 유지된다. 구글은 앞으로 몇 주에 걸쳐 만 18세 이상 개인·Workspace·교육용 계정 중 대상자에게 웹과 모바일로 배포한다.",
        "sources": [
          [
            "Gemini Notebook 공지",
            "https://blog.google/innovation-and-ai/products/gemini-notebook/immersive-audio-overviews-gemini-notebook/"
          ]
        ]
      },
      {
        "id": "gh-login",
        "section": "tech",
        "title": "GitHub CLI 2.108, 새로 로그인하면 단기 인증 토큰이 기본",
        "tag": "개발 도구 · 기본값 변경",
        "body": "브라우저에서 기기 인증을 거쳐 로그인하면 GitHub CLI가 유효 기간이 짧은 인증 토큰을 받아 필요할 때 갱신한다. 기존 로그인 정보는 자동으로 바뀌지 않는다. 별도 프로그램이 예전에 복사해 둔 값까지 CLI가 갱신해 주지는 않으므로 장시간 돌아가는 작업은 인증 방식을 점검할 만하다.",
        "sources": [
          [
            "GitHub CLI 변경 안내",
            "https://blog.github.com/changelog/2026-12-16-github-cli-expiring-tokens-by-default-for-new-logins-ga/"
          ],
          [
            "v2.108.0 릴리스",
            "https://github.com/cli/cli/releases/tag/v2.108.0"
          ]
        ]
      },
      {
        "id": "rag-course",
        "section": "git",
        "title": "jamwithai/production-agentic-rag-course",
        "tag": "논문 검색 · MIT",
        "body": "arXiv 논문을 모아 질문에 답하는 시스템을 단계별로 만든다. 키워드 검색부터 시작해 의미 검색을 섞고, 검색된 문헌이 질문에 맞는지 평가한다. SODA 논문을 넣고 발화 방향과 도래 방향을 묻는 질문을 표현만 바꿔 다섯 쌍 만들어 보자. 상위 세 문단 안에 올바른 정의가 나온 횟수를 비교하기 좋다.",
        "sources": [
          [
            "jamwithai/production-agentic-rag-course",
            "https://github.com/jamwithai/production-agentic-rag-course"
          ],
          [
            "week7.0 릴리스",
            "https://github.com/jamwithai/production-agentic-rag-course/releases/tag/week7.0"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "SODA 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/#/project/proj-soda"
          ]
        ],
        "stars": 10865,
        "growth": 170
      },
      {
        "id": "hyperframes",
        "section": "git",
        "title": "heygen-com/hyperframes",
        "tag": "영상·자막 · Apache 2.0",
        "body": "HTML로 장면을 만들고 MP4로 내보낸다. 15일 나온 v0.10.46은 편집 화면에서 음성 파형을 저장하는 동안 다른 요청이 기다리는 일을 줄였다. 음성 딥페이크 탐지 시연에서 같은 구간에 파형과 판정 시점을 겹쳐 넣고, 영상을 다시 뽑아도 표시가 한 프레임 안에 맞는지 확인해 보자.",
        "sources": [
          [
            "heygen-com/hyperframes",
            "https://github.com/heygen-com/hyperframes"
          ],
          [
            "v0.10.46 릴리스",
            "https://github.com/heygen-com/hyperframes/releases/tag/v0.10.46"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "음성 딥페이크 탐지",
            "https://fromm-finnn.github.io/kdcpf/#/project/proj-speech-deepfake"
          ]
        ],
        "related": "vids",
        "stars": 108461,
        "growth": 2126
      },
      {
        "id": "skills",
        "section": "git",
        "title": "mattpocock/skills",
        "tag": "개발 절차 · MIT",
        "body": "코딩 도우미가 설계를 되묻거나 실패하는 테스트부터 작성하도록 이끄는 작은 지침 모음이다. SODA의 각도 오차 계산을 예제로 삼아 359도와 1도의 차이를 2도로 처리하는지 먼저 테스트해 보자. 경계 조건을 알려 주기 전과 후에 도우미가 제안하는 사례를 비교할 수 있다.",
        "sources": [
          [
            "mattpocock/skills",
            "https://github.com/mattpocock/skills"
          ],
          [
            "v1.3.2 릴리스",
            "https://github.com/mattpocock/skills/releases/tag/v1.3.2"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "SODA 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/#/project/proj-soda"
          ]
        ],
        "related": "learn-code",
        "stars": 349510,
        "growth": 1313
      },
      {
        "id": "plugins",
        "section": "git",
        "title": "openai/plugins",
        "tag": "Codex 플러그인 예제",
        "body": "Figma와 웹 앱 제작 등 용도별 예제에서 도구 연결 정보와 작업 지침을 어떻게 나누는지 볼 수 있다. 로그인 방식에 따라 플러그인 목록이 달라진다. 연구 소개 슬라이드 한 장을 만들 때 공개 성능표에서 수치와 출처를 빠짐없이 옮기는지 확인해 보자. 재사용 전에는 각 플러그인의 이용 조건을 확인해야 한다.",
        "sources": [
          [
            "openai/plugins",
            "https://github.com/openai/plugins"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "연구 포트폴리오",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "related": "mcp-apps",
        "stars": 10014,
        "growth": 621
      },
      {
        "id": "passenger",
        "section": "git",
        "title": "Zaneris/passenger",
        "tag": "C#·.NET 개발 환경 · MIT",
        "body": "윈도우·맥·리눅스에서 디버거와 성능 분석기를 제공한다. 16일 공개한 0.5.7은 데이터베이스 도구에서 AI의 읽기 전용 권한을 보완했다. C#으로 음향 시각화 도구를 만든다면 가상의 각도 데이터로 화면을 오래 돌려 보며 메모리가 계속 늘어나는지 확인할 수 있다.",
        "sources": [
          [
            "Zaneris/passenger",
            "https://github.com/Zaneris/passenger"
          ],
          [
            "v0.5.7 릴리스",
            "https://github.com/Zaneris/passenger/releases/tag/v0.5.7"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "SODA 연구 소개",
            "https://fromm-finnn.github.io/kdcpf/#/project/proj-soda"
          ]
        ],
        "stars": 1860,
        "growth": 521
      },
      {
        "id": "rusty-teams",
        "section": "git",
        "title": "danieldaeschle/rusty-teams",
        "tag": "화상 회의 · 비공식 클라이언트 · MIT",
        "body": "윈도우·맥·리눅스에서 동작하는 Rust 기반 Teams 클라이언트다. v0.10.1은 영상 프레임을 변환할 때 복사 횟수를 줄이고 맥에서 시작할 때 앱이 종료되는 문제를 고쳤다. 공개 시연 영상을 화면 공유할 때 원본과 비교해 자막이 음성보다 얼마나 늦어지는지 재볼 만하다.",
        "sources": [
          [
            "danieldaeschle/rusty-teams",
            "https://github.com/danieldaeschle/rusty-teams"
          ],
          [
            "v0.10.1 릴리스",
            "https://github.com/danieldaeschle/rusty-teams/releases/tag/v0.10.1"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "연구 포트폴리오",
            "https://fromm-finnn.github.io/kdcpf/"
          ]
        ],
        "stars": 2555,
        "growth": 830
      },
      {
        "id": "fiber",
        "section": "git",
        "title": "gofiber/fiber",
        "tag": "Go 웹 프레임워크 · MIT",
        "body": "Go 1.26 이상에서 쓰는 웹 프레임워크다. v3.8.0은 기반 통신 라이브러리 fasthttp를 1.83.0으로 올렸다. 연구 데모에 판정 결과를 돌려주는 서버를 붙인다면 모델을 호출하지 않고 미리 만든 응답을 보내 보자. 전체 대기 시간 중 서버 자체가 차지하는 몫을 가늠할 수 있다.",
        "sources": [
          [
            "gofiber/fiber",
            "https://github.com/gofiber/fiber"
          ],
          [
            "v3.8.0 릴리스",
            "https://github.com/gofiber/fiber/releases/tag/v3.8.0"
          ],
          [
            "GitHub Trending 일간",
            "https://github.com/trending?since=daily"
          ],
          [
            "음성 딥페이크 탐지",
            "https://fromm-finnn.github.io/kdcpf/#/project/proj-speech-deepfake"
          ]
        ],
        "stars": 40643,
        "growth": 124
      },
      {
        "id": "texas",
        "section": "kr-ai",
        "title": "삼성전자, 미국 텍사스 반도체 투자 계획 최대 1,330억 달러로 확대",
        "tag": "AI 반도체 · 텍사스 투자 계획",
        "body": "삼성전자가 미국 텍사스주 투자 계획 총액을 최대 1,330억 달러로 확대한다. 이 가운데 약 750억 달러를 테일러의 신규 공장 세 곳에 배정했다. 고대역폭 메모리(HBM) 밑에서 데이터 흐름을 담당하는 베이스 다이 등을 2나노 이하 공정으로 생산할 계획이다. 메모리와 연산용 칩을 함께 묶는 첨단 패키징 인프라도 확충한다.",
        "sources": [
          [
            "삼성전자 발표",
            "https://semiconductor.samsung.com/sas/local-news/samsung-electronics-to-expand-advanced-semiconductor-manufacturing-investment-in-texas-to-us133-billion/"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261217004000075"
          ]
        ],
        "related": "micron"
      },
      {
        "id": "fire",
        "section": "kr-ai",
        "title": "소방 무전은 상황판에, 구급대원의 말은 일지에",
        "tag": "소방청 · 2027~2030년 계획안",
        "body": "소방청이 15일 보고회에서 논의한 AI 과제 18개를 공개했다. 지휘관이 무전을 들으면서 상황판에 같은 내용을 다시 적는 부담을 줄이고, 구급대원이 말로 남긴 기록을 일지에 반영하는 방안이 포함됐다. 시도별로 흩어진 기록을 표준화하고 현장에서 검증한 기능부터 내년에 단계적으로 도입할 계획이다. 최종 판단은 담당자가 맡는다.",
        "sources": [
          [
            "소방청 보도자료",
            "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156794158"
          ],
          [
            "이데일리",
            "https://www.edaily.co.kr/News/Read?newsId=03040566645679176&mediaCodeNo=257"
          ]
        ]
      },
      {
        "id": "pickle",
        "section": "kr-ai",
        "title": "정부, ‘모두의 AI’에 피클 연동 검토",
        "tag": "공공 서비스 · 논의 단계",
        "body": "배경훈 과학기술정보통신부 장관이 15일 라디오에서 피클과의 연동 방안을 검토하고 있다고 밝혔다. 와이즈앱·리테일 집계로 이날 피클의 국내 일간 활성 이용자는 약 150만 명이었다. 이미 쓰던 비서를 공공 서비스에서 어떻게 활용할지가 관심사다. 연동 범위와 개시일은 아직 정해지지 않았다.",
        "sources": [
          [
            "KBS 뉴스광장",
            "https://news.kbs.co.kr/news/pc/view/view.do?ncd=8741037"
          ],
          [
            "머니투데이 · 와이즈앱 집계",
            "https://www.mt.co.kr/tech/2026/12/17/2026121620465892064"
          ]
        ]
      },
      {
        "id": "kanana",
        "section": "kr-ai",
        "title": "카카오톡 채널에서 상품 추천부터 주문까지, 14개사가 연동 준비",
        "tag": "카나나 비즈니스 커넥트 · 사업자용",
        "body": "카카오는 16일 사업자가 기존 쇼핑몰과 카카오톡 채널을 연결하는 플랫폼을 공개했다. 이용자가 계정을 연결하면 채팅방에서 추천받은 상품을 주문하고, 금액을 확인한 뒤 카카오페이로 직접 승인할 수 있다. 주문 내역은 쇼핑몰에도 남는다. 파트너 14개사가 20여 개 브랜드 채널에 적용할 준비를 하고 있다.",
        "sources": [
          [
            "카카오 발표",
            "https://www.kakaocorp.com/page/detail/12231"
          ],
          [
            "서울경제",
            "https://www.sedaily.com/article/20127524"
          ]
        ]
      },
      {
        "id": "dots",
        "section": "kr-ai",
        "title": "성수동에서 닷츠에 새해 계획을 맡겨 본다",
        "tag": "OpenAI · 17~20일 체험 행사",
        "body": "오픈AI가 서울 성수동 쎈느에서 개인 비서 닷츠를 체험하는 ‘닷생본부’를 연다. 사전 체험에 참여한 헤럴드경제 기자가 운동 계획을 요청하자 닷츠는 과거 ChatGPT 대화에서 파악한 불규칙한 업무 시간에 맞춰 요일을 바꿀 수 있는 계획을 짰다. 매주 상황에 맞춰 조정하겠다는 안내까지 나왔고, 장기 이행 여부는 더 지켜봐야 한다.",
        "sources": [
          [
            "뉴스1",
            "https://www.news1.kr/it-science/internet-platform/6389430"
          ],
          [
            "헤럴드경제 현장 취재",
            "https://biz.heraldcorp.com/article/10971624"
          ]
        ]
      },
      {
        "id": "bird",
        "section": "kr-ai",
        "title": "네이버, AI 비서 버드 출시",
        "tag": "국내 AI · 단신",
        "body": "네이버가 16일 버드를 출시했다. 식당 예약 확정과 결제에는 이용자 승인이 필요하다.",
        "sources": [
          [
            "네이버 출시 공지",
            "https://www.navercorp.com/media/pressReleasesDetail?seq=10035002"
          ]
        ]
      },
      {
        "id": "school",
        "section": "global-ai",
        "title": "아동 계정에 AI 기본 활성화한 구글, 미 FTC와 10억 달러 합의안 제출",
        "tag": "아동 개인정보 · 법원 승인 절차",
        "body": "미 연방거래위원회는 구글이 부모에게 충분히 알리거나 동의를 받지 않고 13세 미만 아동 계정에 Gemini 등을 기본으로 켰다고 주장했다. 양측이 16일 법원에 제출한 합의안에는 구글이 10억 달러를 내는 내용이 담겼다. 법원이 승인하면 효력이 생긴다.",
        "sources": [
          [
            "미 연방거래위원회 발표",
            "https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-will-require-google-pay-record-1-billion-settle-charges-it-violated-childrens-privacy-law"
          ],
          [
            "Google · 학교와 보호자용 설정",
            "https://blog.google/products-and-platforms/products/education/ai-products-controls/"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261217012800091"
          ],
          [
            "미 연방거래위원회 합의안 원문",
            "https://www.ftc.gov/system/files/ftc_gov/pdf/2423011-Alphabet-StipulatedOrder.pdf"
          ]
        ],
        "notes": [
          [
            "학교와 가정에서 바뀌는 점",
            "구글은 앞으로 몇 달 안에 세계 각국 초중고 관리자가 AI 개요와 AI 모드, 렌즈를 뺀 검색 화면을 선택할 수 있도록 할 예정이다. 가정에서는 보호자가 Family Link로 자녀 계정에 적용할 수 있다."
          ]
        ]
      },
      {
        "id": "states",
        "section": "global-ai",
        "title": "미국 4개 주, 고위험 AI 훈련과 출시를 멈춰 달라고 법원에 요청",
        "tag": "로드아일랜드 연방법원 · 소송 제기",
        "body": "로드아일랜드·켄터키·뉴멕시코·뉴햄프셔주 법무장관이 미국과 중국의 주요 AI 기업을 상대로 공동 소송을 냈다. 대규모 피해를 일으킬 수 있는 모델을 독립적으로 검증할 때까지 추가 훈련과 출시를 중단하라는 요구다. 오픈AI·앤트로픽·구글·메타·스페이스X에는 가처분도 신청했다. 법원이 중단 여부를 결정하기 전 단계다.",
        "sources": [
          [
            "미 연방법원 제출 소장",
            "https://riag.ri.gov/media/9586/download"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261217004600091"
          ],
          [
            "전자신문",
            "https://www.etnews.com/20261217000010"
          ]
        ]
      },
      {
        "id": "magenta",
        "section": "global-ai",
        "title": "독일 휴대전화 통화에 17개 언어 실시간 통역이 들어갔다",
        "tag": "도이체텔레콤 · 베타 서비스",
        "body": "도이체텔레콤이 15일 시작한 Magenta AI Assistant는 통신망에서 양쪽의 말을 통역한다. 독일 MagentaMobil 가입자는 MeinMagenta 앱에서 신청한 뒤 4G·5G 휴대전화로 이용할 수 있다. 통화 중 상대방에게 안내가 나가고 동의를 받아야 작동한다. 내년 6월 말까지 무료이며 발표된 17개 언어에 한국어는 빠졌다.",
        "sources": [
          [
            "도이체텔레콤 출시 안내",
            "https://www.telekom.com/en/newsroom/latest-updates/media-information/2026/12/goodbye-language-barriers-more-than-words-magenta-ai-assistant-revolutionizes-phone-calls"
          ],
          [
            "OpenAI · 도이체텔레콤 사례",
            "https://openai.com/business/customer-stories/deutsche-telekom-iaw/"
          ]
        ],
        "related": "live-duplex",
        "notes": [
          [
            "통역과 대행의 경계",
            "16일 공개된 개발 사례에서 시험자가 식당을 예약해 달라고 말하자 통역 모델이 상대에게 말을 옮기는 대신 예약을 직접 시도했다. 개발팀은 이 경험을 바탕으로 통역 역할을 벗어나지 않도록 개선 방안을 찾았다고 설명했다."
          ]
        ]
      },
      {
        "id": "requesty",
        "section": "global-ai",
        "title": "DeepSeek Flash 새 버전, 같은 코딩 과제 129개 중 113개 해결",
        "tag": "Requesty · 외부 평가",
        "body": "Requesty가 자사 Go 서버의 실제 변경 작업을 재현한 결과, DeepSeek V4.1 Flash 1214의 성공률은 87.6%로 1017 버전의 72.9%보다 14.7%포인트 높았다. 전체 비용도 11.31달러에서 14.86달러로 늘었다. 성공한 과제 한 건당 비용은 0.120달러에서 0.132달러로 올랐다. 모델마다 한 번씩 실행한 결과여서 다른 언어나 프로젝트에서도 같은 순위일지는 알 수 없다.",
        "sources": [
          [
            "Requesty 평가 원문",
            "https://www.requesty.ai/blog/deepseek-v4-1-flash-1214-coding-benchmark"
          ]
        ],
        "related": "bench-talk"
      },
      {
        "id": "titan",
        "section": "global-ai",
        "title": "구글, 추가 심사를 거친 기관에만 Gemini Titanium 제공",
        "tag": "접근 정책 · Fairwind Beacon",
        "body": "구글은 16일 추가 심사를 통과한 주요 인프라 운영사와 정부, 보안 파트너 등에 Gemini Titanium을 제공한다고 밝혔다. 구글 내부에서도 일부 팀부터 쓰기 시작했다. 일반 개발자가 AI Studio에서 바로 선택해 시험할 수 있는 모델은 아니다.",
        "sources": [
          [
            "Google · Gemini Titanium",
            "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/"
          ]
        ],
        "related": "open-eval"
      },
      {
        "id": "open-eval",
        "section": "global-ai",
        "title": "허깅페이스, AI 안전 평가에 외부 연구자가 참여할 길 넓히자고 제안",
        "tag": "정책 메모 · 공개 모델",
        "body": "허깅페이스는 16일 첫 정책 메모에서 소수 기업이 평가 도구에 대한 접근을 결정하면 외부 연구자가 결과를 독립적으로 검증하기 어렵다고 지적했다. 공개 모델의 위험을 비교할 평가 방식의 표준화와 연구비 지원을 제안했다. 공개 범위를 정할 때 누가 같은 결과를 재현할 수 있는지도 살피자는 견해다.",
        "sources": [
          [
            "Hugging Face 정책 메모",
            "https://huggingface.co/blog/huggingface/hugging-face-memo-series-security"
          ]
        ],
        "related": "titan"
      },
      {
        "id": "one-air",
        "section": "dom",
        "title": "통합 대한항공 출범, 아시아나 편명은 KE로 바뀌고 예약번호는 그대로",
        "tag": "항공 · 17일 0시부터",
        "body": "오늘부터 아시아나항공의 OZ 항공편이 대한항공 KE 항공편으로 바뀐다. 예약 정보가 이관된 뒤에도 영문과 숫자가 섞인 기존 여섯 자리 예약번호를 쓸 수 있다. 공항에서는 대한항공 체크인 카운터와 라운지를 이용한다.",
        "sources": [
          [
            "대한항공 운항증명 공지",
            "https://news.koreanair.com/%EB%8C%80%ED%95%9C%ED%95%AD%EA%B3%B5-%ED%86%B5%ED%95%A9-%ED%95%AD%EA%B3%B5%EC%82%AC-%ED%95%AD%EA%B3%B5%EC%9A%B4%EC%86%A1%EC%82%AC%EC%97%85%EC%9A%B4%ED%95%AD%EC%A6%9D%EB%AA%85aoc%C2%B7air-operator-ce/"
          ],
          [
            "연합뉴스 · 통합 출범",
            "https://www.yna.co.kr/view/AKR20261216154000003"
          ],
          [
            "주간한국",
            "https://weekly.hankooki.com/news/articleView.html?idxno=7199264"
          ],
          [
            "국제뉴스",
            "https://www.gukjenews.com/news/articleView.html?idxno=3784572"
          ]
        ],
        "notes": [
          [
            "마일리지도 오늘 옮겨야 할까",
            "아시아나 적립분은 10년간 별도로 관리돼 당장 전환할 필요가 없다. 스카이패스로 옮기면 탑승으로 쌓은 1마일은 1마일로, 제휴사에서 쌓은 1마일은 0.82마일로 환산된다."
          ]
        ]
      },
      {
        "id": "snow",
        "section": "dom",
        "title": "오전까지 곳곳에 비·눈, 강원 산지는 낮까지 눈 예보",
        "tag": "날씨 · 17일 아침",
        "body": "기상청은 오늘 오전에 대부분 지역에서 비가 그치겠지만 강원 내륙·산지와 전북 동부 내륙, 제주도는 오후 3시 무렵까지 비나 눈이 이어지는 곳이 있겠다고 예보했다. 오늘 예상 적설량은 강원 산지 3~10㎝, 강원 내륙 2~7㎝다. 눈비가 얼어 도로에 살얼음이 낄 수 있다.",
        "sources": [
          [
            "기상청 특보·기상정보",
            "https://www.weather.go.kr/w/wnuri-fct/weather/warning.do"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261217007400034"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261217010800062"
          ]
        ]
      },
      {
        "id": "minister",
        "section": "dom",
        "title": "한미 정상회담 앞두고 임웅순 외교부 장관 임명안 재가",
        "tag": "외교 · 한국시간 17일",
        "body": "페루를 방문 중인 이재명 대통령이 국회 인사청문보고서 재송부 기한이 지난 뒤 임웅순 외교부 장관 임명안을 재가했다. 청와대는 새 장관이 미국 플로리다에서 열리는 한미 정상회담에 참석할 것이라고 밝혔다. 회담 예정일은 미국 현지 18일, 한국시간 19일이다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261217015100001"
          ],
          [
            "한국경제",
            "https://www.hankyung.com/article/202612175101i"
          ]
        ]
      },
      {
        "id": "mobility",
        "section": "dom",
        "title": "휠체어로 광역버스 타기 쉬워질까…23일 공청회",
        "tag": "이동권 · 2027~2031년 계획안",
        "body": "국토교통부가 바닥을 낮추고 출입구 계단을 없앤 광역버스를 도입하는 안을 마련했다. 시외·고속버스에 휠체어 탑승 설비를 늘리고 역과 정류장 사이 환승 경로도 정비할 계획이다. 23일 국회의원회관 공청회에서 의견을 듣고 관계기관 협의와 심의를 거쳐 확정한다.",
        "sources": [
          [
            "국토교통부 공청회 공고",
            "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156794156"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261216127800003"
          ]
        ]
      },
      {
        "id": "hiring",
        "section": "dom",
        "title": "지난해 전체 일자리는 늘었는데 신규 채용은 3년 연속 줄었다",
        "tag": "고용 · 2025년 일자리행정통계 분석",
        "body": "국가데이터처가 11일 발표한 지난해 전체 일자리는 2,695만 3천 개로 전년보다 23만 9천 개 늘었다. 반면 연합뉴스가 17일 비교한 신규 채용 일자리는 2022년 645만 3천 개에서 지난해 575만 7천 개로 3년간 69만 6천 개 줄었다. 새로 생긴 자리와 퇴직·이직으로 사람이 바뀐 자리를 합친 수치다. 기존 근로자가 계속 일하는 자리가 늘면 전체 일자리가 늘어도 구직자의 진입 기회는 줄 수 있다.",
        "sources": [
          [
            "국가데이터처 원자료",
            "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156793334"
          ],
          [
            "연합뉴스 · 3년 비교",
            "https://www.yna.co.kr/view/AKR20261216186100002"
          ],
          [
            "딜사이트",
            "https://dealsite.co.kr/articles/174538"
          ]
        ]
      },
      {
        "id": "arrears",
        "section": "dom",
        "title": "은행 원화대출 연체율 0.65%, 중소법인은 1% 넘어",
        "tag": "금융감독원 · 10월 말 잠정치",
        "body": "국내 은행에서 원금이나 이자가 한 달 이상 밀린 원화대출의 비율이 9월 말 0.59%에서 10월 말 0.65%로 올랐다. 중소법인은 같은 기간 0.92%에서 1.02%로 상승했다. 새 연체가 늘어난 데다 분기 말인 9월보다 은행이 정리한 연체채권 규모도 줄어든 영향이다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261216175900002"
          ],
          [
            "스트레이트뉴스",
            "https://www.straightnews.co.kr/news/articleView.html?idxno=317887"
          ]
        ]
      },
      {
        "id": "kospi",
        "section": "dom",
        "title": "코스피 5,039.69로 반등, 네이버·카카오는 5%대 하락",
        "tag": "국내 시장 · 16일 종가",
        "body": "코스피는 4,800선에서 출발해 전 거래일보다 0.59% 오른 5,039.69로 마쳤다. 반면 네이버는 5.26%, 카카오는 5.75% 내렸다. 연합뉴스는 AI 비서의 연산 비용과 기존 검색광고 수입 감소 가능성을 시장의 우려로 짚었다. 실제 광고 매출에 미친 영향은 앞으로 실적으로 확인할 부분이다.",
        "sources": [
          [
            "머니투데이",
            "https://www.mt.co.kr/stock/2026/12/17/2026121619584732633"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261216167000008"
          ]
        ]
      },
      {
        "id": "jeju",
        "section": "dom",
        "title": "서귀포 모래 해변에서 국내 첫 ‘두더지게’ 확인",
        "tag": "제주 · 생태",
        "body": "국립생물자원관이 7월 서귀포시 안덕면 해안에서 채집한 갑각류의 형태와 유전자를 분석해 국내 미기록종임을 확인했다. 집게가 없고 납작한 다리로 파도가 부서지는 모래밭을 파고들어 연구진이 두더지게라는 이름을 제안했다. 알을 품은 암컷도 있었지만 제주에 정착해 번식하는지는 추가 조사가 필요하다.",
        "sources": [
          [
            "국립생물자원관 발표",
            "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156794157"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261216165400530"
          ]
        ]
      },
      {
        "id": "india-eu",
        "section": "world",
        "title": "EU·인도 FTA 서명, 인도 수입차 관세는 어떻게 바뀌나",
        "tag": "통상 · 유럽의회 동의 남아",
        "body": "유럽연합과 인도가 16일 브뤼셀에서 자유무역협정에 서명했다. 인도가 관세를 없애거나 낮추기로 한 품목은 수입액 기준으로 EU산 상품의 96.6%를 차지한다. EU산 자동차는 연간 25만 대 한도에서 최고 110%인 관세를 10%로 낮추는 조건이 담겼다.",
        "sources": [
          [
            "EU·인도 공동 발표",
            "https://ec.europa.eu/commission/presscorner/detail/en/read_26_2859"
          ],
          [
            "EU 이사회 · 품목별 관세와 절차",
            "https://www.consilium.europa.eu/en/press/press-releases/2026/12/09/eu-india-council-greenlights-signature-of-historic-free-trade-agreement/"
          ],
          [
            "유럽연합 집행위원회",
            "https://ec.europa.eu/commission/presscorner/detail/en/ip_26_2838"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261217003800098"
          ],
          [
            "YTN",
            "https://www.ytn.co.kr/_ln/0104_202612170454175115"
          ]
        ],
        "notes": [
          [
            "관세가 바뀌는 시점",
            "서명 당일에는 기존 관세가 유지된다. 협정을 잠정 적용하려면 양측이 필요한 국내 절차를 마쳤다고 서로 통보해야 한다. 정식 발효까지는 유럽의회 동의와 EU 이사회의 최종 결정 등이 남았다."
          ]
        ]
      },
      {
        "id": "syria",
        "section": "world",
        "title": "시리아 남부 유엔 주둔지 피격, 네팔 평화유지군 4명 사망",
        "tag": "중동 · 16일 현지시간",
        "body": "BBC와 VOA가 유엔 관계자를 인용해 시리아 남부 골란고원의 유엔군 주둔지에 이스라엘군의 포격이 가해져 네팔 출신 평화유지군 4명이 숨졌다고 전했다. 이스라엘은 의도치 않게 유엔 시설을 타격했다며 유감을 밝혔다. 네팔 정부는 유엔과 이스라엘에 신속한 조사와 책임 규명을 요구했다.",
        "sources": [
          [
            "네팔 외교부 성명",
            "https://mofa.gov.np/content/1947/condemnation-of-the-heinous-attack/"
          ],
          [
            "BBC",
            "https://www.bbc.co.uk/news/articles/c6j9mkke711no"
          ],
          [
            "VOA 한국어",
            "https://www.voakorea.com/a/8236840.html"
          ]
        ]
      },
      {
        "id": "oil",
        "section": "world",
        "title": "미국 재고 감소에 유조선 피격 소식 겹쳐, 브렌트유 3.62% 상승",
        "tag": "원유 선물 · 16일 종가",
        "body": "브렌트유 내년 2월물은 전 거래일보다 3.62% 오른 배럴당 86.18달러, 미국 서부텍사스산 원유 1월물은 2.97% 오른 78.34달러에 마감했다. 중동의 원유 운송에 차질이 생길 수 있다는 우려가 커진 가운데 미국의 원유 재고도 11일까지 한 주 동안 약 210만 배럴 줄었다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261217008600072"
          ],
          [
            "MBC",
            "https://imnews.imbc.com/news/2026/world/article/10001191_36925.html"
          ]
        ]
      },
      {
        "id": "un-vote",
        "section": "world",
        "title": "유엔총회, 북한인권결의안 11년 만에 표결로 채택",
        "tag": "유엔 · 22년 연속 채택",
        "body": "16일 뉴욕 유엔총회에서 북한 인권 개선을 촉구하는 결의안이 찬성 95표, 반대 13표, 기권 63표로 채택됐다. 지난 10년은 별도 표결 없이 합의로 통과됐다. 올해는 북한 상황을 국제형사재판소에 넘기는 방안을 검토할 수 있다는 문구에 미국이 문제를 제기해 표결을 요청하고 기권했다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261217003451072"
          ],
          [
            "MBC",
            "https://imnews.imbc.com/replay/2026/nwtoday/article/10001167_37012.html"
          ]
        ]
      },
      {
        "id": "micron",
        "section": "world",
        "title": "애플·마이크론, 미국에서 5G 모뎀용 메모리 생산하기로",
        "tag": "미국 · 2028년 생산 목표",
        "body": "애플이 자체 설계한 5G 모뎀에 넣을 저전력 메모리를 마이크론과 함께 개발한다. 약 85억 달러 규모의 계약에는 버지니아주 매너서스 공장에서 생산할 메모리 구매가 포함된다. 두 회사는 2028년 생산을 시작해 2030년 이후까지 이어갈 계획이다. 계획대로라면 미국에서 처음 생산하는 LPDDR5X 메모리가 된다.",
        "sources": [
          [
            "Apple·Micron 공동 발표",
            "https://www.apple.com/newsroom/2026/12/micron-and-apple-expand-partnership-with-american-made-memory/"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261217006500091"
          ]
        ],
        "related": "texas"
      },
      {
        "id": "stocks",
        "section": "world",
        "title": "필라델피아 반도체 지수 6% 상승, 다우도 하락세 멈춰",
        "tag": "뉴욕증시 · 16일 종가",
        "body": "마이크론이 애플과의 메모리 공급 협력 발표 이후 7.87% 오르는 등 반도체주가 반등했다. 나스닥은 전 거래일 대비 1.48% 오른 23,448.50, S&P 500은 1.17% 오른 6,974.08로 마쳤다. 다우지수는 0.43% 오른 47,916.42를 기록했다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261217010151072"
          ],
          [
            "한국경제",
            "https://www.hankyung.com/article/2026121751076"
          ],
          [
            "MBC",
            "https://imnews.imbc.com/news/2026/world/article/10001191_36925.html"
          ]
        ],
        "related": "micron"
      },
      {
        "id": "three-words",
        "section": "talk",
        "title": "세 단어로 답해 달랬더니, 답 뒤에 자꾸 설명이 붙었다",
        "tag": "해외 · Gemini Live Duplex 1",
        "body": "Hacker News의 한 사용자는 Duplex 1에 영어 세 단어로만 답해 달라고 여러 번 요청한 대화 기록을 올렸다. 모델은 세 단어짜리 표현을 떠올리고도 다른 예시나 사과를 덧붙였다. 다른 댓글에서는 시연을 보고 AI가 먼저 말을 끊는 기능이 부담스러울 수 있다는 의견이 나왔다.",
        "sources": [
          [
            "Hacker News · Gemini Live",
            "https://news.ycombinator.com/item?id=50925298"
          ],
          [
            "Google DeepMind 발표",
            "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/"
          ],
          [
            "Google · 양방향 음성 가이드",
            "https://aistudio.google.com/docs/live-api/duplex.md"
          ]
        ],
        "related": "live-duplex",
        "notes": [
          [
            "Editor's Note",
            "발표 연습을 할 때는 두 가지를 따로 살펴보자. 내가 중간에 말을 걸면 바로 멈추는지, 정해 준 분량을 다 말하면 스스로 멈추는지다. 이 사용자의 사례는 두 번째 문제를 보여 준다."
          ]
        ],
        "bodyLabel": "직접 사용 기록과 시연 반응"
      },
      {
        "id": "loom-lab",
        "section": "talk",
        "title": "여덟 자리 정렬에 굳이 언어 모델을 쓰는 이유",
        "tag": "해외 · LoomNano 제작자와 독자",
        "body": "숫자 정렬은 짧은 코드로도 되지 않느냐는 질문에 한 독자는 작은 모델이 어떻게 규칙을 학습하는지 보여 주는 교재로 봤다. 제작자는 RTX 3060 Ti 한 대에서 영문 모델 두 종 중 1M 모델 학습에 약 44초, 10M 모델에 3분 미만이 걸렸다고 밝혔다.",
        "sources": [
          [
            "Hacker News · 제작자와의 대화",
            "https://news.ycombinator.com/item?id=50922922"
          ],
          [
            "kaicianflone/LoomNano",
            "https://github.com/kaicianflone/LoomNano"
          ]
        ],
        "related": "loom",
        "notes": [
          [
            "Editor's Note",
            "직접 돌려 본다면 자릿수는 고정하고 같은 숫자의 반복 횟수를 바꿔 보자. 일반 정렬 함수의 결과와 나란히 두면 어디에서 틀리는지 사람 눈으로도 확인할 수 있다. 제작자가 잰 시간은 해당 장비와 설정에서 나온 값이다."
          ]
        ],
        "bodyLabel": "제작자 측정과 독자 의견"
      },
      {
        "id": "local-voice",
        "section": "talk",
        "title": "Opensky, 음성과 화면을 내 PC에서 처리할 수 있을까",
        "tag": "해외 · Opensky 접근성 토론",
        "body": "접근성 분야에서 일하며 평소 음성 명령을 쓴다는 참여자는 외부 서비스에 의존하지 않는 구성을 원한다고 썼다. 답글에서는 Ollama와 Whisper 연결을 짚는 의견과 여러 처리 단계를 거치면 반응이 느릴 수 있다는 예상이 나왔다.",
        "sources": [
          [
            "Hacker News · Opensky",
            "https://news.ycombinator.com/item?id=50920909"
          ],
          [
            "saadkamal/opensky",
            "https://github.com/saadkamal/opensky"
          ],
          [
            "Opensky 로컬 실행 안내",
            "https://github.com/saadkamal/opensky/blob/HEAD/docs/local.md"
          ]
        ],
        "related": "opensky",
        "notes": [
          [
            "Editor's Note",
            "실제 지연 시간을 비교하려면 같은 화면에서 같은 버튼을 찾게 하고, 말이 끝난 때부터 버튼이 표시될 때까지 재면 된다. 음성 인식만 기기에서 하는 설정과 화면 분석까지 기기에서 하는 설정을 구분해 기록하자."
          ]
        ],
        "bodyLabel": "사용 환경에 대한 요구와 예상"
      },
      {
        "id": "learn-code",
        "section": "talk",
        "title": "AI가 코드를 쓰고 나면 내게 무엇이 남을까",
        "tag": "국내외 · GeekNews와 Hacker News",
        "body": "주니어 개발자가 AI로 일을 빨리 끝내도 작업 기록을 훑고 나면 배운 게 남지 않는다고 털어놨다. 해외 댓글에는 궁금한 개념을 직접 조작할 수 있는 설명 자료로 만들어 본다는 경험담이 달렸다. 국내 댓글에서는 문제를 정의하고 푸는 연습이 중요하다며 퍼즐을 권했다.",
        "sources": [
          [
            "Hacker News 원글·댓글",
            "https://news.ycombinator.com/item?id=50906074"
          ],
          [
            "GeekNews 국내 토론",
            "https://news.hada.io/topic?id=39063"
          ],
          [
            "mattpocock/skills",
            "https://github.com/mattpocock/skills"
          ]
        ],
        "related": "skills",
        "notes": [
          [
            "Editor's Note",
            "코드 리뷰 전에 실패할 입력을 하나 예상해 적어 두자. 다음 날 AI 없이 그 입력이 왜 실패했는지 설명해 보면, 어제 한 작업에서 이해한 부분과 다시 읽어야 할 부분이 나뉜다."
          ]
        ],
        "bodyLabel": "개발자 경험과 학습 제안"
      },
      {
        "id": "bench-talk",
        "section": "talk",
        "title": "코딩 모델 비교표의 캐시 적중률 100%를 어떻게 읽어야 할까",
        "tag": "해외 · Requesty 평가 토론",
        "body": "한 개발자는 여러 모델의 캐시 적중률이 100%로 표시된 점을 보고 계산 방식을 물었다. 다른 참여자는 자신이 관찰한 결과에서도 높은 수치가 나왔다며 반올림 가능성을 제기했다. 댓글만으로는 실제 집계 방식을 확인할 수 없다.",
        "sources": [
          [
            "Hacker News · 평가 방법 토론",
            "https://news.ycombinator.com/item?id=50922254"
          ],
          [
            "Requesty 평가 원문",
            "https://www.requesty.ai/blog/deepseek-v4-1-flash-1214-coding-benchmark"
          ],
          [
            "Requesty 순위표",
            "https://www.requesty.ai/coding-benchmark"
          ]
        ],
        "related": "requesty",
        "notes": [
          [
            "Editor's Note",
            "앞서 처리한 입력을 재사용하는 비율에 따라 비용이 달라진다. 모델을 고르기 전 같은 과제를 처음 실행할 때와 이어서 다시 실행할 때의 비용을 나눠 보면 내 작업에서 얼마나 절약되는지 알 수 있다."
          ]
        ],
        "bodyLabel": "수치 해석에 대한 이견"
      }
    ]
  },
  {
    "date": "2026-12-16",
    "edition": "아침판",
    "time": "08:00",
    "title": "구글 음악 AI Lyria 4,\n후렴이나 악기 하나만 골라 편집",
    "intro": "구글이 공개한 Lyria 4는 최대 5분 길이의 곡에서 원하는 구간이나 악기만 바꿀 수 있다. 보컬과 멜로디가 마음에 든다면 그대로 두고 드럼만 교체하는 식이다. 음악 제작자는 같은 녹음을 바탕으로 여러 편곡을 비교할 수 있다.",
    "introSources": [
      [
        "구글 딥마인드 · Lyria 4",
        "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/"
      ],
      [
        "Flow Music 사용 예시",
        "https://blog.google/innovation-and-ai/models-and-research/google-labs/introducing-lyria-4/"
      ]
    ],
    "followups": [
      "lyria-four",
      "decision-two",
      "openai-enterprise",
      "g20"
    ],
    "rail": [
      {
        "title": "AI 개발과 활용",
        "entries": [
          "diffusers-js",
          "kimi-copilot",
          "skydive"
        ]
      },
      {
        "title": "직접 써본 사람들",
        "entries": [
          "lyria-review",
          "hyperframes-review",
          "everyone-ai-review"
        ]
      },
      {
        "title": "국제 현안",
        "entries": [
          "prisoner-exchange",
          "americas-minerals",
          "us-vietnam"
        ]
      },
      {
        "title": "세계 경제",
        "entries": [
          "us-prices",
          "wall-street",
          "kospi"
        ]
      }
    ],
    "experiment": {
      "title": "드럼만 바꾸면 보컬은 그대로일까",
      "body": "직접 녹음한 짧은 기타 연주를 Flow Music에 넣고 보컬과 드럼을 추가한다. 이어서 드럼만 다른 리듬으로 바꿔 본다. 두 버전에서 보컬이 시작되는 시점과 기타의 박자가 얼마나 달라졌는지 비교하면 편집 범위를 확인할 수 있다.",
      "sequence": "기타 연주 업로드 → 드럼 교체 → 보컬과 기타 비교",
      "sources": [
        [
          "구글 딥마인드 · Lyria 4",
          "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/"
        ],
        [
          "Flow Music 사용 예시",
          "https://blog.google/innovation-and-ai/models-and-research/google-labs/introducing-lyria-4/"
        ]
      ]
    },
    "notes": {
      "git": "누적 스타는 12월 16일 07:19 KST에 GitHub 저장소에서 조회했다. 당일 증가는 같은 아침 GitHub Trending 일간의 ‘stars today’ 값이 확인된 6곳에만 표시했다. 나머지 4곳은 공개 프로젝트에 활용할 만한 도구다.",
      "talk": "국내외 공개 게시글과 댓글에서 고른 개별 경험과 의견이다. 사용 환경과 시점이 달라 전체 만족도나 오류 빈도를 추정할 수 없다."
    },
    "sectionSources": {
      "git": [
        [
          "GitHub Trending 일간",
          "https://github.com/trending?since=daily"
        ]
      ]
    },
    "footer": "한국시간 2026년 12월 16일 07:27 기준 · 직전 24시간의 공식 발표와 RSS, 네이버 뉴스, 국내외 보도를 대조했다. 최근 주요 출시와 관련 커뮤니티 후기도 포함했다. GitHub 수치는 별도 표기한 조회 시점 기준이며 프로젝트 적용과 실험은 제안이다. · 12월 17일 AI 기술을 중심으로 제목과 주요 기사 구성을 수정했다.",
    "entries": [
      {
        "id": "lyria-four",
        "section": "tech",
        "title": "Lyria 4, 곡 전체를 다시 만들지 않고 후렴과 악기를 고친다",
        "tag": "음악 · 서비스별 순차 공개",
        "body": "Google Flow Music에서는 흥얼거린 멜로디를 악기 소리로 바꾸거나 최대 5분짜리 곡에서 원하는 구간과 악기 트랙만 수정할 수 있다. 구글은 복잡한 박자 전환과 여러 소리가 겹친 짧은 구간의 편집은 아직 어렵다고 설명했다.",
        "sources": [
          [
            "DeepMind 발표",
            "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/"
          ],
          [
            "Flow Music 사용 예시",
            "https://blog.google/innovation-and-ai/models-and-research/google-labs/introducing-lyria-4/"
          ],
          [
            "Ultra 이용 조건",
            "https://support.google.com/googleone/answer/16286513"
          ]
        ],
        "notes": [
          [
            "어디서 써볼까",
            "Google AI Studio의 Music Playground는 연주 음원 업로드와 편집을 지원한다. Gemini 앱은 일부 Google AI Ultra 가입자부터 미리 볼 수 있고 편집은 추후 제공된다. Ultra에 포함된 Flow Music 월 3만 크레딧은 일반 Google AI 크레딧과 따로 계산한다."
          ]
        ],
        "related": "lyria-review"
      },
      {
        "id": "decision-two",
        "section": "tech",
        "title": "Gemini Decision 2, 녹음 하나로 여러 질문에 대한 확률을 계산한다",
        "tag": "분류 모델 · API 공개",
        "body": "텍스트·이미지·음성·영상·PDF에 미리 정한 질문과 선택지를 붙이면 각 보기의 확률을 돌려준다. 가령 녹음 하나에 말소리가 있는지, 배경 음악이 있는지를 함께 물을 수 있다. 같은 요청에 담긴 공통 자료는 한 번만 과금한다.",
        "sources": [
          [
            "Google 발표·요금",
            "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/"
          ]
        ],
        "notes": [
          [
            "체험과 비용",
            "Google AI Studio의 Decisions API Playground에 무료 실험 구간이 있다. 유료 요금은 입력 100만 토큰당 0.10달러이며 출력 요금은 없다. 모델명은 gemini-decision-2다. 먼저 정답을 아는 짧은 녹음으로 오분류를 확인해 보자."
          ]
        ]
      },
      {
        "id": "kimi-copilot",
        "section": "tech",
        "title": "Copilot에 Kimi K3.1 Pro 정식 추가, 기존 K3는 18일 지원 종료 예정",
        "tag": "코딩 · 사용량 기반 과금",
        "body": "여러 단계로 코드를 수정하는 공개 가중치 모델이다. 사용량 기반 결제를 쓰는 Pro·Pro+·Max·Business·Enterprise 계정에 순차 적용된다. VS Code나 Copilot CLI에서 고를 수 있고 기업용은 관리자가 먼저 허용해야 한다.",
        "sources": [
          [
            "GitHub 지원 범위",
            "https://blog.github.com/changelog/2026-12-15-kimi-k3-1-pro-is-now-available-in-github-copilot/"
          ],
          [
            "K3 종료 일정",
            "https://blog.github.com/changelog/2026-12-15-github-copilot-models-deprecated-on-december-14-2026/"
          ],
          [
            "Moonshot 모델 카드",
            "https://huggingface.co/moonshotai/Kimi-K3.1-Pro"
          ]
        ],
        "notes": [
          [
            "비용과 라이선스",
            "Moonshot의 토큰별 공시 단가에 따라 GitHub AI Credits가 차감된다. 기존 프리미엄 요청 방식의 연간 구독은 제외된다. 직접 내려받는 가중치에는 Kimi K3.1 Pro 전용 라이선스가 적용된다."
          ]
        ]
      },
      {
        "id": "diffusers-js",
        "section": "tech",
        "title": "Diffusers.js, 브라우저에서 내 GPU로 이미지·영상·음악을 만든다",
        "tag": "오픈소스 · Apache 2.0",
        "body": "허깅페이스가 웹브라우저에서 확산 모델을 실행하는 자바스크립트 라이브러리를 공개했다. WebGPU를 지원하는 기기에서는 추론 서버나 API 키 없이 생성할 수 있다. 처음 한 번은 모델 파일을 내려받아 저장해야 한다.",
        "sources": [
          [
            "지원 목록·예제",
            "https://huggingface.co/blog/diffusersjs"
          ],
          [
            "코드·라이선스",
            "https://github.com/huggingface/diffusers.js"
          ]
        ],
        "notes": [
          [
            "실행 환경",
            "개발팀은 Chrome이나 Edge를 권장한다. 음악 생성용 ACE-Step 1.5 XL Turbo의 기본 다운로드는 10.8GB다. 라이브러리는 Apache 2.0, 이 모델은 MIT이며 다른 모델을 선택하면 그 모델의 조건을 따로 확인해야 한다."
          ]
        ]
      },
      {
        "id": "chatgpt-dot",
        "section": "tech",
        "title": "ChatGPT Plus에서도 메일을 전달해 개인 비서에게 일을 맡긴다",
        "tag": "이메일 · 순차 배포",
        "body": "개인 비서인 닷(dot)이 전용 이메일 주소를 받는 기능이 Plus에 순차적으로 열린다. 받은편지함 전체를 연결하지 않고 견적서와 청구서만 전달해 금액 차이를 물을 수 있다. Plus·Pro·Business에서는 닷이 자기 주소로 상대에게 메일을 보내고 답을 모을 수도 있다.",
        "sources": [
          [
            "OpenAI 12월 15일 변경 기록",
            "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
          ]
        ],
        "notes": [
          [
            "발송 전 확인",
            "받는 사람과 보낼 내용을 이미 승인했다면 다시 묻지 않고 전송할 수 있다. 전달한 문서에서 비교표만 만들고 싶다면 요청 범위를 초안 작성까지로 정해 두자."
          ]
        ]
      },
      {
        "id": "flow-agent",
        "section": "tech",
        "title": "Google Flow, 장면 계획부터 내레이션과 음악까지 한 대화에서 편집",
        "tag": "영상 · 실험 단계",
        "body": "참고 이미지와 제작 의도를 주면 에이전트가 장면 목록을 짜고 영상 전환 시점에 맞춰 음성과 음악을 배치한다. 예를 들어 연구 소개 영상에서 설명이 길어진 장면만 골라 길이를 조정할 수 있다.",
        "sources": [
          [
            "Google Labs",
            "https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-agent-preview/"
          ]
        ],
        "notes": [
          [
            "이용 조건",
            "데스크톱 웹에서 만 18세 이상 Google AI Ultra 가입자 중 대상 계정에 순차 제공한다. 미리보기 기간에 기획과 코드 실행은 추가 요금이 없고 이미지·영상 생성에는 기존 Flow 크레딧이 든다."
          ]
        ]
      },
      {
        "id": "copilot",
        "section": "tech",
        "title": "Copilot이 앱을 실행하고 테스트 영상까지 남긴다",
        "tag": "개발 · 클라우드",
        "body": "GitHub Copilot이 클라우드에서 데스크톱 앱과 브라우저를 직접 조작하고, 실행 과정을 스크린샷이나 영상으로 남긴다. GitHub 앱과 VS Code, 웹, 모바일 등 클라우드 세션을 지원하는 곳에서 요청할 수 있다.",
        "notes": [
          [
            "포트폴리오 적용",
            "폭 390픽셀에서 프로젝트 상세 페이지를 열었다가 돌아올 때 목록 위치가 유지되는지 영상으로 확인해 보자. 클라우드에서 실행 중인 웹 앱을 내 기기로 열어보는 포트 전달 기능은 12월 중 순차 배포된다."
          ]
        ],
        "sources": [
          [
            "GitHub 발표",
            "https://blog.github.com/changelog/2026-12-15-github-copilot-computer-use-available-on-linux-and-in-the-cloud-select-an-option/"
          ],
          [
            "배포 범위",
            "https://blog.github.com/changelog/2026-12-15-new-ways-to-build-and-test-with-copilot-in-the-cloud/"
          ]
        ]
      },
      {
        "id": "pr-artifacts",
        "section": "tech",
        "title": "GitHub 코드 리뷰에 전후 비교 화면을 붙인다",
        "tag": "개발 · 공개 미리보기",
        "body": "Pull Request의 Artifacts 탭에서 특정 커밋에 연결된 HTML·Markdown 보고서를 열 수 있다. 화면 개편 전후를 같은 크기로 비교하기 좋다.",
        "notes": [
          [
            "써보는 법",
            "GitHub.com의 Feature Preview에서 Pull Request Artifacts를 활성화한다. 팀의 메모·결정·클릭 가능한 시안을 저장소 옆에 두는 Noodles는 초대받은 사용자에게 기술 미리보기로 제공된다."
          ]
        ],
        "sources": [
          [
            "Artifacts",
            "https://blog.github.com/changelog/2026-12-15-pull-request-artifacts-public-preview/"
          ],
          [
            "Noodles",
            "https://blog.github.com/changelog/2026-12-15-github-noodles-in-technical-preview/"
          ]
        ]
      },
      {
        "id": "phonon",
        "section": "tech",
        "title": "Phonon 영어 음성 모델 3종 공개, 가장 작은 파일은 11.5MB",
        "tag": "음성 · 비상업용",
        "body": "Gradium의 450만 매개변수 모델은 아홉 가지 목소리로 영어 문장을 읽는다. 8비트로 압축한 파일이 11.5MB다. 모델을 내려받은 뒤에는 네트워크 없이 기기에서 음성을 만들 수 있다.",
        "notes": [
          [
            "실험과 이용 조건",
            "공식 음성 샘플을 먼저 듣고, 같은 문장을 목소리별로 합성해 음성 딥페이크 탐지기의 판정이 바뀌는지 살펴보자. 가중치 다운로드에는 허깅페이스 계정 정보 공유 동의가 필요하다. 세 모델은 비상업용 CC BY-NC 4.0이고 실행 도구는 MIT 또는 Apache 2.0이다."
          ]
        ],
        "sources": [
          [
            "오디오·사용법",
            "https://huggingface.co/blog/phonon-small"
          ],
          [
            "모델 카드",
            "https://huggingface.co/gradium/phonon-4.5m-en-9voices"
          ]
        ]
      },
      {
        "id": "deepseek",
        "section": "tech",
        "title": "DeepSeek V4.1 Flash 1214, 여러 도구를 병렬로 호출",
        "tag": "모델 · MIT · 12월 14일",
        "body": "여러 도구를 병렬로 호출해 긴 작업에서 대기 시간을 줄이도록 개선했다. 웹·앱에서 써볼 수 있으며 API 모델명은 deepseek-flash로 유지된다. 공개 가중치의 라이선스는 MIT다.",
        "notes": [
          [
            "토큰 비용 계산",
            "캐시를 쓰지 않은 입력 10만 토큰과 출력 1만 토큰을 합하면 비혼잡 시간에 0.021달러, 혼잡 시간에 0.042달러다. 검색 도구 요금은 별도다. 평일 혼잡 시간은 한국시간 10~13시와 15~19시이며 중국 공휴일은 제외된다."
          ]
        ],
        "sources": [
          [
            "변경점",
            "https://api-docs.deepseek.com/news/news261214/"
          ],
          [
            "요금표",
            "https://api-docs.deepseek.com/quick_start/pricing/"
          ],
          [
            "모델 카드",
            "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214"
          ]
        ]
      },
      {
        "id": "gemini-agent",
        "section": "tech",
        "title": "Gemini Agent, 한국 등 4개국부터 무료로 순차 배포",
        "tag": "한국 순차 배포 · 무료",
        "body": "미국·캐나다·호주·한국에서 대상 계정에 무료로 배포 중이다. 안드로이드·iOS·웹·macOS·Windows에서 한 대화로 자료 조사와 후속 작업을 이어갈 수 있다.",
        "notes": [
          [
            "체험 경로",
            "Gemini의 Agent 탭에 공개 논문 두 편을 주고 평가 데이터와 단위를 나란히 정리해 달라고 해보자. 모바일 Gemini Live에서는 자료를 찾는 동안에도 대화를 이어갈 수 있다."
          ]
        ],
        "sources": [
          [
            "Google 발표",
            "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/"
          ],
          [
            "모바일 기능",
            "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-live-agent/"
          ]
        ]
      },
      {
        "id": "skydive",
        "section": "tech",
        "title": "Skydive, 말로 앱을 조작하고 중간에 방향을 바꾼다",
        "tag": "Mac 우선 · 유료",
        "body": "Mac용 ChatGPT가 말이나 글로 받은 지시에 따라 클릭할 위치를 짚어 주거나 앱을 직접 조작한다. 한국에서는 macOS 26 이상과 ChatGPT Pro 또는 Business의 Premium 좌석이 필요하다. Windows 버전은 아직 준비 중이다.",
        "notes": [
          [
            "체험 경로",
            "대상 Mac에서 ChatGPT 앱을 최신 버전으로 업데이트하고 왼쪽 하단 프로필 옆 Skydive를 선택한다. 앱 설정을 찾는 안내부터 시험할 수 있다."
          ]
        ],
        "sources": [
          [
            "OpenAI 발표",
            "https://openai.com/index/meet-skydive"
          ],
          [
            "대상·설정",
            "https://help.openai.com/ko-kr/articles/20001745-using-skydive-on-your-mac"
          ]
        ],
        "related": "skydive-review"
      },
      {
        "id": "hyperframes",
        "section": "git",
        "title": "heygen-com/hyperframes",
        "body": "HTML로 장면을 구성해 MP4로 출력한다. 12월 15일 공개한 v0.10.46은 화면 밖 영상의 디코더를 해제하고 대규모 출력 때 동시 파일 검사를 제한한다. SODA 시연을 여러 해상도로 내보낼 때 메모리 사용량을 비교해 보자.",
        "sources": [
          [
            "heygen-com/hyperframes",
            "https://github.com/heygen-com/hyperframes"
          ],
          [
            "v0.10.46",
            "https://github.com/heygen-com/hyperframes/releases/tag/v0.10.46"
          ],
          [
            "Trending 일간",
            "https://github.com/trending?since=daily"
          ]
        ],
        "stars": 106568,
        "growth": 3188,
        "related": "hyperframes-review",
        "tag": "영상 · Apache 2.0"
      },
      {
        "id": "context-mode",
        "section": "git",
        "title": "mksglu/context-mode",
        "body": "긴 도구 출력을 로컬 SQLite에 저장해 필요한 부분만 찾아 읽는다. v2.2.20은 프로젝트 정리 중 사용 중인 저장소를 보존하는 동작을 고쳤다. 음성 실험 로그에서 첫 오류와 그 직전 설정을 함께 찾아내는지 확인해 보자.",
        "sources": [
          [
            "mksglu/context-mode",
            "https://github.com/mksglu/context-mode"
          ],
          [
            "v2.2.20",
            "https://github.com/mksglu/context-mode/releases/tag/v2.2.20"
          ],
          [
            "Trending 일간",
            "https://github.com/trending?since=daily"
          ]
        ],
        "stars": 41117,
        "growth": 970,
        "tag": "개발 · 로그 검색"
      },
      {
        "id": "skills",
        "section": "git",
        "title": "mattpocock/skills",
        "body": "grill-me는 요구사항을 구체화하는 질문을 던진다. SODA 시연을 만들기 전에 화자가 제자리에서 고개를 돌릴 때 어떤 표시가 움직여야 하는지 질문 목록으로 정리해 볼 수 있다.",
        "sources": [
          [
            "mattpocock/skills",
            "https://github.com/mattpocock/skills"
          ],
          [
            "v1.3.2",
            "https://github.com/mattpocock/skills/releases/tag/v1.3.2"
          ],
          [
            "Trending 일간",
            "https://github.com/trending?since=daily"
          ]
        ],
        "stars": 348185,
        "growth": 904,
        "tag": "설계 · MIT"
      },
      {
        "id": "hermes-agent",
        "section": "git",
        "title": "NousResearch/hermes-agent",
        "body": "지난 대화를 검색하고 반복 작업의 절차를 기억한다. 논문별로 평가 단위를 기록한 뒤, 다음 대화에서 서로 다른 논문의 단위를 뒤섞지 않고 불러오는지 살펴보자. 15일 빌드는 시험 배포판이다.",
        "sources": [
          [
            "NousResearch/hermes-agent",
            "https://github.com/NousResearch/hermes-agent"
          ],
          [
            "12월 15일 시험판",
            "https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261215T065603Z-v1.0.4"
          ],
          [
            "Trending 일간",
            "https://github.com/trending?since=daily"
          ]
        ],
        "stars": 272965,
        "growth": 671,
        "tag": "개인 에이전트"
      },
      {
        "id": "superpowers",
        "section": "git",
        "title": "obra/superpowers",
        "body": "기능 구상부터 계획과 테스트까지 이어 주는 개발 도구 모음이다. v7.1.0에서는 작은 변경을 대화에서 바로 승인할 수 있다. 포트폴리오의 뒤로 가기 동작 한 가지만 고칠 때 절차가 얼마나 짧아지는지 비교해 보자.",
        "sources": [
          [
            "obra/superpowers",
            "https://github.com/obra/superpowers"
          ],
          [
            "v7.1.0",
            "https://github.com/obra/superpowers/releases/tag/v7.1.0"
          ],
          [
            "Trending 일간",
            "https://github.com/trending?since=daily"
          ]
        ],
        "stars": 338462,
        "growth": 589,
        "tag": "개발 절차 · MIT"
      },
      {
        "id": "plugins",
        "section": "git",
        "title": "openai/plugins",
        "body": "스킬과 외부 도구 연결 설정을 한 플러그인에 넣는 Codex 예제 모음이다. 논문 표의 숫자와 소개 페이지의 수치를 대조하는 작업에 필요한 기능만 추려 보는 데 참고할 수 있다.",
        "sources": [
          [
            "openai/plugins",
            "https://github.com/openai/plugins"
          ],
          [
            "Trending 일간",
            "https://github.com/trending?since=daily"
          ]
        ],
        "stars": 9133,
        "growth": 232,
        "tag": "Codex · 플러그인"
      },
      {
        "id": "gut",
        "section": "git",
        "title": "bitwes/Gut",
        "body": "Godot용 단위 테스트 도구다. 방향 표시를 Godot으로 구현한다면 359도에서 1도로 넘어갈 때 각도 차이를 2도로 계산하는지 검사해 보자. Godot 4.7에는 GUT 9.7.1, 4.6에는 9.6.1이 대응한다.",
        "sources": [
          [
            "bitwes/Gut",
            "https://github.com/bitwes/Gut"
          ],
          [
            "v9.7.1",
            "https://github.com/bitwes/Gut/releases/tag/v9.7.1"
          ]
        ],
        "stars": 2814,
        "tag": "Godot · MIT"
      },
      {
        "id": "nativescreen",
        "section": "git",
        "title": "maitrungduc1410/NativeScreen",
        "body": "Windows 10·11 x64와 macOS에서 화면을 녹화하고 커서 움직임을 다듬을 수 있다. SODA 시연은 자동 확대를 켰을 때 마이크 위치가 화면 밖으로 잘리지 않는지 먼저 확인하자.",
        "sources": [
          [
            "maitrungduc1410/NativeScreen",
            "https://github.com/maitrungduc1410/NativeScreen"
          ],
          [
            "v1.0.14",
            "https://github.com/maitrungduc1410/NativeScreen/releases/tag/v1.0.14"
          ]
        ],
        "stars": 46,
        "tag": "화면 녹화 · MIT"
      },
      {
        "id": "graphify",
        "section": "git",
        "title": "Graphify-Labs/graphify",
        "body": "코드와 설명 자료의 관계를 그래프로 보여준다. v0.9.130은 파이썬에서 반복 호출을 추출하는 방식 등을 고쳤다. 음성 전처리 함수에서 평가 지표 계산까지 연결이 실제 실행 순서와 일치하는지 대조해 보자.",
        "sources": [
          [
            "Graphify-Labs/graphify",
            "https://github.com/Graphify-Labs/graphify"
          ],
          [
            "v0.9.130",
            "https://github.com/Graphify-Labs/graphify/releases/tag/v0.9.130"
          ]
        ],
        "stars": 161368,
        "tag": "문서 분석 · Apache 2.0"
      },
      {
        "id": "qalt",
        "section": "git",
        "title": "kea9997/QALT",
        "body": "대형 모델을 GPU 메모리·RAM·SSD에 나눠 올린다. 개발팀이 DeepSeek V4.1 Flash 1214에 사용한 장비는 GPU 메모리 24GB, RAM 64GB, NVMe 드라이브 2개다. 공개된 가속용 파일과 모델 본체는 따로 받아야 한다.",
        "sources": [
          [
            "kea9997/QALT",
            "https://github.com/kea9997/QALT"
          ],
          [
            "1214 가속 파일",
            "https://github.com/kea9997/QALT/releases/tag/assets-1214-v1.0.0"
          ]
        ],
        "stars": 5,
        "tag": "로컬 추론 · MIT"
      },
      {
        "id": "everyone-ai",
        "section": "kr-ai",
        "title": "‘모두의 AI’ 첫날 오전 오류, 오후에 3사 모두 정상화",
        "tag": "공공 서비스 · 15일 출시",
        "body": "15일 오전 10시 개통 직후 이음큐브는 답변 생성, 톡톡박사는 검색, 에이닷올은 접속과 응답에 차질을 빚었다. 세 서비스는 오후에 정상화됐다. 중앙일보 기자는 톡톡박사에서 주민등록등본을 발급받았고, 한국경제는 개통 직후 같은 서비스에서 경제 뉴스 검색이 실패한 사례를 전했다.",
        "notes": [
          [
            "대화는 얼마나 남을까",
            "16일 연합뉴스가 비교한 일반 대화 보관 기간은 에이닷올 180일, 이음큐브 12개월, 톡톡박사 최대 1년이다. 모델 학습에 동의한 자료에는 별도 기간이 적용된다."
          ]
        ],
        "sources": [
          [
            "정부 안내",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148977912"
          ],
          [
            "복구 경과",
            "https://www.yna.co.kr/view/AKR20261215072252017"
          ],
          [
            "중앙일보 체험",
            "https://www.joongang.co.kr/article/25487782"
          ],
          [
            "한국경제 체험",
            "https://www.hankyung.com/article/2026121519121"
          ],
          [
            "연합뉴스 약관 비교",
            "https://www.yna.co.kr/view/AKR20261215160800017"
          ]
        ],
        "related": "everyone-ai-review"
      },
      {
        "id": "meta-muse",
        "section": "kr-ai",
        "title": "메타 뮤즈, 카카오페이 결제 연동 예고",
        "tag": "제휴 발표",
        "body": "메타가 15일 카카오페이와 제휴를 발표했다. 수일 안에 뮤즈 앱의 지갑에 카카오페이를 연결할 수 있게 할 계획이다. 예산에 맞춰 상품을 찾는 일은 AI가 맡고, 주문 내역 확인과 결제 승인·인증은 이용자가 직접 한다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261215175400017"
          ],
          [
            "벤처스퀘어",
            "https://www.venturesquare.net/1137399/"
          ]
        ]
      },
      {
        "id": "chatgpt-work",
        "section": "global-ai",
        "title": "ChatGPT, 대화와 업무 탭 통합…Codex와 사용량 한도 공유",
        "tag": "제품 정책 · 한국 포함",
        "body": "OpenAI가 14일 일반 대화에서 파일 편집과 웹 작업까지 이어서 맡길 수 있도록 Chat과 Work 탭을 합치기 시작했다. 한국을 포함해 Plus·Pro·Business 이용자의 웹·모바일·데스크톱에 순차 적용한다.",
        "sources": [
          [
            "OpenAI 12월 14일 변경 기록",
            "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
          ],
          [
            "이데일리",
            "https://www.edaily.co.kr/News/Read?newsId=01226726645679176&mediaCodeNo=257"
          ]
        ],
        "notes": [
          [
            "사용량 확인",
            "ChatGPT와 Codex가 한도를 공유하므로 코딩 작업이 길었다면 설정의 사용량 메뉴에서 남은 양과 초기화 시간을 확인할 수 있다. 한도에 도달해도 Instant의 텍스트 대화는 계속 이용할 수 있다."
          ]
        ],
        "related": "chatgpt-dot"
      },
      {
        "id": "culture-seeds",
        "section": "global-ai",
        "title": "번역으로 놓치기 쉬운 문화 차이, 현지 연구자가 AI 평가에 반영한다",
        "tag": "Google.org · 연구 지원",
        "body": "Google.org가 아프리카·아시아태평양·중남미의 10개 기관이 참여하는 CultureSEEDS에 100만 달러를 지원한다. 현지 전문가가 몸짓의 의미나 존댓말을 쓰는 상황처럼 번역에서 놓치기 쉬운 사례를 모으면 AI가 평가 문항으로 바꾸고 해당 언어 연구자가 검토한다.",
        "sources": [
          [
            "Google.org 발표",
            "https://blog.google/company-news/outreach-and-initiatives/google-org/cultureseeds/"
          ]
        ],
        "notes": [
          [
            "평가 예시",
            "한국어 비서라면 친구에게 보낼 약속 변경 문자와 처음 만나는 거래처에 보낼 안내문을 구분하는지도 시험해 볼 수 있다."
          ]
        ]
      },
      {
        "id": "openai-enterprise",
        "section": "global-ai",
        "title": "기업용 ChatGPT 사용량, 상위권과 중간 그룹 격차가 8.1배로",
        "tag": "기업 · OpenAI",
        "body": "OpenAI는 ChatGPT Enterprise 고객사를 활성 사용자 한 명당 월간 출력 토큰 수로 나눴다. 상위 10% 기업과 중간 그룹인 45~55백분위 기업 사이의 격차는 2026년 5월 4.9배에서 11월 8.1배로 커졌다.",
        "notes": [
          [
            "어떻게 읽을까",
            "긴 보고서를 여러 번 고쳐도 출력량은 늘어난다. 같은 작업에서 누락 건수와 사람이 검토하는 데 든 시간을 함께 재야 실제 효과를 알 수 있다."
          ]
        ],
        "sources": [
          [
            "OpenAI 보고서",
            "https://openai.com/index/enterprise-ai-in-2027"
          ]
        ]
      },
      {
        "id": "anthropic",
        "section": "global-ai",
        "title": "Claude로 영상과 게임을 만드는 대화 비중이 늘었다",
        "tag": "창작 · Anthropic",
        "body": "앤트로픽 경제지수 보고서에 따르면 Opus 5.5 공개 이후 영상·애니메이션·게임이 주된 결과물인 대화의 비중이 높아졌다. 연구진은 대규모 제작에서 예산 조율과 시사회 같은 단계가 오래 걸리면 일부 작업을 자동화해도 전체 일정이 크게 줄지 않을 수 있다고 설명했다.",
        "sources": [
          [
            "경제지수 보고서",
            "https://www.anthropic.com/research/economic-index-december-2026-report"
          ]
        ]
      },
      {
        "id": "science",
        "section": "global-ai",
        "title": "AI를 쓰는 과학자들이 보고한 절약 시간은 주당 평균 8시간",
        "tag": "과학 · Google·MIT",
        "body": "구글·딥마인드·MIT FutureTech 연구진이 과학자 1,600여 명에게 설문하고 과학 분야 AI 상호작용 100만 건 이상을 분석했다. AI 사용자의 주당 평균 절약 시간은 설문에서 나온 수치다. 약 3분의 2는 전에는 시도하기 어려웠던 질문을 연구할 수 있게 됐다고 답했다.",
        "sources": [
          [
            "연구 요약",
            "https://blog.google/innovation-and-ai/technology/ai/ai-science-research-december-2026/"
          ]
        ]
      },
      {
        "id": "gangwon-snow",
        "section": "dom",
        "title": "전국 대부분 지역에 비…강원 북부 산지엔 15㎝ 이상 더 쌓이는 곳도",
        "tag": "날씨 · 16~17일",
        "body": "16~17일 수도권에 5~20㎜, 제주에 10~60㎜의 비가 예상된다. 강원 산지에는 3~10㎝, 북부 산지 일부에는 15㎝ 이상 눈이 더 쌓일 전망이다. 13~15일 향로봉 누적 적설량은 이미 76.8㎝다. 기상청은 도로 살얼음에 주의를 당부했다.",
        "sources": [
          [
            "한겨레 전국 예보",
            "https://www.hani.co.kr/arti/science/science_general/1292206.html"
          ],
          [
            "연합뉴스 강원 예보",
            "https://www.yna.co.kr/view/AKR20261216012000062"
          ],
          [
            "세계일보",
            "https://www.segye.com/newsView/20261216502731"
          ]
        ]
      },
      {
        "id": "korea-china",
        "section": "dom",
        "title": "한중 정상, 한반도 평화와 수교 35주년 교류 논의",
        "tag": "외교 · 마이애미",
        "body": "이재명 대통령과 시진핑 중국 국가주석이 현지 15일 G20 회의장에서 약 16분간 따로 만났다. 이 대통령은 한반도 평화를 위한 중국의 역할을 요청했고 시 주석은 긴밀히 협력하겠다고 답했다. 두 정상은 내년 수교 35주년에 맞춰 교류를 넓히자는 데 뜻을 모았다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261216008751001"
          ],
          [
            "부산일보",
            "https://www.busan.com/view/busan/view.php?code=2026121607112291573"
          ]
        ]
      },
      {
        "id": "kospi",
        "section": "dom",
        "title": "코스피 5,010.04로 마감, 원·달러 환율은 22.1원 상승",
        "tag": "15일 서울 시장",
        "body": "15일 코스피는 전 거래일보다 2.36% 내렸다. 외국인이 약 2조 8천억 원어치를 순매도했다. 오후 3시 30분 원·달러 환율은 1,344.4원이었다. 100달러짜리 구독료를 이 시점의 환율로 환산하면 전 거래일보다 2,210원 비싸다. 실제 청구액은 결제 환율과 수수료에 따라 달라진다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261215148500002"
          ]
        ],
        "related": "currency-discussion"
      },
      {
        "id": "courts",
        "section": "dom",
        "title": "조희대 대법원장 탄핵소추, 서울회생법원 판사들과 민주당 입장 갈려",
        "tag": "사법",
        "body": "국회가 10일 탄핵소추안을 의결한 뒤 15일 서울회생법원 판사들은 재판 진행이나 결과를 이유로 법관을 탄핵하면 재판 독립이 훼손될 수 있다고 밝혔다. 같은 날 더불어민주당은 외신 설명회를 열어 소추가 정당하다고 주장했다. 파면 여부는 헌법재판소가 판단한다.",
        "sources": [
          [
            "법원 입장",
            "https://www.yna.co.kr/view/AKR20261215158700004"
          ],
          [
            "여당 입장",
            "https://www.yna.co.kr/view/AKR20261215095351001"
          ]
        ]
      },
      {
        "id": "payments",
        "section": "dom",
        "title": "납품대금 지급 기한을 60일에서 30일로 줄이는 방안 논의",
        "tag": "중소기업",
        "body": "더불어민주당과 중소벤처기업부가 15일 납품대금 지급 기한을 업종 전반에 걸쳐 줄이는 방향으로 의견을 모았다. 법 개정이 이뤄지면 납품업체가 원재료비와 인건비를 먼저 낸 뒤 대금을 기다리는 기간이 짧아진다. 아직 시행일은 정해지지 않았다.",
        "sources": [
          [
            "국민일보",
            "https://www.kmib.co.kr/article/20261215501986"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261215058551001"
          ]
        ]
      },
      {
        "id": "youth",
        "section": "dom",
        "title": "청년 일경험 사업 우수 지자체에 43억 원 지원",
        "tag": "청년 일자리",
        "body": "행정안전부가 미취업 청년에게 마을기업과 협동조합 등에서 5개월 동안 일할 기회를 제공한 지자체에 특별교부세를 준다. 사업 성과 우수 지역에 39억 원, 청년과 기업을 잘 연결한 지역에 4억 원을 배정했다. 경북 안동에선 한옥 숙소를 홍보한 청년 두 명이 운영 조합에 채용됐다.",
        "sources": [
          [
            "행정안전부",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148978002"
          ]
        ]
      },
      {
        "id": "airline",
        "section": "dom",
        "title": "청주~제주 좌석 공급 의무 위반, 진에어에 이행강제금 약 107억 원",
        "tag": "항공",
        "body": "대한항공과 아시아나항공의 결합 승인 조건에 따라 계열 항공사도 청주~제주 노선에서 2019년 같은 기간 좌석의 90% 이상을 공급해야 한다. 공정위는 진에어가 이 조건을 어겼다고 판단했다. 진에어는 내년 1월 15일까지 납부할 예정이며 법적 대응도 검토 중이라고 밝혔다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261215174600003"
          ],
          [
            "아시아경제",
            "https://view.asiae.co.kr/article/2026121519300865917"
          ]
        ]
      },
      {
        "id": "g20",
        "section": "world",
        "title": "G20 도럴 선언, AI 정책은 각국이 정하고 핵심 광물 공급처는 다변화",
        "tag": "정상회의 폐막 · 미국",
        "body": "15일 공개된 도럴 선언은 AI를 비롯한 신기술의 규칙을 각국이 정하고, 정책 사례와 기술 역량은 자발적으로 나누자는 원칙을 담았다. 에너지와 디지털 인프라에 필요한 핵심 광물은 채굴부터 가공까지 공급망을 다변화하기로 했다.",
        "sources": [
          [
            "백악관 선언문",
            "https://www.whitehouse.gov/presidential-actions/2026/12/doral-declaration/"
          ],
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261216010500071"
          ],
          [
            "CBS",
            "https://www.nocutnews.co.kr/news/6622402"
          ],
          [
            "AP · 폐막 회견",
            "https://apnews.com/article/352bf4ae9f84a5f7ffdd1d71f727cd84"
          ],
          [
            "뉴스핌 · 미중 회담 의제",
            "https://www.newspim.com/news/view/20261216000061"
          ]
        ],
        "notes": [
          [
            "해외 서비스에 미칠 영향",
            "같은 AI 기능을 여러 나라에 출시할 때 기업은 여전히 시장별 규정을 확인해야 한다. 선언은 기존 제도로 다루기 어려운 새 문제에 규제를 집중하자는 방향도 제시했다."
          ],
          [
            "미중 회담 의제",
            "트럼프 미국 대통령은 폐막 기자회견에서 시진핑 중국 국가주석과 AI 안전장치를 논의할 수 있다고 밝혔다. 양국의 구체적인 합의 내용은 아직 발표되지 않았다."
          ],
          [
            "기후변화 문구 빠져",
            "선언문은 기후변화를 직접 언급하지 않았다. CBS는 브라질이 기후변화와 노동권 관련 이견으로 서명하지 않았다고 보도했다."
          ]
        ]
      },
      {
        "id": "prisoner-exchange",
        "section": "world",
        "title": "러시아·우크라이나, 첫날 포로 500명씩 교환",
        "tag": "유럽",
        "body": "러시아와 우크라이나가 15일 벨라루스 국경에서 포로 500명씩 총 1,000명을 돌려보냈다. 젤렌스키 우크라이나 대통령은 이번 교환이 첫 단계이며 16일 두 번째 교환을 예상한다고 밝혔다.",
        "sources": [
          [
            "우크라이나 대통령실",
            "https://www.president.gov.ua/en/news/zavtra-ochikuyemo-na-drugij-etap-obminu-zvernennya-prezident-107837"
          ],
          [
            "로이터 · 교환 현장",
            "https://ca.marketscreener.com/news/ukraine-russia-exchange-500-prisoners-each-in-belarus-as-part-of-two-day-swap-ce7850dfda8bf127"
          ],
          [
            "BBC 현장 보도",
            "https://www.bbc.co.uk/news/articles/cm4gn138dl9wo"
          ]
        ]
      },
      {
        "id": "americas-minerals",
        "section": "world",
        "title": "캐나다·브라질·멕시코, 핵심 광물 채굴부터 가공까지 협력",
        "tag": "미주 3국 · 공급망 협력",
        "body": "세 나라 정상은 15일 미국 도럴에서 핵심 광물 공급망을 함께 구축하기로 했다. 광물을 캐는 나라에서 가공과 제조까지 맡아 수익과 기술을 더 많이 남기자는 취지다. 광산 복구와 자원 재활용 기술도 공유한다.",
        "sources": [
          [
            "3국 정상 공동성명",
            "https://www.pm.gc.ca/en/news/statements/2026/12/15/statement-prime-minister-carney-president-lula-and-president-sheinbaum"
          ],
          [
            "로이터",
            "https://www.investing.com/news/world-news/trump-xi-take-centre-stage-at-g20-as-trade-truce-nears-expiry-5086557"
          ]
        ],
        "related": "g20"
      },
      {
        "id": "us-vietnam",
        "section": "world",
        "title": "미국·베트남, 무역협정 주요 협상 마무리",
        "tag": "통상",
        "body": "양국은 현지 14일 공동성명에서 협상에 실질적인 합의를 이뤘다고 밝혔다. 협정의 정식 서명과 발효를 위한 국내 절차가 남아 있어, 기업이 확인할 다음 정보는 품목별 조건과 실제 적용일이다.",
        "sources": [
          [
            "공동성명",
            "https://www.whitehouse.gov/briefings-statements/2026/12/joint-statement-on-an-agreement-between-the-united-states-of-america-and-the-socialist-republic-of-viet-nam-on-reciprocal-fair-and-balanced-trade/"
          ]
        ]
      },
      {
        "id": "us-prices",
        "section": "world",
        "title": "미국 11월 생산자물가 0.1% 하락, 서비스는 0.5% 올라",
        "tag": "미국 물가",
        "body": "미 노동통계국에 따르면 11월 최종수요 생산자물가는 전월보다 0.1% 내렸다. 휘발유가 15.6% 떨어지면서 상품 가격은 1.4% 하락했지만 서비스 가격은 0.5% 상승했다. 1년 전과 비교하면 전체 지수는 여전히 5.7% 높다.",
        "sources": [
          [
            "미 노동통계국 최신 월보",
            "https://www.bls.gov/news.release/ppi.htm"
          ],
          [
            "연합뉴스 · 11월 통계",
            "https://www.yna.co.kr/view/AKR20261215188951072"
          ]
        ],
        "related": "wall-street"
      },
      {
        "id": "wall-street",
        "section": "world",
        "title": "뉴욕증시 동반 하락, 다우는 올해 상승분 반납",
        "tag": "미국 · 15일 종가",
        "body": "다우지수는 전 거래일보다 1.62% 내린 47,713.51, S&P 500은 1.30% 내린 6,893.46으로 마쳤다. 나스닥은 0.87% 하락한 23,106.43이었다. AI 투자로 수익을 얼마나 낼 수 있을지에 대한 의문과 추가 금리 인상 우려가 겹쳤다.",
        "sources": [
          [
            "AP 종가 집계",
            "https://apnews.com/article/37b550b57015b933455a6c8c7a94d4cc"
          ],
          [
            "연합뉴스 뉴욕 마감",
            "https://www.yna.co.kr/view/AKR20261216011251072"
          ],
          [
            "뉴욕 연은 총재 발언",
            "https://www.yna.co.kr/view/AKR20261216007300072"
          ]
        ],
        "related": "us-prices"
      },
      {
        "id": "lyria-review",
        "section": "talk",
        "title": "Lyria 4를 써보니 음질은 깨끗해졌는데, 박자는 어땠을까",
        "tag": "해외 · 음악 제작 후기",
        "body": "레딧의 한 이용자는 이전 버전에서 자주 들리던 잡음이 줄었지만 자동 작사 때 행 길이가 들쭉날쭉해 리듬이 어색했다고 썼다. 다른 취미 음악가는 변박을 주문해도 익숙한 4분의 4박자가 나왔다고 보고했다.",
        "sources": [
          [
            "Reddit · r/Bard 댓글",
            "https://www.reddit.com/r/Bard/comments/1yln6uy/lyria_4_evolving_music_generation_into/"
          ],
          [
            "Google이 밝힌 한계",
            "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/"
          ]
        ],
        "notes": [
          [
            "Editor's Note",
            "같은 멜로디에서 악기만 바꾸는 작업과 박자를 바꾸는 작업을 나눠 들어보자. 음질이 좋아졌는지, 지시한 부분만 바뀌었는지를 각각 판단할 수 있다."
          ]
        ],
        "related": "lyria-four",
        "bodyLabel": "직접 사용 후기"
      },
      {
        "id": "hyperframes-review",
        "section": "talk",
        "title": "HyperFrames, 날짜만 바꿔 24편 제작…복잡한 장면에서는 렌더링 오류도",
        "tag": "GitHub · 제작 후기",
        "body": "한 제작팀은 HTML 파일 하나에서 날짜 숫자만 바꿔 영상 도입부 24개를 만들었다. 다른 편집자는 수정 과정이 느리고 토큰이 많이 든다고 했다. 15일 GitHub에서는 특정 캔버스 장면을 불러올 때 같은 시점을 반복해서 그리다가 출력에 실패하는 문제를 개발팀이 확인했다.",
        "notes": [
          [
            "Editor's Note",
            "반복 제작의 이점은 두 번째 영상부터 측정할 수 있다. 같은 틀에서 자막만 바꿨을 때와 3D 장면까지 바꿨을 때의 수정 시간과 출력 성공 여부를 따로 기록해 보자."
          ]
        ],
        "sources": [
          [
            "Reddit · 24편 제작",
            "https://www.reddit.com/r/heygen/comments/1ygr7d2/i_am_rendering_24_advent_calendar_videos_with/"
          ],
          [
            "편집 후기",
            "https://www.reddit.com/r/heygen/comments/1ykc3pz/this_dang_hyperframes_app_is_driving_me_nuts_any/"
          ],
          [
            "GitHub 재현 기록",
            "https://github.com/heygen-com/hyperframes/issues/10287"
          ],
          [
            "개발팀 답변",
            "https://github.com/heygen-com/hyperframes/issues/10287#issuecomment-7732456570"
          ]
        ],
        "related": "hyperframes",
        "bodyLabel": "직접 제작 후기"
      },
      {
        "id": "everyone-ai-review",
        "section": "talk",
        "title": "‘모두의 AI’ 웹에서 코드는 받았지만 요청한 파일은 없었다",
        "tag": "국내 AI · 실사용",
        "body": "15일 세 서비스를 웹에서 비교한 클리앙 이용자는 이음큐브가 계산과 검산은 정확히 했지만 프로그램을 만들 때 소스 코드만 제시하고 요청한 실행 파일과 압축 파일은 주지 못했다고 썼다. 다른 이용자는 에이닷올과 짧게 대화한 뒤 몇 분간 답이 없었다고 했다.",
        "notes": [
          [
            "Editor's Note",
            "첫 사례는 요청한 파일까지 완성했는지, 두 번째는 대화를 이어갈 수 있었는지에 관한 경험이다. 접속 지연은 15일 오후 정상화 보도가 나오기 전의 상황이다."
          ]
        ],
        "sources": [
          [
            "클리앙 · 웹 3종 비교",
            "https://www.clien.net/service/board/park/19308554"
          ],
          [
            "클리앙 · 접속 경험",
            "https://www.clien.net/service/board/park/19308463"
          ],
          [
            "정상화 보도",
            "https://www.yna.co.kr/view/AKR20261215072252017"
          ]
        ],
        "related": "everyone-ai",
        "bodyLabel": "직접 사용 후기"
      },
      {
        "id": "skydive-review",
        "section": "talk",
        "title": "Skydive, 빠른 화면 이동과 실제 발송은 별개의 문제",
        "tag": "해외 AI · 실사용",
        "body": "Chrome을 열어 Reddit 글쓰기 화면까지 이동하는 속도에 만족한 사용자가 있었다. 다른 사용자는 탭 전환은 빨랐지만 고객에게 보내려던 문자가 전송되지 않았다고 보고했다.",
        "notes": [
          [
            "Editor's Note",
            "체험할 때는 앱을 찾아가는 시간과 실제 작업 완료율을 따로 보자. 메시지 발송이라면 보낸 내역에 남았는지가 기준이다."
          ]
        ],
        "sources": [
          [
            "Reddit · 화면 조작",
            "https://www.reddit.com/r/ChatGPT/comments/1yl10bz/im_pretty_blown_away_by_skydive_in_chatgpt/"
          ],
          [
            "전송 경험",
            "https://www.reddit.com/r/ChatGPT/comments/1yl6mb1/questions_about_skydive/"
          ]
        ],
        "related": "skydive",
        "bodyLabel": "직접 사용 후기"
      },
      {
        "id": "currency-discussion",
        "section": "talk",
        "title": "같은 환율 상승에도 해외 주식 보유자와 매수자의 반응이 달랐다",
        "tag": "국내 경제 · 투자자 반응",
        "body": "15일 저녁 에펨코리아 게시판에서 한 이용자는 나스닥과 S&P 500이 내렸는데도 자신의 개인종합자산관리계좌(ISA) 수익률은 플러스로 돌아섰다고 썼다. 다른 이용자는 새로 매수하기에 가격 부담이 커졌다고 했다.",
        "notes": [
          [
            "Editor's Note",
            "달러 가격이 같아도 원화로 환산한 금액은 환율에 따라 달라진다. 각 댓글만으로는 계좌의 보유 종목이나 환율이 수익률에 기여한 정도를 알 수 없다."
          ]
        ],
        "sources": [
          [
            "에펨코리아 · 환율 토론",
            "https://www.fmkorea.com/10660272827"
          ],
          [
            "연합뉴스 · 환율",
            "https://www.yna.co.kr/view/AKR20261215148500002"
          ]
        ],
        "related": "kospi",
        "bodyLabel": "투자자 체감"
      },
      {
        "id": "tesla-review",
        "section": "talk",
        "title": "EU 승인 소식 뒤에 나온 질문은 “내 차에는 언제?”",
        "tag": "세계 · 차주 반응",
        "body": "레딧의 한 이용자는 연말 이동 때 주행 보조 기능을 쓰고 싶다고 기대했다. 다른 게시판에서는 아직 이용할 수 없다는 앱 안내가 무슨 뜻인지 묻는 글이 올라왔다.",
        "notes": [
          [
            "Editor's Note",
            "RDW가 확인한 날짜는 EU 전역에서 사용이 승인된 12월 15일이다. 개별 차량에서 기능이 켜지는 날짜까지 정한 공지는 아니다."
          ]
        ],
        "sources": [
          [
            "Reddit · 연말 이용 기대",
            "https://www.reddit.com/r/teslamotors/comments/1ylgekq/teslas_assisted_driving_system_wins_euwide/"
          ],
          [
            "앱 표시 질문",
            "https://www.reddit.com/r/TeslaEurope/comments/1yld6wo/eu_countries_have_voted_to_approve_assisted/"
          ],
          [
            "RDW 공식 확인",
            "https://www.rdw.nl/en/news/2026/rdw-explanation-of-european-type-approval-for-tesla-assisted-driving"
          ]
        ],
        "related": "tesla",
        "bodyLabel": "기대와 앱 표시 확인"
      },
      {
        "id": "tesla",
        "section": "world",
        "title": "테슬라 주행 보조 시스템, 15일부터 EU 전역에서 사용 승인",
        "tag": "모빌리티",
        "body": "네덜란드 차량 당국 RDW는 유럽연합 집행위원회 결정으로 테슬라 주행 보조 시스템(TAD)의 승인 범위가 EU 전역으로 넓어졌다고 밝혔다. 운전자가 계속 도로를 살피고 필요할 때 즉시 운전을 넘겨받아야 한다. 차량별 배포 시점은 다를 수 있다.",
        "sources": [
          [
            "RDW 설명",
            "https://www.rdw.nl/en/news/2026/rdw-explanation-of-european-type-approval-for-tesla-assisted-driving"
          ],
          [
            "BBC",
            "https://www.bbc.co.uk/news/articles/cmd61d5d6dvxo"
          ]
        ],
        "related": "tesla-review"
      }
    ]
  },
  {
    "date": "2026-12-15",
    "edition": "저녁판 시안",
    "title": "Gemini Agent 한국 출시, Skydive는 맥에서 시작",
    "intro": "지금 쓰는 Windows PC에서 먼저 확인할 곳은 Gemini의 Agent 탭입니다. 화면을 보며 앱을 직접 조작하는 Skydive는 맥부터 배포합니다.",
    "experiment": {
      "title": "공개 채용 공고 3개 비교",
      "body": "Gemini에 공개 채용 공고 3개를 주고 “필수 역량과 우대 역량을 나눠 표로 정리하고, 각 칸에 근거 문장을 붙여줘. 기재되지 않은 내용은 비워 둬”라고 요청해 보세요. 원문과 대조해 필수·우대를 뒤바꾼 항목 수로 성능을 판단할 수 있습니다.",
      "sources": []
    },
    "footer": "발표 시각은 OpenAI와 Google 공식 피드의 게시 시각입니다. 스타는 12월 15일 확인한 누적 수이며, 실험은 적용 제안입니다.",
    "sources": [
      [
        "OpenAI",
        "https://openai.com/news/rss.xml"
      ],
      [
        "Google",
        "https://blog.google/rss/"
      ]
    ],
    "entries": [
      {
        "id": "skydive",
        "section": "tech",
        "title": "OpenAI Skydive",
        "tag": "03:00 · Windows 지원 예정",
        "body": "말이나 글로 요청하면 화면에서 클릭할 곳을 짚거나 직접 앱을 조작합니다. 작업 도중에 말을 걸어 방향을 바꿀 수 있습니다.",
        "notes": [
          [
            "지원 조건",
            "한국에서는 Mac용 ChatGPT Pro 또는 Business Premium 좌석이 필요합니다. 지원 조건"
          ]
        ],
        "sources": [
          [
            "OpenAI Skydive",
            "https://openai.com/index/meet-skydive/"
          ],
          [
            "지원 조건",
            "https://help.openai.com/ko-kr/articles/20001745-using-skydive-on-your-mac"
          ]
        ]
      },
      {
        "id": "gemini-agent",
        "section": "tech",
        "title": "Google Gemini Agent",
        "tag": "02:00 · 한국 포함 4개국",
        "body": "이메일에서 마감을 찾고, 일정을 조율하고, 웹 조사를 한 대화에서 이어갑니다. 한국의 대상 계정에 웹·Windows·Mac·모바일로 무료 순차 배포 중입니다.",
        "sources": [
          [
            "Google Gemini Agent",
            "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/"
          ]
        ]
      },
      {
        "id": "gemini-live",
        "section": "tech",
        "title": "Gemini Live 업데이트",
        "tag": "02:00 · Android / iOS",
        "body": "카메라나 화면을 보여주며 여러 작업을 맡기고, 통화를 끝낸 뒤에도 결과를 받을 수 있습니다. 70개 이상 언어로 무료 배포를 시작했습니다. 일부 기능에는 설정이나 구독이 필요합니다.",
        "sources": [
          [
            "Gemini Live 업데이트",
            "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-live-agent/"
          ]
        ]
      },
      {
        "id": "clef",
        "section": "tech",
        "title": "공개 모델 실험 · Clef 2로 캐릭터 대화 분류하기",
        "tag": "공개 모델 · 12월 11일",
        "body": "12월 11일 공개된 Cloudflare 모델입니다. 가중치 라이선스는 Apache 2.0입니다. Workers AI에서 입력 100만 토큰당 0.24달러이며 출력 비용은 없습니다.",
        "notes": [
          [
            "실험 제안",
            "PROJECT ECHO의 가상 대화 20개를 ‘질문·감정 표현·역할극·기타’로 나누고, 직접 분류한 답과 비교해 한국어 속어나 중의적인 표현에서 어디까지 맞는지 확인해 볼 만합니다."
          ]
        ],
        "sources": [
          [
            "공식 문서",
            "https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/"
          ],
          [
            "모델 카드",
            "https://huggingface.co/Cloudflare/clef-2"
          ]
        ]
      },
      {
        "id": "gut",
        "section": "git",
        "title": "GUT",
        "tag": "Project Fruit · 카드 조합 검증",
        "body": "우선 추천합니다. 재료 두 장을 합치면 재료가 사라지고 결과물이 한 장만 생기는지 자동으로 검증할 수 있습니다.",
        "notes": [
          [
            "사용 조건",
            "Godot 4.6이면 GUT 9.6.1, 4.5이면 9.5.0이 맞습니다. 프로젝트의 세부 버전은 확인이 필요합니다."
          ]
        ],
        "sources": [
          [
            "GUT",
            "https://github.com/bitwes/Gut"
          ]
        ],
        "stars": 2814
      },
      {
        "id": "dialogue-manager",
        "section": "git",
        "title": "Dialogue Manager",
        "tag": "Project Fruit · 분기 대화가 필요할 때",
        "body": "특정 카드를 갖고 있을 때만 다른 대사를 보여주는 장면에 적합합니다. 분기 대화를 넣을 계획이 생길 때 검토할 후보입니다.",
        "notes": [
          [
            "사용 조건",
            "MIT 라이선스 · 4세대는 Godot 4.6 이상용입니다."
          ]
        ],
        "sources": [
          [
            "Dialogue Manager",
            "https://github.com/nathanhoad/godot_dialogue_manager"
          ]
        ],
        "stars": 4045
      },
      {
        "id": "everyone-ai",
        "section": "kr-ai",
        "title": "전화로도 공공서비스를 신청하는 AI",
        "tag": "국내",
        "body": "‘모두의 AI’가 서비스를 시작했습니다. SKT 에이닷올은 본인 인증과 승인을 거쳐 증명서 발급과 KTX 예매를 돕습니다. 앱 조작이 어려운 사람에게도 전화와 문자라는 선택지가 생겼습니다.",
        "sources": [
          [
            "정책브리핑",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148977912"
          ]
        ]
      },
      {
        "id": "anthropic",
        "section": "global-ai",
        "title": "Claude 업무 대화의 28%는 발상과 조언",
        "tag": "국외",
        "body": "Anthropic이 공개한 10월 업무용 채팅에서 약 네 건 중 한 건이 아이디어를 내거나 조언을 구하는 대화였습니다. 기획 단계에서 AI를 어떻게 쓰는지 보여주는 수치입니다.",
        "sources": [
          [
            "Axios",
            "https://www.axios.com/2026/12/15/ai-anthropic-claude-work"
          ]
        ]
      },
      {
        "id": "kospi",
        "section": "dom",
        "title": "코스피 −2.36% · 코스닥 +0.86%",
        "tag": "국내 · 증시",
        "body": "코스피는 장중 5,000선 아래로 내려갔다가 5,010.04로 마쳤습니다. 코스닥은 740.52로 올라 두 시장의 흐름이 엇갈렸습니다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261215166000011"
          ]
        ]
      },
      {
        "id": "us-india",
        "section": "world",
        "title": "미국·인도, 무역협상 타결에 한 걸음",
        "tag": "세계 · 통상",
        "body": "양국은 G20에서 잠정 협상에 큰 진전이 있었다고 밝혔습니다. 관세율은 공개되지 않아 인도산 제품의 미국 수입 비용이 얼마나 달라질지는 아직 알 수 없습니다.",
        "sources": [
          [
            "AP",
            "https://apnews.com/article/3a551a6e7372d857076c2a4fe44fa081"
          ]
        ]
      }
    ]
  }
];
