import { memo } from "react";
import { Check } from "lucide-react";
import type { ComplianceOption as ComplianceOptionType } from "../../types/compliance";

type ComplianceOptionProps = {
  option: ComplianceOptionType;
  selected: boolean;
  onSelect: (optionId: string) => void;
};

export const ComplianceOption = memo(function ComplianceOption({
  option,
  selected,
  onSelect,
}: ComplianceOptionProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(option.id)}
      className={[
        "flex w-full items-center gap-3 rounded-[8px] border p-3 text-left transition",
        selected
          ? "border-[#2F6F5E] bg-[#2F6F5E]/6 shadow-sm"
          : "border-[#DDD6C8] bg-[#FFFDF8] active:bg-[#F0F2F1]",
      ].join(" ")}
    >
      <span
        className={[
          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[12px]",
          selected
            ? "border-[#2F6F5E] bg-[#2F6F5E] text-white"
            : "border-[#DDD6C8] text-[#6B746F]",
        ].join(" ")}
      >
        {selected ? <Check size={14} /> : option.id.toUpperCase()}
      </span>
      <span className="flex-1 text-[14px] leading-relaxed text-[#1F2523]">{option.label}</span>
      <span className="text-[12px] font-medium text-[#6B746F]">{option.score}分</span>
    </button>
  );
});
