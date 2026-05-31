import { ShieldAlert } from "lucide-react";

type ComplianceLawHintProps = {
  hint: string;
};

export function ComplianceLawHint({ hint }: ComplianceLawHintProps) {
  return (
    <div className="flex gap-2 rounded-[8px] border border-[#DDD6C8] bg-[#F9F6F0] p-3">
      <ShieldAlert size={17} className="mt-0.5 shrink-0 text-[#B4473D]" />
      <p className="text-[12px] leading-relaxed text-[#1F2523]">{hint}</p>
    </div>
  );
}
