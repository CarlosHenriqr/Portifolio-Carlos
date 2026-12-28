import { createFileRoute } from "@tanstack/react-router";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SiteBackground } from "@/components/background/SiteBackground";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { portfolioContent, type Language } from "@/content/portfolio";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { StackSection } from "@/components/sections/StackSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ContactSection } from "@/components/sections/ContactSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Carlos Henrique Ramos — Full-Stack Developer" },
      {
        name: "description",
        content:
          "Full-Stack developer at Essentia Group working with PHP and JavaScript/TypeScript. Studying AI agents, skills and plugins; creator of cstack for Codex and Claude Code.",
      },
      { property: "og:title", content: "Carlos Henrique Ramos — Junior Developer" },
      {
        property: "og:description",
        content:
          "Junior developer at Essentia Group working with PHP and JavaScript/TypeScript. Creator of cstack for Codex and Claude Code.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  return (
    <motion.div
      style={{ scaleX: x }}
      className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-ember"
    />
  );
}

function Index() {
  const { scrollY } = useScroll();
  const previousScrollY = useRef(0);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [language, setLanguage] = useState<Language>("en");
  const copy = portfolioContent[language];

  useEffect(() => {
    document.documentElement.lang = language === "en" ? "en" : "pt-BR";
  }, [language]);

  useMotionValueEvent(scrollY, "change", (currentScrollY) => {
    const previous = previousScrollY.current;
    const scrollingDown = currentScrollY > previous;

    if (currentScrollY < 80) {
      setHeaderHidden(false);
    } else if (Math.abs(currentScrollY - previous) > 2) {
      setHeaderHidden(scrollingDown);
    }

    previousScrollY.current = currentScrollY;
  });

  return (
    <div className="portfolio-shell min-h-screen">
      <SiteBackground />
      <ScrollProgress />

      <PortfolioHeader
        copy={copy}
        language={language}
        hidden={headerHidden}
        onLanguageToggle={() => setLanguage((current) => (current === "en" ? "pt" : "en"))}
      />

      <main id="topo" className="mx-auto max-w-5xl px-5 pb-24">
        <HeroSection copy={copy} />
        <AboutSection copy={copy} />
        <StackSection copy={copy} />
        <ProjectsSection copy={copy} />
        <JourneySection copy={copy} />
        <ContactSection copy={copy} />
      </main>

      <footer className="border-t border-border/60 py-8">
        <div className="mx-auto max-w-5xl px-5 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Carlos Henrique Ramos
        </div>
      </footer>
    </div>
  );
}
