import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { RotateCcw } from "lucide-react";
import { ComplianceProgress } from "../components/compliance/ComplianceProgress";
import { ComplianceQuestionCard } from "../components/compliance/ComplianceQuestionCard";
import { PageBackButton } from "../components/navigation/PageBackButton";
import { useComplianceModuleQuiz } from "../hooks/useComplianceModuleQuiz";
import { submitComplianceAnswers } from "../services/complianceService";

function QuizLoadingSkeleton() {
  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F7F3EA]">
      <header className="shrink-0 bg-[#F7F3EA] px-4">
        <div className="flex h-[52px] items-center">
          <div className="h-10 w-10 rounded-full bg-[#E8ECEB]" />
          <div className="mx-auto h-5 w-28 rounded-full bg-[#E8ECEB]" />
          <div className="h-10 w-10 rounded-full bg-[#F0F2F1]" />
        </div>
        <div className="space-y-2 pb-3">
          <div className="h-3 rounded-full bg-[#E8ECEB]" />
          <div className="h-3 w-4/5 rounded-full bg-[#F0F2F1]" />
        </div>
      </header>

      <main className="flex-1 px-4 pt-4">
        <div className="rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8] p-4 shadow-sm">
          <div className="mb-3 h-4 w-24 rounded-full bg-[#E8ECEB]" />
          <div className="space-y-2">
            <div className="h-5 rounded-full bg-[#E8ECEB]" />
            <div className="h-5 w-5/6 rounded-full bg-[#F0F2F1]" />
          </div>
        </div>
        <div className="mt-4 space-y-3">
          <div className="h-16 rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8]" />
          <div className="h-16 rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8]" />
          <div className="h-16 rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8]" />
        </div>
      </main>
    </div>
  );
}

export function ComplianceModuleQuizPage() {
  const navigate = useNavigate();
  const params = useParams();
  const moduleId = params.moduleId ?? "repair";
  const {
    module,
    questions,
    currentQuestion,
    currentGroup,
    answers,
    currentIndex,
    loading,
    setCurrentIndex,
    setQuestionAnswer,
    restart,
  } = useComplianceModuleQuiz(moduleId);
  const [warning, setWarning] = useState("");

  const totalQuestions = questions.length;
  const isLastQuestion = totalQuestions > 0 && currentIndex === totalQuestions - 1;
  const selectedOptionId = currentQuestion ? answers[currentQuestion.id] : undefined;

  const subtitle = useMemo(() => {
    if (!module) {
      return "";
    }

    return `本模块共 ${module.questionCount ?? totalQuestions} 题，每题 5 分，满分 ${
      module.totalScore ?? totalQuestions * 5
    } 分。请根据实际情况选择最符合的选项。`;
  }, [module, totalQuestions]);

  function goPrevious() {
    setWarning("");
    if (currentIndex === 0) {
      navigate("/legal/check");
      return;
    }
    setCurrentIndex(currentIndex - 1);
  }

  async function goNext() {
    if (!currentQuestion) {
      return;
    }

    if (!answers[currentQuestion.id]) {
      setWarning("请先选择一个选项");
      return;
    }

    setWarning("");

    if (isLastQuestion) {
      const report = await submitComplianceAnswers(moduleId, answers);
      if (!report.completed) {
        setWarning("请先完成全部题目");
        return;
      }
      navigate(`/legal/report/${moduleId}`);
      return;
    }

    setCurrentIndex(currentIndex + 1);
  }

  async function handleRestart() {
    setWarning("");
    await restart();
  }

  if (loading) {
    return <QuizLoadingSkeleton />;
  }

  if (!module || module.status !== "available" || !currentQuestion) {
    return (
      <div className="flex h-full flex-col bg-[#F7F3EA]">
        <div className="flex h-[48px] items-center px-4">
          <PageBackButton fallbackTo="/legal/check" className="-ml-2" />
        </div>
        <div className="flex flex-1 items-center justify-center px-6 text-center text-[14px] leading-relaxed text-[#6B746F]">
          该自检模块暂未开放，请返回选择文物修缮合规模块。
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F7F3EA]">
      <header className="shrink-0 bg-[#F7F3EA]">
        <div className="flex h-[52px] items-center px-4">
          <PageBackButton fallbackTo="/legal/check" className="-ml-2" />
          <div className="min-w-0 flex-1 px-2 text-center text-[17px] font-medium text-[#1F2523]">
            {module.title}
          </div>
          <button
            type="button"
            onClick={handleRestart}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#6B746F] active:bg-[#F0F2F1]"
            aria-label="重新开始答题"
          >
            <RotateCcw size={18} />
          </button>
        </div>
        <div className="px-4 pb-3 text-[12px] leading-relaxed text-[#6B746F]">{subtitle}</div>
        <ComplianceProgress
          groupTitle={currentGroup?.title ?? "文物修缮合规"}
          current={currentIndex + 1}
          total={totalQuestions}
        />
      </header>

      <main className="flex-1 overflow-y-auto px-4 pb-28 pt-4">
        <ComplianceQuestionCard
          question={currentQuestion}
          selectedOptionId={selectedOptionId}
          warning={warning}
          onSelect={(questionId, optionId) => {
            setWarning("");
            setQuestionAnswer(questionId, optionId);
          }}
        />
        <p className="mt-3 text-center text-[12px] text-[#6B746F]">
          答案会自动保存，刷新后可继续作答。
        </p>
      </main>

      <footer className="shrink-0 border-t border-[#DDD6C8] bg-[#FFFDF8] px-4 pb-[calc(16px+env(safe-area-inset-bottom))] pt-3">
        <div className="flex gap-3">
          <button
            type="button"
            onClick={goPrevious}
            className="h-12 flex-1 rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] text-[15px] font-medium text-[#1F2523] active:bg-[#F0F2F1]"
          >
            上一步
          </button>
          <button
            type="button"
            onClick={goNext}
            className="h-12 flex-[1.4] rounded-[8px] bg-[#2F6F5E] text-[15px] font-medium text-white shadow-sm active:bg-[#2F6F5E]/90"
          >
            {isLastQuestion ? "生成报告" : "下一步"}
          </button>
        </div>
      </footer>
    </div>
  );
}
