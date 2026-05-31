import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { BookOpen } from "lucide-react";
import { ArticleList } from "../components/article/ArticleList";
import { TopNav } from "../routes";
import { getArticles } from "../services/articleService";
import type { ArticleSummary } from "../types/article";
import { preloadArticleDetail } from "../utils/routePreload";

function ArticleListSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8] p-3 shadow-sm"
        >
          <div className="flex gap-3">
            <div className="h-[84px] w-[104px] shrink-0 rounded-[10px] bg-[#E8ECEB]" />
            <div className="flex min-w-0 flex-1 flex-col justify-between">
              <div className="space-y-2">
                <div className="h-4 w-11/12 rounded-full bg-[#E8ECEB]" />
                <div className="h-4 w-3/4 rounded-full bg-[#F0F2F1]" />
              </div>
              <div className="space-y-2">
                <div className="h-3 rounded-full bg-[#F0F2F1]" />
                <div className="h-3 w-2/3 rounded-full bg-[#E8ECEB]" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function LegalArticlesPage() {
  const navigate = useNavigate();
  const [articles, setArticles] = useState<ArticleSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadArticles() {
      const nextArticles = await getArticles();

      if (!active) {
        return;
      }

      setArticles(nextArticles);
      setLoading(false);
    }

    loadArticles();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!articles.length) {
      return;
    }

    const timer = window.setTimeout(() => {
      articles.slice(0, 2).forEach((article) => {
        void preloadArticleDetail(article.id);
      });
    }, 260);

    return () => window.clearTimeout(timer);
  }, [articles]);

  return (
    <div className="flex min-h-full flex-col bg-[#F7F3EA]">
      <TopNav title="法律科普" />

      <main className="flex-1 px-4 pb-6 pt-3">
        <section className="rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] p-5 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[8px] bg-[#2F6F5E]/10 text-[#2F6F5E]">
            <BookOpen size={24} strokeWidth={1.6} />
          </div>
          <h1 className="text-[24px] font-semibold leading-snug text-[#1F2523]">法律科普</h1>
          <p className="mt-3 text-[14px] leading-[1.8] text-[#6B746F]">
            按发布时间查看古建保护、宅基地、经营合规等普法内容，列表已按最新发布时间排序。
          </p>
        </section>

        <section className="mt-6">
          <h2 className="mb-3 flex items-center gap-2 text-[17px] font-medium text-[#1F2523]">
            <span className="inline-block h-4 w-1 rounded-full bg-[#2F6F5E]" />
            最新文章
          </h2>

          {loading ? (
            <ArticleListSkeleton />
          ) : (
            <ArticleList
              articles={articles}
              onArticleClick={(article) => navigate(`/legal/articles/${article.id}`)}
            />
          )}
        </section>
      </main>
    </div>
  );
}
