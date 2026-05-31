function getTimestamp(publishedAt: string) {
  return new Date(publishedAt).getTime();
}

function buildDateParts(date: Date) {
  const formatter = new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  return formatter.formatToParts(date).reduce<Record<string, string>>((parts, part) => {
    if (part.type !== "literal") {
      parts[part.type] = part.value;
    }

    return parts;
  }, {});
}

export function sortArticlesByPublishedAtDesc<T extends { publishedAt: string }>(articles: T[]) {
  return [...articles].sort((left, right) => getTimestamp(right.publishedAt) - getTimestamp(left.publishedAt));
}

export function formatArticleDate(publishedAt: string) {
  const date = new Date(publishedAt);

  if (Number.isNaN(date.getTime())) {
    return publishedAt;
  }

  const parts = buildDateParts(date);
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function formatArticleRelativeDate(publishedAt: string, now = new Date()) {
  const date = new Date(publishedAt);

  if (Number.isNaN(date.getTime())) {
    return publishedAt;
  }

  const diffMs = now.getTime() - date.getTime();

  if (diffMs <= 0) {
    return "刚刚";
  }

  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diffMs < hour) {
    const minutes = Math.max(1, Math.floor(diffMs / minute));
    return `${minutes}分钟前`;
  }

  if (diffMs < day) {
    const hours = Math.max(1, Math.floor(diffMs / hour));
    return `${hours}小时前`;
  }

  if (diffMs < 7 * day) {
    const days = Math.max(1, Math.floor(diffMs / day));
    return `${days}天前`;
  }

  return formatArticleDate(publishedAt);
}
