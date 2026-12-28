import type { CSSProperties } from "react";

/**
 * Marks <html data-intro> on the first visit of the browser session, before the
 * first paint. The `intro-*` classes in styles.css only animate under that mark, so
 * repeat visits, reduced motion and browsers without JavaScript get the final page.
 */
export const INTRO_SCRIPT = `try{if(!sessionStorage.getItem("intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-intro","");sessionStorage.setItem("intro","1")}catch(e){}`;

export const isIntroVisit = () => document.documentElement.hasAttribute("data-intro");

export const endIntro = () => document.documentElement.removeAttribute("data-intro");

export const introDelay = (seconds: number) =>
  ({ "--intro-delay": `${seconds}s` }) as CSSProperties;
