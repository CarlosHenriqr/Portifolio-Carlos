import essentiaLogo from "@/assets/companies/essentia-group.svg";
import icamedLogo from "@/assets/companies/icamed.png";
import intelbrasLogo from "@/assets/companies/intelbras.png";
import { Reveal } from "@/components/Reveal";
import { journeyIds } from "@/content/portfolio";
import { SectionLabel } from "./SectionLabel";
import type { PortfolioCopy } from "@/content/portfolio";

/** A wordmark already spells the company name, so it stands in for the text. */
const logos: Record<(typeof journeyIds)[number], { src: string; wordmark?: boolean }> = {
  essentiaGroup: { src: essentiaLogo },
  intelbras: { src: intelbrasLogo, wordmark: true },
  icamed: { src: icamedLogo },
};

/** Drawn as SVG because Windows has no flag emoji. */
function BrazilFlag({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 28 20" role="img" aria-label={label} className="h-3.5 w-5 shrink-0">
      <rect width="28" height="20" rx="2" fill="#009c3b" />
      <path d="M14 2.4 25.2 10 14 17.6 2.8 10Z" fill="#ffdf00" />
      <circle cx="14" cy="10" r="4.4" fill="#002776" />
      <path d="M9.9 8.8c3-.5 6 .4 8.3 2.5" fill="none" stroke="#fff" strokeWidth="0.9" />
    </svg>
  );
}

export function JourneySection({
  copy,
}: {
  copy: Pick<PortfolioCopy, "journeyTitle" | "journey" | "brazil">;
}) {
  return (
    <section id="jornada" className="scroll-mt-24 py-16">
      <SectionLabel n="04" title={copy.journeyTitle} />
      <ol>
        {journeyIds.map((id) => {
          const { company, period, role, highlights } = copy.journey[id];
          const logo = logos[id];
          return (
            <li
              key={id}
              className="relative pb-14 pl-8 before:absolute before:top-3 before:bottom-0 before:left-[5px] before:w-px before:bg-border last:pb-0 md:pl-0 md:before:left-[17rem]"
            >
              <span
                aria-hidden="true"
                className="absolute top-2 left-0 h-[11px] w-[11px] rounded-full bg-ember ring-4 ring-background md:left-[calc(17rem-5px)]"
              />
              <Reveal className="grid gap-5 md:grid-cols-[15rem_1fr] md:gap-16">
                <div className="md:text-right">
                  <div className="flex min-h-7 items-center gap-2.5 md:justify-end">
                    {logo.wordmark ? (
                      <img src={logo.src} alt={company} className="h-5 w-auto shrink-0" />
                    ) : (
                      <>
                        <img src={logo.src} alt="" className="h-6 w-6 shrink-0 object-contain" />
                        <span className="font-display text-lg font-bold">{company}</span>
                      </>
                    )}
                    <BrazilFlag label={copy.brazil} />
                  </div>
                  <p className="mt-1.5 text-sm text-muted-foreground">{period}</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold">{role}</h3>
                  <ul className="mt-4 space-y-3">
                    {highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="relative pl-5 leading-relaxed text-muted-foreground before:absolute before:left-0 before:text-ember before:content-['▸']"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
