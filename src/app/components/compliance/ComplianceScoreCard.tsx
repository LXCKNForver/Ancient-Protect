import type { ComplianceReport } from "../../types/compliance";

type ComplianceScoreCardProps = {
  report: ComplianceReport;
};

export function ComplianceScoreCard({ report }: ComplianceScoreCardProps) {
  return (
    <section className="rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] p-5 text-center shadow-sm">
      <p className="text-[13px] text-[#6B746F]">{report.moduleTitle}</p>
      <div className="mt-3 text-[42px] font-semibold leading-none" style={{ color: report.rating.color }}>
        {report.totalScore}
        <span className="ml-1 text-[16px] font-medium text-[#6B746F]">/ {report.maxScore}</span>
      </div>
      <div
        className="mx-auto mt-4 inline-flex rounded-full px-3 py-1 text-[13px] font-medium text-white"
        style={{ backgroundColor: report.rating.color }}
      >
        {report.rating.title}
      </div>
      <p className="mt-3 text-[14px] leading-relaxed text-[#1F2523]">{report.rating.status}</p>
    </section>
  );
}
