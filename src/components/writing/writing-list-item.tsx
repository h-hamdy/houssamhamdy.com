import Link from "next/link";
import type { Article } from "@/features/writing/types";
import styles from "./writing.module.css";

export function WritingListItem({ article }: { article: Article }) {
  return <li><article className={styles.row}>
    <time dateTime={article.publishedAt} className={styles.date}>{article.publishedAt}</time>
    <div>
      <h2 className={styles.articleTitle}><Link href={`/writing/${article.slug}`} prefetch={false}>{article.title}</Link></h2>
      <p className={styles.summary}>{article.description}</p>
    </div>
  </article></li>;
}
