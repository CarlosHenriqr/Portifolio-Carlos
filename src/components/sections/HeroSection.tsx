import { ArrowUpRight } from "lucide-react";
import photo from "@/assets/monogram.jpg";
import { MetalLink } from "@/components/MetalLink";
import { introDelay } from "@/lib/intro";
import type { PortfolioCopy } from "@/content/portfolio";

export function HeroSection({
  copy,
}: {
  copy: Pick<
    PortfolioCopy,
    "heroEyebrow" | "heroDescription" | "viewProjects" | "contactCta" | "photoAlt" | "facts"
  >;
}) {
  return (
    <section className="grid items-center gap-12 py-16 md:min-h-[42rem] md:grid-cols-[1.5fr_0.75fr] lg:py-24">
      <div>
        <span className="intro-fade label-mono">{copy.heroEyebrow}</span>
        <h1 className="mt-6 font-display text-6xl leading-[0.92] font-bold sm:text-8xl">
          {["Carlos", "Henrique"].map((word, i) => (
            <span key={word} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
              <span
                className={i === 1 ? "intro-word block text-ember" : "intro-word block"}
                style={introDelay(0.08 + i * 0.12)}
              >
                {word}
              </span>
            </span>
          ))}
        </h1>
        <div
          className="intro-rise mt-8 max-w-lg border-l border-ember/50 pl-5"
          style={introDelay(0.4)}
        >
          <p className="text-base text-muted-foreground sm:text-lg">{copy.heroDescription}</p>
        </div>
        <div className="intro-rise mt-9 flex flex-wrap gap-3" style={introDelay(0.55)}>
          <MetalLink to="/projetos">
            {copy.viewProjects} <ArrowUpRight className="h-4 w-4" />
          </MetalLink>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 rounded-sm border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-ember hover:text-ember"
          >
            {copy.contactCta}
          </a>
        </div>
      </div>

      <aside className="self-center border-y border-border py-5">
        <div className="intro-portrait portrait-frame aspect-square" style={introDelay(0.25)}>
          <img
            src={photo}
            alt={copy.photoAlt}
            width={1024}
            height={1024}
            className="h-full w-full object-cover"
          />
        </div>
        <dl
          style={introDelay(0.7)}
          className="intro-rise mt-5 divide-y divide-border border-b border-border"
        >
          {copy.facts.map(([k, v], index) => (
            <div key={index} className="flex items-center justify-between gap-4 py-3">
              <dt className="label-mono">{k}</dt>
              <dd className="text-right text-xs text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </section>
  );
}
