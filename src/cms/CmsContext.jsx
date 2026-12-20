import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { isLocalizationEnabled, localizeCmsContent } from "../i18n/content-localization.js";
import { api } from "../api/client";
import { useLanguage } from "../i18n/LanguageContext";
import { DEFAULT_CMS } from "./defaultContent";
import { resolveCmsMedia } from "../utils/media";

export const CmsContext = createContext(null);
const CMS_CACHE_KEY = "ferroworks_cms_cache_v2";

function getInitialCms(initialCms) {
  if (initialCms) return resolveCmsMedia(initialCms);
  if (typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem(CMS_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && typeof parsed === "object" && Object.keys(parsed).length > 0) {
          return resolveCmsMedia(parsed);
        }
      }
    } catch (_) {}
  }
  return null;
}

function fillNewContentSections(data) {
  if (!data || typeof data !== "object") return data;
  const existingPosts = Array.isArray(data.blog) ? data.blog : [];
  const knownSlugs = new Set(existingPosts.map(post => post.slug));
  return {
    ...data,
    productPages: Array.isArray(data.productPages) ? data.productPages : DEFAULT_CMS.productPages,
    blog: [...existingPosts.map(post => {
      const fallback = DEFAULT_CMS.blog.find(item => item.slug === post.slug);
      return fallback ? { ...fallback, ...post, isPublished: post.status === "Gepubliceerd" && post.isPublished !== false, image: post.image || fallback.image, photo2: post.photo2 || fallback.photo2, imageAlt: post.imageAlt || fallback.imageAlt } : post;
    }), ...DEFAULT_CMS.blog.filter(post => !knownSlugs.has(post.slug))],
  };
}

export function CmsProvider({ children, initialCms = null }) {
  const { language } = useLanguage();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");
  const [rawCms, setRawCms] = useState(() => fillNewContentSections(getInitialCms(initialCms)));
  const [loading, setLoading] = useState(!initialCms && !getInitialCms(initialCms));
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  const pendingRefresh = useRef(null);
  const refreshCms = async () => {
    pendingRefresh.current?.abort();
    const controller = new AbortController();
    pendingRefresh.current = controller;
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    try {
      const data = await api.getCms({ signal: controller.signal });
      if (pendingRefresh.current !== controller) return;
      if (data && typeof data === "object") {
        const resolved = resolveCmsMedia(fillNewContentSections(data));
        setRawCms(resolved);
        setReady(true);
        if (typeof window !== "undefined") {
          try {
            localStorage.setItem(CMS_CACHE_KEY, JSON.stringify(data));
          } catch (_) {}
        }
      } else {
        setRawCms(resolveCmsMedia(DEFAULT_CMS));
      }
      setError("");
    } catch (err) {
      if (pendingRefresh.current !== controller) return;
      setRawCms((prev) => prev || resolveCmsMedia(DEFAULT_CMS));
      setError(err.name === "AbortError" ? "Server niet bereikbaar." : (err.message || "Kon CMS data niet laden."));
    } finally {
      clearTimeout(timeoutId);
      if (pendingRefresh.current === controller) setLoading(false);
    }
  };

  useEffect(() => {
    refreshCms();
    return () => {
      pendingRefresh.current?.abort();
      pendingRefresh.current = null;
    };
  }, [initialCms]);

  const updateCms = async (key, value) => {
    try {
      await api.updateSection(key, value);
      setRawCms((prev) => {
        const next = resolveCmsMedia({ ...prev, [key]: value });
        if (typeof window !== "undefined") {
          try {
            localStorage.setItem(CMS_CACHE_KEY, JSON.stringify(next));
          } catch (_) {}
        }
        return next;
      });
      setError("");
      return true;
    } catch (err) {
      setError(err.message || "Opslaan mislukt.");
      return false;
    }
  };

  const resetCms = async () => {
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem(CMS_CACHE_KEY);
      } catch (_) {}
    }
    setLoading(true);
    await refreshCms();
  };

  const cms = useMemo(() => {
    if (!rawCms) return {};

    if (isAdminRoute) {
      return rawCms;
    }

    if (!isLocalizationEnabled(rawCms.websiteSettings || {})) {
      return rawCms;
    }

    return localizeCmsContent(rawCms, language);
  }, [isAdminRoute, language, rawCms]);

  const value = useMemo(
    () => ({ cms, rawCms, updateCms, resetCms, refreshCms, loading, ready, error }),
    [cms, rawCms, loading, ready, error],
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCms() {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error("useCms must be used inside <CmsProvider>");
  return ctx;
}
