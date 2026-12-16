"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useRef, useState } from "react";
import {
  gallerySections,
  galleryTabs,
  galleryTotal,
  type GalleryItem,
  type GallerySection,
} from "@/data/gallery";

/** "전체" 탭에서는 섹션마다 앞쪽 몇 컷만 미리 보여 준다. */
const PREVIEW_COUNT = 6;

type Plate = GalleryItem & {
  sectionId: string;
  sectionNo: string;
  sectionTitle: string;
};

function PlateCard({
  item,
  index,
  onOpen,
  masonry,
}: {
  item: Plate;
  index: number;
  onOpen: (index: number) => void;
  masonry: boolean;
}) {
  return (
    <figure
      className={
        masonry
          ? "mb-4 break-inside-avoid"
          : "group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent-border"
      }
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`${item.title} 크게 보기`}
        className={
          masonry
            ? "group relative block w-full overflow-hidden rounded-xl border border-border bg-surface"
            : "relative block w-full overflow-hidden bg-background/40"
        }
      >
        <span className={masonry ? "" : "relative block aspect-[1414/1000] overflow-hidden"}>
          <img
            src={item.thumb}
            alt={`${item.sectionTitle} — ${item.title}`}
            loading="lazy"
            decoding="async"
            className={
              masonry
                ? "block h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
                : "h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
            }
          />
        </span>
        <span className="pointer-events-none absolute inset-0 opacity-0 ring-1 ring-inset ring-accent-ring transition-opacity duration-300 group-hover:opacity-100" />
        <span className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 9V5a1 1 0 011-1h4M20 9V5a1 1 0 00-1-1h-4M4 15v4a1 1 0 001 1h4m11-5v4a1 1 0 01-1 1h-4"
            />
          </svg>
        </span>
        {item.page && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/55 px-2 py-0.5 text-[11px] font-medium text-white/90 backdrop-blur-sm">
            p.{item.page}
          </span>
        )}
      </button>

      <figcaption className={masonry ? "mt-2 px-1" : "px-4 py-3.5"}>
        <p className="text-sm font-semibold text-foreground">{item.title}</p>
        <p className="mt-1 text-xs leading-relaxed break-keep text-muted">{item.caption}</p>
      </figcaption>
    </figure>
  );
}

