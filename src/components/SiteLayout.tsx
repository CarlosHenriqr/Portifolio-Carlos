import { useLocation } from "@tanstack/react-router";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { SiteBackground } from "@/components/background/SiteBackground";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { endIntro } from "@/lib/intro";
import { toggleLanguage, useLanguage } from "@/lib/language";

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

/** Frame shared by every page: background, header, footer and language. */
export function SiteLayout({ children }: { children: ReactNode }) {
  const { language, copy } = useLanguage();
  const pathname = useLocation({ select: (location) => location.pathname });
  const firstPathname = useRef(pathname);
  const { scrollY } = useScroll();
  const previousScrollY = useRef(0);
  const [headerHidden, setHeaderHidden] = useState(false);

  useEffect(() => {
    document.documentElement.lang = language === "en" ? "en" : "pt-BR";
  }, [language]);

  // The entrance belongs to the first page only, not to coming back to the home page.
  useLayoutEffect(() => {
    if (pathname !== firstPathname.current) endIntro();
  }, [pathname]);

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
    <div className="portfolio-shell flex min-h-screen flex-col">
      <SiteBackground />
      <ScrollProgress />

      <PortfolioHeader
        copy={copy}
        language={language}
        hidden={headerHidden}
        onLanguageToggle={toggleLanguage}
      />

      <main id="topo" className="mx-auto w-full max-w-5xl flex-1 px-5 pb-24">
        {children}
      </main>

      <footer className="border-t border-border/60 py-8">
        <div className="mx-auto max-w-5xl px-5 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Carlos Henrique Ramos
        </div>
      </footer>
    </div>
  );
}
