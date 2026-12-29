import type { CV, Project } from "@/content/types";

/** Külön fájlban, hogy a kliensoldali kártyák ne húzzák be mindkét nyelv teljes tartalmát. */
export const projectPath = (cv: CV, project: Project) => `${cv.projectsPath}/${project.slug}`;
