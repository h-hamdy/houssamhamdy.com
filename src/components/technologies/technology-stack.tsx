import { TechnologyBadge } from "./technology-badge";
import styles from "./technology-stack.module.css";

export function TechnologyStack({ technologies, label = "Technologies" }: {
  technologies: readonly string[];
  label?: string;
}) {
  const labels = [...new Set(technologies.map(technology => technology.trim()).filter(Boolean))];
  if (!labels.length) return null;

  return <ul className={styles.stack} aria-label={label}>
    {labels.map(technology => <li key={technology}><TechnologyBadge technology={technology} /></li>)}
  </ul>;
}
