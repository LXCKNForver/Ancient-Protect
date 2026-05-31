import type { ComplianceIssue } from "../../types/compliance";

type ComplianceIssueListProps = {
  issues: ComplianceIssue[];
};

export function ComplianceIssueList({ issues }: ComplianceIssueListProps) {
  return (
    <section className="rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] p-4 shadow-sm">
      <h2 className="mb-3 text-[16px] font-medium text-[#1F2523]">不足之处</h2>
      {issues.length === 0 ? (
        <p className="text-[13px] leading-relaxed text-[#6B746F]">
          暂未发现明显不足，建议继续保留审批、施工和维护资料。
        </p>
      ) : (
        <div className="space-y-3">
          {issues.map((issue) => (
            <div key={issue.id} className="rounded-[8px] bg-[#F9F6F0] p-3">
              <div className="mb-2 flex items-center justify-between gap-3">
                <p className="text-[13px] font-medium text-[#1F2523]">{issue.questionTitle}</p>
                <span className="shrink-0 rounded-full bg-[#B4473D]/10 px-2 py-0.5 text-[11px] text-[#B4473D]">
                  {issue.severityLabel}
                </span>
              </div>
              <p className="text-[12px] leading-relaxed text-[#6B746F]">{issue.riskDescription}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
