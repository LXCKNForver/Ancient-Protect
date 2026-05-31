import type { ComplianceTerm } from "../../types/compliance";

type ComplianceTermListProps = {
  items: ComplianceTerm[];
};

export function ComplianceTermList({ items }: ComplianceTermListProps) {
  return (
    <section className="rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] p-4 shadow-sm">
      <h2 className="mb-3 text-[16px] font-medium text-[#1F2523]">关键术语解释</h2>
      <div className="grid grid-cols-1 gap-2">
        {items.map((item) => (
          <div key={item.id} className="rounded-[8px] bg-[#F9F6F0] p-3">
            <p className="text-[13px] font-medium text-[#1F2523]">{item.term}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-[#6B746F]">{item.explanation}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
