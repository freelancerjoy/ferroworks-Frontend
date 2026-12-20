import { S as normalizePathname, _ as getActiveLocales, a as ContentDetail, b as getLocaleFromPathname, c as ProductArticle, d as stripHtml, f as CmsProvider, g as useLanguage, h as LanguageProvider, i as getFontOption, l as DesignSupplement, m as resolveMediaUrl, n as AuthProvider, o as ExactReferencePage, p as useCms, r as DEFAULT_THEME_SETTINGS, s as ReferenceLayout, u as ferroworks_logo_default, v as isLocalizationEnabled, x as localizePath, y as getCanonicalPathname } from "./assets/admin-DZJEPGw8.js";
import { Suspense, createElement, lazy, useEffect } from "react";
import { renderToString } from "react-dom/server";
import { BrowserRouter, Link, Navigate, Route, Routes, StaticRouter, useLocation } from "react-router-dom";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
//#region src/redesign/ProductPage.jsx
var published = (page) => page && ![
	"concept",
	"draft",
	"offline"
].includes(String(page.status || "").toLowerCase()) && page.image;
function ProductPage() {
	const { cms } = useCms();
	const { pathname } = useLocation();
	const { localizePath } = useLanguage();
	const page = (cms.productPages || []).find((item) => item.path === pathname);
	if (published(page) && page.faqTitle && Array.isArray(page.body)) return /* @__PURE__ */ jsx(ProductArticle, {
		page,
		site: cms.site
	});
	if (!published(page)) return /* @__PURE__ */ jsxs("div", {
		className: "product-page product-page-missing",
		children: [/* @__PURE__ */ jsx("h1", { children: "Pagina niet gevonden" }), /* @__PURE__ */ jsx(Link, {
			to: localizePath("/sectoren"),
			children: "Terug naar overzicht →"
		})]
	});
	const projects = (cms.projecten || []).filter((item, index) => (page.projects || []).includes(item.slug || item.id || String(item.title || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")));
	return /* @__PURE__ */ jsx("article", {
		className: "product-page",
		children: /* @__PURE__ */ jsxs("div", {
			className: "product-page-inner",
			children: [
				/* @__PURE__ */ jsxs("nav", {
					"aria-label": "Broodkruimel",
					children: [
						/* @__PURE__ */ jsx(Link, {
							to: localizePath("/"),
							children: "Home"
						}),
						/* @__PURE__ */ jsx("span", { children: " / " }),
						/* @__PURE__ */ jsx(Link, {
							to: localizePath(pathname.startsWith("/sectoren") ? "/sectoren" : "/diensten"),
							children: pathname.startsWith("/sectoren") ? "Sectoren" : "Diensten"
						}),
						/* @__PURE__ */ jsxs("span", { children: [" / ", page.title] })
					]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "lbl",
					children: "FerroWorks · Maatwerk in metaal"
				}),
				/* @__PURE__ */ jsx("h1", { children: page.title }),
				/* @__PURE__ */ jsx("p", {
					className: "product-page-lead",
					children: stripHtml(page.intro)
				}),
				/* @__PURE__ */ jsx("img", {
					className: "product-page-hero",
					src: page.image,
					alt: page.title,
					width: "1200",
					height: "650"
				}),
				/* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h2", { children: "Wat we maken" }), /* @__PURE__ */ jsx("ul", { children: (page.makes || []).map((item) => /* @__PURE__ */ jsx("li", { children: item === "Reparaties" ? /* @__PURE__ */ jsxs(Link, {
					to: localizePath("/diensten/reparatie"),
					children: [item, " →"]
				}) : item }, item)) })] }),
				projects.length > 0 && /* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h2", { children: "Projecten" }), /* @__PURE__ */ jsx("div", {
					className: "product-page-projects",
					children: projects.map((project) => /* @__PURE__ */ jsxs(Link, {
						to: localizePath("/projecten/" + (project.slug || project.id || String(project.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""))),
						children: [
							project.image && /* @__PURE__ */ jsx("img", {
								src: project.image,
								alt: "",
								loading: "lazy"
							}),
							/* @__PURE__ */ jsx("strong", { children: project.title }),
							/* @__PURE__ */ jsx("span", { children: "Bekijk project →" })
						]
					}, project.slug || project.title))
				})] }),
				/* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h2", { children: "Veelgestelde vragen" }), (page.faqs || []).map((item) => /* @__PURE__ */ jsxs("details", { children: [/* @__PURE__ */ jsx("summary", { children: item.q }), /* @__PURE__ */ jsx("p", { children: item.a })] }, item.q))] }),
				/* @__PURE__ */ jsxs("section", {
					className: "product-page-quote",
					children: [
						/* @__PURE__ */ jsx("h2", { children: "Bespreek je project" }),
						/* @__PURE__ */ jsx("p", { children: "Stuur je tekening, foto of vraag. We denken graag met je mee." }),
						/* @__PURE__ */ jsx(Link, {
							className: "btn",
							to: localizePath("/contact"),
							children: "Vraag een offerte aan →"
						})
					]
				})
			]
		})
	});
}
//#endregion
//#region src/seo/RouteSeo.jsx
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
	if (!value) return void 0;
	const [streetAddress, ...rest] = value.split(",").map((item) => item.trim()).filter(Boolean);
	const localityText = rest.join(", ");
	const postalMatch = localityText.match(/\b(\d{4}\s?[A-Z]{2})\b/i);
	const addressLocality = localityText.replace(/\b\d{4}\s?[A-Z]{2}\b/i, "").trim() || localityText || void 0;
	return {
		"@type": "PostalAddress",
		streetAddress,
		postalCode: postalMatch?.[1]?.toUpperCase(),
		addressLocality,
		addressCountry: "NL"
	};
}
function applyFavicon(faviconUrl) {
	const links = Array.from(document.head.querySelectorAll("link[rel~=\"icon\"]"));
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
	let link = document.head.querySelector("link[rel=\"canonical\"]");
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
	document.head.querySelectorAll("link[rel=\"alternate\"][hreflang]").forEach((link) => {
		if (!allowed.has(link.getAttribute("hreflang"))) link.remove();
	});
	activeLocales.forEach((locale) => upsertAlternate(locale, `${origin}${localizePath(canonicalPath, locale)}`));
	upsertAlternate("x-default", `${origin}${localizePath(canonicalPath, "nl")}`);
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
	const pageConfig = (cms.pages || []).find((item) => [
		actualPath,
		canonicalPath,
		localizePath(canonicalPath, "nl")
	].includes(normalizePathname(item.path || "/")));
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
		indexed: productPage.status === "Gepubliceerd" && Boolean(productPage.image)
	};
	if (canonicalPath === "/over-ons") {
		title = pageConfig?.metaTitle || `Over Ons | ${site.naam || "FerroWorks"}`;
		description = pageConfig?.metaDescription || cms.overOns?.verhaal?.tekst1 || description;
		schemaType = "AboutPage";
	} else if (canonicalPath === "/diensten") title = pageConfig?.metaTitle || `Diensten | ${site.naam || "FerroWorks"}`;
	else if (canonicalPath.startsWith("/diensten/")) {
		const slug = canonicalPath.split("/").pop();
		const service = (cms.diensten || []).find((item) => item.id === slug);
		title = service?.seoTitle || `${service?.title || "Dienst"} | ${site.naam || "FerroWorks"}`;
		description = service?.seoDescription || service?.excerpt || description;
		image = service?.image || "";
		schemaType = "Service";
	} else if (canonicalPath === "/kwaliteit") {
		title = pageConfig?.metaTitle || `Kwaliteit & certificering | ${site.naam || "FerroWorks"}`;
		description = pageConfig?.metaDescription || "Staalwerk dat aantoonbaar klopt. Lees over onze kwaliteitscontrole en certificering.";
	} else if (canonicalPath === "/sectoren") title = pageConfig?.metaTitle || `Sectoren | ${site.naam || "FerroWorks"}`;
	else if (canonicalPath === "/projecten") {
		title = pageConfig?.metaTitle || `Projecten | ${site.naam || "FerroWorks"}`;
		description = pageConfig?.metaDescription || "Bekijk gerealiseerde metaalprojecten van FerroWorks.";
	} else if (canonicalPath.startsWith("/projecten/")) {
		const slug = canonicalPath.split("/").pop();
		const project = (cms.projecten || []).find((item, index) => {
			return String(item.slug || item.id || item.title || `project-${index + 1}`).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") === slug;
		});
		title = `${project?.title || "Project"} | ${site.naam || "FerroWorks"}`;
		description = project?.desc || project?.excerpt || description;
		image = project?.image || "";
	} else if (canonicalPath === "/blog") title = pageConfig?.metaTitle || `Blog | ${site.naam || "FerroWorks"}`;
	else if (canonicalPath.startsWith("/blog/")) {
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
	return {
		title,
		description,
		image,
		schemaType,
		ogType,
		indexed: pageConfig?.isIndexed !== false
	};
}
function RouteSeo() {
	const { cms } = useCms();
	const path = normalizePathname(useLocation().pathname);
	useEffect(() => {
		const origin = window.location.origin;
		const canonicalPath = getCanonicalPathname(path);
		const site = cms.site || {};
		const website = cms.websiteSettings || {};
		const global = cms.seoSettings?.global || {};
		const override = findSeoOverride(cms, path);
		const fallback = getPageContent(cms, canonicalPath, path, site);
		const automaticTitle = global.titleSeparator && global.titleSeparator !== "|" ? fallback.title.replace(/\s\|\s(?=[^|]+$)/, ` ${global.titleSeparator} `) : fallback.title;
		const title = override.metaTitle || automaticTitle;
		const description = override.metaDescription || fallback.description;
		const siteUrl = absoluteSiteUrl(site.website, origin);
		const canonical = absoluteUrl(override.canonicalUrl || path, siteUrl);
		const ogImage = absoluteUrl(resolveMediaUrl(override.ogImage || fallback.image || global.defaultOgImage || website.defaultOgImage || ""), siteUrl);
		const robots = `${(override.robotsIndex ?? fallback.indexed) === false ? "noindex" : "index"}, ${override.robotsFollow === false ? "nofollow" : "follow"}`;
		const schemaType = override.schemaType || fallback.schemaType;
		const socialTitle = override.ogTitle || title;
		const socialDescription = override.ogDescription || description;
		const organizationName = global.organizationName || site.naam || "FerroWorks";
		const structuredData = [];
		const blogPost = canonicalPath.startsWith("/blog/") ? (cms.blog || []).find((item) => item.slug === canonicalPath.split("/").pop()) : null;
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
				logo: absoluteUrl(resolveMediaUrl(global.organizationLogo || website.logoImage || ""), siteUrl) || void 0,
				email: site.email || void 0,
				telephone: site.tel || void 0,
				address: buildAddressSchema(site.adres),
				geo: {
					"@type": "GeoCoordinates",
					latitude: 52.0766,
					longitude: 4.6592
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
					"ISO 12944 coating"
				],
				sameAs: [
					site.linkedin,
					site.instagram,
					site.facebook
				].map(normalizeSameAs).filter(Boolean)
			});
			structuredData.push({
				"@context": "https://schema.org",
				"@type": "WebSite",
				name: organizationName,
				url: siteUrl
			});
			structuredData.push({
				"@context": "https://schema.org",
				"@type": "FAQPage",
				mainEntity: (cms.faq || []).slice(0, 6).map((item) => ({
					"@type": "Question",
					name: item.q,
					acceptedAnswer: {
						"@type": "Answer",
						text: item.a
					}
				}))
			});
		}
		if (schemaType === "ContactPage" || path === "/contact") structuredData.push({
			"@context": "https://schema.org",
			"@type": "LocalBusiness",
			name: organizationName,
			url: siteUrl,
			logo: absoluteUrl(resolveMediaUrl(global.organizationLogo || website.logoImage || ""), siteUrl) || void 0,
			email: site.email || void 0,
			telephone: site.tel || void 0,
			address: buildAddressSchema(site.adres),
			geo: {
				"@type": "GeoCoordinates",
				latitude: 52.0766,
				longitude: 4.6592
			},
			hasMap: "https://www.google.com/maps?q=Rijneveld+83a,+2771+XW+Boskoop,+Netherlands",
			areaServed: dutchAreas,
			openingHours: ["Mo-Fr 07:30-17:00"],
			sameAs: [
				site.linkedin,
				site.instagram,
				site.facebook
			].map(normalizeSameAs).filter(Boolean)
		});
		if (schemaType === "AboutPage" || path === "/over-ons") structuredData.push({
			"@context": "https://schema.org",
			"@type": "Organization",
			name: organizationName,
			url: siteUrl,
			logo: absoluteUrl(resolveMediaUrl(global.organizationLogo || website.logoImage || ""), siteUrl) || void 0,
			email: site.email || void 0,
			telephone: site.tel || void 0,
			address: buildAddressSchema(site.adres),
			sameAs: [
				site.linkedin,
				site.instagram,
				site.facebook
			].map(normalizeSameAs).filter(Boolean)
		});
		if (schemaType && schemaType !== "None") {
			const pageSchema = {
				"@context": "https://schema.org",
				"@type": schemaType,
				name: title,
				headline: schemaType === "Article" ? title : void 0,
				description,
				url: canonical,
				image: ogImage || void 0,
				serviceType: schemaType === "Service" ? title.replace(/\s\|\s.*$/, "") : void 0,
				areaServed: schemaType === "Service" ? dutchAreas : void 0,
				provider: schemaType === "Service" ? {
					"@type": "LocalBusiness",
					name: organizationName,
					url: siteUrl
				} : void 0,
				publisher: schemaType === "Article" ? {
					"@type": "Organization",
					name: organizationName
				} : void 0,
				author: schemaType === "Article" ? {
					"@type": "Person",
					name: blogPost?.author || "Michel Bedijn"
				} : void 0,
				datePublished: schemaType === "Article" ? blogPost?.publishedAt || blogPost?.date : void 0
			};
			structuredData.push(pageSchema);
		}
		if (blogPost?.faq?.length) structuredData.push({
			"@context": "https://schema.org",
			"@type": "FAQPage",
			mainEntity: blogPost.faq.map((entry) => ({
				"@type": "Question",
				name: entry.q,
				acceptedAnswer: {
					"@type": "Answer",
					text: entry.a
				}
			}))
		});
		if (path !== "/") structuredData.push({
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [{
				"@type": "ListItem",
				position: 1,
				name: "Home",
				item: siteUrl
			}, {
				"@type": "ListItem",
				position: 2,
				name: title,
				item: canonical
			}]
		});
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
		if (website.googleAnalyticsId && typeof window.gtag === "function") window.gtag("config", website.googleAnalyticsId, {
			page_path: path,
			page_location: `${origin}${path}`
		});
		if (website.metaPixelId && typeof window.fbq === "function") window.fbq("track", "PageView");
	}, [cms, path]);
	return null;
}
//#endregion
//#region src/theme/ThemeStyles.jsx
function normalizeHex(hex, fallback) {
	const value = String(hex || "").trim();
	if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) return fallback;
	if (value.length === 4) return `#${value[1]}${value[1]}${value[2]}${value[2]}${value[3]}${value[3]}`.toLowerCase();
	return value.toLowerCase();
}
function hexToRgb(hex) {
	const safe = normalizeHex(hex, "#000000").slice(1);
	return {
		r: Number.parseInt(safe.slice(0, 2), 16),
		g: Number.parseInt(safe.slice(2, 4), 16),
		b: Number.parseInt(safe.slice(4, 6), 16)
	};
}
function rgbToHex({ r, g, b }) {
	const toHex = (value) => Math.max(0, Math.min(255, Math.round(value))).toString(16).padStart(2, "0");
	return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
function mix(hexA, hexB, weight = .5) {
	const a = hexToRgb(hexA);
	const b = hexToRgb(hexB);
	return rgbToHex({
		r: a.r + (b.r - a.r) * weight,
		g: a.g + (b.g - a.g) * weight,
		b: a.b + (b.b - a.b) * weight
	});
}
function withAlpha(hex, alpha) {
	const { r, g, b } = hexToRgb(hex);
	return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
function ThemeStyles() {
	const location = useLocation();
	const { cms } = useCms();
	const theme = {
		...DEFAULT_THEME_SETTINGS,
		...cms.websiteSettings?.theme || {}
	};
	const dashboardFont = getFontOption(theme.dashboardFont);
	const websiteFont = getFontOption(theme.websiteFont);
	const isAdmin = location.pathname.startsWith("/admin");
	const dashboardPrimary = normalizeHex(theme.dashboardPrimaryColor, DEFAULT_THEME_SETTINGS.dashboardPrimaryColor);
	const dashboardSecondary = normalizeHex(theme.dashboardSecondaryColor, DEFAULT_THEME_SETTINGS.dashboardSecondaryColor);
	const websitePrimary = normalizeHex(theme.websitePrimaryColor, DEFAULT_THEME_SETTINGS.websitePrimaryColor);
	const websiteSecondary = normalizeHex(theme.websiteSecondaryColor, DEFAULT_THEME_SETTINGS.websiteSecondaryColor);
	const palette = {
		dashboardPrimaryStrong: mix(dashboardPrimary, "#000000", .18),
		dashboardPrimarySoft: mix(dashboardPrimary, "#ffffff", .82),
		dashboardPrimaryMuted: mix(dashboardPrimary, "#ffffff", .65),
		websitePrimaryStrong: mix(websitePrimary, "#000000", .18),
		websitePrimarySoft: mix(websitePrimary, "#ffffff", .84),
		websitePrimaryMuted: mix(websitePrimary, "#ffffff", .68),
		websitePrimaryDeep: mix(websitePrimary, websiteSecondary, .28)
	};
	useEffect(() => {
		if (typeof document === "undefined") return;
		document.body.dataset.adminRoute = isAdmin ? "true" : "false";
	}, [isAdmin]);
	if (!isAdmin) return null;
	return /* @__PURE__ */ jsx("style", { children: `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&family=Montserrat:wght@400;600;700;800;900&family=Oswald:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800;900&family=Poppins:wght@400;600;700;800;900&family=Source+Sans+3:wght@400;600;700;800&display=swap');

      :root {
        --fw-dashboard-heading-font: ${dashboardFont.stack};
        --fw-dashboard-body-font: ${dashboardFont.bodyStack};
        --fw-dashboard-primary: ${dashboardPrimary};
        --fw-dashboard-primary-strong: ${palette.dashboardPrimaryStrong};
        --fw-dashboard-primary-soft: ${palette.dashboardPrimarySoft};
        --fw-dashboard-primary-muted: ${palette.dashboardPrimaryMuted};
        --fw-dashboard-primary-rgb-soft: ${withAlpha(dashboardPrimary, .12)};
        --fw-dashboard-secondary: ${dashboardSecondary};
        --fw-website-heading-font: ${websiteFont.stack};
        --fw-website-body-font: ${websiteFont.bodyStack};
        --fw-website-primary: ${websitePrimary};
        --fw-website-primary-strong: ${palette.websitePrimaryStrong};
        --fw-website-primary-soft: ${palette.websitePrimarySoft};
        --fw-website-primary-muted: ${palette.websitePrimaryMuted};
        --fw-website-primary-deep: ${palette.websitePrimaryDeep};
        --fw-website-primary-rgb-soft: ${withAlpha(websitePrimary, .12)};
        --fw-website-secondary: ${websiteSecondary};
      }

      body[data-admin-route="true"] {
        font-family: var(--fw-dashboard-body-font);
      }

      body[data-admin-route="true"] h1,
      body[data-admin-route="true"] h2,
      body[data-admin-route="true"] h3,
      body[data-admin-route="true"] h4,
      body[data-admin-route="true"] button,
      body[data-admin-route="true"] label {
        font-family: var(--fw-dashboard-heading-font) !important;
      }

      body[data-admin-route="false"] {
        font-family: var(--fw-website-body-font);
      }

      body[data-admin-route="false"] h1,
      body[data-admin-route="false"] h2,
      body[data-admin-route="false"] h3,
      body[data-admin-route="false"] h4,
      body[data-admin-route="false"] h5,
      body[data-admin-route="false"] h6,
      body[data-admin-route="false"] .site-title,
      body[data-admin-route="false"] .site-heading {
        font-family: var(--fw-website-heading-font) !important;
      }

      body[data-admin-route="false"] a:not(.no-theme-link) {
        transition: color .2s ease, border-color .2s ease, background-color .2s ease;
      }

      body[data-admin-route="false"] .theme-primary-text {
        color: var(--fw-website-primary) !important;
      }

      body[data-admin-route="false"] .theme-primary-bg {
        background: var(--fw-website-primary) !important;
        background-color: var(--fw-website-primary) !important;
      }

      body[data-admin-route="false"] .theme-primary-bg-strong {
        background: var(--fw-website-primary-strong) !important;
        background-color: var(--fw-website-primary-strong) !important;
      }

      body[data-admin-route="false"] .theme-primary-bg-soft {
        background: var(--fw-website-primary-soft) !important;
        background-color: var(--fw-website-primary-soft) !important;
      }

      body[data-admin-route="false"] .theme-primary-border {
        border-color: var(--fw-website-primary) !important;
      }

      body[data-admin-route="false"] .theme-primary-border-strong {
        border-color: var(--fw-website-primary-strong) !important;
      }

      body[data-admin-route="false"] .theme-secondary-bg {
        background: var(--fw-website-secondary) !important;
        background-color: var(--fw-website-secondary) !important;
      }

      body[data-admin-route="false"] .theme-secondary-text {
        color: var(--fw-website-secondary) !important;
      }
    ` });
}
//#endregion
//#region src/App.jsx
var AdminPage = lazy(() => import("./assets/admin-DZJEPGw8.js").then((n) => n.t));
function AdminRoute() {
	return /* @__PURE__ */ jsx(Suspense, {
		fallback: /* @__PURE__ */ jsx("div", {
			style: {
				minHeight: "100vh",
				display: "grid",
				placeItems: "center",
				background: "#141616",
				color: "#fff",
				fontFamily: "Arial Black, Arial, sans-serif",
				fontSize: "14px",
				textTransform: "uppercase",
				letterSpacing: "0.5px"
			},
			children: "Admin laden..."
		}),
		children: /* @__PURE__ */ jsx(AdminPage, {})
	});
}
function PublicLayout() {
	const { cms } = useCms();
	const location = useLocation();
	const localizationEnabled = isLocalizationEnabled(cms.websiteSettings || {});
	useEffect(() => {
		if (typeof window === "undefined") return;
		if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
		window.scrollTo({
			top: 0,
			left: 0,
			behavior: "instant"
		});
	}, [location.pathname]);
	if (!localizationEnabled && getLocaleFromPathname(location.pathname) !== "nl") return /* @__PURE__ */ jsx(Navigate, {
		to: localizePath(getCanonicalPathname(location.pathname), "nl"),
		replace: true
	});
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(RouteSeo, {}), /* @__PURE__ */ jsx(ReferenceLayout, {})] });
}
var loadingStyles = `
  @keyframes fw-bar-sweep {
    0%   { transform: scaleX(0); opacity: 1; }
    70%  { transform: scaleX(1); opacity: 1; }
    100% { transform: scaleX(1); opacity: 0; }
  }
  @keyframes fw-logo-fade-in {
    0%   { opacity: 0; transform: translateY(12px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes fw-icon-pulse {
    0%, 100% { opacity: 0.7; transform: scale(1); }
    50%       { opacity: 1;   transform: scale(1.06); }
  }
  @keyframes fw-tagline-blink {
    0%, 100% { opacity: 0.35; }
    50%       { opacity: 0.75; }
  }
`;
function PageLoadingSkeleton() {
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("style", { children: loadingStyles }), /* @__PURE__ */ jsxs("div", {
		style: {
			minHeight: "100vh",
			display: "flex",
			flexDirection: "column",
			alignItems: "center",
			justifyContent: "center",
			background: "#0B131E",
			position: "relative",
			overflow: "hidden"
		},
		children: [
			/* @__PURE__ */ jsx("div", { style: {
				position: "absolute",
				inset: 0,
				backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
				backgroundSize: "48px 48px",
				pointerEvents: "none"
			} }),
			/* @__PURE__ */ jsx("div", { style: {
				position: "absolute",
				top: 0,
				left: 0,
				width: "280px",
				height: "3px",
				background: "#E31B23"
			} }),
			/* @__PURE__ */ jsxs("div", {
				style: {
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					gap: "32px",
					zIndex: 1
				},
				children: [
					/* @__PURE__ */ jsx("img", {
						src: ferroworks_logo_default,
						alt: "FerroWorks",
						style: {
							height: "42px",
							width: "auto",
							maxWidth: "200px",
							objectFit: "contain",
							display: "block",
							animation: "fw-icon-pulse 1.8s ease-in-out infinite"
						}
					}),
					/* @__PURE__ */ jsx("div", {
						style: {
							width: "200px",
							height: "2px",
							background: "rgba(255,255,255,0.08)",
							borderRadius: "2px",
							overflow: "hidden"
						},
						children: /* @__PURE__ */ jsx("div", { style: {
							height: "100%",
							background: "#E31B23",
							transformOrigin: "left center",
							animation: "fw-bar-sweep 1.4s ease-in-out infinite"
						} })
					}),
					/* @__PURE__ */ jsx("p", {
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontSize: "10px",
							letterSpacing: "2.5px",
							textTransform: "uppercase",
							color: "#FFFFFF",
							margin: 0,
							animation: "fw-tagline-blink 1.8s ease-in-out infinite"
						},
						children: "Metaalmaatwerk · Boskoop"
					})
				]
			})
		]
	})] });
}
function AppContent() {
	const { loading, rawCms } = useCms();
	const isAdminRoute = useLocation().pathname.startsWith("/admin");
	if (loading && !rawCms && !isAdminRoute) return /* @__PURE__ */ jsx(PageLoadingSkeleton, {});
	return /* @__PURE__ */ jsxs(Routes, { children: [/* @__PURE__ */ jsxs(Route, {
		element: /* @__PURE__ */ jsx(PublicLayout, {}),
		children: [
			/* @__PURE__ */ jsx(Route, {
				path: "/",
				element: /* @__PURE__ */ jsx(ExactReferencePage, { page: "home" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en",
				element: /* @__PURE__ */ jsx(ExactReferencePage, { page: "home" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/over-ons",
				element: /* @__PURE__ */ jsx(ExactReferencePage, { page: "over-ons" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/about",
				element: /* @__PURE__ */ jsx(ExactReferencePage, { page: "over-ons" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/diensten",
				element: /* @__PURE__ */ jsx(ExactReferencePage, { page: "diensten" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/diensten/balkons",
				element: /* @__PURE__ */ jsx(ProductPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/diensten/trappen",
				element: /* @__PURE__ */ jsx(ProductPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/diensten/hekwerken",
				element: /* @__PURE__ */ jsx(ProductPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/diensten/staalconstructies",
				element: /* @__PURE__ */ jsx(ProductPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/diensten/:slug",
				element: /* @__PURE__ */ jsx(ContentDetail, { type: "service" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/services",
				element: /* @__PURE__ */ jsx(ExactReferencePage, { page: "diensten" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/services/:slug",
				element: /* @__PURE__ */ jsx(ContentDetail, { type: "service" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/kwaliteit",
				element: /* @__PURE__ */ jsx(ExactReferencePage, { page: "kwaliteit" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/quality",
				element: /* @__PURE__ */ jsx(ExactReferencePage, { page: "kwaliteit" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/sectoren",
				element: /* @__PURE__ */ jsx("div", {
					className: "fw-redesign",
					children: /* @__PURE__ */ jsx(DesignSupplement, { sectors: true })
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/sectoren/industrie",
				element: /* @__PURE__ */ jsx(ProductPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/sectoren/scheepsbouw",
				element: /* @__PURE__ */ jsx(ProductPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/sectors",
				element: /* @__PURE__ */ jsx(DesignSupplement, { sectors: true })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/projecten",
				element: /* @__PURE__ */ jsx(ExactReferencePage, { page: "projecten" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/projecten/:slug",
				element: /* @__PURE__ */ jsx(ExactReferencePage, { page: "project-voorbeeld" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/projects",
				element: /* @__PURE__ */ jsx(ExactReferencePage, { page: "projecten" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/projects/:slug",
				element: /* @__PURE__ */ jsx(ExactReferencePage, { page: "project-voorbeeld" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/blog",
				element: /* @__PURE__ */ jsx(ExactReferencePage, { page: "blog" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/blog/:slug",
				element: /* @__PURE__ */ jsx(ContentDetail, { type: "blog" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/blog",
				element: /* @__PURE__ */ jsx(ExactReferencePage, { page: "blog" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/blog/:slug",
				element: /* @__PURE__ */ jsx(ContentDetail, { type: "blog" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/contact",
				element: /* @__PURE__ */ jsx(ExactReferencePage, { page: "contact" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/contact",
				element: /* @__PURE__ */ jsx(ExactReferencePage, { page: "contact" })
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/privacy-policy",
				element: /* @__PURE__ */ jsx(DesignSupplement, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/privacy-policy",
				element: /* @__PURE__ */ jsx(DesignSupplement, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/algemene-voorwaarden",
				element: /* @__PURE__ */ jsx(DesignSupplement, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/terms-and-conditions",
				element: /* @__PURE__ */ jsx(DesignSupplement, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "*",
				element: /* @__PURE__ */ jsx(DesignSupplement, {})
			})
		]
	}), /* @__PURE__ */ jsx(Route, {
		path: "/admin/*",
		element: /* @__PURE__ */ jsx(AdminRoute, {})
	})] });
}
function App({ initialCms, router, RouterComponent = router || BrowserRouter, routerProps = {} }) {
	return createElement(RouterComponent, routerProps, /* @__PURE__ */ jsx(Fragment$1, { children: /* @__PURE__ */ jsx(LanguageProvider, { children: /* @__PURE__ */ jsxs(CmsProvider, {
		initialCms,
		children: [/* @__PURE__ */ jsx(ThemeStyles, {}), /* @__PURE__ */ jsx(AppContent, {})]
	}) }) }));
}
//#endregion
//#region src/entry-server.jsx
function render(url, cms) {
	return { html: renderToString(/* @__PURE__ */ jsx(AuthProvider, { children: /* @__PURE__ */ jsx(App, {
		RouterComponent: StaticRouter,
		routerProps: { location: url },
		initialCms: cms
	}) })) };
}
//#endregion
export { render };
