"use client";

import { useEffect, useState, type ReactNode } from "react";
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
  const urlCategory = categories.find(category => category.toLowerCase() === searchParams.get("category")) ?? "All";
  const [selected, setSelected] = useState(urlCategory);
  useEffect(() => setSelected(urlCategory), [urlCategory]);
  const visible = selected === "All" ? entries : entries.filter(entry => entry.categories.includes(selected));

  function selectCategory(category: string) {
    setSelected(category);
    const url = new URL(window.location.href);
    if (category === "All") url.searchParams.delete("category");
    else url.searchParams.set("category", category.toLowerCase());
    const nextUrl = url.pathname + url.search + url.hash;
    if (nextUrl !== window.location.pathname + window.location.search + window.location.hash) {
      window.history.pushState(null, "", nextUrl);
    }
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
