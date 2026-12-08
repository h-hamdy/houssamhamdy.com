import styles from "./writing.module.css";

export function WritingEmptyState() {
  return <div className={styles.empty}><h2 className="section-title">No articles yet</h2>
    <p className="mt-2 text-muted-foreground">There are no articles in this category yet. Try another category or view all writing.</p>
  </div>;
}
