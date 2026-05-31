import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { BookOpen, FileCheck2, RotateCcw } from "lucide-react";
import { ComplianceCaseList } from "../components/compliance/ComplianceCaseList";
import { ComplianceIssueList } from "../components/compliance/ComplianceIssueList";
import { ComplianceLegalTextList } from "../components/compliance/ComplianceLegalTextList";
import { ComplianceScoreCard } from "../components/compliance/ComplianceScoreCard";
import { ComplianceTermList } from "../components/compliance/ComplianceTermList";
import { ComplianceTodoList } from "../components/compliance/ComplianceTodoList";
import { TopNav } from "../routes";
import { clearComplianceDraft, getComplianceReport } from "../services/complianceService";
import type { ComplianceReport } from "../types/compliance";

export function ComplianceModuleReportPage() {
  const navigate = useNavigate();
  const params = useParams();
  const moduleId = params.moduleId ?? "repair";
  const [report, setReport] = useState<ComplianceReport | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadReport() {
      setLoading(true);
      const nextReport = await getComplianceReport(moduleId);

      if (!active) {
        return;
      }

      setReport(nextReport);
      setLoading(false);
    }

    loadReport();

    return () => {
      active = false;
    };
  }, [moduleId]);

  async function restartQuiz() {
    await clearComplianceDraft(moduleId);
    navigate(`/legal/check/${moduleId}`);
  }

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center bg-[#F7F3EA] text-[14px] text-[#6B746F]">
        正在生成报告...
      </div>
    );
  }

  if (!report || !report.completed) {
    return (
      <div className="flex min-h-full flex-col bg-[#F7F3EA]">
        <TopNav title="合规报告" />
        <main className="flex flex-1 items-center justify-center px-4">
          <section className="w-full rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] p-5 text-center shadow-sm">
            <h1 className="text-[20px] font-medium text-[#1F2523]">请先完成自检问卷</h1>
            <p className="mt-3 text-[14px] leading-relaxed text-[#6B746F]">
              报告需要基于完整答卷生成。返回问卷后，之前已选答案会自动恢复。
            </p>
            <button
              type="button"
              onClick={() => navigate(`/legal/check/${moduleId}`)}
              className="mt-5 h-12 w-full rounded-[8px] bg-[#2F6F5E] text-[15px] font-medium text-white active:bg-[#2F6F5E]/90"
            >
              返回答题
            </button>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-full flex-col bg-[#F7F3EA]">
      <TopNav title="合规报告" />
      <main className="space-y-4 px-4 pb-6 pt-4">
        <ComplianceScoreCard report={report} />
        <ComplianceIssueList issues={report.issues} />
        <ComplianceTodoList todos={report.todos} />
        <ComplianceLegalTextList items={report.legalTexts} />
        <ComplianceTermList items={report.terms} />
        <ComplianceCaseList items={report.cases} />

        <section className="space-y-3 pb-2">
          <button
            type="button"
            onClick={() => navigate("/legal/articles")}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-[#2F6F5E] text-[15px] font-medium text-white shadow-sm active:bg-[#2F6F5E]/90"
          >
            <BookOpen size={18} />
            查看法律科普
          </button>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={restartQuiz}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] text-[14px] font-medium text-[#1F2523] active:bg-[#F0F2F1]"
            >
              <RotateCcw size={17} />
              重新自检
            </button>
            <button
              type="button"
              onClick={() => navigate("/legal/check")}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] text-[14px] font-medium text-[#1F2523] active:bg-[#F0F2F1]"
            >
              <FileCheck2 size={17} />
              返回合规自检
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
