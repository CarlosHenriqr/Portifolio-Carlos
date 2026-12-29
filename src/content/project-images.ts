import auraWeather from "@/assets/projects/aura-weather.webp";
import taskioCompany from "@/assets/projects/taskio-company.webp";
import taskioDashboard from "@/assets/projects/taskio-dashboard.webp";
import taskio from "@/assets/projects/taskio.webp";
import type { ProjectId } from "./portfolio";

type ProjectImage = {
  src: string;
  width: number;
  height: number;
  /** Phones show a readable part of the screen instead of shrinking all of it. */
  phoneCrop: string;
};

/** The first one is shown large. Texts are in the project's `images` copy, in the same order. */
export const projectImages: Partial<Record<ProjectId, readonly ProjectImage[]>> = {
  taskio: [
    {
      src: taskio,
      width: 1902,
      height: 704,
      phoneCrop: "max-sm:aspect-4/3 max-sm:object-[42%_0]",
    },
    {
      src: taskioDashboard,
      width: 1135,
      height: 727,
      phoneCrop: "max-sm:aspect-4/5 max-sm:object-[0_0]",
    },
    {
      src: taskioCompany,
      width: 1135,
      height: 727,
      phoneCrop: "max-sm:aspect-4/5 max-sm:object-[100%_0]",
    },
  ],
  "aura-weather": [
    {
      src: auraWeather,
      width: 1918,
      height: 884,
      phoneCrop: "max-sm:aspect-3/5 max-sm:object-[31.5%_0]",
    },
  ],
};
