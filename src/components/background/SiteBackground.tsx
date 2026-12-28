import { lazy, Suspense } from "react";
import { useHydrated } from "@/hooks/use-hydrated";
import { isIntroVisit } from "@/lib/intro";

const Galaxy = lazy(() => import("./Galaxy"));

/** Hex versions of --foreground, --ember and --ember-soft. */
const STAR_COLORS = ["#eff2f7", "#b4bcc6", "#8f86b4"];

const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|basic render|software/i;

let accelerated: boolean | undefined;

/** WebGL2 on a real GPU. Software rendering drops the page to a few frames per second. */
function hasAcceleratedWebGL() {
  if (accelerated === undefined) {
    const gl = document
      .createElement("canvas")
      .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    // Chrome can still hand out SwiftShader despite the flag above, so check the name too.
    const info = gl?.getExtension("WEBGL_debug_renderer_info");
    const renderer = gl
      ? String(gl.getParameter(info?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER))
      : "";
    accelerated = gl !== null && !SOFTWARE_RENDERER.test(renderer);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return accelerated;
}

/**
 * The shader's cost grows with its pixels, so large screens render it smaller and
 * let the browser scale it up. Stars are soft points, which hides the difference.
 */
const MAX_PIXELS = 500_000;

const renderScale = () =>
  Math.max(0.4, Math.min(1, Math.sqrt(MAX_PIXELS / (window.innerWidth * window.innerHeight))));

/**
 * Slow star field behind the whole page. Until it loads, or without a GPU, the
 * static stars in `portfolio-shell` stay visible. Touch devices get a still frame
 * to save battery; Galaxy itself stops for reduced motion and hidden tabs.
 */
export function SiteBackground() {
  const hydrated = useHydrated();
  if (!hydrated || !hasAcceleratedWebGL()) return null;

  const touch = window.matchMedia("(pointer: coarse)").matches;

  return (
    <Suspense fallback={null}>
      <div
        data-galaxy
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 animate-in fade-in duration-1000"
      >
        <Galaxy
          starColors={STAR_COLORS}
          opacity={0.45}
          density={0.7}
          layers={2}
          glowIntensity={0.15}
          flareIntensity={0.4}
          twinkleIntensity={0.35}
          starSpeed={0.12}
          speed={0.5}
          rotationSpeed={0.004}
          mouseRepulsion={false}
          clickWarp={false}
          intro={!touch && isIntroVisit()}
          disableAnimation={touch}
          dpr={renderScale()}
        />
      </div>
    </Suspense>
  );
}
