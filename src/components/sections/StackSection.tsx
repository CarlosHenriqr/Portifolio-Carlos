import { Stagger, StaggerItem } from "@/components/Reveal";
import { TechIcon } from "@/components/TechIcon";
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
          <StaggerItem key={id} className="grid gap-4 py-6 md:grid-cols-[12rem_1fr] md:gap-8">
            <h3 className="flex items-center self-start text-sm leading-snug font-normal tracking-normal text-muted-foreground md:min-h-11">
              {copy.stackGroups[id]}
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {items.map((item) => (
                <li
                  key={item}
                  className="group tile inline-flex h-11 items-center gap-2.5 px-4 text-sm font-medium"
                >
                  <TechIcon name={item} />
                  {item}
                </li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
