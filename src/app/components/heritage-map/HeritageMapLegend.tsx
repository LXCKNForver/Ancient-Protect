import { memo } from "react";
import { Home, Landmark, List, MapPin, X } from "lucide-react";
import { HERITAGE_VILLAGE_TYPE_META } from "../../data/heritageVillages";
import type { HeritageVillageType } from "../../types/heritageMap";

const legendItems: Array<{
  type: HeritageVillageType;
  icon: typeof Landmark;
}> = [
  { type: "county-cultural", icon: Landmark },
  { type: "traditional", icon: Home },
  { type: "heritage-landscape", icon: MapPin },
];

type HeritageMapLegendProps = {
  expanded: boolean;
  onToggle: () => void;
  onClose: () => void;
};

export const HeritageMapLegend = memo(function HeritageMapLegend({
  expanded,
  onToggle,
  onClose,
}: HeritageMapLegendProps) {
  if (!expanded) {
    return (
      <button
        type="button"
        onClick={onToggle}
        className="flex h-10 items-center gap-1.5 rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8]/95 px-3 text-[13px] font-medium text-[#1F2523] shadow-[0_6px_18px_rgba(31,37,35,0.1)] backdrop-blur-sm active:bg-[#F0F2F1]"
        aria-label="展开图例"
      >
        <List size={16} className="text-[#2F6F5E]" />
        图例
      </button>
    );
  }

  return (
    <div className="w-[176px] rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8]/95 p-3 shadow-[0_8px_22px_rgba(31,37,35,0.12)] backdrop-blur-sm">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-medium text-[#1F2523]">图例</h4>
        <button
          type="button"
          onClick={onClose}
          className="-mr-1 rounded-full p-1 text-[#6B746F] active:bg-[#F0F2F1]"
          aria-label="收起图例"
        >
          <X size={14} />
        </button>
      </div>
      <div className="flex flex-col gap-2">
        {legendItems.map(({ type, icon: Icon }) => {
          const meta = HERITAGE_VILLAGE_TYPE_META[type];

          return (
            <div key={type} className="flex items-center gap-2">
              <span
                className="flex h-4 w-4 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: meta.color }}
              >
                <Icon size={10} strokeWidth={2} />
              </span>
              <span className="text-[11px] text-[#6B746F]">{meta.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
});
