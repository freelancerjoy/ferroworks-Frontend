import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useCms } from "../cms/CmsContext";
import { DEFAULT_LOCALE, getCanonicalPathname, localizePath, normalizePathname } from "../i18n/i18n.js";
import { getActiveLocales } from "../i18n/content-localization.js";
import { resolveMediaUrl } from "../utils/media.js";

function guessFaviconMime(url) {
  const lower = url.toLowerCase().split("?")[0];
  if (lower.endsWith(".svg")) return "image/svg+xml";
  if (lower.endsWith(".ico")) return "image/x-icon";
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  if (lower.endsWith(".webp")) return "image/webp";
  return "image/x-icon";
}

function absoluteUrl(value, origin) {
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  return `${origin}${value.startsWith("/") ? value : `/${value}`}`;
}

function applyFavicon(faviconUrl) {
  const links = Array.from(document.head.querySelectorAll('link[rel~="icon"]'));
  if (!faviconUrl) return;
  const resolved = resolveMediaUrl(faviconUrl);
  if (!resolved) return;
  let link = links[0];
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "icon");
    document.head.appendChild(link);
  }
  link.setAttribute("type", guessFaviconMime(resolved));
  link.setAttribute("href", resolved);
  links.slice(1).forEach((extra) => extra.remove());
}

function upsertMeta(name, value, property = false) {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let element = document.head.querySelector(selector);
  if (!value) {
    element?.remove();
    return;
  }
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(property ? "property" : "name", name);
    document.head.appendChild(element);
  }
  element.setAttribute("content", value);
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function upsertAlternate(locale, href) {
  const selector = `link[rel="alternate"][hreflang="${locale}"]`;
  let link = document.head.querySelector(selector);
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "alternate");
    link.setAttribute("hreflang", locale);
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function syncAlternateLinks(activeLocales, origin, canonicalPath) {
  const allowed = new Set([...activeLocales, "x-default"]);
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => {
    if (!allowed.has(link.getAttribute("hreflang"))) link.remove();
  });
  activeLocales.forEach((locale) => upsertAlternate(locale, `${origin}${localizePath(canonicalPath, locale)}`));
  upsertAlternate("x-default", `${origin}${localizePath(canonicalPath, DEFAULT_LOCALE)}`);
}

function syncStructuredData(items) {
  document.head.querySelectorAll("script[data-fw-seo]").forEach((script) => script.remove());
  items.filter(Boolean).forEach((item) => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.fwSeo = "true";
    script.textContent = JSON.stringify(item).replace(/</g, "\\u003c");
    document.head.appendChild(script);
  });
}

function findSeoOverride(cms, path) {
  const normalized = normalizePathname(path);
  return (cms.seoSettings?.pages || []).find((item) => normalizePathname(item.path || "/") === normalized) || {};
}

function getPageContent(cms, canonicalPath, actualPath, site) {
  const pageConfig = (cms.pages || []).find((item) => [actualPath, canonicalPath, localizePath(canonicalPath, DEFAULT_LOCALE)].includes(normalizePathname(item.path || "/")));
  let title = pageConfig?.metaTitle || site.metaTitle || site.naam || "FerroWorks";
  let description = pageConfig?.metaDescription || site.metaDesc || "";
  let image = "";
  let schemaType = "WebPage";
  let ogType = "website";

  if (canonicalPath === "/over-ons") {
    title = pageConfig?.metaTitle || `Over Ons | ${site.naam || "FerroWorks"}`;
    description = pageConfig?.metaDescription || cms.overOns?.verhaal?.tekst1 || description;
    schemaType = "AboutPage";
  } else if (canonicalPath === "/diensten") {
    title = pageConfig?.metaTitle || `Diensten | ${site.naam || "FerroWorks"}`;
  } else if (canonicalPath.startsWith("/diensten/")) {
    const slug = canonicalPath.split("/").pop();
    const service = (cms.diensten || []).find((item) => item.id === slug);
    title = service?.seoTitle || `${service?.title || "Dienst"} | ${site.naam || "FerroWorks"}`;
    description = service?.seoDescription || service?.excerpt || description;
    image = service?.image || "";
    schemaType = "Service";
  } else if (canonicalPath === "/sectoren") {
    title = pageConfig?.metaTitle || `Sectoren | ${site.naam || "FerroWorks"}`;
  } else if (canonicalPath === "/blog") {
    title = pageConfig?.metaTitle || `Blog | ${site.naam || "FerroWorks"}`;
  } else if (canonicalPath.startsWith("/blog/")) {
    const slug = canonicalPath.split("/").pop();
    const post = (cms.blog || []).find((item) => item.slug === slug || String(item.id) === slug);
    title = post?.seoTitle || `${post?.title || "Artikel"} | ${site.naam || "FerroWorks"}`;
    description = post?.seoDescription || post?.excerpt || description;
    image = post?.image || "";
    schemaType = "Article";
    ogType = "article";
  } else if (canonicalPath === "/contact") {
    title = pageConfig?.metaTitle || `Contact | ${site.naam || "FerroWorks"}`;
    description = pageConfig?.metaDescription || cms.contact?.hero?.subtitle || description;
    schemaType = "ContactPage";
  }

  return { title, description, image, schemaType, ogType, indexed: pageConfig?.isIndexed !== false };
}

