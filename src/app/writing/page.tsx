import type { Metadata } from "next";
import { WritingFilters } from "@/components/writing/writing-filters";
import { WritingList } from "@/components/writing/writing-list";
import { mockArticles } from "@/data/writing.mock";
import { parseCategory } from "@/features/writing/types";
import styles from "@/components/writing/writing.module.css";

export const metadata: Metadata = {
  title: "Writing",
  description: "Technical notes, tutorials, and thoughts on software engineering, systems, and tools.",
  robots: { index: false },
};

export default async function WritingPage({ searchParams }: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const selected = parseCategory((await searchParams).category);
  const articles = mockArticles
    .filter(article => selected === "All" || article.categories.includes(selected))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return <div data-compact-page>
    <h1 className="sr-only">Writing</h1>
    <WritingFilters selected={selected} />
    <WritingList articles={articles} />
    <p className={styles.fixtureNote}>Development preview · These sample articles are illustrative fixtures, not published writing. Article pages are not available yet.</p>
  </div>;
}
