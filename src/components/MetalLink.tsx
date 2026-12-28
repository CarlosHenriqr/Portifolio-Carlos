import { Link, type LinkProps } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { MetalFrame } from "@/components/MetalFrame";

const linkClass =
  "inline-flex items-center gap-2 rounded-sm bg-surface-2 px-[25px] py-[13px] text-sm font-semibold text-foreground inset-ring inset-ring-ember/50 transition-colors hover:text-ember focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember";

type MetalLinkProps = { children: ReactNode } & (
  { to: LinkProps["to"] } | { href: string; external?: boolean }
);

/** Primary call to action with a liquid metal ring. `to` is a page of this site. */
export function MetalLink({ children, ...target }: MetalLinkProps) {
  return (
    <MetalFrame>
      {"to" in target ? (
        <Link to={target.to} className={linkClass}>
          {children}
        </Link>
      ) : (
        <a
          href={target.href}
          {...(target.external && { target: "_blank", rel: "noreferrer" })}
          className={linkClass}
        >
          {children}
        </a>
      )}
    </MetalFrame>
  );
}
