"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { skills } from "@/data/portfolio";
import type { SkillItem } from "@/data/portfolio";

const TOTAL_DOTS = 20;
const DOT_SIZE = 5;
const GAP = 3;
const STAGGER_DELAY = 80;
const ANIM_DURATION = 400;

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
}

function SkillDots({ percent, animated }: { percent: number; animated: boolean }) {
  const filledCount = Math.round((percent / 100) * TOTAL_DOTS);
  const reduced = usePrefersReducedMotion();

  return (
    <div
      className="flex w-full items-center justify-between"
      style={{ gap: GAP, height: DOT_SIZE }}
    >
      {Array.from({ length: TOTAL_DOTS }).map((_, i) => {
        const isFilled = animated && i < filledCount;
        return (
          <span
            key={i}
            className="inline-block rounded-[2px]"
            style={{
              width: DOT_SIZE,
              height: DOT_SIZE,
              backgroundColor: isFilled ? "var(--primary)" : "var(--border)",
              transform: isFilled && !reduced ? "scale(1)" : "scale(0.6)",
              transitionDelay: animated && !reduced ? `${i * STAGGER_DELAY}ms` : "0ms",
              transitionProperty: "background-color, transform",
              transitionDuration: reduced ? "0ms" : `${ANIM_DURATION}ms`,
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
        );
      })}
    </div>
  );
}

function SkillCounter({ percent, animated }: { percent: number; animated: boolean }) {
  const [counted, setCounted] = useState<number | null>(null);
  const reduced = usePrefersReducedMotion();
  const running = animated && !reduced;

  useEffect(() => {
    if (!running) return;
    const duration = 1200;
    const startTime = performance.now();
    let frame = 0;

    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounted(Math.round(eased * percent));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, percent]);

  const displayed = running ? counted ?? 0 : percent;

  return (
    <span className="neu-raised flex h-10 w-14 shrink-0 items-center justify-center rounded-lg bg-neutral-100/5 text-sm font-semibold tabular-nums leading-relaxed text-accent">
      {displayed}%
    </span>
  );
}

export default function Skills() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Proficiency
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            기술 · 툴 이해도
          </h2>
          <p className="mt-3 text-secondary">
            프로젝트에서 사용해 온 도구와 AI의 실무 이해도입니다.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {skills.map((group) => (
            <div
              key={group.category}
              className="neu-raised rounded-2xl p-6"
            >
              <h3 className="mb-5 text-lg font-semibold text-[#888888] transition-colors hover:text-accent">
                {group.category}
              </h3>
              <ul className="space-y-4">
                {group.items.map((item: SkillItem) => (
                  <li key={item.name} className="flex items-center gap-4">
                    {/* 왼쪽 열: 이름 + 게이지(도트) — 모든 행에서 같은 x에서 시작 */}
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <span className="truncate text-sm text-[#666666]">{item.name}</span>
                      <SkillDots percent={item.percent} animated={visible} />
                    </div>
                    {/* 오른쪽 열: 퍼센트 배지 — 고정 폭, 두 줄 높이의 세로 가운데 */}
                    <SkillCounter percent={item.percent} animated={visible} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed break-keep text-secondary">
          AI 활용 · 이해도 항목은 아이디어 기획 · 데이터/기능 설계 · AI 구현 관리·감독의 흐름으로
          운영 중인 웹앱 6종과 AI 스킬 88개, 자동화 파이프라인 12개를 직접 만들어 온 경험을
          기준으로 정리했습니다.
        </p>
      </div>
    </section>
  );
}