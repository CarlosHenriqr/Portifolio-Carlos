import { Stagger, StaggerItem } from "@/components/Reveal";
import { journeyIds } from "@/content/portfolio";
import { SectionLabel } from "./SectionLabel";
import type { PortfolioCopy } from "@/content/portfolio";

export function JourneySection({
  copy,
}: {
  copy: Pick<PortfolioCopy, "journeyTitle" | "journey">;
}) {
  return (
    <section id="jornada" className="scroll-mt-24 py-16">
      <SectionLabel n="04" title={copy.journeyTitle} />
      <Stagger className="border-b border-border">
        {journeyIds.map((id) => {
          const j = copy.journey[id];
          return (
            <StaggerItem key={id}>
              <div className="rule-row grid gap-3 px-1 py-8 md:grid-cols-[10rem_1fr_1.2fr] md:gap-8">
                <span className="label-mono pt-1">{j.period}</span>
                <div>
                  <h3 className="text-xl font-bold">{j.role}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{j.company}</p>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{j.description}</p>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}
