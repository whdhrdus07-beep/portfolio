import { projects } from "@/data/portfolio";

const PROJECT_ICONS: Record<string, string> = {
  Branding: "◆",
  Logo: "◈",
  Print: "▣",
  "UI/UX": "◐",
  Figma: "⬡",
  "Web Design": "□",
  Poster: "▤",
  Typography: "▥",
  Illustration: "◉",
  React: "◆",
  Mobile: "▣",
};

function ProjectThumbnail({ project }: { project: (typeof projects)[0] }) {
  const icon = PROJECT_ICONS[project.tags[0]] ?? "◇";

  return (
    <div
      className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${project.color ?? "from-primary/10 to-primary/5"}`}
    >
      <div className="relative">
        <span className="text-5xl font-light tracking-tighter text-foreground/[0.07]">
          {icon}
        </span>
        <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold tracking-tight text-foreground/15">
          {project.title.split(" ").map((w) => w[0]).slice(0, 2).join("")}
        </span>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Selected Projects
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            주요 프로젝트
          </h2>
          <p className="mt-4 text-[15px] leading-[1.75] break-keep text-secondary sm:text-base">
            반응형 프레임 설계와 HTML/CSS 하드코딩 퍼블리싱, 프로토타입으로 다져 온 기반 위에
            아이디어를 기획하고 필요한 데이터·기능을 직접 채워, AI 워크플로 기반의 구현·검수·배포
            전 과정을 관리·감독해 완성한 웹앱들입니다. 디자인 시안에 머무르지 않고 실제 업무에서
            바로 쓰는 도구를 만듭니다. 프레임 설계와 앱 프로토타입 같은 섹션별 작업은{" "}
            <a
              href="#gallery"
              className="font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:text-accent-hover"
            >
              갤러리
            </a>
            에서 이어서 볼 수 있습니다.
          </p>
        </div>

        {/* 모바일: 가로 스와이프 / PC: 그리드 */}
        <div className="mt-12 -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:pb-0 md:gap-6 lg:grid-cols-3" style={{ overscrollBehaviorX: "contain", overscrollBehaviorY: "none" }}>
          {projects.map((project) => (
            <article
              key={project.title}
              className="neu-raised group flex w-[280px] shrink-0 snap-start flex-col rounded-2xl transition-all md:w-auto"
            >
              <div className="relative mb-4 h-40 overflow-hidden rounded-xl">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                {project.thumbnail || project.image ? (
                  <img
                    src={project.thumbnail || project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <ProjectThumbnail project={project} />
                )}
              </div>

              <div className="flex flex-1 flex-col px-5 pt-5 pb-5">
                <h3 className="text-lg font-semibold break-keep text-foreground">
                  {project.title}
                </h3>
                {project.role && (
                  <p className="mt-1 text-xs break-keep text-muted">{project.role}</p>
                )}
                <p className="mt-3 flex-1 text-sm leading-[1.7] break-keep text-secondary">
                  {project.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex gap-3 text-sm">
                  <a
                    href={`/projects/${project.slug}`}
                    className="font-medium text-accent transition-colors hover:text-accent-hover"
                  >
                    Case Study &rarr;
                  </a>
                  {project.href && project.href !== "#" && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted transition-colors hover:text-secondary"
                    >
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}