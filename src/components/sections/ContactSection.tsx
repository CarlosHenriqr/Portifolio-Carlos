import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { contactLinks } from "@/content/portfolio";
import { SectionLabel } from "./SectionLabel";
import type { PortfolioCopy } from "@/content/portfolio";

export function ContactSection({
  copy,
}: {
  copy: Pick<
    PortfolioCopy,
    "contactTitle" | "contactHeading" | "contactDescription" | "sendEmail" 
  >;
}) {
  return (
    <section id="contato" className="scroll-mt-24 py-16">
      <SectionLabel n="05" title={copy.contactTitle} />
      <Reveal>
        <h3 className="max-w-2xl font-display text-5xl leading-[0.95] font-bold sm:text-7xl">
          {copy.contactHeading[0]} <span className="text-ember">{copy.contactHeading[1]}</span>
        </h3>
        <p className="mt-6 max-w-xl text-muted-foreground">{copy.contactDescription}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href={contactLinks.email}
            className="inline-flex items-center gap-2 rounded-sm bg-ember px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4" /> {copy.sendEmail}
          </a>
          <a
            href={contactLinks.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-ember hover:text-ember"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a
            href={contactLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-ember hover:text-ember"
          >
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
        </div>
      </Reveal>
    </section>
  );
}
