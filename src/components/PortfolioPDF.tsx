/* eslint-disable @next/next/no-img-element */

const SECTIONS = [
  "01 UI/UX · MYAPT APP",
  "02 WEB · EMART RENEWAL",
  "03 WEB · EMART MALL",
  "04 RESPONSIVE · CJ MALL",
  "05 BANNER DESIGN",
  "06 LOGO DESIGN",
];

export default function PortfolioPDF() {
  return (
    <section id="portfolio-pdf" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="neu-raised overflow-hidden rounded-2xl p-5 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12">
            <div className="min-w-0">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
                Full Portfolio
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                전체 작업물 확인
              </h2>
              <p className="mt-4 text-[15px] leading-[1.75] break-keep text-secondary sm:text-base">
                브랜드 아이덴티티부터 UI/UX, 웹 리뉴얼, 배너와 로고 작업까지 40페이지에
                담았습니다. 표지를 누르면 PDF가 새 탭에서 열리고, 아래에서 파일로도
                받으실 수 있습니다.
              </p>

              <ul className="mt-7 grid gap-x-6 gap-y-2.5 text-sm leading-relaxed text-muted sm:mt-8 sm:grid-cols-2 sm:gap-y-3">
                {SECTIONS.map((section) => (
                  <li key={section} className="flex items-center gap-2">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{section}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap gap-3 sm:mt-10 sm:gap-4">
                <a
                  href="/portfolio.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pdf-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m.75 12l3-3m0 0l3 3m-3-3v6m-6-9h12a2.25 2.25 0 002.25-2.25V5.25A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25v10.5A2.25 2.25 0 005.25 18z"
                    />
                  </svg>
                  PDF 새 탭에서 열기
                </a>
                <a
                  href="/portfolio.pdf"
                  download
                  className="pdf-btn-secondary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                    />
                  </svg>
                  다운로드
                </a>
              </div>

              <p className="mt-6 text-xs leading-relaxed text-secondary">
                40페이지 · PDF 9.3MB ·{" "}
                <a
                  href="#gallery"
                  className="text-muted underline decoration-border underline-offset-4 transition-colors hover:text-accent"
                >
                  갤러리에서 먼저 보기
                </a>
              </p>
            </div>

            <div className="flex min-w-0 items-center justify-center">
              <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px]">
                <div className="absolute -inset-2 -z-10 rounded-2xl border border-primary/20 sm:-inset-3" />
                <div className="absolute -inset-4 -z-20 rounded-3xl border border-primary/10 sm:-inset-7" />
                <a
                  href="/portfolio.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="김경환 포트폴리오 PDF 열기"
                  className="group relative block w-full -rotate-1 overflow-hidden rounded-lg border border-border bg-white shadow-2xl shadow-black/30 transition-transform duration-500 hover:-translate-y-1 hover:rotate-0"
                >
                  <img
                    src="/portfolio-cover.webp"
                    alt="김경환 포트폴리오 표지"
                    width={1200}
                    height={849}
                    loading="lazy"
                    decoding="async"
                    className="block w-full"
                  />
                  <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5" />
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/25">
                    <span className="rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-black opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100">
                      PDF 열기
                    </span>
                  </span>
                </a>
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold tracking-wide text-black shadow-md shadow-primary/30">
                  PDF · 40p
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
