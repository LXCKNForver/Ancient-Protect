export type ArticleCategory =
  | "村落普法"
  | "文保修缮"
  | "民宿经营"
  | "宅基地"
  | "合同风险";

export interface ArticleContentSection {
  heading?: string;
  paragraphs: string[];
}

export interface ArticleSummary {
  id: string;
  title: string;
  summary: string;
  category: ArticleCategory;
  coverImage: string;
  publishedAt: string;
  readMinutes?: number;
  featured?: boolean;
  author?: string;
}

export interface ArticleDetail extends ArticleSummary {
  content: ArticleContentSection[];
}

export type Article = ArticleDetail;
