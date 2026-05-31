import { Headphones, Info, MapPin, ShieldAlert, X } from "lucide-react";
import { HERITAGE_VILLAGE_TYPE_META } from "../../data/heritageVillages";
import type { HeritageVillageSheetProps } from "../../types/heritageMap";

export function HeritageVillageSheet({ village, onClose }: HeritageVillageSheetProps) {
  if (!village) {
    return null;
  }

  const color = HERITAGE_VILLAGE_TYPE_META[village.type].color;

  return (
    <div className="absolute inset-x-3 bottom-[calc(96px+env(safe-area-inset-bottom))] z-20 rounded-t-[16px] border border-[#DDD6C8] bg-[#FFFDF8] shadow-[0_-10px_28px_rgba(31,37,35,0.12)]">
      <div className="mx-auto my-3 h-1.5 w-12 rounded-full bg-[#DDD6C8]" />
      <button
        type="button"
        onClick={onClose}
        className="absolute right-3 top-3 rounded-full p-1.5 text-[#6B746F] active:bg-[#F0F2F1]"
        aria-label="关闭点位详情"
      >
        <X size={18} />
      </button>

      <div className="max-h-[380px] overflow-y-auto px-4 pb-4">
        <div className="mb-2 flex items-start justify-between gap-3 pr-8">
          <div>
            <h2 className="text-[20px] font-medium leading-snug text-[#1F2523]">
              {village.name}
            </h2>
            <p className="mt-1 text-[12px] text-[#6B746F]">
              {village.city} · {village.county}
            </p>
          </div>
          <span
            className="mt-1 shrink-0 rounded-[6px] border px-2 py-1 text-[11px] font-medium"
            style={{
              color,
              borderColor: `${color}35`,
              backgroundColor: `${color}12`,
            }}
          >
            {village.typeLabel}
          </span>
        </div>

        <div className="mb-3 flex items-start gap-1.5 text-[12px] leading-relaxed text-[#6B746F]">
          <MapPin size={14} className="mt-0.5 shrink-0 text-[#8A9A5B]" />
          <span>
            {village.address}（{village.distance}）
          </span>
        </div>

        <div className="mb-3 rounded-[8px] bg-[#F7F3EA] px-3 py-2 text-[12px] text-[#6B746F]">
          保护等级：<span className="font-medium text-[#1F2523]">{village.level}</span>
        </div>

        <p className="mb-3 text-[13px] leading-relaxed text-[#1F2523]">
          {village.description}
        </p>

        <div className="mb-3 flex gap-2 rounded-[8px] border border-[#DDD6C8] bg-[#F9F6F0] p-3">
          <ShieldAlert size={17} className="mt-0.5 shrink-0 text-[#B4473D]" />
          <p className="text-[12px] leading-relaxed text-[#1F2523]">
            {village.protectionNotice}
          </p>
        </div>

        <div className="mb-4">
          <h3 className="mb-2 text-[13px] font-medium text-[#1F2523]">禁止行为</h3>
          <div className="flex flex-wrap gap-2">
            {village.forbidden.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#DDD6C8] bg-[#FFFDF8] px-2.5 py-1 text-[11px] text-[#6B746F]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-[8px] bg-[#2F6F5E] text-[14px] font-medium text-white shadow-sm active:bg-[#2F6F5E]/90"
          >
            <Info size={16} />
            查看详情
          </button>
          <button
            type="button"
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] text-[14px] font-medium text-[#1F2523] shadow-sm active:bg-[#F0F2F1]"
          >
            <Headphones size={16} />
            语音讲解
          </button>
        </div>
      </div>
    </div>
  );
}
