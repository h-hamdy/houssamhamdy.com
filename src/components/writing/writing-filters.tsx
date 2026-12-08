import { CategoryFilters } from "@/components/editorial/category-filters";
import { articleCategories, type WritingCategory } from "@/features/writing/types";

export function WritingFilters({ selected }: { selected: WritingCategory }) {
  return <CategoryFilters categories={articleCategories} selected={selected} basePath="/writing" label="Article categories" />;
}
