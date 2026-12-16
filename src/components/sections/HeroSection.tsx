import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import photo from "@/assets/monogram.jpg";
import { Reveal } from "@/components/Reveal";
import type { PortfolioCopy } from "@/content/portfolio";

export function HeroSection({
  copy,
}: {
  copy: Pick<
    PortfolioCopy,
    "heroEyebrow" | "heroDescription" | "viewProjects" | "contactCta" | "photoAlt" | "facts"
  >;
}) {
  const reduced = useReducedMotion();
  return (
    <section className="grid items-center gap-12 py-16 md:min-h-[42rem] md:grid-cols-[1.5fr_0.75fr] lg:py-24">
      <div>
        <motion.span
          className="label-mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {copy.heroEyebrow}
        </motion.span>
        <h1 className="mt-6 font-display text-6xl leading-[0.92] font-bold sm:text-8xl">
          {["Carlos", "Henrique"].map((word, i) => (
            <motion.span
              key={word}
              className="block overflow-hidden"
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: "40%" }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              {i === 1 ? <span className="text-ember">{word}</span> : word}
            </motion.span>
          ))}
        </h1>
        <Reveal delay={0.3} className="mt-8 max-w-lg border-l border-ember/50 pl-5">
          <p className="text-base text-muted-foreground sm:text-lg">{copy.heroDescription}</p>
        </Reveal>
        <Reveal delay={0.4} className="mt-9 flex flex-wrap gap-3">
          <a
            href="#projetos"
            className="inline-flex items-center gap-2 rounded-sm bg-ember px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {copy.viewProjects} <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 rounded-sm border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-ember hover:text-ember"
          >
            {copy.contactCta}
          </a>
        </Reveal>
      </div>

      <motion.aside
        className="self-center border-y border-border py-5"
        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="portrait-frame aspect-square">
          <img
            src={photo}
            alt={copy.photoAlt}
            width={1024}
            height={1024}
            className="h-full w-full object-cover"
          />
        </div>
        <dl className="mt-5 divide-y divide-border border-b border-border">
          {copy.facts.map(([k, v], index) => (
            <div key={index} className="flex items-center justify-between gap-4 py-3">
              <dt className="label-mono">{k}</dt>
              <dd className="text-right text-xs text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
      </motion.aside>
    </section>
  );
}
