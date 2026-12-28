import { Link, useLocation } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { navIds, type Language, type PortfolioCopy } from "@/content/portfolio";

export function PortfolioHeader({
  copy,
  language,
  hidden,
  onLanguageToggle,
}: {
  copy: Pick<PortfolioCopy, "languageLabel" | "navigationLabel" | "nav">;
  language: Language;
  hidden: boolean;
  onLanguageToggle: () => void;
}) {
  const reduced = useReducedMotion();
  const onHome = useLocation({ select: (location) => location.pathname === "/" });
  const linkClass =
    "story-link shrink-0 text-xs text-muted-foreground transition-colors hover:text-ember md:text-sm";

  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur-md"
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={reduced ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto max-w-5xl px-5">
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="min-w-0 truncate font-display text-sm font-bold tracking-[0.2em]">
            CARLOS<span className="text-ember">.</span>DEV
          </Link>
          <button
            type="button"
            aria-label={copy.languageLabel}
            title={copy.languageLabel}
            onClick={onLanguageToggle}
            className="group inline-flex items-center gap-2 border border-border px-3 py-1.5 font-display text-[0.65rem] tracking-[0.16em] uppercase transition-colors hover:border-ember"
          >
            <span className={language === "en" ? "text-ember" : "text-muted-foreground"}>EN</span>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <span className={language === "pt" ? "text-ember" : "text-muted-foreground"}>PT</span>
          </button>
        </div>
        <nav
          aria-label={copy.navigationLabel}
          className="scrollbar-none -mx-5 flex gap-6 overflow-x-auto border-t border-border/60 px-5 py-3 md:absolute md:top-4 md:left-1/2 md:mx-0 md:-translate-x-1/2 md:border-0 md:px-0 md:py-0"
        >
          {navIds.map((id) => {
            if (id === "projetos") {
              return (
                <Link
                  key={id}
                  to="/projetos"
                  className={linkClass}
                  activeProps={{ className: "text-foreground" }}
                >
                  {copy.nav[id]}
                </Link>
              );
            }
            // On the home page a plain anchor lets Lenis animate the scroll.
            return onHome ? (
              <a key={id} href={`#${id}`} className={linkClass}>
                {copy.nav[id]}
              </a>
            ) : (
              <Link key={id} to="/" hash={id} className={linkClass}>
                {copy.nav[id]}
              </Link>
            );
          })}
        </nav>
      </div>
    </motion.header>
  );
}
