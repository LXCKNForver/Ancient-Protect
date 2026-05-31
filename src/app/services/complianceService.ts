import { complianceModules } from "../data/compliance/modules";
import { repairQuestionGroups } from "../data/compliance/repairQuestions";
import type {
  ComplianceAnswerMap,
  ComplianceModule,
  ComplianceQuestionGroup,
  ComplianceReport,
} from "../types/compliance";
import { buildComplianceReport } from "../utils/complianceScoring";

const STORAGE_PREFIX = "ancient-village-compliance-module";

export const complianceStorageKeys = {
  draft: (moduleId: string) => `${STORAGE_PREFIX}:draft:${moduleId}`,
  progress: (moduleId: string) => `${STORAGE_PREFIX}:progress:${moduleId}`,
  report: (moduleId: string) => `${STORAGE_PREFIX}:report:${moduleId}`,
};

const moduleQuestionGroups: Record<string, ComplianceQuestionGroup[]> = {
  repair: repairQuestionGroups,
};

const complianceModuleMap = new Map(complianceModules.map((item) => [item.id, item]));
const complianceModuleDetailPromiseMap = new Map<
  string,
  Promise<{ module: ComplianceModule | null; questionGroups: ComplianceQuestionGroup[] }>
>();

let complianceModulesPromise: Promise<ComplianceModule[]> | null = null;

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}

export async function getComplianceModules(): Promise<ComplianceModule[]> {
  // TODO 后端对接：未来替换为 GET /api/compliance/modules
  if (!complianceModulesPromise) {
    complianceModulesPromise = Promise.resolve(complianceModules);
  }

  return complianceModulesPromise;
}

export async function getComplianceModuleDetail(
  moduleId: string,
): Promise<{ module: ComplianceModule | null; questionGroups: ComplianceQuestionGroup[] }> {
  // TODO 后端对接：未来替换为 GET /api/compliance/modules/:moduleId
  const cachedPromise = complianceModuleDetailPromiseMap.get(moduleId);

  if (cachedPromise) {
    return cachedPromise;
  }

  const nextPromise = Promise.resolve({
    module: complianceModuleMap.get(moduleId) ?? null,
    questionGroups: moduleQuestionGroups[moduleId] ?? [],
  });

  complianceModuleDetailPromiseMap.set(moduleId, nextPromise);
  return nextPromise;
}

export async function saveComplianceDraft(
  moduleId: string,
  answers: ComplianceAnswerMap,
): Promise<void> {
  // TODO 后端对接：未来替换为 POST /api/compliance/modules/:moduleId/draft
  writeJson(complianceStorageKeys.draft(moduleId), answers);
}

export async function getComplianceDraft(
  moduleId: string,
): Promise<ComplianceAnswerMap | null> {
  // TODO 后端对接：未来替换为 GET /api/compliance/modules/:moduleId/draft
  return Promise.resolve(
    readJson<ComplianceAnswerMap | null>(complianceStorageKeys.draft(moduleId), null),
  );
}

export async function clearComplianceDraft(moduleId: string): Promise<void> {
  // TODO 后端对接：未来替换为 DELETE /api/compliance/modules/:moduleId/draft
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(complianceStorageKeys.draft(moduleId));
  window.localStorage.removeItem(complianceStorageKeys.progress(moduleId));
  window.localStorage.removeItem(complianceStorageKeys.report(moduleId));
}

export async function submitComplianceAnswers(
  moduleId: string,
  answers: ComplianceAnswerMap,
): Promise<ComplianceReport> {
  // TODO 后端对接：未来替换为 POST /api/compliance/modules/:moduleId/submit
  const questionGroups = moduleQuestionGroups[moduleId] ?? [];
  const report = buildComplianceReport(moduleId, questionGroups, answers);
  writeJson(complianceStorageKeys.draft(moduleId), answers);
  writeJson(complianceStorageKeys.report(moduleId), report);
  return Promise.resolve(report);
}

export async function getComplianceReport(
  moduleId: string,
): Promise<ComplianceReport | null> {
  // TODO 后端对接：未来替换为 GET /api/compliance/modules/:moduleId/report
  return Promise.resolve(
    readJson<ComplianceReport | null>(complianceStorageKeys.report(moduleId), null),
  );
}

export async function saveComplianceProgress(
  moduleId: string,
  currentIndex: number,
): Promise<void> {
  // TODO 后端对接：未来可合并到 POST /api/compliance/modules/:moduleId/draft
  writeJson(complianceStorageKeys.progress(moduleId), currentIndex);
}

export async function getComplianceProgress(moduleId: string): Promise<number> {
  // TODO 后端对接：未来可通过 GET /api/compliance/modules/:moduleId/draft 返回答题进度
  return Promise.resolve(readJson<number>(complianceStorageKeys.progress(moduleId), 0));
}

export async function prefetchComplianceModules() {
  await getComplianceModules();
}

export async function prefetchComplianceModuleDetail(moduleId: string) {
  await getComplianceModuleDetail(moduleId);
}
