import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { featuredProjects, projects } from "@/content/portfolio";
import type { PortfolioCopy, ProjectId } from "@/content/portfolio";
import { SectionLabel } from "./SectionLabel";

type Copy = Pick<PortfolioCopy, "projectsTitle" | "projects" | "allProjects" | "readCase">;

function ProjectCard({ id, copy, lead = false }: { id: ProjectId; copy: Copy; lead?: boolean }) {
  const project = copy.projects[id];
  const tags = projects.find((item) => item.id === id)?.tags ?? [];

  const card = (
    <Link
      to="/projetos/$id"
      params={{ id }}
      className={`group flex h-full flex-col p-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember sm:p-8 ${
        lead ? "light-border-surface md:p-10" : "tile"
      }`}
    >
      <h3
        className={`font-bold transition-colors group-hover:text-ember ${
          lead ? "text-4xl sm:text-6xl" : "text-3xl"
        }`}
      >
        {project.name}
      </h3>
      <p className="mt-3 text-sm text-muted-foreground">{project.type}</p>
      <p
        className={`mt-6 leading-relaxed text-muted-foreground ${lead ? "max-w-2xl sm:text-lg" : ""}`}
      >
        {project.summary}
      </p>
      <p className="mt-5 text-sm text-muted-foreground/80">{tags.slice(0, 5).join(" · ")}</p>
      <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold">
        {copy.readCase}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );

  return lead ? <div className="light-border">{card}</div> : card;
}

export function ProjectsSection({ copy }: { copy: Copy }) {
  const [lead, ...others] = featuredProjects;

  return (
    <section id="projetos" className="scroll-mt-24 py-16">
      <SectionLabel n="01" title={copy.projectsTitle} />
      <Reveal>
        <ProjectCard id={lead} copy={copy} lead />
      </Reveal>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {others.map((id, index) => (
          <Reveal key={id} delay={index * 0.08}>
            <ProjectCard id={id} copy={copy} />
          </Reveal>
        ))}
      </div>
      <div className="mt-8 flex justify-end">
        <Link
          to="/projetos"
          className="story-link inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-ember"
        >
          {copy.allProjects} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
