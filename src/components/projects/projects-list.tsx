import type { Project } from "@/features/projects/types";
import { ProjectListItem } from "./project-list-item";
import { ProjectsEmptyState } from "./projects-empty-state";
import styles from "./projects.module.css";

export function ProjectsList({ projects }: { projects: readonly Project[] }) {
  return projects.length ? <ul className={styles.list} aria-label="Projects">
    {projects.map(project => <ProjectListItem key={project.id} project={project} />)}
  </ul> : <ProjectsEmptyState />;
}
