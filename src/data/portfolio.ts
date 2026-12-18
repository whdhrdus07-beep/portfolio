export interface ProcessStep {
  stage: string;
  title: string;
  detail: string;
}

export interface ProjectProcess {
  intro: string;
  steps: ProcessStep[];
  result: string;
}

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
  process?: ProjectProcess;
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
    "브랜드의 본질을 시각 언어로 번역하고, 시안에 머무르지 않고 " +
    "아이디어 기획부터 필요한 데이터·기능을 채워 AI 워크플로 기반의 구현·검수·배포 전 과정을 관리·감독해 " +
    "실제 업무에 쓰이는 웹앱과 자동화 도구로 완성합니다.",
  email: "whdhrdus07@gmail.com",
  github: "https://github.com/whdhrdus07-beep/todo-app",
  linkedin: "https://linkedin.com/in/kyunghwankim",
  resumeUrl: "#",
  phone: "010-9362-2979",
  kakao: "sam345",
};

export const about = {
  description: [
    "안녕하세요! 웹과 시각 디자인을 통해 브랜드의 메시지를 명확하고 아름답게 전달하는 디자이너입니다. " +
      "반응형 프레임을 직접 설계하고 HTML/CSS 마크업을 하드코딩으로 퍼블리싱한 CJ몰·이마트몰 리뉴얼, " +
      "Adobe XD로 화면 간 흐름을 직접 연결한 인터랙티브 시뮬레이션 MYAPT APP 프로젝트를 거치며 " +
      "웹 구조와 사용자 흐름의 기본기를 탄탄히 다져 왔습니다.",
    "이제는 그 기반 위에 현대적인 웹 기술과 AI 워크플로를 결합해, 시안에 머무르지 않고 " +
      "실제 업무에서 바로 쓰는 웹앱과 자동화 도구를 만들고 있습니다. 아이디어를 기획하고 필요한 데이터·기능·콘텐츠를 채우며, " +
      "AI 워크플로 기반의 구현·검수·배포 전 과정을 관리·감독해 실제 서비스로 완성합니다. " +
      "리소스 탐색을 자동화한 Free Hub, 모션 레시피 스튜디오 Cut Atelier, 실무 AI 스킬을 정리한 AI Atelier, " +
      "폰트 검수 도구 Font Atelier, 콘텐츠 제작을 돕는 Kkoma Promptkit, 할 일 관리 앱 Todo App이 그 결과물입니다.",
    "또한 제페토(ZEPETO) 크리에이터로 팔로워 55K 규모의 채널을 꾸리며 30여 개의 월드를 직접 제작·운영했고, " +
      "크리에이터 클래스 강의도 진행했습니다. 가상 공간에서 사용자들이 반응하고 콘텐츠가 흘러가는 방식을 " +
      "직접 만들어 온 경험은, 보기 좋은 시각 디자인을 넘어 사용자 반응과 콘텐츠 흐름을 읽는 " +
      "디자인·마케팅 역량으로 이어지고 있습니다.",
    "사용자 경험과 시각적 완성도를 모두 중요하게 생각하며, 클라이언트와의 소통으로 문제를 정의하고 " +
      "기획·디자인부터 AI 구현 관리·감독까지 한 흐름으로 이어지는 실무형 솔루션을 제안합니다.",
    "AI 결과물이 빠르게 쏟아질수록 화면에 보이는 결과만으로는 조건과 과정, 실제로 쓸 수 있는지를 다 알 수 없다고 생각합니다. " +
      "직접 만들었는지 AI를 활용했는지보다, 보는 사람이 메시지를 제대로 이해하는지, 고객의 문제가 실제로 얼마나 풀렸는지, " +
      "쓰이는 현장에서 새 문제가 생기지 않는지를 먼저 봅니다. AI는 기존의 제작 능력을 대신하는 것이 아니라 선택지를 넓혀 주는 도구이고, " +
      "요구를 구체적인 조건으로 바꾸고 결과를 검수해 다음 수정을 정하는 일까지가 디자이너의 몫이라고 생각합니다.",
    "함께 일하게 될 팀에서 반복되는 공정 중 효율화·자동화할 수 있는 부분이나, 실무에 도움이 되는 " +
      "저작권 걱정 없는 사내 프리웨어 도구가 필요하다면 퇴근 후에도 아이디어를 내고 AI 워크플로로 제작해 기여하고 싶습니다.",
  ],
  highlights: [
    { label: "경력", value: "1.8+ years" },
    { label: "위치", value: "Ulsan, Korea" },
    { label: "관심 분야", value: "Visual Design · Content Marketing · AI Automation" },
  ],
};

