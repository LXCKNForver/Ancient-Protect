type ComplianceProgressProps = {
  groupTitle: string;
  current: number;
  total: number;
};

export function ComplianceProgress({ groupTitle, current, total }: ComplianceProgressProps) {
  const percent = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="border-t border-[#DDD6C8] bg-[#FFFDF8] px-4 py-3">
      <div className="mb-2 flex items-center justify-between text-[12px]">
        <span className="font-medium text-[#2F6F5E]">{groupTitle}</span>
        <span className="text-[#6B746F]">
          {current} / {total}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[#E8ECEB]">
        <div
          className="h-full rounded-full bg-[#2F6F5E] transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
