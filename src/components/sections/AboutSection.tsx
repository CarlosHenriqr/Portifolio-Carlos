import { MetalFrame } from "@/components/MetalFrame";
import { Reveal } from "@/components/Reveal";
import { ScrollLitText } from "@/components/ScrollLitText";
import { SectionLabel } from "./SectionLabel";
import type { PortfolioCopy } from "@/content/portfolio";

export function AboutSection({
  copy,
}: {
  copy: Pick<PortfolioCopy, "aboutTitle" | "aboutLead" | "aboutParagraphs" | "personalFacts">;
}) {
  return (
    <section id="sobre" className="scroll-mt-24 py-16">
      <SectionLabel n="02" title={copy.aboutTitle} />
      <ScrollLitText
        text={copy.aboutLead}
        className="font-display text-2xl leading-snug font-medium tracking-tight text-pretty sm:text-3xl sm:leading-snug"
      />
      <div className="mt-14 grid items-start gap-10 md:grid-cols-2 md:gap-16">
        <Reveal className="space-y-5">
          {copy.aboutParagraphs.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </Reveal>
        <Reveal delay={0.1}>
          <MetalFrame className="w-full" shaderScale={4.5} disableGlow>
            <dl className="w-full divide-y divide-border rounded-lg bg-surface-2 px-6 py-2 inset-ring inset-ring-ember/50">
              {copy.personalFacts.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="text-right text-sm font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </MetalFrame>
        </Reveal>
      </div>
    </section>
  );
}
