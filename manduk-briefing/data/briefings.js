// 날짜별 원고입니다. 추가 방법은 README.md를 참고하세요.
window.BRIEFING_ISSUES = [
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
