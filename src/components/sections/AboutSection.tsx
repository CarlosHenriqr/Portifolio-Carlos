import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { SectionLabel } from "./SectionLabel";
import type { PortfolioCopy } from "@/content/portfolio";

export function AboutSection({
  copy,
}: {
  copy: Pick<PortfolioCopy, "aboutTitle" | "aboutParagraphs" | "personalFacts">;
}) {
  return (
    <section id="sobre" className="scroll-mt-24 py-16">
      <SectionLabel n="01" title={copy.aboutTitle} />
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-muted-foreground">{copy.aboutParagraphs[0]}</p>
          <p className="mt-5 leading-relaxed text-muted-foreground">{copy.aboutParagraphs[1]}</p>
        </Reveal>
        <Stagger className="divide-y divide-border border-y border-border">
          {copy.personalFacts.map(([k, v], index) => (
            <StaggerItem key={index} className="flex items-baseline justify-between gap-4 py-4">
              <span className="label-mono">{k}</span>
              <span className="text-sm">{v}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
