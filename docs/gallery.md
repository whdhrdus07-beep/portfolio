# 작업 갤러리 이미지

`public/gallery/` 아래 이미지는 `2024_1-1_김경환_포트폴리오.pdf`(40페이지)에서 뽑은 것입니다.
원본 PDF는 `public/portfolio.pdf`, 표지 미리보기는 `public/portfolio-cover.webp`입니다.

| 폴더 | PDF 페이지 | 내용 |
| --- | --- | --- |
| `myapt/` | 4–19 | 01 UI/UX · MYAPT APP |
| `emart/` | 20–23 | 02 WEB · EMART RENEWAL |
| `emart-mall/` | 24–25 | 03 WEB · EMART MALL RENEWAL |
| `cj-mall/` | 26–28 | 04 RESPONSIVE · CJ MALL RENEWAL |
| `banner/` | 30–34 | 05 BANNER DESIGN (배너 9종 크롭) |
| `logo/` | 35–39 | 06 LOGO DESIGN (36p는 여백 크롭) |

- 원본: 페이지당 200dpi 렌더 → 긴 변 1600px WebP(q82), 목록용 썸네일은 760px WebP(q74)
- 배너는 페이지를 좌/우로 나눈 뒤 흰 여백을 잘라 개별 배너로 저장 (900px WebP)
- 다시 만들기: `python3 scripts/extract_portfolio.py "../downloads/portfolio/2024_1-1_김경환_포트폴리오.pdf"` (pymupdf, Pillow 필요)
- 데이터 정의: `src/data/gallery.ts`
