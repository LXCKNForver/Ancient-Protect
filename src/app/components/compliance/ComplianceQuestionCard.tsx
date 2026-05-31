import { memo } from "react";
import type { ComplianceQuestion } from "../../types/compliance";
import { ComplianceLawHint } from "./ComplianceLawHint";
import { ComplianceOption } from "./ComplianceOption";

type ComplianceQuestionCardProps = {
  question: ComplianceQuestion;
  selectedOptionId?: string;
  warning: string;
  onSelect: (questionId: string, optionId: string) => void;
};

export const ComplianceQuestionCard = memo(function ComplianceQuestionCard({
  question,
  selectedOptionId,
  warning,
  onSelect,
}: ComplianceQuestionCardProps) {
  return (
    <section className="space-y-4">
      <div className="rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] p-4 shadow-sm">
        <p className="mb-2 text-[12px] font-medium text-[#2F6F5E]">第 {question.index} 题</p>
        <h2 className="text-[19px] font-medium leading-snug text-[#1F2523]">
          {question.title}
        </h2>
      </div>

      <div className="space-y-3">
        {question.options.map((option) => (
          <ComplianceOption
            key={option.id}
            option={option}
            selected={selectedOptionId === option.id}
            onSelect={(optionId) => onSelect(question.id, optionId)}
          />
        ))}
      </div>

      {warning ? (
        <p className="rounded-[8px] border border-[#B4473D]/30 bg-[#B4473D]/8 px-3 py-2 text-[13px] text-[#B4473D]">
          {warning}
        </p>
      ) : null}

      <ComplianceLawHint hint={question.legalHint} />
    </section>
  );
});
