import { useEffect, useMemo, useState } from "react";
import {
  clearComplianceDraft,
  getComplianceDraft,
  getComplianceModuleDetail,
  getComplianceProgress,
  saveComplianceDraft,
  saveComplianceProgress,
} from "../services/complianceService";
import type {
  ComplianceAnswerMap,
  ComplianceModule,
  ComplianceQuestion,
  ComplianceQuestionGroup,
} from "../types/compliance";

export function useComplianceModuleQuiz(moduleId: string) {
  const [module, setModule] = useState<ComplianceModule | null>(null);
  const [questionGroups, setQuestionGroups] = useState<ComplianceQuestionGroup[]>([]);
  const [answers, setAnswers] = useState<ComplianceAnswerMap>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const questions = useMemo(
    () => questionGroups.flatMap((group) => group.questions),
    [questionGroups],
  );

  const currentQuestion = questions[currentIndex] ?? null;
  const currentGroup =
    questionGroups.find((group) =>
      group.questions.some((question) => question.id === currentQuestion?.id),
    ) ?? null;

  useEffect(() => {
    let active = true;

    async function loadQuiz() {
      setLoading(true);
      const [{ module: nextModule, questionGroups: nextGroups }, draft, progress] =
        await Promise.all([
          getComplianceModuleDetail(moduleId),
          getComplianceDraft(moduleId),
          getComplianceProgress(moduleId),
        ]);

      if (!active) {
        return;
      }

      const totalQuestions = nextGroups.flatMap((group) => group.questions).length;

      setModule(nextModule);
      setQuestionGroups(nextGroups);
      setAnswers(draft ?? {});
      setCurrentIndex(totalQuestions > 0 ? Math.min(progress, totalQuestions - 1) : 0);
      setLoading(false);
    }

    loadQuiz();

    return () => {
      active = false;
    };
  }, [moduleId]);

  useEffect(() => {
    if (loading) {
      return;
    }

    saveComplianceDraft(moduleId, answers);
  }, [answers, loading, moduleId]);

  useEffect(() => {
    if (loading) {
      return;
    }

    saveComplianceProgress(moduleId, currentIndex);
  }, [currentIndex, loading, moduleId]);

  function setQuestionAnswer(questionId: string, optionId: string) {
    setAnswers((current) => ({
      ...current,
      [questionId]: optionId,
    }));
  }

  async function restart() {
    await clearComplianceDraft(moduleId);
    setAnswers({});
    setCurrentIndex(0);
  }

  return {
    module,
    questionGroups,
    questions,
    currentQuestion: currentQuestion as ComplianceQuestion | null,
    currentGroup,
    answers,
    currentIndex,
    loading,
    setCurrentIndex,
    setQuestionAnswer,
    restart,
  };
}