export default function RouteSeo() {
  const { cms } = useCms();
  const location = useLocation();
  const path = normalizePathname(location.pathname);

  useEffect(() => {
    const origin = window.location.origin;
    const canonicalPath = getCanonicalPathname(path);
    const site = cms.site || {};
    const website = cms.websiteSettings || {};
    const global = cms.seoSettings?.global || {};
    const override = findSeoOverride(cms, path);
    const fallback = getPageContent(cms, canonicalPath, path, site);
    const automaticTitle = global.titleSeparator && global.titleSeparator !== "|"
      ? fallback.title.replace(/\s\|\s(?=[^|]+$)/, ` ${global.titleSeparator} `)
      : fallback.title;
    const title = override.metaTitle || automaticTitle;
    const description = override.metaDescription || fallback.description;
    const canonical = absoluteUrl(override.canonicalUrl || path, origin);
    const ogImage = absoluteUrl(resolveMediaUrl(override.ogImage || fallback.image || global.defaultOgImage || website.defaultOgImage || ""), origin);
    const shouldIndex = override.robotsIndex ?? fallback.indexed;
    const robots = `${shouldIndex === false ? "noindex" : "index"}, ${override.robotsFollow === false ? "nofollow" : "follow"}`;
    const schemaType = override.schemaType || fallback.schemaType;
    const socialTitle = override.ogTitle || title;
    const socialDescription = override.ogDescription || description;
    const organizationName = global.organizationName || site.naam || "FerroWorks";
    const siteUrl = site.website?.startsWith("http") ? site.website : origin;
    const structuredData = [];

    if (path === "/") {
      structuredData.push({
        "@context": "https://schema.org",
        "@type": global.organizationType || "Organization",
        name: organizationName,
        url: siteUrl,
        logo: absoluteUrl(resolveMediaUrl(global.organizationLogo || website.logoImage || ""), origin) || undefined,
        email: site.email || undefined,
        telephone: site.tel || undefined,
        address: site.adres || undefined,
        sameAs: [site.linkedin, site.instagram, site.facebook].filter(Boolean),
      });
      structuredData.push({ "@context": "https://schema.org", "@type": "WebSite", name: organizationName, url: siteUrl });
    }

    if (schemaType && schemaType !== "None") {
      const pageSchema = {
        "@context": "https://schema.org",
        "@type": schemaType,
        name: title,
        headline: schemaType === "Article" ? title : undefined,
        description,
        url: canonical,
        image: ogImage || undefined,
        provider: schemaType === "Service" ? { "@type": global.organizationType || "Organization", name: organizationName } : undefined,
        publisher: schemaType === "Article" ? { "@type": "Organization", name: organizationName } : undefined,
      };
      structuredData.push(pageSchema);
    }

    if (path !== "/") {
      structuredData.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: origin },
          { "@type": "ListItem", position: 2, name: title, item: canonical },
        ],
      });
    }

    document.title = title;
    upsertMeta("description", description);
    upsertMeta("keywords", override.focusKeyword || "");
    upsertMeta("robots", robots);
    upsertMeta("google-site-verification", global.googleVerification || "");
    upsertMeta("msvalidate.01", global.bingVerification || "");
    upsertMeta("og:title", socialTitle, true);
    upsertMeta("og:description", socialDescription, true);
    upsertMeta("og:type", fallback.ogType, true);
    upsertMeta("og:url", canonical, true);
    upsertMeta("og:image", ogImage, true);
    upsertMeta("og:site_name", organizationName, true);
    upsertMeta("twitter:card", ogImage ? "summary_large_image" : "summary");
    upsertMeta("twitter:title", socialTitle);
    upsertMeta("twitter:description", socialDescription);
    upsertMeta("twitter:image", ogImage);
    upsertMeta("twitter:site", global.twitterUsername || "");
    upsertCanonical(canonical);
    syncAlternateLinks(getActiveLocales(website), origin, canonicalPath);
    syncStructuredData(structuredData);
    applyFavicon(website.faviconImage || "");

    if (website.googleAnalyticsId && typeof window.gtag === "function") {
      window.gtag("config", website.googleAnalyticsId, { page_path: path, page_location: `${origin}${path}` });
    }
    if (website.metaPixelId && typeof window.fbq === "function") window.fbq("track", "PageView");
  }, [cms, path]);

  return null;
}
