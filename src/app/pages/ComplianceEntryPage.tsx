import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { ClipboardCheck } from "lucide-react";
import { TopNav } from "../routes";
import { ComplianceModuleCard } from "../components/compliance/ComplianceModuleCard";
import { getComplianceModules } from "../services/complianceService";
import type { ComplianceModule } from "../types/compliance";
import { preloadComplianceQuiz } from "../utils/routePreload";

function ComplianceModuleSkeleton() {
  return (
    <div className="rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8] p-4 shadow-sm">
      <div className="mb-3 h-5 w-36 rounded-full bg-[#E8ECEB]" />
      <div className="space-y-2">
        <div className="h-3 rounded-full bg-[#F0F2F1]" />
        <div className="h-3 w-4/5 rounded-full bg-[#F0F2F1]" />
      </div>
      <div className="mt-3 h-3 w-24 rounded-full bg-[#E8ECEB]" />
    </div>
  );
}

export function ComplianceEntryPage() {
  const navigate = useNavigate();
  const [modules, setModules] = useState<ComplianceModule[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");

  useEffect(() => {
    let active = true;

    async function loadModules() {
      const nextModules = await getComplianceModules();

      if (!active) {
        return;
      }

      setModules(nextModules);
      setLoading(false);
    }

    loadModules();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timer = window.setTimeout(() => setToast(""), 1800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const firstAvailableModule = modules.find((module) => module.status === "available");

    if (!firstAvailableModule) {
      return;
    }

    const timer = window.setTimeout(() => {
      void preloadComplianceQuiz(firstAvailableModule.id);
    }, 220);

    return () => window.clearTimeout(timer);
  }, [modules]);

  function handleSelect(module: ComplianceModule) {
    if (module.status !== "available") {
      setToast("该模块即将开放");
      return;
    }

    navigate(`/legal/check/${module.id}`);
  }

  return (
    <div className="relative flex min-h-full flex-col bg-[#F7F3EA]">
      <TopNav title="合规自检助手" />

      <main className="flex-1 px-4 pb-8 pt-3">
        <section className="rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] p-5 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[8px] bg-[#2F6F5E]/10 text-[#2F6F5E]">
            <ClipboardCheck size={24} strokeWidth={1.6} />
          </div>
          <h1 className="text-[24px] font-semibold leading-snug text-[#1F2523]">古村合规自检助手</h1>
          <p className="mt-3 text-[14px] leading-[1.8] text-[#6B746F]">
            像做一份小测试一样，按场景回答问题，系统会帮您估算修缮、利用、开发、投资等事项的合规风险。
          </p>
        </section>

        <h2 className="mb-3 mt-6 flex items-center gap-2 text-[17px] font-medium text-[#1F2523]">
          <span className="inline-block h-4 w-1 rounded-full bg-[#2F6F5E]" />
          选择自检模块
        </h2>

        <div className="space-y-3">
          {loading
            ? Array.from({ length: 3 }).map((_, index) => <ComplianceModuleSkeleton key={index} />)
            : modules.map((module) => (
                <ComplianceModuleCard key={module.id} module={module} onSelect={handleSelect} />
              ))}
        </div>
      </main>

      {toast ? (
        <div className="absolute bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#1F2523]/90 px-4 py-2 text-[13px] text-white shadow-lg">
          {toast}
        </div>
      ) : null}
    </div>
  );
}
