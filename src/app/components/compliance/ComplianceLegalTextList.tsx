import type { ComplianceLegalText } from "../../types/compliance";

type ComplianceLegalTextListProps = {
  items: ComplianceLegalText[];
};

export function ComplianceLegalTextList({ items }: ComplianceLegalTextListProps) {
  return (
    <section className="rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] p-4 shadow-sm">
      <h2 className="mb-3 text-[16px] font-medium text-[#1F2523]">相关法律法规条文</h2>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="border-b border-[#DDD6C8] pb-3 last:border-b-0 last:pb-0">
            <p className="text-[13px] font-medium text-[#1F2523]">{item.title}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-[#6B746F]">{item.content}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
