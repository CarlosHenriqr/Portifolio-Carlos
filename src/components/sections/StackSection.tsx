import { Stagger, StaggerItem } from "@/components/Reveal";
import { stackGroups } from "@/content/portfolio";
import { SectionLabel } from "./SectionLabel";
import type { PortfolioCopy } from "@/content/portfolio";

export function StackSection({
  copy,
}: {
  copy: Pick<PortfolioCopy, "technologiesTitle" | "stackGroups">;
}) {
  return (
    <section id="stack" className="scroll-mt-24 py-16">
      <SectionLabel n="03" title={copy.technologiesTitle} />
      <Stagger className="divide-y divide-border border-y border-border">
        {stackGroups.map(({ id, items }) => (
          <StaggerItem key={id} className="grid gap-2 py-5 md:grid-cols-[12rem_1fr] md:gap-8">
            <h3 className="text-sm leading-8 font-normal tracking-normal text-muted-foreground">
              {copy.stackGroups[id]}
            </h3>
            <ul className="flex flex-wrap gap-x-7 gap-y-2 font-display text-xl font-medium sm:text-2xl">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
