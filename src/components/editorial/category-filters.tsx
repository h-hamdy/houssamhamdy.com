import Link from "next/link";
import { CategoryFilterViewport } from "./category-filter-viewport";
import styles from "./category-filters.module.css";

interface CategoryFiltersProps {
  categories: readonly string[];
  selected: string;
  basePath: string;
  label: string;
}

export function CategoryFilters({ categories, selected, basePath, label }: CategoryFiltersProps) {
  return <CategoryFilterViewport selected={selected}><nav aria-label={label} className={styles.filters}>
    {["All", ...categories].map(category => <Link key={category}
      href={category === "All" ? basePath : `${basePath}?category=${encodeURIComponent(category.toLowerCase())}`}
      scroll={false} aria-current={category === selected ? "true" : undefined} className={styles.filter}>
      {category}
    </Link>)}
  </nav></CategoryFilterViewport>;
}
