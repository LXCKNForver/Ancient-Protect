import { useCallback, useMemo } from "react";
import { useLocation, useNavigate } from "react-router";

export const HOME_FALLBACK_ROUTE = "/home";

function getPrimaryFallback(pathname: string) {
  if (
    pathname === "/legal/check" ||
    pathname.startsWith("/legal/check/") ||
    pathname.startsWith("/legal/report/")
  ) {
    return "/legal/check";
  }

  if (pathname.startsWith("/map/")) {
    return "/map";
  }

  if (pathname.startsWith("/legal/articles/")) {
    return "/legal/articles";
  }

  if (pathname === "/legal/articles" || pathname.startsWith("/legal/contracts") || pathname.startsWith("/legal/ai-")) {
    return "/legal";
  }

  if (pathname.startsWith("/rights/")) {
    return "/rights";
  }

  if (pathname.startsWith("/mine/")) {
    return "/mine";
  }

  return HOME_FALLBACK_ROUTE;
}

function getSafeFallback(pathname: string, fallbackTo?: string) {
  const resolvedFallback = fallbackTo ?? getPrimaryFallback(pathname);

  if (resolvedFallback !== pathname) {
    return resolvedFallback;
  }

  if (pathname === "/legal/check" || pathname === "/legal/articles") {
    return "/legal";
  }

  if (pathname === "/rights") {
    return "/rights";
  }

  if (pathname === "/mine") {
    return "/mine";
  }

  return HOME_FALLBACK_ROUTE;
}

export function hasBackHistory() {
  if (typeof window === "undefined") {
    return false;
  }

  const historyIndex = window.history.state?.idx;

  if (typeof historyIndex === "number") {
    return historyIndex > 0;
  }

  return window.history.length > 1;
}

export function resolveBackFallback(pathname: string, fallbackTo?: string) {
  return getSafeFallback(pathname, fallbackTo);
}

export function useBackNavigation(fallbackTo?: string) {
  const navigate = useNavigate();
  const location = useLocation();
  const resolvedFallback = useMemo(
    () => resolveBackFallback(location.pathname, fallbackTo),
    [fallbackTo, location.pathname],
  );

  const goBack = useCallback(() => {
    if (hasBackHistory()) {
      navigate(-1);
      return;
    }

    navigate(resolvedFallback, { replace: true });
  }, [navigate, resolvedFallback]);

  return {
    canGoBack: hasBackHistory(),
    fallbackTo: resolvedFallback,
    goBack,
  };
}
