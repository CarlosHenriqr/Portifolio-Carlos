import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/Reveal";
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
    | "challenge"
    | "decision"
    | "allRepositories"
    | "projects"
    | "projectCaseLabel"
    | "viewProject"
    | "previousProject"
    | "nextProject"
  >;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const activeProject = projects[activeIndex];
  const project = copy.projects[activeProject.id];

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + projects.length) % projects.length);
  };
  const showNext = () => {
    setActiveIndex((current) => (current + 1) % projects.length);
  };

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

      <div role="region" aria-roledescription="carousel" aria-label={copy.projectsTitle}>
        <div className="mb-5 flex items-center justify-between">
          <span className="label-mono text-muted-foreground" aria-live="polite">
            {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={showPrevious}
              aria-label={copy.previousProject}
              className="inline-flex h-11 w-11 items-center justify-center border border-border transition-colors hover:border-ember hover:text-ember focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label={copy.nextProject}
              className="inline-flex h-11 w-11 items-center justify-center border border-border transition-colors hover:border-ember hover:text-ember focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={activeProject.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${activeIndex + 1} / ${projects.length}`}
            initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
            transition={{ duration: reducedMotion ? 0 : 0.22, ease: "easeOut" }}
            className="grid min-h-80 gap-10 border-y border-border px-1 py-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:py-14"
          >
            <div className="flex flex-col items-start">
              <h3 className="mt-6 font-display text-4xl font-bold sm:text-5xl lg:text-6xl">
                {project.name}
              </h3>
              <p className="mt-4 text-xs tracking-[0.18em] text-muted-foreground uppercase">
                {project.type}
              </p>
              {activeProject.href ? (
                <a
                  href={activeProject.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${copy.viewProject}: ${project.name}`}
                  className="story-link mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-ember"
                >
                  {copy.viewProject} <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <span className="label-mono mt-8">{copy.projectCaseLabel}</span>
              )}
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {project.context}
              </p>
              <div className="mt-8">
                <span className="label-mono block">{copy.challenge}</span>
                <p className="mt-2 leading-relaxed text-muted-foreground">{project.challenge}</p>
              </div>
              <div className="mt-8 border-l border-ember/50 pl-5">
                <span className="label-mono block">{copy.decision}</span>
                <p className="mt-2 leading-relaxed">{project.decision}</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
                {activeProject.tags.map((tag) => (
                  <span key={tag} className="text-xs text-muted-foreground/80">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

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
