import { memo } from "react";
import { Clock3 } from "lucide-react";
import { formatArticleDate, formatArticleRelativeDate } from "../../utils/articleUtils";

interface ArticleMetaProps {
  category: string;
  publishedAt: string;
  readMinutes?: number;
  useRelativeDate?: boolean;
}

export const ArticleMeta = memo(function ArticleMeta({
  category,
  publishedAt,
  readMinutes,
  useRelativeDate = false,
}: ArticleMetaProps) {
  const publishedLabel = useRelativeDate
    ? formatArticleRelativeDate(publishedAt)
    : formatArticleDate(publishedAt);

  return (
    <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#6B746F]">
      <span className="rounded-full bg-[#2F6F5E]/8 px-2 py-1 text-[#2F6F5E]">{category}</span>
      <span>{publishedLabel}</span>
      {readMinutes ? (
        <span className="inline-flex items-center gap-1">
          <Clock3 size={12} />
          {readMinutes} 分钟
        </span>
      ) : null}
    </div>
  );
});
