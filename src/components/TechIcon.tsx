import {
  Bot,
  Database,
  InfinityIcon,
  Puzzle,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";
import { brandIcons } from "@/content/brand-icons";
import { cn } from "@/lib/utils";
import type { Technology } from "@/content/portfolio";

/** Practices and concepts, which have no logo of their own. */
const conceptIcons: Record<Exclude<Technology, keyof typeof brandIcons>, LucideIcon> = {
  SQL: Database,
  "REST APIs": Webhook,
  "AI Agents": Bot,
  "Skills & Plugins": Puzzle,
  "Agent Orchestration": Workflow,
  "CI/CD": InfinityIcon,
};

function hasBrand(name: Technology): name is keyof typeof brandIcons {
  return name in brandIcons;
}

/** Silver by default; takes the brand colour when the surrounding `group` is hovered. */
export function TechIcon({ name }: { name: Technology }) {
  const className =
    "size-5 shrink-0 text-ember transition-colors duration-300 group-hover:text-(--brand)";

  if (!hasBrand(name)) {
    const Icon = conceptIcons[name];
    return (
      <Icon
        aria-hidden
        strokeWidth={1.75}
        className={className}
        style={{ "--brand": "var(--ember-soft)" } as CSSProperties}
      />
    );
  }

  const { color, path } = brandIcons[name];
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="currentColor"
      // The MySQL mark is a small wordmark, unreadable at the size of the others.
      className={cn(className, name === "MySQL" && "-mx-1 size-8")}
      style={{ "--brand": color } as CSSProperties}
    >
      <path d={path} />
    </svg>
  );
}
