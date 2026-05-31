import { memo } from "react";
import { ChevronRight } from "lucide-react";
import type { ArticleSummary } from "../../types/article";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { ArticleMeta } from "./ArticleMeta";

interface ArticleCardProps {
  article: ArticleSummary;
  onClick?: (article: ArticleSummary) => void;
  showSummary?: boolean;
  useRelativeDate?: boolean;
  compact?: boolean;
}

export const ArticleCard = memo(function ArticleCard({
  article,
  onClick,
  showSummary = true,
  useRelativeDate = false,
  compact = false,
}: ArticleCardProps) {
  const coverClassName = compact ? "h-[72px] w-[92px]" : "h-[84px] w-[104px]";

  return (
    <button
      type="button"
      onClick={() => onClick?.(article)}
      className="w-full rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8] p-3 text-left shadow-sm transition active:bg-[#F0F2F1]"
    >
      <div className="flex items-start gap-3">
        <div className={`${coverClassName} shrink-0 overflow-hidden rounded-[10px] bg-[#E8ECEB]`}>
          <ImageWithFallback
            src={article.coverImage}
            alt={article.title}
            loading="lazy"
            width={compact ? 92 : 104}
            height={compact ? 72 : 84}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex items-start gap-2">
            <h3
              className={`flex-1 font-medium leading-snug text-[#1F2523] ${
                compact ? "line-clamp-2 text-[14px]" : "line-clamp-2 text-[15px]"
              }`}
            >
              {article.title}
            </h3>
            <ChevronRight size={16} className="mt-0.5 shrink-0 text-[#6B746F]" />
          </div>

          {showSummary ? (
            <p className="line-clamp-2 text-[12px] leading-relaxed text-[#6B746F]">{article.summary}</p>
          ) : null}

          <ArticleMeta
            category={article.category}
            publishedAt={article.publishedAt}
            readMinutes={article.readMinutes}
            useRelativeDate={useRelativeDate}
          />
        </div>
      </div>
    </button>
  );
});
