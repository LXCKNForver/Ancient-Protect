import { memo } from "react";
import { Navigation } from "lucide-react";

type HeritageLocateButtonProps = {
  onReset: () => void;
};

export const HeritageLocateButton = memo(function HeritageLocateButton({
  onReset,
}: HeritageLocateButtonProps) {
  return (
    <button
      type="button"
      onClick={onReset}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DDD6C8] bg-[#FFFDF8] text-[#2F6F5E] shadow-[0_6px_18px_rgba(31,37,35,0.12)] active:bg-[#F0F2F1]"
      aria-label="回到地图中心"
    >
      <Navigation size={20} className="-ml-0.5 mt-0.5" />
    </button>
  );
});
