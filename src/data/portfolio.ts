export interface Project {
  title: string;
  slug: string;
  description: string;
  tags: string[];
  href: string;
  github: string;
  image?: string;
  color?: string;
  thumbnail?: string;
  gallery?: string[];
  role?: string;
  duration?: string;
  client?: string;
  problem?: string;
  solution?: string;
  keyFeatures?: string[];
  designPoints?: string[];
  process?: string;
  tech?: string[];
  pdfUrl?: string;
}

export interface SkillItem {
  name: string;
  percent: number;
}

export const siteConfig = {
  name: "김경환",
  title: "웹 \xB7 시각 디자인",
  tagline:
    "브랜드의 본질을 시각 언어로 번역하고, " +
    "시안에 머무르지 않고 실제 업무에 쓰이는 웹앱과 자동화 도구까지 직접 구현·배포합니다.",
  email: "whdhrdus07@gmail.com",
  github: "https://github.com/whdhrdus07-beep/todo-app",
  linkedin: "https://linkedin.com/in/kyunghwankim",
  resumeUrl: "#",
  phone: "010-9362-2979",
};

export const about = {
  description: [
    "안녕하세요! 웹과 시각 디자인을 통해 브랜드의 메시지를 명확하고 아름답게 전달하는 디자이너입니다. " +
      "반응형 프레임을 직접 설계하고 HTML/CSS 마크업을 하드코딩으로 퍼블리싱한 CJ몰·이마트몰 리뉴얼, " +
      "Adobe XD로 화면 간 흐름을 직접 연결한 인터랙티브 시뮬레이션 MYAPT APP 프로젝트를 거치며 " +
      "웹 구조와 사용자 흐름의 기본기를 탄탄히 다져 왔습니다.",
    "이제는 그 기반 위에 현대적인 웹 기술과 AI 워크플로를 결합해, 시안에 머무르지 않고 " +
      "실제 업무에서 바로 쓰는 웹앱과 자동화 도구를 기획·디자인·구현·배포까지 직접 하고 있습니다. " +
      "리소스 탐색을 자동화한 Free Hub, 모션 레시피 스튜디오 Cut Atelier, 실무 AI 스킬을 정리한 AI Atelier, " +
      "폰트 검수 도구 Font Atelier, 콘텐츠 제작을 돕는 Kkoma Promptkit, 할 일 관리 앱 Todo App이 그 결과물입니다.",
    "사용자 경험과 시각적 완성도를 모두 중요하게 생각하며, 클라이언트와의 소통으로 문제를 정의하고 " +
      "디자인에서 구현까지 한 흐름으로 이어지는 실무형 솔루션을 제안합니다.",
  ],
  highlights: [
    { label: "경력", value: "1.8+ years" },
    { label: "위치", value: "Ulsan, Korea" },
    { label: "관심 분야", value: "Visual Design · Web Publishing · AI Automation" },
  ],
};

