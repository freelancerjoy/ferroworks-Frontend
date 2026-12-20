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

function absoluteSiteUrl(value, origin) {
  const trimmed = String(value || "").trim();
  if (!trimmed) return origin;
  return (/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`).replace(/\/+$/, "");
}

function normalizeSameAs(value) {
  if (!value) return "";
  return /^https?:\/\//i.test(value) ? value : `https://${String(value).replace(/^\/+/, "")}`;
}

function buildAddressSchema(address) {
  const value = String(address || "").trim();
  if (!value) return undefined;
  const [streetAddress, ...rest] = value.split(",").map((item) => item.trim()).filter(Boolean);
  const localityText = rest.join(", ");
  const postalMatch = localityText.match(/\b(\d{4}\s?[A-Z]{2})\b/i);
  const addressLocality = localityText.replace(/\b\d{4}\s?[A-Z]{2}\b/i, "").trim() || localityText || undefined;
  return {
    "@type": "PostalAddress",
    streetAddress,
    postalCode: postalMatch?.[1]?.toUpperCase(),
    addressLocality,
    addressCountry: "NL",
  };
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
  const productPage = (cms.productPages || []).find((item) => item.path === canonicalPath);
  if (productPage) return {
    title: productPage.seoTitle || `${productPage.title} | ${site.naam || "FerroWorks"}`,
    description: productPage.seoDescription || productPage.intro || "",
    image: productPage.image || "",
    schemaType: canonicalPath.startsWith("/diensten/") ? "Service" : "WebPage",
    ogType: "website",
    indexed: productPage.status === "Gepubliceerd" && Boolean(productPage.image),
  };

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
  } else if (canonicalPath === "/kwaliteit") {
    title = pageConfig?.metaTitle || `Kwaliteit & certificering | ${site.naam || "FerroWorks"}`;
    description = pageConfig?.metaDescription || "Staalwerk dat aantoonbaar klopt. Lees over onze kwaliteitscontrole en certificering.";
  } else if (canonicalPath === "/sectoren") {
    title = pageConfig?.metaTitle || `Sectoren | ${site.naam || "FerroWorks"}`;
  } else if (canonicalPath === "/projecten") {
    title = pageConfig?.metaTitle || `Projecten | ${site.naam || "FerroWorks"}`;
    description = pageConfig?.metaDescription || "Bekijk gerealiseerde metaalprojecten van FerroWorks.";
  } else if (canonicalPath.startsWith("/projecten/")) {
    const slug = canonicalPath.split("/").pop();
    const project = (cms.projecten || []).find((item, index) => {
      const projectSlug = String(item.slug || item.id || item.title || `project-${index + 1}`)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      return projectSlug === slug;
    });
    title = `${project?.title || "Project"} | ${site.naam || "FerroWorks"}`;
    description = project?.desc || project?.excerpt || description;
    image = project?.image || "";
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
    const siteUrl = absoluteSiteUrl(site.website, origin);
    const canonical = absoluteUrl(override.canonicalUrl || path, siteUrl);
    const ogImage = absoluteUrl(resolveMediaUrl(override.ogImage || fallback.image || global.defaultOgImage || website.defaultOgImage || ""), siteUrl);
    const shouldIndex = override.robotsIndex ?? fallback.indexed;
    const robots = `${shouldIndex === false ? "noindex" : "index"}, ${override.robotsFollow === false ? "nofollow" : "follow"}`;
    const schemaType = override.schemaType || fallback.schemaType;
    const socialTitle = override.ogTitle || title;
    const socialDescription = override.ogDescription || description;
    const organizationName = global.organizationName || site.naam || "FerroWorks";
    const structuredData = [];
    const blogPost = canonicalPath.startsWith('/blog/') ? (cms.blog || []).find((item) => item.slug === canonicalPath.split('/').pop()) : null;

    const dutchAreas = [
      "Boskoop",
      "Alphen aan den Rijn",
      "Gouda",
      "Waddinxveen",
      "Zoetermeer",
      "Rotterdam",
      "Den Haag",
      "Amsterdam",
      "Zuid-Holland",
      "Utrecht",
      "Noord-Holland",
      "Nederland"
    ];

    if (path === "/") {
      structuredData.push({
        "@context": "https://schema.org",
        "@type": global.organizationType || "LocalBusiness",
        name: organizationName,
        url: siteUrl,
        logo: absoluteUrl(resolveMediaUrl(global.organizationLogo || website.logoImage || ""), siteUrl) || undefined,
        email: site.email || undefined,
        telephone: site.tel || undefined,
        address: buildAddressSchema(site.adres),
        geo: {
          "@type": "GeoCoordinates",
          latitude: 52.0766,
          longitude: 4.6592,
        },
        hasMap: "https://www.google.com/maps?q=Rijneveld+83a,+2771+XW+Boskoop,+Netherlands",
        areaServed: dutchAreas,
        knowsAbout: [
          "custom metalwork",
          "steel construction",
          "stainless steel fabrication",
          "aluminium fabrication",
          "certified welding",
          "EN-1090",
          "VCA installation",
          "ISO 12944 coating",
        ],
        sameAs: [site.linkedin, site.instagram, site.facebook].map(normalizeSameAs).filter(Boolean),
      });
      structuredData.push({ "@context": "https://schema.org", "@type": "WebSite", name: organizationName, url: siteUrl });
      structuredData.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: (cms.faq || []).slice(0, 6).map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      });
    }

    if (schemaType === "ContactPage" || path === "/contact") {
      structuredData.push({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: organizationName,
        url: siteUrl,
        logo: absoluteUrl(resolveMediaUrl(global.organizationLogo || website.logoImage || ""), siteUrl) || undefined,
        email: site.email || undefined,
        telephone: site.tel || undefined,
        address: buildAddressSchema(site.adres),
        geo: {
          "@type": "GeoCoordinates",
          latitude: 52.0766,
          longitude: 4.6592,
        },
        hasMap: "https://www.google.com/maps?q=Rijneveld+83a,+2771+XW+Boskoop,+Netherlands",
        areaServed: dutchAreas,
        openingHours: ["Mo-Fr 07:30-17:00"],
        sameAs: [site.linkedin, site.instagram, site.facebook].map(normalizeSameAs).filter(Boolean),
      });
    }

    if (schemaType === "AboutPage" || path === "/over-ons") {
      structuredData.push({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: organizationName,
        url: siteUrl,
        logo: absoluteUrl(resolveMediaUrl(global.organizationLogo || website.logoImage || ""), siteUrl) || undefined,
        email: site.email || undefined,
        telephone: site.tel || undefined,
        address: buildAddressSchema(site.adres),
        sameAs: [site.linkedin, site.instagram, site.facebook].map(normalizeSameAs).filter(Boolean),
      });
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
        serviceType: schemaType === "Service" ? title.replace(/\s\|\s.*$/, "") : undefined,
        areaServed: schemaType === "Service" ? dutchAreas : undefined,
        provider: schemaType === "Service" ? { "@type": "LocalBusiness", name: organizationName, url: siteUrl } : undefined,
        publisher: schemaType === "Article" ? { "@type": "Organization", name: organizationName } : undefined,
        author: schemaType === "Article" ? { "@type": "Person", name: blogPost?.author || "Michel Bedijn" } : undefined,
        datePublished: schemaType === "Article" ? blogPost?.publishedAt || blogPost?.date : undefined,
      };
      structuredData.push(pageSchema);
    }

    if (blogPost?.faq?.length) structuredData.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: blogPost.faq.map((entry) => ({
        "@type": "Question",
        name: entry.q,
        acceptedAnswer: { "@type": "Answer", text: entry.a },
      })),
    });

    if (path !== "/") {
      structuredData.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: title, item: canonical },
        ],
      });
    }

    document.title = title;
    upsertMeta("description", description);
    upsertMeta("keywords", override.focusKeyword || "");
    upsertMeta("robots", robots);
    upsertMeta("geo.region", "NL-ZH");
    upsertMeta("geo.placename", "Boskoop");
    upsertMeta("geo.position", "52.0766;4.6592");
    upsertMeta("ICBM", "52.0766, 4.6592");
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
    syncAlternateLinks(getActiveLocales(website), siteUrl, canonicalPath);
    syncStructuredData(structuredData);
    applyFavicon(website.faviconImage || "");

    if (website.googleAnalyticsId && typeof window.gtag === "function") {
      window.gtag("config", website.googleAnalyticsId, { page_path: path, page_location: `${origin}${path}` });
    }
    if (website.metaPixelId && typeof window.fbq === "function") window.fbq("track", "PageView");
  }, [cms, path]);

  return null;
}
