"""PDF 포트폴리오에서 갤러리 이미지를 뽑아 public/gallery/ 아래에 저장한다.

사용법: python3 scripts/extract_portfolio.py <pdf 경로>
필요: pymupdf, Pillow
"""
import sys, os, io
import pymupdf
from PIL import Image, ImageChops

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "gallery")
DPI = 200

SECTIONS = {
    "myapt": [4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19],
    "emart": [20, 21, 22, 23],
    "emart-mall": [24, 25],
    "cj-mall": [26, 27, 28],
    "logo": [35, 36, 37, 38, 39],
}
BANNER_PAGES = [30, 31, 32, 33, 34]
SINGLE_BANNER_PAGES = {33}

def save(im: Image.Image, path: str, width: int, quality: int = 82):
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, "WEBP", quality=quality, method=6)
    return os.path.getsize(path)

def trim_white(im: Image.Image, tol: int = 8) -> Image.Image:
    bg = Image.new("RGB", im.size, (255, 255, 255))
    diff = ImageChops.difference(im.convert("RGB"), bg).convert("L")
    bbox = diff.point(lambda v: 255 if v > tol else 0).getbbox()
    return im.crop(bbox) if bbox else im

def page_image(doc, page: int) -> Image.Image:
    pix = doc[page - 1].get_pixmap(dpi=DPI)
    return Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB")


def main(pdf_path: str):
    doc = pymupdf.open(pdf_path)
    total = 0
    tally = []

    # 표지 (PDF 미리보기용)
    cover = page_image(doc, 1)
    size = save(cover, os.path.join(ROOT, "public", "portfolio-cover.webp"), 1200, 84)
    tally.append(("public/portfolio-cover.webp", size))

    for section, pages in SECTIONS.items():
        for page in pages:
            im = page_image(doc, page)
            if page == 36:
                im = trim_white(im)
            key = f"{section}-p{page:02d}"
            full = os.path.join(OUT, section, f"{key}.webp")
            thumb = os.path.join(OUT, section, f"{key}-thumb.webp")
            tally.append((full, save(im, full, 1600)))
            tally.append((thumb, save(im, thumb, 760, 74)))

    banner_index = 0
    for page in BANNER_PAGES:
        im = page_image(doc, page)
        if page in SINGLE_BANNER_PAGES:
            parts = [trim_white(im)]
        else:
            mid = im.width // 2
            parts = [trim_white(im.crop((0, 0, mid, im.height))),
                     trim_white(im.crop((mid, 0, im.width, im.height)))]
        for part in parts:
            if part.width < 200:
                continue
            banner_index += 1
            key = f"banner-{banner_index:02d}"
            full = os.path.join(OUT, "banner", f"{key}.webp")
            thumb = os.path.join(OUT, "banner", f"{key}-thumb.webp")
            tally.append((full, save(part, full, 900)))
            tally.append((thumb, save(part, thumb, 520, 74)))

    for path, size in tally:
        print(f"{size/1024:7.1f}KB {os.path.relpath(path, ROOT)}")
    print("total", round(sum(s for _, s in tally) / 1024 / 1024, 2), "MB")

if __name__ == "__main__":
    main(sys.argv[1])
