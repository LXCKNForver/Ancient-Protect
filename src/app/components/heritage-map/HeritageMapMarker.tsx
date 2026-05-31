import { memo } from "react";
import { Home, Landmark, MapPin } from "lucide-react";
import { HERITAGE_VILLAGE_TYPE_META } from "../../data/heritageVillages";
import type { HeritageMapMarkerProps, HeritageVillageType } from "../../types/heritageMap";

const typeIcons = {
  "county-cultural": Landmark,
  traditional: Home,
  "heritage-landscape": MapPin,
} satisfies Record<HeritageVillageType, typeof Landmark>;

export const HeritageMapMarker = memo(function HeritageMapMarker({
  village,
  selected,
  onSelectVillage,
}: HeritageMapMarkerProps) {
  const Icon = typeIcons[village.type];
  const color = HERITAGE_VILLAGE_TYPE_META[village.type].color;

  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        onSelectVillage(village);
      }}
      className={[
        "absolute z-[2] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center",
        "transition-transform duration-200 active:scale-95",
        selected ? "scale-110" : "scale-100",
      ].join(" ")}
      style={{ left: `${village.x}%`, top: `${village.y}%` }}
      aria-label={`查看${village.name}`}
    >
      <span
        className={[
          "relative flex h-8 w-8 items-center justify-center rounded-full text-white",
          "border-2 shadow-[0_6px_14px_rgba(31,37,35,0.16)]",
          selected ? "border-white ring-4" : "border-white/95",
        ].join(" ")}
        style={{
          backgroundColor: color,
          boxShadow: `0 8px 18px ${color}45`,
          ["--tw-ring-color" as string]: `${color}28`,
        }}
      >
        {selected ? (
          <span
            className="absolute inset-[-7px] rounded-full animate-ping"
            style={{ backgroundColor: `${color}22` }}
          />
        ) : null}
        <Icon size={17} strokeWidth={2} className="relative z-10" />
      </span>
      <span className="mt-1 max-w-[72px] truncate rounded-[6px] border border-[#DDD6C8] bg-[#FFFDF8]/95 px-1.5 py-0.5 text-[10px] font-medium leading-none text-[#1F2523] shadow-sm">
        {village.name}
      </span>
    </button>
  );
});
