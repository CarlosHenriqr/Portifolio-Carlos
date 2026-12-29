import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { contactLinks, projects } from "@/content/portfolio";
import { useLanguage } from "@/lib/language";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/projetos/")({
  head: () =>
    pageHead({
      title: "Projects — Carlos Henrique Ramos",
      description:
        "Personal and professional projects by Carlos Henrique Ramos: coding agent plugin, freelance platform, multi-tenant ERP, asset management and weather dashboard.",
      path: "/projetos",
    }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const { copy } = useLanguage();

  return (
    <div className="py-16 lg:py-24">
      <Reveal>
        <h1 className="font-display text-5xl leading-[0.95] font-bold sm:text-7xl">
          {copy.projectsTitle}
        </h1>
        <p className="mt-6 max-w-xl text-muted-foreground sm:text-lg">{copy.projectsIntro}</p>
      </Reveal>

      <Stagger className="mt-14 border-b border-border">
        {projects.map(({ id, tags }) => {
          const project = copy.projects[id];
          return (
            <StaggerItem key={id}>
              <Link
                to="/projetos/$id"
                params={{ id }}
                className="rule-row group grid gap-4 px-1 py-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember md:grid-cols-[1fr_1.3fr_auto] md:gap-10"
              >
                <div>
                  <h2 className="text-2xl font-bold transition-colors group-hover:text-ember sm:text-3xl">
                    {project.name}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">{project.type}</p>
                </div>
                <div>
                  <p className="leading-relaxed text-muted-foreground">{project.summary}</p>
                  <p className="mt-3 text-sm text-muted-foreground/80">
                    {tags.slice(0, 5).join(" · ")}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ember md:block"
                />
              </Link>
            </StaggerItem>
          );
        })}
      </Stagger>

      <div className="mt-8 flex justify-end">
        <a
          href={contactLinks.github}
          target="_blank"
          rel="noreferrer"
          className="story-link inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-ember"
        >
          {copy.allRepositories} <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
