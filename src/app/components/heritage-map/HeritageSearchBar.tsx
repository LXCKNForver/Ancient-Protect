import { memo } from "react";
import { Search, X } from "lucide-react";

type HeritageSearchBarProps = {
  keyword: string;
  onKeywordChange: (keyword: string) => void;
};

export const HeritageSearchBar = memo(function HeritageSearchBar({
  keyword,
  onKeywordChange,
}: HeritageSearchBarProps) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-[#DDD6C8] bg-[#FFFDF8] px-4 py-2.5 shadow-[0_4px_12px_rgba(31,37,35,0.05)]">
      <Search size={18} className="shrink-0 text-[#6B746F]" />
      <input
        type="search"
        value={keyword}
        onChange={(event) => onKeywordChange(event.target.value)}
        placeholder="搜索古建名称，如：陈氏古宅"
        className="w-full border-none bg-transparent text-[14px] text-[#1F2523] outline-none placeholder:text-[#6B746F]/70"
      />
      {keyword ? (
        <button
          type="button"
          onClick={() => onKeywordChange("")}
          className="shrink-0 rounded-full p-1 text-[#6B746F] active:bg-[#F0F2F1]"
          aria-label="清空搜索"
        >
          <X size={16} />
        </button>
      ) : null}
    </div>
  );
});
