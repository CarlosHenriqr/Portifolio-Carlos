import auraWeather from "@/assets/projects/aura-weather.webp";
import taskio from "@/assets/projects/taskio.webp";
import type { ProjectId } from "./portfolio";

type ProjectImage = {
  src: string;
  width: number;
  height: number;
  /** Phones show a readable part of the screen instead of shrinking all of it. */
  phoneCrop: string;
};

/** Each one needs an `imageAlt` in the project's copy. */
export const projectImages: Partial<Record<ProjectId, ProjectImage>> = {
  taskio: {
    src: taskio,
    width: 1902,
    height: 704,
    phoneCrop: "max-sm:aspect-4/3 max-sm:object-[42%_0]",
  },
  "aura-weather": {
    src: auraWeather,
    width: 1968,
    height: 1148,
    phoneCrop: "max-sm:aspect-4/5 max-sm:object-[17%_0]",
  },
};
