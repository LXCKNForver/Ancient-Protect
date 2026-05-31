import { Suspense, lazy, memo } from "react";
import { createHashRouter, Outlet, useLocation, useNavigate } from "react-router";
import { Compass, Home, Map as MapIcon, ShieldAlert, User } from "lucide-react";
import { PageBackButton } from "./components/navigation/PageBackButton";
import { HomePage } from "./pages/HomePage";
import {
  loadAiAnsweredPageModule,
  loadAiInitPageModule,
  loadComplaintProgressPageModule,
  loadComplianceEntryPageModule,
  loadComplianceModuleQuizPageModule,
  loadComplianceModuleReportPageModule,
  loadContractsPageModule,
  loadLegalArticleDetailPageModule,
  loadLegalArticlesPageModule,
  loadLegalPageModule,
  loadMapDefaultPageModule,
  loadMapSelectedPageModule,
  loadMinePageModule,
  loadMyBuildingsPageModule,
  loadRightsPageModule,
  loadSubmitReportPageModule,
  warmPath,
  withLazyModule,
} from "./utils/routePreload";

const AiAnsweredPage = lazy(() =>
  withLazyModule(loadAiAnsweredPageModule, (module) => module.AiAnsweredPage),
);
const AiInitPage = lazy(() =>
  withLazyModule(loadAiInitPageModule, (module) => module.AiInitPage),
);
const ComplaintProgressPage = lazy(() =>
  withLazyModule(loadComplaintProgressPageModule, (module) => module.ComplaintProgressPage),
);
const ComplianceEntryPage = lazy(() =>
  withLazyModule(loadComplianceEntryPageModule, (module) => module.ComplianceEntryPage),
);
const ComplianceModuleQuizPage = lazy(() =>
  withLazyModule(loadComplianceModuleQuizPageModule, (module) => module.ComplianceModuleQuizPage),
);
const ComplianceModuleReportPage = lazy(() =>
  withLazyModule(loadComplianceModuleReportPageModule, (module) => module.ComplianceModuleReportPage),
);
const ContractsPage = lazy(() =>
  withLazyModule(loadContractsPageModule, (module) => module.ContractsPage),
);
const LegalArticleDetailPage = lazy(() =>
  withLazyModule(loadLegalArticleDetailPageModule, (module) => module.LegalArticleDetailPage),
);
const LegalArticlesPage = lazy(() =>
  withLazyModule(loadLegalArticlesPageModule, (module) => module.LegalArticlesPage),
);
const LegalPage = lazy(() =>
  withLazyModule(loadLegalPageModule, (module) => module.LegalPage),
);
const MapDefaultPage = lazy(() =>
  withLazyModule(loadMapDefaultPageModule, (module) => module.MapDefaultPage),
);
const MapSelectedPage = lazy(() =>
  withLazyModule(loadMapSelectedPageModule, (module) => module.MapSelectedPage),
);
const MinePage = lazy(() =>
  withLazyModule(loadMinePageModule, (module) => module.MinePage),
);
const MyBuildingsPage = lazy(() =>
  withLazyModule(loadMyBuildingsPageModule, (module) => module.MyBuildingsPage),
);
const RightsPage = lazy(() =>
  withLazyModule(loadRightsPageModule, (module) => module.RightsPage),
);
const SubmitReportPage = lazy(() =>
  withLazyModule(loadSubmitReportPageModule, (module) => module.SubmitReportPage),
);

const BOTTOM_NAV_TABS = [
  { path: "/home", label: "首页", icon: Home },
  { path: "/legal", label: "法护", icon: Compass },
  { path: "/map", label: "地图", icon: MapIcon },
  { path: "/rights", label: "维权", icon: ShieldAlert },
  { path: "/mine", label: "我的", icon: User },
];