export const approach = {
  description:
    "실무 경험은 결과물을 평가하는 데서 그치지 않고, 결과에 도달하는 과정을 설계하는 일이라고 생각합니다. " +
    "도구가 빨라질수록 기준은 더 분명해야 하고, 저는 AI와 일할 때 이런 네 가지를 지킵니다.",
  items: [
    {
      label: "01 · 기본 능력치",
      title: "좋다·아쉽다에서 한 걸음 더",
      detail:
        "AI가 만든 결과를 보고 좋다, 아쉽다에서 멈추지 않고 다음에 무엇을 고칠지 정합니다. " +
        "색채와 구성 원리는 외운 양이 아니라 실제 화면에서 문제를 찾아 고치는 데 씁니다.",
    },
    {
      label: "02 · 질문의 깊이",
      title: "요청을 조건으로 구체화합니다",
      detail:
        "질문의 깊이는 문장의 길이가 아니라 목적·타깃·사용 매체·정보 우선순위를 얼마나 잘 나눴는지에서 나옵니다. " +
        "유지할 요소와 바꿀 요소를 구분해 수정 범위를 좁혀 갑니다.",
    },
    {
      label: "03 · 업무 설계",
      title: "AI에 맡길 일과 직접 할 일을 나눕니다",
      detail:
        "후보 이미지 생성, 문구 초안, 방향 비교처럼 AI가 더 빠르게 처리할 수 있는 일을 먼저 찾습니다. " +
        "그만큼 아낀 시간은 판단·설계·소통에 다시 씁니다.",
    },
    {
      label: "04 · 검수와 완성",
      title: "수정에 강한 구조로 만들고 끝까지 검수합니다",
      detail:
        "첫 시안으로 끝나는 일이 드물기 때문에 나중에 크기와 배치만 바꿔도 되도록 구조적으로 제작합니다. " +
        "생성된 결과가 목적과 조건에 맞는지 다시 확인하고 최종 파일로 마무리합니다.",
    },
  ],
};

