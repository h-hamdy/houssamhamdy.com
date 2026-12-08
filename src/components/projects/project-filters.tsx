import { CategoryFilterViewport } from "@/components/editorial/category-filter-viewport";
import styles from "@/components/editorial/category-filters.module.css";

export function ProjectFilters({ selected, categories, onSelect }: {
  selected: string;
  categories: readonly string[];
  onSelect: (category: string) => void;
}) {
  return (
    <CategoryFilterViewport selected={selected}>
      <nav aria-label="Project categories" className={styles.filters}>
        {["All", ...categories].map(category => (
          <a key={category} className={styles.filter}
            href={category === "All" ? "/projects" : `/projects?category=${encodeURIComponent(category.toLowerCase())}`}
            aria-current={category === selected ? "true" : undefined}
            onClick={event => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onSelect(category);
            }}>
            {category}
          </a>
        ))}
      </nav>
    </CategoryFilterViewport>
  );
}
