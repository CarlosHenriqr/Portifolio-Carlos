import { Reveal } from "@/components/Reveal";

export function SectionLabel({ n, title }: { n: string; title: string }) {
  return (
    <Reveal className="mb-10 flex items-baseline gap-4">
      <span className="label-mono">{n} //</span>
      <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
      <span className="hidden h-px flex-1 bg-border sm:block" />
    </Reveal>
  );
}
