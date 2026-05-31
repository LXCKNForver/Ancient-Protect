import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import {
  AlertTriangle,
  FileCheck2,
  FileText,
  Map,
  MessageSquare,
  Shield,
  User,
} from "lucide-react";
import homeHeroImage from "../../public/Homepage-optimized.jpg";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { getLatestArticles } from "../services/articleService";
import { scheduleHomePageWarmup, warmPath } from "../utils/routePreload";

const HomeSecondarySections = lazy(() =>
  import("../components/home/HomeSecondarySections").then((module) => ({
    default: module.HomeSecondarySections,
  })),
);

const PRIMARY_ENTRIES = [
  {
    label: "法护古建",
    path: "/legal",
    icon: Shield,
    iconClassName: "bg-[#2F6F5E]/10 text-[#2F6F5E]",
    activeClassName: "group-active:bg-[#2F6F5E]/20",
  },
  {
    label: "监督维权",
    path: "/rights",
    icon: AlertTriangle,
    iconClassName: "bg-[#B4473D]/10 text-[#B4473D]",
    activeClassName: "group-active:bg-[#B4473D]/20",
  },
  {
    label: "文保地图",
    path: "/map",
    icon: Map,
    iconClassName: "bg-[#8A9A5B]/15 text-[#8A9A5B]",
    activeClassName: "group-active:bg-[#8A9A5B]/25",
  },
  {
    label: "我的古建",
    path: "/mine/buildings",
    icon: User,
    iconClassName: "bg-[#2F6F5E]/10 text-[#2F6F5E]",
    activeClassName: "group-active:bg-[#2F6F5E]/20",
  },
];

const HOT_SERVICES = [
  {
    title: "AI 法律问答",
    description: "全天候智能答疑，快速梳理常见问题",
    path: "/legal/ai-init",
    icon: MessageSquare,
  },
  {
    title: "合规自检",
    description: "面向修缮、经营与流转场景的风险排查",
    path: "/legal/check",
    icon: FileCheck2,
  },
  {
    title: "合同模板",
    description: "规范协议模板集中查看与下载",
    path: "/legal/contracts",
    icon: FileText,
  },
  {
    title: "文保地图",
    description: "查看古建点位、保护范围和基础信息",
    path: "/map",
    icon: Map,
  },
];

function SecondarySectionFallback() {
  return (
    <div className="mt-6 px-4">
      <div className="h-36 rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8] shadow-sm" />
    </div>
  );
}

export function HomePage() {
  const navigate = useNavigate();
  const [featuredArticles, setFeaturedArticles] = useState([]);
  const [showDeferredSections, setShowDeferredSections] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadFeaturedArticles() {
      const latestArticles = await getLatestArticles(2);

      if (!active) {
        return;
      }

      setFeaturedArticles(latestArticles);
    }

    loadFeaturedArticles();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setShowDeferredSections(true);
      scheduleHomePageWarmup();
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    if (!featuredArticles.length) {
      return;
    }

    scheduleHomePageWarmup(featuredArticles.map((article) => article.id));
  }, [featuredArticles]);

  const createNavigateHandler = useCallback(
    (path) => () => {
      navigate(path);
    },
    [navigate],
  );

  const createWarmHandler = useCallback(
    (path) => () => {
      void warmPath(path);
    },
    [],
  );

  const primaryEntryActions = useMemo(
    () =>
      PRIMARY_ENTRIES.map((item) => ({
        ...item,
        onNavigate: createNavigateHandler(item.path),
        onWarm: createWarmHandler(item.path),
      })),
    [createNavigateHandler, createWarmHandler],
  );

  const hotServiceActions = useMemo(
    () =>
      HOT_SERVICES.map((item) => ({
        ...item,
        onNavigate: createNavigateHandler(item.path),
        onWarm: createWarmHandler(item.path),
      })),
    [createNavigateHandler, createWarmHandler],
  );

  return (
    <div className="flex min-h-full flex-col bg-[#F9F6F0] pb-6">
      <div className="relative h-[280px] shrink-0 overflow-hidden rounded-b-[24px] shadow-sm">
        <ImageWithFallback
          src={homeHeroImage}
          alt="古村落风貌"
          priority
          width={960}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1F2523]/85 via-[#1F2523]/35 to-transparent" />

        <div className="absolute bottom-8 left-5 right-5 text-white">
          <h1 className="mb-1 text-[28px] font-semibold tracking-wide">古村法治服务大厅</h1>
          <p className="text-[14px] font-light text-white/90">
            古建保护、法律咨询、监督维权，一站式掌上办理
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-4 px-4">
        <div className="grid grid-cols-4 gap-4 rounded-[16px] border border-[#DDD6C8] bg-[#FFFDF8] p-4 shadow-[0_4px_18px_rgba(31,37,35,0.05)]">
          {primaryEntryActions.map(
            ({ label, path, icon: Icon, iconClassName, activeClassName, onNavigate, onWarm }) => (
              <button
                key={path}
                type="button"
                onClick={onNavigate}
                onTouchStart={onWarm}
                onPointerEnter={onWarm}
                className="group flex flex-col items-center gap-2"
              >
                <div
                  className={`flex h-[48px] w-[48px] items-center justify-center rounded-full transition-colors ${iconClassName} ${activeClassName}`}
                >
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <span className="text-[12px] font-medium text-[#1F2523]">{label}</span>
              </button>
            ),
          )}
        </div>
      </div>

      <div className="mt-6 px-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-[16px] font-medium text-[#1F2523]">
            <span className="inline-block h-4 w-1 rounded-full bg-[#2F6F5E]" />
            热门服务
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {hotServiceActions.map(({ title, description, path, icon: Icon, onNavigate, onWarm }) => (
            <button
              key={path}
              type="button"
              onClick={onNavigate}
              onTouchStart={onWarm}
              onPointerEnter={onWarm}
              className="flex items-start gap-3 rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8] p-3 transition active:bg-[#F0F2F1]"
            >
              <div className="shrink-0 rounded-lg bg-[#2F6F5E]/10 p-2 text-[#2F6F5E]">
                <Icon size={20} />
              </div>
              <div className="text-left">
                <h3 className="text-[14px] font-medium text-[#1F2523]">{title}</h3>
                <p className="mt-0.5 text-[11px] leading-snug text-[#6B746F]">{description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {showDeferredSections ? (
        <Suspense fallback={<SecondarySectionFallback />}>
          <HomeSecondarySections
            featuredArticles={featuredArticles}
            onArticleClick={(article) => navigate(`/legal/articles/${article.id}`)}
            onViewAllArticles={() => navigate("/legal/articles")}
          />
        </Suspense>
      ) : (
        <SecondarySectionFallback />
      )}
    </div>
  );
}