export const projects: Project[] = [
  {
    title: "Todo App",
    slug: "todo-app",
    description:
      "React + Vite + Tailwind CSS로 만든 할 일 관리 웹앱. " +
      "우선순위 뱃지, 실시간 시계, 필터, localStorage 저장을 지원하며 " +
      "Capacitor로 안드로이드 앱까지 확장했습니다.",
    tags: ["UI/UX", "Figma", "Web Design", "React"],
    href: "https://todo-app-hawni.vercel.app",
    github: "https://github.com/whdhrdus07-beep/todo-app",
    color: "from-primary/15 to-primary-soft/10",
    role: "아이디어 기획 · UI/UX 디렉팅 · AI 구현 관리·감독",
    duration: "2주",
    client: "개인 프로젝트",
    problem:
      "할 일을 적고 지우는 체크박스만으로는 무엇을 먼저 해야 하는지, 지금 몇 시인지 감이 오지 않았습니다. " +
      "진행 중인 일과 끝낸 일도 한 목록에 섞여 보였습니다.",
    solution:
      "높음·보통·낮음 우선순위 뱃지와 실시간 디지털 시계, 전체·진행 중·완료 필터, localStorage 자동 저장을 " +
      "한 화면에 모았습니다. React + Vite + Tailwind로 구현하고 Capacitor 안드로이드 빌드로 확장했습니다.",
    keyFeatures: [
      "할 일 추가·완료·수정·삭제 — 더블클릭으로 수정, Enter 확정·Esc 취소",
      "높음·보통·낮음 우선순위 뱃지 — 클릭할 때마다 단계 순환",
      "실시간 디지털 시계 — 오전/오후 구분, 초 단위 갱신, 오늘 날짜 표시",
      "전체 · 진행 중 · 완료 필터와 남은 개수 표시",
      "생성 시각을 '방금 전'·'N분 전'·'N시간 전' 상대 시간으로 표시",
      "localStorage 자동 저장과 구버전 데이터 우선순위 보정",
      "PC·모바일 반응형 UI와 Capacitor 기반 안드로이드 빌드 (com.hawni.todoapp)",
    ],
    designPoints: [
      "인디고 계열 CTA와 옅은 slate 배경으로 입력과 목록에 시선을 모으는 화면 구성",
      "우선순위 뱃지를 빨강·노랑·초록 색과 라벨로 구분해 목록을 훑을 때 우선순위가 바로 눈에 들어오게 함",
      "최대 너비를 좁힌 단일 카드 레이아웃과 반응형 여백·글자 크기로 모바일에서도 한 손 조작이 편하도록 구성",
      "입력창·필터·우선순위 뱃지를 같은 둥근 모서리와 그림자 언어로 통일",
    ],
    process: {
      intro:
        "체크박스와 입력창만 있던 첫 버전에서 출발해, 2026-08-01 하루 동안 v1.1부터 v1.6까지 " +
        "여섯 번의 버전을 올리며 실제 사용에서 불편한 지점을 하나씩 고쳤습니다.",
      steps: [
        {
          stage: "시행착오",
          title: "체크박스만 있으면 급한 일이 묻힌다",
          detail:
            "할 일을 적고 완료 체크하는 것만으로는 무엇을 먼저 해야 하는지 감이 오지 않았고, " +
            "목록이 길어져도 우선순위를 구분할 기준이 없었습니다. 오늘 날짜와 현재 시각도 따로 확인해야 했습니다.",
        },
        {
          stage: "해결",
          title: "우선순위 뱃지와 실시간 시계",
          detail:
            "v1.3에서 실시간 디지털 시계를 더하고, v1.4·v1.5에서 높음·보통·낮음 우선순위를 지정하고 " +
            "뱃지를 눌러 순환 변경할 수 있게 했습니다. v1.2에서 추가한 오늘 날짜와 함께 화면에서 바로 " +
            "시간 감각을 잡게 했습니다.",
        },
        {
          stage: "시행착오",
          title: "시계가 오전·오후를 구분하지 못하던 버그",
          detail:
            "v1.5와 v1.6 커밋 메시지에 남아 있는 실시간 시계 버그입니다. 시계 표기를 손보다가 v1.6에서 " +
            "오전·오후를 붙여 12시간제로 정리했고, 1초마다 갱신되는 시계는 화면을 벗어날 때 " +
            "인터벌을 정리하도록 마무리했습니다.",
        },
        {
          stage: "개선",
          title: "상대 시간 표시와 모바일·안드로이드 확장",
          detail:
            "할 일의 생성 시각을 '방금 전', 'N분 전', 'N시간 전'으로 보여 주고, 전체·진행 중·완료 필터와 " +
            "남은 개수 표시로 목록을 맥락별로 나눠 보게 했습니다. 이전 버전에서 저장된 데이터는 " +
            "우선순위 '보통'으로 보정하고, Capacitor 안드로이드 빌드까지 확장했습니다.",
        },
      ],
      result:
        "체크박스 하나뿐이던 앱이 우선순위·시간·필터·저장을 갖추고 안드로이드 앱까지 확장됐습니다. " +
        "하루에 여섯 번 버전을 올리며 쓰면서 고치는 짧은 개선 사이클의 속도를 익혔습니다.",
    },
    tech: ["React 19", "Vite 8", "Tailwind CSS v4", "localStorage", "Capacitor (Android)"],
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
    role: "서비스 기획 · 정보 구조 설계 · AI 구현 관리·감독",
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
    process: {
      intro:
        "한정무료 리소스를 손으로 찾아 다니는 일을 자동화하려고 시작했지만, 수집·확인·동기화가 맞물리는 " +
        "지점마다 실제로 겪은 문제가 있었고 하나씩 구조를 바꿔 해결했습니다.",
      steps: [
        {
          stage: "시행착오",
          title: "직접 들어가야만 갱신되는 로컬 수집",
          detail:
            "처음에는 브라우저에 탬퍼몽키 스크립트를 물려 Creative Fabrica·디자인번들·Creative Market·텀블벅을 " +
            "열어야만 목록이 최신으로 바뀌었습니다. 매일 같은 사이트를 손으로 들어가야 하는 형식이라 " +
            "자동화가 반만 된 셈이었고, GitHub Actions 크롤러는 403과 클라이언트 렌더링에 막혔습니다.",
        },
        {
          stage: "시행착오",
          title: "일괄 미확인 오클릭으로 38개 상태가 되돌아가다",
          detail:
            "확인 표시를 한꺼번에 되돌리는 일괄 미확인 버튼을 실수로 누르자 38개 항목의 확인 상태가 " +
            "순식간에 풀렸습니다. 되돌리기 어려운 동작인데도 실행 전에 아무 확인이 없었습니다.",
        },
        {
          stage: "시행착오",
          title: "Apps Script 동기화가 마감 지난 항목을 되살리다",
          detail:
            "마감이 지나 숨긴 항목을 Apps Script가 시트에서 다시 읽어 오면서 마감일이 빈 값으로 들어왔고, " +
            "화면에 다시 나타났습니다. 서버 쪽 데이터와 화면의 필터 기준이 서로 달랐습니다.",
        },
        {
          stage: "해결",
          title: "하이브리드 수집, 확인 팝업, 클라이언트 만료 필터",
          detail:
            "수집은 GitHub Actions 크롤러와 매일 18:00 브라우저 수집으로 역할을 나눴고, 일괄 미확인에는 " +
            "몇 개가 되돌아가는지 알려 주는 확인 팝업을 붙였습니다. 마감 지난 항목은 데이터에 14일까지만 " +
            "남긴 뒤 정리하고, 화면에서는 클라이언트의 만료 필터로 어느 탭에도 보이지 않게 했습니다.",
        },
      ],
      result:
        "매일 18:00 자동으로 목록이 갱신되고, 실수로 확인 상태를 잃거나 만료 항목이 되살아나는 문제가 " +
        "사라졌습니다. 마감 D-day 배지와 곧 끝나요 섹션을 중심으로 지금 챙길 것부터 보이는 " +
        "실무 아카이브로 운영 중입니다.",
    },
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
    role: "아이디어 기획 · UI/UX 디렉팅 · AI 구현 관리·감독",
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
    process: {
      intro:
        "영상 편집 중 자주 쓰는 에프터이펙트 익스프레션이 메모장과 메일에 흩어져 있던 상태에서 출발해, " +
        "코드를 눈으로 확인하고 조정하는 도구로 다시 만들었습니다.",
      steps: [
        {
          stage: "시행착오",
          title: "메모장에 흩어진 코드, 수치를 바꿀 때마다 감으로",
          detail:
            "부유하는 카메라 쉐이킹 같은 익스프레션 코드가 메일과 메모장에 흩어져 있었습니다. " +
            "freq·amp 같은 숫자를 바꿀 때마다 에프터이펙트에 붙여 프리뷰를 돌려 봐야 결과를 알 수 있었고, " +
            "어떤 장면에 쓰는 코드인지 연출 맥락도 함께 남지 않았습니다.",
        },
        {
          stage: "해결",
          title: "canvas 실시간 모션 프리뷰",
          detail:
            "익스프레션 수식을 그대로 canvas 애니메이션으로 옮겨 카드 안에서 움직임을 바로 확인할 수 " +
            "있게 했습니다. 슬라이더를 움직이면 freq·amp·fps 값에 맞춰 미리보기가 즉시 바뀌고, " +
            "옆의 코드 숫자도 함께 갱신됩니다.",
        },
        {
          stage: "해결",
          title: "미리보기 → 조정 → 복사 3단 흐름",
          detail:
            "마음에 드는 움직임이 나오면 원클릭으로 코드를 복사하고, 클립보드 권한이 막힌 환경을 위한 " +
            "대체 복사도 넣었습니다. 즐겨찾기와 JSON 백업·불러오기, Google Sheets 연동을 함께 붙여 " +
            "레시피를 꾸준히 쌓을 수 있게 했습니다.",
        },
        {
          stage: "개선",
          title: "묘사 장면 탭으로 연출 맥락까지 자산화",
          detail:
            "코드에 담기지 않던 연출 맥락을 따로 모으기 위해 상단에 묘사 장면 탭을 추가했습니다. " +
            "AI 드라마 속 화장실 좀비 장면을 1호 시드로, 물안경 편의점 장면과 일반 연출 패턴 2종을 " +
            "함께 정리해 편집 레시피와 연출 장면을 한 사이트에서 오가며 찾게 했습니다.",
        },
      ],
      result:
        "수치를 감으로 맞추던 반복 편집이 실시간 미리보기와 슬라이더 연동으로 줄어들었고, " +
        "코드와 연출 장면을 함께 쌓아 두는 모션 그래픽 실무 도구가 됐습니다.",
    },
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
    role: "아이디어 기획 · 스킬 데이터 설계 · AI 구현 관리·감독",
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
    process: {
      intro:
        "클로드와 나눈 기술 대화 27개에서 재사용할 만한 자동화 스킬 47개를 뽑아 정리했지만, " +
        "카드를 나열하는 것만으로는 실제 작업 순서가 보이지 않았습니다.",
      steps: [
        {
          stage: "시행착오",
          title: "47개 카드만으로는 보이지 않던 작업 순서",
          detail:
            "대화마다 흩어져 있던 시행착오와 해결법을 목표·시행착오·해결 원리·프롬프트 구조의 카드로 " +
            "만들었습니다. 그런데 사이트 하나를 자동화하려 할 때 어떤 스킬을 어떤 순서로 써야 하는지, " +
            "어디서 막혔는지는 카드만 보고 알기 어려웠습니다.",
        },
        {
          stage: "해결",
          title: "사이트별 파이프라인 7개로 재구성",
          detail:
            "47개 스킬을 하나도 빠뜨리지 않고 텀블벅 자동화(4단계·17스킬), 네이버 블로그, 포스타입 아카이빙, " +
            "무료 리소스 수집, 유튜브·옵시디언, 리뷰 웹툴·포트폴리오 배포, Windows 로컬·STT 자동화 " +
            "7개 파이프라인에 매핑했습니다.",
        },
        {
          stage: "해결",
          title: "시행착오 → 해결 스킬 흐름을 보여 주는 파이프라인 탭",
          detail:
            "단계마다 겪었던 시행착오와 그것을 뚫은 해결 스킬을 짝지어 보여 주고, 해당 프롬프트를 " +
            "펼쳐 보거나 사이트 전체 프롬프트를 한 번에 복사할 수 있게 했습니다. 검색어를 치면 " +
            "파이프라인 카드도 함께 걸립니다.",
        },
      ],
      result:
        "다음에 같은 사이트를 자동화할 때 어떤 순서로 어떤 스킬을 써야 하는지가 한 화면에 보이게 됐고, " +
        "47개 스킬이 7개 실제 작업 흐름으로 이어졌습니다.",
    },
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
    role: "아이디어 기획 · UI/UX 디렉팅 · AI 구현 관리·감독",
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
    process: {
      intro:
        "체험판으로 받은 전광판 폰트를 여러 환경에서 미리 써 보려고 시작했는데, " +
        "폰트 라이선스라는 벽을 먼저 피해 가야 했습니다.",
      steps: [
        {
          stage: "시행착오",
          title: "저장소에 폰트 파일을 올릴 수 없는 제약",
          detail:
            "폰트에 함께 온 안내서에서 파일 공유·재배포·판매가 금지된다는 조건을 확인했습니다. " +
            "공개 GitHub Pages 저장소에 폰트를 올리면 미리보기 사이트를 만들 수 없었고, " +
            "한글 자모가 빠지거나 깨진 글리프를 찾는 일도 눈으로 해야 했습니다.",
        },
        {
          stage: "해결",
          title: "IndexedDB에만 머무는 내 폰트 서랍",
          detail:
            "폰트 파일(.otf/.ttf/.woff2)은 서버가 아니라 브라우저 IndexedDB에만 저장하고 FontFace API로 " +
            "불러와 미리보기에 씁니다. 저장소에는 코드만 올라가니 재배포 없이 라이선스를 지킬 수 있었습니다.",
        },
        {
          stage: "해결",
          title: "6종 디스플레이 테마와 자모 검수·PNG 저장",
          detail:
            "지하철 전광판, 버스 BIT, 스코어보드, 네온사인, 포스터 목업, 아케이드 6가지 테마에 실사용 " +
            "문구 프리셋을 넣고, 글자 크기·행간·자간·LED 발광과 색상을 조절할 수 있게 했습니다. " +
            "한글 자모와 누락 글리프를 검수하고 미리보기 화면을 PNG 시안으로 바로 저장합니다.",
        },
        {
          stage: "개선",
          title: "안내서의 규칙을 UI로, 오류 밈 프리셋까지",
          detail:
            "안내서가 권한 16의 배수 글자 크기(16~96px)와 어두운 배경을 컨트롤 기본값에 반영했고, " +
            "다음 날에는 지하철 전광판 오류 밈 프리셋 6종을 추가해 재미있게 검수할 수 있게 했습니다.",
        },
      ],
      result:
        "폰트 파일을 공개하지 않고도 테마 미리보기·자모 검수·PNG 시안 저장을 한 화면에서 끝내는 " +
        "타이포그래피 QA 도구가 됐습니다.",
    },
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
    role: "서비스 기획 · 프롬프트·콘텐츠 설계 · AI 구현 관리·감독",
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
    process: {
      intro:
        "블로그 후기와 텀블벅 체험단 글을 쓸 때마다 프롬프트를 새로 적고, " +
        "표기 규칙이 지켜졌는지 눈으로 확인하던 일에서 출발했습니다.",
      steps: [
        {
          stage: "시행착오",
          title: "일반 프롬프트로는 매번 어색한 문체와 표기",
          detail:
            "일반 프롬프트로 후기를 생성하면 문체가 딱딱해지고, 평소 쓰지 않는 겹낫표·꺾쇠 기호가 " +
            "섞였습니다. 공정위 문구, 필수 포함 정보, 제외 항목, 희망 분량도 매번 다시 적어야 했습니다.",
        },
        {
          stage: "해결",
          title: "겹낫표·꺾쇠 금지 규칙을 공통 규칙으로 고정",
          detail:
            "겹낫표·꺾쇠와 장식 괄호, 본문 해시태그를 쓰지 않는 표기 규칙을 모든 말투의 공통 작성 " +
            "규칙에 넣어 말투를 바꿔도 빠지지 않게 했습니다. 체험단·맛집·커뮤니티 프리셋에 공정위 " +
            "문구와 태그 개수 같은 조건도 함께 담았습니다.",
        },
        {
          stage: "해결",
          title: "실사용 디테일 중심의 말투 프리셋 9종",
          detail:
            "매니아·전문가·괴짜 무드 같은 기본 말투에 감성 에세이·수다쟁이 찐후기·시크 담백을 더했고, " +
            "실제 텀블벅 후기에서 뽑은 실사용 비교·디테일 감동형, 이모지 섹션, 담백 응원 3종을 추가해 " +
            "9종을 완성했습니다. 포장·스티커·제품 형태를 비유하는 실사용 디테일과 랜덤 말투 뽑기까지 더했습니다.",
        },
        {
          stage: "개선",
          title: "이미지 탭의 한영 분리와 원클릭 프리셋",
          detail:
            "이미지 제작 탭은 한국어/English 출력을 분리하고 블로그 썸네일·감성 연출 컷·인용 배너 " +
            "프리셋 3종을 넣어 다듬었습니다. 입력값은 localStorage에만 저장해 외부 서버로 보내지 않습니다.",
        },
      ],
      result:
        "말투를 바꿔도 표기 규칙과 구성이 무너지지 않아, 블로그 후기와 텀블벅 커뮤니티 원고를 " +
        "같은 품질로 반복 생산할 수 있게 됐습니다.",
    },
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
  {
    category: "AI 활용 · 이해도",
    items: [
      { name: "AI Workflow / Automation", percent: 90 },
      { name: "Prompt Engineering", percent: 90 },
      { name: "AI Web App Directing", percent: 88 },
      { name: "Claude Code / GPT", percent: 90 },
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