"use client";

import type { ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { ProjectFilters } from "./project-filters";
import { ProjectsEmptyState } from "./projects-empty-state";
import styles from "./projects.module.css";

interface ProjectEntry {
  id: string;
  categories: readonly string[];
  content: ReactNode;
}

export function ProjectsBrowser({ categories, entries }: {
  categories: readonly string[];
  entries: readonly ProjectEntry[];
}) {
  const searchParams = useSearchParams();
  const selected = categories.find(category => category.toLowerCase() === searchParams.get("category")) ?? "All";
  const visible = selected === "All" ? entries : entries.filter(entry => entry.categories.includes(selected));

  function selectCategory(category: string) {
    if (category === selected) return;
    const url = new URL(window.location.href);
    if (category === "All") url.searchParams.delete("category");
    else url.searchParams.set("category", category.toLowerCase());
    window.history.pushState(null, "", url.pathname + url.search + url.hash);
  }

  return (
    <>
      <ProjectFilters categories={categories} selected={selected} onSelect={selectCategory} />
      {visible.length ? (
        <ul className={styles.list} aria-label="Projects">
          {visible.map(entry => entry.content)}
        </ul>
      ) : <ProjectsEmptyState />}
      <p className="sr-only" role="status">{visible.length} projects shown</p>
    </>
  );
}
