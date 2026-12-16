import { ArrowUpRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { contactLinks, projects } from "@/content/portfolio";
import type { PortfolioCopy } from "@/content/portfolio";

export function ProjectsSection({
  copy,
}: {
  copy: Pick<
    PortfolioCopy,
    | "selectedWork"
    | "projectsTitle"
    | "projectsIntro"
    | "decision"
    | "allRepositories"
    | "projects"
    | "projectCaseLabel"
  >;
}) {
  return (
    <section id="projetos" className="scroll-mt-24 py-20">
      <Reveal className="mb-12 grid gap-5 md:grid-cols-[1fr_1.25fr] md:items-end">
        <div>
          <span className="label-mono">03 // {copy.selectedWork}</span>
          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">{copy.projectsTitle}</h2>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
          {copy.projectsIntro}
        </p>
      </Reveal>
      <Stagger className="border-b border-border">
        {projects.map(({ id, tags, href }, i) => {
          const project = copy.projects[id];
          return (
            <StaggerItem key={id}>
              <article className="rule-row group grid gap-5 px-1 py-10 md:grid-cols-[3rem_0.8fr_1.35fr_auto] md:items-start md:gap-8">
                <span className="label-mono pt-1">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-2xl font-bold transition-colors group-hover:text-ember sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-xs tracking-[0.18em] text-muted-foreground uppercase">
                    {project.type}
                  </p>
                </div>
                <div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{project.context}</p>
                  <p className="mt-4 border-l border-ember/50 pl-4 text-sm leading-relaxed">
                    <span className="label-mono mr-2">{copy.decision}</span>
                    {project.decision}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                    {tags.map((tag) => (
                      <span key={tag} className="text-xs text-muted-foreground/80">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.name} on GitHub`}
                    className="text-muted-foreground transition-colors hover:text-ember"
                  >
                    <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform duration-300 hover:translate-x-1 hover:-translate-y-1" />
                  </a>
                ) : (
                  <span className="label-mono pt-1">{copy.projectCaseLabel}</span>
                )}
              </article>
            </StaggerItem>
          );
        })}
      </Stagger>
      <Reveal className="mt-6 flex justify-end">
        <a
          href={contactLinks.github}
          target="_blank"
          rel="noreferrer"
          className="story-link inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-ember"
        >
          {copy.allRepositories} <ArrowUpRight className="h-4 w-4" />
        </a>
      </Reveal>
    </section>
  );
}
