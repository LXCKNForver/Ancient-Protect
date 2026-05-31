import { memo } from "react";
import { ChevronRight, Lock } from "lucide-react";
import type { ComplianceModule } from "../../types/compliance";

type ComplianceModuleCardProps = {
  module: ComplianceModule;
  onSelect: (module: ComplianceModule) => void;
};

export const ComplianceModuleCard = memo(function ComplianceModuleCard({
  module,
  onSelect,
}: ComplianceModuleCardProps) {
  const available = module.status === "available";

  return (
    <button
      type="button"
      onClick={() => onSelect(module)}
      className={[
        "w-full rounded-[8px] border p-4 text-left shadow-sm transition",
        available
          ? "border-[#DDD6C8] bg-[#FFFDF8] active:bg-[#F0F2F1]"
          : "border-[#DDD6C8] bg-[#FFFDF8]/70 opacity-75",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-[15px] font-medium text-[#1F2523]">{module.title}</h3>
            {!available ? (
              <span className="rounded-full bg-[#DDD6C8]/50 px-2 py-0.5 text-[10px] text-[#6B746F]">
                即将开放
              </span>
            ) : null}
          </div>
          <p className="mt-2 text-[12px] leading-relaxed text-[#6B746F]">{module.scene}</p>
          <p className="mt-2 text-[11px] text-[#8A9A5B]">{module.basis}</p>
        </div>
        <div className="mt-1 shrink-0 text-[#6B746F]">
          {available ? <ChevronRight size={18} /> : <Lock size={17} />}
        </div>
      </div>
    </button>
  );
});
