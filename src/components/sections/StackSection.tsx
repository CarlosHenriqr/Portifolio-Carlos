import { Stagger, StaggerItem } from "@/components/Reveal";
import { stack } from "@/content/portfolio";
import { SectionLabel } from "./SectionLabel";
import type { PortfolioCopy } from "@/content/portfolio";

export function StackSection({ copy }: { copy: Pick<PortfolioCopy, "technologiesTitle"> }) {
  return (
    <section id="stack" className="scroll-mt-24 py-16">
      <SectionLabel n="02" title={copy.technologiesTitle} />
      <Stagger className="flex flex-wrap gap-x-8 gap-y-4">
        {stack.map((t) => (
          <StaggerItem key={t}>
            <span className="group inline-flex items-baseline gap-2 font-display text-xl font-medium sm:text-2xl">
              <span className="h-1 w-1 rounded-full bg-ember" />
              <span className="transition-colors group-hover:text-ember">{t}</span>
            </span>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
