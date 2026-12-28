import taskio from "@/assets/projects/taskio.webp";
import type { ProjectId } from "./portfolio";

type ProjectImage = { src: string; width: number; height: number };

/** Each one needs an `imageAlt` in the project's copy. */
export const projectImages: Partial<Record<ProjectId, ProjectImage>> = {
  taskio: { src: taskio, width: 1902, height: 704 },
};
