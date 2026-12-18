import { about, approach } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="About"
          title="저를 소개합니다"
          description="디자이너로서의 여정과, 일 태도를 소개합니다."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <div className="relative">
            <div className="neu-raised aspect-square max-w-sm overflow-hidden rounded-2xl">
              <div className="flex h-full items-center justify-center">
                <span className="text-7xl font-bold tracking-tighter text-foreground/20">
                  {about.highlights[0]?.value ?? "3+"}
                </span>
              </div>
            </div>
            {/* 뒤쪽 흐림 레이어 - 깊이감 */}
            <div className="absolute -bottom-6 -right-6 -z-20 h-full w-full rounded-2xl bg-accent/[0.04] blur-md" />
            {/* 중간 글로우 레이어 */}
            <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl border border-accent/20 bg-accent/[0.06] backdrop-blur-[1px]" />
          </div>

          <div>
            <div className="space-y-5 text-[15px] leading-[1.8] break-keep text-secondary sm:space-y-6 sm:text-base sm:leading-relaxed">
              {about.description.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-10 grid gap-4 sm:grid-cols-3">
              {about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="neu-raised rounded-xl p-4"
                >
                  <dt className="text-xs uppercase tracking-wider text-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-semibold text-foreground">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-16 border-t border-border pt-12 sm:mt-20 sm:pt-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Approach
            </p>
            <h3 className="mt-3 text-2xl font-bold tracking-tight break-keep text-foreground sm:text-3xl">
              AI 시대에 일하는 기준
            </h3>
            <p className="mt-3 text-[15px] leading-[1.75] break-keep text-secondary sm:text-base">
              {approach.description}
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5">
            {approach.items.map((item) => (
              <div key={item.title} className="neu-raised rounded-2xl p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  {item.label}
                </p>
                <h4 className="mt-2 text-base font-semibold break-keep text-foreground sm:text-lg">
                  {item.title}
                </h4>
                <p className="mt-3 text-sm leading-[1.75] break-keep text-secondary sm:text-[15px]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
        {label}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-[15px] leading-[1.75] break-keep text-secondary sm:text-base">
        {description}
      </p>
    </div>
  );
}