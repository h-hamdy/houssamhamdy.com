import type { Article } from "@/features/writing/types";
import { WritingListItem } from "./writing-list-item";
import { WritingEmptyState } from "./writing-empty-state";
import styles from "./writing.module.css";

export function WritingList({ articles }: { articles: readonly Article[] }) {
  return articles.length ? <ol className={styles.list} aria-label="Articles">
    {articles.map(article => <WritingListItem key={article.id} article={article} />)}
  </ol> : <WritingEmptyState />;
}
