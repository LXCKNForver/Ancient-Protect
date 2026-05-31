import { memo } from "react";
import { ChevronRight } from "lucide-react";
import { FeaturedArticleList } from "../article/FeaturedArticleList";

const POPULAR_QUESTIONS = [
  "宅基地能不能私下转让？",
  "老房子修缮前要不要审批？",
  "民宿经营需要办理哪些证照？",
];

export const HomeSecondarySections = memo(function HomeSecondarySections({
  featuredArticles,
  onArticleClick,
  onViewAllArticles,
}) {
  return (
    <>
      <div className="mt-6 px-4" style={{ contentVisibility: "auto", containIntrinsicSize: "460px" }}>
        <h2 className="mb-3 flex items-center gap-2 text-[16px] font-medium text-[#1F2523]">
          <span className="inline-block h-4 w-1 rounded-full bg-[#B4473D]" />
          大家都在问
        </h2>
        <div className="overflow-hidden rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8]">
          {POPULAR_QUESTIONS.map((question) => (
            <button
              key={question}
              type="button"
              className="flex w-full items-center justify-between border-b border-[#DDD6C8] p-3.5 last:border-b-0 active:bg-gray-50"
            >
              <span className="truncate text-[14px] text-[#1F2523]">{question}</span>
              <ChevronRight size={16} className="shrink-0 text-[#6B746F]" />
            </button>
          ))}
        </div>
      </div>

      <div
        className="mb-2 mt-6 px-4"
        style={{ contentVisibility: "auto", containIntrinsicSize: "520px" }}
      >
        <div className="mb-3 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-[16px] font-medium text-[#1F2523]">
            <span className="inline-block h-4 w-1 rounded-full bg-[#2F6F5E]" />
            普法推荐
          </h2>
          <button
            type="button"
            onClick={onViewAllArticles}
            className="text-[12px] font-medium text-[#2F6F5E]"
          >
            查看全部
          </button>
        </div>

        <FeaturedArticleList articles={featuredArticles} onArticleClick={onArticleClick} />
      </div>
    </>
  );
});
