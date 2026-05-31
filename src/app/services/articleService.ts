import { articleSummaries } from "../data/articles/articleSummaries";
import type { Article, ArticleSummary } from "../types/article";
import { sortArticlesByPublishedAtDesc } from "../utils/articleUtils";

const sortedArticleSummaries = sortArticlesByPublishedAtDesc(articleSummaries);
const articleSummaryMap = new Map(sortedArticleSummaries.map((article) => [article.id, article]));
const latestArticlePromiseMap = new Map<number, Promise<ArticleSummary[]>>();
const articleDetailPromiseMap = new Map<string, Promise<Article | null>>();

let articlesPromise: Promise<ArticleSummary[]> | null = null;
let articleDetailsModulePromise: Promise<Article[]> | null = null;

function cloneArticleSummary(article: ArticleSummary): ArticleSummary {
  return { ...article };
}

function cloneArticle(article: Article): Article {
  return {
    ...article,
    content: article.content.map((section) => ({
      ...section,
      paragraphs: [...section.paragraphs],
    })),
  };
}

async function loadArticleDetailsModule() {
  if (!articleDetailsModulePromise) {
    articleDetailsModulePromise = import("../data/articles/mockArticles").then(
      (module) => module.mockArticles,
    );
  }

  return articleDetailsModulePromise;
}

export async function getArticles(): Promise<ArticleSummary[]> {
  // TODO 后端对接：未来替换为 GET /api/articles
  if (!articlesPromise) {
    articlesPromise = Promise.resolve(sortedArticleSummaries.map(cloneArticleSummary));
  }

  return articlesPromise;
}

export async function getLatestArticles(limit = 2): Promise<ArticleSummary[]> {
  // TODO 后端对接：未来替换为 GET /api/articles?sort=publishedAt_desc&limit=2
  const safeLimit = Math.max(0, limit);
  const cachedPromise = latestArticlePromiseMap.get(safeLimit);

  if (cachedPromise) {
    return cachedPromise;
  }

  const nextPromise = getArticles().then((articles) => articles.slice(0, safeLimit));
  latestArticlePromiseMap.set(safeLimit, nextPromise);
  return nextPromise;
}

export async function getArticleById(articleId: string): Promise<Article | null> {
  // TODO 后端对接：未来替换为 GET /api/articles/:articleId
  if (!articleSummaryMap.has(articleId)) {
    return Promise.resolve(null);
  }

  const cachedPromise = articleDetailPromiseMap.get(articleId);

  if (cachedPromise) {
    return cachedPromise;
  }

  const nextPromise = loadArticleDetailsModule().then((articles) => {
    const article = articles.find((item) => item.id === articleId);
    return article ? cloneArticle(article) : null;
  });

  articleDetailPromiseMap.set(articleId, nextPromise);
  return nextPromise;
}

export async function getArticlesByCategory(category: string): Promise<ArticleSummary[]> {
  // TODO 后端对接：未来替换为 GET /api/articles?category=xxx
  const articles = await getArticles();
  return articles.filter((article) => article.category === category);
}

export async function prefetchArticles() {
  await getArticles();
}

export async function prefetchLatestArticles(limit = 2) {
  await getLatestArticles(limit);
}

export async function prefetchArticleDetail(articleId: string) {
  await getArticleById(articleId);
}
