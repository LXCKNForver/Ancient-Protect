export type ComplianceModuleStatus = "available" | "comingSoon";

export type ComplianceQuestionType = "single";

export type ComplianceSeverity = "low" | "medium" | "high" | "serious";

export type ComplianceTodoPriority = "一般" | "重要" | "紧急";

export type ComplianceRatingLevel = "excellent" | "good" | "normal" | "poor" | "critical";

export interface ComplianceModule {
  id: string;
  title: string;
  shortTitle: string;
  scene: string;
  basis: string;
  status: ComplianceModuleStatus;
  questionCount?: number;
  totalScore?: number;
}

export interface ComplianceOption {
  id: string;
  label: string;
  score: number;
  riskDescription?: string;
  todo?: string;
  department?: string;
  timeLimit?: string;
  materials?: string[];
}

export interface ComplianceQuestion {
  id: string;
  index: number;
  type: ComplianceQuestionType;
  title: string;
  legalHint: string;
  options: ComplianceOption[];
}

export interface ComplianceQuestionGroup {
  id: string;
  title: string;
  questions: ComplianceQuestion[];
}

export type ComplianceAnswerMap = Record<string, string>;

export interface ComplianceRating {
  level: ComplianceRatingLevel;
  title: string;
  status: string;
  color: string;
}

export interface ComplianceIssue {
  id: string;
  questionId: string;
  questionTitle: string;
  optionLabel: string;
  score: number;
  severity: ComplianceSeverity;
  severityLabel: string;
  riskDescription: string;
  legalHint: string;
  todo?: string;
  department?: string;
  timeLimit?: string;
  materials?: string[];
}

export interface ComplianceTodo {
  id: string;
  priority: ComplianceTodoPriority;
  item: string;
  department: string;
  timeLimit: string;
  materials: string[];
}

export interface ComplianceLegalText {
  id: string;
  title: string;
  content: string;
}

export interface ComplianceTerm {
  id: string;
  term: string;
  explanation: string;
}

export interface ComplianceCase {
  id: string;
  title: string;
  illegalAction: string;
  consequence: string;
}

export interface ComplianceReport {
  moduleId: string;
  moduleTitle: string;
  totalScore: number;
  maxScore: number;
  rating: ComplianceRating;
  completed: boolean;
  issues: ComplianceIssue[];
  todos: ComplianceTodo[];
  legalTexts: ComplianceLegalText[];
  terms: ComplianceTerm[];
  cases: ComplianceCase[];
  submittedAt: string;
}
