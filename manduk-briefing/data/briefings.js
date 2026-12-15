// 날짜별 원고입니다. 추가 방법은 README.md를 참고하세요.
window.BRIEFING_ISSUES = [
  {
    "date": "2026-12-16",
    "edition": "새벽판",
    "time": "01:26",
    "title": "AI 비서가 예약하고,\n개발 도구가 앱을 눌러 본다",
    "intro": "오늘 오전에는 네이버 버드가 국내 예약·쇼핑 경쟁에 합류할 예정이다. 밤사이 GitHub Copilot은 클라우드에서 앱을 조작하고 그 과정을 영상으로 보여주는 기능을 공개했다. 두 서비스 모두 사용자가 작업 결과를 어떻게 확인할지가 중요해졌다.",
    "introSources": [
      [
        "네이버 버드",
        "https://www.yna.co.kr/view/AKR20261215161700017"
      ],
      [
        "GitHub Copilot",
        "https://blog.github.com/changelog/2026-12-15-github-copilot-computer-use-available-on-linux-and-in-the-cloud-select-an-option/"
      ]
    ],
    "followups": [
      "naver-bird",
      "copilot"
    ],
    "rail": [
      {
        "title": "새 릴리스",
        "entries": [
          "pr-artifacts",
          "deepseek",
          "gemini-agent"
        ]
      },
      {
        "title": "개발자 반응",
        "entries": [
          "hyperframes-review",
          "skydive-review"
        ]
      }
    ],
    "experiment": {
      "title": "Project Fruit 15초 조합 영상",
      "body": "재료 두 장이 결과 카드 한 장으로 바뀌는 장면을 Native Screen으로 녹화하고 HyperFrames로 편집한다. 처음 보는 사람이 음소거 상태에서도 어떤 재료가 소모됐는지 맞히면 조합 규칙이 화면에 드러난 셈이다.",
      "sequence": "재료 선택 3초 → 조합 7초 → 결과 5초",
      "sources": [
        [
          "Native Screen",
          "https://github.com/maitrungduc1410/NativeScreen"
        ],
        [
          "HyperFrames",
          "https://github.com/heygen-com/hyperframes"
        ]
      ]
    },
    "notes": {
      "git": "누적 스타는 원본 조회 시점 기준입니다. 당일 증가는 GitHub Trending 일간에서 확인된 6개에 표시했습니다.",
      "talk": "12월 9~15일 공개된 글과 댓글에서 고른 개별 사례입니다. 이용자 전체의 의견이나 장애 빈도를 보여주는 자료는 아닙니다."
    },
    "sectionSources": {
      "git": [
        [
          "GitHub Trending 일간",
          "https://github.com/trending?since=daily"
        ]
      ]
    },
    "footer": "한국시간 12월 16일 01:26 기준 · 공식·언론·개발 커뮤니티 RSS 10곳의 24시간 게시물 187건과 네이버 뉴스, GitHub, 공식 발표를 대조했다. 최근 며칠간의 주요 출시도 포함했다. 프로젝트 활용법은 실험 제안이다.",
    "entries": [
      {
        "id": "copilot",
        "section": "tech",
        "title": "Copilot이 앱을 실행하고 테스트 영상까지 남긴다",
        "tag": "개발 · 클라우드",
        "body": "GitHub의 클라우드 작업 환경에서 에이전트가 브라우저와 데스크톱 앱을 직접 조작한다. 테스트 과정을 스크린샷과 영상으로 돌려받을 수 있다.",
        "notes": [
          [
            "포트폴리오 적용",
            "클라우드 세션에서 “모바일 폭 390px로 프로젝트 상세 페이지를 열고, 뒤로 가기 후 스크롤 위치가 유지되는지 영상으로 남겨줘”라고 요청해 볼 만하다. 내 기기에서 실행 중인 웹 앱을 확인하는 포트 전달 기능은 12월 중 순차 배포된다."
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
        "title": "Phonon 영어 음성 모델 3종, 최소 11.5MB",
        "tag": "음성 · 비상업용",
        "body": "작은 모델도 기기에서 오프라인으로 문장을 읽는다. 4.5M 버전은 음성 9개를 내장했다. 영어 게임 대사를 빠르게 들어보기에 적합하다.",
        "notes": [
          [
            "Project Fruit",
            "공식 글의 오디오 샘플부터 들어보고, 캐릭터별 영어 대사 한 줄을 비교한다. 세 모델 모두 CC BY-NC 4.0이다. 판매용 게임에 넣으려면 별도 상업 이용 허락이 필요하다."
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
        "body": "긴 작업에서 여러 도구를 동시에 써서 대기 시간을 줄이도록 업데이트했다. 웹·앱에서 체험할 수 있고 API 모델명은 deepseek-flash다.",
        "notes": [
          [
            "비용 예시",
            "캐시 미적중 입력 10만 토큰과 출력 1만 토큰이면 비혼잡 시간 0.021달러, 혼잡 시간 0.042달러다. 도구 사용 등 별도 비용을 제외한 토큰 요금이다. 한 번에 여러 채용 공고에서 마감일을 뽑을 때 누락률과 시간을 비교해 볼 만하다."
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
        "title": "Gemini Agent, 한국이 첫 배포 4개국에 포함",
        "tag": "한국 순차 배포 · 무료",
        "body": "웹과 Windows에서도 대상 계정에 Agent 탭이 열린다. 연결한 앱에서 마감을 찾거나 이메일 초안을 준비하고, 조사 결과를 한 대화에서 이어받을 수 있다.",
        "notes": [
          [
            "career-hub",
            "공개 공고 3개를 주고 필수 요건·우대 조건·근거 문장을 나눠 달라고 해보자. 모바일 Gemini Live는 통화가 끝난 뒤에도 맡긴 일을 이어가는 기능을 순차 배포 중이다."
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
        "body": "ChatGPT가 Mac 화면에서 클릭할 위치를 알려주거나 직접 조작한다. 한국에서는 Pro 또는 Business Premium 좌석이 대상이며 Windows 지원은 예고 단계다.",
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
        "id": "naver-bird",
        "section": "kr-ai",
        "title": "네이버 버드, 검색 결과를 예약까지 연결할까",
        "tag": "오늘 오전 예정",
        "body": "네이버가 16일 개인용 AI 앱을 출시할 예정이다. 지도·검색·쇼핑·예약·결제를 연결한다는 계획이다. 첫날에는 조건에 맞는 장소를 찾은 뒤 실제 예약 가능한 시간까지 정확히 확인하는지가 관전 포인트다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261215161700017"
          ],
          [
            "이데일리",
            "https://www.edaily.co.kr/News/Read?mediaCodeNo=257&newsId=04421446645678848"
          ]
        ],
        "related": "bird-discussion"
      },
      {
        "id": "everyone-ai",
        "section": "kr-ai",
        "title": "모두의 AI, 등본 발급과 실시간 검색의 차이",
        "tag": "출시 첫날",
        "body": "중앙일보는 전화로 주민등록등본을 발급받은 사례를 전했다. 한국경제는 출시 직후 톡톡박사에서 뉴스 검색이 일시적으로 실패한 사례를 보도했다. 서비스별·시간대별 체험 결과다.",
        "notes": [
          [
            "써볼 때",
            "에이닷올·이음큐브·톡톡박사에 같은 최신 정보 질문을 넣고 출처와 날짜가 맞는지 비교하면, 익숙한 업무와 실시간 검색의 차이를 가려볼 수 있다."
          ]
        ],
        "sources": [
          [
            "제공 범위",
            "https://www.korea.kr/news/policyNewsView.do?newsId=148977912"
          ],
          [
            "중앙일보",
            "https://www.joongang.co.kr/article/25487782"
          ],
          [
            "한국경제",
            "https://www.hankyung.com/article/2026121519121"
          ]
        ],
        "related": "everyone-ai-review"
      },
      {
        "id": "meta-muse",
        "section": "kr-ai",
        "title": "메타 뮤즈, 카카오페이 결제 연동 예고",
        "tag": "제휴 발표",
        "body": "메타는 수일 안에 적용할 계획이라고 밝혔다. AI가 예산과 취향에 맞는 상품을 찾으면 사용자가 주문 내용을 확인하고 결제 승인과 인증을 마치는 방식이다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261215175400017"
          ]
        ]
      },
      {
        "id": "openai-enterprise",
        "section": "global-ai",
        "title": "기업 간 AI 사용량 격차가 4.9배에서 8.1배로",
        "tag": "기업 · OpenAI",
        "body": "OpenAI 기업 고객의 활성 사용자당 출력 토큰을 비교한 결과다. 상위 10%와 중간 10%의 격차가 5월에서 11월 사이 벌어졌다. 실제 업무 성과는 별도로 측정해야 한다.",
        "notes": [
          [
            "우리 작업에 대입하면",
            "자료 조사와 표 작성까지 맡기는 팀은 사용량도 커진다. 브리핑 품질은 토큰 수보다 주요 발표 누락 건수, 잘못된 링크 수, 검토 시간으로 평가할 수 있다."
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
        "title": "Claude로 게임·애니메이션을 만드는 세션 증가",
        "tag": "창작 · Anthropic",
        "body": "Anthropic은 Opus 5.5 공개 뒤 영상·애니메이션·게임이 주된 결과물인 세션의 비중이 늘었다고 보고했다. 제작 도구를 고를 때 짧은 시제품을 완성하는 데 필요한 수정 횟수를 비교해 볼 만하다.",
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
        "body": "연구진은 과학자 1,600여 명의 설문과 100만 건 이상의 과학 분야 AI 상호작용 등을 분석했다. AI 사용자의 약 3분의 2는 예전에는 시도하기 어려웠던 질문에 도전할 수 있다고 답했다. 시간 절약은 설문 응답값이다.",
        "sources": [
          [
            "연구 요약",
            "https://blog.google/innovation-and-ai/technology/ai/ai-science-research-december-2026/"
          ]
        ]
      },
      {
        "id": "kospi",
        "section": "dom",
        "title": "코스피 5,010.04 마감, 원·달러 환율 22.1원 상승",
        "tag": "금융시장",
        "body": "15일 코스피는 2.36% 내렸고 외국인은 약 2조 8천억 원을 순매도했다. 오후 3시 30분 환율은 1,344.4원. 같은 100달러짜리 해외 구독을 결제하면 기준환율로 전 거래일보다 2,210원 더 든다.",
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
        "title": "대법원장 탄핵소추를 두고 법원과 여당이 입장 표명",
        "tag": "사법",
        "body": "서울회생법원 판사들은 재판 진행이나 결과를 이유로 한 탄핵이 재판 독립을 훼손할 수 있다고 밝혔다. 민주당은 외신 설명회에서 탄핵소추의 정당성을 설명했다. 탄핵을 의결한 국회의 판단과 헌법재판소의 최종 판단은 구분해야 한다.",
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
        "body": "당정이 업종 전반에 적용하는 법 개정 방향에 공감했다. 시행되면 납품업체가 인건비와 재료비를 먼저 부담한 뒤 대금을 기다리는 기간이 짧아진다. 아직 입법 논의 단계다.",
        "sources": [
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
        "body": "행정안전부가 지역 기업에서 청년에게 5개월간 실무 경험을 제공한 사업의 성과를 발표했다. 43억 원은 지자체 지원금이다. 취업 준비생은 관심 지역의 후속 참여 기업과 모집 공고를 살펴볼 만하다.",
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
        "title": "청주~제주 좌석 공급 의무 위반에 107억 원",
        "tag": "항공",
        "body": "공정위가 진에어에 이행강제금을 부과했다. 대한항공·아시아나 결합 승인 조건으로 계열 항공사도 이 노선에서 2019년 같은 기간 대비 좌석의 90% 이상을 유지해야 했다. 진에어는 법적 대응을 검토 중이다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261215174600003"
          ]
        ]
      },
      {
        "id": "prisoner-exchange",
        "section": "world",
        "title": "러시아와 우크라이나, 포로 500명씩 교환",
        "tag": "유럽",
        "body": "벨라루스에서 양측이 총 1,000명을 돌려보냈다. 양측 합계 3,000명 규모로 계획된 교환의 첫 단계다. 우크라이나 측은 중상자와 장기 억류자도 포함됐다고 밝혔다.",
        "sources": [
          [
            "AP",
            "https://apnews.com/article/80cd80e16240f05f9f13f17ba5768142"
          ],
          [
            "BBC",
            "https://www.bbc.co.uk/news/articles/cm4gn138dl9wo?at_medium=RSS&at_campaign=rss"
          ]
        ]
      },
      {
        "id": "us-prices",
        "section": "world",
        "title": "휘발유 가격이 떨어져도 서비스 물가 압력은 남았다",
        "tag": "미국 물가",
        "body": "미국 11월 생산자물가는 전월보다 0.1% 내렸다. 휘발유 가격이 15.6% 급락한 영향이 컸다. 식품·에너지를 빼면 0.4% 올라, 전체 지수만으로 물가 압력이 고르게 약해졌다고 보기 어렵다.",
        "sources": [
          [
            "연합뉴스",
            "https://www.yna.co.kr/view/AKR20261215188951072"
          ]
        ]
      },
      {
        "id": "g20",
        "section": "world",
        "title": "미국, 에너지 증산과 AI를 정상회의 의제로",
        "tag": "G20",
        "body": "마이애미 인근에서 열린 G20 둘째 날 미국은 에너지 생산 확대와 AI 발전을 논의할 계획을 밝혔다. 대규모 데이터센터에 전력을 어떻게 공급할지가 두 의제의 접점이다.",
        "sources": [
          [
            "AP",
            "https://apnews.com/article/352bf4ae9f84a5f7ffdd1d71f727cd84"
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
        "title": "테슬라 주행 보조 시스템, EU 전역으로 확대 승인",
        "tag": "모빌리티",
        "body": "일부 유럽 국가에서만 허용되던 기능을 EU 전역에 출시할 수 있게 됐다. 운전자는 계속 도로를 주시하고 필요할 때 즉시 운전을 넘겨받아야 한다.",
        "sources": [
          [
            "BBC",
            "https://www.bbc.co.uk/news/articles/cmd61d5d6dvxo?at_medium=RSS&at_campaign=rss"
          ]
        ],
        "related": "tesla-review"
      },
      {
        "id": "hyperframes-review",
        "section": "talk",
        "title": "HyperFrames는 같은 영상을 여러 버전으로 만들 때 어땠나",
        "tag": "GitHub · 제작 후기",
        "body": "한 개발팀은 HTML 파일 한 개에서 날짜만 바꿔 인트로 24개를 만들었다. 다른 사용자는 완성한 영상은 마음에 들었지만 화면이 복잡하고 편집이 느리며 토큰도 많이 들었다고 썼다.",
        "notes": [
          [
            "Editor's Note",
            "Project Fruit은 15초 영상 한 편을 먼저 만들고, 같은 틀로 카드 조합만 바꿔 두 번째 영상을 만들어 보자. 수정 시간과 토큰 사용량이 얼마나 줄어드는지 보면 반복 제작에 쓸 가치가 드러난다."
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
            "GitHub · 특정 장면 렌더링 오류 제보",
            "https://github.com/heygen-com/hyperframes/issues/10287"
          ]
        ],
        "related": "hyperframes",
        "bodyLabel": "직접 제작 후기"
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
        "id": "everyone-ai-review",
        "section": "talk",
        "title": "모두의 AI, 답변은 친절해도 접속이 불안했다는 후기",
        "tag": "국내 AI · 실사용",
        "body": "클리앙의 한 사용자는 세 서비스를 비교한 뒤 에이닷올이 원하는 결과를 얻기 가장 편했다고 평가했다. 다른 사용자는 에이닷올이 두 번 대화한 후 몇 분간 응답하지 않았다고 썼다.",
        "notes": [
          [
            "Editor's Note",
            "출시 첫날에는 질문에 얼마나 잘 답했는지와 서비스를 계속 쓸 수 있었는지에 따라 평가가 갈렸다. 두 사례로 평소 장애 빈도를 추정하기는 어렵다."
          ]
        ],
        "sources": [
          [
            "클리앙 · 3종 비교",
            "https://www.clien.net/service/board/park/19308562"
          ],
          [
            "응답 지연",
            "https://www.clien.net/service/board/park/19308463"
          ]
        ],
        "related": "everyone-ai",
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
            "클리앙 · 출시 전 토론",
            "https://m.clien.net/service/board/news/19306662?category=0&groupCd=&od=T31&po=0"
          ],
          [
            "연합뉴스 · 출시 계획",
            "https://www.yna.co.kr/view/AKR20261215161700017"
          ]
        ],
        "related": "naver-bird",
        "bodyLabel": "출시 전 우려"
      },
      {
        "id": "currency-discussion",
        "section": "talk",
        "title": "원·달러 환율이 오르자 반긴 사람도 있었다",
        "tag": "국내 경제 · 투자자 반응",
        "body": "에펨코리아 주식 게시판에서 하루 사이 환율 상승 폭에 놀랐다는 댓글과, 미국 주가지수가 하락했어도 본인의 원화 계좌 수익률은 플러스로 돌아섰다는 댓글이 달렸다.",
        "notes": [
          [
            "Editor's Note",
            "달러로 지출할 때와 달러 자산을 원화로 환산할 때는 같은 환율 상승의 영향이 다르다."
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
        "body": "Reddit의 테슬라 커뮤니티에서 연말 이동 때 써보고 싶다는 의견이 나왔다.",
        "notes": [
          [
            "앱에서 확인",
            "다른 이용자는 앱에 아직 이용할 수 없다고 표시된다고 썼다."
          ],
          [
            "공식 확인",
            "네덜란드 차량 당국 RDW는 12월 15일부터 EU 전역 사용 승인을 확인했다. 개별 차량의 기능 활성화 시점은 해당 공지만으로 알 수 없다."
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
        "bodyLabel": "이용 기대"
      },
      {
        "id": "hyperframes",
        "section": "git",
        "title": "heygen-com/hyperframes",
        "body": "HTML로 영상을 만들고 MP4로 출력한다. my-portfolio의 시연 영상에 자막과 전환을 넣기 좋다. Apache 2.0.",
        "sources": [
          [
            "heygen-com/hyperframes",
            "https://github.com/heygen-com/hyperframes"
          ]
        ],
        "stars": 106180,
        "growth": 3188,
        "related": "hyperframes-review"
      },
      {
        "id": "context-mode",
        "section": "git",
        "title": "mksglu/context-mode",
        "body": "긴 도구 출력을 로컬에서 검색해 필요한 부분만 꺼낸다. ai-workspace-hub의 긴 로그에서 오류 위치를 찾을 때 유용하다.",
        "sources": [
          [
            "mksglu/context-mode",
            "https://github.com/mksglu/context-mode"
          ]
        ],
        "stars": 40957,
        "growth": 970
      },
      {
        "id": "skills",
        "section": "git",
        "title": "mattpocock/skills",
        "body": "기획의 빈틈을 질문으로 찾는 grill-me 등 개발 스킬 모음. 게임 규칙을 확정하기 전 예외 상황을 점검해 볼 수 있다.",
        "sources": [
          [
            "mattpocock/skills",
            "https://github.com/mattpocock/skills"
          ]
        ],
        "stars": 347964,
        "growth": 904
      },
      {
        "id": "hermes-agent",
        "section": "git",
        "title": "NousResearch/hermes-agent",
        "body": "대화 경험을 재사용하는 개인 에이전트. 프로젝트별 기억을 어떻게 관리하는지 비교할 때 참고할 수 있다.",
        "sources": [
          [
            "NousResearch/hermes-agent",
            "https://github.com/NousResearch/hermes-agent"
          ]
        ],
        "stars": 272774,
        "growth": 671
      },
      {
        "id": "superpowers",
        "section": "git",
        "title": "obra/superpowers",
        "body": "기획·작업 계획·테스트를 순서대로 진행하는 개발 스킬 모음. 카드 조합 한 가지를 구현할 때 적용 범위를 좁혀 시험하기 좋다.",
        "sources": [
          [
            "obra/superpowers",
            "https://github.com/obra/superpowers"
          ]
        ],
        "stars": 338288,
        "growth": 589
      },
      {
        "id": "plugins",
        "section": "git",
        "title": "openai/plugins",
        "body": "Codex 플러그인 예제 모음. 스킬과 MCP를 함께 묶어 여러 작업에서 재사용하는 구조를 볼 수 있다.",
        "sources": [
          [
            "openai/plugins",
            "https://github.com/openai/plugins"
          ]
        ],
        "stars": 8996,
        "growth": 62
      },
      {
        "id": "gut",
        "section": "git",
        "title": "bitwes/Gut",
        "body": "Project Fruit에 우선 추천. 두 장을 합치면 재료가 사라지고 결과 카드가 한 장만 생기는지 검증한다. Godot 4.6은 GUT 9.6.1, 4.5는 9.5.0에 대응한다.",
        "sources": [
          [
            "bitwes/Gut",
            "https://github.com/bitwes/Gut"
          ]
        ],
        "stars": 2814
      },
      {
        "id": "nativescreen",
        "section": "git",
        "title": "maitrungduc1410/NativeScreen",
        "body": "my-portfolio 화면 녹화용. Windows 10·11 x64와 Mac 지원. 자동 확대와 커서 보정으로 클릭 과정을 보여준다. MIT.",
        "sources": [
          [
            "maitrungduc1410/NativeScreen",
            "https://github.com/maitrungduc1410/NativeScreen"
          ]
        ],
        "stars": 46
      },
      {
        "id": "graphify",
        "section": "git",
        "title": "Graphify-Labs/graphify",
        "body": "ai-workspace-hub 코드와 문서의 연결 관계를 그린다. 새로 들어온 사람이 기능 하나의 시작점을 찾을 수 있는지 시험해 볼 만하다.",
        "sources": [
          [
            "Graphify-Labs/graphify",
            "https://github.com/Graphify-Labs/graphify"
          ]
        ],
        "stars": 161261
      },
      {
        "id": "qalt",
        "section": "git",
        "title": "kea9997/QALT",
        "body": "대형 모델을 GPU·메모리·SSD에 나눠 올린다. 개발자 시연은 GPU 메모리 24GB, RAM 64GB, NVMe 두 개 구성이다. 같은 사양에서도 작업에 따라 속도가 달라지므로 로컬 모델 실험에서 응답 시간과 GPU 메모리 사용량을 함께 비교해 볼 만하다.",
        "sources": [
          [
            "kea9997/QALT",
            "https://github.com/kea9997/QALT"
          ]
        ],
        "stars": 4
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
