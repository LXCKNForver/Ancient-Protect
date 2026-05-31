import { useCallback, useDeferredValue, useEffect, useRef, useState } from "react";
import { PageBackButton } from "../components/navigation/PageBackButton";
import { HeritageMapCanvas } from "../components/heritage-map/HeritageMapCanvas";
import { HeritageLocateButton } from "../components/heritage-map/HeritageLocateButton";
import { HeritageMapLegend } from "../components/heritage-map/HeritageMapLegend";
import { HeritageSearchBar } from "../components/heritage-map/HeritageSearchBar";
import { HeritageVillageSheet } from "../components/heritage-map/HeritageVillageSheet";
import {
  getHeritageVillageById,
  getHeritageVillages,
  searchHeritageVillages,
} from "../services/heritageMapService";
import type { HeritageVillage } from "../types/heritageMap";

type HeritageMapPageProps = {
  initialSelectedVillageId?: string;
  showBackButton?: boolean;
};

export function HeritageMapPage({
  initialSelectedVillageId,
  showBackButton = false,
}: HeritageMapPageProps) {
  const mapScrollRef = useRef<HTMLDivElement | null>(null);
  const [villages, setVillages] = useState<HeritageVillage[]>([]);
  const [keyword, setKeyword] = useState("");
  const deferredKeyword = useDeferredValue(keyword);
  const [selectedVillage, setSelectedVillage] = useState<HeritageVillage | null>(null);
  const [loading, setLoading] = useState(true);
  const [legendExpanded, setLegendExpanded] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadInitialVillages() {
      setLoading(true);
      const [nextVillages, initialSelected] = await Promise.all([
        getHeritageVillages(),
        initialSelectedVillageId ? getHeritageVillageById(initialSelectedVillageId) : Promise.resolve(undefined),
      ]);

      if (!active) {
        return;
      }

      setVillages(nextVillages);
      setSelectedVillage(initialSelected ?? null);
      setLoading(false);
    }

    loadInitialVillages();

    return () => {
      active = false;
    };
  }, [initialSelectedVillageId]);

  useEffect(() => {
    let active = true;

    async function searchVillages() {
      setLoading(true);
      const nextVillages = deferredKeyword.trim()
        ? await searchHeritageVillages(deferredKeyword)
        : await getHeritageVillages();

      if (!active) {
        return;
      }

      setVillages(nextVillages);
      setSelectedVillage((current) => {
        if (nextVillages.length === 1) {
          return nextVillages[0];
        }

        if (!current) {
          return null;
        }

        return nextVillages.some((village) => village.id === current.id) ? current : null;
      });
      setLoading(false);
    }

    searchVillages();

    return () => {
      active = false;
    };
  }, [deferredKeyword]);

  const empty = !loading && villages.length === 0;

  const handleCloseVillage = useCallback(() => {
    setSelectedVillage(null);
  }, []);

  const handleResetViewport = useCallback(() => {
    setSelectedVillage(null);
    mapScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleKeywordChange = useCallback((nextKeyword: string) => {
    setKeyword(nextKeyword);
  }, []);

  const handleLegendToggle = useCallback(() => {
    setLegendExpanded((expanded) => !expanded);
  }, []);

  const handleLegendClose = useCallback(() => {
    setLegendExpanded(false);
  }, []);

  return (
    <div className="relative flex h-full min-h-0 flex-col overflow-hidden bg-[#F7F3EA]">
      <header className="z-[8] shrink-0 bg-gradient-to-b from-[#F7F3EA] via-[#F7F3EA] to-[#F7F3EA]/90 px-4 pb-3 pt-5">
        {showBackButton ? (
          <div className="mb-4 flex items-center">
            <PageBackButton fallbackTo="/map" className="-ml-2 mr-1" />
            <h1 className="min-w-0 flex-1 text-[20px] font-medium text-[#1F2523]">文保地图</h1>
            <div className="w-10 shrink-0" aria-hidden="true" />
          </div>
        ) : (
          <h1 className="mb-4 text-[20px] font-medium text-[#1F2523]">文保地图</h1>
        )}
        <HeritageSearchBar keyword={keyword} onKeywordChange={handleKeywordChange} />
      </header>

      <main className="relative min-h-0 flex-1 overflow-hidden bg-[#F7F3EA]">
        <HeritageMapCanvas
          villages={villages}
          selectedVillageId={selectedVillage?.id}
          onSelectVillage={setSelectedVillage}
          onCloseVillage={handleCloseVillage}
          scrollContainerRef={mapScrollRef}
        />

        {loading ? (
          <div className="absolute inset-x-4 top-4 z-20 rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8]/95 px-4 py-3 text-center text-[13px] text-[#6B746F] shadow-sm">
            正在加载文保点位...
          </div>
        ) : null}

        {empty ? (
          <div className="absolute inset-x-4 top-4 z-20 rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8]/95 px-4 py-3 text-center text-[13px] text-[#6B746F] shadow-sm">
            未找到相关点位
          </div>
        ) : null}

        <div className="absolute bottom-[calc(96px+env(safe-area-inset-bottom))] left-4 z-[5]">
          <HeritageMapLegend
            expanded={legendExpanded}
            onToggle={handleLegendToggle}
            onClose={handleLegendClose}
          />
        </div>

        <div className="absolute bottom-[calc(96px+env(safe-area-inset-bottom))] right-4 z-[5]">
          <HeritageLocateButton onReset={handleResetViewport} />
        </div>

        <HeritageVillageSheet village={selectedVillage} onClose={handleCloseVillage} />
      </main>
    </div>
  );
}
