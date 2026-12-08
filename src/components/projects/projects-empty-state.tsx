import styles from "./projects.module.css";

export function ProjectsEmptyState() {
  return <div className={styles.empty}><h2 className="section-title">No projects yet</h2>
    <p className="mt-2">There are no projects in this category yet. Try another category or view all projects.</p>
  </div>;
}
