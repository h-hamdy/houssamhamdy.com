import { TechnologyStack } from "@/components/technologies/technology-stack";
import Link from "next/link";
import type { Project } from "@/features/projects/types";
import { cn } from "@/lib/utils";
import styles from "./projects.module.css";

export function ProjectListItem({ project }: { project: Project }) {
  const href = `/projects/${project.slug}`;
  return <li><article className={styles.row}>
    <div>
      <h2 className={styles.projectTitle}><Link href={href} prefetch={false} className={styles.link}>{project.title}</Link></h2>
      <p className={styles.description}>{project.description}</p>
    </div>
    <Link href={href} prefetch={false} className={cn(styles.link, styles.view)} aria-label={`View project: ${project.title}`}>
      View project <span aria-hidden="true" className="ml-1">→</span>
    </Link>
    <div className={styles.technologies}><TechnologyStack technologies={project.technologies} label={`${project.title} technology stack`}/></div>
  </article></li>;
}