function RouteFallbackCardSkeleton({ lines = 3 }) {
  return (
    <div className="rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8] p-4 shadow-sm">
      <div className="mb-3 h-4 w-28 rounded-full bg-[#E8ECEB]" />
      <div className="space-y-2">
        {Array.from({ length: lines }).map((_, index) => (
          <div
            key={index}
            className={`h-3 rounded-full bg-[#F0F2F1] ${index === lines - 1 ? "w-2/3" : "w-full"}`}
          />
        ))}
      </div>
    </div>
  );
}

function RouteFallback() {
  const location = useLocation();

  if (location.pathname.startsWith("/map")) {
    return (
      <div className="flex h-full min-h-0 flex-col bg-[#F7F3EA]">
        <div className="px-4 pb-3 pt-5">
          <div className="mb-4 h-7 w-28 rounded-full bg-[#E8ECEB]" />
          <div className="h-11 rounded-full border border-[#DDD6C8] bg-[#FFFDF8] shadow-sm" />
        </div>
        <div className="flex-1 px-4 pb-6 pt-2">
          <div className="mx-auto h-full max-h-[560px] rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8]" />
        </div>
      </div>
    );
  }

  if (location.pathname.startsWith("/legal/check/")) {
    return (
      <div className="flex h-full min-h-0 flex-col bg-[#F7F3EA]">
        <div className="px-4 pb-3 pt-4">
          <div className="mb-3 flex h-[52px] items-center">
            <div className="h-10 w-10 rounded-full bg-[#E8ECEB]" />
            <div className="mx-auto h-5 w-28 rounded-full bg-[#E8ECEB]" />
          </div>
          <div className="space-y-2">
            <div className="h-3 rounded-full bg-[#E8ECEB]" />
            <div className="h-3 w-4/5 rounded-full bg-[#F0F2F1]" />
          </div>
        </div>
        <div className="flex-1 px-4 pt-4">
          <RouteFallbackCardSkeleton lines={4} />
          <div className="mt-4 space-y-3">
            <div className="h-16 rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8]" />
            <div className="h-16 rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8]" />
            <div className="h-16 rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8]" />
          </div>
        </div>
      </div>
    );
  }

  if (location.pathname === "/legal/check") {
    return (
      <div className="flex min-h-full flex-col bg-[#F7F3EA] px-4 pb-8 pt-3">
        <RouteFallbackCardSkeleton lines={3} />
        <div className="mt-6 space-y-3">
          <div className="h-[108px] rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8]" />
          <div className="h-[108px] rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8]" />
          <div className="h-[108px] rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8]" />
        </div>
      </div>
    );
  }

  if (location.pathname.startsWith("/legal/articles")) {
    return (
      <div className="flex min-h-full flex-col bg-[#F7F3EA] px-4 pb-6 pt-3">
        <RouteFallbackCardSkeleton lines={3} />
        <div className="mt-6 space-y-3">
          <div className="h-[118px] rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8]" />
          <div className="h-[118px] rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8]" />
          <div className="h-[118px] rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8]" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-[240px] items-center justify-center bg-[#F9F6F0] px-4 text-[14px] text-[#6B746F]">
      正在加载页面...
    </div>
  );
}

function LazyRoute({ component: Component }) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Component />
    </Suspense>
  );
}

