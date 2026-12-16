// 날짜별 원고입니다. 추가 방법은 README.md를 참고하세요.
window.BRIEFING_ISSUES = [
  {
    "date": "2026-12-17",
    "edition": "아침판",
    "time": "08:00",
    "title": "말하면서도 듣는 구글 AI,\n예약까지 맡는 네이버 버드",
    "intro": "구글의 Gemini Live Duplex 1은 대답하는 중에도 화면에 새로 그려진 선을 보고 무엇을 그리는지 다시 추측한다. 어제 나온 네이버 버드는 식당의 빈자리를 찾고 이용자 승인을 받아 예약까지 진행한다. 아시아나항공을 예약한 승객은 오늘부터 대한항공 카운터에서 기존 예약번호를 그대로 쓸 수 있다.",
    "introSources": [
      [
        "Google DeepMind 발표",
        "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/"
      ],
      [
        "네이버 출시 공지",
        "https://www.navercorp.com/media/pressReleasesDetail?seq=10035002"
      ],
      [
        "연합뉴스 · 통합 출범",
        "https://www.yna.co.kr/view/AKR20261216154000003"
      ]
    ],
    "followups": [
      "live-duplex",
      "bird",
      "one-air",
      "school"
    ],
    "rail": [
      {
        "title": "오늘 달라지는 것",
        "entries": [
          "one-air",
          "snow",
          "dots",
          "gh-login"
        ]
      },
      {
        "title": "음성 AI가 대화에 끼어들 때",
        "entries": [
          "three-words",
          "magenta",
          "local-voice"
        ]
      },
      {
        "title": "모델 성능을 읽는 법",
        "entries": [
          "loom",
          "loom-lab",
          "bench-talk"
        ]
      }
    ],
    "experiment": {
      "title": "발화 방향과 도래 방향, 질문을 중간에 바꿔도 구분할까",
      "body": "SODA에서 화자가 제자리에 서서 고개만 돌리면 말하는 방향은 바뀌고 마이크에 소리가 들어오는 방향은 그대로다. 공개 그림을 Duplex 1에 보여 주고 어느 각도가 변하는지 묻는다. 답변 도중 짧게 맞장구치는 경우와 도래 방향만 설명해 달라고 정정하는 경우를 세 번씩 시험한다. 맞장구 뒤에 설명을 이어간 횟수와 정정 뒤에 도래 방향은 그대로라고 답한 횟수를 따로 센다.",
      "sequence": "같은 그림 공유 → 맞장구와 질문 정정 각 3회 → 두 결과 비교",
      "sources": [
        [
          "SODA 연구 소개",
          "https://fromm-finnn.github.io/kdcpf/#/project/proj-soda"
        ],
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
    "footer": "한국시간 2026년 12월 17일 07:33 기준 · 직전 24시간의 공식 발표와 국내외 보도를 중심으로 RSS와 네이버 뉴스, 모델 카드, 저장소, 커뮤니티 원문을 대조했다. 최근 출시의 후속 소식과 앞서 발표된 통계도 포함했다. GitHub 수치는 별도 표기한 조회 시점 기준이다.",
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
        "id": "bird",
        "section": "kr-ai",
        "title": "네이버 버드 출시, 예약 확정과 결제는 이용자가 승인한다",
        "tag": "개인 비서 · 친구 초대로 순차 확대",
        "body": "네이버가 16일 구글 플레이와 애플 앱스토어에 버드 앱을 내놨다. 대화창에서 예약 가능한 시간을 찾고 예약을 승인하면 캘린더에 일정을 넣고 지도에서 길을 안내받을 수 있다. 만 19세 이상 네이버 회원이 실명과 휴대전화 본인 인증을 거쳐 이용한다. 결제 직전에도 이용자의 승인을 받는다.",
        "sources": [
          [
            "네이버 출시 공지",
            "https://www.navercorp.com/media/pressReleasesDetail?seq=10035002"
          ],
          [
            "이데일리 사용기",
            "https://www.edaily.co.kr/News/Read?newsId=01282486645679504&mediaCodeNo=257"
          ],
          [
            "테크M 체험기",
            "https://www.techm.kr/news/articleView.html?idxno=158421"
          ]
        ],
        "related": "bird-field",
        "notes": [
          [
            "첫날 시험해 보니",
            "이데일리 기자는 처음엔 찾지 못한 예약을 매장 이름과 예약 경로를 알려 준 뒤 변경할 수 있었다. 저녁 메뉴에 맞춰 장바구니를 구성하는 데는 약 5분이 걸렸다고 전했다. 서비스 속도는 맡기는 일에 따라 다를 수 있다."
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
        ],
        "related": "bird"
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
        "id": "texas",
        "section": "kr-ai",
        "title": "삼성전자, 미국 테일러에 반도체 공장 세 곳 더 짓는다",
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
        "id": "school",
        "section": "global-ai",
        "title": "구글, 아동 계정 AI 기본 설정 문제로 미 FTC와 10억 달러에 합의",
        "tag": "아동 개인정보 · 법원 승인 절차",
        "body": "미 연방거래위원회는 구글이 부모에게 충분히 알리거나 동의를 받지 않고 아동 계정에 Gemini 등을 기본으로 켰다고 주장했다. 양측이 16일 법원에 제출한 합의안에는 구글이 10억 달러를 내는 내용이 담겼다. 법원이 승인하면 효력이 생긴다.",
        "sources": [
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
        ],
        "related": "bird"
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
        "id": "india-eu",
        "section": "world",
        "title": "EU와 인도, 인구 20억 명 시장 잇는 자유무역협정 서명",
        "tag": "통상 · 유럽의회 동의 남아",
        "body": "유럽연합과 인도가 1월에 협상을 타결한 자유무역협정에 16일 브뤼셀에서 서명했다. EU 집행위원회는 인도에 수출하는 EU 상품의 96.6%에 대해 관세가 없어지거나 낮아질 것으로 설명했다. 유럽의회 동의 등 후속 절차가 남아 있어 서명 당일부터 관세가 바뀌지는 않는다.",
        "sources": [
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
        "id": "bird-field",
        "section": "talk",
        "title": "버드가 식당 세 곳을 찾았다. 예약 버튼은 누가 눌렀을까",
        "tag": "국내 · 네이버 블로그 두 편",
        "body": "한 이용자는 크리스마스 저녁에 두 명이 갈 식당을 물어 세 곳의 메뉴와 가격, 빈 시간을 받고 지도 링크로 직접 예약했다. 다른 이용자가 외부 커피 주문 앱을 지정했을 때는 웹 주문을 지원해야 진행할 수 있다는 안내가 돌아왔다.",
        "sources": [
          [
            "네이버 블로그 · 식당 예약",
            "https://m.blog.naver.com/newchk610/224519706769"
          ],
          [
            "네이버 블로그 · 커피 주문",
            "https://m.blog.naver.com/gungganemaketing/224519702096"
          ],
          [
            "네이버 출시 공지",
            "https://www.navercorp.com/media/pressReleasesDetail?seq=10035002"
          ]
        ],
        "related": "bird",
        "notes": [
          [
            "Editor's Note",
            "후기에서 ‘예약이 됐다’는 표현을 보면 마지막으로 누가 무엇을 눌렀는지 확인해 보자. 빈자리 조회, 주문서 작성, 승인 후 확정은 각각 다른 단계다."
          ]
        ],
        "bodyLabel": "직접 사용 후기"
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
    "title": "후렴만 고치는 음악 AI,\n예약까지 돕는 네이버 버드",
    "intro": "구글이 곡의 일부만 다시 편집하는 Lyria 4를 공개했다. 한국에선 ‘모두의 AI’ 세 서비스가 출시 첫날인 15일 오후 정상화됐고, 네이버는 오늘 오전 지도·쇼핑·예약을 연결하는 ‘버드’를 내놓을 예정이다. 밤사이 공개된 G20 도럴 선언에는 각국이 AI 정책을 스스로 정한다는 원칙이 담겼다.",
    "introSources": [
      [
        "Google Lyria 4",
        "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/"
      ],
      [
        "모두의 AI 복구",
        "https://www.yna.co.kr/view/AKR20261215072252017"
      ],
      [
        "버드 출시 일정",
        "https://www.etnews.com/20261215000447"
      ],
      [
        "도럴 선언",
        "https://www.whitehouse.gov/presidential-actions/2026/12/doral-declaration/"
      ]
    ],
    "followups": [
      "lyria-four",
      "decision-two",
      "naver-bird",
      "g20"
    ],
    "rail": [
      {
        "title": "밤사이 달라진 것",
        "entries": [
          "everyone-ai",
          "kimi-copilot",
          "wall-street",
          "gangwon-snow"
        ]
      },
      {
        "title": "직접 써본 사람들",
        "entries": [
          "lyria-review",
          "hyperframes-review",
          "everyone-ai-review"
        ]
      }
    ],
    "experiment": {
      "title": "소리가 오는 쪽과 말하는 쪽, 15초 안에 구별할 수 있을까",
      "body": "SODA 시연에서 화자가 제자리에 서서 고개만 돌리는 장면과 마이크 주변을 이동하는 장면을 녹화한다. 같은 영상에 발화 방향은 화살표, 도래 방향은 원호로 표시해 자막이 있는 버전과 없는 버전을 만든다. 처음 보는 사람에게 두 버전 중 하나만 보여주고, 첫 장면에서 변한 방향을 맞힌 비율을 비교해 보자.",
      "sequence": "기준 자세 3초 → 제자리 회전 6초 → 위치 이동 6초",
      "sources": [
        [
          "SODA",
          "https://fromm-finnn.github.io/kdcpf/#/project/proj-soda"
        ],
        [
          "NativeScreen",
          "https://github.com/maitrungduc1410/NativeScreen"
        ],
        [
          "HyperFrames",
          "https://github.com/heygen-com/hyperframes"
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
    "footer": "한국시간 2026년 12월 16일 07:27 기준 · 직전 24시간의 공식 발표와 RSS, 네이버 뉴스, 국내외 보도를 대조했다. 최근 주요 출시와 관련 커뮤니티 후기도 포함했다. GitHub 수치는 별도 표기한 조회 시점 기준이며 프로젝트 적용과 실험은 제안이다.",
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
        "id": "naver-bird",
        "section": "kr-ai",
        "title": "네이버 버드 오늘 오전 출시 예정, 지도에서 예약까지 연결",
        "tag": "12월 16일 · 출시 예고",
        "body": "네이버가 오늘 오전 애플 앱스토어와 구글 플레이에 AI 비서 ‘버드’를 출시할 예정이다. 전자신문에 따르면 이용 대상은 실명 인증을 마친 19세 이상 네이버 회원이다. 네이버는 지도·쇼핑·예약·결제를 연결하고 외부 플랫폼과의 연동도 확대할 계획이다.",
        "sources": [
          [
            "전자신문 · 이용 대상",
            "https://www.etnews.com/20261215000447"
          ],
          [
            "YTN · 오늘 일정",
            "https://www.ytn.co.kr/_ln/0102_202612160532488794"
          ],
          [
            "연합뉴스 · 연동 계획",
            "https://www.yna.co.kr/view/AKR20261215161700017"
          ]
        ],
        "related": "bird-discussion",
        "notes": [
          [
            "첫날 확인할 점",
            "지도에 저장한 식당에서 약속을 잡을 때 원하는 인원과 시간에 맞는 빈자리를 보여 주는지, 예약을 확정하기 전에 날짜와 비용을 확인할 수 있는지 살펴보자."
          ]
        ]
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
        "title": "G20 도럴 선언, AI 정책은 각국이 정하고 협력은 자율로",
        "tag": "정상회의 폐막 · 미국",
        "body": "미국 백악관이 현지 15일 공개한 도럴 선언은 각국이 신기술 정책을 스스로 정하되, 우수 사례 공유와 역량 강화에 자발적으로 협력하자는 내용을 담았다. 여러 나라에 AI 서비스를 내놓는 기업은 여전히 국가별 요건을 따로 살펴야 한다.",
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
        "id": "prisoner-exchange",
        "section": "world",
        "title": "러시아와 우크라이나, 포로 500명씩 교환",
        "tag": "유럽",
        "body": "러시아와 우크라이나가 현지 15일 벨라루스에서 양측 500명씩 총 1,000명을 돌려보냈다. 우크라이나 측은 중환자와 중상자도 포함됐다고 밝혔다. BBC에 따르면 양측은 16일에도 교환을 이어갈 예정이며 전체 계획은 3,000명이 넘는 규모다.",
        "sources": [
          [
            "BBC 현장 보도",
            "https://www.bbc.co.uk/news/articles/cm4gn138dl9wo"
          ]
        ]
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
        "id": "bird-discussion",
        "section": "talk",
        "title": "버드가 네이버 밖의 서비스도 연결할 수 있을까",
        "tag": "국내 AI · 출시 전",
        "body": "12월 12일 클리앙 토론에서 기존 검색의 광고 비중을 걱정하는 댓글과, 회사마다 별도 AI 앱을 내놓으면 서비스끼리 연결하기 어려워질 수 있다는 의견이 나왔다.",
        "notes": [
          [
            "Editor's Note",
            "출시 전 우려다. 공개 후에는 같은 식당을 검색해 광고 표시가 명확한지, 외부 예약처도 안내하는지 확인할 만하다."
          ]
        ],
        "sources": [
          [
            "클리앙 · 출시 전 댓글",
            "https://m.clien.net/service/board/news/19306662"
          ],
          [
            "연합뉴스 · 연동 계획",
            "https://www.yna.co.kr/view/AKR20261215161700017"
          ]
        ],
        "related": "naver-bird",
        "bodyLabel": "출시 전 우려"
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