export const projects: Project[] = [
  {
    title: "Todo App",
    slug: "todo-app",
    description:
      "React + Vite + Tailwind CSS로 만든 할 일 관리 웹앱. " +
      "우선순위, 실시간 시계, 필터, localStorage 저장을 지원합니다.",
    tags: ["UI/UX", "Figma", "Web Design", "React"],
    href: "https://todo-app-hawni.vercel.app",
    github: "https://github.com/whdhrdus07-beep/todo-app",
    color: "from-primary/15 to-primary-soft/10",
    role: "UI/UX Designer & Frontend Developer",
    duration: "2주",
    client: "개인 프로젝트",
    problem:
      "기존 할 일 앱들이 단순한 체크박스 기능만 제공하여, 작업의 우선순위와 진행 상황을 한눈에 파악하기 어려웠습니다.",
    solution:
      "우선순위 기반 정렬, 실시간 시계 연동, 카테고리 필터, 로컬 저장 기능을 통합하여 생산성에 초점을 맞춘 앱을 설계했습니다.",
    keyFeatures: [
      "우선순위에 따른 자동 정렬 (High / Medium / Low)",
      "실시간 시계와 마감 시간 연동",
      "카테고리별 필터링 및 검색",
      "localStorage 기반 오프라인 저장",
      "다크/라이트 테마 지원",
    ],
    designPoints: [
      "오렌지 accent를 메인 CTA에 집중시켜 사용자의 시선 유도",
      "넉넉한 여백과 명확한 타이포 계층으로 정보 스캔 효율 향상",
      "카드 기반 그리드 레이아웃으로 모바일 친화적 UI 구현",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "TypeScript", "localStorage"],
    thumbnail: "/projects/todo-app.webp",
    gallery: ["/projects/todo-app.webp"],
  },
  {
    title: "화니의 무료 한정 허브 (Free Hub)",
    slug: "free-hub",
    description:
      "디자인·창작 리소스와 레퍼런스를 매일 자동 수집·분류하고, 마감 D-day와 확인 여부를 " +
      "Google Sheets와 양방향 동기화해 관리하는 디자인 실무 아카이브 허브.",
    tags: ["Web App", "Automation", "Design Ops", "Google Sheets"],
    href: "https://whdhrdus07-beep.github.io/free-hub/",
    github: "https://github.com/whdhrdus07-beep/free-hub",
    color: "from-primary/15 to-primary-soft/10",
    role: "기획 · UI/UX 디자인 · 프론트엔드 개발",
    duration: "약 3주 (운영 중)",
    client: "개인 프로젝트 · 디자인 실무 도구",
    problem:
      "디자인·창작 리소스가 여러 사이트에 흩어져 있어 매일 마감 임박 자료를 찾고 확인하는 데 많은 시간이 들었습니다. " +
      "어떤 항목을 이미 확인했는지, 언제 마감되는지도 한곳에서 관리되지 않았습니다.",
    solution:
      "GitHub Actions 자동 크롤러와 브라우저 수집 스크립트로 리소스를 매일 수집하고, " +
      "Google Sheets + Apps Script 양방향 동기화로 확인 여부를 시트에 바로 기록했습니다. " +
      "마감 D-day 필터와 일괄 열기·확인 기능을 갖춘 단일 아카이브 허브로 재구성해 리소스 탐색 시간을 줄였습니다.",
    keyFeatures: [
      "매일 자동 수집되는 무료 정보·한정무료 아카이브 (Creative Fabrica, 디자인번들, Creative Market, 텀블벅 등)",
      "Google Sheets + Apps Script 양방향 동기화 — 확인한 항목은 시트에 즉시 반영",
      "D-1 · D-day 마감 임박 배지와 곧 끝나요 섹션",
      "카드 다중 선택 · 일괄 열기 · 일괄 확인으로 반복 탐색 시간 단축",
      "레퍼런스 · 디자인 팁 · AI·프롬프트 · 편집 따라하기 4개 카테고리 아카이브와 제보 폼",
      "출처별 섹션, 사이트 순서 정렬, 검색·필터, localStorage 기반 비밀코드 보호",
    ],
    designPoints: [
      "수백 개 항목 속에서 마감이 급한 것부터 눈에 들어오도록 D-day 배지를 강조 색으로 위계화",
      "오늘의 데일리 기프트와 곧 끝나요를 최상단에 배치해 매일 확인하는 루틴에 맞춘 정보 구조",
      "확인·열기 같은 반복 동작을 체크박스 선택과 일괄 버튼으로 묶어 최소 클릭으로 정리",
      "다크/라이트 대비를 확보한 카드 UI와 출처별 구분으로 긴 목록에서도 피로 감소",
    ],
    tech: [
      "HTML/CSS",
      "Vanilla JavaScript",
      "GitHub Actions",
      "Google Apps Script",
      "Google Sheets",
      "localStorage",
    ],
    thumbnail: "/projects/free-hub.webp",
    gallery: ["/projects/free-hub.webp"],
  },
  {
    title: "Cut Atelier — AE 모션 레시피 스튜디오",
    slug: "cut-atelier",
    description:
      "After Effects·Premiere Pro에서 반복되는 익스프레션과 연출 장면을 " +
      "canvas 실시간 모션 프리뷰와 슬라이더 연동 코드로 표준화한 모션 그래픽 실무 스튜디오.",
    tags: ["Motion", "Video Editing", "Web App", "After Effects"],
    href: "https://whdhrdus07-beep.github.io/cut-atelier/",
    github: "https://github.com/whdhrdus07-beep/cut-atelier",
    color: "from-primary/15 to-primary-soft/10",
    role: "기획 · UI/UX 디자인 · 프론트엔드 개발",
    duration: "약 2주 (운영 중)",
    client: "개인 프로젝트 · 모션 그래픽 실무 도구",
    problem:
      "영상 편집 중 카메라 쉐이킹, 부유, 손떨림 같은 모션을 만들 때마다 익스프레션을 다시 찾고 수치를 감으로 맞춰야 했습니다. " +
      "미리보기 없이 코드를 넣어 봐야 해서 시행착오와 반복 편집 시간이 컸습니다.",
    solution:
      "자주 쓰는 After Effects 익스프레션과 연출 장면을 레시피 카드로 자산화하고, " +
      "canvas 실시간 모션 프리뷰와 슬라이더-코드 연동을 붙여 결과를 눈으로 확인한 뒤 " +
      "원클릭으로 복사할 수 있는 모션 스튜디오 웹앱으로 만들었습니다.",
    keyFeatures: [
      "After Effects · Premiere Pro 익스프레션과 연출 레시피 카탈로그 (부유 카메라 쉐이킹, 랜덤좌표 부유, 손떨림, 스톱모션, 탄성 바운스 등)",
      "canvas 기반 LIVE MOTION PREVIEW로 수식 그대로 움직이는 모션 실시간 확인",
      "freq · amp · fps 등 슬라이더 파라미터를 움직이면 미리보기와 코드 숫자가 동시에 갱신",
      "원클릭 코드 복사 및 클립보드 권한이 막힌 환경의 대체 복사",
      "묘사 장면 탭 — 영상·대본에 바로 쓰는 연출 장면과 패턴 아카이브",
      "검색 · 툴 필터 · 즐겨찾기 · JSON 백업/불러오기 · Google Sheets 동기화",
    ],
    designPoints: [
      "다크 스튜디오 테마와 모노스페이스 코드 블록으로 편집 툴 화면과 이질감 없는 몰입감",
      "레시피를 카드 단위로 분리해 미리보기 → 파라미터 조정 → 복사 3단 흐름으로 단순화",
      "모바일 1열 ~ 데스크톱 2~3열 반응형 레이아웃과 prefers-reduced-motion 존중",
      "패밀리 사이트 바를 두어 여러 실무 아틀리에를 오가며 작업 흐름 유지",
    ],
    tech: [
      "HTML/CSS",
      "Vanilla JavaScript",
      "Canvas API",
      "After Effects Expressions",
      "Google Apps Script",
      "localStorage",
    ],
    thumbnail: "/projects/cut-atelier.webp",
    gallery: ["/projects/cut-atelier.webp"],
  },
  {
    title: "AI Atelier — 실무 AI 스킬 · 화풍 도감",
    slug: "ai-atelier",
    description:
      "실무에서 검증한 AI 자동화 스킬 47종과 화풍 프롬프트 14종을 파이프라인·카테고리별로 " +
      "체계화한 단일 파일 AI 스킬 웹앱.",
    tags: ["AI Automation", "Prompt", "Web App", "Archive"],
    href: "https://whdhrdus07-beep.github.io/ai-atelier/",
    github: "https://github.com/whdhrdus07-beep/ai-atelier",
    color: "from-primary/15 to-primary-soft/10",
    role: "기획 · 데이터 정리 · UI/UX 디자인 · 프론트엔드 개발",
    duration: "약 1주 (운영 중)",
    client: "개인 프로젝트 · AI 자동화 실무 도구",
    problem:
      "AI 도구를 쓸 때마다 이미 해결했던 시행착오를 다시 반복하고, 쓸 만한 프롬프트와 화풍 레퍼런스가 " +
      "대화 창마다 흩어져 검색·재사용이 어려웠습니다.",
    solution:
      "실제 작업 대화 27개에서 검증된 자동화 스킬 47종을 뽑아 목표·시행착오·해결 원리·복붙용 프롬프트 구조로 정리하고, " +
      "14가지 화풍 프롬프트를 예시 이미지와 함께 묶어 비주얼 시안 탐색과 반복 작업 자동화에 바로 투입할 수 있는 단일 파일 웹앱으로 구축했습니다.",
    keyFeatures: [
      "실무 AI 자동화 스킬 47종 — 목표 · 시행착오 · 해결 원리 · 규칙 · 프롬프트 구조화",
      "파이프라인·카테고리 칩(6종)과 클릭 가능한 태그 필터, 전체 검색(/ 단축키)",
      "화풍 도감 14종 — 예시 이미지, 분위기 태그, 용도, 주의점, 영문 프롬프트 복사",
      "원클릭 프롬프트 복사 및 SKILL.md 파일 저장",
      "★ 즐겨찾기, + 새 스킬/새 화풍 추가, JSON 백업·불러오기",
      "localStorage 저장과 data/*.json 폴백으로 오프라인에서도 동작하는 단일 HTML",
    ],
    designPoints: [
      "정보 밀도가 높은 스킬 카드에 색상 배지(목표 · 시행착오 · 해결 원리)로 읽는 순서를 설계",
      "카드 3열 그리드와 상단 통계(스킬 · 카테고리 · 원본 대화)로 전체 자산 규모를 한눈에 인지",
      "실전에서 막혔던 지점을 규칙으로 바꿔 둔 스킬이라는 메시지를 헤드라인으로 전면 배치",
      "다크 톤 모노크롬 UI와 보라 accent로 AI 도구다운 분위기와 가독성 확보",
    ],
    tech: [
      "HTML/CSS",
      "Vanilla JavaScript",
      "JSON",
      "localStorage",
      "Prompt Engineering",
      "GitHub Pages",
    ],
    thumbnail: "/projects/ai-atelier.webp",
    gallery: ["/projects/ai-atelier.webp"],
  },
  {
    title: "Font Atelier — 폰트 미리보기 · 자모 검수 스튜디오",
    slug: "font-atelier",
    description:
      "지하철 전광판·버스 BIT·스코어보드 등 6가지 디스플레이 테마로 폰트를 미리 보고 " +
      "한글 자모·누락 글리프를 검수하는 타이포그래피 QA 웹앱.",
    tags: ["Typography", "Font QA", "Web App", "Design Tool"],
    href: "https://whdhrdus07-beep.github.io/font-atelier/",
    github: "https://github.com/whdhrdus07-beep/font-atelier",
    color: "from-primary/15 to-primary-soft/10",
    role: "기획 · UI/UX 디자인 · 프론트엔드 개발",
    duration: "약 1주 (운영 중)",
    client: "개인 프로젝트 · 타이포그래피 검수 도구",
    problem:
      "받아 본 폰트가 실제 환경에서 어떻게 보이는지 확인할 방법이 없었고, 한글 자모가 빠지거나 깨진 글리프를 눈으로 일일이 찾아야 했습니다. " +
      "폰트 파일은 재배포가 금지라 공개 저장소에 올려 미리보기 사이트를 만드는 것도 어려웠습니다.",
    solution:
      "로컬 폰트를 브라우저 IndexedDB에만 보관해 서버·저장소에 전송하지 않고, " +
      "6가지 디스플레이 테마와 실사용 문구 프리셋으로 미리보기·검수·PNG 시안 저장까지 한 화면에서 끝내는 " +
      "클라이언트 전용 타이포그래피 QA 도구를 만들었습니다.",
    keyFeatures: [
      "6가지 디스플레이 테마 — 지하철 전광판, 버스 BIT, 스코어보드, 네온사인, 포스터 목업, 아케이드",
      "실사용 문구 프리셋(지하철 · 버스 BIT · 야구장 · 네온사인 · 아케이드)과 전광판 오류 밈 프리셋 6종",
      "글자 크기(16~96px, 16의 배수), 행간, 자간, LED 발광, LED 색상 등 타이포 컨트롤",
      "한글 자모·누락 글리프 검수로 빠진 문자와 깨짐 확인",
      "IndexedDB 기반 내 폰트 서랍 — 폰트 파일 재배포 없이 클라이언트에만 보관",
      "미리보기 화면을 PNG 시안으로 바로 저장",
    ],
    designPoints: [
      "전광판 픽셀 도트와 발광(Glow) 효과를 CSS로 구현해 실제 LED 사인 느낌을 재현",
      "좌측 입력·설정 패널과 우측 실시간 프리뷰의 2단 레이아웃으로 편집 흐름을 한 방향으로 정리",
      "오렌지 accent와 다크 배경으로 6가지 테마 전환 시에도 일관된 조작감 유지",
      "폰트 라이선스 안내를 화면 안에 명시해 재배포 없이 안전하게 검수 가능",
    ],
    tech: [
      "HTML/CSS",
      "Vanilla JavaScript",
      "IndexedDB",
      "FontFace API",
      "Canvas · PNG Export",
    ],
    thumbnail: "/projects/font-atelier.webp",
    gallery: ["/projects/font-atelier.webp"],
  },
  {
    title: "꼬마 프롬프트 제조기 (Kkoma Promptkit)",
    slug: "kkoma-promptkit",
    description:
      "블로그·후기·이미지 생성용 프롬프트와 톤앤매너 프리셋을 구조화하고 표기 규칙까지 " +
      "자동 검증하는 콘텐츠 제작 프롬프트 빌더.",
    tags: ["Prompt Builder", "Content", "Web App", "Automation"],
    href: "https://whdhrdus07-beep.github.io/kkoma-promptkit/",
    github: "https://github.com/whdhrdus07-beep/kkoma-promptkit",
    color: "from-primary/15 to-primary-soft/10",
    role: "기획 · UI/UX 디자인 · 프론트엔드 개발",
    duration: "약 2주 (지속 고도화)",
    client: "개인 프로젝트 · 콘텐츠 제작 도구",
    problem:
      "블로그 후기와 텀블벅 커뮤니티 글을 쓸 때마다 공정위 문구, 필수 포함 정보, 문체, 분량 같은 조건을 " +
      "매번 다시 적어 프롬프트를 만들었습니다. 겹낫표 사용 금지 같은 표기 규칙이 지켜지는지도 매번 눈으로 확인해야 했습니다.",
    solution:
      "리뷰 정보 입력값과 텀블벅 전용 프리셋·문체 스위치·출력 형식을 템플릿으로 구조화하고, " +
      "표기 규칙을 자동 검증해 일관된 품질의 프롬프트를 몇 번의 클릭으로 뽑아 주는 프롬프트 빌더 웹앱을 만들었습니다.",
    keyFeatures: [
      "블로그·텀블벅 · 텀블벅 전용 · 이미지 제작 3개 제작 탭",
      "체험단 · 맛집 · 커뮤니티(980자) 프리셋과 문체 스타일 9종 전환",
      "공정위 문구 · 필수 포함 정보 · 제외 항목 · 희망 분량 · 태그 개수를 반영한 프롬프트 자동 생성",
      "겹낫표 제외 등 표기 규칙 자동 검증과 문체·분량 조건 반영",
      "원클릭 복사, 입력값 localStorage 저장(외부 서버 전송 없음)",
    ],
    designPoints: [
      "왼쪽 입력 폼과 오른쪽 완성 프롬프트의 2단 작업 화면으로 입력 → 결과 즉시 확인",
      "프리셋 버튼 한 번으로 실무에서 반복되는 입력 세트를 채워 넣도록 구성",
      "밝은 배경과 블루 CTA로 오래 글을 쓰는 작업 화면의 피로도를 낮춤",
      "모바일에서도 입력·복사가 끊기지 않는 단일 HTML 파일 구조",
    ],
    tech: [
      "HTML/CSS",
      "Vanilla JavaScript",
      "localStorage",
      "Prompt Engineering",
    ],
    thumbnail: "/projects/kkoma-promptkit.webp",
    gallery: ["/projects/kkoma-promptkit.webp"],
  },
];

export const skills = [
  {
    category: "Design",
    items: [
      { name: "UI/UX", percent: 90 },
      { name: "Branding", percent: 85 },
      { name: "Typography", percent: 80 },
      { name: "Layout", percent: 88 },
      { name: "Color System", percent: 82 },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Figma", percent: 92 },
      { name: "Photoshop", percent: 88 },
      { name: "Illustrator", percent: 85 },
      { name: "After Effects", percent: 70 },
      { name: "InDesign", percent: 78 },
    ],
  },
  {
    category: "Web",
    items: [
      { name: "HTML/CSS", percent: 90 },
      { name: "Responsive Design", percent: 85 },
      { name: "Design System", percent: 80 },
      { name: "Prototyping", percent: 85 },
    ],
  },
];

// 순서: About → Skills → Projects → Contact
export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];