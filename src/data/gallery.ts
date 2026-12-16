export interface GalleryItem {
  /** 원본(라이트박스용) 이미지 경로 */
  src: string;
  /** 목록용 썸네일 경로 */
  thumb: string;
  title: string;
  caption: string;
  /** PDF 원본 페이지 번호 */
  page?: number;
  /** 세로형 타일(배너 등) */
  tall?: boolean;
}

export interface GallerySection {
  id: string;
  no: string;
  category: string;
  title: string;
  /** 탭에 표시할 짧은 이름 */
  tabLabel: string;
  summary: string;
  meta: string[];
  tools: string[];
  layout?: "grid" | "masonry";
  items: GalleryItem[];
}

const myapt = (page: number) => ({
  src: `/gallery/myapt/myapt-p${String(page).padStart(2, "0")}.webp`,
  thumb: `/gallery/myapt/myapt-p${String(page).padStart(2, "0")}-thumb.webp`,
  page,
});

const emart = (page: number) => ({
  src: `/gallery/emart/emart-p${String(page).padStart(2, "0")}.webp`,
  thumb: `/gallery/emart/emart-p${String(page).padStart(2, "0")}-thumb.webp`,
  page,
});

const emartMall = (page: number) => ({
  src: `/gallery/emart-mall/emart-mall-p${String(page).padStart(2, "0")}.webp`,
  thumb: `/gallery/emart-mall/emart-mall-p${String(page).padStart(2, "0")}-thumb.webp`,
  page,
});

const cjMall = (page: number) => ({
  src: `/gallery/cj-mall/cj-mall-p${String(page).padStart(2, "0")}.webp`,
  thumb: `/gallery/cj-mall/cj-mall-p${String(page).padStart(2, "0")}-thumb.webp`,
  page,
});

const logo = (page: number) => ({
  src: `/gallery/logo/logo-p${String(page).padStart(2, "0")}.webp`,
  thumb: `/gallery/logo/logo-p${String(page).padStart(2, "0")}-thumb.webp`,
  page,
});

const banner = (n: number) => ({
  src: `/gallery/banner/banner-${String(n).padStart(2, "0")}.webp`,
  thumb: `/gallery/banner/banner-${String(n).padStart(2, "0")}-thumb.webp`,
  tall: true,
});

