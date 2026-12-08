export const articleCategories = ["Systems", "Backend", "Web", "Tools", "Programming"] as const;
export type ArticleCategory = (typeof articleCategories)[number];
export type WritingCategory = ArticleCategory | "All";

export interface Article {
  id: string;
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  categories: ArticleCategory[];
  readingTime: number;
}

export function parseCategory(value: string | string[] | undefined): WritingCategory {
  return articleCategories.find(category => category.toLowerCase() === value) ?? "All";
}