const BottomNav = memo(function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="absolute inset-x-0 bottom-0 z-30 flex h-[calc(80px+env(safe-area-inset-bottom))] w-full items-center justify-around rounded-t-[16px] border-t border-[#DDD6C8] bg-[#FFFDF8] px-2 pb-[calc(16px+env(safe-area-inset-bottom))] shadow-[0_-2px_10px_rgba(0,0,0,0.02)]">
      {BOTTOM_NAV_TABS.map((tab) => {
        const Icon = tab.icon;
        const isHomeTab = tab.path === "/home";
        const isActive =
          (isHomeTab && (location.pathname === "/" || location.pathname === "/home")) ||
          location.pathname === tab.path ||
          (tab.path !== "/home" &&
            location.pathname.startsWith(tab.path) &&
            ["/legal", "/map", "/rights", "/mine"].includes(tab.path));

        return (
          <button
            key={tab.path}
            type="button"
            onClick={() => navigate(tab.path)}
            onTouchStart={() => {
              void warmPath(tab.path);
            }}
            onPointerEnter={() => {
              void warmPath(tab.path);
            }}
            className="flex w-16 flex-col items-center justify-center"
          >
            <Icon size={24} className={isActive ? "mb-1 text-[#2F6F5E]" : "mb-1 text-[#6B746F]"} />
            <span className={`text-[11px] ${isActive ? "font-medium text-[#2F6F5E]" : "text-[#6B746F]"}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
});

export function TopNav({ title, fallbackTo, ariaLabel = "返回上一页", rightSlot = null }) {
  return (
    <div className="sticky top-0 z-40 flex h-[44px] shrink-0 items-center bg-[#F9F6F0] px-4">
      <div className="flex w-10 shrink-0 items-center">
        <PageBackButton fallbackTo={fallbackTo} ariaLabel={ariaLabel} className="-ml-2" />
      </div>
      <div className="min-w-0 flex-1 px-2 text-center text-[17px] font-medium">{title}</div>
      <div className="flex w-10 shrink-0 items-center justify-end">{rightSlot}</div>
    </div>
  );
}

function Layout() {
  const location = useLocation();
  const isMapRoute = location.pathname === "/map" || location.pathname.startsWith("/map/");
  const showBottomNav =
    ["/", "/home", "/legal", "/rights", "/mine"].includes(location.pathname) || isMapRoute;

  return (
    <div className="relative flex h-full min-h-0 w-full flex-col">
      <div className="sticky top-0 z-50 flex h-[44px] w-full shrink-0 items-center justify-between bg-[#F9F6F0] px-6 text-[14px] font-medium">
        <span>09:41</span>
        <div className="flex space-x-1">
          <div className="h-3 w-4 rounded-sm bg-black" />
          <div className="h-3 w-4 rounded-sm bg-black" />
          <div className="h-3 w-5 rounded-sm bg-black" />
        </div>
      </div>

      <div
        className={`min-h-0 flex-1 ${
          isMapRoute ? "overflow-hidden" : "overflow-y-auto"
        } ${showBottomNav && !isMapRoute ? "pb-[calc(80px+env(safe-area-inset-bottom))]" : ""}`}
      >
        <Outlet />
      </div>

      {showBottomNav ? <BottomNav /> : null}
    </div>
  );
}

export const router = createHashRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "home", element: <HomePage /> },
      { path: "legal", element: <LazyRoute component={LegalPage} /> },
      { path: "legal/ai-init", element: <LazyRoute component={AiInitPage} /> },
      { path: "legal/ai-answered", element: <LazyRoute component={AiAnsweredPage} /> },
      { path: "legal/check", element: <LazyRoute component={ComplianceEntryPage} /> },
      { path: "legal/check/:moduleId", element: <LazyRoute component={ComplianceModuleQuizPage} /> },
      { path: "legal/report/:moduleId", element: <LazyRoute component={ComplianceModuleReportPage} /> },
      { path: "legal/contracts", element: <LazyRoute component={ContractsPage} /> },
      { path: "legal/articles", element: <LazyRoute component={LegalArticlesPage} /> },
      { path: "legal/articles/:articleId", element: <LazyRoute component={LegalArticleDetailPage} /> },
      { path: "map", element: <LazyRoute component={MapDefaultPage} /> },
      { path: "map/selected", element: <LazyRoute component={MapSelectedPage} /> },
      { path: "map/selected/:siteId", element: <LazyRoute component={MapSelectedPage} /> },
      { path: "rights", element: <LazyRoute component={RightsPage} /> },
      { path: "rights/report", element: <LazyRoute component={SubmitReportPage} /> },
      { path: "rights/progress", element: <LazyRoute component={ComplaintProgressPage} /> },
      { path: "mine", element: <LazyRoute component={MinePage} /> },
      { path: "mine/buildings", element: <LazyRoute component={MyBuildingsPage} /> },
    ],
  },
]);
