import { MetalFx } from "metal-fx";
import { useReducedMotion } from "motion/react";
import type { ReactElement } from "react";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";

/**
 * Liquid metal ring around a single element.
 *
 * metal-fx renders only the child on the server but adds its wrapper on the first
 * client render, which breaks hydration, so the effect starts after hydrating.
 *
 * It also strips the child's background, shadow and outline: the surface colour and
 * focus ring live on the wrapper, while the child keeps its own for the plain
 * rendering (before hydration and in browsers without WebGL2).
 *
 * The library also hides the whole wrapper until its first frame, which would blink the
 * content. `visible! opacity-100!` keeps it on screen; only the metal fades in (styles.css).
 */
export function MetalFrame({
  className,
  disableGlow,
  shaderScale,
  children,
}: {
  className?: string;
  disableGlow?: boolean;
  /** The library's default suits buttons. Wide elements need more, or they sample the dark edge of the metal. */
  shaderScale?: number;
  children: ReactElement;
}) {
  const reduced = useReducedMotion();
  const hydrated = useHydrated();

  if (!hydrated) return children;

  return (
    <MetalFx
      preset="silver"
      theme="dark"
      ringCssPx={2}
      paused={reduced ?? false}
      disableGlow={disableGlow}
      shaderScale={shaderScale}
      className={cn(
        "visible! opacity-100! inset-ring inset-ring-ember/50 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-ember",
        className,
      )}
      style={{ background: "var(--surface-2)" }}
    >
      {children}
    </MetalFx>
  );
}
