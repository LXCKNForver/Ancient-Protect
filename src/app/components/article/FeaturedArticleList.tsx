import { memo } from "react";
import type { ArticleSummary } from "../../types/article";
import { ArticleCard } from "./ArticleCard";

interface FeaturedArticleListProps {
  articles: ArticleSummary[];
  onArticleClick?: (article: ArticleSummary) => void;
}

export const FeaturedArticleList = memo(function FeaturedArticleList({
  articles,
  onArticleClick,
}: FeaturedArticleListProps) {
  if (!articles.length) {
    return (
      <div className="rounded-[12px] border border-dashed border-[#DDD6C8] bg-[#FFFDF8] px-4 py-7 text-center text-[13px] text-[#6B746F]">
        暂无普法文章
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          onClick={onArticleClick}
          showSummary={false}
          useRelativeDate
          compact
        />
      ))}
    </div>
  );
});
