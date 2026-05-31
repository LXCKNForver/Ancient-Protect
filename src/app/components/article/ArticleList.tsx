import type { ArticleSummary } from "../../types/article";
import { ArticleCard } from "./ArticleCard";

interface ArticleListProps {
  articles: ArticleSummary[];
  onArticleClick?: (article: ArticleSummary) => void;
  emptyText?: string;
}

export function ArticleList({
  articles,
  onArticleClick,
  emptyText = "暂无普法文章",
}: ArticleListProps) {
  if (!articles.length) {
    return (
      <div className="rounded-[12px] border border-dashed border-[#DDD6C8] bg-[#FFFDF8] px-4 py-8 text-center text-[14px] text-[#6B746F]">
        {emptyText}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} onClick={onArticleClick} />
      ))}
    </div>
  );
}
