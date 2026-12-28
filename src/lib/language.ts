import { useSyncExternalStore } from "react";
import { portfolioContent, type Language } from "@/content/portfolio";

const KEY = "language";
const listeners = new Set<() => void>();
let current: Language | undefined;

function read(): Language {
  if (current === undefined) {
    try {
      current = localStorage.getItem(KEY) === "pt" ? "pt" : "en";
    } catch {
      current = "en";
    }
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function toggleLanguage() {
  current = read() === "en" ? "pt" : "en";
  try {
    localStorage.setItem(KEY, current);
  } catch {
    // Storage blocked: the choice still holds until the page is reloaded.
  }
  listeners.forEach((listener) => listener());
}

/** The visitor's language, shared by every page. The server always renders English. */
export function useLanguage() {
  const language = useSyncExternalStore<Language>(subscribe, read, () => "en");
  return { language, copy: portfolioContent[language] };
}
