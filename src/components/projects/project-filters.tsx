import { CategoryFilters } from "@/components/editorial/category-filters";
export function ProjectFilters({ selected, categories }: {selected:string;categories:readonly string[]}) {
 return <CategoryFilters categories={categories} selected={selected} basePath="/projects" label="Project categories"/>;
}
