import type { ComplianceCase } from "../../types/compliance";

type ComplianceCaseListProps = {
  items: ComplianceCase[];
};

export function ComplianceCaseList({ items }: ComplianceCaseListProps) {
  return (
    <section className="rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] p-4 shadow-sm">
      <h2 className="mb-3 text-[16px] font-medium text-[#1F2523]">典型案例警示</h2>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="rounded-[8px] bg-[#B4473D]/6 p-3">
            <p className="text-[13px] font-medium text-[#1F2523]">{item.title}</p>
            <p className="mt-2 text-[12px] text-[#6B746F]">违法行为：{item.illegalAction}</p>
            <p className="mt-1 text-[12px] text-[#B4473D]">后果：{item.consequence}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
