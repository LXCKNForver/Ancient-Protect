import { complianceModules } from "../data/compliance/modules";
import { repairCases } from "../data/compliance/repairCases";
import { repairLegalTexts } from "../data/compliance/repairLegalTexts";
import { repairTerms } from "../data/compliance/repairTerms";
import type {
  ComplianceAnswerMap,
  ComplianceIssue,
  ComplianceOption,
  ComplianceQuestionGroup,
  ComplianceRating,
  ComplianceReport,
  ComplianceSeverity,
  ComplianceTodo,
  ComplianceTodoPriority,
} from "../types/compliance";

const DEFAULT_MATERIALS = ["房屋权属证明", "现状照片", "修缮说明", "身份证明"];

const severityRank: Record<ComplianceSeverity, number> = {
  serious: 4,
  high: 3,
  medium: 2,
  low: 1,
};

function getSelectedOption(
  questionGroups: ComplianceQuestionGroup[],
  questionId: string,
  optionId?: string,
): ComplianceOption | undefined {
  const question = questionGroups
    .flatMap((group) => group.questions)
    .find((item) => item.id === questionId);

  return question?.options.find((option) => option.id === optionId);
}

export function calculateComplianceScore(
  questionGroups: ComplianceQuestionGroup[],
  answers: ComplianceAnswerMap,
) {
  return questionGroups
    .flatMap((group) => group.questions)
    .reduce((sum, question) => {
      const selectedOption = getSelectedOption(questionGroups, question.id, answers[question.id]);
      return sum + (selectedOption?.score ?? 0);
    }, 0);
}

export function getComplianceRating(score: number): ComplianceRating {
  if (score >= 90) {
    return {
      level: "excellent",
      title: "优秀",
      status: "合规程度高，修缮程序完善",
      color: "#2F6F5E",
    };
  }

  if (score >= 70) {
    return {
      level: "good",
      title: "良好",
      status: "基本合规，存在不足",
      color: "#8A9A5B",
    };
  }

  if (score >= 50) {
    return {
      level: "normal",
      title: "一般",
      status: "存在明显风险，需要整改",
      color: "#B8860B",
    };
  }

  if (score >= 30) {
    return {
      level: "poor",
      title: "较差",
      status: "严重不合规，可能面临处罚",
      color: "#B4473D",
    };
  }

  return {
    level: "critical",
    title: "极差",
    status: "极易造成文物损毁，必须立即停止",
    color: "#7A221D",
  };
}

function getSeverity(score: number): {
  severity: ComplianceSeverity;
  label: string;
} {
  if (score === 4) {
    return { severity: "low", label: "轻微" };
  }

  if (score >= 2) {
    return { severity: "medium", label: "中" };
  }

  if (score === 1) {
    return { severity: "high", label: "高" };
  }

  return { severity: "serious", label: "严重" };
}

export function buildComplianceIssues(
  questionGroups: ComplianceQuestionGroup[],
  answers: ComplianceAnswerMap,
): ComplianceIssue[] {
  return questionGroups
    .flatMap((group) => group.questions)
    .map((question) => {
      const selectedOption = question.options.find((option) => option.id === answers[question.id]);
      if (!selectedOption || selectedOption.score >= 5) {
        return null;
      }

      const { severity, label } = getSeverity(selectedOption.score);

      return {
        id: `${question.id}:${selectedOption.id}`,
        questionId: question.id,
        questionTitle: question.title,
        optionLabel: selectedOption.label,
        score: selectedOption.score,
        severity,
        severityLabel: label,
        riskDescription:
          selectedOption.riskDescription ?? `${question.title} 的当前选择仍存在合规风险。`,
        legalHint: question.legalHint,
        todo: selectedOption.todo,
        department: selectedOption.department,
        timeLimit: selectedOption.timeLimit,
        materials: selectedOption.materials,
      } satisfies ComplianceIssue;
    })
    .filter((issue): issue is ComplianceIssue => Boolean(issue))
    .sort((a, b) => severityRank[b.severity] - severityRank[a.severity] || a.score - b.score);
}

function getTodoPriority(severity: ComplianceSeverity): ComplianceTodoPriority {
  if (severity === "serious" || severity === "high") {
    return "紧急";
  }

  if (severity === "medium") {
    return "重要";
  }

  return "一般";
}

export function buildComplianceTodos(issues: ComplianceIssue[]): ComplianceTodo[] {
  const seen = new Set<string>();

  return issues
    .filter((issue) => Boolean(issue.todo))
    .map((issue) => {
      const item = issue.todo ?? issue.riskDescription;
      const key = `${item}:${issue.department ?? ""}`;

      if (seen.has(key)) {
        return null;
      }

      seen.add(key);

      return {
        id: issue.id,
        priority: getTodoPriority(issue.severity),
        item,
        department: issue.department ?? "县级文物主管部门",
        timeLimit: issue.timeLimit ?? "开工前完成",
        materials: issue.materials?.length ? issue.materials : DEFAULT_MATERIALS,
      } satisfies ComplianceTodo;
    })
    .filter((todo): todo is ComplianceTodo => Boolean(todo));
}

export function buildComplianceReport(
  moduleId: string,
  questionGroups: ComplianceQuestionGroup[],
  answers: ComplianceAnswerMap,
): ComplianceReport {
  const module = complianceModules.find((item) => item.id === moduleId);
  const questions = questionGroups.flatMap((group) => group.questions);
  const totalScore = calculateComplianceScore(questionGroups, answers);
  const issues = buildComplianceIssues(questionGroups, answers);

  return {
    moduleId,
    moduleTitle: module?.title ?? "合规自检",
    totalScore,
    maxScore: questions.length * 5,
    rating: getComplianceRating(totalScore),
    completed: questions.every((question) => Boolean(answers[question.id])),
    issues: issues.slice(0, 5),
    todos: buildComplianceTodos(issues),
    legalTexts: repairLegalTexts,
    terms: repairTerms,
    cases: repairCases,
    submittedAt: new Date().toISOString(),
  };
}