export const gallerySections: GallerySection[] = [
  {
    id: "myapt",
    no: "01",
    category: "UI/UX DESIGN",
    title: "MYAPT APP",
    tabLabel: "MYAPT APP",
    summary:
      "아파트 관리 서비스를 브랜드부터 앱 화면까지 설계한 팀 프로젝트입니다. " +
      "경비실 재방송·관리비·커뮤니티라는 세 가지 생활 문제에서 출발해 " +
      "브랜드 아이덴티티, 유저 플로우, 화면 디자인을 한 흐름으로 정리했고, " +
      "Adobe XD로 화면 간 이동과 인터랙션을 직접 연결한 인터랙티브 시뮬레이션으로 완성했습니다. " +
      "시뮬레이션으로 쌓은 사용자 흐름 설계가 지금은 실제로 동작하는 웹앱을 기획하고 완성하는 기반이 되었습니다.",
    meta: ["팀 프로젝트", "브랜드 전략 / 디자인 / 목업", "Adobe XD 인터랙티브 시뮬레이션"],
    tools: ["Adobe XD", "Photoshop", "Illustrator"],
    items: [
      {
        ...myapt(4),
        title: "APP DESIGN — 프로젝트 오프닝",
        caption: "아파트를 스마트하게 관리하는 방법을 대화 형식으로 풀어낸 섹션 표지",
      },
      {
        ...myapt(5),
        title: "BRAND OVERVIEW",
        caption: "브랜드 개요와 기여도·작업 기간·주요 역할 정리, 스마트 아파트 'MYAPT'",
      },
      {
        ...myapt(6),
        title: "DESIGN CONCEPT",
        caption: "불편했던 경비실 재방송과 관리비 관리를 편리하게 바꾸는 브랜드 정의",
      },
      {
        ...myapt(7),
        title: "PROJECT GOAL",
        caption: "다음 이사까지 · 한 곳에서 · 다양한 커뮤니티까지, 세 가지 목표",
      },
      {
        ...myapt(8),
        title: "STRATEGY",
        caption: "국내 통계 자료로 실제 빈번한 문제를 파악하고 브랜드 방향성을 분석",
      },
      {
        ...myapt(9),
        title: "PERSONA & KEYWORD",
        caption: "실사용자 두 명의 목소리로 페르소나를 세우고 MY + APT 키워드 정의",
      },
      {
        ...myapt(10),
        title: "LOGO",
        caption: "M과 A를 아파트 형상으로 풀어낸 로고와 앱 아이콘",
      },
      {
        ...myapt(11),
        title: "COLOR & FONT SYSTEM",
        caption: "친근함과 접근성을 담은 오렌지 컬러 팔레트와 Noto Sans KR 조합",
      },
      {
        ...myapt(12),
        title: "USER FLOW",
        caption: "로그인부터 커뮤니티·마이페이지까지 5개 축으로 정리한 유저 플로우",
      },
      {
        ...myapt(14),
        title: "DESIGN OUTPUT — 투데이",
        caption: "재방송·공지·관리비·편의기능을 순차적으로 보여주는 메인 화면",
      },
      {
        ...myapt(15),
        title: "관리 기능 — 납부 내역",
        caption: "이번 달 사용 내역과 관리비 비율을 한눈에 정리한 화면",
      },
      {
        ...myapt(16),
        title: "공지사항",
        caption: "방송을 놓친 사용자를 위한 오늘의 공지사항 화면",
      },
      {
        ...myapt(17),
        title: "커뮤니티",
        caption: "비대면 소모임과 온라인 반상회를 위한 커뮤니티 화면",
      },
      {
        ...myapt(18),
        title: "APP MOCKUP",
        caption: "커뮤니티 화면을 실사용 환경으로 확인한 앱 목업",
      },
      {
        ...myapt(19),
        title: "FINAL MOCKUP",
        caption: "다섯 개 화면을 한 번에 정리한 최종 목업",
      },
    ],
  },
  {
    id: "emart",
    no: "02",
    category: "WEB DESIGN",
    title: "EMART RENEWAL",
    tabLabel: "EMART",
    summary:
      "상품을 쉽고 빠르게 만나야 하는 쇼핑몰의 목적에 맞춰, 콘텐츠 홍보는 줄이고 " +
      "상품 페이지 중심으로 재구성한 이마트 웹 리뉴얼입니다. " +
      "반응형 프레임을 직접 설계하고 HTML/CSS 마크업을 하드코딩으로 퍼블리싱해, " +
      "디자인부터 웹 구조 구현까지 직접 진행했습니다.",
    meta: ["개인 프로젝트", "UI/UX / 디자인", "반응형 프레임 · HTML/CSS 하드코딩"],
    tools: ["Photoshop", "HTML", "CSS", "JavaScript"],
    items: [
      {
        ...emart(20),
        title: "WEB DESIGN — 섹션 표지",
        caption: "브랜드 차별화·고객 마인드·디자인 씽킹을 키워드로 정리한 표지",
      },
      {
        ...emart(21),
        title: "EMART RENEWAL",
        caption: "프로젝트 개요와 작업 기간·역할, 이마트 웹 리뉴얼의 방향",
      },
      {
        ...emart(22),
        title: "메인 페이지 설계",
        caption: "헤더·메인 슬라이드·스토어 구조를 설명한 메인 화면 설계",
      },
      {
        ...emart(23),
        title: "이벤트 & 브랜드 영역",
        caption: "이벤트 상품과 신세계 계열 브랜드를 함께 보여주는 하단 영역",
      },
    ],
  },
  {
    id: "emart-mall",
    no: "03",
    category: "WEB DESIGN",
    title: "EMART MALL RENEWAL",
    tabLabel: "EMART MALL",
    summary:
      "카테고리별 상품 노출과 인기 상품 우선 배치로 사용자가 원하는 상품에 " +
      "빠르게 닿도록 설계한 이마트몰 웹 리뉴얼입니다. " +
      "프레임 설계부터 HTML/CSS 하드코딩 마크업까지 직접 퍼블리싱해 " +
      "쇼핑몰의 정보 구조와 레이아웃을 웹에서 그대로 구현했습니다.",
    meta: ["개인 프로젝트", "UI/UX / 디자인", "HTML/CSS 하드코딩 마크업"],
    tools: ["Photoshop", "HTML", "CSS", "JavaScript"],
    items: [
      {
        ...emartMall(24),
        title: "EMART MALL RENEWAL",
        caption: "카테고리별 상품 노출과 인기 순 배치를 정리한 프로젝트 개요",
      },
      {
        ...emartMall(25),
        title: "OUTPUT",
        caption: "늘 신선한 식품을 전하는 기업 이마트몰의 완성 화면",
      },
    ],
  },
  {
    id: "cj-mall",
    no: "04",
    category: "RESPONSIVE DESIGN",
    title: "CJ MALL RENEWAL",
    tabLabel: "CJ MALL",
    summary:
      "반응형이 없던 사이트를 태블릿·모바일까지 확장하고, " +
      "쇼핑몰이라는 성격을 살려 브랜드 컬러를 곳곳에 배치한 리뉴얼입니다. " +
      "브레이크포인트별 반응형 프레임을 직접 짜고 HTML/CSS를 하드코딩으로 퍼블리싱하며 " +
      "화면 크기에 따른 구조 변화를 손으로 검증했습니다.",
    meta: ["개인 프로젝트", "반응형 웹 설계", "HTML/CSS 하드코딩 퍼블리싱"],
    tools: ["Photoshop", "HTML", "CSS", "JavaScript"],
    items: [
      {
        ...cjMall(26),
        title: "CJ MALL RENEWAL",
        caption: "반응형 지원과 브랜드 컬러 강조를 중심에 둔 프로젝트 개요",
      },
      {
        ...cjMall(27),
        title: "TABLET & PUBLISHING",
        caption: "화면 크기에 맞춰 최적화한 태블릿 목업과 퍼블리싱 코드",
      },
      {
        ...cjMall(28),
        title: "MOBILE & PUBLISHING",
        caption: "작은 화면에서도 상품 정보를 간편하게 보는 모바일 목업",
      },
    ],
  },
  {
    id: "banner",
    no: "05",
    category: "BANNER DESIGN",
    title: "BANNER WORKS",
    tabLabel: "BANNER",
    summary:
      "이커머스 프로모션 배너 디자인 모음입니다. " +
      "기획 의도를 한 장에 담아내는 카피 배치와 제품 이미지 보정을 중심으로 작업했습니다.",
    meta: ["개인 작업", "배너 디자인", "Photoshop · Illustrator"],
    tools: ["Photoshop", "Illustrator"],
    layout: "masonry",
    items: [
      {
        ...banner(1),
        title: "CU 편스토랑",
        caption: "우승상품이 살포시 다가온, CU 편스토랑 프로모션 배너",
      },
      {
        ...banner(2),
        title: "배달의민족 할인",
        caption: "최대 3,000원 할인 쿠폰을 강조한 제휴 프로모션 배너",
      },
      {
        ...banner(3),
        title: "바삭한 과자 1+1",
        caption: "단 3일간 1+1 행사와 가격을 한눈에 보여주는 배너",
      },
      {
        ...banner(4),
        title: "콜린케어 레몬톡",
        caption: "성분을 연결선으로 풀어낸 3일 클렌즈 배너",
      },
      {
        ...banner(5),
        title: "배스킨라빈스 싱싱농장",
        caption: "제철 과일의 맛을 설명 문구로 살린 아이스크림 배너",
      },
      {
        ...banner(6),
        title: "숏팅 슈가 스크럽",
        caption: "핑크 톤과 제형 이미지로 신제품을 소개한 뷰티 배너",
      },
      {
        ...banner(7),
        title: "관절키퍼",
        caption: "하루 한 번 섭취라는 메시지를 정돈해 전달한 건강기능식품 배너",
      },
      {
        ...banner(8),
        title: "세라 보습 라인",
        caption: "보습 라인의 제품군을 한 줄로 정리한 뷰티 배너",
      },
      {
        ...banner(9),
        title: "배스킨라빈스 싱글킹",
        caption: "주문 전 싱글킹 무료 혜택을 알리는 카카오톡 배너",
      },
    ],
  },
  {
    id: "logo",
    no: "06",
    category: "LOGO DESIGN",
    title: "BUWONDONG LOGO",
    tabLabel: "LOGO",
    summary:
      "옛날 칼국수 식당을 현대식으로 재해석한 브랜딩 작업입니다. " +
      "면과 그릇을 단순한 도형으로 정리해 로고·명함·간판·시트까지 확장했습니다.",
    meta: ["개인 프로젝트", "브랜딩 로고 / 목업"],
    tools: ["Illustrator", "Photoshop"],
    items: [
      {
        ...logo(35),
        title: "LOGO DESIGN",
        caption: "부원동 칼국수·수제비 로고 브랜딩 개요",
      },
      {
        ...logo(36),
        title: "COLOR VARIATION",
        caption: "다크·베이지·블루 배경에 맞춘 세 가지 컬러 배리에이션",
      },
      {
        ...logo(37),
        title: "BUSINESS CARD",
        caption: "로고를 명함에 적용한 목업",
      },
      {
        ...logo(38),
        title: "SIGN & MOCKUP",
        caption: "나무 간판에 적용해 브랜드 톤을 확인한 목업",
      },
      {
        ...logo(39),
        title: "WINDOW GRAPHIC",
        caption: "매장 유리면에 적용한 시트 그래픽 목업",
      },
    ],
  },
];

export const galleryTabs = [
  { id: "all", label: "전체", no: "" },
  ...gallerySections.map((s) => ({ id: s.id, label: s.tabLabel, no: s.no })),
];

export const galleryTotal = gallerySections.reduce(
  (sum, section) => sum + section.items.length,
  0
);
