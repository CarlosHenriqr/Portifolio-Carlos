import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { MetalLink } from "@/components/MetalLink";
import { Reveal } from "@/components/Reveal";
import { portfolioContent, projects, type PortfolioCopy } from "@/content/portfolio";
import { projectImages } from "@/content/project-images";
import { useLanguage } from "@/lib/language";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/projetos/$id")({
  loader: ({ params }) => {
    const index = projects.findIndex((project) => project.id === params.id);
    if (index === -1) throw notFound();
    return { index };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { id } = projects[loaderData.index];
    const { name, summary } = portfolioContent.en.projects[id];
    return pageHead({
      title: `${name} — Carlos Henrique Ramos`,
      description: summary,
      path: `/projetos/${id}`,
    });
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { index } = Route.useLoaderData();
  const { copy } = useLanguage();
  const entry = projects[index];
  const { id, tags, href } = entry;
  const repo = "repo" in entry ? entry.repo : undefined;
  const project: PortfolioCopy["projects"][typeof id] = copy.projects[id];
  const images = projectImages[id];
  const next = projects[(index + 1) % projects.length];

  return (
    // Keyed so the reveals run again when moving from one project to the next.
    <article key={id} className="py-12 lg:py-16">
      <Link
        to="/projetos"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-ember"
      >
        <ArrowLeft className="h-4 w-4" /> {copy.allProjects}
      </Link>

      <Reveal className="mt-12">
        <h1 className="font-display text-5xl leading-[0.95] font-bold sm:text-7xl">
          {project.name}
        </h1>
        <p className="mt-5 text-muted-foreground">{project.type}</p>
        <p className="mt-10 max-w-3xl text-lg leading-relaxed sm:text-xl">{project.context}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          {href ? (
            <MetalLink href={href} external>
              {copy.viewProject} <ArrowUpRight className="h-4 w-4" />
            </MetalLink>
          ) : (
            <p className="text-sm text-muted-foreground">{copy.privateProject}</p>
          )}
          {repo && (
            <a
              href={repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-ember hover:text-ember"
            >
              <Github className="h-4 w-4" /> {copy.viewRepository}
            </a>
          )}
        </div>
      </Reveal>

      {images && (
        <div className="mt-16 grid gap-x-5 gap-y-10 md:grid-cols-2">
          {images.map((image, position) => {
            const text = project.images?.[position];
            return (
              <Reveal key={image.src} className={position === 0 ? "md:col-span-2" : undefined}>
                <figure>
                  <a
                    href={image.src}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember"
                  >
                    <img
                      src={image.src}
                      width={image.width}
                      height={image.height}
                      alt={text?.alt ?? ""}
                      loading={position === 0 ? undefined : "lazy"}
                      decoding="async"
                      className={`w-full rounded-lg border border-border object-cover transition-colors hover:border-ember/50 ${image.phoneCrop}`}
                    />
                  </a>
                  <figcaption className="mt-3 text-sm text-muted-foreground">
                    {text?.caption}
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      )}

      <Reveal className="mt-20 grid gap-12 border-t border-border pt-12 md:grid-cols-2 md:gap-16">
        <section>
          <h2 className="text-2xl font-bold">{copy.challenge}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{project.challenge}</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold">{copy.decision}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{project.decision}</p>
        </section>
      </Reveal>

      <Reveal className="mt-16 border-t border-border pt-12">
        <h2 className="text-2xl font-bold">{copy.technologiesTitle}</h2>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-display text-lg">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </Reveal>

      <Link
        to="/projetos/$id"
        params={{ id: next.id }}
        className="rule-row group mt-20 flex items-center justify-between gap-6 px-1 py-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
      >
        <span>
          <span className="text-sm text-muted-foreground">{copy.nextProject}</span>
          <span className="mt-1 block font-display text-3xl font-bold tracking-tight transition-colors group-hover:text-ember sm:text-4xl">
            {copy.projects[next.id].name}
          </span>
        </span>
        <ArrowRight className="h-6 w-6 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-ember" />
      </Link>
    </article>
  );
}
