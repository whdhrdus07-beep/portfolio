/* eslint-disable @next/next/no-img-element */
import { projects } from "@/data/portfolio";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

function StageBadge({ stage }: { stage: string }) {
  const isTrial = stage.includes("시행착오");
  const isImprove = stage.includes("개선");
  const tone = isTrial
    ? "border-border bg-background text-muted"
    : isImprove
      ? "border-transparent bg-accent text-black"
      : "border-accent-border bg-accent-subtle text-accent";

  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${tone}`}
    >
      {stage}
    </span>
  );
}

function BackToProjects({ className }: { className?: string }) {
  return (
    <Link
      href="/#projects"
      className={`inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent-soft ${className ?? ""}`}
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
          d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
        />
      </svg>
      전체 프로젝트로 돌아가기
    </Link>
  );
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — 김경환 포트폴리오`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <BackToProjects />

        <div className="mt-8">
          <div className="neu-raised rounded-2xl p-6 sm:p-12">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Case Study
            </p>
            <h1 className="mt-3 text-3xl font-bold break-keep tracking-tight text-foreground sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 text-base leading-[1.75] break-keep text-secondary sm:text-lg">
              {project.description}
            </p>
          </div>

          <dl className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-3">
            {project.role && (
              <div className="rounded-xl border border-border bg-surface p-4">
                <dt className="text-xs uppercase tracking-wider text-muted">역할</dt>
                <dd className="mt-1 font-medium text-foreground">{project.role}</dd>
              </div>
            )}
            {project.duration && (
              <div className="rounded-xl border border-border bg-surface p-4">
                <dt className="text-xs uppercase tracking-wider text-muted">기간</dt>
                <dd className="mt-1 font-medium text-foreground">{project.duration}</dd>
              </div>
            )}
            {project.client && (
              <div className="rounded-xl border border-border bg-surface p-4">
                <dt className="text-xs uppercase tracking-wider text-muted">클라이언트</dt>
                <dd className="mt-1 font-medium text-foreground">{project.client}</dd>
              </div>
            )}
          </dl>
        </div>

        {project.problem && (
          <section className="mt-14 sm:mt-16">
            <h2 className="text-2xl font-bold break-keep text-foreground">문제 정의</h2>
            <p className="mt-4 text-[15px] leading-[1.75] break-keep text-secondary sm:text-base">
              {project.problem}
            </p>
          </section>
        )}

        {project.solution && (
          <section className="mt-14 sm:mt-16">
            <h2 className="text-2xl font-bold break-keep text-foreground">해결 방법</h2>
            <p className="mt-4 text-[15px] leading-[1.75] break-keep text-secondary sm:text-base">
              {project.solution}
            </p>
          </section>
        )}

        {project.process && (
          <section className="mt-14 sm:mt-16">
            <h2 className="text-2xl font-bold break-keep text-foreground">시행착오와 개선 과정</h2>
            <p className="mt-4 text-[15px] leading-[1.75] break-keep text-secondary sm:text-base">
              {project.process.intro}
            </p>

            <ol className="mt-7 space-y-5">
              {project.process.steps.map((step, index) => (
                <li
                  key={`${step.stage}-${index}-${step.title}`}
                  className="rounded-2xl border border-border bg-surface p-5 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-background font-mono text-xs font-semibold text-muted"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                        <StageBadge stage={step.stage} />
                        <h3 className="text-base font-semibold leading-snug text-foreground sm:text-lg">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm leading-[1.75] break-keep text-secondary sm:text-[15px]">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex items-start gap-4 rounded-2xl border border-accent-border bg-accent-subtle p-5 sm:p-6">
              <span
                className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-black"
                aria-hidden="true"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  개선 결과
                </p>
                <p className="mt-2 text-[15px] leading-[1.75] break-keep text-foreground sm:text-base">
                  {project.process.result}
                </p>
              </div>
            </div>
          </section>
        )}

        {project.gallery && project.gallery.length > 0 && (
          <section className="mt-14 sm:mt-16">
            <h2 className="text-2xl font-bold break-keep text-foreground">주요 UI</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-6">
              {project.gallery.map((src, i) => (
                <div
                  key={src + i}
                  className="aspect-video overflow-hidden rounded-xl border border-border bg-gradient-to-br from-primary/5 to-transparent"
                >
                  <img
                    src={src}
                    alt={`${project.title} UI ${i + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {project.keyFeatures && project.keyFeatures.length > 0 && (
          <section className="mt-14 sm:mt-16">
            <h2 className="text-2xl font-bold break-keep text-foreground">핵심 기능</h2>
            <ul className="mt-5 space-y-3.5">
              {project.keyFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-[15px] leading-[1.75] break-keep text-secondary">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.designPoints && project.designPoints.length > 0 && (
          <section className="mt-14 sm:mt-16">
            <h2 className="text-2xl font-bold break-keep text-foreground">디자인 포인트</h2>
            <ul className="mt-5 space-y-3.5">
              {project.designPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[15px] leading-[1.75] break-keep text-secondary">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent-soft" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.tech && project.tech.length > 0 && (
          <section className="mt-14 sm:mt-16">
            <h2 className="text-2xl font-bold break-keep text-foreground">사용 기술</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        )}

        <div className="mt-14 flex flex-wrap gap-4 sm:mt-16">
          {project.href && project.href !== "#" && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black transition-all hover:bg-accent-hover hover:shadow-lg hover:shadow-primary/25"
            >
              Live Demo
            </a>
          )}
          {project.github && project.github !== "#" && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-accent-border hover:bg-accent-subtle hover:text-accent-soft"
            >
              GitHub
            </a>
          )}
        </div>

        <div className="mt-14 border-t border-border pt-8 sm:mt-16">
          <BackToProjects />
        </div>
      </div>
    </div>
  );
}
