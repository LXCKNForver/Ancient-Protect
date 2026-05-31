import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
import { ArticleMeta } from "../components/article/ArticleMeta";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { TopNav } from "../routes";
import { getArticleById } from "../services/articleService";
import type { ArticleDetail } from "../types/article";

export function LegalArticleDetailPage() {
  const navigate = useNavigate();
  const params = useParams();
  const articleId = params.articleId ?? "";
  const [article, setArticle] = useState<ArticleDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadArticle() {
      const nextArticle = await getArticleById(articleId);

      if (!active) {
        return;
      }

      setArticle(nextArticle);
      setLoading(false);
    }

    loadArticle();

    return () => {
      active = false;
    };
  }, [articleId]);

  return (
    <div className="flex min-h-full flex-col bg-[#F7F3EA]">
      <TopNav title="法律科普" />

      <main className="flex-1 px-4 pb-6 pt-3">
        {loading ? (
          <div className="rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8] px-4 py-10 text-center text-[14px] text-[#6B746F] shadow-sm">
            正在加载文章内容...
          </div>
        ) : !article ? (
          <section className="rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] p-5 text-center shadow-sm">
            <h1 className="text-[20px] font-medium text-[#1F2523]">未找到对应文章</h1>
            <p className="mt-3 text-[14px] leading-relaxed text-[#6B746F]">
              这篇普法文章可能已下线或链接有误，请返回列表重新查看。
            </p>
            <button
              type="button"
              onClick={() => navigate("/legal/articles")}
              className="mt-5 h-12 w-full rounded-[8px] bg-[#2F6F5E] text-[15px] font-medium text-white active:bg-[#2F6F5E]/90"
            >
              返回法律科普
            </button>
          </section>
        ) : (
          <article className="space-y-4">
            <section className="rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] p-5 shadow-sm">
              <h1 className="text-[24px] font-semibold leading-snug text-[#1F2523]">{article.title}</h1>
              <div className="mt-3">
                <ArticleMeta
                  category={article.category}
                  publishedAt={article.publishedAt}
                  readMinutes={article.readMinutes}
                />
              </div>
              {article.author ? (
                <p className="mt-2 text-[12px] text-[#6B746F]">作者：{article.author}</p>
              ) : null}
            </section>

            <div className="overflow-hidden rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8] shadow-sm">
              <ImageWithFallback
                src={article.coverImage}
                alt={article.title}
                priority
                width={960}
                height={640}
                className="h-[220px] w-full object-cover"
              />
            </div>

            <section className="rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] p-5 shadow-sm">
              <div className="space-y-5">
                {article.content.map((section, index) => (
                  <div key={`${article.id}-${index}`} className="space-y-3">
                    {section.heading ? (
                      <h2 className="text-[17px] font-medium text-[#1F2523]">{section.heading}</h2>
                    ) : null}
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-[14px] leading-[1.9] text-[#1F2523]">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </section>

            <button
              type="button"
              onClick={() => navigate("/legal/articles")}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] text-[15px] font-medium text-[#1F2523] shadow-sm active:bg-[#F0F2F1]"
            >
              <ArrowLeft size={18} />
              返回法律科普
            </button>
          </article>
        )}
      </main>
    </div>
  );
}