function SectionHeader({
  section,
  shown,
  total,
  onSeeAll,
}: {
  section: GallerySection;
  shown: number;
  total: number;
  onSeeAll?: () => void;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">
          {section.no} · {section.category}
        </p>
        <h3 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem]">
          {section.title}
        </h3>
        <p className="mt-3 text-sm leading-[1.75] break-keep text-secondary">
          {section.summary}
        </p>
        <ul className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
          {section.meta.map((m, i) => (
            <li key={m} className="flex items-center gap-2">
              {i > 0 && <span className="text-faint">·</span>}
              <span>{m}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs tabular-nums text-muted">
          {shown}/{total}컷
        </span>
        {onSeeAll && (
          <button
            type="button"
            onClick={onSeeAll}
            className="rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-secondary transition-colors hover:border-accent-border hover:text-accent"
          >
            전체 보기
          </button>
        )}
      </div>
    </div>
  );
}

function Lightbox({
  items,
  index,
  onClose,
  onMove,
}: {
  items: Plate[];
  index: number;
  onClose: () => void;
  onMove: (next: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove((index + 1) % items.length);
      if (e.key === "ArrowLeft") onMove((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, onClose, onMove]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} 이미지 크게 보기`}
      className="gallery-lightbox fixed inset-0 z-[100] flex flex-col bg-black/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 text-white/80 sm:px-6">
        <p className="truncate text-xs tracking-wide">
          <span className="text-accent-soft">{item.sectionNo}</span>{" "}
          {item.sectionTitle}
        </p>
        <p className="shrink-0 text-xs tabular-nums">
          {index + 1} / {items.length}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="닫기"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-2 sm:px-16"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onMove((index - 1 + items.length) % items.length)}
          aria-label="이전 이미지"
          className="absolute left-1 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-4 sm:h-11 sm:w-11"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <img
          src={item.src}
          alt={`${item.sectionTitle} — ${item.title}`}
          className="gallery-lightbox-image max-h-[calc(100dvh-15rem)] max-w-full rounded-lg object-contain shadow-2xl shadow-black/60"
        />

        <button
          type="button"
          onClick={() => onMove((index + 1) % items.length)}
          aria-label="다음 이미지"
          className="absolute right-1 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-4 sm:h-11 sm:w-11"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="shrink-0 px-4 pb-4 pt-1 text-center sm:px-16" onClick={(e) => e.stopPropagation()}>
        <p className="text-sm font-semibold text-white">{item.title}</p>
        <p className="mx-auto mt-1 max-w-2xl text-xs leading-relaxed break-keep text-white/65">
          {item.caption}
        </p>
        <p className="mt-2 text-[11px] text-white/40">
          ← → 다음 이미지 · ESC 닫기{item.page ? ` · PDF p.${item.page}` : ""}
        </p>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [active, setActive] = useState("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const previewMode = active === "all";
  const sections = useMemo(
    () =>
      active === "all"
        ? gallerySections
        : gallerySections.filter((s) => s.id === active),
    [active]
  );

  const plates = useMemo(
    () =>
      sections.flatMap((section) =>
        (previewMode ? section.items.slice(0, PREVIEW_COUNT) : section.items).map(
          (item) => ({
            ...item,
            sectionId: section.id,
            sectionNo: section.no,
            sectionTitle: section.title,
          })
        )
      ),
    [sections, previewMode]
  );

  const offsets = useMemo(() => {
    const counts = sections.map((section) =>
      previewMode
        ? Math.min(section.items.length, PREVIEW_COUNT)
        : section.items.length
    );
    return counts.map((_, i) =>
      counts.slice(0, i).reduce((sum, count) => sum + count, 0)
    );
  }, [sections, previewMode]);

  const closeLightbox = useMemo(() => () => setLightbox(null), []);

  return (
    <section id="gallery" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Portfolio Gallery
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              작업 갤러리
            </h2>
            <p className="mt-4 text-[15px] leading-[1.75] break-keep text-secondary sm:text-base">
              반응형 프레임 설계와 HTML/CSS 하드코딩 퍼블리싱, Adobe XD 프로토타입 등
              지금의 웹앱 구현을 받쳐 온 대표 작업을 섹션별로 모은 아카이브입니다. 이미지를
              누르면 크게 볼 수 있습니다.
            </p>
          </div>
          <p className="rounded-full border border-border px-4 py-2 text-xs text-muted">
            PDF 40페이지 · {gallerySections.length}개 섹션 · {galleryTotal}컷
          </p>
        </div>

        {/* 섹션 탭 */}
        <div
          aria-label="갤러리 섹션"
          className="-mx-6 mt-10 flex gap-2 overflow-x-auto px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {galleryTabs.map((tab) => {
            const selected = active === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setActive(tab.id);
                  setLightbox(null);
                }}
                className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors ${
                  selected
                    ? "border-accent-border bg-accent text-black"
                    : "border-border text-secondary hover:border-accent-border hover:text-accent"
                }`}
              >
                {tab.no && (
                  <span
                    className={`text-[11px] font-semibold tabular-nums ${
                      selected ? "text-black/60" : "text-faint"
                    }`}
                  >
                    {tab.no}
                  </span>
                )}
                <span className={selected ? "font-semibold" : "font-medium"}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-12 space-y-20">
          {sections.map((section, sIdx) => {
            const limit = previewMode
              ? Math.min(section.items.length, PREVIEW_COUNT)
              : section.items.length;
            const shown = section.items.slice(0, limit);
            const offset = offsets[sIdx];
            const masonry = section.layout === "masonry";

            return (
              <div key={section.id}>
                <SectionHeader
                  section={section}
                  shown={limit}
                  total={section.items.length}
                  onSeeAll={
                    previewMode && section.items.length > PREVIEW_COUNT
                      ? () => setActive(section.id)
                      : undefined
                  }
                />

                {masonry ? (
                  <div className="mt-6 columns-2 gap-4 md:columns-3">
                    {shown.map((item, i) => (
                      <PlateCard
                        key={item.src}
                        item={{
                          ...item,
                          sectionId: section.id,
                          sectionNo: section.no,
                          sectionTitle: section.title,
                        }}
                        index={offset + i}
                        onOpen={setLightbox}
                        masonry
                      />
                    ))}
                  </div>
                ) : (
                  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {shown.map((item, i) => (
                      <PlateCard
                        key={item.src}
                        item={{
                          ...item,
                          sectionId: section.id,
                          sectionNo: section.no,
                          sectionTitle: section.title,
                        }}
                        index={offset + i}
                        onOpen={setLightbox}
                        masonry={false}
                      />
                    ))}
                  </div>
                )}

                {previewMode && section.items.length > PREVIEW_COUNT && (
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => setActive(section.id)}
                      className="text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                    >
                      {section.title} {section.items.length}컷 전체 보기 &rarr;
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <p className="mt-16 text-center text-sm leading-relaxed break-keep text-muted">
          더 자세한 작업 과정과 표지는{" "}
          <a
            href="#portfolio-pdf"
            className="font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:text-accent-hover"
          >
            PDF 포트폴리오
          </a>
          에서 한 번에 볼 수 있습니다.
        </p>
      </div>

      {lightbox !== null && (
        <Lightbox
          items={plates}
          index={lightbox}
          onClose={closeLightbox}
          onMove={setLightbox}
        />
      )}
    </section>
  );
}
