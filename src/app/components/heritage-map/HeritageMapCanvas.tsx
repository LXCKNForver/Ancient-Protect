import { memo, useState, type RefObject } from "react";
import shanxiMapUrl from "../../../assets/maps/shanxi-heritage-map.png";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import type { HeritageVillage } from "../../types/heritageMap";
import { HeritageMapMarker } from "./HeritageMapMarker";

type HeritageMapCanvasProps = {
  villages: HeritageVillage[];
  selectedVillageId?: string;
  onSelectVillage: (village: HeritageVillage) => void;
  onCloseVillage: () => void;
  scrollContainerRef: RefObject<HTMLDivElement | null>;
};

export const HeritageMapCanvas = memo(function HeritageMapCanvas({
  villages,
  selectedVillageId,
  onSelectVillage,
  onCloseVillage,
  scrollContainerRef,
}: HeritageMapCanvasProps) {
  const [mapLoadFailed, setMapLoadFailed] = useState(false);

  return (
    <div
      ref={scrollContainerRef}
      className="absolute inset-0 z-0 overflow-y-auto bg-[#F7F3EA] px-4 pb-[calc(112px+env(safe-area-inset-bottom))] pt-2"
    >
      <div
        className="relative z-0 mx-auto w-full max-w-[330px]"
        style={{ aspectRatio: "572 / 1024" }}
        onClick={onCloseVillage}
      >
        {mapLoadFailed ? (
          <div className="absolute inset-0 flex items-center justify-center rounded-[8px] border border-dashed border-[#DDD6C8] bg-[#FFFDF8] px-8 text-center text-[13px] leading-relaxed text-[#6B746F]">
            山西省地图底图待放置
          </div>
        ) : (
          <ImageWithFallback
            src={shanxiMapUrl}
            alt="山西省文保地图底图"
            priority
            width={572}
            height={1024}
            className="absolute inset-0 z-0 h-full w-full object-contain"
            onError={() => setMapLoadFailed(true)}
          />
        )}

        <div className="absolute inset-0 z-[2]">
          {villages.map((village) => (
            <HeritageMapMarker
              key={village.id}
              village={village}
              selected={village.id === selectedVillageId}
              onSelectVillage={onSelectVillage}
            />
          ))}
        </div>
      </div>
    </div>
  );
});
