import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { StackSection } from "@/components/sections/StackSection";
import { useLanguage } from "@/lib/language";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Carlos Henrique Ramos — Full-Stack Developer",
      description:
        "Full-stack developer working on e-commerce systems, microservices and ERP integrations at Essentia Group. Creator of cstack for Codex and Claude Code.",
      path: "/",
    }),
  component: Index,
});

function Index() {
  const { copy } = useLanguage();

  return (
    <>
      <HeroSection copy={copy} />
      <ProjectsSection copy={copy} />
      <AboutSection copy={copy} />
      <StackSection copy={copy} />
      <JourneySection copy={copy} />
      <ContactSection copy={copy} />
    </>
  );
}
