import { Reference } from '../types';

export const MOTION_GROUPS = [
  'All',
  '3D·블렌더',
  'SF·영화 UI',
  '타이틀 시퀀스',
  '브랜드·광고 모션',
  '2D·일러스트 모션',
  '키네틱·실험 모션',
] as const;

export const MOTION_REGIONS = ['북미', '유럽', '아시아', '남미·오세아니아'] as const;

export const MOTION_TOOL_TAGS = [
  'Blender',
  'Cinema 4D',
  'Houdini',
  'After Effects',
  '2D·셀 애니메이션',
  'FUI·VFX',
  '실시간·제너레이티브',
] as const;

export const MOTION_THEME_TAGS = [
  'SF·사이버펑크',
  '타이틀 시퀀스',
  '브랜드 필름',
  '3D 루프·시뮬레이션',
  '키네틱 타이포',
  '단편 영화',
  '미디어 아트',
] as const;

export const MOTION_TAG_ORDER = [
  ...MOTION_REGIONS,
  ...MOTION_TOOL_TAGS,
  ...MOTION_THEME_TAGS,
];

export const MOTION_REFERENCES: Reference[] = [
  {
    "id": "motion-ian-hubert",
    "title": "Ian Hubert",
    "url": "https://www.youtube.com/@IanHubert2",
    "category": "3D·블렌더",
    "tags": [
      "북미",
      "Blender",
      "FUI·VFX",
      "SF·사이버펑크",
      "단편 영화"
    ],
    "shortDesc": "Blender · VFX · 1인 SF 단편",
    "anatomy": "블렌더로 SF 단편 「Dynamo Dream」을 거의 혼자 제작. 1분짜리 \"Lazy Tutorials\"로 유명하며, 지저분한 근미래 도시·로봇·사이버펑크 세계관을 초고속으로 구축하는 실전 요령이 가득하다.",
    "principle": "미국 · 시애틀 기반 독립 VFX 아티스트·감독. 포토스캔과 프로젝션 매핑으로 영화급 퀄리티를 1인 워크플로우로 구현하는 대표 레퍼런스.",
    "imageUrl": "/captures/motion/motion-ian-hubert.jpg",
    "majorCategory": "MOTION",
    "group": "3D·블렌더",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Salad Mug - DYNAMO DREAM, Ep1",
        "embedUrl": "https://www.youtube.com/embed/LsGZ_2RuJ2A",
        "sourceUrl": "https://www.youtube.com/watch?v=LsGZ_2RuJ2A",
        "channel": "IanHubert",
        "duration": "21:32"
      },
      {
        "title": "Modeling Buildings in Blender- Lazy Tutorials",
        "embedUrl": "https://www.youtube.com/embed/v_ikG-u_6r0",
        "sourceUrl": "https://www.youtube.com/watch?v=v_ikG-u_6r0",
        "channel": "IanHubert",
        "duration": "1:00"
      },
      {
        "title": "A Single Point in Space - DYNAMO DREAM, Ep3",
        "embedUrl": "https://www.youtube.com/embed/xlqhdaLhRVY",
        "sourceUrl": "https://www.youtube.com/watch?v=xlqhdaLhRVY",
        "channel": "IanHubert",
        "duration": "15:54"
      }
    ]
  },
  {
    "id": "motion-beeple",
    "title": "Beeple (Mike Winkelmann)",
    "url": "https://www.beeple-crap.com/",
    "category": "3D·블렌더",
    "tags": [
      "북미",
      "Cinema 4D",
      "SF·사이버펑크",
      "3D 루프·시뮬레이션",
      "단편 영화"
    ],
    "shortDesc": "Cinema 4D · Octane · 3D 단편·VJ 루프",
    "anatomy": "매일 3D 아트워크를 한 점씩 업로드하는 \"Everydays\" 프로젝트와 디스토피아·SF 감성의 단편 필름(Zero-Day, Subprime), 오픈소스 VJ 루프로 유명.",
    "principle": "미국 · 미국 그래픽 디자이너·디지털 아티스트. 거대 스케일의 SF 구조물, 압도적 조명 대비와 풍자적 디스토피아 세계관 구축의 상징.",
    "imageUrl": "/captures/motion/motion-beeple.jpg",
    "majorCategory": "MOTION",
    "group": "3D·블렌더",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "ZERO-DAY",
        "embedUrl": "https://www.youtube.com/embed/Hr0ZttzVK9M",
        "sourceUrl": "https://www.youtube.com/watch?v=Hr0ZttzVK9M",
        "channel": "beeple",
        "duration": "3:00"
      },
      {
        "title": "subprime",
        "embedUrl": "https://www.youtube.com/embed/bJ00jLOhkhY",
        "sourceUrl": "https://www.youtube.com/watch?v=bJ00jLOhkhY",
        "channel": "beeple",
        "duration": "2:27"
      },
      {
        "title": "MANIFEST VJ PACK",
        "embedUrl": "https://player.vimeo.com/video/373282036?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/373282036",
        "channel": "beeple",
        "duration": "2:15"
      }
    ]
  },
  {
    "id": "motion-andreas-wannerstedt",
    "title": "Andreas Wannerstedt",
    "url": "https://andreaswannerstedt.se/",
    "category": "3D·블렌더",
    "tags": [
      "유럽",
      "Cinema 4D",
      "3D 루프·시뮬레이션",
      "브랜드 필름"
    ],
    "shortDesc": "Cinema 4D · 3D 키네틱 루프",
    "anatomy": "보기만 해도 쾌감이 드는 \"Oddly Satisfying\" 3D 무한 루프 영상의 대표 주자. 정밀한 물리 타이밍, 부드러운 파스텔 색감, 촉각적인 재질 표현이 압권.",
    "principle": "스웨덴 · 스톡홀름 기반 3D 아티스트·아트 디렉터. 스와치, 구글, 오메가 등 글로벌 브랜드 캠페인과 최면적인 3D 조각 루프 제작.",
    "imageUrl": "/captures/motion/motion-andreas-wannerstedt.jpg",
    "majorCategory": "MOTION",
    "group": "3D·블렌더",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Hypnotic loops: the Swedish artist creating oddly satisfying visual ASMR",
        "embedUrl": "https://www.youtube.com/embed/24EOLulLsps",
        "sourceUrl": "https://www.youtube.com/watch?v=24EOLulLsps",
        "channel": "Guardian Australia",
        "duration": "1:45"
      },
      {
        "title": "The Amazing Work Of: Andreas Wannerstedt - Oddly Satisfying Videos",
        "embedUrl": "https://www.youtube.com/embed/lsl305JsQbI",
        "sourceUrl": "https://www.youtube.com/watch?v=lsl305JsQbI",
        "channel": "Artists Undiscovered",
        "duration": "34:04"
      },
      {
        "title": "Incredible Animations with Hypnosis Effect | ASMR | by Andreas Wannerstedt",
        "embedUrl": "https://www.youtube.com/embed/sejp0eGLY1Y",
        "sourceUrl": "https://www.youtube.com/watch?v=sejp0eGLY1Y",
        "channel": "Satisfying World",
        "duration": "8:22"
      }
    ]
  },
  {
    "id": "motion-gmunk",
    "title": "GMUNK (Bradley Munkowitz)",
    "url": "https://gmunk.com/",
    "category": "SF·영화 UI",
    "tags": [
      "북미",
      "FUI·VFX",
      "After Effects",
      "SF·사이버펑크",
      "미디어 아트"
    ],
    "shortDesc": "FUI · 프로젝션 매핑 · 빛·기하학",
    "anatomy": "영화 「트론: 새로운 시작」과 「오블리비언」의 홀로그램·화면 UI 그래픽을 총괄. 빛, 레이저, 기하학적 패턴과 로보틱 프로젝션 매핑(Box)의 대가.",
    "principle": "미국 · 샌프란시스코 기반 비주얼 디렉터·디자인 디렉터. SF 영화 FUI, 사이키델릭 라이트 인스톨레이션, 마이크로소프트/BMW 필름 디렉팅.",
    "imageUrl": "/captures/motion/motion-gmunk.jpg",
    "majorCategory": "MOTION",
    "group": "SF·영화 UI",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Box",
        "embedUrl": "https://www.youtube.com/embed/lX6JcybgDFo",
        "sourceUrl": "https://www.youtube.com/watch?v=lX6JcybgDFo",
        "channel": "Creators",
        "duration": "5:15"
      },
      {
        "title": "The Ocean Dreams Forward by GMUNK ( 16x9 )",
        "embedUrl": "https://player.vimeo.com/video/1250519754?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1250519754",
        "channel": "GMUNK",
        "duration": "7:55"
      },
      {
        "title": "Tomorrow Has a Different Shape by GMUNK ( 16x9 )",
        "embedUrl": "https://player.vimeo.com/video/1249912478?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1249912478",
        "channel": "GMUNK",
        "duration": "9:44"
      }
    ]
  },
  {
    "id": "motion-ash-thorp",
    "title": "Ash Thorp",
    "url": "https://www.ashthorp.com/",
    "category": "SF·영화 UI",
    "tags": [
      "북미",
      "FUI·VFX",
      "Cinema 4D",
      "SF·사이버펑크",
      "타이틀 시퀀스",
      "단편 영화"
    ],
    "shortDesc": "컨셉 그래픽 · 타이틀 · 3D·사이버펑크",
    "anatomy": "「공각기동대」, 「더 배트맨」, 「엔더스 게임」 컨셉 아트와 타이틀 디자인을 담당. 거칠고 묵직한 사이버펑크 감성과 메카닉·빛 표현이 독보적.",
    "principle": "미국 · 캘리포니아 기반 멀티디시플리너리 일러스트레이터·크리에이티브 디렉터. ALT Creative 및 The Collective 팟캐스트 운영.",
    "imageUrl": "/captures/motion/motion-ash-thorp.jpg",
    "majorCategory": "MOTION",
    "group": "SF·영화 UI",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Ghost in the Shell montage sequence HD 1080p",
        "embedUrl": "https://www.youtube.com/embed/ARTLckN9e7I",
        "sourceUrl": "https://www.youtube.com/watch?v=ARTLckN9e7I",
        "channel": "tekknobabblr",
        "duration": "3:31"
      },
      {
        "title": "LOST BOY",
        "embedUrl": "https://www.youtube.com/embed/4ZcvcT3ukR0",
        "sourceUrl": "https://www.youtube.com/watch?v=4ZcvcT3ukR0",
        "channel": "ASH THORP ",
        "duration": "9:02"
      },
      {
        "title": "AWAKEN AKIRA",
        "embedUrl": "https://www.youtube.com/embed/iY1QHpp6iEE",
        "sourceUrl": "https://www.youtube.com/watch?v=iY1QHpp6iEE",
        "channel": "ASH THORP ",
        "duration": "0:59"
      }
    ]
  },
  {
    "id": "motion-territory-studio",
    "title": "Territory Studio",
    "url": "https://territorystudio.com/",
    "category": "SF·영화 UI",
    "tags": [
      "유럽",
      "FUI·VFX",
      "After Effects",
      "Cinema 4D",
      "SF·사이버펑크"
    ],
    "shortDesc": "영화 FUI · 스크린 그래픽 · 3D",
    "anatomy": "「블레이드 러너 2049」, 「마션」, 「가디언즈 오브 갤럭시」, 「엑스 마키나」 등 할리우드 SF 영화 속 실제 작동하는 스크린 UI(FUI)의 교과서.",
    "principle": "영국 · 런던·샌프란시스코·바르셀로나 거점 크리에이티브 스튜디오. 내러티브에 녹아드는 사실적 미래 인터페이스와 브랜드 모션 설계.",
    "imageUrl": "/captures/motion/motion-territory-studio.jpg",
    "majorCategory": "MOTION",
    "group": "SF·영화 UI",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "The Martian | UI Reel  | Territory Studio",
        "embedUrl": "https://www.youtube.com/embed/AnGCcL2TVd8",
        "sourceUrl": "https://www.youtube.com/watch?v=AnGCcL2TVd8",
        "channel": "TerritoryStudio",
        "duration": "2:01"
      },
      {
        "title": "BladeRunner2049 | UI Reel | Territory Studio",
        "embedUrl": "https://www.youtube.com/embed/H07HumKRQKE",
        "sourceUrl": "https://www.youtube.com/watch?v=H07HumKRQKE",
        "channel": "TerritoryStudio",
        "duration": "1:34"
      },
      {
        "title": "Territory Studio: designing technology interfaces for Blade Runner 2049 using cineSync",
        "embedUrl": "https://www.youtube.com/embed/0sySfp6bEWM",
        "sourceUrl": "https://www.youtube.com/watch?v=0sySfp6bEWM",
        "channel": "Cospective",
        "duration": "3:14"
      }
    ]
  },
  {
    "id": "motion-patrick-clair",
    "title": "Patrick Clair (Antibody)",
    "url": "https://www.antibody.tv/",
    "category": "타이틀 시퀀스",
    "tags": [
      "남미·오세아니아",
      "After Effects",
      "Cinema 4D",
      "타이틀 시퀀스",
      "단편 영화"
    ],
    "shortDesc": "타이틀 시퀀스 · 실사 합성 · 3D",
    "anatomy": "「트루 디텍티브」, 「웨스트월드」, 「더 나이트 매니저」, 「폴아웃」 오프닝 타이틀 연출. 이중 노출과 조각적 3D 메타포로 서사를 압축한다.",
    "principle": "호주·미국 · 시드니·LA 기반 디렉터(스튜디오 Antibody 창립). 에미상 다수 수상, 현대 TV 드라마 오프닝 시퀀스의 문법을 새로 쓴 연출가.",
    "imageUrl": "/captures/motion/motion-patrick-clair.jpg",
    "majorCategory": "MOTION",
    "group": "타이틀 시퀀스",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Elastic - Opening Credits: True Detective, Season 1",
        "embedUrl": "https://www.youtube.com/embed/zxtT8BP8Lxs",
        "sourceUrl": "https://www.youtube.com/watch?v=zxtT8BP8Lxs",
        "channel": "Cooper Hewitt",
        "duration": "1:46"
      },
      {
        "title": "Westworld Season 1 Opening Credits | Rotten Tomatoes TV",
        "embedUrl": "https://www.youtube.com/embed/ZgvXU5R-xWs",
        "sourceUrl": "https://www.youtube.com/watch?v=ZgvXU5R-xWs",
        "channel": "Rotten Tomatoes TV",
        "duration": "1:57"
      },
      {
        "title": "The Night Manager S2 | Book To Screen | Amazon Prime",
        "embedUrl": "https://www.youtube.com/embed/-ajtDaRCo3E",
        "sourceUrl": "https://www.youtube.com/watch?v=-ajtDaRCo3E",
        "channel": "Prime Video Singapore",
        "duration": "1:05"
      }
    ]
  },
  {
    "id": "motion-elastic",
    "title": "Elastic",
    "url": "https://elastic.tv/",
    "category": "타이틀 시퀀스",
    "tags": [
      "북미",
      "Houdini",
      "Cinema 4D",
      "타이틀 시퀀스"
    ],
    "shortDesc": "타이틀 시퀀스 · 시네마틱 3D · VFX",
    "anatomy": "「왕좌의 게임」, 「더 라스트 오브 어스」, 「세브란스」, 「쇼군」 오프닝 제작. 정교한 미니어처·물성 시뮬레이션과 시네마틱 카메라워크의 정점.",
    "principle": "미국 · 산타모니카 기반 세계 최정상 디자인·타이틀 시퀀스 스튜디오. HBO·Netflix·Apple TV+ 간판 시리즈의 오프닝 다수 제작.",
    "imageUrl": "/captures/motion/motion-elastic.jpg",
    "majorCategory": "MOTION",
    "group": "타이틀 시퀀스",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Elastic | ‘The Last Of Us’ – S2 Main Title Sequence",
        "embedUrl": "https://www.youtube.com/embed/Hbcq6oBLvSg",
        "sourceUrl": "https://www.youtube.com/watch?v=Hbcq6oBLvSg",
        "channel": "Motionographer®",
        "duration": "0:19"
      },
      {
        "title": "Official Opening Credits: Game of Thrones (HBO)",
        "embedUrl": "https://www.youtube.com/embed/s7L2PVdrb_8",
        "sourceUrl": "https://www.youtube.com/watch?v=s7L2PVdrb_8",
        "channel": "GameofThrones",
        "duration": "1:42"
      },
      {
        "title": "Shōgun | Official Title Sequence | FX",
        "embedUrl": "https://www.youtube.com/embed/LX8BOLwDPfU",
        "sourceUrl": "https://www.youtube.com/watch?v=LX8BOLwDPfU",
        "channel": "FX Networks",
        "duration": "1:39"
      }
    ]
  },
  {
    "id": "motion-manvsmachine",
    "title": "ManvsMachine",
    "url": "https://mvsm.com/",
    "category": "브랜드·광고 모션",
    "tags": [
      "유럽",
      "Houdini",
      "Cinema 4D",
      "브랜드 필름",
      "3D 루프·시뮬레이션"
    ],
    "shortDesc": "Cinema 4D · Houdini · 3D 브랜드 필름",
    "anatomy": "나이키, 애플(iMac Pro), 스퀘어스페이스, 혼다 등의 초정밀 3D 브랜드 광고 제작. 조각적 구도, 감각적인 물성 시뮬레이션, 절제된 사운드 디자인의 기준점.",
    "principle": "영국 · 런던·LA 기반 멀티디시플리너리 디자인·모션 스튜디오. 상업 3D 모션 디자인의 미학적 표준을 제시하는 글로벌 탑 스튜디오.",
    "imageUrl": "/captures/motion/motion-manvsmachine.jpg",
    "majorCategory": "MOTION",
    "group": "브랜드·광고 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Squarespace | Make it Real | BRRCH",
        "embedUrl": "https://www.youtube.com/embed/eWkQYlqpLIA",
        "sourceUrl": "https://www.youtube.com/watch?v=eWkQYlqpLIA",
        "channel": "Squarespace",
        "duration": "0:37"
      },
      {
        "title": "iMac Pro — ManvsMachine Behind the Scenes — Apple 2018 remastered 4K",
        "embedUrl": "https://www.youtube.com/embed/6GxykKkxYJM",
        "sourceUrl": "https://www.youtube.com/watch?v=6GxykKkxYJM",
        "channel": "VintageMacZone (AppleShowTime)",
        "duration": "1:37"
      },
      {
        "title": "Robinhood ~ Hood Summit '26",
        "embedUrl": "https://player.vimeo.com/video/1248682179?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1248682179",
        "channel": "ManvsMachine",
        "duration": "0:45"
      }
    ]
  },
  {
    "id": "motion-buck",
    "title": "Buck",
    "url": "https://buck.co/",
    "category": "브랜드·광고 모션",
    "tags": [
      "북미",
      "Cinema 4D",
      "Houdini",
      "2D·셀 애니메이션",
      "브랜드 필름"
    ],
    "shortDesc": "2D·3D 통합 · 캐릭터 · 브랜드 디자인",
    "anatomy": "세계 최대 규모이자 최정상급 디자인·애니메이션 스튜디오. 2D 셀 애니메이션부터 초고화질 3D, 인터랙티브까지 장르 경계 없이 압도적인 완성도를 보여준다.",
    "principle": "미국 · 뉴욕·LA·시드니·암스테르담 거점 글로벌 크리에이티브 컴퍼니. Apple, Nike, Google, Meta 등 글로벌 캠페인 다수 제작.",
    "imageUrl": "/captures/motion/motion-buck.jpg",
    "majorCategory": "MOTION",
    "group": "브랜드·광고 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "BUCK Sydney Turns Ten",
        "embedUrl": "https://www.youtube.com/embed/SxYzrzRjfsI",
        "sourceUrl": "https://www.youtube.com/watch?v=SxYzrzRjfsI",
        "channel": "BUCK",
        "duration": "1:00"
      },
      {
        "title": "Apple \"Power to the Pro\" (2018-2019)",
        "embedUrl": "https://www.youtube.com/embed/YS22Uy0PSdE",
        "sourceUrl": "https://www.youtube.com/watch?v=YS22Uy0PSdE",
        "channel": "BUCK",
        "duration": "0:49"
      },
      {
        "title": "Buck | Motion North #54",
        "embedUrl": "https://www.youtube.com/embed/Jno5NiYoolM",
        "sourceUrl": "https://www.youtube.com/watch?v=Jno5NiYoolM",
        "channel": "Motion North",
        "duration": "28:46"
      }
    ]
  },
  {
    "id": "motion-oddfellows",
    "title": "Oddfellows",
    "url": "https://oddfellows.tv/",
    "category": "2D·일러스트 모션",
    "tags": [
      "북미",
      "2D·셀 애니메이션",
      "After Effects",
      "브랜드 필름"
    ],
    "shortDesc": "2D 일러스트 · 셀 애니메이션 · 믹스드 미디어",
    "anatomy": "일러스트 감성의 세련된 2D 모션과 텍스처가 살아 있는 스토리텔링에 특화. 과감한 색 팔레트, 캐릭터 연기, 리드미컬한 트랜지션이 탁월하다.",
    "principle": "미국 · 포틀랜드·샌프란시스코 기반 크리에이티브 디자인 스튜디오. Google, Airbnb, Nike, Spotify 등의 일러스트 기반 브랜드 필름 제작.",
    "imageUrl": "/captures/motion/motion-oddfellows.jpg",
    "majorCategory": "MOTION",
    "group": "2D·일러스트 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "The Junebugs",
        "embedUrl": "https://www.youtube.com/embed/_4OiWBwb_m4",
        "sourceUrl": "https://www.youtube.com/watch?v=_4OiWBwb_m4",
        "channel": "Oddfellows",
        "duration": "1:54"
      }
    ]
  },
  {
    "id": "motion-peter-france",
    "title": "Peter France",
    "url": "https://www.youtube.com/@PeterFrance",
    "category": "3D·블렌더",
    "tags": [
      "북미",
      "Blender",
      "FUI·VFX",
      "단편 영화"
    ],
    "shortDesc": "Blender · 실사 합성 VFX · 액션 단편",
    "anatomy": "Corridor Crew 멤버이자 블렌더 실사 합성(VFX) 장인. 블렌더만으로 스파이더맨급 액션 시퀀스와 영화적 카메라 트래킹·조명 매칭을 구현하는 워크플로우 공개.",
    "principle": "미국 · LA 기반 3D 아티스트·VFX 감독. 실사 촬영 소스와 블렌더 CG를 위화감 없이 합성하는 브레이크다운 영상으로 유명.",
    "imageUrl": "/captures/motion/motion-peter-france.jpg",
    "majorCategory": "MOTION",
    "group": "3D·블렌더",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "How I Made This Realistic Spider-Man Animation",
        "embedUrl": "https://www.youtube.com/embed/jDiQBRoEyyo",
        "sourceUrl": "https://www.youtube.com/watch?v=jDiQBRoEyyo",
        "channel": "Peter France",
        "duration": "12:09"
      },
      {
        "title": "Head Explosion Effect in Blender! (hot)",
        "embedUrl": "https://www.youtube.com/embed/KoEYdCF9WWE",
        "sourceUrl": "https://www.youtube.com/watch?v=KoEYdCF9WWE",
        "channel": "Peter France",
        "duration": "28:46"
      },
      {
        "title": "Creating a Spider-Man Scene in Blender (PART 1)",
        "embedUrl": "https://www.youtube.com/embed/H_b9fpRn9cE",
        "sourceUrl": "https://www.youtube.com/watch?v=H_b9fpRn9cE",
        "channel": "Peter France",
        "duration": "6:28"
      }
    ]
  },
  {
    "id": "motion-polyfjord",
    "title": "Polyfjord",
    "url": "https://www.youtube.com/@Polyfjord",
    "category": "3D·블렌더",
    "tags": [
      "유럽",
      "Blender",
      "3D 루프·시뮬레이션",
      "SF·사이버펑크"
    ],
    "shortDesc": "Blender · 프로시저럴 리깅 · 로봇 애니메이션",
    "anatomy": "블렌더에서 로봇 팔, 기계 보행 크리처, 프로시저럴 리깅을 직관적으로 설계하는 튜토리얼의 정석. 로봇·메카닉 움직임을 자연스럽게 만드는 핵심 레퍼런스.",
    "principle": "노르웨이 · 노르웨이 기반 블렌더 3D 아티스트·교육자. 복잡한 리깅과 물리 애니메이션을 누구나 이해할 수 있게 구조화.",
    "imageUrl": "/captures/motion/motion-polyfjord.jpg",
    "majorCategory": "MOTION",
    "group": "3D·블렌더",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Tutorial: How to Create Robotic Arms in Blender (Part 1)",
        "embedUrl": "https://www.youtube.com/embed/-2HCxy4Kh4E",
        "sourceUrl": "https://www.youtube.com/watch?v=-2HCxy4Kh4E",
        "channel": "Polyfjord",
        "duration": "20:35"
      },
      {
        "title": "Animate a Character in 15 Minutes in Blender",
        "embedUrl": "https://www.youtube.com/embed/imbIsNAvUpM",
        "sourceUrl": "https://www.youtube.com/watch?v=imbIsNAvUpM",
        "channel": "Polyfjord",
        "duration": "15:13"
      },
      {
        "title": "Tutorial: Making a Mechanical Walking Creature in Blender",
        "embedUrl": "https://www.youtube.com/embed/ktXD_WRMY8E",
        "sourceUrl": "https://www.youtube.com/watch?v=ktXD_WRMY8E",
        "channel": "Polyfjord",
        "duration": "54:35"
      }
    ]
  },
  {
    "id": "motion-gleb-alexandrov",
    "title": "Gleb Alexandrov (Creative Shrimp)",
    "url": "https://www.creativeshrimp.com/",
    "category": "3D·블렌더",
    "tags": [
      "유럽",
      "Blender",
      "SF·사이버펑크",
      "단편 영화"
    ],
    "shortDesc": "Blender · 시네마틱 라이팅 · 하드서페이스",
    "anatomy": "블렌더 포토리얼 라이팅, 볼류메트릭 안개, 하드서페이스 SF 모델링의 교과서. 영화적 빛과 어둠의 대비로 씬의 밀도를 끌어올리는 기법이 탁월하다.",
    "principle": "벨라루스·유럽 · Creative Shrimp 공동 창립자. Aidy Burrows와 함께 블렌더 시네마틱 라이팅·스페이스 VFX 마스터클래스 제작.",
    "imageUrl": "/captures/motion/motion-gleb-alexandrov.jpg",
    "majorCategory": "MOTION",
    "group": "3D·블렌더",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Hard-surface Modeling in Blender Intro!",
        "embedUrl": "https://www.youtube.com/embed/gtZ_qpmIf84",
        "sourceUrl": "https://www.youtube.com/watch?v=gtZ_qpmIf84",
        "channel": "Gleb Alexandrov",
        "duration": "10:13"
      },
      {
        "title": "EEVEE Realistic Lighting and Rendering | Official Trailer",
        "embedUrl": "https://www.youtube.com/embed/xn_KIHvHsMs",
        "sourceUrl": "https://www.youtube.com/watch?v=xn_KIHvHsMs",
        "channel": "Creative Shrimp",
        "duration": "4:51"
      },
      {
        "title": "Blender Lighting Tutorial (from Cinematic Lighting course) | (1/5)",
        "embedUrl": "https://www.youtube.com/embed/1lsuB-teZ0E",
        "sourceUrl": "https://www.youtube.com/watch?v=1lsuB-teZ0E",
        "channel": "Gleb Alexandrov",
        "duration": "19:20"
      }
    ]
  },
  {
    "id": "motion-ducky-3d",
    "title": "Ducky 3D",
    "url": "https://www.ducky3d.com/",
    "category": "3D·블렌더",
    "tags": [
      "북미",
      "Blender",
      "3D 루프·시뮬레이션",
      "SF·사이버펑크"
    ],
    "shortDesc": "Blender · Geometry Nodes · 추상 모션",
    "anatomy": "블렌더 지오메트리 노드(Geometry Nodes)와 셰이더만으로 SF 루프, 사이버펑크 터널, 리드미컬한 3D 모션 그래픽을 빠르게 제작하는 실전 테크닉.",
    "principle": "미국 · 블렌더 기반 모션 그래픽 디자이너. Real-time Eevee/Cycles 추상 3D 루프와 프로시저럴 모션 워크플로우 특화.",
    "imageUrl": "/captures/motion/motion-ducky-3d.jpg",
    "majorCategory": "MOTION",
    "group": "3D·블렌더",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "How to Learn Motion Graphics in Blender 2025!",
        "embedUrl": "https://www.youtube.com/embed/7yCBpdNeOnk",
        "sourceUrl": "https://www.youtube.com/watch?v=7yCBpdNeOnk",
        "channel": "Ducky 3D",
        "duration": "9:27"
      },
      {
        "title": "Cinematic Sci-Fi Loop With Geometry Nodes (Blender Tutorial)",
        "embedUrl": "https://www.youtube.com/embed/KyTXFZGgtDM",
        "sourceUrl": "https://www.youtube.com/watch?v=KyTXFZGgtDM",
        "channel": "Ducky 3D",
        "duration": "13:39"
      },
      {
        "title": "Animate Gradients in Blender Like After Effects!",
        "embedUrl": "https://www.youtube.com/embed/I4sAzxbJVCQ",
        "sourceUrl": "https://www.youtube.com/watch?v=I4sAzxbJVCQ",
        "channel": "Ducky 3D",
        "duration": "15:12"
      }
    ]
  },
  {
    "id": "motion-six-n-five",
    "title": "Six N. Five",
    "url": "https://sixnfive.com/",
    "category": "3D·블렌더",
    "tags": [
      "유럽",
      "Cinema 4D",
      "3D 루프·시뮬레이션",
      "브랜드 필름"
    ],
    "shortDesc": "Cinema 4D · 건축적 3D · 서정적 스틸·모션",
    "anatomy": "Ezequiel Pini가 이끄는 바르셀로나 3D 디자인 스튜디오. 초현실적이면서도 시적인 건축 공간, 정갈한 빛과 그림자, 마이크로소프트 Windows 11/프리미엄 폰트 비주얼로 유명.",
    "principle": "스페인 · 바르셀로나 기반 컨템포러리 3D 아트 스튜디오. 순수 미술과 상업 3D 모션의 경계에서 미니멀하고 우아한 공간 미학 구축.",
    "imageUrl": "/captures/motion/motion-six-n-five.jpg",
    "majorCategory": "MOTION",
    "group": "3D·블렌더",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Microsoft Premium Fonts",
        "embedUrl": "https://www.youtube.com/embed/J4kEL8cv87E",
        "sourceUrl": "https://www.youtube.com/watch?v=J4kEL8cv87E",
        "channel": "Ezequiel Pini / Six N. Five",
        "duration": "2:04"
      },
      {
        "title": "The Circle by Six N. Five",
        "embedUrl": "https://www.youtube.com/embed/y-APimqCIIs",
        "sourceUrl": "https://www.youtube.com/watch?v=y-APimqCIIs",
        "channel": "STIR",
        "duration": "1:16"
      },
      {
        "title": "Species",
        "embedUrl": "https://www.youtube.com/embed/8ctJYvUY2ZU",
        "sourceUrl": "https://www.youtube.com/watch?v=8ctJYvUY2ZU",
        "channel": "Ezequiel Pini / Six N. Five",
        "duration": "1:53"
      }
    ]
  },
  {
    "id": "motion-maxim-zhestkov",
    "title": "Maxim Zhestkov",
    "url": "https://zhestkov.studio/",
    "category": "3D·블렌더",
    "tags": [
      "유럽",
      "Houdini",
      "3D 루프·시뮬레이션",
      "미디어 아트"
    ],
    "shortDesc": "Houdini · 파티클 시뮬레이션 · 아트 필름",
    "anatomy": "수백만 개의 구체와 입자가 건축 공간 안에서 파도치고 응집하는 조각적 시뮬레이션 아트 필름(Elements, Computations, Modules)의 대가.",
    "principle": "유럽 · 디지털 아티스트·필름 디렉터(Zhestkov.Studio). 색상·소리·물리 법칙을 하나의 디지털 조각으로 통합하는 실험 필름 제작.",
    "imageUrl": "/captures/motion/motion-maxim-zhestkov.jpg",
    "majorCategory": "MOTION",
    "group": "3D·블렌더",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "‘Computations’ (2019) by Maxim Zhestkov",
        "embedUrl": "https://www.youtube.com/embed/kcN5txrWhgA",
        "sourceUrl": "https://www.youtube.com/watch?v=kcN5txrWhgA",
        "channel": "STIR",
        "duration": "3:43"
      },
      {
        "title": "Elements - Art film by Maxim Zhestkov",
        "embedUrl": "https://www.youtube.com/embed/HmDuHwJL02Y",
        "sourceUrl": "https://www.youtube.com/watch?v=HmDuHwJL02Y",
        "channel": "Maxim Zhestkov",
        "duration": "2:24"
      },
      {
        "title": "Modules by Maxim Zhestkov - Launch film",
        "embedUrl": "https://player.vimeo.com/video/823362205?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/823362205",
        "channel": "Zhestkov",
        "duration": "1:31"
      }
    ]
  },
  {
    "id": "motion-zeitguised",
    "title": "Zeitguised",
    "url": "https://zeitguised.com/",
    "category": "3D·블렌더",
    "tags": [
      "유럽",
      "Houdini",
      "Cinema 4D",
      "3D 루프·시뮬레이션",
      "미디어 아트"
    ],
    "shortDesc": "Houdini · Cinema 4D · 초현실 텍스타일 3D",
    "anatomy": "인간·건축·패브릭이 기괴하고도 우아하게 변형되는 아방가르드 3D 아트 스튜디오. 알고리즘 기반의 유기적 모션과 독창적인 텍스처 실험이 돋보인다.",
    "principle": "독일 · 베를린 기반 아트·디자인 스튜디오(자매 상업 브랜드 Foam Studio). 실험적 단편과 럭셔리 패션/테크 모션의 선구자.",
    "imageUrl": "/captures/motion/motion-zeitguised.jpg",
    "majorCategory": "MOTION",
    "group": "3D·블렌더",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Peripetics by Zeitguised",
        "embedUrl": "https://www.youtube.com/embed/IzTn9dKHuI4",
        "sourceUrl": "https://www.youtube.com/watch?v=IzTn9dKHuI4",
        "channel": "joao197474",
        "duration": "3:21"
      },
      {
        "title": "Murano//HUD:$ync.DF",
        "embedUrl": "https://player.vimeo.com/video/1205878067?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1205878067",
        "channel": "ZEITGUISED",
        "duration": "1:03"
      },
      {
        "title": "Fire, forget with Me",
        "embedUrl": "https://player.vimeo.com/video/1155609237?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1155609237",
        "channel": "ZEITGUISED",
        "duration": "10:38"
      }
    ]
  },
  {
    "id": "motion-antoni-tudisco",
    "title": "Antoni Tudisco",
    "url": "https://www.antonitudisco.com/",
    "category": "3D·블렌더",
    "tags": [
      "유럽",
      "Cinema 4D",
      "3D 루프·시뮬레이션",
      "브랜드 필름"
    ],
    "shortDesc": "Cinema 4D · Octane · 초현실 캐릭터 3D",
    "anatomy": "초현실적 질감, 과감한 팝 컬러, 기이한 3D 캐릭터와 스니커즈·패션 오브제를 결합한 강렬한 비주얼. 나이키·베르사체·MTV 등 글로벌 브랜드와 협업.",
    "principle": "독일 · 함부르크 기반 필리핀-이탈리아계 3D 디렉터·디지털 아티스트. 유머와 초현실주의가 공존하는 하이 임팩트 3D 모션.",
    "imageUrl": "/captures/motion/motion-antoni-tudisco.jpg",
    "majorCategory": "MOTION",
    "group": "3D·블렌더",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Antoni Tudisco at GIOLABS: Opening Interview",
        "embedUrl": "https://www.youtube.com/embed/rhiAc90asxE",
        "sourceUrl": "https://www.youtube.com/watch?v=rhiAc90asxE",
        "channel": "GIOLABS - Digital Art Center Luxembourg",
        "duration": "1:31"
      },
      {
        "title": "NIKE CONCEPT BY ANTONI TUDISCO",
        "embedUrl": "https://player.vimeo.com/video/28911402?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/28911402",
        "channel": "Antoni Tudisco",
        "duration": "0:21"
      },
      {
        "title": "ANTONI TUDISCO x PHILIPPINES ART TRIP",
        "embedUrl": "https://player.vimeo.com/video/26853508?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/26853508",
        "channel": "Antoni Tudisco",
        "duration": "1:19"
      }
    ]
  },
  {
    "id": "motion-cornelius-dammrich",
    "title": "Cornelius Dämmrich",
    "url": "https://corneliusdammrich.com/",
    "category": "3D·블렌더",
    "tags": [
      "유럽",
      "Cinema 4D",
      "SF·사이버펑크",
      "단편 영화"
    ],
    "shortDesc": "Cinema 4D · Octane · 초고밀도 SF 씬",
    "anatomy": "「52Hz」, 「6088AD」 등 압도적 디테일의 근미래 디스토피아 실내·우주 환경을 구축하는 3D 아티스트. 소품 배치, 먼지·마모 텍스처링, 시네마틱 스토리텔링의 극치.",
    "principle": "독일 · 쾰른 기반 3D 환경 아티스트. 단일 프레임 안에 서사가 가득 담긴 초고밀도 SF 씬과 제작 브레이크다운으로 유명.",
    "imageUrl": "/captures/motion/motion-cornelius-dammrich.jpg",
    "majorCategory": "MOTION",
    "group": "3D·블렌더",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Making of 6088AD",
        "embedUrl": "https://www.youtube.com/embed/om2C1zkqSkA",
        "sourceUrl": "https://www.youtube.com/watch?v=om2C1zkqSkA",
        "channel": "Cornelius Dammrich",
        "duration": "1:34:18"
      },
      {
        "title": "52Hz Breakdown",
        "embedUrl": "https://www.youtube.com/embed/laI7oe_w3e0",
        "sourceUrl": "https://www.youtube.com/watch?v=laI7oe_w3e0",
        "channel": "Cornelius Dammrich",
        "duration": "1:43"
      },
      {
        "title": "How Cornelius Dämmrich Creates Stunning 3D Art | Artist Interview",
        "embedUrl": "https://www.youtube.com/embed/KST-UWqU-FA",
        "sourceUrl": "https://www.youtube.com/watch?v=KST-UWqU-FA",
        "channel": "Max Schwugier",
        "duration": "2:12:31"
      }
    ]
  },
  {
    "id": "motion-jayse-hansen",
    "title": "Jayse Hansen",
    "url": "https://jayse.tv/",
    "category": "SF·영화 UI",
    "tags": [
      "북미",
      "FUI·VFX",
      "After Effects",
      "SF·사이버펑크"
    ],
    "shortDesc": "FUI · After Effects · Cinema 4D · Figma",
    "anatomy": "「아이언맨」 헬멧 내부 HUD, 「어벤져스」 헬리캐리어 인터페이스, 「스타워즈」, 「트론: 아레스」 FUI를 설계한 할리우드 대표 FUI 디자이너.",
    "principle": "미국 · 미국 FUI 디자이너·아트 디렉터. 실제 항공·군사 계기판 논리를 SF 인터페이스에 접목해 설득력 있는 미래 화면을 만든다.",
    "imageUrl": "/captures/motion/motion-jayse-hansen.jpg",
    "majorCategory": "MOTION",
    "group": "SF·영화 UI",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "TRON Ares' Secret Workflow: Figma to After Effects with Jayse Hansen & Darby Faccinto",
        "embedUrl": "https://www.youtube.com/embed/1IHZ6LpSHik",
        "sourceUrl": "https://www.youtube.com/watch?v=1IHZ6LpSHik",
        "channel": "Jake In Motion",
        "duration": "1:03:15"
      },
      {
        "title": "All Iron Man HUD Scenes (up to Endgame)",
        "embedUrl": "https://www.youtube.com/embed/E7-o6a0OUHY",
        "sourceUrl": "https://www.youtube.com/watch?v=E7-o6a0OUHY",
        "channel": "BruceKenobi",
        "duration": "16:33"
      },
      {
        "title": "The hidden craft of interface design in modern film ft. Jayse Hansen | Config 2026",
        "embedUrl": "https://www.youtube.com/embed/MhSXeoBpsgk",
        "sourceUrl": "https://www.youtube.com/watch?v=MhSXeoBpsgk",
        "channel": "Figma",
        "duration": "25:35"
      }
    ]
  },
  {
    "id": "motion-cantina-creative",
    "title": "Cantina Creative",
    "url": "https://cantinacreative.com/",
    "category": "SF·영화 UI",
    "tags": [
      "북미",
      "FUI·VFX",
      "After Effects",
      "SF·사이버펑크"
    ],
    "shortDesc": "영화 FUI · VFX · 홀로그램 그래픽",
    "anatomy": "마블 「어벤져스: 에이지 오브 울트론」, 「아이언맨 2·3」, 「헝거게임」, 「가디언즈 오브 갤럭시」의 정교한 3D 홀로그램 UI와 VFX 합성 전문.",
    "principle": "미국 · LA·밴쿠버 기반 VFX·디자인 스튜디오. 할리우드 블록버스터의 최첨단 SF 인터페이스와 HUD 시퀀스 제작.",
    "imageUrl": "/captures/motion/motion-cantina-creative.jpg",
    "majorCategory": "MOTION",
    "group": "SF·영화 UI",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Avengers Age of Ultron GFX Reel | Cantina Creative",
        "embedUrl": "https://www.youtube.com/embed/LWvm1xHucN4",
        "sourceUrl": "https://www.youtube.com/watch?v=LWvm1xHucN4",
        "channel": "Cantina Creative",
        "duration": "2:40"
      },
      {
        "title": "Hunger Games Mockingjay Part 1 VFX Reel | Cantina Creative",
        "embedUrl": "https://www.youtube.com/embed/2KsvN_ZlFng",
        "sourceUrl": "https://www.youtube.com/watch?v=2KsvN_ZlFng",
        "channel": "Cantina Creative",
        "duration": "1:39"
      },
      {
        "title": "CantinaCreative_VFX_ShotCaller",
        "embedUrl": "https://player.vimeo.com/video/1242638179?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1242638179",
        "channel": "Cantina Creative",
        "duration": "1:34"
      }
    ]
  },
  {
    "id": "motion-perception",
    "title": "Perception",
    "url": "https://vimeo.com/experienceperception",
    "category": "SF·영화 UI",
    "tags": [
      "북미",
      "FUI·VFX",
      "After Effects",
      "SF·사이버펑크",
      "타이틀 시퀀스"
    ],
    "shortDesc": "영화 FUI · 마블 타이틀 · 미래 UX",
    "anatomy": "「블랙 팬서」 와칸다 기술, 「아이언맨 2」 스타크 엑스포, 「판타스틱 4: 퍼스트 스텝스」 타이틀까지 마블 시네마틱 유니버스 FUI·타이틀의 핵심 파트너.",
    "principle": "미국 · 뉴욕 기반 디자인 랩. 할리우드 SF 영화 속 미래 기술 UI 설계와 동시에 실제 자동차·테크 기업의 차세대 UX를 컨설팅.",
    "imageUrl": "/captures/motion/motion-perception.jpg",
    "majorCategory": "MOTION",
    "group": "SF·영화 UI",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "How to: Iron Man 2 VFX Before and After HD Version",
        "embedUrl": "https://www.youtube.com/embed/6lXfrjPAF6o",
        "sourceUrl": "https://www.youtube.com/watch?v=6lXfrjPAF6o",
        "channel": "PERCEPTION",
        "duration": "1:11"
      },
      {
        "title": "Perception's Most-Watched Title Sequences",
        "embedUrl": "https://www.youtube.com/embed/Emtr02XulUw",
        "sourceUrl": "https://www.youtube.com/watch?v=Emtr02XulUw",
        "channel": "PERCEPTION",
        "duration": "24:25"
      },
      {
        "title": "\"Fantastic Four: First Steps\" Official Title Sequence",
        "embedUrl": "https://player.vimeo.com/video/1127982731?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1127982731",
        "channel": "Perception",
        "duration": "1:54"
      }
    ]
  },
  {
    "id": "motion-blind",
    "title": "Blind",
    "url": "https://blind.com/",
    "category": "SF·영화 UI",
    "tags": [
      "북미",
      "After Effects",
      "Cinema 4D",
      "브랜드 필름"
    ],
    "shortDesc": "모션 디자인 · 브랜드 전략 · 상업 필름",
    "anatomy": "Chris Do가 설립한 LA 모션 디자인의 전설적 스튜디오. Xbox, PlayStation, 방송 패키지 및 실험적 타이포·실사 합성 모션으로 업계 초기 문법을 정립.",
    "principle": "미국 · 산타모니카 기반 브랜드·모션 디자인 에이전시. 디자인 비즈니스 교육 플랫폼 The Futur의 모태가 된 스튜디오.",
    "imageUrl": "/captures/motion/motion-blind.jpg",
    "majorCategory": "MOTION",
    "group": "SF·영화 UI",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Embracing Change: Chris Do and the Work of Blind",
        "embedUrl": "https://www.youtube.com/embed/W0JoQ_Zewss",
        "sourceUrl": "https://www.youtube.com/watch?v=W0JoQ_Zewss",
        "channel": "LinkedIn Learning",
        "duration": "7:59"
      },
      {
        "title": "Xbox - 2002 \"Life Is Short\" TV Ad - Xbox: The Difference",
        "embedUrl": "https://www.youtube.com/embed/Hu_0GdXW904",
        "sourceUrl": "https://www.youtube.com/watch?v=Hu_0GdXW904",
        "channel": "Pure Xbox",
        "duration": "0:52"
      }
    ]
  },
  {
    "id": "motion-spov",
    "title": "Spov",
    "url": "https://vimeo.com/spov",
    "category": "SF·영화 UI",
    "tags": [
      "유럽",
      "FUI·VFX",
      "After Effects",
      "SF·사이버펑크"
    ],
    "shortDesc": "게임·SF FUI · 밀리터리 HUD · 모션 그래픽",
    "anatomy": "「콜 오브 듀티」, 「타이탄폴」 시리즈의 날카로운 전술 브리핑 화면, 데이터 시각화, SF 밀리터리 HUD 모션 그래픽으로 독보적인 입지를 구축.",
    "principle": "영국 · 런던 기반 모션·디자인 스튜디오. AAA SF 게임 시네마틱과 영화·방송용 하이테크 인터페이스 그래픽 특화.",
    "imageUrl": "/captures/motion/motion-spov.jpg",
    "majorCategory": "MOTION",
    "group": "SF·영화 UI",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Stand By For Titanfall",
        "embedUrl": "https://www.youtube.com/embed/KDDdLxTT8aI",
        "sourceUrl": "https://www.youtube.com/watch?v=KDDdLxTT8aI",
        "channel": "Sean Glynn",
        "duration": "0:15"
      }
    ]
  },
  {
    "id": "motion-blr-vfx",
    "title": "BLR VFX (Big Lazy Robot)",
    "url": "https://blrvfx.com/",
    "category": "SF·영화 UI",
    "tags": [
      "유럽",
      "FUI·VFX",
      "Houdini",
      "SF·사이버펑크",
      "단편 영화"
    ],
    "shortDesc": "SF 로봇 단편 · VFX · 포토리얼 3D",
    "anatomy": "거칠고 묵직한 메카닉·전투 로봇 단편 「Keloid」로 전 세계 SF 팬들에게 충격을 준 스튜디오. 웨더링된 금속 질감, 현실적 카메라 흔들림, 로봇 연출의 최고 레퍼런스.",
    "principle": "스페인 · 바르셀로나 기반 VFX·CG 프로덕션. 사이버펑크·메카닉 세계관의 단편 필름과 글로벌 게임 트레일러 제작.",
    "imageUrl": "/captures/motion/motion-blr-vfx.jpg",
    "majorCategory": "MOTION",
    "group": "SF·영화 UI",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Keloid - Big Lazy Robot",
        "embedUrl": "https://www.youtube.com/embed/1Nc8a9gnDso",
        "sourceUrl": "https://www.youtube.com/watch?v=1Nc8a9gnDso",
        "channel": "BLR VFX",
        "duration": "3:07"
      },
      {
        "title": "[AI 4K 60FPS] Keloid Trailer Part II - Big Lazy Robot",
        "embedUrl": "https://www.youtube.com/embed/6EQFDUnlFtM",
        "sourceUrl": "https://www.youtube.com/watch?v=6EQFDUnlFtM",
        "channel": "KLEMA",
        "duration": "6:15"
      }
    ]
  },
  {
    "id": "motion-imaginary-forces",
    "title": "Imaginary Forces",
    "url": "https://imaginaryforces.com/",
    "category": "타이틀 시퀀스",
    "tags": [
      "북미",
      "After Effects",
      "Cinema 4D",
      "타이틀 시퀀스",
      "키네틱 타이포"
    ],
    "shortDesc": "타이틀 시퀀스 · 키네틱 타이포 · 필름",
    "anatomy": "「기묘한 이야기(Stranger Things)」, 「매드맨」, 「보드워크 엠파이어」 등 시대를 대표하는 오프닝 타이틀 제작. 타이포그래피만으로 장르의 분위기를 장악한다.",
    "principle": "미국 · LA·뉴욕 기반 디자인·프로덕션 컴퍼니. Kyle Cooper와 함께 출발해 현대 영화·TV 타이틀 디자인의 역사를 써온 스튜디오.",
    "imageUrl": "/captures/motion/motion-imaginary-forces.jpg",
    "majorCategory": "MOTION",
    "group": "타이틀 시퀀스",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Stranger Things | Title Sequence [HD] | Netflix",
        "embedUrl": "https://www.youtube.com/embed/-RcPZdihrp4",
        "sourceUrl": "https://www.youtube.com/watch?v=-RcPZdihrp4",
        "channel": "Stranger Things",
        "duration": "0:54"
      },
      {
        "title": "Mad Men - Opening Intro - Imaginary Forces",
        "embedUrl": "https://www.youtube.com/embed/BIQTfwBDxnM",
        "sourceUrl": "https://www.youtube.com/watch?v=BIQTfwBDxnM",
        "channel": "Se Busca Creativo",
        "duration": "0:40"
      },
      {
        "title": "WAR — Main Title Sequence | Imaginary Forces",
        "embedUrl": "https://www.youtube.com/embed/kTW7f0djPGI",
        "sourceUrl": "https://www.youtube.com/watch?v=kTW7f0djPGI",
        "channel": "Imaginary Forces",
        "duration": "0:46"
      }
    ]
  },
  {
    "id": "motion-prologue",
    "title": "Prologue (Kyle Cooper)",
    "url": "https://www.prologue.com/",
    "category": "타이틀 시퀀스",
    "tags": [
      "북미",
      "After Effects",
      "FUI·VFX",
      "타이틀 시퀀스"
    ],
    "shortDesc": "타이틀 시퀀스 · 아날로그 필름 · 3D",
    "anatomy": "「세븐(Se7en)」으로 현대 타이틀 시퀀스 장르를 창시한 거장 Kyle Cooper의 스튜디오. 「스파이더맨」, 「워킹 데드」, 「아메리칸 호러 스토리」 등 150편 이상 제작.",
    "principle": "미국 · LA 기반 필름·타이틀 디자인 스튜디오. 필름 스크래치·아날로그 질감과 강렬한 편집 리듬으로 관객을 단숨에 몰입시킨다.",
    "imageUrl": "/captures/motion/motion-prologue.jpg",
    "majorCategory": "MOTION",
    "group": "타이틀 시퀀스",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "TALES OF THE WALKING DEAD | All Season 1 Official Opening Credits / Intros",
        "embedUrl": "https://www.youtube.com/embed/V6g-ZwKoRbA",
        "sourceUrl": "https://www.youtube.com/watch?v=V6g-ZwKoRbA",
        "channel": "CHRONICLE KAI",
        "duration": "1:33"
      },
      {
        "title": "Se7en (1995) title sequence",
        "embedUrl": "https://www.youtube.com/embed/-BJkDyCdw0c",
        "sourceUrl": "https://www.youtube.com/watch?v=-BJkDyCdw0c",
        "channel": "MovieTitles",
        "duration": "2:32"
      },
      {
        "title": "Spider-Man Main Titles",
        "embedUrl": "https://www.youtube.com/embed/1f5ykkGJvMU",
        "sourceUrl": "https://www.youtube.com/watch?v=1f5ykkGJvMU",
        "channel": "Chaos Lupin",
        "duration": "3:24"
      }
    ]
  },
  {
    "id": "motion-danny-yount",
    "title": "Danny Yount",
    "url": "https://dannyyount.com/",
    "category": "타이틀 시퀀스",
    "tags": [
      "북미",
      "After Effects",
      "Cinema 4D",
      "타이틀 시퀀스"
    ],
    "shortDesc": "타이틀 시퀀스 · 실사·2D/3D 하이브리드",
    "anatomy": "「키스 키스 뱅뱅」, 「셜록 홈즈」, 「식스 핏 언더」, 「아이언맨」 엔드 타이틀 디렉터. 스타일리시한 실루엣, 인쇄 텍스처, 경쾌한 그래픽 리듬이 특징.",
    "principle": "미국 · LA 기반 크리에이티브 디렉터·디자이너(Prologue 출신). 에미상 수상작 다수를 보유한 타이틀 디자인의 핵심 인물.",
    "imageUrl": "/captures/motion/motion-danny-yount.jpg",
    "majorCategory": "MOTION",
    "group": "타이틀 시퀀스",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Intuitive Surgical : DaVinci Xi",
        "embedUrl": "https://player.vimeo.com/video/781284643?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/781284643",
        "channel": "Danny Yount",
        "duration": "2:04"
      },
      {
        "title": "THE BASTARD EXECUTIONER :30",
        "embedUrl": "https://player.vimeo.com/video/781160500?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/781160500",
        "channel": "Danny Yount",
        "duration": "0:35"
      },
      {
        "title": "THE BASTARD EXECUTIONER promo",
        "embedUrl": "https://player.vimeo.com/video/780851293?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/780851293",
        "channel": "Danny Yount",
        "duration": "0:35"
      }
    ]
  },
  {
    "id": "motion-yuco",
    "title": "Yu+co",
    "url": "https://www.yuco.com/",
    "category": "타이틀 시퀀스",
    "tags": [
      "북미",
      "After Effects",
      "FUI·VFX",
      "타이틀 시퀀스"
    ],
    "shortDesc": "타이틀 시퀀스 · 영화 시네마틱 · VFX",
    "anatomy": "Garson Yu가 이끄는 할리우드 타이틀·디자인 스튜디오. 「왓치맨」, 「더 퍼시픽」, 「헐크」, 「라이프 오브 파이」 등 회화적이고 서사 깊은 오프닝 시퀀스로 유명.",
    "principle": "미국 · 할리우드 기반 디자인 스튜디오. 영화 타이틀, 대형 전시 미디어 설치, 인터랙티브 브랜드 필름을 아우른다.",
    "imageUrl": "/captures/motion/motion-yuco.jpg",
    "majorCategory": "MOTION",
    "group": "타이틀 시퀀스",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "The Pacific Intro (HBO)",
        "embedUrl": "https://www.youtube.com/embed/9ahVL4u6rmI",
        "sourceUrl": "https://www.youtube.com/watch?v=9ahVL4u6rmI",
        "channel": "Rambofish",
        "duration": "2:50"
      },
      {
        "title": "Hulk Title Sequence",
        "embedUrl": "https://www.youtube.com/embed/P6pXpBxotUA",
        "sourceUrl": "https://www.youtube.com/watch?v=P6pXpBxotUA",
        "channel": "Samuel Valderas",
        "duration": "4:20"
      }
    ]
  },
  {
    "id": "motion-momoco",
    "title": "Momoco",
    "url": "https://momoco.co.uk/",
    "category": "타이틀 시퀀스",
    "tags": [
      "유럽",
      "After Effects",
      "타이틀 시퀀스",
      "키네틱 타이포"
    ],
    "shortDesc": "영국 드라마 타이틀 · 틸트시프트 · 타이포",
    "anatomy": "BBC 「셜록(Sherlock)」의 틸트시프트 런던 오프닝과 「더 캡처」, 「포티튜드」 타이틀 제작. 영국 드라마 특유의 지적인 긴장감과 세련된 타이포그래피 연출.",
    "principle": "영국 · 런던 기반 필름·TV 타이틀 디자인 스튜디오(Nic Benns & Miki Kato 설립). BAFTA·에미상 노미네이트 다수.",
    "imageUrl": "/captures/motion/motion-momoco.jpg",
    "majorCategory": "MOTION",
    "group": "타이틀 시퀀스",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "BBC Sherlock Theme Song",
        "embedUrl": "https://www.youtube.com/embed/uzyKkKB7mT4",
        "sourceUrl": "https://www.youtube.com/watch?v=uzyKkKB7mT4",
        "channel": "Johnny Campbell",
        "duration": "6:06"
      },
      {
        "title": "THE CAPTURE 3 Titles",
        "embedUrl": "https://player.vimeo.com/video/1182585101?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1182585101",
        "channel": "MOMOCO  Film Titles",
        "duration": "0:46"
      },
      {
        "title": "UNDER SALT MARSH Titles",
        "embedUrl": "https://player.vimeo.com/video/1179189722?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1179189722",
        "channel": "MOMOCO  Film Titles",
        "duration": "0:45"
      }
    ]
  },
  {
    "id": "motion-digital-kitchen",
    "title": "Digital Kitchen",
    "url": "https://www.thisisdk.com/",
    "category": "타이틀 시퀀스",
    "tags": [
      "북미",
      "After Effects",
      "타이틀 시퀀스",
      "브랜드 필름"
    ],
    "shortDesc": "실사 매크로 촬영 · 타이틀 시퀀스 · 편집",
    "anatomy": "「덱스터(Dexter)」의 소름 돋는 아침 루틴 매크로 오프닝과 「트루 블러드」, 「식스 핏 언더」 타이틀 제작. 일상의 감각적 클로즈업으로 서사를 암시하는 연출의 정석.",
    "principle": "미국 · 시애틀·시카고·LA 기반 크리에이티브 스튜디오. 실사 촬영 기반의 개념적 타이틀과 브랜드 익스피리언스 강자.",
    "imageUrl": "/captures/motion/motion-digital-kitchen.jpg",
    "majorCategory": "MOTION",
    "group": "타이틀 시퀀스",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "True Blood opening 2x2",
        "embedUrl": "https://www.youtube.com/embed/XBm8m9GvS8o",
        "sourceUrl": "https://www.youtube.com/watch?v=XBm8m9GvS8o",
        "channel": "MissVendys1992",
        "duration": "1:25"
      },
      {
        "title": "Opening Credits | Dexter: Original Sin",
        "embedUrl": "https://www.youtube.com/embed/zH5siUUmzPI",
        "sourceUrl": "https://www.youtube.com/watch?v=zH5siUUmzPI",
        "channel": "Dexter Official",
        "duration": "1:39"
      },
      {
        "title": "Morning Routine' Title Sequence | Dexter | SHOWTIME",
        "embedUrl": "https://www.youtube.com/embed/ej8-Rqo-VT4",
        "sourceUrl": "https://www.youtube.com/watch?v=ej8-Rqo-VT4",
        "channel": "SHOWTIME",
        "duration": "1:57"
      }
    ]
  },
  {
    "id": "motion-picturemill",
    "title": "Picturemill",
    "url": "https://www.picturemill.com/",
    "category": "타이틀 시퀀스",
    "tags": [
      "북미",
      "FUI·VFX",
      "After Effects",
      "타이틀 시퀀스"
    ],
    "shortDesc": "공간 트래킹 타이포 · 타이틀 시퀀스 · VFX",
    "anatomy": "데이비드 핀처의 「패닉 룸」에서 건축물 사이에 거대한 3D 타이포를 띄운 공간 트래킹 타이틀의 원조. 「파고」, 「퀸스 갬빗」 등 세련된 영화·시리즈 타이틀 제작.",
    "principle": "미국 · 할리우드 기반 필름 디자인·VFX 스튜디오. 3D 카메라 트래킹과 건축적 타이포그래피 통합 연출에 강점.",
    "imageUrl": "/captures/motion/motion-picturemill.jpg",
    "majorCategory": "MOTION",
    "group": "타이틀 시퀀스",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "A Week Away | Main Title",
        "embedUrl": "https://www.youtube.com/embed/fx1NCnFnwDA",
        "sourceUrl": "https://www.youtube.com/watch?v=fx1NCnFnwDA",
        "channel": "Picturemill",
        "duration": "1:56"
      },
      {
        "title": "Casa De Mi Padre - Cutdown BassAwards",
        "embedUrl": "https://player.vimeo.com/video/55794933?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/55794933",
        "channel": "Picture Mill",
        "duration": "1:59"
      },
      {
        "title": "Can-Am Tour of the Machine VFX Sequence",
        "embedUrl": "https://player.vimeo.com/video/55119569?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/55119569",
        "channel": "Picture Mill",
        "duration": "0:31"
      }
    ]
  },
  {
    "id": "motion-tendril",
    "title": "Tendril",
    "url": "https://tendril.studio/",
    "category": "브랜드·광고 모션",
    "tags": [
      "북미",
      "Houdini",
      "Cinema 4D",
      "브랜드 필름",
      "3D 루프·시뮬레이션"
    ],
    "shortDesc": "Houdini · Cinema 4D · 프로덕트 3D 필름",
    "anatomy": "마이크로소프트 Fluent Design, IBM, 리모와, 나이키의 상징적 3D 브랜드 필름 제작. 유리·빛·추상 조형이 맞물리는 극도로 세련된 테크 브랜드 모션의 기준.",
    "principle": "캐나다 · 토론토·상파울루 기반 디자인·애니메이션 스튜디오. 글로벌 빅테크 기업의 디자인 시스템 필름과 3D 아이덴티티 특화.",
    "imageUrl": "/captures/motion/motion-tendril.jpg",
    "majorCategory": "MOTION",
    "group": "브랜드·광고 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Tendril Studio | Best Of Sizzle Reel",
        "embedUrl": "https://www.youtube.com/embed/S4XaGMbWaHw",
        "sourceUrl": "https://www.youtube.com/watch?v=S4XaGMbWaHw",
        "channel": "Tendril Studio",
        "duration": "1:26"
      },
      {
        "title": "IBM | Sovereign Core",
        "embedUrl": "https://player.vimeo.com/video/1205673882?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1205673882",
        "channel": "Tendril",
        "duration": "0:52"
      },
      {
        "title": "IBM | Concert",
        "embedUrl": "https://player.vimeo.com/video/1205673881?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1205673881",
        "channel": "Tendril",
        "duration": "0:49"
      }
    ]
  },
  {
    "id": "motion-futuredeluxe",
    "title": "FutureDeluxe",
    "url": "https://futuredeluxe.com/",
    "category": "브랜드·광고 모션",
    "tags": [
      "유럽",
      "Houdini",
      "Cinema 4D",
      "브랜드 필름",
      "3D 루프·시뮬레이션"
    ],
    "shortDesc": "Houdini · 실험 CGI · 퓨처 브랜드 모션",
    "anatomy": "나이키 Air Max, 삼성, 애플, 앱솔루트 등을 위한 미래지향적 실험 CGI 제작. 신소재 시뮬레이션, 촉각적 광학 효과, 아트와 커머셜의 경계를 허무는 과감한 비주얼.",
    "principle": "영국 · 런던·LA·뉴욕·시드니 거점 크리에이티브 스튜디오. 디자인·기술·실험 3D를 결합한 미래형 브랜드 비주얼 랩.",
    "imageUrl": "/captures/motion/motion-futuredeluxe.jpg",
    "majorCategory": "MOTION",
    "group": "브랜드·광고 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Unsung Heroes | Zelig Sound, Air Max Dn8 for Nike",
        "embedUrl": "https://www.youtube.com/embed/Jcn5KmTdR8k",
        "sourceUrl": "https://www.youtube.com/watch?v=Jcn5KmTdR8k",
        "channel": "Motionographer®",
        "duration": "0:17"
      },
      {
        "title": "Absolut : A Drop of Love | FutureDeluxe",
        "embedUrl": "https://www.youtube.com/embed/FaWnfkf8d0Q",
        "sourceUrl": "https://www.youtube.com/watch?v=FaWnfkf8d0Q",
        "channel": "Catalysee.live",
        "duration": "1:01"
      },
      {
        "title": "Lovable",
        "embedUrl": "https://player.vimeo.com/video/1249732113?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1249732113",
        "channel": "FutureDeluxe",
        "duration": "1:00"
      }
    ]
  },
  {
    "id": "motion-aixsponza",
    "title": "Aixsponza",
    "url": "https://www.aixsponza.com/",
    "category": "브랜드·광고 모션",
    "tags": [
      "유럽",
      "Houdini",
      "Cinema 4D",
      "브랜드 필름",
      "3D 루프·시뮬레이션"
    ],
    "shortDesc": "Houdini · Cinema 4D · 하이엔드 시뮬레이션",
    "anatomy": "독일 뮌헨 기반의 하이엔드 3D 시뮬레이션·광고 모션 스튜디오. 정교한 유체·입자·기계 시뮬레이션과 나이키·아우디·단편 「Seed」 등으로 유럽 모션계를 대표한다.",
    "principle": "독일 · 뮌헨 기반 디자인·애니메이션 스튜디오. 기술적 완성도와 독일 특유의 정밀한 조형 감각이 결합된 3D 파이프라인 보유.",
    "imageUrl": "/captures/motion/motion-aixsponza.jpg",
    "majorCategory": "MOTION",
    "group": "브랜드·광고 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "CGI VFX Animated Shorts HD׃  “Seed“   by Aixsponza",
        "embedUrl": "https://www.youtube.com/embed/DKNLDfiK3kQ",
        "sourceUrl": "https://www.youtube.com/watch?v=DKNLDfiK3kQ",
        "channel": "Marvel Studios",
        "duration": "3:30"
      },
      {
        "title": "AixSponza Reel Winter2006",
        "embedUrl": "https://www.youtube.com/embed/AUGP2q0CPIM",
        "sourceUrl": "https://www.youtube.com/watch?v=AUGP2q0CPIM",
        "channel": "phamthuy2001",
        "duration": "3:07"
      },
      {
        "title": "Nike Colorway - Creative Animation Popping",
        "embedUrl": "https://player.vimeo.com/video/1239888489?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1239888489",
        "channel": "Aixsponza",
        "duration": "0:06"
      }
    ]
  },
  {
    "id": "motion-found-studio",
    "title": "Found Studio",
    "url": "https://found-studio.com/",
    "category": "브랜드·광고 모션",
    "tags": [
      "유럽",
      "Houdini",
      "Cinema 4D",
      "브랜드 필름"
    ],
    "shortDesc": "Houdini · 럭셔리 CGI · 촉각적 머티리얼",
    "anatomy": "런던의 럭셔리·테크 제품 3D 모션 강자. 빛의 굴절, 매크로 질감, 후디니 프로시저럴 시뮬레이션으로 향수·주얼리·하드웨어의 물성을 극대화한다.",
    "principle": "영국 · 런던 기반 크리에이티브 스튜디오. 오프라인 전시 필름, 하이엔드 럭셔리 캠페인, 기술 기반 디자인 증폭(Design Amplification) 전문.",
    "imageUrl": "/captures/motion/motion-found-studio.jpg",
    "majorCategory": "MOTION",
    "group": "브랜드·광고 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Design Amplification | Found Studio | OFFF HIVE 2026",
        "embedUrl": "https://www.youtube.com/embed/pcvAp5-TLu8",
        "sourceUrl": "https://www.youtube.com/watch?v=pcvAp5-TLu8",
        "channel": "Houdini",
        "duration": "40:13"
      },
      {
        "title": "FOUND SPLASHREEL_JUNE26",
        "embedUrl": "https://player.vimeo.com/video/1197733352?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1197733352",
        "channel": "Found",
        "duration": "0:30"
      },
      {
        "title": "FOUND_Homepage Splash reel_Mobile",
        "embedUrl": "https://player.vimeo.com/video/1201442756?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1201442756",
        "channel": "Found",
        "duration": "0:21"
      }
    ]
  },
  {
    "id": "motion-panoply",
    "title": "Panoply",
    "url": "https://www.panoply.co.uk/",
    "category": "브랜드·광고 모션",
    "tags": [
      "유럽",
      "Houdini",
      "브랜드 필름",
      "3D 루프·시뮬레이션"
    ],
    "shortDesc": "Houdini · 디자인 드리븐 CGI · 사운드",
    "anatomy": "후디니 기반의 대담한 추상 3D 시뮬레이션과 건축적 구도가 돋보이는 런던 스튜디오. 「Genesis」 등 강렬한 에너지와 기하학적 질서가 공존하는 브랜드 필름 제작.",
    "principle": "영국 · 런던 기반 크리에이티브 프로덕션. FMX·OFFF 등 국제 모션 컨퍼런스에서 매번 주목받는 Houdini 파이프라인 선도 스튜디오.",
    "imageUrl": "/captures/motion/motion-panoply.jpg",
    "majorCategory": "MOTION",
    "group": "브랜드·광고 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Designing for Impact | Panoply | FMX HIVE 2023",
        "embedUrl": "https://www.youtube.com/embed/DRAFl8hMkIg",
        "sourceUrl": "https://www.youtube.com/watch?v=DRAFl8hMkIg",
        "channel": "Houdini",
        "duration": "48:53"
      },
      {
        "title": "Genesis",
        "embedUrl": "https://www.youtube.com/embed/zaeduiHJ6Ww",
        "sourceUrl": "https://www.youtube.com/watch?v=zaeduiHJ6Ww",
        "channel": "PANOPLY",
        "duration": "0:31"
      },
      {
        "title": "Manifold Realities | Panoply | OFFF HIVE 2025",
        "embedUrl": "https://www.youtube.com/embed/jHMokmNf50A",
        "sourceUrl": "https://www.youtube.com/watch?v=jHMokmNf50A",
        "channel": "Houdini",
        "duration": "40:38"
      }
    ]
  },
  {
    "id": "motion-builders-club",
    "title": "Builders Club",
    "url": "https://builders-club.com/",
    "category": "브랜드·광고 모션",
    "tags": [
      "유럽",
      "Cinema 4D",
      "Houdini",
      "브랜드 필름"
    ],
    "shortDesc": "Cinema 4D · 위트 있는 CGI · 패션·스니커즈",
    "anatomy": "나이키 ISPA, 온 러닝(On Running), 에스티 로더 등의 재치 있고 초현실적인 3D 캠페인 제작. 장난스러운 물리 연출과 세련된 아트 디렉션의 조화가 탁월하다.",
    "principle": "영국 · 런던·뉴욕 기반 크리에이티브 스튜디오. 3D, 실사, AI 실험을 자유롭게 넘나드는 컨템포러리 패션·스포츠 모션 전문.",
    "imageUrl": "/captures/motion/motion-builders-club.jpg",
    "majorCategory": "MOTION",
    "group": "브랜드·광고 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "On Running | Cloudgo",
        "embedUrl": "https://player.vimeo.com/video/740782208?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/740782208",
        "channel": "Builders Club",
        "duration": "1:03"
      },
      {
        "title": "Estée Lauder | Luxury Fragrance",
        "embedUrl": "https://player.vimeo.com/video/610832907?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/610832907",
        "channel": "Builders Club",
        "duration": "0:41"
      },
      {
        "title": "Nike ISPA | The Road Warrior",
        "embedUrl": "https://player.vimeo.com/video/446493477?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/446493477",
        "channel": "Builders Club",
        "duration": "1:19"
      }
    ]
  },
  {
    "id": "motion-notreal",
    "title": "NotReal",
    "url": "https://notreal.tv/",
    "category": "브랜드·광고 모션",
    "tags": [
      "남미·오세아니아",
      "Cinema 4D",
      "브랜드 필름",
      "3D 루프·시뮬레이션"
    ],
    "shortDesc": "Cinema 4D · 감각적 3D 컬러 · UI 모션",
    "anatomy": "마이크로소프트(Outlook/365), One Club, 스포티파이 등과 협업한 부에노스아이레스 스튜디오. 따뜻하고 생동감 있는 색채와 말랑한 3D 오브제 모션이 시그니처.",
    "principle": "아르헨티나 · 부에노스아이레스·마드리드 기반 크리에이티브 스튜디오(Milton Gonzalez & Valeria Moreiro 설립). 감성적 디자인 디렉션 강자.",
    "imageUrl": "/captures/motion/motion-notreal.jpg",
    "majorCategory": "MOTION",
    "group": "브랜드·광고 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "NotReal | The One Club for Creativity — Emotion Meets Design",
        "embedUrl": "https://www.youtube.com/embed/Y8kztm0E26g",
        "sourceUrl": "https://www.youtube.com/watch?v=Y8kztm0E26g",
        "channel": "Motionographer®",
        "duration": "0:11"
      },
      {
        "title": "Outlook | a Microsoft Design video",
        "embedUrl": "https://www.youtube.com/embed/dfWTGgi7xAs",
        "sourceUrl": "https://www.youtube.com/watch?v=dfWTGgi7xAs",
        "channel": "Microsoft Design",
        "duration": "1:10"
      }
    ]
  },
  {
    "id": "motion-somei",
    "title": "Somei (晟)",
    "url": "https://somei.studio/",
    "category": "브랜드·광고 모션",
    "tags": [
      "아시아",
      "Houdini",
      "Cinema 4D",
      "SF·사이버펑크",
      "브랜드 필름"
    ],
    "shortDesc": "Houdini · Cinema 4D · 하이옥탄 SF 모션",
    "anatomy": "상하이 기반 아시아 최정상 3D 모션 스튜디오. 에반게리온 콜라보, iQOO, OPPO, 나이키 등에서 폭발적인 카메라 스피드, 메카닉 SF 연출, 사이버네틱 3D를 선보인다.",
    "principle": "중국 · 상하이 기반 디자인·모션 디렉션 스튜디오(Somei Sun 설립). 아시아권 상업 3D 모션의 퀄리티 한계를 끌어올린 팀.",
    "imageUrl": "/captures/motion/motion-somei.jpg",
    "majorCategory": "MOTION",
    "group": "브랜드·광고 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "iQOO 11S | MONSTER INSIDE",
        "embedUrl": "https://player.vimeo.com/video/1005130857?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1005130857",
        "channel": "SOMEI 晟",
        "duration": "1:17"
      },
      {
        "title": "【Evangelion X 钢岚】： DREAM OF EVA",
        "embedUrl": "https://player.vimeo.com/video/988181561?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/988181561",
        "channel": "SOMEI 晟",
        "duration": "1:44"
      },
      {
        "title": "iQOO | NEO 9 : NEO vs 独芯兽",
        "embedUrl": "https://player.vimeo.com/video/914333349?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/914333349",
        "channel": "SOMEI 晟",
        "duration": "2:06"
      }
    ]
  },
  {
    "id": "motion-zunc-studio",
    "title": "Zünc Studio",
    "url": "https://zunc.studio/",
    "category": "브랜드·광고 모션",
    "tags": [
      "북미",
      "Houdini",
      "Cinema 4D",
      "브랜드 필름"
    ],
    "shortDesc": "Houdini · 럭셔리 워치·테크 3D CGI",
    "anatomy": "위블로(Hublot x Jeff Koons), 나이키, 애플 등 초고정밀 럭셔리·테크 CGI 필름 전문. 금속·유리·메커니즘이 숨 쉬듯 움직이는 극사실적 3D 렌더링이 압권.",
    "principle": "미국·유럽 · 글로벌 리모트 기반 하이엔드 CGI·모션 스튜디오. 정밀 제품 시각화부터 추상 브랜드 아이덴티티 필름까지 총괄.",
    "imageUrl": "/captures/motion/motion-zunc-studio.jpg",
    "majorCategory": "MOTION",
    "group": "브랜드·광고 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "NodeFest 2023 | Zunc Studio - Everything Is Figureoutable",
        "embedUrl": "https://www.youtube.com/embed/QvA1AiK-wsI",
        "sourceUrl": "https://www.youtube.com/watch?v=QvA1AiK-wsI",
        "channel": "Node Fest - Australia & New Zealand",
        "duration": "57:42"
      },
      {
        "title": "Zunc Studio",
        "embedUrl": "https://www.youtube.com/embed/dJ7jZ4cUFRs",
        "sourceUrl": "https://www.youtube.com/watch?v=dJ7jZ4cUFRs",
        "channel": "Orpetron",
        "duration": "0:36"
      },
      {
        "title": "Hublot x Jeff Koons: MP-14",
        "embedUrl": "https://player.vimeo.com/video/1229475328?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1229475328",
        "channel": "Zünc Studio",
        "duration": "0:53"
      }
    ]
  },
  {
    "id": "motion-woodblock",
    "title": "Woodblock",
    "url": "https://www.woodblock.tv/",
    "category": "브랜드·광고 모션",
    "tags": [
      "유럽",
      "Cinema 4D",
      "Houdini",
      "브랜드 필름",
      "단편 영화"
    ],
    "shortDesc": "3D 캐릭터 · 내러티브 애니메이션 · 대형 무대 비주얼",
    "anatomy": "베를린 기반의 탄탄한 스토리텔링 3D 애니메이션 스튜디오. 상업 필름부터 라스베이거스 Sphere 초대형 공연 비주얼(Illenium Odyssey)까지 스케일이 남다르다.",
    "principle": "독일 · 베를린·슈투트가르트 기반 애니메이션·디자인 스튜디오. 시네마틱 3D 캐릭터 연출과 대규모 라이브 비주얼 디렉션.",
    "imageUrl": "/captures/motion/motion-woodblock.jpg",
    "majorCategory": "MOTION",
    "group": "브랜드·광고 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Behind the Visuals: ILLENIUM ODYSSEY at Sphere Las Vegas",
        "embedUrl": "https://www.youtube.com/embed/4Zfnt5VajhM",
        "sourceUrl": "https://www.youtube.com/watch?v=4Zfnt5VajhM",
        "channel": "Woodblock and 3 more",
        "duration": "4:54"
      },
      {
        "title": "CGI 3D Animated Spot : \"Corporate ID - KSPG\" - by Woodblock",
        "embedUrl": "https://www.youtube.com/embed/I15ckm7RMtU",
        "sourceUrl": "https://www.youtube.com/watch?v=I15ckm7RMtU",
        "channel": "TheCGBros",
        "duration": "1:11"
      }
    ]
  },
  {
    "id": "motion-2veinte",
    "title": "2veinte",
    "url": "https://www.2veinte.com.ar/",
    "category": "브랜드·광고 모션",
    "tags": [
      "남미·오세아니아",
      "Cinema 4D",
      "2D·셀 애니메이션",
      "브랜드 필름"
    ],
    "shortDesc": "2D·3D 믹스드 미디어 · 캐릭터 · 팝 모션",
    "anatomy": "에너지 넘치는 컬러, 유쾌한 3D 캐릭터, 2D·3D를 거침없이 섞는 믹스드 미디어 연출로 디즈니·MTV·나이키·애플 캠페인을 석권한 부에노스아이레스 스튜디오.",
    "principle": "아르헨티나 · 부에노스아이레스 기반 크리에이티브 스튜디오. 팝하고 리드미컬한 방송 아이덴티티와 캐릭터 모션 디자인의 대표주자.",
    "imageUrl": "/captures/motion/motion-2veinte.jpg",
    "majorCategory": "MOTION",
    "group": "브랜드·광고 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Reel Characters",
        "embedUrl": "https://www.youtube.com/embed/9qyP2SSgu7c",
        "sourceUrl": "https://www.youtube.com/watch?v=9qyP2SSgu7c",
        "channel": "2veinte Studio",
        "duration": "1:26"
      },
      {
        "title": "Disney Television Animation - Mickey Mouse IDs by 2Veinte Studio",
        "embedUrl": "https://www.youtube.com/embed/o705iW-wksw",
        "sourceUrl": "https://www.youtube.com/watch?v=o705iW-wksw",
        "channel": "Disney TVA News",
        "duration": "0:37"
      },
      {
        "title": "2veinte Reel 2022",
        "embedUrl": "https://www.youtube.com/embed/MVYpSls5fIs",
        "sourceUrl": "https://www.youtube.com/watch?v=MVYpSls5fIs",
        "channel": "2veinte",
        "duration": "1:32"
      }
    ]
  },
  {
    "id": "motion-giant-ant",
    "title": "Giant Ant",
    "url": "https://www.giantant.ca/",
    "category": "2D·일러스트 모션",
    "tags": [
      "북미",
      "2D·셀 애니메이션",
      "After Effects",
      "브랜드 필름"
    ],
    "shortDesc": "2D 일러스트 · 셀 애니메이션 · 스토리텔링",
    "anatomy": "밴쿠버의 장인 정신 2D 애니메이션 스튜디오. 따뜻한 손맛이 느껴지는 프레임 바이 프레임 셀 애니메이션, 인간적인 스토리텔링, 완벽한 타이밍 감각이 강점.",
    "principle": "캐나다 · 밴쿠버 기반 크리에이티브 스튜디오. OpenTable, Slack, Airbnb 등 브랜드의 서사를 유쾌하고 깊이 있는 2D 필름으로 구현.",
    "imageUrl": "/captures/motion/motion-giant-ant.jpg",
    "majorCategory": "MOTION",
    "group": "2D·일러스트 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "BassAwards Best Showreel 2014- Giant Ant",
        "embedUrl": "https://www.youtube.com/embed/BzfyX3aTSho",
        "sourceUrl": "https://www.youtube.com/watch?v=BzfyX3aTSho",
        "channel": "BassAwards- International Awards of Motion Graphics, Animation and Broadcast Design",
        "duration": "1:39"
      },
      {
        "title": "OpenTable // Find a Restaurant You Love",
        "embedUrl": "https://player.vimeo.com/video/1163448564?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1163448564",
        "channel": "Giant Ant",
        "duration": "0:30"
      },
      {
        "title": "Giant Ant // Death Metal",
        "embedUrl": "https://player.vimeo.com/video/1115578882?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1115578882",
        "channel": "Giant Ant",
        "duration": "0:58"
      }
    ]
  },
  {
    "id": "motion-golden-wolf",
    "title": "Golden Wolf",
    "url": "https://goldenwolf.tv/",
    "category": "2D·일러스트 모션",
    "tags": [
      "유럽",
      "2D·셀 애니메이션",
      "After Effects",
      "브랜드 필름"
    ],
    "shortDesc": "애니메 스타일 2D · 하이퍼 키네틱 액션",
    "anatomy": "일본 작화(Sakuga)와 스트리트 컬처를 결합한 초고속·고에너지 2D/3D 애니메이션 스튜디오. 코카콜라, 나이키, 마블, 릭 앤 모티 등 강렬한 역동성이 트레이드마크.",
    "principle": "영국 · 런던·뉴욕 기반 애니메이션 스튜디오. 폭발적인 프레임 이펙트와 과감한 카메라 앵글로 젊은 세대 브랜드 캠페인을 선도.",
    "imageUrl": "/captures/motion/motion-golden-wolf.jpg",
    "majorCategory": "MOTION",
    "group": "2D·일러스트 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Coca Cola Graffiti/Mural Advert 2018 | Golden Wolf",
        "embedUrl": "https://www.youtube.com/embed/j6eEg2yAmPs",
        "sourceUrl": "https://www.youtube.com/watch?v=j6eEg2yAmPs",
        "channel": "Golden Wolf",
        "duration": "1:16"
      },
      {
        "title": "Marvel's Guardians of the Galaxy | Golden Wolf | Sketchbook",
        "embedUrl": "https://www.youtube.com/embed/7RcXTvmM_r4",
        "sourceUrl": "https://www.youtube.com/watch?v=7RcXTvmM_r4",
        "channel": "Disney Channel Animation",
        "duration": "0:16"
      },
      {
        "title": "GOLDEN WOLF 2D REEL 2024",
        "embedUrl": "https://www.youtube.com/embed/O1a6Tmv_a7M",
        "sourceUrl": "https://www.youtube.com/watch?v=O1a6Tmv_a7M",
        "channel": "Golden Wolf",
        "duration": "1:19"
      }
    ]
  },
  {
    "id": "motion-ordinary-folk",
    "title": "Ordinary Folk",
    "url": "https://www.ordinaryfolk.co/",
    "category": "2D·일러스트 모션",
    "tags": [
      "북미",
      "After Effects",
      "2D·셀 애니메이션",
      "브랜드 필름"
    ],
    "shortDesc": "After Effects · 깔끔한 벡터 2D·3D 모션",
    "anatomy": "Jorge R. Canedo E.가 설립한 밴쿠버 모션 스튜디오. 극도로 정갈한 기하학적 벡터 디자인, 물 흐르듯 이어지는 매치컷 트랜지션, 세련된 모션 커브의 교과서.",
    "principle": "캐나다 · 밴쿠버 기반 디자인·모션 스튜디오. 테크 스타트업·글로벌 브랜드의 복잡한 메시지를 가장 아름답고 명쾌한 모션으로 번역.",
    "imageUrl": "/captures/motion/motion-ordinary-folk.jpg",
    "majorCategory": "MOTION",
    "group": "2D·일러스트 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Ordinary Folk: Reel II",
        "embedUrl": "https://www.youtube.com/embed/SJ4u5pPMtKs",
        "sourceUrl": "https://www.youtube.com/watch?v=SJ4u5pPMtKs",
        "channel": "Ordinary Folk",
        "duration": "1:32"
      },
      {
        "title": "Ordinary Folk",
        "embedUrl": "https://www.youtube.com/embed/EFdAOiNXUKY",
        "sourceUrl": "https://www.youtube.com/watch?v=EFdAOiNXUKY",
        "channel": "Ordinary Folk",
        "duration": "0:36"
      },
      {
        "title": "Ordinary Reel",
        "embedUrl": "https://www.youtube.com/embed/VCFbI49Vvyg",
        "sourceUrl": "https://www.youtube.com/watch?v=VCFbI49Vvyg",
        "channel": "Ordinary Folk",
        "duration": "1:03"
      }
    ]
  },
  {
    "id": "motion-crcr",
    "title": "CRCR",
    "url": "https://crcr.fr/",
    "category": "2D·일러스트 모션",
    "tags": [
      "유럽",
      "2D·셀 애니메이션",
      "단편 영화"
    ],
    "shortDesc": "프랑스 셀 애니메이션 · 뮤직비디오 · 내러티브",
    "anatomy": "고블랭(Gobelins) 출신 5인 감독 콜렉티브. C2C 「Delta」 뮤직비디오와 역동적인 셀 작화로 서구·일본 애니메이션의 장점을 결합한 압도적 2D 비주얼을 보여준다.",
    "principle": "프랑스 · 파리 기반 애니메이션 감독 콜렉티브(WIZZ 소속). 영화적 조명과 대담한 원근감이 살아있는 하이엔드 2D 단편·광고 연출.",
    "imageUrl": "/captures/motion/motion-crcr.jpg",
    "majorCategory": "MOTION",
    "group": "2D·일러스트 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "C2C - Delta (Official Video)",
        "embedUrl": "https://www.youtube.com/embed/PZbkF-15ObM",
        "sourceUrl": "https://www.youtube.com/watch?v=PZbkF-15ObM",
        "channel": "C2Cdjsofficial",
        "duration": "3:14"
      },
      {
        "title": "Midas SUPERCUT | Animation: @crcr studio @wizzdesign",
        "embedUrl": "https://www.youtube.com/embed/MVmmdb4mJw8",
        "sourceUrl": "https://www.youtube.com/watch?v=MVmmdb4mJw8",
        "channel": "Soda Pop Bot | Martin G.",
        "duration": "1:03"
      }
    ]
  },
  {
    "id": "motion-studio-aka",
    "title": "Studio AKA",
    "url": "https://studioaka.co.uk/",
    "category": "2D·일러스트 모션",
    "tags": [
      "유럽",
      "2D·셀 애니메이션",
      "Cinema 4D",
      "단편 영화"
    ],
    "shortDesc": "캐릭터 애니메이션 · 단편 영화 · 그림책 미학",
    "anatomy": "아카데미 노미네이트·BAFTA 다수 수상에 빛나는 런던 애니메이션 명가. 「Varmints」, 「Lost and Found」, 「Hey Duggee」 등 서정적 디자인과 캐릭터 연기의 정점.",
    "principle": "영국 · 런던 소호 기반 독립 애니메이션 스튜디오. 독창적인 아트 스타일을 매 작품마다 새로 발명하는 내러티브 중심 프로덕션.",
    "imageUrl": "/captures/motion/motion-studio-aka.jpg",
    "majorCategory": "MOTION",
    "group": "2D·일러스트 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "The Best of Studio AKA Animation | Montage Reel",
        "embedUrl": "https://www.youtube.com/embed/mSx2i_u6pMo",
        "sourceUrl": "https://www.youtube.com/watch?v=mSx2i_u6pMo",
        "channel": "STUDIO AKA",
        "duration": "2:05"
      },
      {
        "title": "VARMINTS | Award-Winning Short Film About Preserving Our World",
        "embedUrl": "https://www.youtube.com/embed/ueNXTvhr7O8",
        "sourceUrl": "https://www.youtube.com/watch?v=ueNXTvhr7O8",
        "channel": "STUDIO AKA",
        "duration": "2:07"
      },
      {
        "title": "Vega the Cow: Animated Short Film on Saving the Planet",
        "embedUrl": "https://www.youtube.com/embed/z8vNJfQ3INI",
        "sourceUrl": "https://www.youtube.com/watch?v=z8vNJfQ3INI",
        "channel": "STUDIO AKA",
        "duration": "1:03"
      }
    ]
  },
  {
    "id": "motion-blinkink",
    "title": "Blinkink",
    "url": "https://blinkink.co.uk/",
    "category": "2D·일러스트 모션",
    "tags": [
      "유럽",
      "2D·셀 애니메이션",
      "단편 영화",
      "브랜드 필름"
    ],
    "shortDesc": "스톱모션 · 퍼펫 · 믹스드 미디어 애니메이션",
    "anatomy": "「Don't Hug Me I'm Scared」로 유명한 런던 믹스드 미디어 애니메이션 스튜디오. 스톱모션, 펠트 인형, 2D 셀, 3D CG를 기발하게 혼합한 독보적 크래프트 감각.",
    "principle": "영국 · 런던 기반 프로덕션 컴퍼니(Blink 계열). 상업 광고부터 컬트 단편 시리즈까지 물리적 공예미가 살아 있는 애니메이션 제작.",
    "imageUrl": "/captures/motion/motion-blinkink.jpg",
    "majorCategory": "MOTION",
    "group": "2D·일러스트 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Don't Hug Me I'm Scared 2 - TIME",
        "embedUrl": "https://www.youtube.com/embed/vtkGtXtDlQA",
        "sourceUrl": "https://www.youtube.com/watch?v=vtkGtXtDlQA",
        "channel": "Don't Hug Me .I'm Scared",
        "duration": "3:42"
      },
      {
        "title": "Welcome to Blink!",
        "embedUrl": "https://www.youtube.com/embed/CuUcrNxL7lw",
        "sourceUrl": "https://www.youtube.com/watch?v=CuUcrNxL7lw",
        "channel": "Blink Industries",
        "duration": "1:32"
      },
      {
        "title": "Blinkink animated short",
        "embedUrl": "https://www.youtube.com/embed/4_3SnIiwz0E",
        "sourceUrl": "https://www.youtube.com/watch?v=4_3SnIiwz0E",
        "channel": "Gibo",
        "duration": "0:16"
      }
    ]
  },
  {
    "id": "motion-ruffmercy",
    "title": "Ruffmercy",
    "url": "https://www.ruffmercy.com/",
    "category": "2D·일러스트 모션",
    "tags": [
      "유럽",
      "2D·셀 애니메이션",
      "After Effects",
      "단편 영화"
    ],
    "shortDesc": "핸드드로잉 셀 · 실사 오버레이 · 뮤직비디오",
    "anatomy": "Russ Murphy의 날것 그대로의 손그림 프레임 바이 프레임 애니메이션. 힙합·인디 뮤직비디오(Nas, Run The Jewels, Thom Yorke) 실사 위에 거친 낙서와 사이키델릭 드로잉을 입힌다.",
    "principle": "영국 · 브리스톨 기반 디렉터·애니메이터. 디지털의 매끈함을 거부하고 강렬한 핸드드로잉 텍스처로 독보적 시각 언어를 확립.",
    "imageUrl": "/captures/motion/motion-ruffmercy.jpg",
    "majorCategory": "MOTION",
    "group": "2D·일러스트 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Nas. Nirvana. Ghetts. The Art of Music Videos with RUFFMERCY | InnerVisions",
        "embedUrl": "https://www.youtube.com/embed/s3txJDyaoM0",
        "sourceUrl": "https://www.youtube.com/watch?v=s3txJDyaoM0",
        "channel": "Cultur Art",
        "duration": "8:34"
      },
      {
        "title": "BILLY MOHLER ABSTRACT 1 - RUFF MERCY",
        "embedUrl": "https://www.youtube.com/embed/-4OyVVXJUnA",
        "sourceUrl": "https://www.youtube.com/watch?v=-4OyVVXJUnA",
        "channel": "Billy Mohler",
        "duration": "0:46"
      },
      {
        "title": "ANiML - Breather (Official Video)",
        "embedUrl": "https://www.youtube.com/embed/OCRwEypaY_Q",
        "sourceUrl": "https://www.youtube.com/watch?v=OCRwEypaY_Q",
        "channel": "Stratasonic Records",
        "duration": "4:19"
      }
    ]
  },
  {
    "id": "motion-ariel-costa",
    "title": "Ariel Costa (BlinkMyBrain)",
    "url": "https://www.blinkmybrain.tv/",
    "category": "2D·일러스트 모션",
    "tags": [
      "남미·오세아니아",
      "After Effects",
      "2D·셀 애니메이션",
      "타이틀 시퀀스"
    ],
    "shortDesc": "콜라주 모션 · 믹스드 미디어 · 타이틀",
    "anatomy": "빈티지 사진·종이 텍스처·일러스트를 초현실적으로 오려 붙이는 콜라주 애니메이션의 대가. 「Echo」 메인 타이틀, MTV, Apple, Nike 프로젝트로 유명.",
    "principle": "브라질·미국 · 브라질 출신 LA 기반 아티스트·디렉터. 아날로그 컷아웃 콜라주 특유의 리듬감과 기발한 메타포 연출의 대표 레퍼런스.",
    "imageUrl": "/captures/motion/motion-ariel-costa.jpg",
    "majorCategory": "MOTION",
    "group": "2D·일러스트 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Dandalion India",
        "embedUrl": "https://player.vimeo.com/video/1132106401?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1132106401",
        "channel": "BlinkMyBrain",
        "duration": "1:01"
      },
      {
        "title": "Dandalion Ethiopia",
        "embedUrl": "https://player.vimeo.com/video/1132105178?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1132105178",
        "channel": "BlinkMyBrain",
        "duration": "1:00"
      },
      {
        "title": "Echo | Main Titles",
        "embedUrl": "https://player.vimeo.com/video/1131101499?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1131101499",
        "channel": "BlinkMyBrain",
        "duration": "1:36"
      }
    ]
  },
  {
    "id": "motion-dia-studio",
    "title": "Dia Studio",
    "url": "https://dia.tv/",
    "category": "키네틱·실험 모션",
    "tags": [
      "북미",
      "After Effects",
      "실시간·제너레이티브",
      "키네틱 타이포",
      "브랜드 필름"
    ],
    "shortDesc": "키네틱 타이포그래피 · 브랜드 모션 시스템",
    "anatomy": "글자 자체가 브랜드의 리듬과 성격을 말하게 하는 키네틱 타이포그래피 아이덴티티의 선구자. Squarespace, A-Trak, Nike 등에서 독보적인 타이포 모션 시스템을 구축.",
    "principle": "미국 · 뉴욕·브루클린 기반 크리에이티브 스튜디오(Mitch Paone & Meg Donohoe 설립). 재즈 즉흥 연주에서 영감받은 키네틱 그래픽 철학.",
    "imageUrl": "/captures/motion/motion-dia-studio.jpg",
    "majorCategory": "MOTION",
    "group": "키네틱·실험 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Insights 2024 Design Lecture Series: Mitch Paone of DIA Studio",
        "embedUrl": "https://www.youtube.com/embed/0E2k0vyCCqE",
        "sourceUrl": "https://www.youtube.com/watch?v=0E2k0vyCCqE",
        "channel": "Walker Art Center",
        "duration": "1:30:01"
      },
      {
        "title": "Nicer Tuesdays: DIA Studio",
        "embedUrl": "https://www.youtube.com/embed/qTynk4wmXD8",
        "sourceUrl": "https://www.youtube.com/watch?v=qTynk4wmXD8",
        "channel": "It's Nice That",
        "duration": "18:54"
      }
    ]
  },
  {
    "id": "motion-universal-everything",
    "title": "Universal Everything",
    "url": "https://www.universaleverything.com/",
    "category": "키네틱·실험 모션",
    "tags": [
      "유럽",
      "Houdini",
      "실시간·제너레이티브",
      "미디어 아트",
      "3D 루프·시뮬레이션"
    ],
    "shortDesc": "제너레이티브 3D · 시청각 미디어 아트",
    "anatomy": "Matt Pyke가 설립한 디지털 아트·디자인 콜렉티브. 「Transfiguration」, 「Walking City」 등 걷는 인간 형상이 끊임없이 변태하는 생동감 넘치는 제너레이티브 무빙 스컬프처.",
    "principle": "영국 · 셰필드 기반 글로벌 아트 콜렉티브. 런던 사이언스 뮤지엄·현대미술관 대형 전시 및 Apple·Hyundai 등 미래형 스크린 아트 제작.",
    "imageUrl": "/captures/motion/motion-universal-everything.jpg",
    "majorCategory": "MOTION",
    "group": "키네틱·실험 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Universal Everything & You - Science Museum documentary",
        "embedUrl": "https://www.youtube.com/embed/VKlD0aKZTJ0",
        "sourceUrl": "https://www.youtube.com/watch?v=VKlD0aKZTJ0",
        "channel": "Universal Everything",
        "duration": "3:23"
      }
    ]
  },
  {
    "id": "motion-refik-anadol",
    "title": "Refik Anadol",
    "url": "https://refikanadol.com/",
    "category": "키네틱·실험 모션",
    "tags": [
      "북미",
      "실시간·제너레이티브",
      "Houdini",
      "미디어 아트"
    ],
    "shortDesc": "AI 데이터 스컬프처 · 건축 미디어 파사드",
    "anatomy": "MoMA 「Unsupervised」, 라스베이거스 Sphere, 월트 디즈니 콘서트홀 파사드를 수놓은 AI 데이터 페인팅과 유체 시뮬레이션의 세계적 미디어 아티스트.",
    "principle": "튀르키예·미국 · LA 기반 미디어 아티스트·감독(Refik Anadol Studio). 방대한 아카이브 데이터를 머신러닝과 실시간 GPU 렌더링으로 살아 숨 쉬는 공간으로 변환.",
    "imageUrl": "/captures/motion/motion-refik-anadol.jpg",
    "majorCategory": "MOTION",
    "group": "키네틱·실험 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Sphere Las Vegas' first art display: Refik Anadol's A.I. 'Machine Hallucinations: Sphere'",
        "embedUrl": "https://www.youtube.com/embed/wah0qnxdjG4",
        "sourceUrl": "https://www.youtube.com/watch?v=wah0qnxdjG4",
        "channel": "Ian Harrison's Views of Las Vegas",
        "duration": "1:48"
      },
      {
        "title": "REFIK ANADOL transforms Walt Disney Concert Hall with AI | Google Arts & Culture",
        "embedUrl": "https://www.youtube.com/embed/GdNb_q6Ji5A",
        "sourceUrl": "https://www.youtube.com/watch?v=GdNb_q6Ji5A",
        "channel": "Google Arts & Culture",
        "duration": "4:07"
      }
    ]
  },
  {
    "id": "motion-quayola",
    "title": "Quayola",
    "url": "https://quayola.com/",
    "category": "키네틱·실험 모션",
    "tags": [
      "유럽",
      "실시간·제너레이티브",
      "Houdini",
      "미디어 아트"
    ],
    "shortDesc": "알고리즘 비주얼 · 레이저 스캔 · 포인트 클라우드",
    "anatomy": "고전 르네상스 조각과 자연 풍경(Remains, Sculpture Factory)을 LiDAR 레이저 스캔·로봇 조각·알고리즘 그래픽으로 재해석하는 이탈리아 비주얼 아티스트.",
    "principle": "이탈리아·영국 · 로마·런던 기반 컨템포러리 미디어 아티스트. 고전 회화·조각의 미학을 현대 연산 알고리즘과 기하학적 추상으로 번역.",
    "imageUrl": "/captures/motion/motion-quayola.jpg",
    "majorCategory": "MOTION",
    "group": "키네틱·실험 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "다비데 콰욜라 Davide Quayola - 리메인즈:발레드쥬 Remains:ValléedeJoux",
        "embedUrl": "https://www.youtube.com/embed/L121W6ScQ6s",
        "sourceUrl": "https://www.youtube.com/watch?v=L121W6ScQ6s",
        "channel": "티잼비 TJB",
        "duration": "1:44"
      },
      {
        "title": "Quayola, artist (Italy)",
        "embedUrl": "https://www.youtube.com/embed/DGlHs-L1tFs",
        "sourceUrl": "https://www.youtube.com/watch?v=DGlHs-L1tFs",
        "channel": "Fabrica",
        "duration": "1:11:34"
      },
      {
        "title": "Davide Quayola Documents Creative Processes with 3D Printing – Brought to you by Hyundai",
        "embedUrl": "https://www.youtube.com/embed/q_Rl_ZWXrfs",
        "sourceUrl": "https://www.youtube.com/watch?v=q_Rl_ZWXrfs",
        "channel": "Art and Technology",
        "duration": "4:25"
      }
    ]
  },
  {
    "id": "motion-nonotak",
    "title": "NONOTAK",
    "url": "https://www.nonotak.com/",
    "category": "키네틱·실험 모션",
    "tags": [
      "유럽",
      "실시간·제너레이티브",
      "SF·사이버펑크",
      "미디어 아트"
    ],
    "shortDesc": "키네틱 라이트 · 사운드 · 기하학 비주얼",
    "anatomy": "일러스트레이터 Noemi Schipfer와 건축가·뮤지션 Takami Nakamoto 듀오. 「Daydream」, 「Late Speculation」 등 스트로브 빛·기하학 패턴·사운드가 동기화된 초몰입 시청각 설치.",
    "principle": "프랑스·일본 · 파리 기반 크리에이티브 듀오. 건축적 공간감과 극한의 흑백 광학 패턴이 결합된 라이브 퍼포먼스·인스톨레이션의 상징.",
    "imageUrl": "/captures/motion/motion-nonotak.jpg",
    "majorCategory": "MOTION",
    "group": "키네틱·실험 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "NONOTAK - LATE SPECULATION (MEDLEY VERSION)",
        "embedUrl": "https://www.youtube.com/embed/UfjCQfOvcKU",
        "sourceUrl": "https://www.youtube.com/watch?v=UfjCQfOvcKU",
        "channel": "NONOTAK",
        "duration": "5:36"
      },
      {
        "title": "NONOTAK / DAYDREAM V.02 at INSANITUS 2013",
        "embedUrl": "https://www.youtube.com/embed/UY7l_UgHhBQ",
        "sourceUrl": "https://www.youtube.com/watch?v=UY7l_UgHhBQ",
        "channel": "NONOTAK",
        "duration": "5:27"
      },
      {
        "title": "NONOTAK - DAYDREAM V.6",
        "embedUrl": "https://www.youtube.com/embed/XFxmjhWouDQ",
        "sourceUrl": "https://www.youtube.com/watch?v=XFxmjhWouDQ",
        "channel": "NONOTAK",
        "duration": "6:24"
      }
    ]
  },
  {
    "id": "motion-rhizomatiks",
    "title": "Rhizomatiks (Daito Manabe)",
    "url": "https://rhizomatiks.com/",
    "category": "키네틱·실험 모션",
    "tags": [
      "아시아",
      "실시간·제너레이티브",
      "FUI·VFX",
      "미디어 아트"
    ],
    "shortDesc": "실시간 트래킹 · 드론·로보틱스 · 미디어 아트",
    "anatomy": "마나베 다이토가 이끄는 도쿄 미디어 아트·테크놀로지 집단. Perfume, ELEVENPLAY와 함께한 드론 군무, 실시간 모션 캡처, AR 무대 연출의 최전선.",
    "principle": "일본 · 도쿄 기반 리서치·디자인 스튜디오. 하드웨어·로보틱스·실시간 컴퓨터 비전을 결합해 무대 예술과 모션의 미래를 실험.",
    "imageUrl": "/captures/motion/motion-rhizomatiks.jpg",
    "majorCategory": "MOTION",
    "group": "키네틱·실험 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Rhizomatiks x ELEVENPLAY \"multiplex\" (2021)",
        "embedUrl": "https://www.youtube.com/embed/zeWtjavS7mc",
        "sourceUrl": "https://www.youtube.com/watch?v=zeWtjavS7mc",
        "channel": "daito manabe",
        "duration": "8:04"
      },
      {
        "title": "ELEVENPLAY x Rhizomatiks  “border 2021”",
        "embedUrl": "https://www.youtube.com/embed/rqmO7FA2vdw",
        "sourceUrl": "https://www.youtube.com/watch?v=rqmO7FA2vdw",
        "channel": "ELEVENPLAY ARCHIVES",
        "duration": "3:01"
      },
      {
        "title": "ELEVENPLAY x RZM \"24 drones\"",
        "embedUrl": "https://www.youtube.com/embed/cYWvKudIIJ8",
        "sourceUrl": "https://www.youtube.com/watch?v=cYWvKudIIJ8",
        "channel": "daito manabe",
        "duration": "2:46"
      }
    ]
  },
  {
    "id": "motion-ravie",
    "title": "Ravie",
    "url": "https://ravie.co/",
    "category": "키네틱·실험 모션",
    "tags": [
      "북미",
      "After Effects",
      "Cinema 4D",
      "키네틱 타이포",
      "브랜드 필름"
    ],
    "shortDesc": "After Effects · 하이임팩트 키네틱 타이포 · 런치 필름",
    "anatomy": "빠른 컷 전환, 대담한 타이포그래피, 강렬한 사운드 싱크로 테크 브랜드 런치 필름의 트렌드를 주도하는 신흥 모션 스튜디오.",
    "principle": "미국 · 미국 기반 컬트-팔로잉 모션 디자인 스튜디오. 소셜·테크 시대에 최적화된 고밀도 키네틱 그래픽과 2D/3D 하이브리드 모션 제작.",
    "imageUrl": "/captures/motion/motion-ravie.jpg",
    "majorCategory": "MOTION",
    "group": "키네틱·실험 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Ravie's 5-year Showreel (Design + Animation)",
        "embedUrl": "https://www.youtube.com/embed/8wvjyNFF5hk",
        "sourceUrl": "https://www.youtube.com/watch?v=8wvjyNFF5hk",
        "channel": "Ravie & Co.",
        "duration": "0:48"
      },
      {
        "title": "Ravie.co's Motion Design and Animation Showreel 2023! #animation #design #aftereffects #edit",
        "embedUrl": "https://www.youtube.com/embed/OvM0X9ImqJ8",
        "sourceUrl": "https://www.youtube.com/watch?v=OvM0X9ImqJ8",
        "channel": "Ravie & Co.",
        "duration": "0:44"
      },
      {
        "title": "Motion Design LIVE #6 - (After Effects & Illustrator)",
        "embedUrl": "https://www.youtube.com/embed/ddpD8G5pBcs",
        "sourceUrl": "https://www.youtube.com/watch?v=ddpD8G5pBcs",
        "channel": "Ravie & Co.",
        "duration": "1:06:30"
      }
    ]
  },
  {
    "id": "motion-kiel-mutschelknaus",
    "title": "Kiel Mutschelknaus",
    "url": "https://kielm.com/",
    "category": "키네틱·실험 모션",
    "tags": [
      "북미",
      "실시간·제너레이티브",
      "키네틱 타이포"
    ],
    "shortDesc": "Processing · p5.js · Space Type Generator",
    "anatomy": "전 세계 그래픽·모션 디자이너가 애용하는 오픈소스 키네틱 타이포 툴 \"Space Type Generator\" 제작자. 코드 기반 제너레이티브 타이포그래피 모션의 교과서.",
    "principle": "미국 · 미국 디자이너·교육자(MICA 교수). 크리에이티브 코딩으로 실린더·웨이브·3D 공간 위에서 춤추는 실험적 타이포그래피를 탐구.",
    "imageUrl": "/captures/motion/motion-kiel-mutschelknaus.jpg",
    "majorCategory": "MOTION",
    "group": "키네틱·실험 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "Stretching the Code with Kiel Mutschelknaus",
        "embedUrl": "https://www.youtube.com/embed/NG5yojwKjK0",
        "sourceUrl": "https://www.youtube.com/watch?v=NG5yojwKjK0",
        "channel": "Fresh Produce",
        "duration": "24:44"
      },
      {
        "title": "SPACE TYPE GENERATOR | Online Typography Animation",
        "embedUrl": "https://www.youtube.com/embed/qCPkeT3DQVU",
        "sourceUrl": "https://www.youtube.com/watch?v=qCPkeT3DQVU",
        "channel": "P A N T E R",
        "duration": "21:49"
      }
    ]
  },
  {
    "id": "motion-dstrict",
    "title": "d'strict (디스트릭트)",
    "url": "https://www.dstrict.com/",
    "category": "키네틱·실험 모션",
    "tags": [
      "아시아",
      "Houdini",
      "실시간·제너레이티브",
      "미디어 아트",
      "3D 루프·시뮬레이션"
    ],
    "shortDesc": "아나모픽 3D · 초대형 DOOH · 몰입형 미디어 아트",
    "anatomy": "서울 코엑스 「WAVE(파도)」와 뉴욕 타임스퀘어 「Whale #2」, 아르떼뮤지엄으로 전 세계에 착시 아나모픽 3D(Anamorphic 3D) 미디어 아트 열풍을 일으킨 한국 대표 스튜디오.",
    "principle": "한국 · 서울 기반 글로벌 디지털 디자인 컴퍼니. 공간 전체를 압도하는 초대형 유체 시뮬레이션과 몰입형 전시 미디어 아트 선도.",
    "imageUrl": "/captures/motion/motion-dstrict.jpg",
    "majorCategory": "MOTION",
    "group": "키네틱·실험 모션",
    "aspectRatio": "landscape",
    "featuredWorks": [
      {
        "title": "ARTE MUSEUM NEW YORK",
        "embedUrl": "https://www.youtube.com/embed/Nq8JeI36rc8",
        "sourceUrl": "https://www.youtube.com/watch?v=Nq8JeI36rc8",
        "channel": "d'strict",
        "duration": "1:24"
      },
      {
        "title": "Public Media Art \"Whale #2\"",
        "embedUrl": "https://www.youtube.com/embed/PvOTMXAOyoY",
        "sourceUrl": "https://www.youtube.com/watch?v=PvOTMXAOyoY",
        "channel": "d'strict",
        "duration": "1:17"
      },
      {
        "title": "dstrict_2025_showreel",
        "embedUrl": "https://player.vimeo.com/video/1174254994?title=0&byline=0&portrait=0",
        "sourceUrl": "https://vimeo.com/1174254994",
        "channel": "d'strict",
        "duration": "2:02"
      }
    ]
  }
];

export function getAllMotionTags(items: Reference[]): string[] {
  const set = new Set<string>();
  items.forEach((item) => item.tags.forEach((t) => set.add(t)));
  const ordered = MOTION_TAG_ORDER.filter((t) => set.has(t));
  return ['전체', ...ordered];
}
