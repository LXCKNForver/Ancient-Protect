import { prefetchArticleDetail, prefetchArticles } from "../services/articleService";

const idleHandleMap = new Map<string, number>();
const warmTaskMap = new Map<string, Promise<unknown>>();

type RouteLoader<TModule> = () => Promise<TModule>;

function memoizeWarmTask<T>(key: string, task: () => Promise<T>) {
  const existingTask = warmTaskMap.get(key) as Promise<T> | undefined;

  if (existingTask) {
    return existingTask;
  }

  const nextTask = task();
  warmTaskMap.set(key, nextTask);
  return nextTask;
}

function scheduleIdleTask(key: string, callback: () => void, delay = 240) {
  if (typeof window === "undefined") {
    return;
  }

  if (idleHandleMap.has(key)) {
    return;
  }

  const idleWindow = window as Window & {
    requestIdleCallback?: (cb: () => void, options?: { timeout: number }) => number;
    cancelIdleCallback?: (handle: number) => void;
  };

  if (typeof idleWindow.requestIdleCallback === "function") {
    const handle = idleWindow.requestIdleCallback(
      () => {
        idleHandleMap.delete(key);
        callback();
      },
      { timeout: 1200 },
    );
    idleHandleMap.set(key, handle);
    return;
  }

  const handle = window.setTimeout(() => {
    idleHandleMap.delete(key);
    callback();
  }, delay);
  idleHandleMap.set(key, handle);
}

export const loadAiAnsweredPageModule = () => import("../pages/AiAnsweredPage");
export const loadAiInitPageModule = () => import("../pages/AiInitPage");
export const loadComplaintProgressPageModule = () => import("../pages/ComplaintProgressPage");
export const loadComplianceEntryPageModule = () => import("../pages/ComplianceEntryPage");
export const loadComplianceModuleQuizPageModule = () => import("../pages/ComplianceModuleQuizPage");
export const loadComplianceModuleReportPageModule = () => import("../pages/ComplianceModuleReportPage");
export const loadContractsPageModule = () => import("../pages/ContractsPage");
export const loadLegalArticleDetailPageModule = () => import("../pages/LegalArticleDetailPage");
export const loadLegalArticlesPageModule = () => import("../pages/LegalArticlesPage");
export const loadLegalPageModule = () => import("../pages/LegalPage");
export const loadMapDefaultPageModule = () => import("../pages/MapDefaultPage");
export const loadMapSelectedPageModule = () => import("../pages/MapSelectedPage");
export const loadMinePageModule = () => import("../pages/MinePage");
export const loadMyBuildingsPageModule = () => import("../pages/MyBuildingsPage");
export const loadRightsPageModule = () => import("../pages/RightsPage");
export const loadSubmitReportPageModule = () => import("../pages/SubmitReportPage");

export function preloadLegalLanding() {
  return memoizeWarmTask("preload:legal-landing", async () => {
    await loadLegalPageModule();
  });
}

export function preloadMapLanding() {
  return memoizeWarmTask("preload:map-landing", async () => {
    await Promise.all([
      loadMapDefaultPageModule(),
      import("../services/heritageMapService").then((module) => module.prefetchHeritageVillages()),
    ]);
  });
}

export function preloadComplianceEntry() {
  return memoizeWarmTask("preload:compliance-entry", async () => {
    await Promise.all([
      loadComplianceEntryPageModule(),
      import("../services/complianceService").then((module) => module.prefetchComplianceModules()),
    ]);
  });
}

export function preloadComplianceQuiz(moduleId: string) {
  if (!moduleId) {
    return Promise.resolve();
  }

  return memoizeWarmTask(`preload:compliance-quiz:${moduleId}`, async () => {
    await Promise.all([
      loadComplianceModuleQuizPageModule(),
      import("../services/complianceService").then((module) =>
        module.prefetchComplianceModuleDetail(moduleId),
      ),
    ]);
  });
}

export function preloadLegalArticles() {
  return memoizeWarmTask("preload:legal-articles", async () => {
    await Promise.all([
      loadLegalArticlesPageModule(),
      prefetchArticles(),
    ]);
  });
}

export function preloadArticleDetail(articleId: string) {
  if (!articleId) {
    return Promise.resolve();
  }

  return memoizeWarmTask(`preload:article-detail:${articleId}`, async () => {
    await Promise.all([
      loadLegalArticleDetailPageModule(),
      prefetchArticleDetail(articleId),
    ]);
  });
}

export function warmPath(path: string) {
  if (path === "/legal") {
    return preloadLegalLanding();
  }

  if (path === "/map") {
    return preloadMapLanding();
  }

  if (path === "/legal/check") {
    return preloadComplianceEntry();
  }

  if (path === "/legal/articles") {
    return preloadLegalArticles();
  }

  return Promise.resolve();
}

export function scheduleHomePageWarmup(featuredArticleIds: string[] = []) {
  scheduleIdleTask("warm:legal", () => {
    void preloadLegalLanding();
  }, 220);

  scheduleIdleTask("warm:map", () => {
    void preloadMapLanding();
  }, 420);

  scheduleIdleTask("warm:compliance", () => {
    void preloadComplianceEntry();
  }, 620);

  scheduleIdleTask("warm:articles", () => {
    void preloadLegalArticles();
  }, 820);

  if (featuredArticleIds.length > 0) {
    scheduleIdleTask("warm:featured-articles", () => {
      featuredArticleIds.slice(0, 2).forEach((articleId) => {
        void preloadArticleDetail(articleId);
      });
    }, 1100);
  }
}

export function withLazyModule<TModule, TComponent>(
  loader: RouteLoader<TModule>,
  selector: (module: TModule) => TComponent,
) {
  return loader().then((module) => ({ default: selector(module) }));
}
