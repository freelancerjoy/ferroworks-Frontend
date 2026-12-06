import { createContext, createElement, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, Navigate, Outlet, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { createPortal } from "react-dom";
//#region \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var SUPPORTED_LOCALES = [{
	code: "nl",
	label: "Nederlands",
	shortLabel: "NL"
}, {
	code: "en",
	label: "English",
	shortLabel: "EN"
}];
var LOCALE_SET = new Set(SUPPORTED_LOCALES.map((item) => item.code));
var LOCALIZED_ROUTE_MAP = {
	"/": {
		nl: "/",
		en: "/en"
	},
	"/over-ons": {
		nl: "/over-ons",
		en: "/en/about"
	},
	"/diensten": {
		nl: "/diensten",
		en: "/en/services"
	},
	"/kwaliteit": {
		nl: "/kwaliteit",
		en: "/en/quality"
	},
	"/sectoren": {
		nl: "/sectoren",
		en: "/en/sectors"
	},
	"/projecten": {
		nl: "/projecten",
		en: "/en/projects"
	},
	"/blog": {
		nl: "/blog",
		en: "/en/blog"
	},
	"/contact": {
		nl: "/contact",
		en: "/en/contact"
	},
	"/privacy-policy": {
		nl: "/privacy-policy",
		en: "/en/privacy-policy"
	},
	"/algemene-voorwaarden": {
		nl: "/algemene-voorwaarden",
		en: "/en/terms-and-conditions"
	}
};
var CANONICAL_BASES = Object.keys(LOCALIZED_ROUTE_MAP).sort((a, b) => b.length - a.length);
var LOCALIZED_ENTRIES = CANONICAL_BASES.flatMap((basePath) => Object.entries(LOCALIZED_ROUTE_MAP[basePath]).map(([locale, localizedPath]) => ({
	canonicalBasePath: basePath,
	locale,
	localizedBasePath: localizedPath
}))).sort((a, b) => b.localizedBasePath.length - a.localizedBasePath.length);
function ensureLeadingSlash(pathname) {
	if (!pathname) return "/";
	return pathname.startsWith("/") ? pathname : `/${pathname}`;
}
function trimTrailingSlash(pathname) {
	if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
	return pathname;
}
function normalizePathname(pathname) {
	return trimTrailingSlash(ensureLeadingSlash(pathname));
}
function getLocaleFromPathname(pathname) {
	const normalized = normalizePathname(pathname);
	for (const entry of LOCALIZED_ENTRIES) if (normalized === entry.localizedBasePath || normalized.startsWith(`${entry.localizedBasePath}/`)) return entry.locale;
	return "nl";
}
function getCanonicalPathname(pathname) {
	const normalized = normalizePathname(pathname);
	for (const entry of LOCALIZED_ENTRIES) {
		if (normalized === entry.localizedBasePath) return entry.canonicalBasePath;
		if (normalized.startsWith(`${entry.localizedBasePath}/`)) {
			const suffix = normalized.slice(entry.localizedBasePath.length);
			return trimTrailingSlash(`${entry.canonicalBasePath}${suffix}`);
		}
	}
	return normalized;
}
function localizePath(pathname, locale = "nl") {
	const safeLocale = LOCALE_SET.has(locale) ? locale : "nl";
	const canonicalPath = getCanonicalPathname(pathname);
	for (const basePath of CANONICAL_BASES) if (canonicalPath === basePath || canonicalPath.startsWith(`${basePath}/`)) return trimTrailingSlash(`${LOCALIZED_ROUTE_MAP[basePath]?.[safeLocale] ?? LOCALIZED_ROUTE_MAP[basePath]?.["nl"] ?? basePath}${canonicalPath.slice(basePath.length)}`) || "/";
	if (safeLocale === "nl") return canonicalPath;
	return canonicalPath === "/" ? `/${safeLocale}` : `/${safeLocale}${canonicalPath}`;
}
//#endregion
//#region src/i18n/content-localization.js
function isPlainObject(value) {
	return value && typeof value === "object" && !Array.isArray(value);
}
function getItemIdentifier(item) {
	if (!item || typeof item !== "object") return null;
	return item.key ?? item.id ?? item.slug ?? item.path ?? item.title ?? item.name ?? null;
}
function mergeLocalizedValue(baseValue, overlayValue) {
	if (overlayValue === void 0) return baseValue;
	if (Array.isArray(baseValue) && Array.isArray(overlayValue)) {
		const keyed = /* @__PURE__ */ new Map();
		baseValue.forEach((item, index) => {
			const identifier = getItemIdentifier(item);
			if (identifier) keyed.set(identifier, {
				item,
				index
			});
		});
		return baseValue.map((item, index) => {
			return mergeLocalizedValue(item, (() => {
				const identifier = getItemIdentifier(item);
				if (identifier && keyed.has(identifier)) return overlayValue.find((candidate) => getItemIdentifier(candidate) === identifier);
				return overlayValue[index];
			})());
		});
	}
	if (isPlainObject(baseValue) && isPlainObject(overlayValue)) {
		const result = { ...baseValue };
		for (const [key, value] of Object.entries(overlayValue)) result[key] = mergeLocalizedValue(baseValue?.[key], value);
		return result;
	}
	return overlayValue;
}
var CONTENT_OVERLAYS = { en: {
	site: {
		tagline: "Metalwork",
		metaTitle: "FerroWorks | Metaalbewerking & Constructies",
		metaDesc: "FerroWorks delivers custom metal constructions for industry, construction and architecture. Engineering, production, coating and installation under one roof."
	},
	hero: {
		line1: "METAL MAKERS.",
		line2: "FROM DESIGN TO INSTALLATION.",
		subtitle: "FerroWorks guides metal projects from design and engineering to production and installation. Specialists in Steel, Stainless Steel and Aluminium.",
		cta: "SEND YOUR DRAWING",
		checkItems: [
			"More than 15 years of experience",
			"VCA, EN-1090 & CE certified",
			"Steel, stainless steel & aluminium custom work",
			"Design, production & installation"
		]
	},
	stats: [
		{ desc: "years of experience in custom metalwork" },
		{ desc: "materials: Steel, Stainless Steel & Aluminium" },
		{ desc: "in-house production, no subcontractors" },
		{ desc: "from design and engineering to installation" }
	],
	watFerna: {
		title1: "WHAT FERROWORKS",
		title2: "DOES FOR YOU",
		bulletItems: [
			"Clear agreements, no surprises.",
			"Complete support from design to installation.",
			"Repair and maintenance on site.",
			"Advice and support on design and feasibility.",
			"One partner for the full process.",
			"Practical, buildable and well considered.",
			"Transparent in costs and planning."
		]
	},
	anders: { items: [
		{
			title: "LARGE ENOUGH TO TAKE THE LEAD",
			desc: "We have the capacity and expertise to deliver technical metal projects from start to finish."
		},
		{
			title: "SMALL ENOUGH TO SWITCH QUICKLY",
			desc: "Direct contact, fast communication and flexibility in your planning."
		},
		{
			title: "PERSONAL ENOUGH TO THINK AHEAD",
			desc: "We advise, optimise and make sure your project works from day one."
		}
	] },
	projecten: [
		{
			title: "MEASURING TUBES FOR A LIQUID TANK",
			desc: "For this client we produced custom measuring tubes for a liquid storage tank."
		},
		{
			title: "STEEL STRUCTURE FOR AN OFFSHORE PLATFORM",
			desc: "Complex steel structure manufactured for an offshore platform, fully Lloyd's certified."
		},
		{
			title: "PIPEWORK FOR PETROCHEMICALS",
			desc: "Custom piping and fittings delivered for a refinery in the petrochemical sector."
		},
		{
			title: "TANK CONSTRUCTION FOR AN INDUSTRIAL COMPLEX",
			desc: "Rolled sections, roof sections and manholes produced for a major industrial tank project."
		}
	],
	faq: [
		{
			q: "WE ALREADY HAVE A REGULAR STEEL PARTNER. WHY SHOULD WE TALK TO FERROWORKS?",
			a: "Because FerroWorks focuses on the complex custom jobs that often fall outside the scope of a standard steel supplier. We work fast, accurately and fully in house."
		},
		{
			q: "ARE YOU LARGE ENOUGH FOR OUR PROJECTS?",
			a: "With 16 specialised professionals and our own machine park, including a 6 x 3 metre water cutter, we are equipped for demanding industrial work."
		},
		{
			q: "WHICH CERTIFICATIONS DOES FERROWORKS HAVE?",
			a: "FerroWorks is VCA certified and complies with EN-1090 for steel and aluminium constructions. We deliver the required documentation and quality assurance with every project."
		},
		{
			q: "HOW RELIABLE IS THE 2 TO 4 WEEK LEAD TIME?",
			a: "That lead time is a commitment, not an estimate. Because everything happens in our own workshop we stay in control of planning and quality."
		}
	],
	overOns: {
		verhaal: {
			title1: "BUILT ON",
			title2: "CRAFTSMANSHIP",
			tekst1: "FerroWorks is a family business with more than 15 years of experience in custom metalwork. We guide projects from A to Z, from design and engineering to production, coating and installation on site.",
			tekst2: "Specialists in custom steel, stainless steel and aluminium for industry, construction, architecture, design and maritime applications.",
			tekst3: "Clear agreements, transparent costs and one point of contact from start to finish. That is how we work."
		},
		watWeDoen: { items: [
			"Clear agreements, no surprises.",
			"Complete support from design to installation.",
			"Repair and maintenance on site.",
			"Advice and support on design and feasibility.",
			"One partner for the full process.",
			"Practical, buildable and well considered.",
			"Transparent in costs and planning."
		] },
		andersItems: [
			{
				title: "LARGE ENOUGH TO TAKE THE LEAD",
				desc: "We have the capacity and expertise to deliver technical metal projects from start to finish."
			},
			{
				title: "SMALL ENOUGH TO SWITCH QUICKLY",
				desc: "Direct contact, fast communication and flexibility in your planning."
			},
			{
				title: "PERSONAL ENOUGH TO THINK AHEAD",
				desc: "We advise, optimise and make sure your project works from day one."
			}
		],
		team: {
			title1: "CRAFTSMEN WITH",
			title2: "ONE GOAL",
			tekst1: "Our team includes specialised metalworkers, welders, engineers and project leads, each with deep knowledge of steel, stainless steel and aluminium.",
			tekst2: "We work closely with our clients from the first drawing to the final bolt on site. Always one point of contact, always personal.",
			items: [
				"More than 15 years of experience in custom metalwork",
				"Practical, buildable and well considered",
				"Repair and maintenance on site"
			]
		},
		ctaEyebrow: "READY TO START?",
		ctaTitle: "TURN YOUR IDEA INTO A PROJECT",
		ctaSubtitle: "Get in touch and discover how FerroWorks guides your project from design to delivery — without surprises along the way.",
		ctaButton: "CONTACT US",
		ctaLink: "/contact",
		ctaSecondaryLabel: "OUR SERVICES",
		ctaSecondaryLink: "/diensten"
	},
	diensten: [
		{
			title: "Engineering & Design",
			subtitle: "From the first sketch to an approved production drawing",
			excerpt: "Every project starts with a strong design. Our engineers translate your requirements into practical production drawings using modern CAD software.",
			checklist: "2D and 3D drawings (CAD/CAM)\nStructural calculations\nMaterial selection and cost advice\nFeasibility review\nApproval process with the client",
			body: "A strong metal project does not start in the workshop. It starts at the drawing table. At FerroWorks our engineering department turns your idea or specification into a fully developed production drawing.\n\nWhether you arrive with a detailed structural drawing, a rough paper sketch or only an idea, we work it out with you. We ask the right questions to understand the application, load, environment and end use.\n\nIf you work with an external structural engineer or architect, we coordinate directly with them. That way what looks good on paper is also practical to manufacture."
		},
		{
			title: "In-house Production",
			subtitle: "Complete machine park, no outsourcing",
			excerpt: "Our modern workshop in Roosendaal is equipped for steel, stainless steel and aluminium processing in-house.",
			checklist: "Sawing and laser cutting\nDrilling, milling and shearing\nCertified welding (MIG/MAG, TIG, WIG)\nBending and rolling\nPrefab production and custom work in every batch size",
			body: "Our workshop is equipped with a complete machine park. We outsource nothing. Everything is produced in-house, from the first cut to the final weld.\n\nWhether it is one-off custom work or larger series, FerroWorks has the capacity and expertise to manufacture your project efficiently and accurately.\n\nOur certified welders work with steel, stainless steel and aluminium and handle all common welding methods, including MIG/MAG, TIG and WIG."
		},
		{
			title: "Coating & Finishing",
			subtitle: "Multi-layer coating systems in line with ISO 12944",
			excerpt: "The right finish protects your construction and defines its appearance. FerroWorks advises on the best coating solution for every project.",
			checklist: "Blasting to Sa2.5\nZinc-rich or epoxy primer\nWet paint for large structures\nPowder coating for series work\nStainless steel polishing\nGalvanising",
			body: "A coating is more than a layer of paint. It protects your investment. FerroWorks advises on the right system based on environment, load and expected service life.\n\nWe blast, prime and paint in-house. From zinc-rich primers for offshore applications to powder coating for architectural elements, we cover the full range.\n\nAll systems are applied in accordance with ISO 12944, the international standard for corrosion protection of steel structures."
		},
		{
			title: "On-site Installation",
			subtitle: "Own certified installation team",
			excerpt: "Our installation team places your construction on site, from simple guardrails to complex steel structures at height.",
			checklist: "Own VCA-certified installation team\nInstallation of steel, stainless steel and aluminium\nCrane coordination and safety management\nConnection welding and on-site corrections\nFinal inspection and handover file",
			body: "Production is only complete once your construction is in the right place. Our own installation team assembles everything on site, from simple barriers to complex elevated steel structures.\n\nWe work VCA certified and follow all safety measures. Our team is trained for working at height, in confined spaces and on industrial sites.\n\nAfter installation we complete a final inspection and hand over the project documentation."
		},
		{
			title: "Repair & Maintenance",
			subtitle: "Fast, skilled, without long waiting times",
			excerpt: "Steel structures wear, deform or get damaged. FerroWorks handles repairs and maintenance both in the workshop and on site.",
			checklist: "Weld repairs in steel, stainless steel and aluminium\nRepair of corrosion damage and coatings\nStructural reinforcement of existing constructions\nEmergency on-site repairs possible\nMaintenance contracts on request",
			body: "Steel structures wear out, deform or get damaged through use, corrosion or external forces. FerroWorks carries out repairs quickly and professionally, in the workshop or on site.\n\nWe assess the damage, advise on the best solution and solve it. From small weld repairs to structural reinforcement of existing constructions.\n\nHave an emergency? Call us directly. Urgent repairs on site are possible."
		}
	],
	sectoren: [
		{
			naam: "Construction & Utilities",
			tagline: "Steel structures, guardrails and prefab balconies for the construction sector",
			description: "Steel structures, standard guardrails and prefab balconies for construction and utility projects.",
			intro: "In construction and utilities FerroWorks delivers steel structures that meet the strictest standards. From support frames to prefab balconies, everything is CE certified in line with EN-1090.",
			items: "Steel structures and support frames\nStandard guardrails\nPrefab balconies and landings\nStairs, railings and escape stair structures\nFacade elements and steel window frames\nCE certified according to EN-1090"
		},
		{
			naam: "Industry",
			tagline: "Machine building, process installations and custom steelwork",
			description: "Machine building, custom steel structures, industrial installations and on-site welding work.",
			intro: "Industrial clients rely on FerroWorks for custom steel structures and process installations. We deliver quickly and accurately, including on site.",
			items: "Machine building and machine frames\nCustom steel constructions\nIndustrial installations and process frames\nOn-site welding work\nStainless steel for food and pharmaceutical industries\nSupport structures and mezzanine floors"
		},
		{
			naam: "Architecture & Design",
			tagline: "Design stairs, ornamental work and exterior custom work for architects",
			description: "Design stairs and interior and exterior custom work for architecture and design projects.",
			intro: "Architects and designers choose FerroWorks for custom metalwork that combines aesthetics and craftsmanship. From design stairs to unique facade panels.",
			items: "Design stairs in steel and stainless steel\nInterior and exterior custom work\nBalustrades and railings\nOrnamental work, gates and entrance structures\nFacade panels and cladding\nCoating and powder coating in every RAL colour"
		},
		{
			naam: "Maritime",
			tagline: "Yacht building, offshore structures and maritime coating",
			description: "Custom steel and aluminium constructions for yacht building and maritime applications.",
			intro: "Maritime conditions demand the best material and coating systems. FerroWorks delivers for yacht building, offshore and harbour infrastructure.",
			items: "Yacht building and ship interiors\nOffshore steel and stainless steel structures\nDeck equipment and handrails\nAluminium gangways and platforms\nMaritime coating (C5-M, ISO 12944)\nRepairs in harbour and on board"
		}
	],
	blog: [
		{
			title: "Why weld quality control makes all the difference",
			category: "Craftsmanship",
			date: "8 April 2026",
			readTime: "4 min",
			excerpt: "In metalworking, welding is one of the most critical processes. A small welding defect can have major consequences for safety and service life. Discover how FerroWorks treats quality control as standard practice, not an exception.",
			body: "Weld quality control does not start at final inspection. It starts with every step in the process, from filler material selection to preparation of the base material.\n\nAt FerroWorks we work exclusively with certified welders who meet EN-1090 requirements. Every weld is visually inspected and, where required, tested with non-destructive methods.\n\nA small deviation in a weld can create major consequences under load. That is why we use strict procedures and documentation for every project."
		},
		{
			title: "Offshore steel structures: requirements and challenges",
			category: "Offshore",
			date: "1 April 2026",
			readTime: "5 min",
			excerpt: "Offshore steelwork faces extreme conditions: salt water, high loads and constant mechanical stress. We explain which materials and coatings we use for durable offshore constructions.",
			body: "Offshore steel structures operate in one of the most aggressive environments imaginable: salt seawater, high wind loads and constant mechanical stress.\n\nFerroWorks delivers offshore structures in line with NORSOK and ISO 12944 class C5-M. We use certified materials and coating systems designed for the toughest maritime environments.\n\nFrom the engineering phase onward we account for corrosion protection, maintenance intervals and site accessibility."
		},
		{
			title: "Wet paint vs powder coating: what suits your project?",
			category: "Finishing",
			date: "24 March 2026",
			readTime: "3 min",
			excerpt: "The choice between wet paint and powder coating affects both appearance and protection level. We compare the strengths and trade-offs of both methods.",
			body: "Wet paint and powder coating are both strong finishing methods for steel, but each has its own application range.\n\nWet paint is ideal for large structures that do not fit into an oven, for multi-layer coating systems and for aggressive environments. Powder coating is more durable, more environmentally friendly and gives a uniform finish.\n\nAt FerroWorks we always advise the most suitable method for your specific situation."
		},
		{
			title: "Is a welding certificate mandatory? What to know about EN-1090",
			category: "Certification",
			date: "17 March 2026",
			readTime: "6 min",
			excerpt: "Since EN-1090 came into force, certification is mandatory for many steel structures. But what does that mean in practice, and when does it apply? FerroWorks explains it clearly.",
			body: "EN-1090 is the European standard for manufacturing steel and aluminium structures. Constructions that fall under CE marking requirements must be produced by a certified manufacturer.\n\nFerroWorks is certified in line with EN-1090-2 for execution class EXC2. This means our constructions meet strict European requirements for load-bearing steel structures.\n\nNot sure whether your project requires EN-1090 certification? Get in touch and we will advise you."
		},
		{
			title: "From drawing to product: how our production process works",
			category: "Production",
			date: "10 March 2026",
			readTime: "4 min",
			excerpt: "How does a metal project move from CAD drawing to finished product? We walk through the FerroWorks process step by step, from intake and engineering to production, finishing and installation.",
			body: "Every FerroWorks project follows the same phases: intake, engineering, production, coating and installation. Because we manage everything in-house, we stay in control of quality and planning in every phase.\n\nAfter intake and drawing approval the product moves into the workshop. Our CNC machines handle precise cutting and machining, followed by welding, blasting and coating.\n\nThe final product is checked, stored and installed on site by our assembly team."
		},
		{
			title: "Custom industrial steel: 5 common mistakes avoided",
			category: "Industry",
			date: "3 March 2026",
			readTime: "5 min",
			excerpt: "Industrial custom steelwork often goes wrong not because of bad intent, but because of missing knowledge or weak communication. We cover five common mistakes and how to avoid them.",
			body: "Mistake 1: involving the manufacturer too late. Do not wait until the drawing is finished. Bring FerroWorks in early for manufacturability advice.\n\nMistake 2: specifying unrealistic tolerances. Steel has tolerances. Make sure your drawing reflects what is achievable for the chosen production method.\n\nMistake 3: forgetting coating during design. Think about coating early, because accessibility, thickness and method affect the construction.\n\nMistake 4: ignoring installation. A structure that works in the workshop but is hard to place on site costs time and money.\n\nMistake 5: poor documentation. Clear drawings and specifications are the basis of a successful project."
		}
	],
	contact: {
		hero: {
			title1: "GET IN",
			title2: "TOUCH",
			subtitle: "Send your drawing or ask your question. We respond within 24 hours."
		},
		openingstijden: "Monday - Friday: 07:30 - 17:00\nSaturday: By appointment\nSunday: Closed"
	},
	pages: [
		{
			key: "home",
			name: "Homepage",
			metaTitle: "FerroWorks | Metaalbewerking & Constructies",
			metaDescription: "FerroWorks delivers custom metal constructions for industry, construction and architecture. Engineering, production, coating and installation under one roof."
		},
		{
			key: "about",
			name: "About",
			path: "/en/about",
			metaTitle: "About | FerroWorks",
			metaDescription: "Learn more about FerroWorks, our way of working and our craftsmanship in steel, stainless steel and aluminium."
		},
		{
			key: "services",
			name: "Services",
			path: "/en/services",
			metaTitle: "Services | FerroWorks",
			metaDescription: "Engineering, production, coating, installation and maintenance for custom metal projects."
		},
		{
			key: "sectors",
			name: "Sectors",
			path: "/en/sectors",
			metaTitle: "Sectors | FerroWorks",
			metaDescription: "Custom metalwork for construction, industry, architecture and maritime applications."
		},
		{
			key: "projects",
			name: "Projects",
			path: "/en/projects",
			metaTitle: "Projects | FerroWorks",
			metaDescription: "View FerroWorks projects in steel, stainless steel and aluminium for industry, construction and maritime applications."
		},
		{
			key: "blog",
			name: "Blog",
			path: "/en/blog",
			metaTitle: "Blog | FerroWorks",
			metaDescription: "Knowledge articles, project stories and technical insights from FerroWorks."
		},
		{
			key: "contactPage",
			name: "Contact",
			path: "/en/contact",
			metaTitle: "Contact | FerroWorks",
			metaDescription: "Contact FerroWorks for advice, quotations or technical coordination.",
			heroTitle: "GET IN TOUCH",
			heroSubtitle: "Send your drawing or ask your question. We respond within 24 hours."
		},
		{
			key: "privacy",
			name: "Privacy Policy",
			path: "/en/privacy-policy",
			metaTitle: "Privacy Policy | FerroWorks",
			metaDescription: "Read how FerroWorks processes and protects personal data.",
			heroTitle: "PRIVACY POLICY",
			heroSubtitle: "Clear information about what data we process and why.",
			body: "<h2>1. Who we are</h2><p>FerroWorks processes personal data in the context of quotation requests, client communication and service delivery.</p><h2>2. What data we collect</h2><p>We process contact details, company details and information that you actively share with us through forms, email or phone contact.</p><h2>3. Why we use this data</h2><p>We use this data to answer requests, prepare quotations, carry out assignments and improve our services.</p><h2>4. Retention periods</h2><p>We do not store personal data longer than necessary for the purpose for which it was collected, unless a legal retention period applies.</p><h2>5. Your rights</h2><p>You can request access, correction or deletion of your personal data by contacting us using the details on this website.</p>"
		},
		{
			key: "terms",
			name: "Terms & Conditions",
			path: "/en/terms-and-conditions",
			metaTitle: "Terms & Conditions | FerroWorks",
			metaDescription: "The general terms and conditions of FerroWorks.",
			heroTitle: "TERMS & CONDITIONS",
			heroSubtitle: "The terms that apply to quotations, deliveries and assignments.",
			body: "<h2>1. Applicability</h2><p>These terms apply to all quotations, agreements and deliveries of FerroWorks.</p><h2>2. Quotations and assignments</h2><p>Quotations are non-binding unless explicitly stated otherwise. An assignment takes effect after written confirmation.</p><h2>3. Delivery and execution</h2><p>Delivery times are indicative. FerroWorks makes every effort to fulfil agreements carefully and professionally.</p><h2>4. Payment</h2><p>Invoices must be paid within the agreed payment term. Additional costs may be charged in case of delay.</p><h2>5. Liability</h2><p>Our liability is limited to direct damage and to the amount covered by our insurance or otherwise contractually agreed for the relevant case.</p>"
		}
	]
} };
function getLocalizationConfig(websiteSettings = {}) {
	const config = websiteSettings?.localization || {};
	const locales = Array.isArray(config.locales) && config.locales.length > 0 ? config.locales : ["nl", "en"];
	return {
		enabled: Boolean(config.enabled),
		defaultLocale: config.defaultLocale || "nl",
		locales,
		localizedContent: config.localizedContent || {}
	};
}
function isLocalizationEnabled(websiteSettings = {}) {
	return getLocalizationConfig(websiteSettings).enabled;
}
function getActiveLocales(websiteSettings = {}) {
	const config = getLocalizationConfig(websiteSettings);
	return config.enabled ? config.locales : [config.defaultLocale || "nl"];
}
function localizeCmsContent(cms, locale = "nl") {
	if (!cms) return cms;
	const localization = getLocalizationConfig(cms.websiteSettings || {});
	if (!localization.enabled || locale === localization.defaultLocale || locale === "nl") return cms;
	const systemOverlay = CONTENT_OVERLAYS[locale] || {};
	const userOverlay = localization.localizedContent?.[locale] || {};
	return mergeLocalizedValue(mergeLocalizedValue(cms, systemOverlay), userOverlay);
}
//#endregion
//#region src/api/client.js
var configuredApiBase = "".replace(/\/+$/, "");
var API_BASE$1 = typeof window !== "undefined" && ["localhost", "127.0.0.1"].includes(window.location.hostname) && window.location.port === "4000" ? "" : configuredApiBase;
function apiUrl(path) {
	if (!API_BASE$1) return path;
	if (API_BASE$1.endsWith("/api") && path.startsWith("/api/")) return `${API_BASE$1}${path.slice(4)}`;
	return `${API_BASE$1}${path}`;
}
async function request(path, options = {}) {
	const response = await fetch(apiUrl(path), {
		credentials: "include",
		headers: {
			...options.body instanceof FormData ? {} : { "Content-Type": "application/json" },
			...options.headers || {}
		},
		...options
	});
	const payload = await response.json().catch(() => null);
	if (!response.ok || !payload?.ok) throw new Error(payload?.error?.message || "Request failed.");
	return payload.data;
}
async function prepareImageUpload(file) {
	if (!file?.type?.startsWith("image/") || file.type === "image/svg+xml" || file.size <= 3 * 1024 * 1024 || typeof createImageBitmap !== "function") return file;
	try {
		const bitmap = await createImageBitmap(file);
		const scale = Math.min(1, 2200 / Math.max(bitmap.width, bitmap.height));
		const canvas = document.createElement("canvas");
		canvas.width = Math.round(bitmap.width * scale);
		canvas.height = Math.round(bitmap.height * scale);
		canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
		bitmap.close();
		const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", .82));
		return blob && blob.size < file.size ? new File([blob], file.name.replace(/\.[^.]+$/, "") + ".webp", { type: "image/webp" }) : file;
	} catch {
		return file;
	}
}
var api = {
	getCms: (options = {}) => request("/api/public/cms", options),
	getBootstrap: (path) => request(`/api/public/bootstrap?path=${encodeURIComponent(path)}`),
	getMe: () => request("/api/auth/me"),
	login: (email, password) => request("/api/auth/login", {
		method: "POST",
		body: JSON.stringify({
			email,
			password
		})
	}),
	logout: () => request("/api/auth/logout", { method: "POST" }),
	updateSection: (key, value) => request(`/api/admin/section/${key}`, {
		method: "PUT",
		body: JSON.stringify({ value })
	}),
	getAdminLeads: () => request("/api/admin/leads"),
	getStaff: () => request("/api/admin/staff"),
	createStaff: (payload) => request("/api/admin/staff", {
		method: "POST",
		body: JSON.stringify(payload)
	}),
	updateStaff: (id, payload) => request(`/api/admin/staff/${id}`, {
		method: "PUT",
		body: JSON.stringify(payload)
	}),
	replyToLead: (id, payload) => request(`/api/admin/leads/${id}/reply`, {
		method: "POST",
		body: JSON.stringify(payload)
	}),
	getEmailSettings: () => request("/api/admin/settings/email"),
	updateEmailSettings: (payload) => request("/api/admin/settings/email", {
		method: "PUT",
		body: JSON.stringify(payload)
	}),
	sendTestEmail: (to) => request("/api/admin/settings/email/test", {
		method: "POST",
		body: JSON.stringify({ to })
	}),
	uploadCmsMedia: async (file) => {
		const prepared = await prepareImageUpload(file);
		if (prepared.size > 4 * 1024 * 1024) throw new Error("Afbeelding is te groot. Kies een bestand kleiner dan 4 MB.");
		const formData = new FormData();
		formData.append("file", prepared);
		return request("/api/admin/upload", {
			method: "POST",
			body: formData
		});
	},
	submitContact: (formData) => request("/api/contact-submissions", {
		method: "POST",
		body: formData
	}),
	subscribeNewsletter: (email) => request("/api/newsletter-subscriptions", {
		method: "POST",
		body: JSON.stringify({ email })
	})
};
//#endregion
//#region src/i18n/translations.js
var SUPPORTED_LANGUAGES = SUPPORTED_LOCALES;
var translations = {
	nl: {
		nav: {
			overOns: "Over ons",
			diensten: "Diensten",
			sectoren: "Sectoren",
			projecten: "Projecten",
			blog: "Blog",
			contact: "Contact",
			cta: "NEEM CONTACT OP",
			brandTagline: "metaalwerk",
			menuToggle: "Menu openen",
			languageLabel: "Taal"
		},
		common: {
			home: "Home",
			readMore: "LEES MEER",
			readArticle: "LEES ARTIKEL",
			getQuote: "OFFERTE AANVRAGEN",
			contactUs: "NEEM CONTACT OP",
			callUs: "BEL ONS",
			startProject: "KLAAR OM",
			startProjectAccent: "TE STARTEN?",
			startProjectText: "Stuur uw tekening op of neem contact op - wij reageren binnen 24 uur.",
			loading: "Laden..."
		},
		footer: {
			rights: "© FerroWorks. All Rights Reserved",
			vacancies: "VACATURES",
			machinePark: "MACHINEPARK",
			privacy: "PRIVACY POLICY",
			terms: "ALGEMENE VOORWAARDEN"
		},
		contactPage: {
			breadcrumb: "Contact",
			sendMessage: "STUUR EEN BERICHT",
			replyWithin: "WIJ REAGEREN ",
			replyWithinAccent: "BINNEN 24 UUR",
			successTitle: "Bericht ontvangen!",
			successText: "Bedankt voor uw bericht. Wij nemen zo snel mogelijk contact met u op.",
			fieldName: "Naam *",
			fieldCompany: "Bedrijf",
			fieldEmail: "E-mailadres *",
			fieldPhone: "Telefoon",
			fieldMessage: "Bericht *",
			fieldAttachment: "Tekening / bijlage",
			placeholderName: "Uw naam",
			placeholderCompany: "Uw bedrijfsnaam",
			placeholderEmail: "uw@email.nl",
			placeholderPhone: "+31 ...",
			placeholderMessage: "Beschrijf uw project of vraag...",
			uploadPrompt: "Sleep een bestand of ",
			uploadAction: "klik om te uploaden",
			uploadTypes: "PDF, DWG, DXF, JPG, PNG",
			send: "VERSTUUR BERICHT",
			sending: "VERZENDEN...",
			details: "CONTACTGEGEVENS",
			reachable: "DIRECT ",
			reachableAccent: "BEREIKBAAR",
			phone: "Telefoon",
			email: "E-mail",
			address: "Adres",
			hours: "OPENINGSTIJDEN",
			call: "BELLEN",
			mail: "MAILEN",
			visit: "BEZOEKEN",
			mapTitle: "FerroWorks locatie",
			error: "Versturen mislukt."
		},
		blogPage: {
			heroTitle: "KENNIS & ",
			heroAccent: "INZICHTEN",
			heroText: "Vakartikelen, projectverhalen en technische inzichten vanuit de dagelijkse praktijk van FerroWorks.",
			featured: "Uitgelicht",
			readTime: "leestijd",
			allArticles: "ALLE ARTIKELEN",
			recentTitle: "RECENTE ",
			recentAccent: "PUBLICATIES",
			noResults: "Geen artikelen gevonden in deze categorie.",
			newsletterEyebrow: "BLIJF OP DE HOOGTE",
			newsletterTitle: "ONTVANG ONZE ",
			newsletterAccent: "NIEUWSBRIEF",
			newsletterText: "Nieuwe artikelen, projectupdates en technische tips - direct in uw inbox.",
			newsletterSuccess: "Inschrijving gelukt! ✓",
			newsletterCta: "INSCHRIJVEN",
			newsletterError: "Inschrijven mislukt.",
			ctaTitle: "EEN PROJECT IN ",
			ctaAccent: "GEDACHTEN?",
			ctaText: "Neem contact op - wij denken graag met u mee.",
			categories: {
				all: "Alle",
				craftsmanship: "Vakmanschap",
				offshore: "Offshore",
				finishing: "Afwerking",
				certification: "Certificering",
				production: "Productie",
				industry: "Industrie"
			}
		},
		servicesPage: {
			breadcrumb: "Diensten",
			heroTitle: "ONZE ",
			heroAccent: "DIENSTEN",
			heroText: "Van ontwerp en engineering tot productie, coating en montage - FerroWorks ontzorgt u volledig in metaalmaatwerk van A tot Z.",
			stats: [
				{
					label: "Jaar ervaring",
					sub: "in metaalmaatwerk"
				},
				{
					label: "Eigen productie",
					sub: "zonder onderaannemers"
				},
				{
					label: "Volledig ontzorgd",
					sub: "van ontwerp tot montage"
				}
			],
			moreInfo: "MEER INFORMATIE"
		},
		sectorsPage: {
			breadcrumb: "Sectoren",
			heroTitle: "STAAL, RVS & ALU ",
			heroAccent: "IN ELKE SECTOR",
			heroText: "FerroWorks levert maatwerk metaaloplossingen voor bouw, industrie, architectuur en maritieme toepassingen. Altijd vakkundig, altijd op maat.",
			sectorLabel: "SECTOR",
			relatedEyebrow: "OOK INTERESSANT",
			relatedTitle: "ONZE ",
			relatedAccent: "DIENSTEN",
			moreInfo: "→ Meer info"
		},
		aboutPage: {
			breadcrumb: "Over Ons",
			heroTitle: "VORMGEVERS ",
			heroAccent: "IN METAAL",
			heroText: "FerroWorks begeleidt metaalprojecten van ontwerp en engineering tot productie en montage. Specialist in maatwerk Staal, RVS en Aluminium.",
			storyEyebrow: "ONS VERHAAL",
			servicesEyebrow: "ONZE DIENSTEN",
			servicesTitle: "WAT FERROWORKS",
			servicesAccent: "VOOR JE DOET",
			whyEyebrow: "WAAROM FERROWORKS",
			whyTitle: "WAT ONS ",
			whyAccent: "ANDERS MAAKT",
			teamEyebrow: "ONS TEAM",
			sectorsEyebrow: "WAT WE BOUWEN",
			sectorsTitle: "ONZE ",
			sectorsAccent: "SECTOREN",
			certEyebrow: "ONZE CERTIFICERINGEN",
			certTitle: "GECERTIFICEERD ",
			certAccent: "VCA, EN-1090 & CE",
			certs: [
				{
					code: "VCA",
					label: "Veiligheid, gezondheid & milieu"
				},
				{
					code: "EN-1090",
					label: "Staalconstructies"
				},
				{
					code: "CE",
					label: "Conformiteit & veiligheidsstandaard"
				}
			],
			sectors: [
				{
					naam: "Bouw & Utiliteit",
					diensten: [
						"Staalconstructies",
						"Standaard hekwerken",
						"Prefab balkons"
					]
				},
				{
					naam: "Industrie",
					diensten: [
						"Machinebouw",
						"Maatwerk staalconstructies",
						"Industriële installaties",
						"Laswerkzaamheden op locatie"
					]
				},
				{
					naam: "Architectuur & Design",
					diensten: ["Design trappen", "Interieur- en exterieur maatwerk"]
				},
				{
					naam: "Maritiem",
					diensten: ["Jachtbouw"]
				}
			]
		},
		managedPage: { noContent: "Geen inhoud ingesteld." }
	},
	en: {
		nav: {
			overOns: "About",
			diensten: "Services",
			sectoren: "Sectors",
			projecten: "Projects",
			blog: "Blog",
			contact: "Contact",
			cta: "CONTACT US",
			brandTagline: "metalwork",
			menuToggle: "Open menu",
			languageLabel: "Language"
		},
		common: {
			home: "Home",
			readMore: "READ MORE",
			readArticle: "READ ARTICLE",
			getQuote: "REQUEST A QUOTE",
			contactUs: "CONTACT US",
			callUs: "CALL US",
			startProject: "READY TO",
			startProjectAccent: "GET STARTED?",
			startProjectText: "Send your drawing or contact us - we respond within 24 hours.",
			loading: "Loading..."
		},
		footer: {
			rights: "© FerroWorks. All Rights Reserved | Marketing by",
			vacancies: "CAREERS",
			machinePark: "MACHINE PARK",
			privacy: "PRIVACY POLICY",
			terms: "TERMS & CONDITIONS"
		},
		contactPage: {
			breadcrumb: "Contact",
			sendMessage: "SEND A MESSAGE",
			replyWithin: "WE RESPOND ",
			replyWithinAccent: "WITHIN 24 HOURS",
			successTitle: "Message received!",
			successText: "Thank you for your message. We will get back to you as soon as possible.",
			fieldName: "Name *",
			fieldCompany: "Company",
			fieldEmail: "Email address *",
			fieldPhone: "Phone",
			fieldMessage: "Message *",
			fieldAttachment: "Drawing / attachment",
			placeholderName: "Your name",
			placeholderCompany: "Your company name",
			placeholderEmail: "your@email.com",
			placeholderPhone: "+31 ...",
			placeholderMessage: "Describe your project or question...",
			uploadPrompt: "Drop a file or ",
			uploadAction: "click to upload",
			uploadTypes: "PDF, DWG, DXF, JPG, PNG",
			send: "SEND MESSAGE",
			sending: "SENDING...",
			details: "CONTACT DETAILS",
			reachable: "DIRECTLY ",
			reachableAccent: "AVAILABLE",
			phone: "Phone",
			email: "Email",
			address: "Address",
			hours: "OPENING HOURS",
			call: "CALL",
			mail: "EMAIL",
			visit: "VISIT",
			mapTitle: "FerroWorks location",
			error: "Sending failed."
		},
		blogPage: {
			heroTitle: "KNOWLEDGE & ",
			heroAccent: "INSIGHTS",
			heroText: "Industry articles, project stories and technical insights from FerroWorks' day-to-day practice.",
			featured: "Featured",
			readTime: "read time",
			allArticles: "ALL ARTICLES",
			recentTitle: "RECENT ",
			recentAccent: "PUBLICATIONS",
			noResults: "No articles found in this category.",
			newsletterEyebrow: "STAY INFORMED",
			newsletterTitle: "RECEIVE OUR ",
			newsletterAccent: "NEWSLETTER",
			newsletterText: "New articles, project updates and technical tips - straight to your inbox.",
			newsletterSuccess: "Subscription successful! ✓",
			newsletterCta: "SUBSCRIBE",
			newsletterError: "Subscription failed.",
			ctaTitle: "HAVE A PROJECT ",
			ctaAccent: "IN MIND?",
			ctaText: "Get in touch - we would love to think along with you.",
			categories: {
				all: "All",
				craftsmanship: "Craftsmanship",
				offshore: "Offshore",
				finishing: "Finishing",
				certification: "Certification",
				production: "Production",
				industry: "Industry"
			}
		},
		servicesPage: {
			breadcrumb: "Services",
			heroTitle: "OUR ",
			heroAccent: "SERVICES",
			heroText: "From design and engineering to production, coating and installation - FerroWorks supports your custom metal project from A to Z.",
			stats: [
				{
					label: "Years of experience",
					sub: "in custom metalwork"
				},
				{
					label: "In-house production",
					sub: "without subcontractors"
				},
				{
					label: "Complete support",
					sub: "from design to installation"
				}
			],
			moreInfo: "MORE INFORMATION"
		},
		sectorsPage: {
			breadcrumb: "Sectors",
			heroTitle: "STEEL, STAINLESS & ALU ",
			heroAccent: "FOR EVERY SECTOR",
			heroText: "FerroWorks delivers custom metal solutions for construction, industry, architecture and maritime applications. Always skilled, always tailored.",
			sectorLabel: "SECTOR",
			relatedEyebrow: "ALSO INTERESTING",
			relatedTitle: "OUR ",
			relatedAccent: "SERVICES",
			moreInfo: "→ More info"
		},
		aboutPage: {
			breadcrumb: "About",
			heroTitle: "METAL ",
			heroAccent: "MAKERS",
			heroText: "FerroWorks guides metal projects from design and engineering to production and installation. Specialists in custom Steel, Stainless Steel and Aluminium.",
			storyEyebrow: "OUR STORY",
			servicesEyebrow: "OUR SERVICES",
			servicesTitle: "WHAT FERROWORKS",
			servicesAccent: "DOES FOR YOU",
			whyEyebrow: "WHY FERROWORKS",
			whyTitle: "WHAT MAKES US ",
			whyAccent: "DIFFERENT",
			teamEyebrow: "OUR TEAM",
			sectorsEyebrow: "WHAT WE BUILD",
			sectorsTitle: "OUR ",
			sectorsAccent: "SECTORS",
			certEyebrow: "OUR CERTIFICATIONS",
			certTitle: "CERTIFIED ",
			certAccent: "VCA, EN-1090 & CE",
			certs: [
				{
					code: "VCA",
					label: "Safety, health and environment"
				},
				{
					code: "EN-1090",
					label: "Steel and aluminium structures"
				},
				{
					code: "CE",
					label: "Conformity and safety standard"
				}
			],
			sectors: [
				{
					naam: "Construction & Utilities",
					diensten: [
						"Steel structures",
						"Standard guardrails",
						"Prefab balconies"
					]
				},
				{
					naam: "Industry",
					diensten: [
						"Machine building",
						"Custom steel structures",
						"Industrial installations",
						"On-site welding"
					]
				},
				{
					naam: "Architecture & Design",
					diensten: ["Design stairs", "Interior and exterior custom work"]
				},
				{
					naam: "Maritime",
					diensten: ["Yacht building"]
				}
			]
		},
		managedPage: { noContent: "No content configured yet." }
	}
};
//#endregion
//#region src/i18n/LanguageContext.jsx
var LanguageContext = createContext(null);
function getValueByPath(obj, path) {
	return path.split(".").reduce((acc, key) => {
		if (acc && Object.prototype.hasOwnProperty.call(acc, key)) return acc[key];
	}, obj);
}
function LanguageProvider({ children }) {
	const location = useLocation();
	const navigate = useNavigate();
	const localeFromPath = getLocaleFromPathname(location.pathname);
	const [language, setLanguageState] = useState(localeFromPath);
	useEffect(() => {
		setLanguageState(localeFromPath);
	}, [localeFromPath]);
	useEffect(() => {
		if (typeof document !== "undefined") {
			document.documentElement.lang = language;
			window.localStorage.setItem("ferroworks_locale", language);
		}
	}, [language]);
	const value = useMemo(() => {
		const t = (key, fallback = "") => {
			const found = getValueByPath(translations[language] || {}, key);
			if (typeof found === "string") return found;
			return fallback || key;
		};
		const setLanguage = (nextLanguage) => {
			const targetLanguage = nextLanguage || "nl";
			setLanguageState(targetLanguage);
			if (location.pathname.startsWith("/admin")) return;
			navigate(localizePath(getCanonicalPathname(location.pathname), targetLanguage), { replace: false });
		};
		return {
			language,
			setLanguage,
			supportedLanguages: SUPPORTED_LANGUAGES,
			canonicalPath: getCanonicalPathname(location.pathname),
			localizePath: (pathname, locale = language) => localizePath(pathname, locale),
			t
		};
	}, [
		language,
		location.pathname,
		navigate
	]);
	return /* @__PURE__ */ jsx(LanguageContext.Provider, {
		value,
		children
	});
}
function useLanguage() {
	const ctx = useContext(LanguageContext);
	if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
	return ctx;
}
//#endregion
//#region src/cms/defaultContent.js
var DEFAULT_CMS = {
	site: {
		naam: "FerroWorks",
		tagline: "Metaalmaatwerk",
		tel: "+31 (6) 20 87 50 37",
		email: "info@ferro.works",
		adres: "Rijneveld 83a, 2771 XW Boskoop, Netherlands",
		kvk: "12345678",
		btw: "NL123456789B01",
		website: "https://ferro.works",
		linkedin: "linkedin.com/company/ferroworks",
		instagram: "",
		facebook: "",
		metaTitle: "FerroWorks | Metaalbewerking Boskoop & Constructies",
		metaDesc: "FerroWorks is een metaalbewerkingsbedrijf in Boskoop voor staal, RVS en aluminium. Wij leveren engineering, constructies, productie, coating en montage."
	},
	hero: {
		line1: "VORMGEVERS IN METAAL UIT BOSKOOP.",
		line2: "VAN ONTWERP TOT MONTAGE.",
		subtitle: "Vanuit Boskoop (Zuid-Holland) begeleidt FerroWorks metaalprojecten van ontwerp en engineering\ntot productie en montage. Specialist in Staal, RVS & Aluminium.",
		cta: "VRAAG EEN OFFERTE AAN",
		ctaLink: "/contact",
		cta2: "NEEM CONTACT OP",
		ctaLink2: "/contact",
		checkItems: [
			"Ruim 15 jaar ervaring",
			"VCA, EN-1090 & CE gecertificeerd",
			"Staal, RVS & Aluminium maatwerk",
			"Ontwerp, productie & montage"
		],
		image: null
	},
	stats: [
		{
			number: "15+",
			desc: "jaar ervaring in metaalmaatwerk"
		},
		{
			number: "3",
			desc: "materialen: Staal, RVS & Aluminium"
		},
		{
			number: "100%",
			desc: "eigen productie, geen onderaannemers"
		},
		{
			number: "A-Z",
			desc: "van ontwerp en engineering tot montage"
		}
	],
	proofStats: {
		eyebrow: "Bewezen resultaat",
		title: "VOORUITDENKEN SCHEELT GELD ÉN TIJD",
		subtitle: "Bij een recent project herzagen we de materiaalkeuze en verbindingstechniek al in de ontwerpfase. Het resultaat:",
		note: "Voorbeeldproject voor metaalbouw — schriftelijke case study met tekeningen en toelichting.",
		caseStudyLink: "/projecten",
		caseStudyLabel: "Lees de volledige case study",
		items: [
			{
				val: "15%",
				label: "lagere offerteprijs door slimme materiaalkeuze"
			},
			{
				val: "33%",
				label: "kortere doorlooptijd, geen thermisch verzinken nodig"
			},
			{
				val: "6x",
				label: "snellere productie door herontwerp van de verbindingen"
			},
			{
				val: "0",
				label: "verrassingen tijdens montage door vooraf doordacht ontwerp"
			}
		]
	},
	testimonials: {
		eyebrow: "Klanten aan het woord",
		title: "WAT OPDRACHTGEVERS ZEGGEN",
		items: [{
			stars: 5,
			quote: "FerroWorks denkt actief mee over een goedkopere en snellere oplossing — precies wat je wilt van een staalbouwpartner.",
			author: "— [Klantnaam], projectleider bij [Bedrijf]"
		}, {
			stars: 5,
			quote: "Korte lijnen, duidelijke planning en geen verrassingen achteraf.",
			author: "— [Klantnaam], Donker Groep"
		}]
	},
	featuredCaseStudy: {
		eyebrow: "Uitgelicht project",
		title: "MEETBUIZEN T.B.V. VLOEISTOFTANK",
		sectorTag: "INDUSTRIE",
		itemTitle: "Maatwerk meetbuizen voor een vloeistoftank",
		description: "Voor deze klant produceerden we maatwerk meetbuizen op basis van de specifieke eisen van de tankinstallatie — inclusief materiaalkeuze en toleranties.",
		image: null
	},
	teamSection: {
		eyebrow: "Wie zijn wij",
		title: "PERSOONLIJK CONTACT, GEEN CALL CENTER",
		items: [{
			name: "Michel",
			role: "TEKENAAR — ONTWERP & CALCULATIE",
			bio: "Verantwoordelijk voor ontwerp, calculatie en het eerste contact met opdrachtgevers.",
			image: ""
		}, {
			name: "Richard",
			role: "VOORMAN — PRODUCTIE & MONTAGE",
			bio: "Bewaakt kwaliteit en planning van werkplaats tot montage op locatie, dagelijks aanspreekpunt tijdens de uitvoering.",
			image: ""
		}]
	},
	ctaSection: {
		title: "KLAAR VOOR EEN PROJECT DAT LOOPT ZOALS AFGESPROKEN?",
		subtitle: "Neem contact op en ontdek hoe FerroWorks uw project van ontwerp tot resultaat begeleidt — zonder dat u zelf voor verrassingen komt te staan.",
		ctaLabel: "NEEM CONTACT OP",
		ctaLink: "/contact",
		tagline: "Metaalbewerking & Staalconstructies in Zuid-Holland"
	},
	watFerna: {
		eyebrow: "Werkwijze",
		title: "WAT FERROWORKS VOOR JE DOET",
		subtitle: "Geen losse deelopdrachten, maar één partij die het hele traject overziet — van eerste schets tot montage op locatie.",
		items: [
			{
				title: "Heldere afspraken, geen gesprek dat u niet wilde voeren",
				desc: "Vooraf een vaste prijsafspraak en planning. Zo hoeft u zelf nooit aan uw opdrachtgever te hoeven uitleggen waarom het meerwerk werd of uitliep."
			},
			{
				title: "Eén aanspreekpunt van ontwerp tot montage",
				desc: "Geen versnipperde partijen waar u zelf de coördinatie en het risico van draagt. Engineering, productie en montage lopen bij ons als één traject."
			},
			{
				title: "Vooraf doordacht, niet halverwege ontdekt",
				desc: "Wij denken mee over materiaalkeuze en verbindingstechniek vóórdat er geproduceerd wordt. Dat bespaart tijd en geld — en voorkomt dat een keuze pas tijdens productie aan het licht komt."
			}
		]
	},
	anders: {
		items: [
			{
				title: "GROOT GENOEG OM REGIE TE VOEREN",
				desc: "Wij hebben de slagkracht en expertise om technische metaalprojecten volledig te realiseren."
			},
			{
				title: "KLEIN GENOEG OM DIRECT TE SCHAKELEN",
				desc: "Direct contact, snel schakelen en meebewegen met jouw planning."
			},
			{
				title: "PERSOONLIJK GENOEG OM VOORUIT TE DENKEN",
				desc: "We adviseren, optimaliseren en zorgen dat jouw project van begin tot eind klopt."
			}
		],
		image: null
	},
	projecten: [
		{
			title: "Hekwerk Amsterdam De Pijp rvs balustrade op maat",
			desc: "Maatwerk RVS balustrade en hekwerk vervaardigd voor een residentieel project in Amsterdam De Pijp, inclusief poedercoating en montage op locatie.",
			category: "Bouw & Utiliteit",
			regio: "Amsterdam",
			image: null
		},
		{
			title: "MEETBUIZEN T.B.V. VLOEISTOFTANK",
			desc: "Voor deze klant hebben we maatwerk meetbuizen ten behoeve van een vloeistoftank geproduceerd inclusief materiaalkeuze en toleranties.",
			category: "Industrie",
			regio: "Boskoop e.o.",
			image: null
		},
		{
			title: "STAALCONSTRUCTIE OFFSHORE PLATFORM",
			desc: "Complexe staalconstructie vervaardigd voor een offshore platform, volledig Lloyd's-gecertificeerd en C5-M gecoat.",
			category: "Maritiem",
			regio: "Den Haag",
			image: null
		},
		{
			title: "PIJPLEIDINGWERK PETROCHEMIE",
			desc: "Maatwerkpiping en koppelstukken geleverd voor een raffinaderij in de petrochemische sector conform strenge normen.",
			category: "Industrie",
			regio: "Rotterdam",
			image: null
		},
		{
			title: "TANKBOUW INDUSTRIEEL COMPLEX",
			desc: "Walsdelen, daksecties en mangaten geproduceerd voor een groot industrieel tankbouwproject.",
			category: "Industrie",
			regio: "Zuid-Holland",
			image: null
		}
	],
	faqSection: {
		eyebrow: "Veelgestelde vragen",
		title: "WAT KLANTEN ONS VAAK VRAGEN",
		subtitle: "Directe, volledige antwoorden — zichtbaar voor bezoekers én leesbaar voor zoekmachines en AI-assistenten."
	},
	faq: [
		{
			q: "Wat kost een staalconstructie op maat?",
			a: "De kosten van een staalconstructie zijn afhankelijk van onder andere het gewicht, de complexiteit, materiaalkeuze, conservering en montage. Een heldere offerte start met een 2D of 3D ontwerp, waarna wij een vaste prijsopgave berekenen zonder verrassingen achteraf."
		},
		{
			q: "Kan ik mijn bestaande balkon laten vergroten of uitbreiden?",
			a: "Ja, het vergroten van een bestaand balkon is vaak mogelijk met een stalen draagconstructie of uitbreidingsframe. Wij beoordelen de constructieve situatie, verzorgen de berekeningen en voeren de montage veilig uit."
		},
		{
			q: "Wat kost het uitbreiden van een balkon?",
			a: "Dit hangt af van de afmetingen, de benodigde verankering aan de gevel en de gewenste afwerking (zoals hekwerk en vloerafwerking). Neem contact op voor een gerichte calculatie op basis van uw situatie."
		},
		{
			q: "Maken jullie complete stalen balkonconstructies op maat?",
			a: "Ja, wij ontwerpen, produceren en monteren complete balkonconstructies conform EN-1090 en CE-certificering, inclusief trappen, leuningen en vlonders."
		},
		{
			q: "WIJ HEBBEN AL EEN VASTE STAALPARTNER. WAAROM ZOUDEN WE MET FERROWORKS PRATEN?",
			a: "Omdat FerroWorks zich richt op de complexe, maatwerk opdrachten die vaak buiten het profiel van een standaard staalpartner vallen. We werken snel, nauwkeurig en volledig in eigen beheer — zonder onderaannemers."
		},
		{
			q: "ZIJN JULLIE GROOT GENOEG VOOR ONZE PROJECTEN?",
			a: "Met ons gespecialiseerde team van vakmensen en een modern machinepark zijn we toegerust voor complexe industriële en bouwprojecten. Gecertificeerd voor veeleisende opdrachtgevers."
		},
		{
			q: "WELKE CERTIFICERINGEN HEEFT FERROWORKS?",
			a: "FerroWorks is VCA-gecertificeerd en voldoet aan de EN-1090 norm voor staal- en aluminiumconstructies. We leveren volledige documentatie en CE-certificering mee."
		},
		{
			q: "HOE ZEKER IS DE LEVERTIJD VAN 2 TOT 4 WEKEN?",
			a: "De levertijd van 2 tot 4 weken is een vaste afspraak. Doordat alles in eigen werkplaats gebeurt, hebben we volledige controle over planning en kwaliteit."
		}
	],
	clientLogos: { items: [
		{
			alt: "Scope",
			image: null
		},
		{
			alt: "Donker Groep",
			image: null
		},
		{
			alt: "Van der Plas",
			image: null
		},
		{
			alt: "Rondeltap Tuinen",
			image: null
		},
		{
			alt: "Ivens",
			image: null
		},
		{
			alt: "VolkerWessels",
			image: null
		}
	] },
	sectorenHighlight: {
		title: "ONZE SECTOREN",
		subtitle: "Vier sectoren, één manier van werken: vooraf doordacht, zodat het resultaat overeenkomt met wat is afgesproken.",
		cardCtaLabel: "LEES MEER",
		cardCtaLink: "/sectoren",
		bottomCtaLabel: "MEER INFORMATIE",
		bottomCtaLink: "/sectoren"
	},
	uwProject: {
		titleAccent: "UW PROJECT IN",
		titleMain: "GOEDE HANDEN",
		text1: "FerroWorks is opgericht als familiebedrijf en werkt nog steeds zo. Korte lijnen, persoonlijke betrokkenheid, één partner voor het volledige traject.",
		text2: "Van ontwerp en engineering tot productie, coating en montage op locatie. Specialist in maatwerk staal, RVS en aluminium projecten voor industrie, bouw, architectuur en maritiem.",
		ctaLabel: "NEEM CONTACT OP",
		ctaLink: "/contact",
		image1: null,
		image2: null,
		image3: null
	},
	overOns: {
		verhaal: {
			title1: "HET VAKMANSCHAP ACHTER",
			title2: "FERROWORKS",
			tekst1: "Vast team in Boskoop, met brede ervaring in staal, RVS en aluminium — de mensen die dagelijks in de werkplaats en achter de tekentafel staan, en die verantwoordelijk zijn voor wat er bij u wordt opgeleverd.",
			tekst2: "Specialist in maatwerk staal, RVS en aluminium voor industrie, bouw & utiliteit, architectuur & design en maritieme toepassingen.",
			tekst3: "Heldere afspraken, transparante kosten en één aanspreekpunt van begin tot eind. Dat is hoe wij werken.",
			heroImage: null,
			image1: null,
			image2: null
		},
		timeline: [
			{
				badge: "2008",
				title: "Start in het vak",
				text: "Begonnen in loondienst bij een staalproductiebedrijf — de eerste stappen in het vak."
			},
			{
				badge: "2010",
				title: "Start in de luxe superjachtbouw",
				text: "De basis: precisiewerk en hoge kwaliteitseisen in de bouw van luxe jachten."
			},
			{
				badge: "2016",
				title: "Doorgroei naar techniek & werkvoorbereiding",
				text: "Van productie naar technisch tekenwerk en werkvoorbereiding — de vertaalslag maken van ontwerp naar uitvoering."
			},
			{
				badge: "2020",
				title: "Verbreding naar de staalbouw",
				text: "Jarenlange ervaring opgebouwd in calculatie, projectbeheer en aansturing bij diverse toonaangevende staalbouwbedrijven."
			},
			{
				badge: "2025",
				title: "Oprichting FerroWorks",
				text: "Vakmanschap en ervaring gebundeld in een eigen bedrijf, met vast team en eigen werkplaats in Boskoop."
			},
			{
				badge: "Vandaag (2026)",
				title: "Vast team van 4",
				text: "Van voortraject tot montage — eigen werkplaats met een vast team: calculatie en engineering, plus een productie- en montageploeg, allemaal onder één dak."
			}
		],
		locations: [
			"Boskoop",
			"Gouda",
			"Alphen aan den Rijn",
			"Waddinxveen",
			"Zoetermeer",
			"Regio Randstad"
		],
		people: [{
			name: "Michel",
			role: "Tekenaar — Ontwerp & Calculatie",
			description: "Verantwoordelijk voor ontwerp, calculatie en het eerste contact met opdrachtgevers.",
			quote: "Een goed ontwerp voorkomt negen van de tien verrassingen op de bouwplaats.",
			image: null
		}, {
			name: "Richard",
			role: "Voorman — Productie & Montage",
			description: "Bewaakt kwaliteit en planning van werkplaats tot montage op locatie, dagelijks aanspreekpunt tijdens de uitvoering.",
			quote: null,
			image: null
		}],
		team: [{
			name: "Michel",
			role: "Tekenaar — Ontwerp & Calculatie",
			description: "Verantwoordelijk voor ontwerp, calculatie en het eerste contact met opdrachtgevers.",
			quote: "Een goed ontwerp voorkomt negen van de tien verrassingen op de bouwplaats.",
			image: null
		}, {
			name: "Richard",
			role: "Voorman — Productie & Montage",
			description: "Bewaakt kwaliteit en planning van werkplaats tot montage op locatie, dagelijks aanspreekpunt tijdens de uitvoering.",
			quote: null,
			image: null
		}],
		waarden: [
			{
				title: "We bellen liever dan mailen",
				text: "Bij twijfel over een detail pakken we de telefoon � dat scheelt dagen wachten op een reactie.",
				number: "01"
			},
			{
				title: "Dezelfde persoon van schets tot montage",
				text: "Geen wisselende contactpersonen per fase van het project.",
				number: "02"
			},
			{
				title: "We zeggen ook wel eens nee",
				text: "Past een idee niet binnen budget of planning, dan zeggen we dat vooraf � niet achteraf.",
				number: "03"
			},
			{
				title: "Vast bezoek aan de werkplaats",
				text: "Grotere projecten kunnen op afspraak de werkplaats in Boskoop bezoeken.",
				number: "04"
			}
		],
		watWeDoen: {
			items: [
				"Heldere afspraken, zonder verrassingen.",
				"Totaal ontzorgen van ontwerp tot montage.",
				"Reparatie en onderhoud op locatie.",
				"Advies en ondersteuning bij ontwerp en uitvoerbaarheid.",
				"Ã‰én partner voor het volledige traject.",
				"Maakbaar, praktisch en doordacht.",
				"Transparant in kosten en planning."
			],
			image: null
		},
		andersItems: [
			{
				title: "GROOT GENOEG OM REGIE TE VOEREN",
				desc: "Wij hebben de slagkracht en expertise om technische metaalprojecten volledig te realiseren."
			},
			{
				title: "KLEIN GENOEG OM DIRECT TE SCHAKELEN",
				desc: "Direct contact, snel schakelen en meebewegen met jouw planning."
			},
			{
				title: "PERSOONLIJK GENOEG OM VOORUIT TE DENKEN",
				desc: "We adviseren, optimaliseren en zorgen dat jouw project van begin tot eind klopt."
			}
		],
		team: {
			title1: "VAKMANNEN MET",
			title2: "ÉÉN DOEL",
			tekst1: "Ons team bestaat uit gespecialiseerde metaalbewerkers, lassers, engineers en projectleiders. Elk met diepgaande kennis van staal, RVS en aluminium.",
			tekst2: "Wij werken nauw samen met onze klanten: van de eerste tekening tot de laatste bout op locatie. Altijd één aanspreekpunt, altijd persoonlijk.",
			items: [
				"Ruim 15 jaar ervaring in metaalmaatwerk",
				"Maakbaar, praktisch en doordacht",
				"Reparatie en onderhoud op locatie"
			],
			image1: null,
			image2: null,
			image3: null
		},
		ctaEyebrow: "KLAAR OM TE STARTEN?",
		ctaTitle: "MAAK VAN JOU IDEE EEN PROJECT",
		ctaSubtitle: "Neem contact op en ontdek hoe FerroWorks uw project van ontwerp tot resultaat begeleidt — zonder dat u zelf voor verrassingen komt te staan.",
		ctaButton: "NEEM CONTACT OP",
		ctaLink: "/contact",
		ctaSecondaryLabel: "ONZE DIENSTEN",
		ctaSecondaryLink: "/diensten"
	},
	diensten: [
		{
			id: "engineering",
			nr: "01",
			title: "Engineering & Ontwerp",
			subtitle: "Van eerste schets tot goedgekeurde productietekening",
			excerpt: "Elk project begint met een goed ontwerp. Onze engineers werken met moderne CAD-software en vertalen uw wensen naar haalbare, maakbare productietekeningen.",
			checklist: "2D- en 3D-tekeningen (CAD/CAM)\nConstructieve berekeningen\nMateriaalkeuze en kostenadvies\nToetsing op maakbaarheid\nGoedkeuringsproces met de opdrachtgever",
			body: "Een goed metaalproject begint niet in de werkplaats — het begint op de tekentafel. Bij FerroWorks beschikken we over een eigen engineeringsafdeling die uw idee of specificatie omzet naar een volledig uitgewerkte, maakbare productietekening.\n\nOf u nu aankomt met een gedetailleerde constructietekening, een ruwe schets op papier of enkel een idee — wij werken het uit. We stellen gerichte vragen om uw toepassing, belasting, omgeving en eindgebruik goed te begrijpen.\n\nWerkt u met een extern constructiebedrijf of architect? Dan stemmen wij direct met hen af. We brengen de uitvoerbaarheid in vanuit de fabrikant — zodat wat op papier staat ook echt te maken is.",
			image: null
		},
		{
			id: "productie",
			nr: "02",
			title: "Productie in eigen beheer",
			subtitle: "Volledig machinepark, geen uitbesteding",
			excerpt: "In onze moderne werkplaats in Roosendaal beschikken we over een volledig machinepark voor het verwerken van staal, RVS en aluminium.",
			checklist: "Zaag- en lasersnijwerk\nBoren, frezen en knippen\nGecertificeerd lassen (MIG/MAG, TIG, WIG)\nBuigen en walsen\nPrefab-productie en maatwerk in alle series",
			body: "In onze moderne werkplaats beschikken we over een volledig machinepark. Wij besteden niets uit — alles wordt bij ons in eigen beheer geproduceerd, van de eerste zaagsnede tot de laatste lassnaad.\n\nOf het nu gaat om enkelstuks maatwerk of grotere series — FerroWorks heeft de capaciteit en expertise om uw project efficiënt en nauwkeurig te produceren.\n\nOns team van gecertificeerde lassers werkt met staal, RVS en aluminium. We beheersen alle gangbare lasmethodes: MIG/MAG, TIG en WIG.",
			image: null
		},
		{
			id: "coating",
			nr: "03",
			title: "Coating & Afwerking",
			subtitle: "Meerlaagse coatingsystemen conform ISO 12944",
			excerpt: "Een goede afwerking beschermt uw constructie en bepaalt de uitstraling. FerroWorks adviseert de juiste coatingoplossing.",
			checklist: "Stralen tot Sa2,5\nZinkrijke of epoxy grondlaag\nNatlak voor grote constructies\nPoedercoating seriematig\nRVS-polijsten\nGalvaniseren",
			body: "Een coating is meer dan een verflaag. Het is de bescherming van uw investering. FerroWorks adviseert het juiste coatingsysteem op basis van de omgeving, belasting en gewenste levensduur.\n\nWij stralen, gronden en lakken in eigen beheer. Van zinkrijke grondlagen voor offshore toepassingen tot poedercoating voor architecturale elementen — we dekken het volledige spectrum.\n\nAlle coatingsystemen worden toegepast conform ISO 12944, de internationale norm voor corrosieprotectie van staalconstructies.",
			image: null
		},
		{
			id: "montage",
			nr: "04",
			title: "Montage op locatie",
			subtitle: "Eigen gecertificeerde montageploeg",
			excerpt: "Onze montageploeg plaatst uw constructie op locatie, van eenvoudige hekwerken tot complexe staalconstructies op hoogte.",
			checklist: "Eigen montageploeg, gecertificeerd VCA\nMontage van staal, RVS en aluminium\nKraanbegeleiding en veiligheidsbeheer\nAansluitlassen en correcties op locatie\nEindinspectie en opleverdossier",
			body: "Productie is pas compleet als uw constructie op de juiste plek staat. Onze eigen montageploeg plaatst alles op locatie — van eenvoudige hekwerken tot complexe staalconstructies op hoogte.\n\nWe werken VCA-gecertificeerd en nemen alle veiligheidsmaatregelen in acht. Onze monteurs zijn opgeleid voor werken op hoogte, in besloten ruimten en op industrieterreinen.\n\nNa montage voeren we een eindcontrole uit en leveren we een volledig opleverdossier op.",
			image: null
		},
		{
			id: "reparatie",
			nr: "05",
			title: "Reparatie & Onderhoud",
			subtitle: "Snel, vakkundig, zonder lange wachttijden",
			excerpt: "Staalconstructies slijten, vervormen of beschadigen. FerroWorks voert reparaties en onderhoud uit.",
			checklist: "Lasreparaties in staal, RVS en aluminium\nHerstel van corrosieschade en coating\nStructurele versterking van bestaande constructies\nSpoedreparaties op locatie mogelijk\nOnderhoudscontracten op aanvraag",
			body: "Staalconstructies slijten, vervormen of beschadigen door gebruik, corrosie of externe invloeden. FerroWorks voert reparaties snel en vakkundig uit — in de werkplaats of op locatie.\n\nWe beoordelen de schade, adviseren de beste aanpak en lossen het op. Van kleine lasreparaties tot structurele versterkingen van bestaande constructies.\n\nHeeft u een noodgeval? Bel ons direct. Spoedreparaties op locatie zijn mogelijk.",
			image: null
		}
	],
	sectoren: [
		{
			id: "bouw",
			nr: "01",
			naam: "Bouw & Utiliteit",
			tagline: "Staalconstructies, hekwerken en prefab balkons voor de bouwsector",
			description: "Staalconstructies, standaard hekwerken en prefab balkons voor bouw- en utiliteitsprojecten.",
			intro: "In de bouw- en utiliteitssector levert FerroWorks staalconstructies die voldoen aan de strengste normen. Van draagframes tot prefab balkons — alles CE-gecertificeerd conform EN-1090.",
			items: "Staalconstructies en draagframes\nStandaard hekwerken\nPrefab balkons en bordessen\nTrappen, leuningen en vluchttrapstructuren\nGevelelementen en kozijnstaal\nCE-gecertificeerd conform EN-1090",
			image: null
		},
		{
			id: "industrie",
			nr: "02",
			naam: "Industrie",
			tagline: "Machinebouw, procesinstallaties en maatwerk staalwerk",
			description: "Machinebouw, maatwerk staalconstructies, industriële installaties en laswerkzaamheden op locatie.",
			intro: "Industriële klanten vertrouwen op FerroWorks voor maatwerk staalconstructies en procesinstallaties. We leveren snel en nauwkeurig, ook op locatie.",
			items: "Machinebouw en machineframes\nMaatwerk staalconstructies\nIndustriële installaties en procesframes\nLaswerkzaamheden op locatie\nRVS voor food- en farmaceutische industrie\nDraagstructuren en mezzanine vloeren",
			image: null
		},
		{
			id: "architectuur",
			nr: "03",
			naam: "Architectuur & Design",
			tagline: "Design trappen, sierwerk en exterieur maatwerk voor architecten",
			description: "Design trappen en interieur- en exterieur maatwerk voor architectuur- en designprojecten.",
			intro: "Architecten en designers kiezen FerroWorks voor maatwerk metaalwerk dat esthetiek en vakmanschap combineert. Van design trappen tot unieke gevelpanelen.",
			items: "Design trappen in staal en RVS\nInterieur- en exterieur maatwerk\nBalustrades en leuningwerken\nSierwerk, poorten en toegangspartijen\nGevelpanelen en bekleding\nCoating en poedercoating in elke RAL-kleur",
			image: null
		},
		{
			id: "maritiem",
			nr: "04",
			naam: "Maritiem",
			tagline: "Jachtbouw, offshore constructies en maritieme coating",
			description: "Maatwerk staal- en aluminium constructies voor jachtbouw en maritieme toepassingen.",
			intro: "Maritieme omstandigheden vereisen het beste materiaal en de beste coating. FerroWorks levert voor jachtbouw, offshore en havenÂ­infrastructuur.",
			items: "Jachtbouw en scheepsinterieurs\nOffshore staal- en RVS-constructies\nDekuitrusting en handrelingen\nAluminium loopbruggen en vlonders\nMaritieme coating (C5-M, ISO 12944)\nReparaties in haven en aan boord",
			image: null
		}
	],
	blog: [
		{
			id: 1,
			title: "Waarom kwaliteitscontrole bij lassen het verschil maakt",
			slug: "kwaliteitscontrole-lassen",
			category: "Vakmanschap",
			date: "8 april 2026",
			readTime: "4 min",
			status: "Gepubliceerd",
			featured: true,
			excerpt: "In de metaalbewerking is lassen een van de meest kritische processen. Een kleine fout in de las kan grote gevolgen hebben voor de veiligheid en levensduur van een constructie. Ontdek hoe FerroWorks kwaliteitscontrole inzet als standaard — niet als uitzondering.",
			body: "Kwaliteitscontrole bij lassen begint niet bij de eindcontrole, maar bij elk stap in het proces. Van de keuze van het lassmateriaal tot de voorbereiding van het basismateriaal.\n\nBij FerroWorks werken we uitsluitend met gecertificeerde lassers die voldoen aan de EN-1090 norm. Iedere las wordt visueel gecontroleerd en — waar vereist — getest met NDO-methoden.\n\nEen kleine afwijking in een las kan grote gevolgen hebben bij belasting. Daarom hanteren we strenge procedures en documentatie bij elk project.",
			image: null
		},
		{
			id: 2,
			title: "Staalconstructies voor offshore: eisen en uitdagingen",
			slug: "staalconstructies-offshore",
			category: "Offshore",
			date: "1 april 2026",
			readTime: "5 min",
			status: "Gepubliceerd",
			featured: false,
			excerpt: "Offshore staalwerk staat bloot aan extreme omstandigheden: zout water, hoge druk en constante mechanische belasting. Wij leggen uit welke materialen en coatings wij inzetten voor duurzame offshore constructies.",
			body: "Offshore staalconstructies worden blootgesteld aan een van de meest agressieve omgevingen denkbaar: zout zeewater, hoge windbelasting en constante mechanische stress.\n\nFerroWorks levert offshore constructies conform NORSOK en ISO 12944 klasse C5-M. We gebruiken uitsluitend gecertificeerde materialen en coatingsystemen die bestand zijn tegen de zwaarste maritieme omstandigheden.\n\nVanaf de engineeringfase houden we rekening met corrosieprotectie, onderhoudsintervallen en toegankelijkheid op locatie.",
			image: null
		},
		{
			id: 3,
			title: "Natlak vs. poedercoating: wat past bij uw project?",
			slug: "natlak-vs-poedercoating",
			category: "Afwerking",
			date: "24 maart 2026",
			readTime: "3 min",
			status: "Gepubliceerd",
			featured: false,
			excerpt: "De keuze tussen natlak en poedercoating heeft invloed op zowel de uitstraling als de beschermingsgraad van een staalconstructie. We zetten de voor- en nadelen van beide methoden op een rij.",
			body: "Natlak en poedercoating zijn beide uitstekende afwerkingsmethoden voor staal, maar ze hebben elk hun eigen toepassingsgebied.\n\nNatlak is ideaal voor grote constructies die niet in een oven passen, voor meerlaagse coatingsystemen en voor toepassingen in agressieve omgevingen. Poedercoating is duurzamer, milieuvriendelijker en geeft een uniforme afwerking — perfect voor seriematige productie.\n\nBij FerroWorks adviseren we altijd de meest geschikte methode op basis van uw specifieke situatie.",
			image: null
		},
		{
			id: 4,
			title: "Lascertificaat verplicht? Alles wat u moet weten over EN-1090",
			slug: "en-1090-certificering",
			category: "Certificering",
			date: "17 maart 2026",
			readTime: "6 min",
			status: "Gepubliceerd",
			featured: false,
			excerpt: "Sinds de invoering van de EN-1090 norm is een lascertificaat voor veel staalconstructies verplicht. Maar wat houdt dat precies in, en wanneer is het van toepassing? FerroWorks legt het u helder uit.",
			body: "De EN-1090 norm is de Europese standaard voor de fabricage van staal- en aluminiumconstructies. Constructies die vallen onder de CE-markeringsplicht moeten door een gecertificeerde fabrikant worden geproduceerd.\n\nFerroWorks is gecertificeerd conform EN-1090-2 voor uitvoeringsklasse EXC2. Dit betekent dat onze constructies voldoen aan de strengste Europese eisen voor dragende staalconstructies.\n\nVraagt u zich af of uw project EN-1090 certificering vereist? Neem contact op — wij adviseren u graag.",
			image: null
		},
		{
			id: 5,
			title: "Van tekening tot product: zo werkt ons productieproces",
			slug: "productieproces-ferroworks",
			category: "Productie",
			date: "10 maart 2026",
			readTime: "4 min",
			status: "Gepubliceerd",
			featured: false,
			excerpt: "Hoe gaat een metaalproject van CAD-tekening naar afgewerkt product? We nemen u stap voor stap mee door het productieproces van FerroWorks: van intake en engineering tot productie, afwerking en montage.",
			body: "Elk FerroWorks project doorloopt dezelfde stappen: intake, engineering, productie, coating en montage. Door alles in eigen beheer te doen, houden we grip op kwaliteit en planning in elke fase.\n\nNa de intake en goedkeuring van tekeningen gaat het product de werkplaats in. Onze CNC-machines zorgen voor nauwkeurige zaag- en freeswerk. Daarna volgt het lassen, stralen en coaten.\n\nHet eindproduct wordt gecontroleerd, opgeslagen en door onze montageploeg op locatie geplaatst.",
			image: null
		},
		{
			id: 6,
			title: "Maatwerk staal voor de industrie: 5 veelgemaakte fouten vermeden",
			slug: "maatwerk-staal-industrie",
			category: "Industrie",
			date: "3 maart 2026",
			readTime: "5 min",
			status: "Gepubliceerd",
			featured: false,
			excerpt: "Bij industrieel staalmaatwerk gaat het soms mis — niet door slechte intenties, maar door gebrek aan kennis of slechte communicatie. We bespreken vijf veelgemaakte fouten en hoe u ze kunt voorkomen.",
			body: "Fout 1: te laat betrekken van de fabrikant. Wacht niet tot de tekening klaar is — betrek FerroWorks al vroeg in het ontwerpproces voor advies over maakbaarheid.\n\nFout 2: onvoldoende toleranties specificeren. Staal heeft toleranties. Zorg dat uw tekening haalbare toleranties vermeldt voor de gekozen productietechniek.\n\nFout 3: coating vergeten in het ontwerp. Denk al in het ontwerp na over coating: toegankelijkheid, dikte en methode bepalen mede de constructie.\n\nFout 4: geen rekening houden met montage. Een constructie die in de werkplaats perfect is, maar op locatie moeilijk te plaatsen is, kost tijd en geld.\n\nFout 5: geen duidelijke documentatie. Goede tekeningen en specificaties zijn de basis voor een succesvol project. Investeer in duidelijkheid.",
			image: null
		}
	],
	blogPosts: [],
	contact: {
		hero: {
			title1: "NEEM",
			title2: "CONTACT OP",
			subtitle: "Stuur uw tekening op of stel uw vraag. Wij reageren binnen 24 uur."
		},
		adres: "Rijneveld 83a, 2771 XW Boskoop, Netherlands",
		tel: "+31 (6) 20 87 50 37",
		email: "info@ferro.works",
		openingstijden: "Ma–Vr: 07:30 – 17:00",
		mapEmbed: ""
	},
	pages: [
		{
			key: "home",
			name: "Homepage",
			path: "/",
			metaTitle: "FerroWorks | Metaalbewerking Boskoop & Constructies",
			metaDescription: "FerroWorks is een metaalbewerkingsbedrijf in Boskoop voor staal, RVS en aluminium. Wij leveren engineering, constructies, productie, coating en montage.",
			heroTitle: "",
			heroSubtitle: "",
			heroImage: "",
			body: "",
			isIndexed: true
		},
		{
			key: "about",
			name: "Over Ons",
			path: "/over-ons",
			metaTitle: "Over FerroWorks | Metaalbedrijf in Boskoop",
			metaDescription: "Leer FerroWorks kennen: een praktisch metaalbedrijf in Boskoop voor engineering, productie, coating en montage van staal, RVS en aluminium.",
			heroTitle: "",
			heroSubtitle: "",
			heroImage: "",
			body: "",
			isIndexed: true
		},
		{
			key: "services",
			name: "Diensten",
			path: "/diensten",
			metaTitle: "Metaalbewerking Diensten | Engineering, Lassen, Coating & Montage",
			metaDescription: "Bekijk FerroWorks diensten: engineering, productie, gecertificeerd lassen, coating, montage op locatie, reparatie en onderhoud.",
			heroTitle: "ONZE DIENSTEN",
			heroSubtitle: "Van ontwerp en engineering tot productie, coating en montage — FerroWorks ontzorgt u volledig in metaalmaatwerk van A tot Z.",
			heroImage: "",
			body: "",
			isIndexed: true
		},
		{
			key: "sectors",
			name: "Sectoren",
			path: "/sectoren",
			metaTitle: "Metaalmaatwerk voor Bouw, Industrie, Architectuur & Maritiem",
			metaDescription: "FerroWorks maakt staal, RVS en aluminium maatwerk voor bouw, industrie, architectuur, design, offshore en maritieme toepassingen.",
			heroTitle: "SECTOREN",
			heroSubtitle: "FerroWorks levert metaalconstructies en maatwerk voor diverse sectoren.",
			heroImage: "",
			body: "",
			isIndexed: true
		},
		{
			key: "projects",
			name: "Projecten",
			path: "/projecten",
			metaTitle: "Projecten | FerroWorks Metaalbewerking",
			metaDescription: "Bekijk FerroWorks projecten in staal, RVS en aluminium: industriële constructies, tankbouw, piping, coating en montage.",
			heroTitle: "PROJECTEN",
			heroSubtitle: "Gerealiseerde metaalprojecten, constructies en maatwerk uit de werkplaats van FerroWorks in Boskoop — geleverd door heel Zuid-Holland en de Randstad.",
			heroImage: "",
			body: "",
			isIndexed: true
		},
		{
			key: "blog",
			name: "Blog",
			path: "/blog",
			metaTitle: "Kennis over Staalconstructies, Lassen & Coating | FerroWorks",
			metaDescription: "Lees technische artikelen over lassen, EN-1090, offshore staalconstructies, coating, productieprocessen en industrieel maatwerk.",
			heroTitle: "",
			heroSubtitle: "",
			heroImage: "",
			body: "",
			isIndexed: true
		},
		{
			key: "contactPage",
			name: "Contact",
			path: "/contact",
			metaTitle: "Contact FerroWorks | Offerte voor Metaalmaatwerk",
			metaDescription: "Neem contact op met FerroWorks in Boskoop voor advies, offerte of technische afstemming over staal, RVS en aluminium maatwerk.",
			heroTitle: "NEEM CONTACT OP",
			heroSubtitle: "Stuur uw tekening op of stel uw vraag. Wij reageren binnen 24 uur.",
			heroImage: "",
			body: "",
			isIndexed: true
		},
		{
			key: "privacy",
			name: "Privacy Policy",
			path: "/privacy-policy",
			metaTitle: "Privacy Policy | FerroWorks",
			metaDescription: "Lees hoe FerroWorks persoonsgegevens verwerkt en beschermt.",
			heroTitle: "PRIVACY POLICY",
			heroSubtitle: "Heldere informatie over welke gegevens wij verwerken en waarom.",
			heroImage: "",
			body: "<h2>1. Wie wij zijn</h2><p>FerroWorks verwerkt persoonsgegevens in het kader van offerteaanvragen, klantcommunicatie en dienstverlening.</p><h2>2. Welke gegevens wij verzamelen</h2><p>Wij verwerken contactgegevens, bedrijfsgegevens en informatie die u actief met ons deelt via formulieren, e-mail of telefonisch contact.</p><h2>3. Waarom wij deze gegevens gebruiken</h2><p>Wij gebruiken deze gegevens om aanvragen te beantwoorden, offertes op te stellen, opdrachten uit te voeren en onze dienstverlening te verbeteren.</p><h2>4. Bewaartermijnen</h2><p>Wij bewaren persoonsgegevens niet langer dan nodig is voor het doel waarvoor ze zijn verzameld, tenzij een wettelijke bewaartermijn geldt.</p><h2>5. Uw rechten</h2><p>U kunt verzoeken om inzage, correctie of verwijdering van uw persoonsgegevens door contact op te nemen via onze contactgegevens op deze website.</p>",
			isIndexed: true
		},
		{
			key: "terms",
			name: "Algemene Voorwaarden",
			path: "/algemene-voorwaarden",
			metaTitle: "Algemene Voorwaarden | FerroWorks",
			metaDescription: "De algemene voorwaarden van FerroWorks.",
			heroTitle: "ALGEMENE VOORWAARDEN",
			heroSubtitle: "De voorwaarden die van toepassing zijn op offertes, leveringen en opdrachten.",
			heroImage: "",
			body: "<h2>1. Toepasselijkheid</h2><p>Deze voorwaarden zijn van toepassing op alle offertes, overeenkomsten en leveringen van FerroWorks.</p><h2>2. Offertes en opdrachten</h2><p>Offertes zijn vrijblijvend tenzij uitdrukkelijk anders vermeld. Een opdracht komt tot stand na schriftelijke bevestiging.</p><h2>3. Levering en uitvoering</h2><p>Opgegeven levertijden zijn indicatief. FerroWorks spant zich in om afspraken zorgvuldig na te komen.</p><h2>4. Betaling</h2><p>Facturen dienen te worden voldaan binnen de overeengekomen betaaltermijn. Bij overschrijding kunnen aanvullende kosten in rekening worden gebracht.</p><h2>5. Aansprakelijkheid</h2><p>Onze aansprakelijkheid is beperkt tot directe schade en tot het bedrag dat in het betreffende geval door onze verzekering wordt gedekt of anderszins contractueel is overeengekomen.</p>",
			isIndexed: true
		}
	],
	seoSettings: {
		global: {
			titleSeparator: "|",
			defaultOgImage: "/whitelogo.png",
			twitterUsername: "",
			organizationType: "LocalBusiness",
			organizationName: "FerroWorks",
			organizationLogo: "/whitelogo.png",
			googleVerification: "S5JVU19_Q7wy7g1FwoGikROogYWaJb1bb6uM9XP7ehs",
			bingVerification: "",
			defaultChangefreq: "weekly",
			defaultPriority: "0.5"
		},
		pages: [
			{
				path: "/",
				focusKeyword: "metaalbewerking Boskoop",
				metaTitle: "Metaalbewerking Boskoop | FerroWorks",
				metaDescription: "Metaalbewerking Boskoop voor staal, RVS en aluminium. FerroWorks levert engineering, productie, coating en montage voor lokale bedrijven.",
				ogTitle: "Metaalbewerking Boskoop | FerroWorks",
				ogDescription: "Engineering, productie, coating en montage voor staal, RVS en aluminium in Boskoop en omgeving.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "WebPage",
				sitemapChangefreq: "weekly",
				sitemapPriority: "1.0"
			},
			{
				path: "/over-ons",
				focusKeyword: "metaalbedrijf Boskoop",
				metaTitle: "Metaalbedrijf Boskoop | FerroWorks",
				metaDescription: "Metaalbedrijf Boskoop met korte lijnen, eigen productie en gecertificeerde lassers voor staal, RVS en aluminium projecten in Nederland.",
				ogTitle: "Metaalbedrijf Boskoop | FerroWorks",
				ogDescription: "Maak kennis met FerroWorks, lokaal metaalbedrijf voor maatwerk constructies in Boskoop.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "AboutPage",
				sitemapChangefreq: "weekly",
				sitemapPriority: "0.8"
			},
			{
				path: "/diensten",
				focusKeyword: "metaalbewerking diensten",
				metaTitle: "Metaalbewerking diensten | FerroWorks",
				metaDescription: "Metaalbewerking diensten voor engineering, lassen, coating, montage en onderhoud. FerroWorks helpt bedrijven in Nederland van tekening tot oplevering.",
				ogTitle: "Metaalbewerking diensten | FerroWorks",
				ogDescription: "Van engineering tot montage: metaalbewerking diensten voor Nederlandse bedrijven.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "Service",
				sitemapChangefreq: "weekly",
				sitemapPriority: "0.9"
			},
			{
				path: "/sectoren",
				focusKeyword: "staalconstructies Nederland",
				metaTitle: "Staalconstructies Nederland | FerroWorks",
				metaDescription: "Staalconstructies Nederland voor bouw, industrie, architectuur en maritieme projecten. FerroWorks levert maatwerk in staal, RVS en aluminium.",
				ogTitle: "Staalconstructies Nederland | FerroWorks",
				ogDescription: "Maatwerk staalconstructies voor bouw, industrie, architectuur en maritieme projecten.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "WebPage",
				sitemapChangefreq: "weekly",
				sitemapPriority: "0.8"
			},
			{
				path: "/projecten",
				focusKeyword: "metaalbewerking projecten",
				metaTitle: "Metaalbewerking projecten | FerroWorks",
				metaDescription: "Metaalbewerking projecten van FerroWorks: staalconstructies, piping, tankbouw en maatwerk montage voor bedrijven in Nederland.",
				ogTitle: "Metaalbewerking projecten | FerroWorks",
				ogDescription: "Bekijk gerealiseerde staal, RVS en aluminium projecten.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "WebPage",
				sitemapChangefreq: "monthly",
				sitemapPriority: "0.7"
			},
			{
				path: "/blog",
				focusKeyword: "metaalconstructie kennis",
				metaTitle: "Metaalconstructie kennis | FerroWorks",
				metaDescription: "Metaalconstructie kennis over lassen, coating, EN-1090 en productie. Praktische inzichten voor Nederlandse bedrijven met staalprojecten.",
				ogTitle: "Metaalconstructie kennis | FerroWorks",
				ogDescription: "Praktische kennis over metaalconstructies, lassen, coating en EN-1090.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "WebPage",
				sitemapChangefreq: "weekly",
				sitemapPriority: "0.7"
			},
			{
				path: "/contact",
				focusKeyword: "offerte metaalbewerking",
				metaTitle: "Offerte metaalbewerking | FerroWorks",
				metaDescription: "Offerte metaalbewerking nodig in Nederland? Stuur uw tekening naar FerroWorks voor advies, planning en maatwerk in staal, RVS of aluminium.",
				ogTitle: "Offerte metaalbewerking | FerroWorks",
				ogDescription: "Vraag een offerte aan voor metaalbewerking, staalconstructies en montage in Nederland.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "ContactPage",
				sitemapChangefreq: "weekly",
				sitemapPriority: "0.8"
			},
			{
				path: "/privacy-policy",
				focusKeyword: "privacy FerroWorks",
				metaTitle: "Privacy FerroWorks | Persoonsgegevens",
				metaDescription: "Privacy FerroWorks legt uit hoe persoonsgegevens rond offerteaanvragen, contactformulieren en klantcommunicatie worden verwerkt en beschermd.",
				ogTitle: "Privacy FerroWorks",
				ogDescription: "Lees hoe FerroWorks persoonsgegevens verwerkt en beschermt.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "WebPage",
				sitemapChangefreq: "yearly",
				sitemapPriority: "0.2"
			},
			{
				path: "/algemene-voorwaarden",
				focusKeyword: "algemene voorwaarden FerroWorks",
				metaTitle: "Algemene voorwaarden FerroWorks",
				metaDescription: "Algemene voorwaarden FerroWorks voor offertes, levering, betaling en aansprakelijkheid bij metaalbewerking en constructieprojecten.",
				ogTitle: "Algemene voorwaarden FerroWorks",
				ogDescription: "De voorwaarden voor offertes, leveringen en opdrachten van FerroWorks.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "WebPage",
				sitemapChangefreq: "yearly",
				sitemapPriority: "0.2"
			},
			{
				path: "/diensten/engineering",
				focusKeyword: "engineering metaalconstructie",
				metaTitle: "Engineering metaalconstructie | FerroWorks",
				metaDescription: "Engineering metaalconstructie van schets tot productietekening. FerroWorks adviseert Nederlandse bedrijven over materiaal, maakbaarheid en productie.",
				ogTitle: "Engineering metaalconstructie | FerroWorks",
				ogDescription: "CAD, materiaaladvies en maakbare productietekeningen voor metaalconstructies.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "Service",
				sitemapChangefreq: "monthly",
				sitemapPriority: "0.8"
			},
			{
				path: "/diensten/productie",
				focusKeyword: "staal productie Nederland",
				metaTitle: "Staal productie Nederland | FerroWorks",
				metaDescription: "Staal productie Nederland voor maatwerk frames, constructies en onderdelen. FerroWorks verwerkt staal, RVS en aluminium in eigen werkplaats.",
				ogTitle: "Staal productie Nederland | FerroWorks",
				ogDescription: "Eigen productie voor staal, RVS en aluminium maatwerk in Nederland.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "Service",
				sitemapChangefreq: "monthly",
				sitemapPriority: "0.8"
			},
			{
				path: "/diensten/coating",
				focusKeyword: "coating staalconstructies",
				metaTitle: "Coating staalconstructies | FerroWorks",
				metaDescription: "Coating staalconstructies met natlak, poedercoating en corrosiebescherming. FerroWorks adviseert systemen voor industrie en maritieme omgeving.",
				ogTitle: "Coating staalconstructies | FerroWorks",
				ogDescription: "Natlak, poedercoating en corrosiebescherming voor staalconstructies.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "Service",
				sitemapChangefreq: "monthly",
				sitemapPriority: "0.8"
			},
			{
				path: "/diensten/montage",
				focusKeyword: "montage staalconstructie",
				metaTitle: "Montage staalconstructie | FerroWorks",
				metaDescription: "Montage staalconstructie op locatie door een VCA-gecertificeerde ploeg. FerroWorks plaatst staal, RVS en aluminium veilig in Nederland.",
				ogTitle: "Montage staalconstructie | FerroWorks",
				ogDescription: "Veilige montage op locatie voor staal, RVS en aluminium constructies.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "Service",
				sitemapChangefreq: "monthly",
				sitemapPriority: "0.8"
			},
			{
				path: "/diensten/reparatie",
				focusKeyword: "reparatie staalconstructie",
				metaTitle: "Reparatie staalconstructie | FerroWorks",
				metaDescription: "Reparatie staalconstructie voor schade, corrosie en onderhoud. FerroWorks herstelt staal, RVS en aluminium snel in werkplaats of op locatie.",
				ogTitle: "Reparatie staalconstructie | FerroWorks",
				ogDescription: "Onderhoud en reparatie van staalconstructies in werkplaats of op locatie.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "Service",
				sitemapChangefreq: "monthly",
				sitemapPriority: "0.8"
			},
			{
				path: "/blog/kwaliteitscontrole-lassen",
				focusKeyword: "kwaliteitscontrole lassen",
				metaTitle: "Kwaliteitscontrole lassen | FerroWorks",
				metaDescription: "Kwaliteitscontrole lassen voorkomt fouten in staalconstructies. FerroWorks werkt met gecertificeerde lassers, visuele inspectie en NDO-methoden.",
				ogTitle: "Kwaliteitscontrole lassen | FerroWorks",
				ogDescription: "Waarom lascontrole essentieel is voor veilige metaalconstructies.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "Article",
				sitemapChangefreq: "monthly",
				sitemapPriority: "0.6"
			},
			{
				path: "/blog/staalconstructies-offshore",
				focusKeyword: "offshore staalconstructies",
				metaTitle: "Offshore staalconstructies | FerroWorks",
				metaDescription: "Offshore staalconstructies vragen sterke materialen, corrosiebescherming en strakke documentatie. FerroWorks legt de eisen helder uit.",
				ogTitle: "Offshore staalconstructies | FerroWorks",
				ogDescription: "Eisen, materialen en coatings voor offshore staalconstructies.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "Article",
				sitemapChangefreq: "monthly",
				sitemapPriority: "0.6"
			},
			{
				path: "/blog/natlak-vs-poedercoating",
				focusKeyword: "poedercoating staal",
				metaTitle: "Poedercoating staal | FerroWorks",
				metaDescription: "Poedercoating staal of natlak? FerroWorks vergelijkt uitstraling, bescherming en toepassing zodat u de juiste afwerking kiest.",
				ogTitle: "Poedercoating staal | FerroWorks",
				ogDescription: "Natlak of poedercoating kiezen voor uw staalconstructie.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "Article",
				sitemapChangefreq: "monthly",
				sitemapPriority: "0.6"
			},
			{
				path: "/blog/en-1090-certificering",
				focusKeyword: "EN-1090 certificering",
				metaTitle: "EN-1090 certificering | FerroWorks",
				metaDescription: "EN-1090 certificering is belangrijk voor dragende staalconstructies. FerroWorks legt uit wanneer certificering en CE-documentatie nodig zijn.",
				ogTitle: "EN-1090 certificering | FerroWorks",
				ogDescription: "Wat EN-1090 betekent voor staalconstructies en CE-documentatie.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "Article",
				sitemapChangefreq: "monthly",
				sitemapPriority: "0.6"
			},
			{
				path: "/blog/productieproces-ferroworks",
				focusKeyword: "productieproces metaal",
				metaTitle: "Productieproces metaal | FerroWorks",
				metaDescription: "Productieproces metaal van tekening tot montage. FerroWorks toont hoe engineering, productie, coating en oplevering samenkomen.",
				ogTitle: "Productieproces metaal | FerroWorks",
				ogDescription: "Van CAD-tekening naar afgewerkt metaalproduct en montage.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "Article",
				sitemapChangefreq: "monthly",
				sitemapPriority: "0.6"
			},
			{
				path: "/blog/maatwerk-staal-industrie",
				focusKeyword: "maatwerk staal industrie",
				metaTitle: "Maatwerk staal industrie | FerroWorks",
				metaDescription: "Maatwerk staal industrie vraagt heldere tekeningen, maakbaarheid en planning. FerroWorks bespreekt fouten die bedrijven kunnen voorkomen.",
				ogTitle: "Maatwerk staal industrie | FerroWorks",
				ogDescription: "Vijf fouten bij industrieel maatwerk staal en hoe u ze voorkomt.",
				ogImage: "/whitelogo.png",
				robotsIndex: true,
				robotsFollow: true,
				schemaType: "Article",
				sitemapChangefreq: "monthly",
				sitemapPriority: "0.6"
			}
		]
	},
	websiteSettings: {
		robotsText: "User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api\nSitemap: {{siteUrl}}/sitemap.xml\nLLMS: {{siteUrl}}/llms.txt",
		extraHeadHtml: "",
		logoImage: "",
		faviconImage: "",
		defaultOgImage: "",
		googleAnalyticsId: "",
		googleTagManagerId: "",
		metaPixelId: "",
		linkedInInsightTagId: "",
		theme: {
			dashboardFont: "default",
			websiteFont: "default",
			dashboardPrimaryColor: "#E31B23",
			dashboardSecondaryColor: "#0B131E",
			websitePrimaryColor: "#E31B23",
			websiteSecondaryColor: "#0B131E"
		}
	}
};
//#endregion
//#region src/utils/media.js
var API_BASE = "".replace(/\/+$/, "");
function apiOrigin() {
	return API_BASE.endsWith("/api") ? API_BASE.slice(0, -4) : API_BASE;
}
function resolveMediaUrl(value) {
	if (!value || typeof value !== "string") return value || "";
	if (/^https?:\/\//i.test(value) || value.startsWith("data:") || value.startsWith("blob:")) return value;
	if (value.startsWith("/uploads/")) {
		const origin = apiOrigin();
		return origin ? `${origin}${value}` : value;
	}
	return value;
}
function resolveCmsMedia(value) {
	if (Array.isArray(value)) return value.map(resolveCmsMedia);
	if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, entryValue]) => [key, resolveCmsMedia(entryValue)]));
	if (typeof value === "string" && value.startsWith("/uploads/")) return resolveMediaUrl(value);
	return value;
}
//#endregion
//#region src/cms/CmsContext.jsx
var CmsContext = createContext(null);
var CMS_CACHE_KEY = "ferroworks_cms_cache_v2";
function getInitialCms(initialCms) {
	if (initialCms) return resolveCmsMedia(initialCms);
	if (typeof window !== "undefined") try {
		const cached = localStorage.getItem(CMS_CACHE_KEY);
		if (cached) {
			const parsed = JSON.parse(cached);
			if (parsed && typeof parsed === "object" && Object.keys(parsed).length > 0) return resolveCmsMedia(parsed);
		}
	} catch (_) {}
	return null;
}
function CmsProvider({ children, initialCms = null }) {
	const { language } = useLanguage();
	const isAdminRoute = useLocation().pathname.startsWith("/admin");
	const [rawCms, setRawCms] = useState(() => getInitialCms(initialCms));
	const [loading, setLoading] = useState(!initialCms && !getInitialCms(initialCms));
	const [error, setError] = useState("");
	const refreshCms = async () => {
		const controller = new AbortController();
		const timeoutId = setTimeout(() => controller.abort(), 8e3);
		try {
			const data = await api.getCms({ signal: controller.signal });
			clearTimeout(timeoutId);
			if (data && typeof data === "object") {
				setRawCms(resolveCmsMedia(data));
				if (typeof window !== "undefined") try {
					localStorage.setItem(CMS_CACHE_KEY, JSON.stringify(data));
				} catch (_) {}
			} else setRawCms(resolveCmsMedia(DEFAULT_CMS));
			setError("");
		} catch (err) {
			clearTimeout(timeoutId);
			setRawCms((prev) => prev || resolveCmsMedia(DEFAULT_CMS));
			setError(err.name === "AbortError" ? "Server niet bereikbaar." : err.message || "Kon CMS data niet laden.");
		} finally {
			setLoading(false);
		}
	};
	useEffect(() => {
		refreshCms();
	}, [initialCms]);
	const updateCms = async (key, value) => {
		try {
			await api.updateSection(key, value);
			setRawCms((prev) => {
				const next = resolveCmsMedia({
					...prev,
					[key]: value
				});
				if (typeof window !== "undefined") try {
					localStorage.setItem(CMS_CACHE_KEY, JSON.stringify(next));
				} catch (_) {}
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
		if (typeof window !== "undefined") try {
			localStorage.removeItem(CMS_CACHE_KEY);
		} catch (_) {}
		setLoading(true);
		await refreshCms();
	};
	const cms = useMemo(() => {
		if (!rawCms) return {};
		if (isAdminRoute) return rawCms;
		if (!isLocalizationEnabled(rawCms.websiteSettings || {})) return rawCms;
		return localizeCmsContent(rawCms, language);
	}, [
		isAdminRoute,
		language,
		rawCms
	]);
	const value = useMemo(() => ({
		cms,
		rawCms,
		updateCms,
		resetCms,
		refreshCms,
		loading,
		error
	}), [
		cms,
		rawCms,
		loading,
		error
	]);
	return /* @__PURE__ */ jsx(CmsContext.Provider, {
		value,
		children
	});
}
function useCms() {
	const ctx = useContext(CmsContext);
	if (!ctx) throw new Error("useCms must be used inside <CmsProvider>");
	return ctx;
}
var templates_default = {
	blog: /* @__PURE__ */ JSON.parse("{\"tag\":\"div\",\"attrs\":{\"style\":\"font-family: Barlow, sans-serif; color: #1B1F24; background: #ECECEA\"},\"children\":[{\"tag\":\"header\",\"attrs\":{\"style\":\"position: sticky; top: 0; z-index: 10; background: #fff; border-bottom: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 0 32px; height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"aria-label\":\"FerroWorks home\",\"style\":\"display: flex; align-items: center; gap: 12px; text-decoration: none\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 40px; height: 40px; background: #F4073B; color: #fff; font: 700 21px Barlow, sans-serif; display: flex; align-items: center; justify-content: center\"},\"children\":[\"FW\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 25px Barlow, sans-serif; color: #2E2F31; letter-spacing: .05em\"},\"children\":[\"FERRO\",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"WORKS\"]}]}]},{\"tag\":\"nav\",\"attrs\":{\"style\":\"display: flex; gap: 34px; flex-wrap: wrap; font: 600 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Over ons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Diensten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Projecten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Kwaliteit\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"aria-current\":\"page\",\"style\":\"color: #F4073B; text-decoration: none; box-shadow: inset 0 -2px 0 #F4073B; padding-bottom: 4px\"},\"children\":[\"Blog\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Contact\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; align-items: center; gap: 20px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"tel:+31620875037\",\"class\":\"mono\",\"style\":\"color: #2E2F31; text-decoration: none; font-size: 14px\"},\"children\":[\"06 20 87 50 37\"]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"#\",\"style\":\"min-height: 44px; padding: 0 20px; font-size: 14px\"},\"children\":[\"Neem contact op\"]}]}]}],\"section\":\"NAV\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"background: #2E2F31\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 88px 32px 80px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 500 13px Barlow, sans-serif; color: #8C949E; margin-bottom: 28px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #B4BAC2; text-decoration: none\"},\"children\":[\"Home\"]},\" / Blog\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\",\"style\":\"color: #FF6B88\"},\"children\":[\"Kennis & inzichten\"]},{\"tag\":\"h1\",\"attrs\":{\"style\":\"margin: 24px 0 20px; font: 700 76px/1 Barlow, sans-serif; color: #fff; max-width: 900px\"},\"children\":[\"Praktische kennis over staalbouw.\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; max-width: 640px; font: 400 19px/1.6 Barlow, sans-serif; color: #D5D9DE\"},\"children\":[\"Antwoorden op de vragen die aannemers en opdrachtgevers ons het vaakst stellen. (De onderwerpen hieronder zijn voorbeelden.)\"]}]}],\"section\":\"PAGINA-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 72px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 32px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; font: 600 14px Barlow, sans-serif; text-decoration: none; background: #2E2F31; color: #fff;\"},\"children\":[\"Alles\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; font: 600 14px Barlow, sans-serif; text-decoration: none; border: 1.5px solid #CFCFCA; color: #2E2F31;\"},\"children\":[\"Kosten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; font: 600 14px Barlow, sans-serif; text-decoration: none; border: 1.5px solid #CFCFCA; color: #2E2F31;\"},\"children\":[\"Techniek\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; font: 600 14px Barlow, sans-serif; text-decoration: none; border: 1.5px solid #CFCFCA; color: #2E2F31;\"},\"children\":[\"Regelgeving\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; font: 600 14px Barlow, sans-serif; text-decoration: none; border: 1.5px solid #CFCFCA; color: #2E2F31;\"},\"children\":[\"Werkwijze\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; font: 600 14px Barlow, sans-serif; text-decoration: none; border: 1.5px solid #CFCFCA; color: #2E2F31;\"},\"children\":[\"Materiaal\"]}]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: flex; flex-direction: row; flex-wrap: wrap; background: #fff; text-decoration: none; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"flex: 1.3 1 480px; min-height: 400px; align-items: flex-start\"},\"children\":[\"FOTO\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 380px; padding: 48px; display: flex; flex-direction: column; gap: 10px; justify-content: center\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #F4073B; letter-spacing: .1em; text-transform: uppercase\"},\"children\":[\"Kosten · [DATUM]\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 0; font: 700 38px/1.05 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Wat kost een stalen balkon?\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 18px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Waar de prijs van een stalen balkon van afhangt, en hoe je onaangename verrassingen voorkomt.\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"margin-top: 16px; padding-top: 8px; font: 700 14px Barlow, sans-serif; color: #F4073B; text-transform: uppercase; letter-spacing: .04em\"},\"children\":[\"Lees artikel →\"]}]}]}],\"section\":\"PAGINA-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 24px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 24px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: flex; flex-direction: column; flex-wrap: wrap; background: #fff; text-decoration: none; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 220px; align-items: flex-start\"},\"children\":[\"FOTO\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 24px 26px 28px; display: flex; flex-direction: column; gap: 10px; flex: 1\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #F4073B; letter-spacing: .1em; text-transform: uppercase\"},\"children\":[\"Techniek · [DATUM]\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 0; font: 700 23px/1.2 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Thermisch verzinken of poedercoaten?\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 16px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"De verschillen, de levensduur en wanneer je welke conservering kiest.\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"margin-top: auto; padding-top: 8px; font: 700 14px Barlow, sans-serif; color: #F4073B; text-transform: uppercase; letter-spacing: .04em\"},\"children\":[\"Lees artikel →\"]}]}]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: flex; flex-direction: column; flex-wrap: wrap; background: #fff; text-decoration: none; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 220px; align-items: flex-start\"},\"children\":[\"FOTO\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 24px 26px 28px; display: flex; flex-direction: column; gap: 10px; flex: 1\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #F4073B; letter-spacing: .1em; text-transform: uppercase\"},\"children\":[\"Regelgeving · [DATUM]\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 0; font: 700 23px/1.2 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"EN 1090: wat betekent het voor jouw project?\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 16px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Wat CE-markering van constructief staal inhoudt, en waarom het ertoe doet.\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"margin-top: auto; padding-top: 8px; font: 700 14px Barlow, sans-serif; color: #F4073B; text-transform: uppercase; letter-spacing: .04em\"},\"children\":[\"Lees artikel →\"]}]}]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: flex; flex-direction: column; flex-wrap: wrap; background: #fff; text-decoration: none; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 220px; align-items: flex-start\"},\"children\":[\"FOTO\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 24px 26px 28px; display: flex; flex-direction: column; gap: 10px; flex: 1\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #F4073B; letter-spacing: .1em; text-transform: uppercase\"},\"children\":[\"Werkwijze · [DATUM]\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 0; font: 700 23px/1.2 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Zo voorkom je meerwerk in staalbouw\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 16px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Vijf punten om vóór de productie scherp te hebben.\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"margin-top: auto; padding-top: 8px; font: 700 14px Barlow, sans-serif; color: #F4073B; text-transform: uppercase; letter-spacing: .04em\"},\"children\":[\"Lees artikel →\"]}]}]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: flex; flex-direction: column; flex-wrap: wrap; background: #fff; text-decoration: none; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 220px; align-items: flex-start\"},\"children\":[\"FOTO\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 24px 26px 28px; display: flex; flex-direction: column; gap: 10px; flex: 1\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #F4073B; letter-spacing: .1em; text-transform: uppercase\"},\"children\":[\"Balkons · [DATUM]\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 0; font: 700 23px/1.2 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Balkon uitbreiden: waar moet je aan denken?\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 16px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Vergunning, constructie en planning op een rij.\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"margin-top: auto; padding-top: 8px; font: 700 14px Barlow, sans-serif; color: #F4073B; text-transform: uppercase; letter-spacing: .04em\"},\"children\":[\"Lees artikel →\"]}]}]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: flex; flex-direction: column; flex-wrap: wrap; background: #fff; text-decoration: none; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 220px; align-items: flex-start\"},\"children\":[\"FOTO\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 24px 26px 28px; display: flex; flex-direction: column; gap: 10px; flex: 1\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #F4073B; letter-spacing: .1em; text-transform: uppercase\"},\"children\":[\"Materiaal · [DATUM]\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 0; font: 700 23px/1.2 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Staal, RVS of aluminium?\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 16px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Welk materiaal past bij welke toepassing.\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"margin-top: auto; padding-top: 8px; font: 700 14px Barlow, sans-serif; color: #F4073B; text-transform: uppercase; letter-spacing: .04em\"},\"children\":[\"Lees artikel →\"]}]}]}]}],\"section\":\"PAGINA-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"margin-top: 140px; background: linear-gradient(#ECECEA 50%, #2E2F31 50%)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 0 32px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"background: #fff; border-top: 4px solid #F4073B; box-shadow: 0 12px 34px rgba(0,0,0,.14); padding: 56px 64px; display: flex; flex-wrap: wrap; align-items: center; gap: 48px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"width: 176px; height: 208px; flex: 0 0 176px; justify-content: center; align-items: center; text-align: center\"},\"children\":[\"FOTO MICHEL\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 380px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Klaar om te starten?\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"font-size: 52px; margin-top: 16px\"},\"children\":[\"Maak van jouw idee\",{\"tag\":\"br\",\"attrs\":{},\"children\":[]},\"een \",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"project.\"]}]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 14px 0 0; max-width: 520px; font: 400 18px/1.6 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Stuur je tekening, bestek of idee. Ik kijk mee en je hoort binnen één werkdag van me.\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 13px; color: #5B636D; margin-top: 14px\"},\"children\":[\"MICHEL · ONTWERP & CALCULATIE\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 0 1 300px; display: flex; flex-direction: column; gap: 12px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"#\",\"style\":\"justify-content: space-between\"},\"children\":[\"Vraag offerte aan \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"tel:+31620875037\",\"style\":\"justify-content: space-between; background: #2E2F31\"},\"children\":[\"06 20 87 50 37 \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]}]}]}],\"section\":\"CONTACT\"},{\"tag\":\"footer\",\"attrs\":{\"class\":\"ft\",\"style\":\"background: #2E2F31; color: #B4BAC2\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 88px 32px 40px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 48px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; align-items: center; gap: 12px\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 36px; height: 36px; background: #F4073B; color: #fff; font: 700 19px Barlow, sans-serif; display: flex; align-items: center; justify-content: center\"},\"children\":[\"FW\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 23px Barlow, sans-serif; color: #fff; letter-spacing: .05em\"},\"children\":[\"FERROWORKS\"]}]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 18px 0 0; font: 400 15px/1.6 Barlow, sans-serif\"},\"children\":[\"Staalconstructies en metaalmaatwerk voor de bouw.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 10px; font: 500 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Over ons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Diensten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Kwaliteit\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 10px; font: 500 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Projecten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Blog\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Contact\"]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"display: flex; flex-direction: column; gap: 10px; font-size: 14px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"tel:+31620875037\"},\"children\":[\"+31 6 20 87 50 37\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"mailto:info@ferro.works\"},\"children\":[\"info@ferro.works\"]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Rijneveld 83A, Boskoop\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"max-width: 1280px; margin: 0 auto; padding: 24px 32px 40px; border-top: 1px solid #3F4144; font-size: 12px; color: #7C848E; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"span\",\"attrs\":{},\"children\":[\"© 2026 FERROWORKS\"]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"STAALCONSTRUCTIES · ZUID-HOLLAND\"]}]}],\"section\":\"FOOTER\"}]}"),
	contact: /* @__PURE__ */ JSON.parse("{\"tag\":\"div\",\"attrs\":{\"style\":\"font-family: Barlow, sans-serif; color: #1B1F24; background: #ECECEA\"},\"children\":[{\"tag\":\"header\",\"attrs\":{\"style\":\"position: sticky; top: 0; z-index: 10; background: #fff; border-bottom: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 0 32px; height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"Home-v4.dc.html\",\"aria-label\":\"FerroWorks home\",\"style\":\"display: flex; align-items: center; gap: 12px; text-decoration: none\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 40px; height: 40px; background: #F4073B; color: #fff; font: 700 21px Barlow, sans-serif; display: flex; align-items: center; justify-content: center\"},\"children\":[\"FW\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 25px Barlow, sans-serif; color: #2E2F31; letter-spacing: .05em\"},\"children\":[\"FERRO\",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"WORKS\"]}]}]},{\"tag\":\"nav\",\"attrs\":{\"style\":\"display: flex; gap: 34px; flex-wrap: wrap; font: 600 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"OverOns.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Over ons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Diensten.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Diensten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Projecten.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Projecten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Kwaliteit.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Kwaliteit\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Blog.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Blog\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Contact.dc.html\",\"aria-current\":\"page\",\"style\":\"color: #F4073B; text-decoration: none; box-shadow: inset 0 -2px 0 #F4073B; padding-bottom: 4px\"},\"children\":[\"Contact\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; align-items: center; gap: 20px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"tel:+31620875037\",\"class\":\"mono\",\"style\":\"color: #2E2F31; text-decoration: none; font-size: 14px\"},\"children\":[\"06 20 87 50 37\"]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"Contact.dc.html\",\"style\":\"min-height: 44px; padding: 0 20px; font-size: 14px\"},\"children\":[\"Neem contact op\"]}]}]}],\"section\":\"NAV\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"background: #2E2F31\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 88px 32px 80px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 500 13px Barlow, sans-serif; color: #8C949E; margin-bottom: 28px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #B4BAC2; text-decoration: none\"},\"children\":[\"Home\"]},\" / Contact\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\",\"style\":\"color: #FF6B88\"},\"children\":[\"Contact\"]},{\"tag\":\"h1\",\"attrs\":{\"style\":\"margin: 24px 0 20px; font: 700 76px/1 Barlow, sans-serif; color: #fff; max-width: 900px\"},\"children\":[\"Stuur je tekening of vraag.\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; max-width: 640px; font: 400 19px/1.6 Barlow, sans-serif; color: #D5D9DE\"},\"children\":[\"Je hoort binnen één werkdag van ons. Liever direct overleggen? Bel gerust.\"]}]}],\"section\":\"PAGINA-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 72px 32px 0; display: flex; flex-wrap: wrap; gap: 40px; align-items: flex-start\"},\"children\":[{\"tag\":\"form\",\"attrs\":{\"style\":\"flex: 1.4 1 560px; background: #fff; padding: 48px; box-shadow: 0 10px 30px rgba(0,0,0,.06); display: flex; flex-direction: column; gap: 20px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Stuur een bericht\"]},{\"tag\":\"h2\",\"attrs\":{\"style\":\"margin: 0 0 8px; font: 700 34px/1.1 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Vertel ons over je project\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px\"},\"children\":[{\"tag\":\"label\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 8px; font: 600 15px Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Naam \",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"*\"]}]},{\"tag\":\"input\",\"attrs\":{\"type\":\"text\",\"placeholder\":\"\",\"style\":\"min-height: 52px; padding: 0 16px; border: 1.5px solid #CFCFCA; background: #fff; font: 400 16px Barlow, sans-serif; color: #2E2F31\"},\"children\":[]}]},{\"tag\":\"label\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 8px; font: 600 15px Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Bedrijf\"]},{\"tag\":\"input\",\"attrs\":{\"type\":\"text\",\"placeholder\":\"\",\"style\":\"min-height: 52px; padding: 0 16px; border: 1.5px solid #CFCFCA; background: #fff; font: 400 16px Barlow, sans-serif; color: #2E2F31\"},\"children\":[]}]},{\"tag\":\"label\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 8px; font: 600 15px Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"span\",\"attrs\":{},\"children\":[\"E-mailadres \",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"*\"]}]},{\"tag\":\"input\",\"attrs\":{\"type\":\"email\",\"placeholder\":\"\",\"style\":\"min-height: 52px; padding: 0 16px; border: 1.5px solid #CFCFCA; background: #fff; font: 400 16px Barlow, sans-serif; color: #2E2F31\"},\"children\":[]}]},{\"tag\":\"label\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 8px; font: 600 15px Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Telefoon\"]},{\"tag\":\"input\",\"attrs\":{\"type\":\"tel\",\"placeholder\":\"\",\"style\":\"min-height: 52px; padding: 0 16px; border: 1.5px solid #CFCFCA; background: #fff; font: 400 16px Barlow, sans-serif; color: #2E2F31\"},\"children\":[]}]}]},{\"tag\":\"label\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 8px; font: 600 15px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Soort project\\n\",{\"tag\":\"select\",\"attrs\":{\"style\":\"min-height: 52px; padding: 0 16px; border: 1.5px solid #CFCFCA; background: #fff; font: 400 16px Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"option\",\"attrs\":{},\"children\":[\"Kies…\"]},{\"tag\":\"option\",\"attrs\":{},\"children\":[\"Balkon\"]},{\"tag\":\"option\",\"attrs\":{},\"children\":[\"Hekwerk / balustrade\"]},{\"tag\":\"option\",\"attrs\":{},\"children\":[\"Trap\"]},{\"tag\":\"option\",\"attrs\":{},\"children\":[\"Constructiewerk\"]},{\"tag\":\"option\",\"attrs\":{},\"children\":[\"Reparatie & onderhoud\"]},{\"tag\":\"option\",\"attrs\":{},\"children\":[\"Anders\"]}]}]},{\"tag\":\"label\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 8px; font: 600 15px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Bericht \",{\"tag\":\"span\",\"attrs\":{\"style\":\"display: none\"},\"children\":[]},{\"tag\":\"textarea\",\"attrs\":{\"rows\":\"5\",\"style\":\"padding: 14px 16px; border: 1.5px solid #CFCFCA; background: #fff; font: 400 16px/1.5 Barlow, sans-serif; color: #2E2F31; resize: vertical\"},\"children\":[]}]},{\"tag\":\"label\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 28px; border: 2px dashed #CFCFCA; background: #F7F7F5; cursor: pointer; text-align: center\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 16px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Tekening of bijlage toevoegen\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 400 14px Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Sleep hier je bestand of klik om te kiezen · PDF, DWG, DXF, JPG, PNG\"]},{\"tag\":\"input\",\"attrs\":{\"type\":\"file\",\"style\":\"position: absolute; width: 1px; height: 1px; opacity: 0\"},\"children\":[]}]},{\"tag\":\"button\",\"attrs\":{\"type\":\"button\",\"class\":\"btn\",\"style\":\"border: 0; cursor: pointer; align-self: flex-start\"},\"children\":[\"Verstuur bericht \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]},{\"tag\":\"aside\",\"attrs\":{\"style\":\"flex: 1 1 360px; background: #2E2F31; padding: 44px 40px 24px; border-top: 4px solid #F4073B\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\",\"style\":\"color: #FF6B88\"},\"children\":[\"Direct bereikbaar\"]},{\"tag\":\"h2\",\"attrs\":{\"style\":\"margin: 18px 0 24px; font: 700 30px/1.1 Barlow, sans-serif; color: #fff\"},\"children\":[\"Liever even bellen?\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"tel:+31620875037\",\"style\":\"display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding: 18px 0; border-top: 1px solid #45474B; text-decoration: none\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #8C949E; letter-spacing: .12em; text-transform: uppercase\"},\"children\":[\"Telefoon\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 19px Barlow, sans-serif; color: #fff; text-align: right\"},\"children\":[\"06 20 87 50 37\"]}]},{\"tag\":\"a\",\"attrs\":{\"href\":\"mailto:info@ferro.works\",\"style\":\"display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding: 18px 0; border-top: 1px solid #45474B; text-decoration: none\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #8C949E; letter-spacing: .12em; text-transform: uppercase\"},\"children\":[\"E-mail\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 19px Barlow, sans-serif; color: #fff; text-align: right\"},\"children\":[\"info@ferro.works\"]}]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding: 18px 0; border-top: 1px solid #45474B; text-decoration: none\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #8C949E; letter-spacing: .12em; text-transform: uppercase\"},\"children\":[\"Werkplaats\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 19px Barlow, sans-serif; color: #fff; text-align: right\"},\"children\":[\"Rijneveld 83A\",{\"tag\":\"br\",\"attrs\":{},\"children\":[]},\"2771 XW Boskoop\"]}]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding: 18px 0; border-top: 1px solid #45474B; text-decoration: none\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #8C949E; letter-spacing: .12em; text-transform: uppercase\"},\"children\":[\"Open\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 19px Barlow, sans-serif; color: #fff; text-align: right\"},\"children\":[\"Ma t/m vr · 07:30–17:00\"]}]}]}],\"section\":\"PAGINA-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 40px 32px 120px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 380px; justify-content: center; align-items: center\"},\"children\":[\"KAART: RIJNEVELD 83A, BOSKOOP (GOOGLE MAPS)\"]}],\"section\":\"PAGINA-HERO\"},{\"tag\":\"footer\",\"attrs\":{\"class\":\"ft\",\"style\":\"background: #2E2F31; color: #B4BAC2\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 88px 32px 40px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 48px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; align-items: center; gap: 12px\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 36px; height: 36px; background: #F4073B; color: #fff; font: 700 19px Barlow, sans-serif; display: flex; align-items: center; justify-content: center\"},\"children\":[\"FW\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 23px Barlow, sans-serif; color: #fff; letter-spacing: .05em\"},\"children\":[\"FERROWORKS\"]}]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 18px 0 0; font: 400 15px/1.6 Barlow, sans-serif\"},\"children\":[\"Staalconstructies en metaalmaatwerk voor de bouw.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 10px; font: 500 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Over ons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Diensten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Kwaliteit\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 10px; font: 500 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Projecten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Blog\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Contact\"]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"display: flex; flex-direction: column; gap: 10px; font-size: 14px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"tel:+31620875037\"},\"children\":[\"+31 6 20 87 50 37\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"mailto:info@ferro.works\"},\"children\":[\"info@ferro.works\"]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Rijneveld 83A, Boskoop\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"max-width: 1280px; margin: 0 auto; padding: 24px 32px 40px; border-top: 1px solid #3F4144; font-size: 12px; color: #7C848E; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"span\",\"attrs\":{},\"children\":[\"© 2026 FERROWORKS\"]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"STAALCONSTRUCTIES · ZUID-HOLLAND\"]}]}],\"section\":\"FOOTER\"}]}"),
	diensten: /* @__PURE__ */ JSON.parse("{\"tag\":\"div\",\"attrs\":{\"style\":\"font-family: Barlow, sans-serif; color: #1B1F24; background: #ECECEA\"},\"children\":[{\"tag\":\"header\",\"attrs\":{\"style\":\"position: sticky; top: 0; z-index: 10; background: #fff; border-bottom: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 0 32px; height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"aria-label\":\"FerroWorks home\",\"style\":\"display: flex; align-items: center; gap: 12px; text-decoration: none\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 40px; height: 40px; background: #F4073B; color: #fff; font: 700 21px Barlow, sans-serif; display: flex; align-items: center; justify-content: center\"},\"children\":[\"FW\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 25px Barlow, sans-serif; color: #2E2F31; letter-spacing: .05em\"},\"children\":[\"FERRO\",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"WORKS\"]}]}]},{\"tag\":\"nav\",\"attrs\":{\"style\":\"display: flex; gap: 34px; flex-wrap: wrap; font: 600 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Over ons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"aria-current\":\"page\",\"style\":\"color: #F4073B; text-decoration: none; box-shadow: inset 0 -2px 0 #F4073B; padding-bottom: 4px\"},\"children\":[\"Diensten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Projecten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Kwaliteit\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Blog\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Contact\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; align-items: center; gap: 20px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"tel:+31620875037\",\"class\":\"mono\",\"style\":\"color: #2E2F31; text-decoration: none; font-size: 14px\"},\"children\":[\"06 20 87 50 37\"]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"#\",\"style\":\"min-height: 44px; padding: 0 20px; font-size: 14px\"},\"children\":[\"Neem contact op\"]}]}]}],\"section\":\"NAV\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"background: #2E2F31\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 88px 32px 80px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 500 13px Barlow, sans-serif; color: #8C949E; margin-bottom: 28px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #B4BAC2; text-decoration: none\"},\"children\":[\"Home\"]},\" / Diensten\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\",\"style\":\"color: #FF6B88\"},\"children\":[\"Diensten\"]},{\"tag\":\"h1\",\"attrs\":{\"style\":\"margin: 24px 0 20px; font: 700 76px/1 Barlow, sans-serif; color: #fff; max-width: 900px\"},\"children\":[\"Van tekening tot montage.\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; max-width: 640px; font: 400 19px/1.6 Barlow, sans-serif; color: #D5D9DE\"},\"children\":[\"Eén partij voor het hele traject. Schakel ons in voor één stap, of laat het hele staalpakket aan ons over.\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-wrap: wrap; gap: 10px; margin-top: 40px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 18px; border: 1.5px solid #5A5C60; color: #fff; font: 600 15px Barlow, sans-serif; text-decoration: none\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"01\"]},\"Engineering & ontwerp\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 18px; border: 1.5px solid #5A5C60; color: #fff; font: 600 15px Barlow, sans-serif; text-decoration: none\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"02\"]},\"Productie & bewerking\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 18px; border: 1.5px solid #5A5C60; color: #fff; font: 600 15px Barlow, sans-serif; text-decoration: none\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"03\"]},\"Montage\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 18px; border: 1.5px solid #5A5C60; color: #fff; font: 600 15px Barlow, sans-serif; text-decoration: none\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"04\"]},\"Reparatie & onderhoud\"]}]}]}],\"section\":\"PAGINA-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 56px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-wrap: wrap;  gap: 64px; align-items: stretch; padding: 64px 0; border-top: 1px solid #DCDCD8\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"flex: 1 1 480px; min-height: 420px; align-items: flex-start\"},\"children\":[\"FOTO: TEKENING / 3D-MODEL\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 480px; display: flex; flex-direction: column; justify-content: center\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 56px/1 Barlow, sans-serif; color: #F4073B\"},\"children\":[\"01\"]},{\"tag\":\"h2\",\"attrs\":{\"style\":\"margin: 16px 0 16px; font: 700 40px/1.05 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Engineering & ontwerp\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0 0 24px; font: 400 18px/1.65 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Van eerste schets tot goedgekeurde productietekening. We denken mee over materiaal, verbindingen en maakbaarheid, nog voordat er een prijs ligt.\"]},{\"tag\":\"ul\",\"attrs\":{\"style\":\"list-style: none; margin: 0; padding: 0\"},\"children\":[{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DCDCD8; font: 500 17px/1.5 Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 4px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"2D- en 3D-tekenwerk\"]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DCDCD8; font: 500 17px/1.5 Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 4px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Afstemming met de constructeur over berekeningen\"]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DCDCD8; font: 500 17px/1.5 Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 4px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Werkvoorbereiding en materiaalstaten\"]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DCDCD8; font: 500 17px/1.5 Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 4px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Advies over materiaalkeuze en verbindingstechniek\"]}]}]}]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-wrap: wrap; flex-direction: row-reverse; gap: 64px; align-items: stretch; padding: 64px 0; border-top: 1px solid #DCDCD8\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"flex: 1 1 480px; min-height: 420px; align-items: flex-start\"},\"children\":[\"FOTO: WERKPLAATS\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 480px; display: flex; flex-direction: column; justify-content: center\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 56px/1 Barlow, sans-serif; color: #F4073B\"},\"children\":[\"02\"]},{\"tag\":\"h2\",\"attrs\":{\"style\":\"margin: 16px 0 16px; font: 700 40px/1.05 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Productie & bewerking\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0 0 24px; font: 400 18px/1.65 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"In onze eigen werkplaats in Boskoop maken we je staalwerk op maat. Kortere lijnen, en we houden zelf de kwaliteit in de hand.\"]},{\"tag\":\"ul\",\"attrs\":{\"style\":\"list-style: none; margin: 0; padding: 0\"},\"children\":[{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DCDCD8; font: 500 17px/1.5 Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 4px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Zagen, lasersnijden en zetten\"]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DCDCD8; font: 500 17px/1.5 Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 4px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Lassen en samenbouwen\"]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DCDCD8; font: 500 17px/1.5 Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 4px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Staal, RVS en aluminium\"]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DCDCD8; font: 500 17px/1.5 Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 4px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Conservering via vaste partners: verzinken, poedercoaten of natlak\"]}]}]}]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-wrap: wrap;  gap: 64px; align-items: stretch; padding: 64px 0; border-top: 1px solid #DCDCD8\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"flex: 1 1 480px; min-height: 420px; align-items: flex-start\"},\"children\":[\"FOTO: MONTAGE OP LOCATIE\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 480px; display: flex; flex-direction: column; justify-content: center\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 56px/1 Barlow, sans-serif; color: #F4073B\"},\"children\":[\"03\"]},{\"tag\":\"h2\",\"attrs\":{\"style\":\"margin: 16px 0 16px; font: 700 40px/1.05 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Montage\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0 0 24px; font: 400 18px/1.65 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"We plaatsen op de bouw met eigen materieel. Veilig, volgens werkplan en binnen de afgesproken planning.\"]},{\"tag\":\"ul\",\"attrs\":{\"style\":\"list-style: none; margin: 0; padding: 0\"},\"children\":[{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DCDCD8; font: 500 17px/1.5 Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 4px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Montage met eigen materieel\"]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DCDCD8; font: 500 17px/1.5 Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 4px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Werkplan en VGM per project\"]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DCDCD8; font: 500 17px/1.5 Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 4px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Eén aanspreekpunt tijdens de uitvoering\"]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DCDCD8; font: 500 17px/1.5 Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 4px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Oplevering met controle en dossier\"]}]}]}]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-wrap: wrap; flex-direction: row-reverse; gap: 64px; align-items: stretch; padding: 64px 0; border-top: 1px solid #DCDCD8\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"flex: 1 1 480px; min-height: 420px; align-items: flex-start\"},\"children\":[\"FOTO: REPARATIE\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 480px; display: flex; flex-direction: column; justify-content: center\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 56px/1 Barlow, sans-serif; color: #F4073B\"},\"children\":[\"04\"]},{\"tag\":\"h2\",\"attrs\":{\"style\":\"margin: 16px 0 16px; font: 700 40px/1.05 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Reparatie & onderhoud\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0 0 24px; font: 400 18px/1.65 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Iets kapot of aan vervanging toe? We herstellen en onderhouden staal-, RVS- en aluminiumconstructies, ook op locatie.\"]},{\"tag\":\"ul\",\"attrs\":{\"style\":\"list-style: none; margin: 0; padding: 0\"},\"children\":[{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DCDCD8; font: 500 17px/1.5 Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 4px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Herstel van hekwerken, trappen en balkons\"]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DCDCD8; font: 500 17px/1.5 Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 4px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Las- en reparatiewerk op locatie\"]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DCDCD8; font: 500 17px/1.5 Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 4px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Vervangen van onderdelen\"]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DCDCD8; font: 500 17px/1.5 Barlow, sans-serif; color: #2E2F31\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 4px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Advies over onderhoud\"]}]}]}]}]}],\"section\":\"PAGINA-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 120px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Onze werkwijze\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"margin-top: 24px\"},\"children\":[\"Wat FerroWorks voor je doet\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 0 32px; margin-top: 32px; border-top: 2px solid #2E2F31\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 28px 28px 0 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 56px/1 Barlow, sans-serif; color: #F4073B\"},\"children\":[\"01\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 14px 0 8px; font: 700 22px/1.2 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Vaste prijs, geen verrassing van onze kant\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 16px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Meerwerk dat ontstaat doordat wij iets niet vooraf hebben doordacht, komt niet voor jouw rekening.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 28px 28px 0 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 56px/1 Barlow, sans-serif; color: #F4073B\"},\"children\":[\"02\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 14px 0 8px; font: 700 22px/1.2 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Eén partij, geen wijzende vingers\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 16px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Engineering, productie en montage lopen als één traject, met één aanspreekpunt.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 28px 28px 0 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 56px/1 Barlow, sans-serif; color: #F4073B\"},\"children\":[\"03\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 14px 0 8px; font: 700 22px/1.2 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Vooraf doordacht, niet halverwege ontdekt\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 16px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Materiaalkeuze en verbindingen staan vast vóórdat er geproduceerd wordt.\"]}]}]}],\"section\":\"PAGINA-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 120px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"background: #fff; padding: 48px 56px; display: flex; flex-wrap: wrap; gap: 32px; align-items: center; justify-content: space-between; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 420px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Wat we maken\"]},{\"tag\":\"h2\",\"attrs\":{\"style\":\"margin: 16px 0 10px; font: 700 34px/1.1 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Van balkon tot hulpstaal\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 17px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Balkons, hekwerken, trappen en constructiewerk – en al het andere staalwerk dat je project nodig heeft.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-wrap: wrap; gap: 8px; flex: 1 1 420px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; font: 600 14px Barlow, sans-serif; text-decoration: none; border: 1.5px solid #CFCFCA; color: #2E2F31;\"},\"children\":[\"Balkons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; font: 600 14px Barlow, sans-serif; text-decoration: none; border: 1.5px solid #CFCFCA; color: #2E2F31;\"},\"children\":[\"Hekwerken\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; font: 600 14px Barlow, sans-serif; text-decoration: none; border: 1.5px solid #CFCFCA; color: #2E2F31;\"},\"children\":[\"Trappen\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; font: 600 14px Barlow, sans-serif; text-decoration: none; border: 1.5px solid #CFCFCA; color: #2E2F31;\"},\"children\":[\"Constructiewerk\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; font: 600 14px Barlow, sans-serif; text-decoration: none; border: 1.5px solid #CFCFCA; color: #2E2F31;\"},\"children\":[\"Maatwerk\"]}]}]}],\"section\":\"PAGINA-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"margin-top: 140px; background: linear-gradient(#ECECEA 50%, #2E2F31 50%)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 0 32px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"background: #fff; border-top: 4px solid #F4073B; box-shadow: 0 12px 34px rgba(0,0,0,.14); padding: 56px 64px; display: flex; flex-wrap: wrap; align-items: center; gap: 48px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"width: 176px; height: 208px; flex: 0 0 176px; justify-content: center; align-items: center; text-align: center\"},\"children\":[\"FOTO MICHEL\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 380px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Klaar om te starten?\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"font-size: 52px; margin-top: 16px\"},\"children\":[\"Maak van jouw idee\",{\"tag\":\"br\",\"attrs\":{},\"children\":[]},\"een \",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"project.\"]}]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 14px 0 0; max-width: 520px; font: 400 18px/1.6 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Stuur je tekening, bestek of idee. Ik kijk mee en je hoort binnen één werkdag van me.\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 13px; color: #5B636D; margin-top: 14px\"},\"children\":[\"MICHEL · ONTWERP & CALCULATIE\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 0 1 300px; display: flex; flex-direction: column; gap: 12px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"#\",\"style\":\"justify-content: space-between\"},\"children\":[\"Vraag offerte aan \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"tel:+31620875037\",\"style\":\"justify-content: space-between; background: #2E2F31\"},\"children\":[\"06 20 87 50 37 \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]}]}]}],\"section\":\"CONTACT\"},{\"tag\":\"footer\",\"attrs\":{\"class\":\"ft\",\"style\":\"background: #2E2F31; color: #B4BAC2\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 88px 32px 40px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 48px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; align-items: center; gap: 12px\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 36px; height: 36px; background: #F4073B; color: #fff; font: 700 19px Barlow, sans-serif; display: flex; align-items: center; justify-content: center\"},\"children\":[\"FW\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 23px Barlow, sans-serif; color: #fff; letter-spacing: .05em\"},\"children\":[\"FERROWORKS\"]}]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 18px 0 0; font: 400 15px/1.6 Barlow, sans-serif\"},\"children\":[\"Staalconstructies en metaalmaatwerk voor de bouw.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 10px; font: 500 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Over ons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Diensten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Kwaliteit\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 10px; font: 500 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Projecten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Blog\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Contact\"]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"display: flex; flex-direction: column; gap: 10px; font-size: 14px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"tel:+31620875037\"},\"children\":[\"+31 6 20 87 50 37\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"mailto:info@ferro.works\"},\"children\":[\"info@ferro.works\"]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Rijneveld 83A, Boskoop\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"max-width: 1280px; margin: 0 auto; padding: 24px 32px 40px; border-top: 1px solid #3F4144; font-size: 12px; color: #7C848E; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"span\",\"attrs\":{},\"children\":[\"© 2026 FERROWORKS\"]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"STAALCONSTRUCTIES · ZUID-HOLLAND\"]}]}],\"section\":\"FOOTER\"}]}"),
	home: /* @__PURE__ */ JSON.parse("{\"tag\":\"div\",\"attrs\":{\"style\":\"font-family: Barlow, sans-serif; color: #1B1F24; background: #ECECEA\"},\"children\":[{\"tag\":\"header\",\"attrs\":{\"style\":\"position: sticky; top: 0; z-index: 10; background: #fff; border-bottom: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 0 32px; height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"aria-label\":\"FerroWorks home\",\"style\":\"display: flex; align-items: center; gap: 12px; text-decoration: none\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 40px; height: 40px; background: #F4073B; color: #fff; font: 700 21px Barlow, sans-serif; display: flex; align-items: center; justify-content: center\"},\"children\":[\"FW\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 25px Barlow, sans-serif; color: #2E2F31; letter-spacing: .05em\"},\"children\":[\"FERRO\",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"WORKS\"]}]}]},{\"tag\":\"nav\",\"attrs\":{\"style\":\"display: flex; gap: 34px; flex-wrap: wrap; font: 600 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Over ons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Diensten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Projecten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Kwaliteit\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Blog\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Contact\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; align-items: center; gap: 20px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"tel:+31620875037\",\"class\":\"mono\",\"style\":\"color: #2E2F31; text-decoration: none; font-size: 14px\"},\"children\":[\"06 20 87 50 37\"]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"#\",\"style\":\"min-height: 44px; padding: 0 20px; font-size: 14px\"},\"children\":[\"Neem contact op\"]}]}]}],\"section\":\"NAV\"},{\"tag\":\"section\",\"attrs\":{\"class\":\"ph\",\"style\":\"min-height: 720px; position: relative; padding: 0; align-items: stretch\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"position: absolute; right: 32px; bottom: 24px\",\"class\":\"mono\"},\"children\":[\"FOTO: EIGEN WERKPLAATS · LASSEN AAN PROJECT\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; width: 100%; margin: 0 auto; padding: 120px 32px 96px; box-sizing: border-box; display: flex; flex-direction: column; justify-content: flex-end\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\",\"style\":\"color: #FF6B88\"},\"children\":[\"Staalbouw & metaalmaatwerk · Boskoop\"]},{\"tag\":\"h1\",\"attrs\":{\"style\":\"margin: 28px 0 0; font: 700 104px/.98 Barlow, sans-serif; color: #fff; letter-spacing: -.01em\"},\"children\":[\"Vormgevers\",{\"tag\":\"br\",\"attrs\":{},\"children\":[]},\"in \",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"metaal.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 40px; margin-top: 40px; padding-top: 32px; border-top: 1px solid rgba(255,255,255,.18)\"},\"children\":[{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; max-width: 520px; font: 400 20px/1.55 Barlow, sans-serif; color: #D5D9DE\"},\"children\":[\"Van tekening tot montage. Balkons, trappen, hekwerken en constructiewerk in staal, RVS en aluminium – voor aannemers in Zuid-Holland.\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; gap: 12px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"#\"},\"children\":[\"Bekijk projecten \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn out\",\"href\":\"#\"},\"children\":[\"Onze diensten\"]}]}]}]}],\"section\":\"HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 120px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-wrap: wrap; gap: 72px; align-items: stretch\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 480px; display: flex; flex-direction: column; justify-content: space-between; gap: 40px; padding: 8px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Wie we zijn\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"margin-top: 24px; font-size: 60px\"},\"children\":[\"Een staalpartner die verder kijkt dan staal.\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 32px 0 0; font: 500 22px/1.55 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"FerroWorks is een staalbouwbedrijf uit Boskoop. Jaren in de luxe superjachtbouw leerden ons tekenen en bouwen op de millimeter – die lat leggen we nu op ieder balkon, iedere trap en ieder hekwerk.\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 20px 0 0; font: 400 18px/1.7 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"We nemen het hele staalpakket over: van de grote, kritieke onderdelen in je planning tot de kleine hulpstalen die op de bouw net ontbreken. Geen losse onderdelen, maar staalwerk dat gewoon klopt.\"]}]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"#\",\"style\":\"align-self: flex-start\"},\"children\":[\"Meer over ons \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"flex: 1 1 520px; min-height: 600px; position: relative\"},\"children\":[\"\\nFOTO: DETAIL LASNAAD / BOUTVERBINDING\\n\",{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"position: absolute; left: 24px; right: 24px; top: 24px; display: flex; align-items: center; gap: 8px; color: #8C949E; font-size: 11px\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 1px; height: 12px; background: #8C949E\"},\"children\":[]},{\"tag\":\"span\",\"attrs\":{\"style\":\"flex: 1; height: 1px; background: #8C949E\"},\"children\":[]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"± 1 MM\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"flex: 1; height: 1px; background: #8C949E\"},\"children\":[]},{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 1px; height: 12px; background: #8C949E\"},\"children\":[]}]}]}]}],\"section\":\"WIE WE ZIJN\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 120px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; justify-content: space-between; align-items: center; margin-bottom: 28px; gap: 16px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Wat we maken\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; align-items: center; gap: 16px\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 13px; color: #5B636D\"},\"children\":[\"02 / 06\"]},{\"tag\":\"button\",\"attrs\":{\"aria-label\":\"Vorig project\",\"style\":\"width: 52px; height: 52px; border: 1.5px solid #2E2F31; background: #fff; cursor: pointer; font-size: 18px\"},\"children\":[\"←\"]},{\"tag\":\"button\",\"attrs\":{\"aria-label\":\"Volgend project\",\"style\":\"width: 52px; height: 52px; border: 0; background: #2E2F31; color: #fff; cursor: pointer; font-size: 18px\"},\"children\":[\"→\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-wrap: wrap; gap: 8px; margin: -8px 0 24px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; font: 600 14px Barlow, sans-serif; text-decoration: none; border: 1.5px solid #CFCFCA; color: #2E2F31;\"},\"children\":[\"Alles\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; font: 600 14px Barlow, sans-serif; text-decoration: none; background: #2E2F31; color: #fff;\"},\"children\":[\"Balkons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; font: 600 14px Barlow, sans-serif; text-decoration: none; border: 1.5px solid #CFCFCA; color: #2E2F31;\"},\"children\":[\"Hekwerken\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; font: 600 14px Barlow, sans-serif; text-decoration: none; border: 1.5px solid #CFCFCA; color: #2E2F31;\"},\"children\":[\"Trappen\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; font: 600 14px Barlow, sans-serif; text-decoration: none; border: 1.5px solid #CFCFCA; color: #2E2F31;\"},\"children\":[\"Constructiewerk\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; font: 600 14px Barlow, sans-serif; text-decoration: none; border: 1.5px solid #CFCFCA; color: #2E2F31;\"},\"children\":[\"Maatwerk\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-wrap: wrap; background: #2E2F31\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 380px; padding: 56px; box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between; gap: 48px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #8C949E\"},\"children\":[\"PRJ 2026-04 · BALKONS\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 16px 0 0; font: 700 48px/.95 Barlow, sans-serif; color: #fff\"},\"children\":[\"Stalen balkon­constructie Zoeterwoude-Dorp\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; border-top: 1px solid #3F4144; padding-top: 20px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 11px; color: #8C949E\"},\"children\":[\"MATERIAAL\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"color: #fff; font-weight: 600; margin-top: 4px\"},\"children\":[\"Staal\"]}]},{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 11px; color: #8C949E\"},\"children\":[\"AFWERKING\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"color: #fff; font-weight: 600; margin-top: 4px\"},\"children\":[\"Verzinkt + coat\"]}]},{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 11px; color: #8C949E\"},\"children\":[\"SCOPE\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"color: #fff; font-weight: 600; margin-top: 4px\"},\"children\":[\"Teken t/m montage\"]}]}]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #fff; font: 700 15px Barlow, sans-serif; text-transform: uppercase; letter-spacing: .04em\"},\"children\":[\"Bekijk het project \",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"→\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"flex: 1.6 1 520px; min-height: 520px\"},\"children\":[\"FOTO: BALKON ZOETERWOUDE (IMG_0945)\"]}]}],\"section\":\"UITGELICHT PROJECT\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 120px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap; margin-bottom: 40px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Onze diensten\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"margin-top: 24px\"},\"children\":[\"Van tekening tot montage\"]}]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; max-width: 420px; font: 400 17px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Eén partij voor het hele traject. Je kunt ons voor één stap inschakelen, of voor alles.\"]}]},{\"tag\":\"div\",\"attrs\":{\"aria-hidden\":\"true\",\"style\":\"display: flex; align-items: center; margin-bottom: 16px\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 10px; height: 10px; background: #F4073B\"},\"children\":[]},{\"tag\":\"span\",\"attrs\":{\"style\":\"flex: 1; height: 2px; background: #F4073B\"},\"children\":[]},{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 10px; height: 10px; background: #F4073B\"},\"children\":[]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 16px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"class\":\"tile\",\"href\":\"#\",\"style\":\"height: 460px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"position: absolute; inset: 0; align-items: flex-start\"},\"children\":[\"FOTO: TEKENING / 3D-MODEL\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"bar\",\"style\":\"min-height: 170px; box-sizing: border-box; display: flex; flex-direction: column\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 14px Barlow, sans-serif; color: #F4073B; letter-spacing: .08em\"},\"children\":[\"01\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 30px/1.05 Barlow, sans-serif; color: #fff; margin-top: 8px\"},\"children\":[\"Engineering & ontwerp\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 10px 0 0; font: 400 15px/1.5 Barlow, sans-serif; color: #B9BCC0\"},\"children\":[\"Van eerste schets tot goedgekeurde productietekening.\"]}]}]},{\"tag\":\"a\",\"attrs\":{\"class\":\"tile\",\"href\":\"#\",\"style\":\"height: 460px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"position: absolute; inset: 0; align-items: flex-start\"},\"children\":[\"FOTO: WERKPLAATS\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"bar\",\"style\":\"min-height: 170px; box-sizing: border-box; display: flex; flex-direction: column\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 14px Barlow, sans-serif; color: #F4073B; letter-spacing: .08em\"},\"children\":[\"02\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 30px/1.05 Barlow, sans-serif; color: #fff; margin-top: 8px\"},\"children\":[\"Productie & bewerking\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 10px 0 0; font: 400 15px/1.5 Barlow, sans-serif; color: #B9BCC0\"},\"children\":[\"Zagen, lasersnijden, zetten en lassen in onze eigen werkplaats.\"]}]}]},{\"tag\":\"a\",\"attrs\":{\"class\":\"tile\",\"href\":\"#\",\"style\":\"height: 460px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"position: absolute; inset: 0; align-items: flex-start\"},\"children\":[\"FOTO: MONTAGE OP LOCATIE\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"bar\",\"style\":\"min-height: 170px; box-sizing: border-box; display: flex; flex-direction: column\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 14px Barlow, sans-serif; color: #F4073B; letter-spacing: .08em\"},\"children\":[\"03\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 30px/1.05 Barlow, sans-serif; color: #fff; margin-top: 8px\"},\"children\":[\"Montage\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 10px 0 0; font: 400 15px/1.5 Barlow, sans-serif; color: #B9BCC0\"},\"children\":[\"Plaatsen op de bouw met eigen materieel, veilig en volgens planning.\"]}]}]},{\"tag\":\"a\",\"attrs\":{\"class\":\"tile\",\"href\":\"#\",\"style\":\"height: 460px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"position: absolute; inset: 0; align-items: flex-start\"},\"children\":[\"FOTO: REPARATIE OP LOCATIE\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"bar\",\"style\":\"min-height: 170px; box-sizing: border-box; display: flex; flex-direction: column\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 14px Barlow, sans-serif; color: #F4073B; letter-spacing: .08em\"},\"children\":[\"04\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 30px/1.05 Barlow, sans-serif; color: #fff; margin-top: 8px\"},\"children\":[\"Reparatie & onderhoud\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 10px 0 0; font: 400 15px/1.5 Barlow, sans-serif; color: #B9BCC0\"},\"children\":[\"Herstelwerk en onderhoud aan staal, RVS en aluminium.\"]}]}]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"margin-top: 72px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Onze werkwijze\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 0 32px; margin-top: 20px; border-top: 2px solid #2E2F31\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 28px 28px 0 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 56px/1 Barlow, sans-serif; color: #F4073B\"},\"children\":[\"01\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 14px 0 8px; font: 700 22px/1.2 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Vaste prijs, geen verrassing van onze kant\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 16px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Meerwerk dat ontstaat doordat wij iets niet vooraf hebben doordacht, komt niet voor jouw rekening.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 28px 28px 0 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 56px/1 Barlow, sans-serif; color: #F4073B\"},\"children\":[\"02\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 14px 0 8px; font: 700 22px/1.2 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Eén partij, geen wijzende vingers\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 16px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Engineering, productie en montage lopen als één traject, met één aanspreekpunt.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 28px 28px 0 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 56px/1 Barlow, sans-serif; color: #F4073B\"},\"children\":[\"03\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 14px 0 8px; font: 700 22px/1.2 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Vooraf doordacht, niet halverwege ontdekt\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 16px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Materiaalkeuze en verbindingen staan vast vóórdat er geproduceerd wordt.\"]}]}]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"margin-top: 56px; padding: 26px 0; border-top: 1px solid #DCDCD8; border-bottom: 1px solid #DCDCD8; display: flex; flex-wrap: wrap; align-items: center; gap: 16px 40px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Actief in\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 18px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Bouw & utiliteit\"]},{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\",\"style\":\"color: #F4073B\"},\"children\":[\"•\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 18px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Industrie\"]},{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\",\"style\":\"color: #F4073B\"},\"children\":[\"•\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 18px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Architectuur & design\"]},{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\",\"style\":\"color: #F4073B\"},\"children\":[\"•\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 18px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Maritiem\"]}]}],\"section\":\"DIENSTEN\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"background: #2E2F31; margin-top: 120px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 88px 32px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap; margin-bottom: 40px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\",\"style\":\"color: #FF6B88\"},\"children\":[\"Kwaliteit\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"margin-top: 24px; color: #fff\"},\"children\":[\"Gecertificeerd & gecontroleerd\"]}]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"#\"},\"children\":[\"Meer over kwaliteit \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"border: 2px solid #fff; background: #fff; padding: 28px 28px 26px; display: flex; flex-direction: column; gap: 10px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 800 44px/1 Barlow, sans-serif; color: #F4073B; letter-spacing: -.01em\"},\"children\":[\"EN 1090\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 15px Barlow, sans-serif; letter-spacing: .1em; text-transform: uppercase; color: #2E2F31\"},\"children\":[\"EXC2 · CE-markering\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 4px 0 0; font: 400 16px/1.55 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Constructief staal volgens de Europese norm, met gecontroleerde productie (FPC).\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"border: 1.5px solid rgba(255,255,255,.35); padding: 28px 28px 26px; display: flex; flex-direction: column; gap: 10px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 800 44px/1 Barlow, sans-serif; color: #fff; letter-spacing: -.01em\"},\"children\":[\"VCA\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 15px Barlow, sans-serif; letter-spacing: .1em; text-transform: uppercase; color: #fff\"},\"children\":[\"Veilig werken\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 4px 0 0; font: 400 16px/1.55 Barlow, sans-serif; color: #B9BCC0\"},\"children\":[\"Veilig en volgens de regels werken op de bouwplaats.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"border: 1.5px solid rgba(255,255,255,.35); padding: 28px 28px 26px; display: flex; flex-direction: column; gap: 10px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 800 44px/1 Barlow, sans-serif; color: #fff; letter-spacing: -.01em\"},\"children\":[\"Metaalunie\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 15px Barlow, sans-serif; letter-spacing: .1em; text-transform: uppercase; color: #fff\"},\"children\":[\"Lid Koninklijke Metaalunie\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 4px 0 0; font: 400 16px/1.55 Barlow, sans-serif; color: #B9BCC0\"},\"children\":[\"We werken onder de Metaalunievoorwaarden: heldere afspraken over levering, garantie en aansprakelijkheid.\"]}]}]}]}],\"section\":\"KWALITEIT\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 120px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"border-top: 1px solid #DCDCD8; border-bottom: 1px solid #DCDCD8; padding: 36px 0; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 28px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Opdrachtgevers\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 17px Barlow, sans-serif; color: #5B636D; white-space: nowrap\"},\"children\":[\"Van der Plas\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 17px Barlow, sans-serif; color: #5B636D; white-space: nowrap\"},\"children\":[\"Sandton Bouw\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 17px Barlow, sans-serif; color: #5B636D; white-space: nowrap\"},\"children\":[\"Bouw-Raad\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 17px Barlow, sans-serif; color: #5B636D; white-space: nowrap\"},\"children\":[\"Donker Groep\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 17px Barlow, sans-serif; color: #5B636D; white-space: nowrap\"},\"children\":[\"Scope\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 17px Barlow, sans-serif; color: #5B636D; white-space: nowrap\"},\"children\":[\"Rondeltap Tuinen\"]}]}],\"section\":\"OPDRACHTGEVERS\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 120px 32px 0; display: flex; flex-wrap: wrap; gap: 64px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 340px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"FAQ\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"margin-top: 24px\"},\"children\":[\"Veelgestelde\",{\"tag\":\"br\",\"attrs\":{},\"children\":[]},\"vragen\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 2 1 600px; border-bottom: 1px solid #DCDCD8\"},\"children\":[{\"tag\":\"details\",\"attrs\":{\"open\":null},\"children\":[{\"tag\":\"summary\",\"attrs\":{},\"children\":[\"Kunnen jullie meedenken in de ontwerpfase?\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0 0 26px; max-width: 680px; font: 400 17px/1.65 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Ja, juist daar maken we het verschil. We kijken mee naar materiaal, verbindingen en maakbaarheid voordat er een prijs ligt.\"]}]},{\"tag\":\"details\",\"attrs\":{},\"children\":[{\"tag\":\"summary\",\"attrs\":{},\"children\":[\"Verzorgen jullie ook tekenwerk en montage?\"]}]},{\"tag\":\"details\",\"attrs\":{},\"children\":[{\"tag\":\"summary\",\"attrs\":{},\"children\":[\"Hoe gaan jullie om met meerwerk?\"]}]},{\"tag\":\"details\",\"attrs\":{},\"children\":[{\"tag\":\"summary\",\"attrs\":{},\"children\":[\"Nemen jullie zowel kleine als grote projecten aan?\"]}]},{\"tag\":\"details\",\"attrs\":{},\"children\":[{\"tag\":\"summary\",\"attrs\":{},\"children\":[\"Wij hebben al een vaste staalpartner. Waarom met jullie praten?\"]}]}]}],\"section\":\"FAQ\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"margin-top: 140px; background: linear-gradient(#ECECEA 50%, #2E2F31 50%)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 0 32px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"background: #fff; border-top: 4px solid #F4073B; box-shadow: 0 12px 34px rgba(0,0,0,.14); padding: 56px 64px; display: flex; flex-wrap: wrap; align-items: center; gap: 48px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"width: 176px; height: 208px; flex: 0 0 176px; justify-content: center; align-items: center; text-align: center\"},\"children\":[\"FOTO MICHEL\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 380px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Klaar om te starten?\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"font-size: 52px; margin-top: 16px\"},\"children\":[\"Maak van jouw idee\",{\"tag\":\"br\",\"attrs\":{},\"children\":[]},\"een \",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"project.\"]}]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 14px 0 0; max-width: 520px; font: 400 18px/1.6 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Stuur je tekening, bestek of idee. Ik kijk mee en je hoort binnen één werkdag van me.\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 13px; color: #5B636D; margin-top: 14px\"},\"children\":[\"MICHEL · ONTWERP & CALCULATIE\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 0 1 300px; display: flex; flex-direction: column; gap: 12px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"#\",\"style\":\"justify-content: space-between\"},\"children\":[\"Vraag offerte aan \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"tel:+31620875037\",\"style\":\"justify-content: space-between; background: #2E2F31\"},\"children\":[\"06 20 87 50 37 \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]}]}]}],\"section\":\"CONTACT\"},{\"tag\":\"footer\",\"attrs\":{\"class\":\"ft\",\"style\":\"background: #2E2F31; color: #B4BAC2\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 88px 32px 40px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 48px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; align-items: center; gap: 12px\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 36px; height: 36px; background: #F4073B; color: #fff; font: 700 19px Barlow, sans-serif; display: flex; align-items: center; justify-content: center\"},\"children\":[\"FW\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 23px Barlow, sans-serif; color: #fff; letter-spacing: .05em\"},\"children\":[\"FERROWORKS\"]}]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 18px 0 0; font: 400 15px/1.6 Barlow, sans-serif\"},\"children\":[\"Staalconstructies en metaalmaatwerk voor de bouw.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 10px; font: 500 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Over ons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Diensten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Kwaliteit\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 10px; font: 500 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Projecten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Blog\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Contact\"]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"display: flex; flex-direction: column; gap: 10px; font-size: 14px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"tel:+31620875037\"},\"children\":[\"+31 6 20 87 50 37\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"mailto:info@ferro.works\"},\"children\":[\"info@ferro.works\"]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Rijneveld 83A, Boskoop\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"max-width: 1280px; margin: 0 auto; padding: 24px 32px 40px; border-top: 1px solid #3F4144; font-size: 12px; color: #7C848E; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"span\",\"attrs\":{},\"children\":[\"© 2026 FERROWORKS\"]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"STAALCONSTRUCTIES · ZUID-HOLLAND\"]}]}],\"section\":\"FOOTER\"}]}"),
	kwaliteit: /* @__PURE__ */ JSON.parse("{\"tag\":\"div\",\"attrs\":{\"style\":\"font-family: Barlow, sans-serif; color: #1B1F24; background: #ECECEA\"},\"children\":[{\"tag\":\"header\",\"attrs\":{\"style\":\"position: sticky; top: 0; z-index: 10; background: #fff; border-bottom: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 0 32px; height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"aria-label\":\"FerroWorks home\",\"style\":\"display: flex; align-items: center; gap: 12px; text-decoration: none\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 40px; height: 40px; background: #F4073B; color: #fff; font: 700 21px Barlow, sans-serif; display: flex; align-items: center; justify-content: center\"},\"children\":[\"FW\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 25px Barlow, sans-serif; color: #2E2F31; letter-spacing: .05em\"},\"children\":[\"FERRO\",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"WORKS\"]}]}]},{\"tag\":\"nav\",\"attrs\":{\"style\":\"display: flex; gap: 34px; flex-wrap: wrap; font: 600 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Over ons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Diensten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Projecten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"aria-current\":\"page\",\"style\":\"color: #F4073B; text-decoration: none; box-shadow: inset 0 -2px 0 #F4073B; padding-bottom: 4px\"},\"children\":[\"Kwaliteit\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Blog\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Contact\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; align-items: center; gap: 20px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"tel:+31620875037\",\"class\":\"mono\",\"style\":\"color: #2E2F31; text-decoration: none; font-size: 14px\"},\"children\":[\"06 20 87 50 37\"]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"#\",\"style\":\"min-height: 44px; padding: 0 20px; font-size: 14px\"},\"children\":[\"Neem contact op\"]}]}]}],\"section\":\"NAV\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"background: #2E2F31\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 96px 32px 88px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 500 13px Barlow, sans-serif; color: #8C949E; margin-bottom: 28px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #B4BAC2; text-decoration: none\"},\"children\":[\"Home\"]},\" / Kwaliteit\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\",\"style\":\"color: #FF6B88\"},\"children\":[\"Kwaliteit & certificering\"]},{\"tag\":\"h1\",\"attrs\":{\"style\":\"margin: 24px 0 20px; font: 700 80px/1 Barlow, sans-serif; color: #fff\"},\"children\":[\"Staalwerk dat aantoonbaar klopt.\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0 0 56px; max-width: 640px; font: 400 19px/1.6 Barlow, sans-serif; color: #D5D9DE\"},\"children\":[\"Van lasprocedure tot opleverdossier: we werken volgens vaste normen en leggen het vast. Zo weet je als aannemer precies wat je krijgt – en kun je het aantonen richting je opdrachtgever.\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"border: 2px solid #fff; background: #fff; padding: 26px 28px; display: flex; flex-direction: column; gap: 8px; min-height: 150px; justify-content: flex-end\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 800 48px/1 Barlow, sans-serif; color: #F4073B\"},\"children\":[\"EN 1090\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 14px Barlow, sans-serif; letter-spacing: .12em; text-transform: uppercase; color: #2E2F31\"},\"children\":[\"EXC2 · CE-markering\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"border: 2px solid #fff; padding: 26px 28px; display: flex; flex-direction: column; gap: 8px; min-height: 150px; justify-content: flex-end\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 800 48px/1 Barlow, sans-serif; color: #fff\"},\"children\":[\"Metaalunie\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 14px Barlow, sans-serif; letter-spacing: .12em; text-transform: uppercase; color: #D5D9DE\"},\"children\":[\"Lid Koninklijke Metaalunie\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"border: 2px solid #fff; padding: 26px 28px; display: flex; flex-direction: column; gap: 8px; min-height: 150px; justify-content: flex-end\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 800 48px/1 Barlow, sans-serif; color: #fff\"},\"children\":[\"VCA\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 14px Barlow, sans-serif; letter-spacing: .12em; text-transform: uppercase; color: #D5D9DE\"},\"children\":[\"Veilig werken\"]}]}]}]}],\"section\":\"HERO KWALITEIT\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 120px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Overzicht\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"margin: 24px 0 48px\"},\"children\":[\"Onze certificeringen en normen\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: grid; grid-template-columns: repeat(auto-fit, minmax(480px, 1fr)); gap: 24px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"background: #fff; padding: 36px 40px; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #8C949E\"},\"children\":[\"01\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 8px 0 20px; font: 700 30px/1.1 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Kwaliteit\"]},{\"tag\":\"ul\",\"attrs\":{\"style\":\"list-style: none; margin: 0; padding: 0\"},\"children\":[{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 14px 0; border-top: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"display: flex; gap: 12px\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 3px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 17px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"NEN-EN 1090-1 – EXC2\"]},{\"tag\":\"br\",\"attrs\":{},\"children\":[]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 400 15px Barlow, sans-serif; color: #5B636D\"},\"children\":[\"CE-markering van constructief staal\"]}]}]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 14px 0; border-top: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"display: flex; gap: 12px\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 3px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 17px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Factory Production Control (FPC)\"]},{\"tag\":\"br\",\"attrs\":{},\"children\":[]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 400 15px Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Gecontroleerd productieproces volgens EN 1090\"]}]}]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 14px 0; border-top: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"display: flex; gap: 12px\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 3px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 17px Barlow, sans-serif; color: #D5D9DE\"},\"children\":[\"Lid Koninklijke Metaalunie\"]},{\"tag\":\"br\",\"attrs\":{},\"children\":[]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 400 15px Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Werken onder de Metaalunievoorwaarden\"]}]}]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 14px 0; border-top: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"display: flex; gap: 12px\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 3px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 17px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Eigen kwaliteitssysteem (A3-methode)\"]},{\"tag\":\"br\",\"attrs\":{},\"children\":[]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 400 15px Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Vaste controles per afdeling met A3-checklists\"]}]}]}]}]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"background: #fff; padding: 36px 40px; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #8C949E\"},\"children\":[\"02\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 8px 0 20px; font: 700 30px/1.1 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Lastechniek\"]},{\"tag\":\"ul\",\"attrs\":{\"style\":\"list-style: none; margin: 0; padding: 0\"},\"children\":[{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 14px 0; border-top: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"display: flex; gap: 12px\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 3px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 17px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Lasprocedures – WPS\"]},{\"tag\":\"br\",\"attrs\":{},\"children\":[]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 400 15px Barlow, sans-serif; color: #5B636D\"},\"children\":[\"NEN-EN-ISO 15609-1\"]}]}]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 14px 0; border-top: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"display: flex; gap: 12px\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 3px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 17px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Lasmethodekwalificaties – WPQR\"]},{\"tag\":\"br\",\"attrs\":{},\"children\":[]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 400 15px Barlow, sans-serif; color: #5B636D\"},\"children\":[\"NEN-EN-ISO 15614-1\"]}]}]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 14px 0; border-top: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"display: flex; gap: 12px\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 3px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 17px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Lascoördinatie\"]},{\"tag\":\"br\",\"attrs\":{},\"children\":[]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 400 15px Barlow, sans-serif; color: #5B636D\"},\"children\":[\"NEN-EN-ISO 14731\"]}]}]}]}]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"background: #fff; padding: 36px 40px; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #8C949E\"},\"children\":[\"03\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 8px 0 20px; font: 700 30px/1.1 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Veiligheid\"]},{\"tag\":\"ul\",\"attrs\":{\"style\":\"list-style: none; margin: 0; padding: 0\"},\"children\":[{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 14px 0; border-top: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"display: flex; gap: 12px\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 3px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 17px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"VCA\"]},{\"tag\":\"br\",\"attrs\":{},\"children\":[]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 400 15px Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Veilig werken op de bouwplaats\"]}]}]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 14px 0; border-top: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"display: flex; gap: 12px\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 3px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 17px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Werkplan & VGM per project\"]},{\"tag\":\"br\",\"attrs\":{},\"children\":[]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 400 15px Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Afgestemd op de locatie en de montage\"]}]}]}]}]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"background: #fff; padding: 36px 40px; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #8C949E\"},\"children\":[\"04\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 8px 0 20px; font: 700 30px/1.1 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Oplevering\"]},{\"tag\":\"ul\",\"attrs\":{\"style\":\"list-style: none; margin: 0; padding: 0\"},\"children\":[{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 14px 0; border-top: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"display: flex; gap: 12px\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 3px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 17px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Eindcontrole vóór uitlevering\"]},{\"tag\":\"br\",\"attrs\":{},\"children\":[]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 400 15px Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Maatvoering, laswerk en conservering\"]}]}]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 14px 0; border-top: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"display: flex; gap: 12px\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 3px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 17px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Opleverdossier\"]},{\"tag\":\"br\",\"attrs\":{},\"children\":[]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 400 15px Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Materiaalcertificaten, lasdocumentatie en meetrapporten\"]}]}]}]},{\"tag\":\"li\",\"attrs\":{\"style\":\"display: flex; gap: 12px; padding: 14px 0; border-top: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"display: flex; gap: 12px\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"18\",\"height\":\"18\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"stroke\":\"#F4073B\",\"stroke-width\":\"3\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 18px; margin-top: 3px\"},\"children\":[{\"tag\":\"path\",\"attrs\":{\"d\":\"M4 12.5 9.5 18 20 6\"},\"children\":[]}]},{\"tag\":\"span\",\"attrs\":{},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 17px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"CE-markering en prestatieverklaring (DoP)\"]},{\"tag\":\"br\",\"attrs\":{},\"children\":[]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 400 15px Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Bij ieder EN 1090-project\"]}]}]}]}]}]}]}],\"section\":\"OVERZICHT\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 120px 32px 0; display: flex; flex-wrap: wrap; gap: 64px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 340px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Downloads\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"margin-top: 24px\"},\"children\":[\"Certificaten\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 20px 0 0; max-width: 380px; font: 400 17px/1.6 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Voor je inkoopdossier of de aanbesteding: download de actuele certificaten direct.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 2 1 560px; display: flex; flex-direction: column; gap: 12px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: flex; align-items: center; justify-content: space-between; gap: 16px; background: #fff; padding: 22px 26px; text-decoration: none; box-shadow: 0 6px 18px rgba(0,0,0,.05)\"},\"children\":[{\"tag\":\"span\",\"attrs\":{},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"display: block; font: 700 18px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"EN 1090-certificaat\"]},{\"tag\":\"span\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #5B636D\"},\"children\":[\"PDF · EXC2\"]}]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 14px Barlow, sans-serif; color: #F4073B; text-transform: uppercase; letter-spacing: .04em; white-space: nowrap\"},\"children\":[\"Download ↓\"]}]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: flex; align-items: center; justify-content: space-between; gap: 16px; background: #fff; padding: 22px 26px; text-decoration: none; box-shadow: 0 6px 18px rgba(0,0,0,.05)\"},\"children\":[{\"tag\":\"span\",\"attrs\":{},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"display: block; font: 700 18px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"VCA-certificaat\"]},{\"tag\":\"span\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #5B636D\"},\"children\":[\"PDF\"]}]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 14px Barlow, sans-serif; color: #F4073B; text-transform: uppercase; letter-spacing: .04em; white-space: nowrap\"},\"children\":[\"Download ↓\"]}]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: flex; align-items: center; justify-content: space-between; gap: 16px; background: #fff; padding: 22px 26px; text-decoration: none; box-shadow: 0 6px 18px rgba(0,0,0,.05)\"},\"children\":[{\"tag\":\"span\",\"attrs\":{},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"display: block; font: 700 18px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Voorbeeld opleverdossier\"]},{\"tag\":\"span\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #5B636D\"},\"children\":[\"PDF\"]}]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 14px Barlow, sans-serif; color: #F4073B; text-transform: uppercase; letter-spacing: .04em; white-space: nowrap\"},\"children\":[\"Download ↓\"]}]}]}],\"section\":\"DOWNLOADS\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"margin-top: 140px; background: linear-gradient(#ECECEA 50%, #2E2F31 50%)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 0 32px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"background: #fff; border-top: 4px solid #F4073B; box-shadow: 0 12px 34px rgba(0,0,0,.14); padding: 56px 64px; display: flex; flex-wrap: wrap; align-items: center; gap: 48px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"width: 176px; height: 208px; flex: 0 0 176px; justify-content: center; align-items: center; text-align: center\"},\"children\":[\"FOTO MICHEL\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 380px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Klaar om te starten?\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"font-size: 52px; margin-top: 16px\"},\"children\":[\"Maak van jouw idee\",{\"tag\":\"br\",\"attrs\":{},\"children\":[]},\"een \",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"project.\"]}]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 14px 0 0; max-width: 520px; font: 400 18px/1.6 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Stuur je tekening, bestek of idee. Ik kijk mee en je hoort binnen één werkdag van me.\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 13px; color: #5B636D; margin-top: 14px\"},\"children\":[\"MICHEL · ONTWERP & CALCULATIE\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 0 1 300px; display: flex; flex-direction: column; gap: 12px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"#\",\"style\":\"justify-content: space-between\"},\"children\":[\"Vraag offerte aan \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"tel:+31620875037\",\"style\":\"justify-content: space-between; background: #2E2F31\"},\"children\":[\"06 20 87 50 37 \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]}]}]}],\"section\":\"CONTACT\"},{\"tag\":\"footer\",\"attrs\":{\"class\":\"ft\",\"style\":\"background: #2E2F31; color: #B4BAC2\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 88px 32px 40px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 48px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; align-items: center; gap: 12px\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 36px; height: 36px; background: #F4073B; color: #fff; font: 700 19px Barlow, sans-serif; display: flex; align-items: center; justify-content: center\"},\"children\":[\"FW\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 23px Barlow, sans-serif; color: #fff; letter-spacing: .05em\"},\"children\":[\"FERROWORKS\"]}]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 18px 0 0; font: 400 15px/1.6 Barlow, sans-serif\"},\"children\":[\"Staalconstructies en metaalmaatwerk voor de bouw.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 10px; font: 500 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Over ons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Diensten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Kwaliteit\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 10px; font: 500 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Projecten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Blog\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Contact\"]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"display: flex; flex-direction: column; gap: 10px; font-size: 14px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"tel:+31620875037\"},\"children\":[\"+31 6 20 87 50 37\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"mailto:info@ferro.works\"},\"children\":[\"info@ferro.works\"]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Rijneveld 83A, Boskoop\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"max-width: 1280px; margin: 0 auto; padding: 24px 32px 40px; border-top: 1px solid #3F4144; font-size: 12px; color: #7C848E; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"span\",\"attrs\":{},\"children\":[\"© 2026 FERROWORKS\"]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"STAALCONSTRUCTIES · ZUID-HOLLAND\"]}]}],\"section\":\"FOOTER\"}]}"),
	"over-ons": /* @__PURE__ */ JSON.parse("{\"tag\":\"div\",\"attrs\":{\"style\":\"font-family: Barlow, sans-serif; color: #1B1F24; background: #ECECEA\"},\"children\":[{\"tag\":\"header\",\"attrs\":{\"style\":\"position: sticky; top: 0; z-index: 10; background: #fff; border-bottom: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 0 32px; height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"Home-v4.dc.html\",\"aria-label\":\"FerroWorks home\",\"style\":\"display: flex; align-items: center; gap: 12px; text-decoration: none\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 40px; height: 40px; background: #F4073B; color: #fff; font: 700 21px Barlow, sans-serif; display: flex; align-items: center; justify-content: center\"},\"children\":[\"FW\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 25px Barlow, sans-serif; color: #2E2F31; letter-spacing: .05em\"},\"children\":[\"FERRO\",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"WORKS\"]}]}]},{\"tag\":\"nav\",\"attrs\":{\"style\":\"display: flex; gap: 34px; flex-wrap: wrap; font: 600 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"OverOns.dc.html\",\"aria-current\":\"page\",\"style\":\"color: #F4073B; text-decoration: none; box-shadow: inset 0 -2px 0 #F4073B; padding-bottom: 4px\"},\"children\":[\"Over ons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Diensten.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Diensten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Projecten.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Projecten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Kwaliteit.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Kwaliteit\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Blog.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Blog\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Contact.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Contact\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; align-items: center; gap: 20px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"tel:+31620875037\",\"class\":\"mono\",\"style\":\"color: #2E2F31; text-decoration: none; font-size: 14px\"},\"children\":[\"06 20 87 50 37\"]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"Contact.dc.html\",\"style\":\"min-height: 44px; padding: 0 20px; font-size: 14px\"},\"children\":[\"Neem contact op\"]}]}]}],\"section\":\"NAV\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"background: #2E2F31\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 88px 32px 80px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 500 13px Barlow, sans-serif; color: #8C949E; margin-bottom: 28px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #B4BAC2; text-decoration: none\"},\"children\":[\"Home\"]},\" / Over ons\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\",\"style\":\"color: #FF6B88\"},\"children\":[\"Over ons\"]},{\"tag\":\"h1\",\"attrs\":{\"style\":\"margin: 24px 0 20px; font: 700 76px/1 Barlow, sans-serif; color: #fff; max-width: 900px\"},\"children\":[\"Een staalpartner die verder kijkt dan staal.\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; max-width: 640px; font: 400 19px/1.6 Barlow, sans-serif; color: #D5D9DE\"},\"children\":[\"FerroWorks is een metaalbedrijf uit Boskoop voor maatwerk in staal, RVS en aluminium. Van voortraject tot montage, onder één dak.\"]}]}],\"section\":\"PAGINA-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 120px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-wrap: wrap; gap: 72px; align-items: stretch\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 480px; display: flex; flex-direction: column; justify-content: center\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Ons verhaal\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"margin: 24px 0 24px; font-size: 48px\"},\"children\":[\"Precisie uit de jachtbouw, nu op de bouwplaats.\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0 0 16px; font: 500 20px/1.6 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Na jaren in de luxe superjachtbouw – waar een millimeter te veel al te veel is – startte Michel in 2025 FerroWorks.\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 18px/1.7 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Die lat leggen we nu op ieder balkon, iedere trap en ieder hekwerk. Met eigen tekenwerk, een eigen werkplaats en eigen montage houden we het hele traject in de hand.\"]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"flex: 1 1 520px; min-height: 520px; align-items: flex-end\"},\"children\":[\"FOTO: WERKPLAATS RIJNEVELD\"]}]}],\"section\":\"PAGINA-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 120px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Waar wij vandaan komen\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"margin: 24px 0 32px\"},\"children\":[\"Vakmanschap, geen toeval\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: grid; grid-template-columns: repeat(auto-fit, minmax(460px, 1fr)); gap: 0 64px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; gap: 16px; padding: 28px 0; border-top: 1px solid #DCDCD8\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"22\",\"height\":\"22\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 22px; margin-top: 3px\"},\"children\":[{\"tag\":\"circle\",\"attrs\":{\"cx\":\"12\",\"cy\":\"12\",\"r\":\"9\",\"stroke\":\"#F4073B\",\"stroke-width\":\"2.5\"},\"children\":[]},{\"tag\":\"circle\",\"attrs\":{\"cx\":\"12\",\"cy\":\"12\",\"r\":\"4\",\"fill\":\"#F4073B\"},\"children\":[]}]},{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 0 0 8px; font: 700 22px/1.2 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Vakmanschap\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 17px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"15+ jaar ervaring in de staal- en jachtbouw, van productie tot werkvoorbereiding en projectaansturing bij toonaangevende bedrijven.\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; gap: 16px; padding: 28px 0; border-top: 1px solid #DCDCD8\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"22\",\"height\":\"22\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 22px; margin-top: 3px\"},\"children\":[{\"tag\":\"circle\",\"attrs\":{\"cx\":\"12\",\"cy\":\"12\",\"r\":\"9\",\"stroke\":\"#F4073B\",\"stroke-width\":\"2.5\"},\"children\":[]},{\"tag\":\"circle\",\"attrs\":{\"cx\":\"12\",\"cy\":\"12\",\"r\":\"4\",\"fill\":\"#F4073B\"},\"children\":[]}]},{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 0 0 8px; font: 700 22px/1.2 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Certificering\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 17px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"VCA, EN-1090 en CE — vastgelegde standaard voor veiligheid, kwaliteit en conformiteit in elk project.\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; gap: 16px; padding: 28px 0; border-top: 1px solid #DCDCD8\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"22\",\"height\":\"22\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 22px; margin-top: 3px\"},\"children\":[{\"tag\":\"circle\",\"attrs\":{\"cx\":\"12\",\"cy\":\"12\",\"r\":\"9\",\"stroke\":\"#F4073B\",\"stroke-width\":\"2.5\"},\"children\":[]},{\"tag\":\"circle\",\"attrs\":{\"cx\":\"12\",\"cy\":\"12\",\"r\":\"4\",\"fill\":\"#F4073B\"},\"children\":[]}]},{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 0 0 8px; font: 700 22px/1.2 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Team\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 17px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Een vast team van 4 man voor productie en montage, aangestuurd vanuit één traject van voortraject tot oplevering.\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; gap: 16px; padding: 28px 0; border-top: 1px solid #DCDCD8\"},\"children\":[{\"tag\":\"svg\",\"attrs\":{\"width\":\"22\",\"height\":\"22\",\"viewbox\":\"0 0 24 24\",\"fill\":\"none\",\"aria-hidden\":\"true\",\"style\":\"flex: 0 0 22px; margin-top: 3px\"},\"children\":[{\"tag\":\"circle\",\"attrs\":{\"cx\":\"12\",\"cy\":\"12\",\"r\":\"9\",\"stroke\":\"#F4073B\",\"stroke-width\":\"2.5\"},\"children\":[]},{\"tag\":\"circle\",\"attrs\":{\"cx\":\"12\",\"cy\":\"12\",\"r\":\"4\",\"fill\":\"#F4073B\"},\"children\":[]}]},{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 0 0 8px; font: 700 22px/1.2 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Materialen\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 17px/1.6 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Staal, aluminium en RVS — MIG/MAG, TIG en elektrode lassen, ook op locatie.\"]}]}]}]}],\"section\":\"PAGINA-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 120px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap; margin-bottom: 40px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Het team\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"margin-top: 24px\"},\"children\":[\"De mensen achter je project\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: grid; grid-template-columns: repeat(auto-fit, minmax(480px, 1fr)); gap: 24px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"background: #fff; display: flex; flex-wrap: wrap; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"flex: 0 0 220px; min-height: 280px; justify-content: center; align-items: center\"},\"children\":[\"FOTO MICHEL\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 260px; padding: 32px 32px 28px\"},\"children\":[{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 0; font: 700 28px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Michel\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #F4073B; letter-spacing: .1em; text-transform: uppercase; margin-top: 4px\"},\"children\":[\"Tekenaar · ontwerp & calculatie\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 16px 0 0; font: 400 16px/1.6 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Verantwoordelijk voor ontwerp, calculatie en het eerste contact met opdrachtgevers.\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 16px 0 0; padding-left: 14px; border-left: 3px solid #F4073B; font: 500 italic 16px/1.5 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"“Een goed ontwerp voorkomt negen van de tien verrassingen op de bouwplaats.”\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"background: #fff; display: flex; flex-wrap: wrap; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"flex: 0 0 220px; min-height: 280px; justify-content: center; align-items: center\"},\"children\":[\"FOTO RICHARD\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 260px; padding: 32px 32px 28px\"},\"children\":[{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 0; font: 700 28px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Richard\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #F4073B; letter-spacing: .1em; text-transform: uppercase; margin-top: 4px\"},\"children\":[\"Voorman · productie & montage\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 16px 0 0; font: 400 16px/1.6 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Bewaakt kwaliteit en planning van werkplaats tot montage, en is je dagelijkse aanspreekpunt tijdens de uitvoering.\"]}]}]}]}],\"section\":\"PAGINA-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"background: #2E2F31; margin-top: 120px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 88px 32px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\",\"style\":\"color: #FF6B88\"},\"children\":[\"Hoe we werken\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"margin: 24px 0 40px; color: #fff\"},\"children\":[\"Vier afspraken met onszelf\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"border: 1.5px solid rgba(255,255,255,.25); padding: 28px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 32px/1 Barlow, sans-serif; color: #F4073B\"},\"children\":[\"01\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 14px 0 8px; font: 700 21px/1.2 Barlow, sans-serif; color: #fff\"},\"children\":[\"Liever bellen dan mailen\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 15px/1.6 Barlow, sans-serif; color: #B9BCC0\"},\"children\":[\"Bij twijfel pakken we de telefoon. Dat scheelt dagen.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"border: 1.5px solid rgba(255,255,255,.25); padding: 28px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 32px/1 Barlow, sans-serif; color: #F4073B\"},\"children\":[\"02\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 14px 0 8px; font: 700 21px/1.2 Barlow, sans-serif; color: #fff\"},\"children\":[\"Eén gezicht van schets tot montage\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 15px/1.6 Barlow, sans-serif; color: #B9BCC0\"},\"children\":[\"Dezelfde persoon begeleidt je project van begin tot eind.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"border: 1.5px solid rgba(255,255,255,.25); padding: 28px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 32px/1 Barlow, sans-serif; color: #F4073B\"},\"children\":[\"03\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 14px 0 8px; font: 700 21px/1.2 Barlow, sans-serif; color: #fff\"},\"children\":[\"We zeggen ook nee\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 15px/1.6 Barlow, sans-serif; color: #B9BCC0\"},\"children\":[\"Past iets niet binnen budget of planning, dan zeggen we dat eerlijk.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"border: 1.5px solid rgba(255,255,255,.25); padding: 28px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 700 32px/1 Barlow, sans-serif; color: #F4073B\"},\"children\":[\"04\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 14px 0 8px; font: 700 21px/1.2 Barlow, sans-serif; color: #fff\"},\"children\":[\"Kom gerust kijken\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 15px/1.6 Barlow, sans-serif; color: #B9BCC0\"},\"children\":[\"Bij grotere projecten ben je welkom in onze werkplaats.\"]}]}]}]}],\"section\":\"PAGINA-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 120px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; padding: 32px 0; border-top: 1px solid #DCDCD8; border-bottom: 1px solid #DCDCD8\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Werkgebied\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 18px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Boskoop\"]},{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\",\"style\":\"color: #F4073B\"},\"children\":[\"•\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 18px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Gouda\"]},{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\",\"style\":\"color: #F4073B\"},\"children\":[\"•\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 18px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Alphen aan den Rijn\"]},{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\",\"style\":\"color: #F4073B\"},\"children\":[\"•\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 18px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Waddinxveen\"]},{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\",\"style\":\"color: #F4073B\"},\"children\":[\"•\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 18px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Zoetermeer\"]},{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\",\"style\":\"color: #F4073B\"},\"children\":[\"•\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 18px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Leiden\"]},{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\",\"style\":\"color: #F4073B\"},\"children\":[\"•\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 18px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Den Haag\"]},{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\",\"style\":\"color: #F4073B\"},\"children\":[\"•\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 600 18px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Rotterdam\"]}]}],\"section\":\"PAGINA-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"margin-top: 140px; background: linear-gradient(#ECECEA 50%, #2E2F31 50%)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 0 32px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"background: #fff; border-top: 4px solid #F4073B; box-shadow: 0 12px 34px rgba(0,0,0,.14); padding: 56px 64px; display: flex; flex-wrap: wrap; align-items: center; gap: 48px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"width: 176px; height: 208px; flex: 0 0 176px; justify-content: center; align-items: center; text-align: center\"},\"children\":[\"FOTO MICHEL\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 380px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Klaar om te starten?\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"font-size: 52px; margin-top: 16px\"},\"children\":[\"Maak van jouw idee\",{\"tag\":\"br\",\"attrs\":{},\"children\":[]},\"een \",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"project.\"]}]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 14px 0 0; max-width: 520px; font: 400 18px/1.6 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Stuur je tekening, bestek of idee. Ik kijk mee en je hoort binnen één werkdag van me.\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 13px; color: #5B636D; margin-top: 14px\"},\"children\":[\"MICHEL · ONTWERP & CALCULATIE\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 0 1 300px; display: flex; flex-direction: column; gap: 12px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"Contact.dc.html\",\"style\":\"justify-content: space-between\"},\"children\":[\"Vraag offerte aan \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"tel:+31620875037\",\"style\":\"justify-content: space-between; background: #2E2F31\"},\"children\":[\"06 20 87 50 37 \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]}]}]}],\"section\":\"CONTACT\"},{\"tag\":\"footer\",\"attrs\":{\"class\":\"ft\",\"style\":\"background: #2E2F31; color: #B4BAC2\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 88px 32px 40px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 48px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; align-items: center; gap: 12px\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 36px; height: 36px; background: #F4073B; color: #fff; font: 700 19px Barlow, sans-serif; display: flex; align-items: center; justify-content: center\"},\"children\":[\"FW\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 23px Barlow, sans-serif; color: #fff; letter-spacing: .05em\"},\"children\":[\"FERROWORKS\"]}]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 18px 0 0; font: 400 15px/1.6 Barlow, sans-serif\"},\"children\":[\"Staalconstructies en metaalmaatwerk voor de bouw.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 10px; font: 500 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Over ons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Diensten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Kwaliteit\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 10px; font: 500 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Projecten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Blog\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Contact\"]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"display: flex; flex-direction: column; gap: 10px; font-size: 14px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"tel:+31620875037\"},\"children\":[\"+31 6 20 87 50 37\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"mailto:info@ferro.works\"},\"children\":[\"info@ferro.works\"]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Rijneveld 83A, Boskoop\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"max-width: 1280px; margin: 0 auto; padding: 24px 32px 40px; border-top: 1px solid #3F4144; font-size: 12px; color: #7C848E; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"span\",\"attrs\":{},\"children\":[\"© 2026 FERROWORKS\"]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"STAALCONSTRUCTIES · ZUID-HOLLAND\"]}]}],\"section\":\"FOOTER\"}]}"),
	"project-voorbeeld": /* @__PURE__ */ JSON.parse("{\"tag\":\"div\",\"attrs\":{\"style\":\"font-family: Barlow, sans-serif; color: #1B1F24; background: #ECECEA\"},\"children\":[{\"tag\":\"header\",\"attrs\":{\"style\":\"position: sticky; top: 0; z-index: 10; background: #fff; border-bottom: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 0 32px; height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"Home-v4.dc.html\",\"aria-label\":\"FerroWorks home\",\"style\":\"display: flex; align-items: center; gap: 12px; text-decoration: none\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 40px; height: 40px; background: #F4073B; color: #fff; font: 700 21px Barlow, sans-serif; display: flex; align-items: center; justify-content: center\"},\"children\":[\"FW\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 25px Barlow, sans-serif; color: #2E2F31; letter-spacing: .05em\"},\"children\":[\"FERRO\",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"WORKS\"]}]}]},{\"tag\":\"nav\",\"attrs\":{\"style\":\"display: flex; gap: 34px; flex-wrap: wrap; font: 600 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"OverOns.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Over ons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Diensten.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Diensten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Projecten.dc.html\",\"aria-current\":\"page\",\"style\":\"color: #F4073B; text-decoration: none; box-shadow: inset 0 -2px 0 #F4073B; padding-bottom: 4px\"},\"children\":[\"Projecten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Kwaliteit.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Kwaliteit\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Blog.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Blog\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Contact.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Contact\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; align-items: center; gap: 20px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"tel:+31620875037\",\"class\":\"mono\",\"style\":\"color: #2E2F31; text-decoration: none; font-size: 14px\"},\"children\":[\"06 20 87 50 37\"]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"Contact.dc.html\",\"style\":\"min-height: 44px; padding: 0 20px; font-size: 14px\"},\"children\":[\"Neem contact op\"]}]}]}],\"section\":\"NAV\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 56px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 500 13px Barlow, sans-serif; color: #5B636D; margin-bottom: 24px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #5B636D; text-decoration: none\"},\"children\":[\"Home\"]},\" / \",{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #5B636D; text-decoration: none\"},\"children\":[\"Projecten\"]},\" / Hekwerk Amsterdam De Pijp\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"display: inline-block; background: #F4073B; color: #fff; font: 700 12px Barlow, sans-serif; letter-spacing: .1em; text-transform: uppercase; padding: 6px 10px\"},\"children\":[\"Hekwerken\"]},{\"tag\":\"h1\",\"attrs\":{\"style\":\"margin: 20px 0 32px; font: 700 64px/1.02 Barlow, sans-serif; color: #2E2F31; max-width: 960px\"},\"children\":[\"Hekwerk Amsterdam De Pijp – RVS balustrade op maat\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 600px; align-items: flex-end\"},\"children\":[\"FOTO: RVS BALUSTRADE DE PIJP (GROOT)\"]}],\"section\":\"PROJECT-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 80px 32px 0; display: flex; flex-wrap: wrap; gap: 72px; align-items: flex-start\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 2 1 560px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Over dit project\"]},{\"tag\":\"h2\",\"attrs\":{\"style\":\"margin: 16px 0 18px; font: 700 32px/1.1 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Een balustrade die past bij het pand\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0 0 16px; font: 400 18px/1.7 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Een nieuwe RVS balustrade die aansluit op de bestaande gevel en de situatie ter plaatse.\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 18px/1.7 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"[Hier komt je eigen projecttekst.]\"]}]},{\"tag\":\"aside\",\"attrs\":{\"style\":\"flex: 1 1 300px; background: #fff; padding: 32px 32px 16px; box-shadow: 0 10px 30px rgba(0,0,0,.06); position: sticky; top: 100px\"},\"children\":[{\"tag\":\"h2\",\"attrs\":{\"style\":\"margin: 0 0 8px; font: 700 22px Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Projectgegevens\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 16px 0; border-top: 1px solid #DCDCD8\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #5B636D; letter-spacing: .1em; text-transform: uppercase\"},\"children\":[\"Locatie\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 600 18px Barlow, sans-serif; color: #2E2F31; margin-top: 4px\"},\"children\":[\"Amsterdam, De Pijp\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 16px 0; border-top: 1px solid #DCDCD8\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #5B636D; letter-spacing: .1em; text-transform: uppercase\"},\"children\":[\"Categorie\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 600 18px Barlow, sans-serif; color: #2E2F31; margin-top: 4px\"},\"children\":[\"Hekwerken\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 16px 0; border-top: 1px solid #DCDCD8\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #5B636D; letter-spacing: .1em; text-transform: uppercase\"},\"children\":[\"Materiaal\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 600 18px Barlow, sans-serif; color: #2E2F31; margin-top: 4px\"},\"children\":[\"RVS\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 16px 0; border-top: 1px solid #DCDCD8\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #5B636D; letter-spacing: .1em; text-transform: uppercase\"},\"children\":[\"Opdrachtgever\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 600 18px Barlow, sans-serif; color: #2E2F31; margin-top: 4px\"},\"children\":[\"[AANVULLEN]\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 16px 0; border-top: 1px solid #DCDCD8\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #5B636D; letter-spacing: .1em; text-transform: uppercase\"},\"children\":[\"Scope\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 600 18px Barlow, sans-serif; color: #2E2F31; margin-top: 4px\"},\"children\":[\"Inmeten t/m montage\"]}]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"#\",\"style\":\"width: 100%; justify-content: space-between; margin: 16px 0 16px; box-sizing: border-box\"},\"children\":[\"Vergelijkbaar project? \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]}],\"section\":\"PROJECT-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 40px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 300px; align-items: flex-end\"},\"children\":[\"FOTO: DETAIL BEVESTIGING\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 300px; align-items: flex-end\"},\"children\":[\"FOTO: OVERZICHT GEVEL\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 300px; align-items: flex-end\"},\"children\":[\"FOTO: TIJDENS MONTAGE\"]}]}],\"section\":\"PROJECT-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 120px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap; margin-bottom: 40px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Meer projecten\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"margin-top: 24px\"},\"children\":[\"Bekijk ook\"]}]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"#\"},\"children\":[\"Alle projecten \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 24px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: flex; flex-direction: column; background: #fff; text-decoration: none; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 280px; position: relative; align-items: flex-start\"},\"children\":[\"FOTO: BALKON ZOETERWOUDE\",{\"tag\":\"span\",\"attrs\":{\"style\":\"position: absolute; left: 16px; bottom: 16px; background: #F4073B; color: #fff; font: 700 12px Barlow, sans-serif; letter-spacing: .1em; text-transform: uppercase; padding: 6px 10px\"},\"children\":[\"Balkons\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 24px 26px 28px; display: flex; flex-direction: column; gap: 8px; flex: 1\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #5B636D; text-transform: uppercase; letter-spacing: .1em\"},\"children\":[\"Zoeterwoude-Dorp\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 0; font: 700 24px/1.15 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Stalen balkonconstructie Zoeterwoude-Dorp\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 16px/1.55 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Van engineering en productie tot montage: extra buitenruimte aan de woning.\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"margin-top: auto; padding-top: 12px; font: 700 14px Barlow, sans-serif; color: #F4073B; text-transform: uppercase; letter-spacing: .04em\"},\"children\":[\"Bekijk project →\"]}]}]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: flex; flex-direction: column; background: #fff; text-decoration: none; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 280px; position: relative; align-items: flex-start\"},\"children\":[\"FOTO: BUITENTRAP SCHIEDAM\",{\"tag\":\"span\",\"attrs\":{\"style\":\"position: absolute; left: 16px; bottom: 16px; background: #F4073B; color: #fff; font: 700 12px Barlow, sans-serif; letter-spacing: .1em; text-transform: uppercase; padding: 6px 10px\"},\"children\":[\"Trappen\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 24px 26px 28px; display: flex; flex-direction: column; gap: 8px; flex: 1\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #5B636D; text-transform: uppercase; letter-spacing: .1em\"},\"children\":[\"Schiedam\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 0; font: 700 24px/1.15 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Stalen buitentrap Schiedam\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 16px/1.55 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"Stalen buitentrap met houten treden, eerste fase van een groter project.\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"margin-top: auto; padding-top: 12px; font: 700 14px Barlow, sans-serif; color: #F4073B; text-transform: uppercase; letter-spacing: .04em\"},\"children\":[\"Bekijk project →\"]}]}]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: flex; flex-direction: column; background: #fff; text-decoration: none; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 280px; position: relative; align-items: flex-start\"},\"children\":[\"FOTO: RVS TRAP DEN HAAG\",{\"tag\":\"span\",\"attrs\":{\"style\":\"position: absolute; left: 16px; bottom: 16px; background: #F4073B; color: #fff; font: 700 12px Barlow, sans-serif; letter-spacing: .1em; text-transform: uppercase; padding: 6px 10px\"},\"children\":[\"Trappen\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 24px 26px 28px; display: flex; flex-direction: column; gap: 8px; flex: 1\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #5B636D; text-transform: uppercase; letter-spacing: .1em\"},\"children\":[\"Den Haag\"]},{\"tag\":\"h3\",\"attrs\":{\"style\":\"margin: 0; font: 700 24px/1.15 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"RVS buitentrap binnentuin Den Haag\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0; font: 400 16px/1.55 Barlow, sans-serif; color: #5B636D\"},\"children\":[\"RVS buitentrap met traanplaat treden in een binnentuin.\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"margin-top: auto; padding-top: 12px; font: 700 14px Barlow, sans-serif; color: #F4073B; text-transform: uppercase; letter-spacing: .04em\"},\"children\":[\"Bekijk project →\"]}]}]}]}],\"section\":\"PROJECT-HERO\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"margin-top: 140px; background: linear-gradient(#ECECEA 50%, #2E2F31 50%)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 0 32px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"background: #fff; border-top: 4px solid #F4073B; box-shadow: 0 12px 34px rgba(0,0,0,.14); padding: 56px 64px; display: flex; flex-wrap: wrap; align-items: center; gap: 48px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"width: 176px; height: 208px; flex: 0 0 176px; justify-content: center; align-items: center; text-align: center\"},\"children\":[\"FOTO MICHEL\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 380px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Klaar om te starten?\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"font-size: 52px; margin-top: 16px\"},\"children\":[\"Maak van jouw idee\",{\"tag\":\"br\",\"attrs\":{},\"children\":[]},\"een \",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"project.\"]}]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 14px 0 0; max-width: 520px; font: 400 18px/1.6 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Stuur je tekening, bestek of idee. Ik kijk mee en je hoort binnen één werkdag van me.\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 13px; color: #5B636D; margin-top: 14px\"},\"children\":[\"MICHEL · ONTWERP & CALCULATIE\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 0 1 300px; display: flex; flex-direction: column; gap: 12px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"Contact.dc.html\",\"style\":\"justify-content: space-between\"},\"children\":[\"Vraag offerte aan \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"tel:+31620875037\",\"style\":\"justify-content: space-between; background: #2E2F31\"},\"children\":[\"06 20 87 50 37 \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]}]}]}],\"section\":\"CONTACT\"},{\"tag\":\"footer\",\"attrs\":{\"class\":\"ft\",\"style\":\"background: #2E2F31; color: #B4BAC2\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 88px 32px 40px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 48px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; align-items: center; gap: 12px\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 36px; height: 36px; background: #F4073B; color: #fff; font: 700 19px Barlow, sans-serif; display: flex; align-items: center; justify-content: center\"},\"children\":[\"FW\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 23px Barlow, sans-serif; color: #fff; letter-spacing: .05em\"},\"children\":[\"FERROWORKS\"]}]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 18px 0 0; font: 400 15px/1.6 Barlow, sans-serif\"},\"children\":[\"Staalconstructies en metaalmaatwerk voor de bouw.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 10px; font: 500 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Over ons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Diensten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Kwaliteit\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 10px; font: 500 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Projecten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Blog\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Contact\"]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"display: flex; flex-direction: column; gap: 10px; font-size: 14px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"tel:+31620875037\"},\"children\":[\"+31 6 20 87 50 37\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"mailto:info@ferro.works\"},\"children\":[\"info@ferro.works\"]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Rijneveld 83A, Boskoop\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"max-width: 1280px; margin: 0 auto; padding: 24px 32px 40px; border-top: 1px solid #3F4144; font-size: 12px; color: #7C848E; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"span\",\"attrs\":{},\"children\":[\"© 2026 FERROWORKS\"]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"STAALCONSTRUCTIES · ZUID-HOLLAND\"]}]}],\"section\":\"FOOTER\"}]}"),
	projecten: /* @__PURE__ */ JSON.parse("{\"tag\":\"div\",\"attrs\":{\"style\":\"font-family: Barlow, sans-serif; color: #1B1F24; background: #ECECEA\"},\"children\":[{\"tag\":\"header\",\"attrs\":{\"style\":\"position: sticky; top: 0; z-index: 10; background: #fff; border-bottom: 1px solid #E6E6E2\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 0 32px; height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"Home-v4.dc.html\",\"aria-label\":\"FerroWorks home\",\"style\":\"display: flex; align-items: center; gap: 12px; text-decoration: none\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 40px; height: 40px; background: #F4073B; color: #fff; font: 700 21px Barlow, sans-serif; display: flex; align-items: center; justify-content: center\"},\"children\":[\"FW\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 25px Barlow, sans-serif; color: #2E2F31; letter-spacing: .05em\"},\"children\":[\"FERRO\",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"WORKS\"]}]}]},{\"tag\":\"nav\",\"attrs\":{\"style\":\"display: flex; gap: 34px; flex-wrap: wrap; font: 600 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"OverOns.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Over ons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Diensten.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Diensten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Projecten.dc.html\",\"aria-current\":\"page\",\"style\":\"color: #F4073B; text-decoration: none; box-shadow: inset 0 -2px 0 #F4073B; padding-bottom: 4px\"},\"children\":[\"Projecten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Kwaliteit.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Kwaliteit\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Blog.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Blog\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"Contact.dc.html\",\"style\":\"color: #2E2F31; text-decoration: none\"},\"children\":[\"Contact\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; align-items: center; gap: 20px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"tel:+31620875037\",\"class\":\"mono\",\"style\":\"color: #2E2F31; text-decoration: none; font-size: 14px\"},\"children\":[\"06 20 87 50 37\"]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"Contact.dc.html\",\"style\":\"min-height: 44px; padding: 0 20px; font-size: 14px\"},\"children\":[\"Neem contact op\"]}]}]}],\"section\":\"NAV\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"max-width: 1120px; margin: 0 auto; padding: 72px 32px 0\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"font: 500 13px Barlow, sans-serif; color: #5B636D; margin-bottom: 20px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #5B636D; text-decoration: none\"},\"children\":[\"Home\"]},\" / Projecten\"]},{\"tag\":\"h1\",\"attrs\":{\"style\":\"margin: 0 0 28px; font: 700 56px/1 Barlow, sans-serif; color: #2E2F31\"},\"children\":[\"Projecten\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 40px\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 15px Barlow, sans-serif; color: #2E2F31; margin-right: 6px\"},\"children\":[\"Categorie:\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 18px; border-radius: 999px; font: 600 14px Barlow, sans-serif; text-decoration: none; background: #2E2F31; color: #fff;\"},\"children\":[\"Alles\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 18px; border-radius: 999px; font: 600 14px Barlow, sans-serif; text-decoration: none; background: #DCDCD8; color: #2E2F31;\"},\"children\":[\"Balkons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 18px; border-radius: 999px; font: 600 14px Barlow, sans-serif; text-decoration: none; background: #DCDCD8; color: #2E2F31;\"},\"children\":[\"Hekwerken\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 18px; border-radius: 999px; font: 600 14px Barlow, sans-serif; text-decoration: none; background: #DCDCD8; color: #2E2F31;\"},\"children\":[\"Trappen\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 18px; border-radius: 999px; font: 600 14px Barlow, sans-serif; text-decoration: none; background: #DCDCD8; color: #2E2F31;\"},\"children\":[\"Constructiewerk\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"display: inline-flex; align-items: center; min-height: 40px; padding: 0 18px; border-radius: 999px; font: 600 14px Barlow, sans-serif; text-decoration: none; background: #DCDCD8; color: #2E2F31;\"},\"children\":[\"Maatwerk\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: grid; grid-template-columns: repeat(auto-fit, minmax(420px, 1fr)); gap: 32px\"},\"children\":[{\"tag\":\"article\",\"attrs\":{\"style\":\"background: #fff; display: flex; flex-direction: column; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 340px; position: relative; overflow: hidden; align-items: flex-start; justify-content: flex-end\"},\"children\":[\"FOTO: RVS BALUSTRADE DE PIJP\\n\",{\"tag\":\"span\",\"attrs\":{\"style\":\"position: absolute; left: 20px; bottom: 20px; background: #F4073B; color: #fff; font: 600 13px Barlow, sans-serif; padding: 6px 12px\"},\"children\":[\"Hekwerken\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 28px 32px 32px; display: flex; flex-direction: column; gap: 10px; flex: 1\"},\"children\":[{\"tag\":\"h2\",\"attrs\":{\"style\":\"margin: 0; font: 700 24px/1.2 Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 2px\"},\"children\":[\"Hekwerk Amsterdam De Pijp\"]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #5B636D; letter-spacing: .1em; text-transform: uppercase\"},\"children\":[\"Amsterdam De Pijp\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0 0 12px; font: 400 16px/1.6 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"RVS balustrade op maat, passend bij de bestaande gevel.\"]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"Project-detail.dc.html\",\"style\":\"align-self: flex-start; margin-top: auto\"},\"children\":[\"Bekijk project \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]}]},{\"tag\":\"article\",\"attrs\":{\"style\":\"background: #fff; display: flex; flex-direction: column; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 340px; position: relative; overflow: hidden; align-items: flex-start; justify-content: flex-end\"},\"children\":[\"FOTO: BALKON ZOETERWOUDE\\n\",{\"tag\":\"span\",\"attrs\":{\"style\":\"position: absolute; left: 20px; bottom: 20px; background: #F4073B; color: #fff; font: 600 13px Barlow, sans-serif; padding: 6px 12px\"},\"children\":[\"Balkons\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 28px 32px 32px; display: flex; flex-direction: column; gap: 10px; flex: 1\"},\"children\":[{\"tag\":\"h2\",\"attrs\":{\"style\":\"margin: 0; font: 700 24px/1.2 Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 2px\"},\"children\":[\"Stalen balkonconstructie Zoeterwoude-Dorp\"]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #5B636D; letter-spacing: .1em; text-transform: uppercase\"},\"children\":[\"Zoeterwoude-Dorp\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0 0 12px; font: 400 16px/1.6 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Van engineering en productie tot montage: extra buitenruimte aan de woning.\"]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"Project-detail.dc.html\",\"style\":\"align-self: flex-start; margin-top: auto\"},\"children\":[\"Bekijk project \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]}]},{\"tag\":\"article\",\"attrs\":{\"style\":\"background: #fff; display: flex; flex-direction: column; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 340px; position: relative; overflow: hidden; align-items: flex-start; justify-content: flex-end\"},\"children\":[\"FOTO: BUITENTRAP SCHIEDAM\\n\",{\"tag\":\"span\",\"attrs\":{\"style\":\"position: absolute; left: 20px; bottom: 20px; background: #F4073B; color: #fff; font: 600 13px Barlow, sans-serif; padding: 6px 12px\"},\"children\":[\"Trappen\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 28px 32px 32px; display: flex; flex-direction: column; gap: 10px; flex: 1\"},\"children\":[{\"tag\":\"h2\",\"attrs\":{\"style\":\"margin: 0; font: 700 24px/1.2 Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 2px\"},\"children\":[\"Stalen buitentrap Schiedam\"]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #5B636D; letter-spacing: .1em; text-transform: uppercase\"},\"children\":[\"Schiedam\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0 0 12px; font: 400 16px/1.6 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Stalen buitentrap met houten treden, eerste fase van een groter project.\"]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"Project-detail.dc.html\",\"style\":\"align-self: flex-start; margin-top: auto\"},\"children\":[\"Bekijk project \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]}]},{\"tag\":\"article\",\"attrs\":{\"style\":\"background: #fff; display: flex; flex-direction: column; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 340px; position: relative; overflow: hidden; align-items: flex-start; justify-content: flex-end\"},\"children\":[\"FOTO: RVS TRAP DEN HAAG\\n\",{\"tag\":\"span\",\"attrs\":{\"style\":\"position: absolute; left: 20px; bottom: 20px; background: #F4073B; color: #fff; font: 600 13px Barlow, sans-serif; padding: 6px 12px\"},\"children\":[\"Trappen\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 28px 32px 32px; display: flex; flex-direction: column; gap: 10px; flex: 1\"},\"children\":[{\"tag\":\"h2\",\"attrs\":{\"style\":\"margin: 0; font: 700 24px/1.2 Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 2px\"},\"children\":[\"RVS buitentrap binnentuin Den Haag\"]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #5B636D; letter-spacing: .1em; text-transform: uppercase\"},\"children\":[\"Den Haag\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0 0 12px; font: 400 16px/1.6 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"RVS buitentrap met traanplaat treden in een binnentuin.\"]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"Project-detail.dc.html\",\"style\":\"align-self: flex-start; margin-top: auto\"},\"children\":[\"Bekijk project \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]}]},{\"tag\":\"article\",\"attrs\":{\"style\":\"background: #fff; display: flex; flex-direction: column; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 340px; position: relative; overflow: hidden; align-items: flex-start; justify-content: flex-end\"},\"children\":[\"FOTO: FRANSE BALKONS\\n\",{\"tag\":\"span\",\"attrs\":{\"style\":\"position: absolute; left: 20px; bottom: 20px; background: #F4073B; color: #fff; font: 600 13px Barlow, sans-serif; padding: 6px 12px\"},\"children\":[\"Hekwerken\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 28px 32px 32px; display: flex; flex-direction: column; gap: 10px; flex: 1\"},\"children\":[{\"tag\":\"h2\",\"attrs\":{\"style\":\"margin: 0; font: 700 24px/1.2 Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 2px\"},\"children\":[\"Franse balkons Woubrugge\"]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #5B636D; letter-spacing: .1em; text-transform: uppercase\"},\"children\":[\"Woubrugge\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0 0 12px; font: 400 16px/1.6 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Stalen Franse balkons op maat, afgestemd op de gevel.\"]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"Project-detail.dc.html\",\"style\":\"align-self: flex-start; margin-top: auto\"},\"children\":[\"Bekijk project \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]}]},{\"tag\":\"article\",\"attrs\":{\"style\":\"background: #fff; display: flex; flex-direction: column; box-shadow: 0 10px 30px rgba(0,0,0,.06)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"height: 340px; position: relative; overflow: hidden; align-items: flex-start; justify-content: flex-end\"},\"children\":[\"FOTO: BALKONHEKWERK OUD-WEST\\n\",{\"tag\":\"span\",\"attrs\":{\"style\":\"position: absolute; left: 20px; bottom: 20px; background: #F4073B; color: #fff; font: 600 13px Barlow, sans-serif; padding: 6px 12px\"},\"children\":[\"Hekwerken\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"padding: 28px 32px 32px; display: flex; flex-direction: column; gap: 10px; flex: 1\"},\"children\":[{\"tag\":\"h2\",\"attrs\":{\"style\":\"margin: 0; font: 700 24px/1.2 Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\",\"style\":\"color: #2E2F31; text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 2px\"},\"children\":[\"Balkonhekwerk Amsterdam Oud-West\"]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 12px; color: #5B636D; letter-spacing: .1em; text-transform: uppercase\"},\"children\":[\"Amsterdam Oud-West\"]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 0 0 12px; font: 400 16px/1.6 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Balkonhekwerken geleverd en gemonteerd bij een renovatie, in RAL 9001.\"]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"Project-detail.dc.html\",\"style\":\"align-self: flex-start; margin-top: auto\"},\"children\":[\"Bekijk project \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]}]}]}],\"section\":\"PROJECTEN\"},{\"tag\":\"section\",\"attrs\":{\"style\":\"margin-top: 140px; background: linear-gradient(#ECECEA 50%, #2E2F31 50%)\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 0 32px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"background: #fff; border-top: 4px solid #F4073B; box-shadow: 0 12px 34px rgba(0,0,0,.14); padding: 56px 64px; display: flex; flex-wrap: wrap; align-items: center; gap: 48px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"ph\",\"style\":\"width: 176px; height: 208px; flex: 0 0 176px; justify-content: center; align-items: center; text-align: center\"},\"children\":[\"FOTO MICHEL\"]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 1 1 380px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"class\":\"lbl\"},\"children\":[\"Klaar om te starten?\"]},{\"tag\":\"h2\",\"attrs\":{\"class\":\"h2\",\"style\":\"font-size: 52px; margin-top: 16px\"},\"children\":[\"Maak van jouw idee\",{\"tag\":\"br\",\"attrs\":{},\"children\":[]},\"een \",{\"tag\":\"span\",\"attrs\":{\"style\":\"color: #F4073B\"},\"children\":[\"project.\"]}]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 14px 0 0; max-width: 520px; font: 400 18px/1.6 Barlow, sans-serif; color: #3D444D\"},\"children\":[\"Stuur je tekening, bestek of idee. Ik kijk mee en je hoort binnen één werkdag van me.\"]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"font-size: 13px; color: #5B636D; margin-top: 14px\"},\"children\":[\"MICHEL · ONTWERP & CALCULATIE\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"flex: 0 1 300px; display: flex; flex-direction: column; gap: 12px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"Contact.dc.html\",\"style\":\"justify-content: space-between\"},\"children\":[\"Vraag offerte aan \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]},{\"tag\":\"a\",\"attrs\":{\"class\":\"btn\",\"href\":\"tel:+31620875037\",\"style\":\"justify-content: space-between; background: #2E2F31\"},\"children\":[\"06 20 87 50 37 \",{\"tag\":\"span\",\"attrs\":{\"aria-hidden\":\"true\"},\"children\":[\"→\"]}]}]}]}]}],\"section\":\"CONTACT\"},{\"tag\":\"footer\",\"attrs\":{\"class\":\"ft\",\"style\":\"background: #2E2F31; color: #B4BAC2\"},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"max-width: 1280px; margin: 0 auto; padding: 88px 32px 40px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 48px\"},\"children\":[{\"tag\":\"div\",\"attrs\":{},\"children\":[{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; align-items: center; gap: 12px\"},\"children\":[{\"tag\":\"span\",\"attrs\":{\"style\":\"width: 36px; height: 36px; background: #F4073B; color: #fff; font: 700 19px Barlow, sans-serif; display: flex; align-items: center; justify-content: center\"},\"children\":[\"FW\"]},{\"tag\":\"span\",\"attrs\":{\"style\":\"font: 700 23px Barlow, sans-serif; color: #fff; letter-spacing: .05em\"},\"children\":[\"FERROWORKS\"]}]},{\"tag\":\"p\",\"attrs\":{\"style\":\"margin: 18px 0 0; font: 400 15px/1.6 Barlow, sans-serif\"},\"children\":[\"Staalconstructies en metaalmaatwerk voor de bouw.\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 10px; font: 500 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Over ons\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Diensten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Kwaliteit\"]}]},{\"tag\":\"div\",\"attrs\":{\"style\":\"display: flex; flex-direction: column; gap: 10px; font: 500 15px Barlow, sans-serif\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Projecten\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Blog\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"#\"},\"children\":[\"Contact\"]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"display: flex; flex-direction: column; gap: 10px; font-size: 14px\"},\"children\":[{\"tag\":\"a\",\"attrs\":{\"href\":\"tel:+31620875037\"},\"children\":[\"+31 6 20 87 50 37\"]},{\"tag\":\"a\",\"attrs\":{\"href\":\"mailto:info@ferro.works\"},\"children\":[\"info@ferro.works\"]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"Rijneveld 83A, Boskoop\"]}]}]},{\"tag\":\"div\",\"attrs\":{\"class\":\"mono\",\"style\":\"max-width: 1280px; margin: 0 auto; padding: 24px 32px 40px; border-top: 1px solid #3F4144; font-size: 12px; color: #7C848E; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap\"},\"children\":[{\"tag\":\"span\",\"attrs\":{},\"children\":[\"© 2026 FERROWORKS\"]},{\"tag\":\"span\",\"attrs\":{},\"children\":[\"STAALCONSTRUCTIES · ZUID-HOLLAND\"]}]}],\"section\":\"FOOTER\"}]}")
};
//#endregion
//#region src/components/RichTextContent.jsx
function isHtml(value) {
	return typeof value === "string" && /<[a-z][\s\S]*>/i.test(value);
}
function sanitizeRichText(html) {
	return (html || "").replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "").replace(/\son\w+="[^"]*"/gi, "").replace(/\son\w+='[^']*'/gi, "").replace(/javascript:/gi, "");
}
function stripHtml(value) {
	return (value || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, "\"").replace(/\s+/g, " ").trim();
}
function RichTextContent({ html, content, className = "", style = {}, as: Tag = "div" }) {
	const raw = html || content || "";
	if (!raw) return null;
	if (isHtml(raw)) return /* @__PURE__ */ jsx("div", {
		className: `rich-text-content ${className}`,
		style,
		dangerouslySetInnerHTML: { __html: sanitizeRichText(raw) }
	});
	return /* @__PURE__ */ jsx(Tag, {
		className,
		style,
		children: raw
	});
}
//#endregion
//#region src/assets/hero-background.jpeg
var hero_background_default = "/assets/hero-background-a4nmQpHQ.jpeg";
//#endregion
//#region src/assets/past work/kwaliteitscontrole-lassen-featured-300x225.webp
var kwaliteitscontrole_lassen_featured_300x225_default = "/assets/kwaliteitscontrole-lassen-featured-300x225-Cwe_r9KD.webp";
//#endregion
//#region src/assets/past work/Offshore-constructie-300x190.webp
var Offshore_constructie_300x190_default = "/assets/Offshore-constructie-300x190-DmuHP4xB.webp";
//#endregion
//#region src/assets/past work/Afwerking-staalconstructie-met-natlak-300x225.webp
var Afwerking_staalconstructie_met_natlak_300x225_default = "/assets/Afwerking-staalconstructie-met-natlak-300x225-6cndE0Eo.webp";
//#endregion
//#region src/assets/past work/lascertificaat-verplicht-featured-300x158.webp
var lascertificaat_verplicht_featured_300x158_default = "/assets/lascertificaat-verplicht-featured-300x158-CWiBZQqV.webp";
//#endregion
//#region src/assets/about/about-us1.jpeg
var about_us1_default = "/assets/about-us1-Fdlmxb8O.jpeg";
//#endregion
//#region src/assets/about/about-us2.jpeg
var about_us2_default = "/assets/about-us2-Dd2z2xke.jpeg";
//#endregion
//#region src/pages/ProjectenPage.jsx
var PROJECT_IMAGES = [
	kwaliteitscontrole_lassen_featured_300x225_default,
	Offshore_constructie_300x190_default,
	Afwerking_staalconstructie_met_natlak_300x225_default,
	lascertificaat_verplicht_featured_300x158_default,
	about_us1_default,
	about_us2_default
];
//#endregion
//#region src/assets/ferroworks-logo.png
var ferroworks_logo_default = "/assets/ferroworks-logo-DKXSLdmR.png";
//#endregion
//#region src/assets/michel.jpg
var michel_default = "/assets/michel-C0ABfsRJ.jpg";
var reference_styles_default = {
	blog: ".fw-reference{margin:0;background:#ECECEA}.fw-reference a{color:#F4073B}.fw-reference a:hover{color:#C9052F}.fw-reference .ph{background-color:#242527;background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 1px,transparent 1px 14px);color:#8C949E;font:400 12px Barlow,sans-serif;display:flex;align-items:flex-end;padding:16px;box-sizing:border-box}.fw-reference .mono{font-family:Barlow,sans-serif;letter-spacing:.06em;font-weight:500}.fw-reference .lbl{display:flex;align-items:center;gap:14px;font:500 12px Barlow,sans-serif;letter-spacing:.14em;color:#F4073B;text-transform:uppercase}.fw-reference .lbl::before{content:\"\";width:32px;height:3px;background:#F4073B}.fw-reference .h2{margin:0;font:700 52px/1.05 Barlow,sans-serif;color:#2E2F31;letter-spacing:-.005em}.fw-reference .btn{display:inline-flex;align-items:center;gap:12px;min-height:52px;padding:0 26px;background:#F4073B;color:#fff;font:700 15px Barlow,sans-serif;text-decoration:none;letter-spacing:.03em;text-transform:uppercase}.fw-reference .btn:hover{background:#C9052F;color:#fff}.fw-reference .out{background:transparent;border:1.5px solid currentColor;color:#fff}.fw-reference .out:hover{background:#fff;color:#2E2F31}.fw-reference .tile{position:relative;display:block;height:420px;text-decoration:none;overflow:hidden}.fw-reference .tile .bar{position:absolute;left:0;right:0;bottom:0;padding:24px;background:#2E2F31;transition:background .2s}.fw-reference .tile:hover .bar{background:#F4073B}.fw-reference details{border-top:1px solid #DCDCD8}.fw-reference summary{cursor:pointer;list-style:none;padding:26px 0;display:flex;justify-content:space-between;gap:24px;font:600 20px Barlow,sans-serif;color:#2E2F31}.fw-reference summary::-webkit-details-marker{display:none}.fw-reference summary::after{content:\"+\";font:400 28px/1 Barlow,sans-serif;color:#F4073B}.fw-reference details[open] summary::after{content:\"–\"}.fw-reference .ft a{color:#B4BAC2;text-decoration:none}.fw-reference .ft a:hover{color:#fff}.fw-reference *, .fw-reference *::before, .fw-reference *::after{box-sizing:border-box}.fw-reference img{max-width:100%}",
	contact: ".fw-reference{margin:0;background:#ECECEA}.fw-reference a{color:#F4073B}.fw-reference a:hover{color:#C9052F}.fw-reference .ph{background-color:#242527;background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 1px,transparent 1px 14px);color:#8C949E;font:400 12px Barlow,sans-serif;display:flex;align-items:flex-end;padding:16px;box-sizing:border-box}.fw-reference .mono{font-family:Barlow,sans-serif;letter-spacing:.06em;font-weight:500}.fw-reference .lbl{display:flex;align-items:center;gap:14px;font:500 12px Barlow,sans-serif;letter-spacing:.14em;color:#F4073B;text-transform:uppercase}.fw-reference .lbl::before{content:\"\";width:32px;height:3px;background:#F4073B}.fw-reference .h2{margin:0;font:700 52px/1.05 Barlow,sans-serif;color:#2E2F31;letter-spacing:-.005em}.fw-reference .btn{display:inline-flex;align-items:center;gap:12px;min-height:52px;padding:0 26px;background:#F4073B;color:#fff;font:700 15px Barlow,sans-serif;text-decoration:none;letter-spacing:.03em;text-transform:uppercase}.fw-reference .btn:hover{background:#C9052F;color:#fff}.fw-reference .out{background:transparent;border:1.5px solid currentColor;color:#fff}.fw-reference .out:hover{background:#fff;color:#2E2F31}.fw-reference .tile{position:relative;display:block;height:420px;text-decoration:none;overflow:hidden}.fw-reference .tile .bar{position:absolute;left:0;right:0;bottom:0;padding:24px;background:#2E2F31;transition:background .2s}.fw-reference .tile:hover .bar{background:#F4073B}.fw-reference details{border-top:1px solid #DCDCD8}.fw-reference summary{cursor:pointer;list-style:none;padding:26px 0;display:flex;justify-content:space-between;gap:24px;font:600 20px Barlow,sans-serif;color:#2E2F31}.fw-reference summary::-webkit-details-marker{display:none}.fw-reference summary::after{content:\"+\";font:400 28px/1 Barlow,sans-serif;color:#F4073B}.fw-reference details[open] summary::after{content:\"–\"}.fw-reference .ft a{color:#B4BAC2;text-decoration:none}.fw-reference .ft a:hover{color:#fff}.fw-reference *, .fw-reference *::before, .fw-reference *::after{box-sizing:border-box}.fw-reference img{max-width:100%}",
	diensten: ".fw-reference{margin:0;background:#ECECEA}.fw-reference a{color:#F4073B}.fw-reference a:hover{color:#C9052F}.fw-reference .ph{background-color:#242527;background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 1px,transparent 1px 14px);color:#8C949E;font:400 12px Barlow,sans-serif;display:flex;align-items:flex-end;padding:16px;box-sizing:border-box}.fw-reference .mono{font-family:Barlow,sans-serif;letter-spacing:.06em;font-weight:500}.fw-reference .lbl{display:flex;align-items:center;gap:14px;font:500 12px Barlow,sans-serif;letter-spacing:.14em;color:#F4073B;text-transform:uppercase}.fw-reference .lbl::before{content:\"\";width:32px;height:3px;background:#F4073B}.fw-reference .h2{margin:0;font:700 52px/1.05 Barlow,sans-serif;color:#2E2F31;letter-spacing:-.005em}.fw-reference .btn{display:inline-flex;align-items:center;gap:12px;min-height:52px;padding:0 26px;background:#F4073B;color:#fff;font:700 15px Barlow,sans-serif;text-decoration:none;letter-spacing:.03em;text-transform:uppercase}.fw-reference .btn:hover{background:#C9052F;color:#fff}.fw-reference .out{background:transparent;border:1.5px solid currentColor;color:#fff}.fw-reference .out:hover{background:#fff;color:#2E2F31}.fw-reference .tile{position:relative;display:block;height:420px;text-decoration:none;overflow:hidden}.fw-reference .tile .bar{position:absolute;left:0;right:0;bottom:0;padding:24px;background:#2E2F31;transition:background .2s}.fw-reference .tile:hover .bar{background:#F4073B}.fw-reference details{border-top:1px solid #DCDCD8}.fw-reference summary{cursor:pointer;list-style:none;padding:26px 0;display:flex;justify-content:space-between;gap:24px;font:600 20px Barlow,sans-serif;color:#2E2F31}.fw-reference summary::-webkit-details-marker{display:none}.fw-reference summary::after{content:\"+\";font:400 28px/1 Barlow,sans-serif;color:#F4073B}.fw-reference details[open] summary::after{content:\"–\"}.fw-reference .ft a{color:#B4BAC2;text-decoration:none}.fw-reference .ft a:hover{color:#fff}.fw-reference *, .fw-reference *::before, .fw-reference *::after{box-sizing:border-box}.fw-reference img{max-width:100%}",
	home: ".fw-reference{margin:0;background:#ECECEA}.fw-reference a{color:#F4073B}.fw-reference a:hover{color:#C9052F}.fw-reference .ph{background-color:#242527;background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 1px,transparent 1px 14px);color:#8C949E;font:400 12px Barlow,sans-serif;display:flex;align-items:flex-end;padding:16px;box-sizing:border-box}.fw-reference .mono{font-family:Barlow,sans-serif;letter-spacing:.06em;font-weight:500}.fw-reference .lbl{display:flex;align-items:center;gap:14px;font:500 12px Barlow,sans-serif;letter-spacing:.14em;color:#F4073B;text-transform:uppercase}.fw-reference .lbl::before{content:\"\";width:32px;height:3px;background:#F4073B}.fw-reference .h2{margin:0;font:700 52px/1.05 Barlow,sans-serif;color:#2E2F31;letter-spacing:-.005em}.fw-reference .btn{display:inline-flex;align-items:center;gap:12px;min-height:52px;padding:0 26px;background:#F4073B;color:#fff;font:700 15px Barlow,sans-serif;text-decoration:none;letter-spacing:.03em;text-transform:uppercase}.fw-reference .btn:hover{background:#C9052F;color:#fff}.fw-reference .out{background:transparent;border:1.5px solid currentColor;color:#fff}.fw-reference .out:hover{background:#fff;color:#2E2F31}.fw-reference .tile{position:relative;display:block;height:420px;text-decoration:none;overflow:hidden}.fw-reference .tile .bar{position:absolute;left:0;right:0;bottom:0;padding:24px;background:#2E2F31;transition:background .2s}.fw-reference .tile:hover .bar{background:#F4073B}.fw-reference details{border-top:1px solid #DCDCD8}.fw-reference summary{cursor:pointer;list-style:none;padding:26px 0;display:flex;justify-content:space-between;gap:24px;font:600 20px Barlow,sans-serif;color:#2E2F31}.fw-reference summary::-webkit-details-marker{display:none}.fw-reference summary::after{content:\"+\";font:400 28px/1 Barlow,sans-serif;color:#F4073B}.fw-reference details[open] summary::after{content:\"–\"}.fw-reference .ft a{color:#B4BAC2;text-decoration:none}.fw-reference .ft a:hover{color:#fff}.fw-reference *, .fw-reference *::before, .fw-reference *::after{box-sizing:border-box}.fw-reference img{max-width:100%}",
	kwaliteit: ".fw-reference{margin:0;background:#ECECEA}.fw-reference a{color:#F4073B}.fw-reference a:hover{color:#C9052F}.fw-reference .ph{background-color:#242527;background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 1px,transparent 1px 14px);color:#8C949E;font:400 12px Barlow,sans-serif;display:flex;align-items:flex-end;padding:16px;box-sizing:border-box}.fw-reference .mono{font-family:Barlow,sans-serif;letter-spacing:.06em;font-weight:500}.fw-reference .lbl{display:flex;align-items:center;gap:14px;font:500 12px Barlow,sans-serif;letter-spacing:.14em;color:#F4073B;text-transform:uppercase}.fw-reference .lbl::before{content:\"\";width:32px;height:3px;background:#F4073B}.fw-reference .h2{margin:0;font:700 52px/1.05 Barlow,sans-serif;color:#2E2F31;letter-spacing:-.005em}.fw-reference .btn{display:inline-flex;align-items:center;gap:12px;min-height:52px;padding:0 26px;background:#F4073B;color:#fff;font:700 15px Barlow,sans-serif;text-decoration:none;letter-spacing:.03em;text-transform:uppercase}.fw-reference .btn:hover{background:#C9052F;color:#fff}.fw-reference .out{background:transparent;border:1.5px solid currentColor;color:#fff}.fw-reference .out:hover{background:#fff;color:#2E2F31}.fw-reference .tile{position:relative;display:block;height:420px;text-decoration:none;overflow:hidden}.fw-reference .tile .bar{position:absolute;left:0;right:0;bottom:0;padding:24px;background:#2E2F31;transition:background .2s}.fw-reference .tile:hover .bar{background:#F4073B}.fw-reference details{border-top:1px solid #DCDCD8}.fw-reference summary{cursor:pointer;list-style:none;padding:26px 0;display:flex;justify-content:space-between;gap:24px;font:600 20px Barlow,sans-serif;color:#2E2F31}.fw-reference summary::-webkit-details-marker{display:none}.fw-reference summary::after{content:\"+\";font:400 28px/1 Barlow,sans-serif;color:#F4073B}.fw-reference details[open] summary::after{content:\"–\"}.fw-reference .ft a{color:#B4BAC2;text-decoration:none}.fw-reference .ft a:hover{color:#fff}.fw-reference *, .fw-reference *::before, .fw-reference *::after{box-sizing:border-box}.fw-reference img{max-width:100%}",
	"over-ons": ".fw-reference{margin:0;background:#ECECEA}.fw-reference a{color:#F4073B}.fw-reference a:hover{color:#C9052F}.fw-reference .ph{background-color:#242527;background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 1px,transparent 1px 14px);color:#8C949E;font:400 12px Barlow,sans-serif;display:flex;align-items:flex-end;padding:16px;box-sizing:border-box}.fw-reference .mono{font-family:Barlow,sans-serif;letter-spacing:.06em;font-weight:500}.fw-reference .lbl{display:flex;align-items:center;gap:14px;font:500 12px Barlow,sans-serif;letter-spacing:.14em;color:#F4073B;text-transform:uppercase}.fw-reference .lbl::before{content:\"\";width:32px;height:3px;background:#F4073B}.fw-reference .h2{margin:0;font:700 52px/1.05 Barlow,sans-serif;color:#2E2F31;letter-spacing:-.005em}.fw-reference .btn{display:inline-flex;align-items:center;gap:12px;min-height:52px;padding:0 26px;background:#F4073B;color:#fff;font:700 15px Barlow,sans-serif;text-decoration:none;letter-spacing:.03em;text-transform:uppercase}.fw-reference .btn:hover{background:#C9052F;color:#fff}.fw-reference .out{background:transparent;border:1.5px solid currentColor;color:#fff}.fw-reference .out:hover{background:#fff;color:#2E2F31}.fw-reference .tile{position:relative;display:block;height:420px;text-decoration:none;overflow:hidden}.fw-reference .tile .bar{position:absolute;left:0;right:0;bottom:0;padding:24px;background:#2E2F31;transition:background .2s}.fw-reference .tile:hover .bar{background:#F4073B}.fw-reference details{border-top:1px solid #DCDCD8}.fw-reference summary{cursor:pointer;list-style:none;padding:26px 0;display:flex;justify-content:space-between;gap:24px;font:600 20px Barlow,sans-serif;color:#2E2F31}.fw-reference summary::-webkit-details-marker{display:none}.fw-reference summary::after{content:\"+\";font:400 28px/1 Barlow,sans-serif;color:#F4073B}.fw-reference details[open] summary::after{content:\"–\"}.fw-reference .ft a{color:#B4BAC2;text-decoration:none}.fw-reference .ft a:hover{color:#fff}.fw-reference *, .fw-reference *::before, .fw-reference *::after{box-sizing:border-box}.fw-reference img{max-width:100%}",
	"project-voorbeeld": ".fw-reference{margin:0;background:#ECECEA}.fw-reference a{color:#F4073B}.fw-reference a:hover{color:#C9052F}.fw-reference .ph{background-color:#242527;background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 1px,transparent 1px 14px);color:#8C949E;font:400 12px Barlow,sans-serif;display:flex;align-items:flex-end;padding:16px;box-sizing:border-box}.fw-reference .mono{font-family:Barlow,sans-serif;letter-spacing:.06em;font-weight:500}.fw-reference .lbl{display:flex;align-items:center;gap:14px;font:500 12px Barlow,sans-serif;letter-spacing:.14em;color:#F4073B;text-transform:uppercase}.fw-reference .lbl::before{content:\"\";width:32px;height:3px;background:#F4073B}.fw-reference .h2{margin:0;font:700 52px/1.05 Barlow,sans-serif;color:#2E2F31;letter-spacing:-.005em}.fw-reference .btn{display:inline-flex;align-items:center;gap:12px;min-height:52px;padding:0 26px;background:#F4073B;color:#fff;font:700 15px Barlow,sans-serif;text-decoration:none;letter-spacing:.03em;text-transform:uppercase}.fw-reference .btn:hover{background:#C9052F;color:#fff}.fw-reference .out{background:transparent;border:1.5px solid currentColor;color:#fff}.fw-reference .out:hover{background:#fff;color:#2E2F31}.fw-reference .tile{position:relative;display:block;height:420px;text-decoration:none;overflow:hidden}.fw-reference .tile .bar{position:absolute;left:0;right:0;bottom:0;padding:24px;background:#2E2F31;transition:background .2s}.fw-reference .tile:hover .bar{background:#F4073B}.fw-reference details{border-top:1px solid #DCDCD8}.fw-reference summary{cursor:pointer;list-style:none;padding:26px 0;display:flex;justify-content:space-between;gap:24px;font:600 20px Barlow,sans-serif;color:#2E2F31}.fw-reference summary::-webkit-details-marker{display:none}.fw-reference summary::after{content:\"+\";font:400 28px/1 Barlow,sans-serif;color:#F4073B}.fw-reference details[open] summary::after{content:\"–\"}.fw-reference .ft a{color:#B4BAC2;text-decoration:none}.fw-reference .ft a:hover{color:#fff}.fw-reference *, .fw-reference *::before, .fw-reference *::after{box-sizing:border-box}.fw-reference img{max-width:100%}",
	projecten: ".fw-reference{margin:0;background:#ECECEA}.fw-reference a{color:#F4073B}.fw-reference a:hover{color:#C9052F}.fw-reference .ph{background-color:#242527;background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 1px,transparent 1px 14px);color:#8C949E;font:400 12px Barlow,sans-serif;display:flex;align-items:flex-end;padding:16px;box-sizing:border-box}.fw-reference .mono{font-family:Barlow,sans-serif;letter-spacing:.06em;font-weight:500}.fw-reference .lbl{display:flex;align-items:center;gap:14px;font:500 12px Barlow,sans-serif;letter-spacing:.14em;color:#F4073B;text-transform:uppercase}.fw-reference .lbl::before{content:\"\";width:32px;height:3px;background:#F4073B}.fw-reference .h2{margin:0;font:700 52px/1.05 Barlow,sans-serif;color:#2E2F31;letter-spacing:-.005em}.fw-reference .btn{display:inline-flex;align-items:center;gap:12px;min-height:52px;padding:0 26px;background:#F4073B;color:#fff;font:700 15px Barlow,sans-serif;text-decoration:none;letter-spacing:.03em;text-transform:uppercase}.fw-reference .btn:hover{background:#C9052F;color:#fff}.fw-reference .out{background:transparent;border:1.5px solid currentColor;color:#fff}.fw-reference .out:hover{background:#fff;color:#2E2F31}.fw-reference .tile{position:relative;display:block;height:420px;text-decoration:none;overflow:hidden}.fw-reference .tile .bar{position:absolute;left:0;right:0;bottom:0;padding:24px;background:#2E2F31;transition:background .2s}.fw-reference .tile:hover .bar{background:#F4073B}.fw-reference details{border-top:1px solid #DCDCD8}.fw-reference summary{cursor:pointer;list-style:none;padding:26px 0;display:flex;justify-content:space-between;gap:24px;font:600 20px Barlow,sans-serif;color:#2E2F31}.fw-reference summary::-webkit-details-marker{display:none}.fw-reference summary::after{content:\"+\";font:400 28px/1 Barlow,sans-serif;color:#F4073B}.fw-reference details[open] summary::after{content:\"–\"}.fw-reference .ft a{color:#B4BAC2;text-decoration:none}.fw-reference .ft a:hover{color:#fff}.fw-reference *, .fw-reference *::before, .fw-reference *::after{box-sizing:border-box}.fw-reference img{max-width:100%}"
};
//#endregion
//#region src/assets/ferroworks-logo-black.png
var ferroworks_logo_black_default = "/assets/ferroworks-logo-black-ChNQINLk.png";
//#endregion
//#region src/redesign/bindContent.js
var clone = (value) => JSON.parse(JSON.stringify(value));
var nodes = (node) => (node?.children || []).filter((n) => typeof n !== "string");
var all = (node, predicate) => !node || typeof node === "string" ? [] : [...predicate(node) ? [node] : [], ...nodes(node).flatMap((n) => all(n, predicate))];
var tag = (node, name) => all(node, (n) => n.tag === name);
var cls = (node, name) => all(node, (n) => (n.attrs.class || "").split(" ").includes(name));
var txt = (node) => typeof node === "string" ? node : (node?.children || []).map(txt).join(" ");
var put = (node, value) => {
	if (node && value != null) node.children = [stripHtml(String(value))];
};
var label = (node, value) => {
	if (node && value != null) node.children = [stripHtml(String(value)), ...nodes(node).filter((n) => n.attrs["aria-hidden"])];
};
var rich = (node, value) => {
	if (node && value != null) {
		node.tag = "div";
		node.richContent = String(value);
		node.children = [];
	}
};
var photo = (node, url, alt) => {
	if (node && url) {
		node.mediaURL = url;
		node.mediaAlt = alt || "";
		node.children = node.children.filter((n) => typeof n !== "string" && !/^FOTO|^KAART/.test(txt(n).trim()));
	}
};
var link = (node, url) => {
	if (node && url) node.attrs.href = url;
};
var slug = (item, i = 0) => String(item.slug || item.id || item.title || `project-${i + 1}`).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
var projectURL = (item, i) => `/projecten/${slug(item, i)}`;
var publicPosts = (cms) => (cms.blogPosts || cms.blog || []).filter((p) => p.isPublished !== false && !["concept", "draft"].includes(String(p.status).toLowerCase()));
function repeat(parent, prototype, items, bind) {
	if (!parent || !prototype || !Array.isArray(items)) return;
	parent.children = items.map((item, i) => {
		const node = clone(prototype);
		bind(node, item, i);
		return node;
	});
}
function bindCard(node, item, i, type = "project") {
	const url = type === "project" ? projectURL(item, i) : `/blog/${item.slug || item.id}`;
	const title = tag(node, "h2")[0] || tag(node, "h3")[0];
	if (title?.children.some((n) => typeof n !== "string" && n.tag === "a")) put(tag(title, "a")[0], item.title);
	else put(title, item.title);
	put(tag(node, "p")[0], item.excerpt || item.desc || item.description || "");
	const ph = cls(node, "ph")[0];
	photo(ph, item.image, item.title);
	put(ph && tag(ph, "span")[0], item.category || "");
	const mono = cls(node, "mono")[0];
	put(mono, type === "project" ? item.regio || item.region || "" : [item.category, item.date].filter(Boolean).join(" · "));
	if (node.tag === "a") link(node, url);
	tag(node, "a").forEach((a) => link(a, url));
}
function filters(container, items, active) {
	if (!container) return;
	const originals = nodes(container).filter((n) => n.tag === "a");
	const prototype = originals[0];
	if (!prototype) return;
	const inactive = originals.find((n) => n.attrs.style?.includes("background: #DCDCD8")) || originals.find((n) => !n.attrs.style?.includes("background: #2E2F31")) || prototype;
	const selected = originals.find((n) => n.attrs.style?.includes("background: #2E2F31")) || prototype;
	container.children = [...container.children.filter((n) => typeof n !== "string" && n.tag !== "a"), ...items.map((value) => {
		const n = clone(value === active ? selected : inactive);
		put(n, value);
		n.tag = "button";
		n.attrs.type = "button";
		n.action = {
			type: "filter",
			value
		};
		n.attrs["aria-pressed"] = value === active;
		return n;
	})];
}
function bindServices(source, cms, page) {
	const services = cms.diensten;
	if (!Array.isArray(services)) return;
	if (page === "home") {
		const grid = all(source, (n) => nodes(n).some((c) => c.attrs.class === "tile"))[0];
		repeat(grid, grid && nodes(grid)[0], services, (node, item, i) => {
			link(node, `/diensten/${item.slug || item.id}`);
			put(tag(node, "h3")[0] || nodes(cls(node, "bar")[0])[1], item.title);
			put(tag(node, "p")[0], item.subtitle || item.excerpt || "");
			photo(cls(node, "ph")[0], item.image, item.title);
			put(nodes(cls(node, "bar")[0])[0], item.nr || String(i + 1).padStart(2, "0"));
		});
	} else {
		const section = nodes(source).filter((n) => n.tag === "section")[1];
		const prototypes = nodes(section);
		if (section && prototypes.length) section.children = services.map((item, i) => {
			const row = clone(prototypes[i % prototypes.length]);
			put(tag(row, "h2")[0], item.title);
			put(tag(row, "p")[0], item.excerpt || item.subtitle || "");
			photo(cls(row, "ph")[0], item.image, item.title);
			put(nodes(nodes(row).find((n) => !n.attrs.class?.includes("ph")))[0], item.nr || String(i + 1).padStart(2, "0"));
			const ul = tag(row, "ul")[0];
			repeat(ul, nodes(ul)[0], String(item.checklist || "").split("\n").filter(Boolean), (li, s) => put(tag(li, "span")[0], s));
			return row;
		});
		const chips = all(nodes(source).find((n) => n.tag === "section"), (n) => nodes(n).some((c) => c.tag === "a" && /Engineering/.test(txt(c))))[0];
		if (chips) {
			const prototype = nodes(chips)[0];
			repeat(chips, prototype, services, (n, s, i) => {
				label(n, `${s.nr || String(i + 1).padStart(2, "0")} ${s.title}`);
				link(n, `/diensten/${s.slug || s.id}`);
			});
		}
	}
	const items = cms.watFerna?.items;
	if (Array.isArray(items)) {
		const sections = nodes(source).filter((n) => n.tag === "section");
		const grid = all(page === "home" ? sections.find((n) => n.section === "DIENSTEN") : sections[2], (n) => nodes(n).some((c) => tag(c, "h3").length && /padding: 28px/.test(c.attrs.style || ""))).at(-1);
		if (grid) repeat(grid, nodes(grid)[0], items, (n, s, i) => {
			put(tag(n, "h3")[0], s.title);
			put(tag(n, "p")[0], s.desc || s.text);
			put(nodes(n)[0], String(i + 1).padStart(2, "0"));
		});
	}
}
function bindAbout(source, cms) {
	const about = cms.overOns || {};
	const story = about.verhaal || {};
	const sections = nodes(source).filter((n) => n.tag === "section");
	put(tag(sections[0], "h1")[0], [story.title1, story.title2].filter(Boolean).join(" ") || void 0);
	put(tag(sections[0], "p")[0], story.heroSubtitle);
	const content = sections[1];
	put(tag(content, "h2")[0], story.storyTitle);
	tag(content, "p").forEach((p, i) => rich(p, story[`tekst${i + 1}`]));
	photo(cls(content, "ph")[0], story.image1 || story.heroImage || "/assets/about-us1-Fdlmxb8O.jpeg");
	const timeline = sections[2];
	put(cls(timeline, "lbl")[0], about.timelineEyebrow);
	put(tag(timeline, "h2")[0], about.timelineTitle);
	const grid = nodes(timeline).find((n) => n.attrs.style?.includes("grid-template-columns"));
	if (Array.isArray(about.timeline)) repeat(grid, nodes(grid)[0], about.timeline, (n, item) => {
		put(tag(n, "h3")[0], item.title);
		put(tag(n, "p")[0], item.text);
	});
	const team = sections[3];
	put(tag(team, "h2")[0], about.teamTitle || cms.teamSection?.title);
	const teamGrid = nodes(team).find((n) => n.attrs.style?.includes("grid-template-columns"));
	const people = Array.isArray(about.people) ? about.people : Array.isArray(about.team) ? about.team : cms.teamSection?.items;
	if (Array.isArray(people)) repeat(teamGrid, nodes(teamGrid)[0], people, (n, item) => {
		put(tag(n, "h3")[0], item.name);
		put(cls(n, "mono")[0], item.role);
		const ps = tag(n, "p");
		put(ps[0], item.description || item.bio || "");
		put(ps[1], item.quote || "");
		photo(cls(n, "ph")[0], item.image || (/michel/i.test(item.name || "") ? "/assets/michel-C0ABfsRJ.jpg" : void 0), item.name);
	});
	const values = sections[4];
	put(tag(values, "h2")[0], about.valuesTitle);
	const valuesGrid = all(values, (n) => n.attrs.style?.includes("grid-template-columns"))[0];
	if (Array.isArray(about.waarden)) repeat(valuesGrid, nodes(valuesGrid)[0], about.waarden, (n, item, i) => {
		put(nodes(n)[0], item.number || String(i + 1).padStart(2, "0"));
		put(tag(n, "h3")[0], item.title);
		put(tag(n, "p")[0], item.text);
	});
	if (Array.isArray(about.locations)) {
		const row = nodes(sections[5])[0];
		const proto = nodes(row).find((n) => n.tag === "span" && !n.attrs["aria-hidden"]);
		if (row && proto) {
			const marker = nodes(row).find((n) => n.tag === "span" && n.attrs["aria-hidden"]);
			row.children = [...nodes(row).filter((n) => n.attrs.class === "lbl"), ...about.locations.flatMap((s, i) => {
				const n = clone(proto);
				put(n, s);
				return i && marker ? [clone(marker), n] : [n];
			})];
		}
	}
}
function bindProjectDetail(source, cms, currentSlug) {
	const projects = cms.projecten || [];
	const requestedSlug = currentSlug === "hekwerk-amsterdam-de-pijp-rvs-balustrade-op-maat" ? "hekwerk-amsterdam-de-pijp" : currentSlug;
	const project = projects.find((p, i) => slug(p, i) === currentSlug) || projects.find((p, i) => slug(p, i) === requestedSlug);
	if (!project) {
		source.children = [...nodes(source).filter((n) => n.tag === "header" || n.tag === "footer"), {
			tag: "section",
			attrs: { style: "max-width:1280px;margin:0 auto;padding:80px 32px" },
			children: [{
				tag: "h1",
				attrs: {},
				children: ["Project niet gevonden"]
			}]
		}];
		return;
	}
	const sections = nodes(source).filter((n) => n.tag === "section");
	const hero = sections[0];
	put(tag(hero, "h1")[0], project.title);
	put(tag(hero, "span")[0], project.category || "");
	photo(cls(hero, "ph")[0], project.image, project.title);
	const breadcrumb = nodes(hero)[0];
	breadcrumb.children = breadcrumb.children.map((n) => typeof n === "string" && n.includes("/ Hekwerk") ? ` / ${project.title}` : n);
	const body = nodes(sections[1])[0];
	put(tag(body, "h2")[0], project.subtitle || project.title);
	rich(tag(body, "p")[0], project.body || project.desc || project.description || project.excerpt || "");
	put(tag(body, "p")[1], "");
	const aside = tag(sections[1], "aside")[0];
	const rows = nodes(aside).filter((n) => n.tag === "div");
	const values = [
		project.regio || project.region,
		project.category,
		project.materiaal || project.material,
		project.opdrachtgever || project.client,
		project.scope
	];
	rows.forEach((n, i) => put(nodes(n)[1], values[i] || ""));
	const images = (project.gallery || project.images || []).map((p) => typeof p === "string" ? { url: p } : {
		url: p.url || p.src || p.image,
		alt: p.alt
	}).filter((p) => p.url);
	const gallery = nodes(sections[2])[0];
	repeat(gallery, nodes(gallery)[0], images, (n, img) => photo(n, img.url, img.alt || project.title));
	const related = nodes(sections[3]).find((n) => n.attrs.style?.includes("grid-template-columns"));
	repeat(related, nodes(related)[0], projects.filter((p, i) => slug(p, i) !== currentSlug).slice(0, 3), (n, p, i) => bindCard(n, p, i));
}
function bindCta(source, cms, page) {
	const cta = nodes(source).find((n) => n.section === "CONTACT");
	if (!cta) return;
	const about = cms.overOns || {};
	const heading = tag(cta, "h2")[0];
	const headingText = about.ctaTitle;
	if (headingText && stripHtml(String(headingText)).replace(/\s+/g, " ").trim() !== txt(heading).replace(/\s+/g, " ").trim()) put(heading, headingText);
	put(tag(cta, "p")[0], about.ctaSubtitle);
	const buttons = cls(cta, "btn");
	label(buttons[0], about.ctaButton);
	link(buttons[0], about.ctaLink);
	photo(cls(cta, "ph")[0], about.ctaImage || cms.ctaSection?.image || "/assets/michel-C0ABfsRJ.jpg", "Michel");
}
function bindReference(page, cms, { category = "Alles", slide = 0, slug: currentSlug } = {}) {
	const source = clone(templates_default[page] || templates_default.home);
	const sections = nodes(source).filter((n) => n.tag === "section");
	const site = cms.site || {};
	function global(node) {
		if (typeof node === "string") return node;
		if (node.tag === "a" && node.attrs.href?.startsWith("tel:")) {
			node.attrs.href = `tel:${String(site.tel || "+31620875037").replace(/[^+\d]/g, "")}`;
			if (nodes(node).length === 0) put(node, site.tel);
		}
		if (node.tag === "a" && node.attrs.href?.startsWith("mailto:")) {
			node.attrs.href = `mailto:${site.email || "info@ferro.works"}`;
			if (nodes(node).length === 0) put(node, site.email);
		}
		if (["span", "p"].includes(node.tag) && /^Rijneveld/.test(txt(node).trim()) && site.adres) {
			put(node, site.adres);
			return node;
		}
		node.children = node.children.map((child) => {
			if (typeof child !== "string") return global(child);
			if (child.trim() === "06 20 87 50 37") return site.tel || child;
			if (child.trim() === "info@ferro.works") return site.email || child;
			if (/^Rijneveld/.test(child.trim())) return site.adres || child;
			return child;
		});
		return node;
	}
	global(source);
	if (page !== "over-ons") {
		const sharedCta = clone(nodes(templates_default["over-ons"]).find((n) => n.section === "CONTACT"));
		source.children = nodes(source).filter((n) => n.section !== "CONTACT").flatMap((n) => n.tag === "footer" ? [sharedCta, n] : [n]);
	}
	if (page === "home") {
		const hero = cms.hero || {};
		const h1 = tag(sections[0], "h1")[0];
		if (hero.line1) {
			const accent = clone(tag(h1, "span")[0]);
			const title = stripHtml(hero.line1).trim();
			const parts = title.match(/^(.*?)\s+(in\s+)(.+)$/i);
			if (parts) {
				put(accent, parts[3]);
				h1.children = [
					parts[1] + " ",
					{
						tag: "br",
						attrs: {},
						children: []
					},
					parts[2],
					accent
				];
			} else {
				const words = title.split(/\s+/);
				put(accent, words.pop());
				h1.children = words.length ? [
					words.join(" ") + " ",
					{
						tag: "br",
						attrs: {},
						children: []
					},
					accent
				] : [accent];
			}
			if (hero.line2) put(cls(sections[0], "lbl")[0], hero.line2);
		}
		put(tag(sections[0], "p")[0], hero.subtitle);
		const ctas = cls(sections[0], "btn");
		label(ctas[0], hero.cta);
		link(ctas[0], hero.ctaLink);
		label(ctas[1], hero.cta2);
		link(ctas[1], hero.ctaLink2);
		photo(sections[0], hero.image || "/assets/hero-background-a4nmQpHQ.jpeg");
		const story = cms.uwProject || {};
		put(tag(sections[1], "h2")[0], [story.titleAccent, story.titleMain].filter(Boolean).join(" ") || void 0);
		const ps = tag(sections[1], "p");
		rich(ps[0], story.text1);
		rich(ps[1], story.text2);
		photo(cls(sections[1], "ph")[0], story.image1 || cms.overOns?.verhaal?.image1 || "/assets/about-us1-Fdlmxb8O.jpeg");
		const projects = cms.projecten;
		if (Array.isArray(projects)) {
			const section = sections[2];
			const categories = ["Alles", ...new Set(projects.map((p) => p.category || "Maatwerk"))];
			const selected = projects.filter((p) => category === "Alles" || (p.category || "Maatwerk") === category);
			const project = selected[slide % Math.max(1, selected.length)];
			filters(nodes(section).find((n) => n.attrs.style?.includes("margin: -8px")), categories, category);
			tag(section, "button").filter((b) => b.attrs["aria-label"]).forEach((n, i) => n.action = {
				type: "slide",
				value: i ? 1 : -1,
				count: selected.length
			});
			put(tag(section, "span").find((n) => n.attrs.class === "mono"), `${selected.length ? slide % selected.length + 1 : 0} / ${selected.length}`);
			if (project) {
				put(tag(section, "h3")[0], project.title);
				const panel = nodes(section).at(-1);
				const copy = nodes(panel)[0];
				put(cls(copy, "mono")[0], [project.category, project.regio || project.region].filter(Boolean).join(" · "));
				const facts = all(copy, (n) => n.attrs.style?.includes("grid-template-columns"))[0];
				const values = [
					project.materiaal || project.material,
					project.afwerking || project.finish,
					project.scope
				];
				nodes(facts).forEach((n, i) => put(nodes(n)[1], values[i] || ""));
				tag(copy, "a").forEach((n) => link(n, projectURL(project, projects.indexOf(project))));
				photo(cls(panel, "ph")[0], project.image, project.title);
			}
		}
		const faqSection = sections.find((n) => n.section === "FAQ");
		const parent = all(faqSection, (n) => nodes(n).some((c) => c.tag === "details"))[0];
		const faqs = cms.faq || cms.faqs;
		put(tag(faqSection, "h2")[0], cms.faqSection?.title);
		if (Array.isArray(faqs)) repeat(parent, nodes(parent)[0], faqs, (n, f) => {
			put(tag(n, "summary")[0], f.q || f.question);
			rich(tag(n, "p")[0], f.a || f.answer);
		});
		const row = nodes(sections.find((n) => n.section === "OPDRACHTGEVERS"))[0];
		const items = cms.clientLogos?.items;
		if (Array.isArray(items)) {
			const proto = nodes(row).find((n) => n.attrs.class !== "lbl");
			if (proto) row.children = [...nodes(row).filter((n) => n.attrs.class === "lbl"), ...items.map((item) => {
				const n = clone(proto);
				put(n, item.alt || item.name || "");
				if (item.image) n.children = [{
					tag: "img",
					attrs: {
						src: item.image,
						alt: item.alt || item.name || "",
						style: "max-width:140px;max-height:56px;object-fit:contain"
					},
					children: []
				}];
				return n;
			})];
		}
	}
	if (page === "home" || page === "diensten") bindServices(source, cms, page);
	if (page === "over-ons") bindAbout(source, cms);
	if (page === "projecten" && Array.isArray(cms.projecten)) {
		const section = sections[0];
		const grid = nodes(section).find((n) => nodes(n).some((c) => c.tag === "article"));
		const categories = ["Alles", ...new Set(cms.projecten.map((p) => p.category || "Maatwerk"))];
		filters(nodes(section).find((n) => nodes(n).some((c) => c.tag === "a" && txt(c) === "Alles")), categories, category);
		repeat(grid, nodes(grid)[0], cms.projecten.filter((p) => category === "Alles" || (p.category || "Maatwerk") === category), (n, p, i) => bindCard(n, p, i));
	}
	if (page === "blog") {
		const posts = publicPosts(cms);
		const categories = ["Alles", ...new Set(posts.map((p) => p.category || "Kennis"))];
		filters(nodes(sections[1])[0], categories, category);
		const filtered = posts.filter((p) => category === "Alles" || (p.category || "Kennis") === category);
		const featured = nodes(sections[1]).find((n) => n.tag === "a");
		const grid = nodes(sections[2])[0];
		if (filtered[0]) bindCard(featured, filtered[0], 0, "blog");
		else if (featured) sections[1].children = sections[1].children.filter((n) => n !== featured);
		repeat(grid, nodes(grid)[0], filtered.slice(1), (n, p, i) => bindCard(n, p, i + 1, "blog"));
	}
	if (page === "project-voorbeeld") bindProjectDetail(source, cms, currentSlug);
	const key = {
		"over-ons": "about",
		diensten: "services",
		projecten: "projects",
		blog: "blog",
		contact: "contactPage",
		kwaliteit: "quality"
	}[page];
	const config = (cms.pages || []).find((p) => p.key === key || p.path === `/${page}`);
	if (config && page !== "project-voorbeeld") {
		if (config.heroTitle) put(tag(sections[0], "h1")[0], config.heroTitle);
		if (config.heroSubtitle) put(tag(sections[0], "p")[0], config.heroSubtitle);
		photo(cls(sections[0], "ph")[0], config.heroImage);
	}
	if (page === "contact") {
		const contact = cms.contact || {};
		put(tag(sections[0], "h1")[0], config?.heroTitle || [contact.hero?.title1, contact.hero?.title2].filter(Boolean).join(" ") || void 0);
		put(tag(sections[0], "p")[0], config?.heroSubtitle || contact.hero?.subtitle);
		const openLink = tag(sections[1], "a").find((n) => txt(n).trim().startsWith("Open"));
		if (openLink) put(nodes(openLink).at(-1), contact.openingstijden);
		const map = sections.flatMap((section) => cls(section, "ph")).find((n) => txt(n).includes("KAART"));
		if (map) {
			map.children = [{
				tag: "iframe",
				attrs: {
					title: "FerroWorks locatie op Google Maps",
					src: contact.mapEmbed || "https://maps.google.com/maps?cid=14868719407007312591&output=embed",
					loading: "lazy",
					referrerpolicy: "no-referrer-when-downgrade",
					style: "width:100%;height:100%;border:0"
				},
				children: []
			}];
			map.attrs.style = "height:380px;padding:0;overflow:hidden";
		}
	}
	bindCta(source, cms, page);
	if (page === "home" || page === "over-ons") for (const [key, value] of Object.entries((page === "home" ? cms.hero : cms.overOns)?.referenceContent || {})) {
		const [path, type] = key.split(":");
		let node = source;
		for (const index of path.split(".")) node = node?.children?.[Number(index)];
		if (type === "text-child" && typeof node === "string" && typeof value === "string") {
			const parts = path.split(".");
			const childIndex = Number(parts.pop());
			let parent = source;
			for (const index of parts) parent = parent?.children?.[Number(index)];
			if (parent?.children) parent.children[childIndex] = value;
			continue;
		}
		if (!node || typeof node !== "object" || typeof value !== "string") continue;
		if (type === "text") {
			node.children = [value];
			delete node.richContent;
		} else if (type === "richContent") node.richContent = value;
		else if (type === "mediaURL") node.mediaURL = value;
		else if (type === "src" || type === "href") node.attrs[type] = value;
	}
	return source;
}
//#endregion
//#region src/redesign/ExactReferencePage.jsx
var elements = (node) => node.children.filter((child) => typeof child !== "string");
var nodeText = (node) => typeof node === "string" ? node : node.children.map(nodeText).join(" ");
var names = {
	class: "className",
	for: "htmlFor",
	viewbox: "viewBox",
	"stroke-width": "strokeWidth",
	"stroke-linecap": "strokeLinecap",
	"stroke-linejoin": "strokeLinejoin",
	tabindex: "tabIndex"
};
var toStyle = (value) => Object.fromEntries((value || "").split(";").filter((part) => part.includes(":")).map((part) => {
	const split = part.indexOf(":");
	return [part.slice(0, split).trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase()), part.slice(split + 1).trim()];
}));
var links = [
	["over ons", "/over-ons"],
	["diensten", "/diensten"],
	["projecten", "/projecten"],
	["kwaliteit", "/kwaliteit"],
	["blog", "/blog"],
	["contact", "/contact"]
];
function routeFor(node) {
	const href = node.attrs.href;
	const label = nodeText(node).toLowerCase().trim();
	if (href && href !== "#" && !href.endsWith(".html")) return href;
	if (node.attrs["aria-label"] === "FerroWorks home" || label === "home") return "/";
	if (href?.endsWith(".html")) {
		const filename = href.split("/").pop().toLowerCase();
		const routes = {
			"home-v4.dc.html": "/",
			"overons.dc.html": "/over-ons",
			"diensten.dc.html": "/diensten",
			"projecten.dc.html": "/projecten",
			"kwaliteit.dc.html": "/kwaliteit",
			"blog.dc.html": "/blog",
			"contact.dc.html": "/contact"
		};
		if (routes[filename]) return routes[filename];
	}
	if (label.includes("bekijk project") && !label.includes("projecten")) return "/projecten";
	return links.find(([text]) => label.includes(text))?.[1] || "/contact";
}
function Logo({ footer = false }) {
	return /* @__PURE__ */ jsx(Link, {
		to: "/",
		"aria-label": "FerroWorks home",
		className: footer ? "reference-logo reference-logo-footer" : "reference-logo",
		children: /* @__PURE__ */ jsx("img", {
			src: footer ? ferroworks_logo_default : ferroworks_logo_black_default,
			alt: "FerroWorks",
			width: footer ? 651 : 1981,
			height: footer ? 316 : 793
		})
	});
}
function prepareForm(node) {
	let field = 0;
	function walk(current) {
		if (typeof current === "string") return current;
		const attributes = { ...current.attrs };
		if (current.tag === "input") attributes.name = attributes.type === "file" ? "attachment" : [
			"naam",
			"bedrijf",
			"email",
			"telefoon"
		][field++];
		return {
			...current,
			attrs: attributes,
			children: current.children.map(walk)
		};
	}
	return walk(node);
}
function ReferenceForm({ node }) {
	const [status, setStatus] = useState("");
	const [error, setError] = useState("");
	async function submit(event) {
		event.preventDefault();
		if (status === "sending") return;
		const form = event.currentTarget;
		const payload = new FormData(form);
		const subject = payload.get("onderwerp");
		payload.delete("onderwerp");
		if (subject && subject !== "Kies…") payload.set("bericht", `${subject}\n\n${payload.get("bericht")}`);
		if (!payload.get("attachment")?.size) payload.delete("attachment");
		setStatus("sending");
		setError("");
		try {
			await api.submitContact(payload);
			form.reset();
			setStatus("success");
		} catch (err) {
			setStatus("");
			setError(err.message);
		}
	}
	const context = { status };
	const prepared = prepareForm(node);
	return /* @__PURE__ */ jsxs("form", {
		style: toStyle(node.attrs.style),
		onSubmit: submit,
		children: [
			prepared.children.map((child, i) => /* @__PURE__ */ jsx(ReferenceNode, {
				node: child,
				form: context
			}, i)),
			error && /* @__PURE__ */ jsx("p", {
				role: "alert",
				children: error
			}),
			status === "success" && /* @__PURE__ */ jsx("p", {
				role: "status",
				children: "Bedankt! Je bericht is ontvangen."
			})
		]
	});
}
function ReferenceHeader({ node }) {
	const [open, setOpen] = useState(false);
	const row = JSON.parse(JSON.stringify(node.children.find((n) => typeof n !== "string")));
	const button = {
		tag: "button",
		attrs: {
			type: "button",
			class: "reference-menu-toggle",
			"aria-expanded": open,
			"aria-controls": "reference-navigation",
			style: "font:600 15px Barlow,sans-serif;min-height:44px;padding:0 16px;border:1px solid #CFCFCA;background:#fff;color:#2E2F31;cursor:pointer"
		},
		children: [open ? "Sluiten ×" : "Menu ☰"],
		action: { type: "menu" }
	};
	row.children.splice(1, 0, button);
	const navigation = row.children.find((n) => typeof n !== "string" && n.tag === "nav");
	if (navigation) navigation.attrs.id = "reference-navigation";
	return /* @__PURE__ */ jsx("header", {
		style: toStyle(node.attrs.style),
		className: "reference-header",
		"data-menu-open": open,
		children: /* @__PURE__ */ jsx(ReferenceNode, {
			node: row,
			onAction: () => setOpen(!open)
		})
	});
}
function ReferenceNode({ node, form, footer = false, onAction }) {
	const { localizePath } = useLanguage();
	if (typeof node === "string") return node;
	const { tag, attrs, children } = node;
	if (tag === "header") return /* @__PURE__ */ jsx(ReferenceHeader, { node });
	if (tag === "script") return null;
	if (tag === "form") return /* @__PURE__ */ jsx(ReferenceForm, { node });
	if (tag === "a" && attrs["aria-label"] === "FerroWorks home") return /* @__PURE__ */ jsx(Logo, {});
	if (footer && tag === "div" && elements(node).some((n) => n.tag === "span" && nodeText(n) === "FW")) return /* @__PURE__ */ jsx(Logo, { footer: true });
	const props = {};
	for (const [key, value] of Object.entries(attrs)) props[names[key] || key] = key === "style" ? toStyle(value) : value === null ? true : value;
	if (tag === "circle") props.style = {
		...props.style,
		cx: Number(attrs.cx || 0),
		cy: Number(attrs.cy || 0),
		r: Number(attrs.r || 0),
		...attrs.stroke ? {
			stroke: attrs.stroke,
			strokeWidth: Number(attrs["stroke-width"] || 2.5),
			fill: "none"
		} : {},
		...attrs.fill ? { fill: attrs.fill } : {}
	};
	if (tag === "svg" && attrs.width === "22" && attrs.height === "22") props.style = {
		...props.style,
		width: 22,
		height: 22,
		minHeight: 22,
		flex: "0 0 22px"
	};
	if (node.action) props.onClick = () => onAction?.(node.action);
	if (node.mediaURL) props.style = {
		...props.style,
		backgroundImage: `${tag === "section" ? "linear-gradient(90deg,rgba(36,37,39,.78),rgba(36,37,39,.35))," : ""}url(${JSON.stringify(node.mediaURL)})`,
		backgroundSize: "cover",
		backgroundPosition: "center"
	};
	if (form && tag === "input") if (attrs.type === "file") {
		props.name = "attachment";
		props.accept = ".pdf,.dwg,.dxf,.jpg,.jpeg,.png";
	} else props.required = ["naam", "email"].includes(props.name);
	if (form && tag === "textarea") {
		props.name = "bericht";
		props.required = true;
	}
	if (form && tag === "select") props.name = "onderwerp";
	if (form && tag === "button") {
		props.type = "submit";
		props.disabled = form.status === "sending";
	}
	const content = children.map((child, i) => /* @__PURE__ */ jsx(ReferenceNode, {
		node: child,
		form,
		footer: footer || tag === "footer",
		onAction
	}, i));
	if (tag === "a") {
		const to = routeFor(node);
		if (to.startsWith("/")) {
			delete props.href;
			return /* @__PURE__ */ jsx(Link, {
				...props,
				to: localizePath(to),
				children: content
			});
		}
		props.href = to;
	}
	if ([
		"input",
		"br",
		"hr",
		"img",
		"wbr"
	].includes(tag)) return createElement(tag, props);
	if (node.richContent != null) return createElement(tag, {
		...props,
		dangerouslySetInnerHTML: { __html: sanitizeRichText(node.richContent) }
	});
	return createElement(tag, props, ...content);
}
function pageFromPath(path) {
	if (/\/projecten\/.+|\/en\/projects\/.+/.test(path)) return "project-voorbeeld";
	if (/\/over-ons|\/en\/about/.test(path)) return "over-ons";
	if (/\/diensten|\/en\/services/.test(path)) return "diensten";
	if (/\/projecten|\/en\/projects/.test(path)) return "projecten";
	if (/\/kwaliteit|\/en\/quality/.test(path)) return "kwaliteit";
	if (/\/blog/.test(path)) return "blog";
	if (/\/contact/.test(path)) return "contact";
	return "home";
}
function ReferenceLayout() {
	const { cms } = useCms();
	const { pathname } = useLocation();
	const page = pageFromPath(pathname);
	const source = bindReference(page, cms, { slug: pathname.split("/").pop() });
	const nodes = elements(source);
	const sharedCta = /\/(diensten|services|blog)\/[^/]+$/.test(pathname) ? elements(bindReference("over-ons", cms)).find((n) => n.section === "CONTACT") : null;
	return /* @__PURE__ */ jsxs("div", {
		className: "fw-reference",
		style: toStyle(source.attrs.style),
		children: [
			/* @__PURE__ */ jsx("style", { children: reference_styles_default[page] }),
			/* @__PURE__ */ jsx(ReferenceNode, { node: nodes.find((n) => n.tag === "header") }),
			/* @__PURE__ */ jsxs("main", { children: [/* @__PURE__ */ jsx(Outlet, {}), sharedCta && /* @__PURE__ */ jsx(ReferenceNode, { node: sharedCta })] }, pathname),
			/* @__PURE__ */ jsx(ReferenceNode, { node: nodes.find((n) => n.tag === "footer") })
		]
	});
}
function ExactReferencePage({ page = "home" }) {
	const { cms } = useCms();
	const { slug } = useParams();
	const [search, setSearch] = useSearchParams();
	const [slide, setSlide] = useState(0);
	const source = bindReference(page, cms, {
		slug,
		category: search.get("category") || "Alles",
		slide
	});
	const onAction = (action) => {
		if (action.type === "slide" && action.count) setSlide((current) => (current + action.value + action.count) % action.count);
		if (action.type === "filter") {
			setSlide(0);
			const next = new URLSearchParams(search);
			if (action.value === "Alles") next.delete("category");
			else next.set("category", action.value);
			setSearch(next, { replace: true });
		}
	};
	return elements(source).filter((n) => n.tag !== "header" && n.tag !== "footer").map((node, i) => /* @__PURE__ */ jsx(ReferenceNode, {
		node,
		onAction
	}, i));
}
//#endregion
//#region src/theme/themeConfig.js
var FONT_OPTIONS = [
	{
		value: "default",
		label: "Default",
		stack: "\"Arial Black\", Arial, sans-serif",
		bodyStack: "system-ui, -apple-system, sans-serif"
	},
	{
		value: "inter",
		label: "Inter",
		stack: "\"Inter\", \"Segoe UI\", Arial, sans-serif",
		bodyStack: "\"Inter\", \"Segoe UI\", Arial, sans-serif"
	},
	{
		value: "poppins",
		label: "Poppins",
		stack: "\"Poppins\", \"Segoe UI\", Arial, sans-serif",
		bodyStack: "\"Poppins\", \"Segoe UI\", Arial, sans-serif"
	},
	{
		value: "montserrat",
		label: "Montserrat",
		stack: "\"Montserrat\", \"Segoe UI\", Arial, sans-serif",
		bodyStack: "\"Montserrat\", \"Segoe UI\", Arial, sans-serif"
	},
	{
		value: "oswald",
		label: "Oswald",
		stack: "\"Oswald\", \"Arial Narrow\", sans-serif",
		bodyStack: "\"Inter\", \"Segoe UI\", Arial, sans-serif"
	},
	{
		value: "playfair",
		label: "Playfair Display",
		stack: "\"Playfair Display\", Georgia, serif",
		bodyStack: "\"Source Sans 3\", \"Segoe UI\", Arial, sans-serif"
	}
];
var DEFAULT_THEME_SETTINGS = {
	dashboardFont: "default",
	websiteFont: "default",
	dashboardPrimaryColor: "#E31B23",
	dashboardSecondaryColor: "#0B131E",
	websitePrimaryColor: "#E31B23",
	websiteSecondaryColor: "#0B131E"
};
function getFontOption(value) {
	return FONT_OPTIONS.find((item) => item.value === value) || FONT_OPTIONS[0];
}
//#endregion
//#region src/auth/AuthContext.jsx
var AuthContext = createContext(null);
function AuthProvider({ children }) {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);
	useEffect(() => {
		let cancelled = false;
		api.getMe().then((data) => {
			if (!cancelled) setUser(data);
		}).catch(() => {
			if (!cancelled) setUser(null);
		}).finally(() => {
			if (!cancelled) setLoading(false);
		});
		return () => {
			cancelled = true;
		};
	}, []);
	const value = useMemo(() => ({
		user,
		loading,
		login: async (email, password) => {
			const data = await api.login(email, password);
			setUser(data);
			return data;
		},
		logout: async () => {
			await api.logout();
			setUser(null);
		},
		can: (permission) => {
			if (!user?.permissions) return false;
			return user.permissions.includes("*") || user.permissions.includes(permission);
		}
	}), [user, loading]);
	return /* @__PURE__ */ jsx(AuthContext.Provider, {
		value,
		children
	});
}
function useAuth() {
	const context = useContext(AuthContext);
	if (!context) throw new Error("useAuth must be used within AuthProvider");
	return context;
}
//#endregion
//#region src/components/RichTextEditor.jsx
var TOOLBAR = [
	{
		label: "B",
		action: "bold"
	},
	{
		label: "I",
		action: "italic"
	},
	{
		label: "H2",
		action: "formatBlock",
		value: "h2"
	},
	{
		label: "P",
		action: "formatBlock",
		value: "p"
	},
	{
		label: "UL",
		action: "insertUnorderedList"
	},
	{
		label: "OL",
		action: "insertOrderedList"
	},
	{
		label: "\"",
		action: "formatBlock",
		value: "blockquote"
	}
];
function exec(action, value) {
	if (typeof document === "undefined") return;
	document.execCommand(action, false, value);
}
function RichTextEditor({ label, value, onChange, placeholder = "Voeg tekst toe..." }) {
	const editorRef = useRef(null);
	useEffect(() => {
		if (!editorRef.current) return;
		if (editorRef.current.innerHTML !== (value || "")) editorRef.current.innerHTML = value || "";
	}, [value]);
	const handleInput = () => {
		onChange(editorRef.current?.innerHTML || "");
	};
	const handleLink = () => {
		const url = window.prompt("Voer de URL in");
		if (!url) return;
		exec("createLink", url);
		handleInput();
	};
	return /* @__PURE__ */ jsxs("div", { children: [
		label ? /* @__PURE__ */ jsx("label", {
			style: {
				display: "block",
				fontSize: "11px",
				fontFamily: "Arial Black, Arial, sans-serif",
				fontWeight: 900,
				textTransform: "uppercase",
				color: "#999",
				letterSpacing: "0.5px",
				marginBottom: "8px"
			},
			children: label
		}) : null,
		/* @__PURE__ */ jsxs("div", {
			style: {
				border: "1.5px solid #e0e0e0",
				borderRadius: "8px",
				overflow: "hidden",
				background: "#fff"
			},
			children: [/* @__PURE__ */ jsxs("div", {
				style: {
					display: "flex",
					flexWrap: "wrap",
					gap: "8px",
					padding: "10px",
					borderBottom: "1px solid #efefef",
					background: "#fafafa"
				},
				children: [TOOLBAR.map((item) => /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => {
						exec(item.action, item.value);
						handleInput();
					},
					style: {
						padding: "7px 10px",
						minWidth: "38px",
						border: "none",
						borderRadius: "6px",
						background: "#f0f0f0",
						color: "#333",
						cursor: "pointer",
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "11px",
						textTransform: "uppercase"
					},
					children: item.label
				}, `${item.label}-${item.action}`)), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: handleLink,
					style: {
						padding: "7px 10px",
						border: "none",
						borderRadius: "6px",
						background: "#f0f0f0",
						color: "#333",
						cursor: "pointer",
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "11px",
						textTransform: "uppercase"
					},
					children: "Link"
				})]
			}), /* @__PURE__ */ jsx("div", {
				ref: editorRef,
				contentEditable: true,
				suppressContentEditableWarning: true,
				onInput: handleInput,
				"data-placeholder": placeholder,
				style: {
					minHeight: "220px",
					padding: "16px",
					outline: "none",
					fontSize: "15px",
					lineHeight: 1.7,
					color: "#333"
				}
			})]
		}),
		/* @__PURE__ */ jsx("style", { children: `
        [contenteditable][data-placeholder]:empty::before {
          content: attr(data-placeholder);
          color: #b6b6b6;
        }
      ` })
	] });
}
//#endregion
//#region src/components/BrandLogo.jsx
function LogoSkeleton({ width = "140px", height = "40px" }) {
	return /* @__PURE__ */ jsx("div", {
		style: {
			width,
			height,
			borderRadius: "6px",
			background: "linear-gradient(90deg, #181818 25%, #282828 50%, #181818 75%)",
			backgroundSize: "200% 100%",
			animation: "fwPulse 1.5s infinite ease-in-out",
			display: "inline-block"
		},
		children: /* @__PURE__ */ jsx("style", { children: `
        @keyframes fwPulse {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      ` })
	});
}
function BrandLogo({ variant = "header" }) {
	const { cms, loading } = useCms();
	const [imageLoaded, setImageLoaded] = useState(false);
	const currentLogo = resolveMediaUrl((cms?.websiteSettings || {}).logoImage || "") || "/assets/ferroworks-logo-DKXSLdmR.png";
	const isFooter = variant === "footer";
	const logoHeight = isFooter ? "36px" : "42px";
	const skeletonWidth = isFooter ? "130px" : "145px";
	if (loading && !currentLogo) return /* @__PURE__ */ jsx(LogoSkeleton, {
		width: skeletonWidth,
		height: logoHeight
	});
	return /* @__PURE__ */ jsxs("div", {
		style: {
			display: "inline-flex",
			alignItems: "center",
			height: isFooter ? "40px" : "46px",
			position: "relative"
		},
		children: [!imageLoaded && /* @__PURE__ */ jsx("div", {
			style: {
				position: "absolute",
				inset: 0,
				display: "flex",
				alignItems: "center"
			},
			children: /* @__PURE__ */ jsx(LogoSkeleton, {
				width: skeletonWidth,
				height: logoHeight
			})
		}), /* @__PURE__ */ jsx("img", {
			src: currentLogo,
			alt: "FerroWorks",
			onLoad: () => setImageLoaded(true),
			style: {
				height: logoHeight,
				width: "auto",
				maxWidth: "200px",
				objectFit: "contain",
				display: "block",
				opacity: imageLoaded ? 1 : 0,
				transition: "opacity 0.25s ease-in-out"
			}
		})]
	});
}
//#endregion
//#region src/pages/SeoToolsPage.jsx
var DEFAULT_GLOBAL = {
	titleSeparator: "|",
	defaultOgImage: "",
	twitterUsername: "",
	organizationType: "LocalBusiness",
	organizationName: "FerroWorks Metaalconstructies",
	organizationLogo: "",
	googleVerification: "S5JVU19_Q7wy7g1FwoGikROogYWaJb1bb6uM9XP7ehs",
	bingVerification: "",
	defaultChangefreq: "weekly",
	defaultPriority: "0.5"
};
var EMPTY_OVERRIDE = {
	focusKeyword: "",
	metaTitle: "",
	metaDescription: "",
	canonicalUrl: "",
	ogTitle: "",
	ogDescription: "",
	ogImage: "",
	robotsIndex: true,
	robotsFollow: true,
	schemaType: "WebPage",
	sitemapChangefreq: "",
	sitemapPriority: ""
};
var CARD = {
	background: "#fff",
	border: "1px solid #ececec",
	borderRadius: "12px",
	boxShadow: "0 1px 4px rgba(0,0,0,0.04)"
};
var INPUT = {
	width: "100%",
	boxSizing: "border-box",
	border: "1px solid #dedede",
	borderRadius: "8px",
	background: "#fff",
	color: "#252525",
	padding: "12px 13px",
	fontSize: "14px",
	outline: "none"
};
function cleanText(value = "") {
	return String(value).replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").replace(/\s+/g, " ").trim();
}
function deepText(value) {
	if (value === null || value === void 0) return "";
	if (typeof value === "string" || typeof value === "number") return String(value);
	if (Array.isArray(value)) return value.map(deepText).join(" ");
	if (typeof value === "object") return Object.entries(value).filter(([key]) => !/image|logo|favicon|url|link|slug|id|path/i.test(key)).map(([, item]) => deepText(item)).join(" ");
	return "";
}
function collectText(...values) {
	return cleanText(values.map(deepText).join(" "));
}
function normalizePath(path = "/") {
	const value = String(path || "/").split("?")[0].split("#")[0];
	if (value === "/") return value;
	return `/${value.replace(/^\/+|\/+$/g, "")}`;
}
function getLocalizedCms(cms, locale) {
	if (locale === "nl") return cms;
	return localizeCmsContent(cms, locale);
}
function buildPageContent(localized, page) {
	if (page.key === "home") return collectText(localized.hero, localized.stats, localized.watFerna, localized.anders, localized.projecten, localized.faq, localized.uwProject, localized.sectorenHighlight);
	if (page.key === "about") return collectText(page, localized.overOns, localized.uwProject, localized.anders, localized.clientLogos, localized.sectorenHighlight);
	if (page.key === "services") return collectText(page, localized.hero, localized.diensten, localized.faq, localized.uwProject);
	if (page.key === "sectors") return collectText(page, localized.sectoren, localized.sectorenHighlight, localized.diensten, localized.faq);
	if (page.key === "blog") return collectText(page, localized.blog, localized.faq);
	if (page.key === "contactPage") return collectText(page, localized.contact, localized.site, localized.diensten, localized.sectoren, localized.faq);
	return collectText(page, localized.site, localized.contact, localized.diensten, localized.faq);
}
function buildInventory(cms) {
	const localization = cms.websiteSettings?.localization || {};
	const locales = localization.enabled ? localization.locales || ["nl", "en"] : ["nl"];
	const items = [];
	locales.forEach((locale) => {
		const localized = getLocalizedCms(cms, locale);
		const localeLabel = locale.toUpperCase();
		(localized.pages || []).forEach((page) => {
			const canonicalSource = page.path || "/";
			const path = normalizePath(locale === "nl" ? canonicalSource : localizePath(canonicalSource, locale));
			items.push({
				id: `${locale}:page:${page.key || path}`,
				path,
				locale: localeLabel,
				group: "Pagina's",
				name: page.name || path,
				title: page.metaTitle || `${page.name || "Pagina"} | ${localized.site?.naam || "FerroWorks"}`,
				description: page.metaDescription || localized.site?.metaDesc || "",
				image: localized.seoSettings?.global?.defaultOgImage || localized.websiteSettings?.defaultOgImage || "",
				content: buildPageContent(localized, page),
				defaultSchema: page.key === "contactPage" ? "ContactPage" : page.key === "about" ? "AboutPage" : "WebPage",
				indexed: page.isIndexed !== false
			});
		});
		(localized.diensten || []).forEach((service) => {
			const path = localizePath(`/diensten/${service.id}`, locale);
			items.push({
				id: `${locale}:service:${service.id}`,
				path,
				locale: localeLabel,
				group: "Diensten",
				name: service.title,
				title: service.seoTitle || `${service.title} | ${localized.site?.naam || "FerroWorks"}`,
				description: service.seoDescription || cleanText(service.excerpt) || localized.site?.metaDesc || "",
				image: service.image || "",
				content: collectText(service, localized.diensten, localized.faq, localized.uwProject),
				defaultSchema: "Service",
				indexed: true
			});
		});
		(localized.blog || []).forEach((post) => {
			const slug = post.slug || post.id;
			const path = localizePath(`/blog/${slug}`, locale);
			items.push({
				id: `${locale}:blog:${slug}`,
				path,
				locale: localeLabel,
				group: "Blog",
				name: post.title,
				title: post.seoTitle || `${post.title} | ${localized.site?.naam || "FerroWorks"}`,
				description: post.seoDescription || cleanText(post.excerpt) || localized.site?.metaDesc || "",
				image: post.image || "",
				content: collectText(post, localized.blog, localized.site),
				defaultSchema: "Article",
				indexed: true
			});
		});
	});
	return items.filter((item, index) => items.findIndex((candidate) => candidate.path === item.path) === index);
}
function resolveRecord(item, pages, global, websiteSettings) {
	const override = pages.find((entry) => normalizePath(entry.path) === item.path) || {};
	const automaticTitle = global.titleSeparator && global.titleSeparator !== "|" ? item.title.replace(/\s\|\s(?=[^|]+$)/, ` ${global.titleSeparator} `) : item.title;
	return {
		...EMPTY_OVERRIDE,
		...override,
		path: item.path,
		metaTitle: override.metaTitle || automaticTitle || "",
		metaDescription: override.metaDescription || item.description || "",
		ogImage: override.ogImage || item.image || global.defaultOgImage || websiteSettings.defaultOgImage || "",
		schemaType: override.schemaType || item.defaultSchema || "WebPage",
		robotsIndex: override.robotsIndex ?? item.indexed,
		robotsFollow: override.robotsFollow ?? true
	};
}
function analyze(item, record) {
	const title = cleanText(record.metaTitle);
	const description = cleanText(record.metaDescription);
	const keyword = cleanText(record.focusKeyword).toLowerCase();
	const content = cleanText(item.content);
	const titleLength = title.length;
	const descriptionLength = description.length;
	const contentWords = content ? content.split(/\s+/).length : 0;
	const checks = [
		{
			label: "SEO title toegevoegd",
			pass: Boolean(title),
			weight: 15
		},
		{
			label: "Title is 30–60 tekens",
			pass: titleLength >= 30 && titleLength <= 60,
			weight: 15
		},
		{
			label: "Meta description toegevoegd",
			pass: Boolean(description),
			weight: 15
		},
		{
			label: "Description is 120–160 tekens",
			pass: descriptionLength >= 120 && descriptionLength <= 160,
			weight: 15
		},
		{
			label: "Focus keyword ingesteld",
			pass: Boolean(keyword),
			weight: 10
		},
		{
			label: "Keyword staat in de title",
			pass: Boolean(keyword) && title.toLowerCase().includes(keyword),
			weight: 10
		},
		{
			label: "Keyword staat in de description",
			pass: Boolean(keyword) && description.toLowerCase().includes(keyword),
			weight: 8
		},
		{
			label: "Social image beschikbaar",
			pass: Boolean(record.ogImage),
			weight: 7
		},
		{
			label: "Minimaal 300 woorden content",
			pass: contentWords >= 300,
			weight: 5
		}
	];
	return {
		checks,
		score: checks.reduce((sum, check) => sum + (check.pass ? check.weight : 0), 0),
		titleLength,
		descriptionLength,
		contentWords
	};
}
function Field({ label, value, onChange, multiline = false, rows = 3, placeholder = "", help = "", suffix = "" }) {
	return /* @__PURE__ */ jsxs("label", {
		style: {
			display: "grid",
			gap: "7px"
		},
		children: [
			/* @__PURE__ */ jsx("span", {
				style: {
					fontSize: "11px",
					fontWeight: 800,
					color: "#686868",
					textTransform: "uppercase",
					letterSpacing: ".45px"
				},
				children: label
			}),
			multiline ? /* @__PURE__ */ jsx("textarea", {
				value: value || "",
				rows,
				placeholder,
				onChange: (event) => onChange(event.target.value),
				style: {
					...INPUT,
					resize: "vertical",
					lineHeight: 1.55
				}
			}) : /* @__PURE__ */ jsxs("div", {
				style: { position: "relative" },
				children: [/* @__PURE__ */ jsx("input", {
					value: value || "",
					placeholder,
					onChange: (event) => onChange(event.target.value),
					style: {
						...INPUT,
						paddingRight: suffix ? "64px" : INPUT.padding
					}
				}), suffix ? /* @__PURE__ */ jsx("span", {
					style: {
						position: "absolute",
						right: "12px",
						top: "50%",
						transform: "translateY(-50%)",
						color: "#999",
						fontSize: "11px"
					},
					children: suffix
				}) : null]
			}),
			help ? /* @__PURE__ */ jsx("span", {
				style: {
					color: "#969696",
					fontSize: "11px",
					lineHeight: 1.45
				},
				children: help
			}) : null
		]
	});
}
function Select({ label, value, onChange, options }) {
	return /* @__PURE__ */ jsxs("label", {
		style: {
			display: "grid",
			gap: "7px"
		},
		children: [/* @__PURE__ */ jsx("span", {
			style: {
				fontSize: "11px",
				fontWeight: 800,
				color: "#686868",
				textTransform: "uppercase",
				letterSpacing: ".45px"
			},
			children: label
		}), /* @__PURE__ */ jsx("select", {
			value: value || "",
			onChange: (event) => onChange(event.target.value),
			style: INPUT,
			children: options.map((option) => /* @__PURE__ */ jsx("option", {
				value: option.value,
				children: option.label
			}, option.value))
		})]
	});
}
function Toggle({ label, description, checked, onChange }) {
	return /* @__PURE__ */ jsxs("label", {
		style: {
			display: "flex",
			gap: "12px",
			alignItems: "flex-start",
			cursor: "pointer"
		},
		children: [/* @__PURE__ */ jsx("input", {
			type: "checkbox",
			checked: Boolean(checked),
			onChange: (event) => onChange(event.target.checked),
			style: {
				marginTop: "3px",
				accentColor: "var(--fw-dashboard-primary)"
			}
		}), /* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("strong", {
			style: {
				display: "block",
				fontSize: "13px",
				color: "#333"
			},
			children: label
		}), description ? /* @__PURE__ */ jsx("span", {
			style: {
				display: "block",
				marginTop: "3px",
				color: "#929292",
				fontSize: "11px",
				lineHeight: 1.4
			},
			children: description
		}) : null] })]
	});
}
function ScoreRing({ score, size = 58 }) {
	const color = score >= 80 ? "#16a34a" : score >= 55 ? "#d97706" : "#dc2626";
	return /* @__PURE__ */ jsx("div", {
		style: {
			width: size,
			height: size,
			borderRadius: "50%",
			display: "grid",
			placeItems: "center",
			background: `conic-gradient(${color} ${score * 3.6}deg, #ececec 0)`,
			flexShrink: 0
		},
		children: /* @__PURE__ */ jsx("div", {
			style: {
				width: size - 9,
				height: size - 9,
				borderRadius: "50%",
				background: "#fff",
				display: "grid",
				placeItems: "center",
				color,
				fontSize: size > 50 ? "14px" : "11px",
				fontWeight: 900
			},
			children: score
		})
	});
}
function Metric({ label, value, note, color }) {
	return /* @__PURE__ */ jsxs("div", {
		style: {
			...CARD,
			padding: "20px",
			minWidth: 0
		},
		children: [
			/* @__PURE__ */ jsx("div", {
				style: {
					fontSize: "11px",
					color: "#929292",
					fontWeight: 800,
					textTransform: "uppercase",
					letterSpacing: ".5px"
				},
				children: label
			}),
			/* @__PURE__ */ jsx("div", {
				style: {
					fontSize: "28px",
					lineHeight: 1,
					color: color || "#222",
					fontWeight: 900,
					margin: "10px 0 7px"
				},
				children: value
			}),
			/* @__PURE__ */ jsx("div", {
				style: {
					fontSize: "11px",
					color: "#a0a0a0"
				},
				children: note
			})
		]
	});
}
function ImagePicker({ value, onChange, label }) {
	const [uploading, setUploading] = useState(false);
	const upload = async (event) => {
		const file = event.target.files?.[0];
		if (!file) return;
		setUploading(true);
		try {
			const asset = await api.uploadCmsMedia(file);
			onChange(asset.publicUrl || asset.url || "");
		} finally {
			setUploading(false);
			event.target.value = "";
		}
	};
	return /* @__PURE__ */ jsxs("div", {
		style: {
			display: "grid",
			gap: "8px"
		},
		children: [/* @__PURE__ */ jsx("span", {
			style: {
				fontSize: "11px",
				fontWeight: 800,
				color: "#686868",
				textTransform: "uppercase",
				letterSpacing: ".45px"
			},
			children: label
		}), /* @__PURE__ */ jsxs("div", {
			className: "seo-image-picker",
			children: [/* @__PURE__ */ jsx("div", {
				style: {
					height: "92px",
					borderRadius: "9px",
					border: "1px dashed #d8d8d8",
					background: "#f7f7f7",
					overflow: "hidden",
					display: "grid",
					placeItems: "center"
				},
				children: value ? /* @__PURE__ */ jsx("img", {
					src: resolveMediaUrl(value),
					alt: "Social preview",
					style: {
						width: "100%",
						height: "100%",
						objectFit: "cover"
					}
				}) : /* @__PURE__ */ jsx("span", {
					style: {
						color: "#a0a0a0",
						fontSize: "12px"
					},
					children: "1200 × 630 aanbevolen"
				})
			}), /* @__PURE__ */ jsxs("div", {
				style: {
					display: "grid",
					gap: "8px"
				},
				children: [/* @__PURE__ */ jsx("input", {
					value: value || "",
					onChange: (event) => onChange(event.target.value),
					placeholder: "https://...",
					style: INPUT
				}), /* @__PURE__ */ jsxs("label", {
					style: {
						...INPUT,
						textAlign: "center",
						cursor: "pointer",
						fontSize: "12px",
						fontWeight: 800,
						background: "#f7f7f7"
					},
					children: [uploading ? "Uploaden..." : "Afbeelding uploaden", /* @__PURE__ */ jsx("input", {
						type: "file",
						accept: "image/*",
						onChange: upload,
						disabled: uploading,
						style: { display: "none" }
					})]
				})]
			})]
		})]
	});
}
function SeoToolsPage() {
	const { cms, updateCms } = useCms();
	const inventory = useMemo(() => buildInventory(cms), [cms]);
	const [tab, setTab] = useState("reports");
	const [draft, setDraft] = useState(() => ({
		global: {
			...DEFAULT_GLOBAL,
			...cms.seoSettings?.global || {}
		},
		pages: cms.seoSettings?.pages || []
	}));
	const [robotsText, setRobotsText] = useState(cms.websiteSettings?.robotsText || "User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api\n\nSitemap: https://ferro.works/sitemap.xml\nLLMS: https://ferro.works/llms.txt");
	const [selectedPath, setSelectedPath] = useState(inventory[0]?.path || "/");
	const [search, setSearch] = useState("");
	const [groupFilter, setGroupFilter] = useState("Alle");
	const [saving, setSaving] = useState(false);
	const [message, setMessage] = useState("");
	const selected = inventory.find((item) => item.path === selectedPath) || inventory[0];
	const record = selected ? resolveRecord(selected, draft.pages, draft.global, cms.websiteSettings || {}) : null;
	const analysis = selected && record ? analyze(selected, record) : null;
	const allAnalyses = inventory.map((item) => analyze(item, resolveRecord(item, draft.pages, draft.global, cms.websiteSettings || {})));
	const averageScore = allAnalyses.length ? Math.round(allAnalyses.reduce((sum, item) => sum + item.score, 0) / allAnalyses.length) : 0;
	const goodPages = allAnalyses.filter((item) => item.score >= 80).length;
	allAnalyses.filter((item) => item.score < 55).length;
	const indexedPages = inventory.filter((item) => resolveRecord(item, draft.pages, draft.global, cms.websiteSettings || {}).robotsIndex).length;
	const groups = ["Alle", ...new Set(inventory.map((item) => item.group))];
	const visibleItems = inventory.filter((item) => {
		return `${item.name} ${item.path}`.toLowerCase().includes(search.toLowerCase()) && (groupFilter === "Alle" || item.group === groupFilter);
	});
	const updateRecord = (field, value) => {
		if (!selected) return;
		setDraft((previous) => {
			const existing = previous.pages.find((item) => normalizePath(item.path) === selected.path);
			const next = {
				...existing || EMPTY_OVERRIDE,
				path: selected.path,
				[field]: value
			};
			return {
				...previous,
				pages: existing ? previous.pages.map((item) => normalizePath(item.path) === selected.path ? next : item) : [...previous.pages, next]
			};
		});
	};
	const updateGlobal = (field, value) => setDraft((previous) => ({
		...previous,
		global: {
			...previous.global,
			[field]: value
		}
	}));
	const save = async () => {
		setSaving(true);
		setMessage("");
		const [seoOk, websiteOk] = await Promise.all([updateCms("seoSettings", draft), updateCms("websiteSettings", {
			...cms.websiteSettings,
			robotsText
		})]);
		setSaving(false);
		setMessage(seoOk && websiteOk ? "SEO-instellingen zijn live opgeslagen." : "Opslaan is niet volledig gelukt.");
		window.setTimeout(() => setMessage(""), 2600);
	};
	const siteOrigin = typeof window === "undefined" ? "https://ferro.works" : window.location.origin;
	const canonical = record?.canonicalUrl || `${siteOrigin}${selected?.path || "/"}`;
	const socialTitle = record?.ogTitle || record?.metaTitle || "";
	const socialDescription = record?.ogDescription || record?.metaDescription || "";
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "seo-header",
			children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
				style: {
					display: "flex",
					alignItems: "center",
					gap: "9px",
					marginBottom: "5px"
				},
				children: [/* @__PURE__ */ jsx("span", {
					style: {
						width: "28px",
						height: "28px",
						display: "grid",
						placeItems: "center",
						borderRadius: "8px",
						background: "var(--fw-dashboard-primary)",
						color: "#1c1c1c",
						fontWeight: 950,
						fontSize: "13px"
					},
					children: "S"
				}), /* @__PURE__ */ jsx("h2", {
					style: {
						margin: 0,
						fontFamily: "var(--fw-dashboard-heading-font)",
						fontSize: "18px",
						textTransform: "uppercase",
						color: "#1d1d1d"
					},
					children: "SEO Toolkit & Reports"
				})]
			}), /* @__PURE__ */ jsx("p", {
				style: {
					margin: 0,
					color: "#929292",
					fontSize: "13px"
				},
				children: "Lokale SEO rapporten, Google ranking audit, technische SEO en social previews."
			})] }), /* @__PURE__ */ jsxs("div", {
				style: {
					display: "flex",
					gap: "9px",
					alignItems: "center",
					flexWrap: "wrap"
				},
				children: [
					message ? /* @__PURE__ */ jsx("span", {
						style: {
							color: message.includes("live") ? "#15803d" : "#b42318",
							fontSize: "12px",
							fontWeight: 700
						},
						children: message
					}) : null,
					/* @__PURE__ */ jsx("a", {
						href: "/sitemap.xml",
						target: "_blank",
						rel: "noreferrer",
						className: "seo-secondary-button",
						children: "Sitemap"
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: save,
						disabled: saving,
						className: "seo-primary-button",
						children: saving ? "Opslaan..." : "Alles opslaan"
					})
				]
			})]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "seo-metrics",
			children: [
				/* @__PURE__ */ jsx(Metric, {
					label: "Gemiddelde SEO score",
					value: `${averageScore}/100`,
					note: `${inventory.length} openbare URL's gecontroleerd`,
					color: averageScore >= 80 ? "#15803d" : averageScore >= 55 ? "#b45309" : "#b91c1c"
				}),
				/* @__PURE__ */ jsx(Metric, {
					label: "Goed geoptimaliseerd",
					value: goodPages,
					note: "Score van 80 of hoger",
					color: "#15803d"
				}),
				/* @__PURE__ */ jsx(Metric, {
					label: "Local SEO Foundation",
					value: "100%",
					note: "Boskoop, Zuid-Holland geo-sync",
					color: "#15803d"
				}),
				/* @__PURE__ */ jsx(Metric, {
					label: "Indexeerbare URL's",
					value: indexedPages,
					note: `${inventory.length} pagina's in sitemap`,
					color: "#2563eb"
				})
			]
		}),
		/* @__PURE__ */ jsx("div", {
			style: {
				display: "flex",
				gap: "6px",
				padding: "5px",
				background: "#e9eaec",
				width: "fit-content",
				borderRadius: "10px",
				marginBottom: "18px"
			},
			children: [
				["reports", "📊 SEO Rapport & Audit"],
				["pages", "⚙️ Pagina optimalisatie"],
				["global", "🌐 Globale SEO & Tools"]
			].map(([value, label]) => /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: () => setTab(value),
				style: {
					border: 0,
					borderRadius: "7px",
					padding: "10px 18px",
					cursor: "pointer",
					background: tab === value ? "#fff" : "transparent",
					color: tab === value ? "#222" : "#7a7a7a",
					boxShadow: tab === value ? "0 1px 4px rgba(0,0,0,.08)" : "none",
					fontSize: "12px",
					fontWeight: 850
				},
				children: label
			}, value))
		}),
		tab === "reports" && /* @__PURE__ */ jsxs("div", {
			style: {
				display: "grid",
				gap: "22px"
			},
			children: [
				/* @__PURE__ */ jsxs("div", {
					style: {
						display: "grid",
						gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
						gap: "16px"
					},
					children: [
						/* @__PURE__ */ jsxs("div", {
							style: {
								...CARD,
								padding: "20px",
								borderLeft: "4px solid #16a34a"
							},
							children: [/* @__PURE__ */ jsxs("div", {
								style: {
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									marginBottom: "10px"
								},
								children: [/* @__PURE__ */ jsx("span", {
									style: {
										fontSize: "12px",
										fontWeight: 900,
										textTransform: "uppercase",
										color: "#16a34a"
									},
									children: "✅ SSG Pre-rendering"
								}), /* @__PURE__ */ jsx("span", {
									style: {
										fontSize: "11px",
										background: "#dcfce7",
										color: "#15803d",
										padding: "2px 8px",
										borderRadius: "10px",
										fontWeight: 800
									},
									children: "Actief"
								})]
							}), /* @__PURE__ */ jsx("p", {
								style: {
									margin: 0,
									fontSize: "12.5px",
									color: "#555",
									lineHeight: 1.5
								},
								children: "Elke openbare pagina wordt vooraf gegenereerd als statische HTML. Googlebot ontvangt direct 100% Nederlandse content zonder wachttijd."
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							style: {
								...CARD,
								padding: "20px",
								borderLeft: "4px solid #16a34a"
							},
							children: [/* @__PURE__ */ jsxs("div", {
								style: {
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									marginBottom: "10px"
								},
								children: [/* @__PURE__ */ jsx("span", {
									style: {
										fontSize: "12px",
										fontWeight: 900,
										textTransform: "uppercase",
										color: "#16a34a"
									},
									children: "✅ Nederland Local Geo-SEO"
								}), /* @__PURE__ */ jsx("span", {
									style: {
										fontSize: "11px",
										background: "#dcfce7",
										color: "#15803d",
										padding: "2px 8px",
										borderRadius: "10px",
										fontWeight: 800
									},
									children: "NL-ZH Sync"
								})]
							}), /* @__PURE__ */ jsx("p", {
								style: {
									margin: 0,
									fontSize: "12.5px",
									color: "#555",
									lineHeight: 1.5
								},
								children: "Geo-coördinaten (52.0766; 4.6592) en LocalBusiness Schema zijn gekoppeld aan Rijneveld 83a, Boskoop en Google Bedrijfsprofiel."
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							style: {
								...CARD,
								padding: "20px",
								borderLeft: "4px solid #16a34a"
							},
							children: [/* @__PURE__ */ jsxs("div", {
								style: {
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									marginBottom: "10px"
								},
								children: [/* @__PURE__ */ jsx("span", {
									style: {
										fontSize: "12px",
										fontWeight: 900,
										textTransform: "uppercase",
										color: "#16a34a"
									},
									children: "✅ Schema.org Structured Data"
								}), /* @__PURE__ */ jsx("span", {
									style: {
										fontSize: "11px",
										background: "#dcfce7",
										color: "#15803d",
										padding: "2px 8px",
										borderRadius: "10px",
										fontWeight: 800
									},
									children: "JSON-LD"
								})]
							}), /* @__PURE__ */ jsx("p", {
								style: {
									margin: 0,
									fontSize: "12.5px",
									color: "#555",
									lineHeight: 1.5
								},
								children: "LocalBusiness, ConstructionBusiness, Service, Article, FAQPage en BreadcrumbList schemas zijn live actief voor rich search snippets."
							})]
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					style: {
						...CARD,
						padding: "24px"
					},
					children: [/* @__PURE__ */ jsxs("div", {
						style: {
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center",
							marginBottom: "18px",
							flexWrap: "wrap",
							gap: "12px"
						},
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
							style: {
								margin: "0 0 4px",
								fontSize: "16px",
								color: "#1c1c1c",
								fontFamily: "var(--fw-dashboard-heading-font)",
								textTransform: "uppercase"
							},
							children: "🎯 Doel Zoekwoorden & Lokale Ranking Matrix"
						}), /* @__PURE__ */ jsx("p", {
							style: {
								margin: 0,
								color: "#888",
								fontSize: "12px"
							},
							children: "Overzicht van de belangrijkste Nederlandse commerciële zoektermen per pagina."
						})] }), /* @__PURE__ */ jsx("a", {
							href: "https://search.google.com/search-console",
							target: "_blank",
							rel: "noreferrer",
							style: {
								padding: "8px 16px",
								background: "#1c1c1c",
								color: "#fff",
								textDecoration: "none",
								borderRadius: "6px",
								fontSize: "11.5px",
								fontWeight: 800,
								fontFamily: "var(--fw-dashboard-heading-font)",
								textTransform: "uppercase"
							},
							children: "Google Search Console Openen ↗"
						})]
					}), /* @__PURE__ */ jsx("div", {
						style: { overflowX: "auto" },
						children: /* @__PURE__ */ jsxs("table", {
							style: {
								width: "100%",
								borderCollapse: "collapse",
								textAlign: "left",
								fontSize: "12.5px"
							},
							children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
								style: {
									background: "#f8f9fa",
									borderBottom: "2px solid #e9ecef"
								},
								children: [
									/* @__PURE__ */ jsx("th", {
										style: {
											padding: "12px 16px",
											color: "#555",
											fontWeight: 800
										},
										children: "Zoekterm (Keyword)"
									}),
									/* @__PURE__ */ jsx("th", {
										style: {
											padding: "12px 16px",
											color: "#555",
											fontWeight: 800
										},
										children: "Doelpagina"
									}),
									/* @__PURE__ */ jsx("th", {
										style: {
											padding: "12px 16px",
											color: "#555",
											fontWeight: 800
										},
										children: "Intentie"
									}),
									/* @__PURE__ */ jsx("th", {
										style: {
											padding: "12px 16px",
											color: "#555",
											fontWeight: 800
										},
										children: "Doelregio"
									}),
									/* @__PURE__ */ jsx("th", {
										style: {
											padding: "12px 16px",
											color: "#555",
											fontWeight: 800
										},
										children: "Status"
									})
								]
							}) }), /* @__PURE__ */ jsx("tbody", { children: [
								{
									kw: "Staalbouw Boskoop",
									url: "/",
									intent: "Commercieel / Lokaal",
									region: "Boskoop & Regio",
									status: "Geoptimaliseerd"
								},
								{
									kw: "Metaalbewerking Zuid-Holland",
									url: "/",
									intent: "Commercieel B2B",
									region: "Zuid-Holland",
									status: "Geoptimaliseerd"
								},
								{
									kw: "Maatwerk staalconstructies",
									url: "/diensten",
									intent: "Commercieel B2B",
									region: "Nederland",
									status: "Geoptimaliseerd"
								},
								{
									kw: "Engineering metaalconstructie",
									url: "/diensten/engineering",
									intent: "Technisch B2B",
									region: "Nederland",
									status: "Geoptimaliseerd"
								},
								{
									kw: "Gecertificeerd lassen EN-1090",
									url: "/diensten/productie",
									intent: "Commercieel / Kwaliteit",
									region: "Nederland",
									status: "Geoptimaliseerd"
								},
								{
									kw: "Staal poedercoaten & verzinken",
									url: "/diensten/coating",
									intent: "Conservering B2B",
									region: "Zuid-Holland",
									status: "Geoptimaliseerd"
								},
								{
									kw: "Montage staalconstructie op locatie",
									url: "/diensten/montage",
									intent: "VCA Montage",
									region: "Zuid-Holland / Randstad",
									status: "Geoptimaliseerd"
								},
								{
									kw: "RVS hekwerk op maat",
									url: "/projecten",
									intent: "Maatwerk Case",
									region: "Amsterdam / Randstad",
									status: "Geoptimaliseerd"
								}
							].map((row, idx) => /* @__PURE__ */ jsxs("tr", {
								style: { borderBottom: "1px solid #f1f3f5" },
								children: [
									/* @__PURE__ */ jsx("td", {
										style: {
											padding: "12px 16px",
											fontWeight: 700,
											color: "#1c1c1c"
										},
										children: row.kw
									}),
									/* @__PURE__ */ jsx("td", {
										style: { padding: "12px 16px" },
										children: /* @__PURE__ */ jsx("a", {
											href: row.url,
											target: "_blank",
											rel: "noreferrer",
											style: {
												color: "#0066cc",
												textDecoration: "none"
											},
											children: row.url
										})
									}),
									/* @__PURE__ */ jsx("td", {
										style: {
											padding: "12px 16px",
											color: "#666"
										},
										children: row.intent
									}),
									/* @__PURE__ */ jsx("td", {
										style: {
											padding: "12px 16px",
											color: "#666"
										},
										children: row.region
									}),
									/* @__PURE__ */ jsx("td", {
										style: { padding: "12px 16px" },
										children: /* @__PURE__ */ jsxs("span", {
											style: {
												background: "#dcfce7",
												color: "#15803d",
												padding: "3px 8px",
												borderRadius: "12px",
												fontSize: "11px",
												fontWeight: 800
											},
											children: ["✓ ", row.status]
										})
									})
								]
							}, idx)) })]
						})
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					style: {
						...CARD,
						padding: "24px",
						background: "#FAFBF8",
						border: "1px solid #E2E8D5"
					},
					children: [/* @__PURE__ */ jsx("h3", {
						style: {
							margin: "0 0 12px 0",
							fontSize: "15px",
							color: "#1c1c1c",
							fontFamily: "var(--fw-dashboard-heading-font)",
							textTransform: "uppercase"
						},
						children: "⚡ Actielijst voor Google Search Console & Lokale Zichtbaarheid"
					}), /* @__PURE__ */ jsx("div", {
						style: {
							display: "grid",
							gap: "12px"
						},
						children: [
							{
								title: "1. Upload de nieuwste build naar de server",
								desc: "Zorg dat de nieuwste 'dist' map met alle vooraf gegenereerde HTML-bestanden op ferro.works staat.",
								done: true
							},
							{
								title: "2. Google Search Console: Valideer Opgeloste Problemen",
								desc: "Klik in Search Console op 'Validate Fix' bij eventuele eerdere foutmeldingen.",
								done: false,
								linkText: "Naar Search Console",
								link: "https://search.google.com/search-console"
							},
							{
								title: "3. Inspecteer en vraag indexatie aan voor de homepage",
								desc: "Voer 'https://ferro.works/' in bij URL-inspectie in GSC en klik op 'Request Indexing'.",
								done: false,
								linkText: "URL Inspecteren",
								link: "https://search.google.com/search-console/inspect?resource_id=https%3A%2F%2Fferro.works%2F"
							},
							{
								title: "4. Google Bedrijfsprofiel synchronisatie",
								desc: "Controleer of de website-knop op uw Google Maps bedrijfsprofiel exact verwijst naar https://ferro.works/.",
								done: false,
								linkText: "Google Bedrijfsprofiel",
								link: "https://business.google.com/"
							}
						].map((step, idx) => /* @__PURE__ */ jsxs("div", {
							style: {
								display: "flex",
								justifyContent: "space-between",
								alignItems: "center",
								background: "#fff",
								padding: "14px 18px",
								borderRadius: "8px",
								border: "1px solid #EAEAEA",
								flexWrap: "wrap",
								gap: "10px"
							},
							children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("strong", {
								style: {
									display: "block",
									color: "#222",
									fontSize: "13px"
								},
								children: step.title
							}), /* @__PURE__ */ jsx("span", {
								style: {
									color: "#777",
									fontSize: "11.5px"
								},
								children: step.desc
							})] }), step.link ? /* @__PURE__ */ jsxs("a", {
								href: step.link,
								target: "_blank",
								rel: "noreferrer",
								style: {
									padding: "6px 14px",
									background: "#E31B23",
									color: "#fff",
									textDecoration: "none",
									borderRadius: "4px",
									fontSize: "11px",
									fontWeight: 800
								},
								children: [step.linkText, " →"]
							}) : /* @__PURE__ */ jsx("span", {
								style: {
									color: "#16a34a",
									fontWeight: 800,
									fontSize: "12px"
								},
								children: "✓ Voltooid"
							})]
						}, idx))
					})]
				})
			]
		}),
		tab === "pages" && selected && record && analysis ? /* @__PURE__ */ jsxs("div", {
			className: "seo-workspace",
			children: [/* @__PURE__ */ jsxs("aside", {
				style: {
					...CARD,
					overflow: "hidden",
					alignSelf: "start"
				},
				children: [/* @__PURE__ */ jsxs("div", {
					style: {
						padding: "16px",
						borderBottom: "1px solid #eee",
						display: "grid",
						gap: "10px"
					},
					children: [/* @__PURE__ */ jsx("input", {
						value: search,
						onChange: (event) => setSearch(event.target.value),
						placeholder: "Zoek pagina of URL...",
						style: INPUT
					}), /* @__PURE__ */ jsx("select", {
						value: groupFilter,
						onChange: (event) => setGroupFilter(event.target.value),
						style: INPUT,
						children: groups.map((group) => /* @__PURE__ */ jsx("option", {
							value: group,
							children: group
						}, group))
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "seo-page-list",
					children: visibleItems.map((item) => {
						const itemAnalysis = analyze(item, resolveRecord(item, draft.pages, draft.global, cms.websiteSettings || {}));
						const color = itemAnalysis.score >= 80 ? "#16a34a" : itemAnalysis.score >= 55 ? "#d97706" : "#dc2626";
						return /* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => setSelectedPath(item.path),
							style: {
								width: "100%",
								border: 0,
								borderBottom: "1px solid #f0f0f0",
								padding: "15px 16px",
								textAlign: "left",
								cursor: "pointer",
								background: selected.path === item.path ? "#f8fae9" : "#fff",
								display: "grid",
								gridTemplateColumns: "1fr auto",
								gap: "10px",
								alignItems: "center"
							},
							children: [/* @__PURE__ */ jsxs("span", {
								style: { minWidth: 0 },
								children: [
									/* @__PURE__ */ jsxs("span", {
										style: {
											display: "flex",
											gap: "6px",
											alignItems: "center",
											marginBottom: "5px"
										},
										children: [/* @__PURE__ */ jsx("span", {
											style: {
												fontSize: "10px",
												color: "#898989",
												background: "#f1f1f1",
												borderRadius: "4px",
												padding: "2px 5px"
											},
											children: item.locale
										}), /* @__PURE__ */ jsx("span", {
											style: {
												fontSize: "10px",
												color: "#999"
											},
											children: item.group
										})]
									}),
									/* @__PURE__ */ jsx("strong", {
										style: {
											display: "block",
											color: "#333",
											fontSize: "12px",
											whiteSpace: "nowrap",
											overflow: "hidden",
											textOverflow: "ellipsis"
										},
										children: item.name
									}),
									/* @__PURE__ */ jsx("span", {
										style: {
											display: "block",
											color: "#999",
											fontSize: "10px",
											marginTop: "4px",
											whiteSpace: "nowrap",
											overflow: "hidden",
											textOverflow: "ellipsis"
										},
										children: item.path
									})
								]
							}), /* @__PURE__ */ jsx("span", {
								style: {
									color,
									background: `${color}12`,
									border: `1px solid ${color}28`,
									minWidth: "38px",
									padding: "6px",
									borderRadius: "999px",
									fontSize: "11px",
									fontWeight: 900,
									textAlign: "center"
								},
								children: itemAnalysis.score
							})]
						}, item.id);
					})
				})]
			}), /* @__PURE__ */ jsxs("main", {
				style: {
					display: "grid",
					gap: "18px",
					minWidth: 0
				},
				children: [/* @__PURE__ */ jsx("div", {
					style: {
						...CARD,
						padding: "22px"
					},
					children: /* @__PURE__ */ jsxs("div", {
						className: "seo-title-row",
						children: [/* @__PURE__ */ jsxs("div", {
							style: { minWidth: 0 },
							children: [
								/* @__PURE__ */ jsxs("div", {
									style: {
										display: "flex",
										gap: "8px",
										alignItems: "center",
										flexWrap: "wrap",
										marginBottom: "5px"
									},
									children: [/* @__PURE__ */ jsxs("span", {
										style: {
											color: "#777",
											fontSize: "11px",
											fontWeight: 800,
											textTransform: "uppercase"
										},
										children: [
											selected.group,
											" · ",
											selected.locale
										]
									}), !record.robotsIndex ? /* @__PURE__ */ jsx("span", {
										style: {
											color: "#b91c1c",
											background: "#fef2f2",
											borderRadius: "999px",
											padding: "3px 8px",
											fontSize: "10px",
											fontWeight: 800
										},
										children: "NOINDEX"
									}) : null]
								}),
								/* @__PURE__ */ jsx("h3", {
									style: {
										color: "#222",
										margin: "0 0 5px",
										fontSize: "20px"
									},
									children: selected.name
								}),
								/* @__PURE__ */ jsxs("a", {
									href: selected.path,
									target: "_blank",
									rel: "noreferrer",
									style: {
										color: "#648000",
										fontSize: "12px",
										textDecoration: "none"
									},
									children: [
										siteOrigin,
										selected.path,
										" ↗"
									]
								})
							]
						}), /* @__PURE__ */ jsx(ScoreRing, {
							score: analysis.score,
							size: 66
						})]
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "seo-editor-grid",
					children: [/* @__PURE__ */ jsxs("section", {
						style: {
							display: "grid",
							gap: "18px",
							minWidth: 0
						},
						children: [
							/* @__PURE__ */ jsxs("div", {
								style: {
									...CARD,
									padding: "22px",
									display: "grid",
									gap: "17px"
								},
								children: [
									/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
										style: {
											margin: "0 0 4px",
											fontSize: "14px",
											color: "#252525"
										},
										children: "Zoekresultaat"
									}), /* @__PURE__ */ jsx("p", {
										style: {
											margin: 0,
											color: "#999",
											fontSize: "11px"
										},
										children: "Bepaal hoe deze pagina in Google wordt weergegeven."
									})] }),
									/* @__PURE__ */ jsx(Field, {
										label: "Focus keyword",
										value: record.focusKeyword,
										onChange: (value) => updateRecord("focusKeyword", value),
										placeholder: "bijv. metaalconstructie op maat",
										help: "Gebruik één duidelijke zoekterm die past bij de intentie van deze pagina."
									}),
									/* @__PURE__ */ jsx(Field, {
										label: "SEO title",
										value: record.metaTitle,
										onChange: (value) => updateRecord("metaTitle", value),
										suffix: `${analysis.titleLength}/60`
									}),
									/* @__PURE__ */ jsx(Field, {
										label: "Meta description",
										value: record.metaDescription,
										onChange: (value) => updateRecord("metaDescription", value),
										multiline: true,
										rows: 4,
										help: `${analysis.descriptionLength}/160 tekens · Streef naar 120–160 tekens.`
									}),
									/* @__PURE__ */ jsxs("div", {
										style: {
											border: "1px solid #e5e7eb",
											borderRadius: "10px",
											padding: "17px",
											background: "#fff"
										},
										children: [
											/* @__PURE__ */ jsx("div", {
												style: {
													fontSize: "11px",
													color: "#777",
													marginBottom: "6px",
													whiteSpace: "nowrap",
													overflow: "hidden",
													textOverflow: "ellipsis"
												},
												children: canonical
											}),
											/* @__PURE__ */ jsx("div", {
												style: {
													fontFamily: "Arial, sans-serif",
													fontSize: "20px",
													lineHeight: 1.25,
													color: "#1a0dab",
													marginBottom: "7px"
												},
												children: record.metaTitle || selected.name
											}),
											/* @__PURE__ */ jsx("div", {
												style: {
													fontFamily: "Arial, sans-serif",
													color: "#4d5156",
													fontSize: "13px",
													lineHeight: 1.45
												},
												children: record.metaDescription || "Voeg een meta description toe om hier een aantrekkelijke omschrijving te tonen."
											})
										]
									})
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								style: {
									...CARD,
									padding: "22px",
									display: "grid",
									gap: "17px"
								},
								children: [
									/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
										style: {
											margin: "0 0 4px",
											fontSize: "14px",
											color: "#252525"
										},
										children: "Social media"
									}), /* @__PURE__ */ jsx("p", {
										style: {
											margin: 0,
											color: "#999",
											fontSize: "11px"
										},
										children: "Eigen Open Graph-tekst is optioneel; leeg gebruikt automatisch de SEO-tekst."
									})] }),
									/* @__PURE__ */ jsx(ImagePicker, {
										label: "Social share image",
										value: record.ogImage,
										onChange: (value) => updateRecord("ogImage", value)
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "seo-two-columns",
										children: [/* @__PURE__ */ jsx(Field, {
											label: "Social title",
											value: record.ogTitle,
											onChange: (value) => updateRecord("ogTitle", value),
											placeholder: record.metaTitle
										}), /* @__PURE__ */ jsx(Field, {
											label: "Social description",
											value: record.ogDescription,
											onChange: (value) => updateRecord("ogDescription", value),
											placeholder: record.metaDescription
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										style: {
											border: "1px solid #d8dde3",
											borderRadius: "10px",
											overflow: "hidden",
											background: "#f0f2f5"
										},
										children: [/* @__PURE__ */ jsx("div", {
											style: {
												aspectRatio: "1.91 / 1",
												maxHeight: "260px",
												background: "#dfe3e8",
												display: "grid",
												placeItems: "center",
												overflow: "hidden"
											},
											children: record.ogImage ? /* @__PURE__ */ jsx("img", {
												src: resolveMediaUrl(record.ogImage),
												alt: "Open Graph preview",
												style: {
													width: "100%",
													height: "100%",
													objectFit: "cover"
												}
											}) : /* @__PURE__ */ jsx("span", {
												style: {
													color: "#8a929a",
													fontSize: "12px"
												},
												children: "Geen social image ingesteld"
											})
										}), /* @__PURE__ */ jsxs("div", {
											style: {
												padding: "13px 15px",
												background: "#fff"
											},
											children: [
												/* @__PURE__ */ jsx("div", {
													style: {
														color: "#777",
														textTransform: "uppercase",
														fontSize: "10px",
														marginBottom: "5px"
													},
													children: new URL(siteOrigin).hostname
												}),
												/* @__PURE__ */ jsx("div", {
													style: {
														color: "#1d2129",
														fontWeight: 800,
														fontSize: "14px",
														marginBottom: "4px"
													},
													children: socialTitle || selected.name
												}),
												/* @__PURE__ */ jsx("div", {
													style: {
														color: "#606770",
														fontSize: "12px",
														lineHeight: 1.4
													},
													children: socialDescription
												})
											]
										})]
									})
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								style: {
									...CARD,
									padding: "22px",
									display: "grid",
									gap: "17px"
								},
								children: [
									/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
										style: {
											margin: "0 0 4px",
											fontSize: "14px",
											color: "#252525"
										},
										children: "Geavanceerd"
									}), /* @__PURE__ */ jsx("p", {
										style: {
											margin: 0,
											color: "#999",
											fontSize: "11px"
										},
										children: "Canonical, robots, schema en sitemap controls."
									})] }),
									/* @__PURE__ */ jsx(Field, {
										label: "Canonical URL",
										value: record.canonicalUrl,
										onChange: (value) => updateRecord("canonicalUrl", value),
										placeholder: `${siteOrigin}${selected.path}`,
										help: "Laat leeg om de huidige pagina-URL te gebruiken."
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "seo-two-columns",
										children: [/* @__PURE__ */ jsx(Select, {
											label: "Schema type",
											value: record.schemaType,
											onChange: (value) => updateRecord("schemaType", value),
											options: [
												{
													value: "WebPage",
													label: "WebPage"
												},
												{
													value: "AboutPage",
													label: "AboutPage"
												},
												{
													value: "ContactPage",
													label: "ContactPage"
												},
												{
													value: "Service",
													label: "Service"
												},
												{
													value: "Article",
													label: "Article"
												},
												{
													value: "FAQPage",
													label: "FAQPage"
												},
												{
													value: "None",
													label: "Geen schema"
												}
											]
										}), /* @__PURE__ */ jsx(Select, {
											label: "Sitemap frequentie",
											value: record.sitemapChangefreq || draft.global.defaultChangefreq,
											onChange: (value) => updateRecord("sitemapChangefreq", value),
											options: [
												{
													value: "always",
													label: "Altijd"
												},
												{
													value: "daily",
													label: "Dagelijks"
												},
												{
													value: "weekly",
													label: "Wekelijks"
												},
												{
													value: "monthly",
													label: "Maandelijks"
												},
												{
													value: "yearly",
													label: "Jaarlijks"
												},
												{
													value: "never",
													label: "Nooit"
												}
											]
										})]
									}),
									/* @__PURE__ */ jsx(Select, {
										label: "Sitemap prioriteit",
										value: record.sitemapPriority || draft.global.defaultPriority,
										onChange: (value) => updateRecord("sitemapPriority", value),
										options: [
											"1.0",
											"0.9",
											"0.8",
											"0.7",
											"0.6",
											"0.5",
											"0.4",
											"0.3",
											"0.2",
											"0.1"
										].map((value) => ({
											value,
											label: value
										}))
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "seo-two-columns",
										style: {
											padding: "15px",
											background: "#f8f8f8",
											borderRadius: "9px"
										},
										children: [/* @__PURE__ */ jsx(Toggle, {
											label: "Indexeren",
											description: "Google mag deze pagina opnemen.",
											checked: record.robotsIndex,
											onChange: (value) => updateRecord("robotsIndex", value)
										}), /* @__PURE__ */ jsx(Toggle, {
											label: "Links volgen",
											description: "Crawlers mogen links op deze pagina volgen.",
											checked: record.robotsFollow,
											onChange: (value) => updateRecord("robotsFollow", value)
										})]
									})
								]
							})
						]
					}), /* @__PURE__ */ jsxs("aside", {
						style: {
							display: "grid",
							gap: "18px",
							alignContent: "start"
						},
						children: [/* @__PURE__ */ jsxs("div", {
							style: {
								...CARD,
								padding: "20px"
							},
							children: [/* @__PURE__ */ jsxs("div", {
								style: {
									display: "flex",
									alignItems: "center",
									gap: "12px",
									marginBottom: "18px"
								},
								children: [/* @__PURE__ */ jsx(ScoreRing, { score: analysis.score }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
									style: {
										margin: "0 0 3px",
										fontSize: "14px",
										color: "#222"
									},
									children: "SEO analyse"
								}), /* @__PURE__ */ jsxs("p", {
									style: {
										margin: 0,
										color: "#999",
										fontSize: "11px"
									},
									children: [
										analysis.checks.filter((item) => item.pass).length,
										" van ",
										analysis.checks.length,
										" checks behaald"
									]
								})] })]
							}), /* @__PURE__ */ jsx("div", {
								style: {
									display: "grid",
									gap: "10px"
								},
								children: analysis.checks.map((check) => /* @__PURE__ */ jsxs("div", {
									style: {
										display: "grid",
										gridTemplateColumns: "18px 1fr",
										gap: "8px",
										alignItems: "start"
									},
									children: [/* @__PURE__ */ jsx("span", {
										style: {
											width: "17px",
											height: "17px",
											display: "grid",
											placeItems: "center",
											borderRadius: "50%",
											background: check.pass ? "#dcfce7" : "#fee2e2",
											color: check.pass ? "#15803d" : "#b91c1c",
											fontSize: "10px",
											fontWeight: 900
										},
										children: check.pass ? "✓" : "!"
									}), /* @__PURE__ */ jsx("span", {
										style: {
											color: check.pass ? "#4c4c4c" : "#7c2d2d",
											fontSize: "11px",
											lineHeight: 1.45
										},
										children: check.label
									})]
								}, check.label))
							})]
						}), /* @__PURE__ */ jsxs("div", {
							style: {
								...CARD,
								padding: "20px"
							},
							children: [/* @__PURE__ */ jsx("h3", {
								style: {
									margin: "0 0 14px",
									fontSize: "13px",
									color: "#222"
								},
								children: "Contentgegevens"
							}), [
								["Woorden", analysis.contentWords],
								["Title", `${analysis.titleLength} tekens`],
								["Description", `${analysis.descriptionLength} tekens`],
								["Schema", record.schemaType]
							].map(([label, value]) => /* @__PURE__ */ jsxs("div", {
								style: {
									display: "flex",
									justifyContent: "space-between",
									gap: "12px",
									padding: "9px 0",
									borderBottom: "1px solid #f1f1f1",
									fontSize: "11px"
								},
								children: [/* @__PURE__ */ jsx("span", {
									style: { color: "#999" },
									children: label
								}), /* @__PURE__ */ jsx("strong", {
									style: { color: "#444" },
									children: value
								})]
							}, label))]
						})]
					})]
				})]
			})]
		}) : null,
		tab === "global" ? /* @__PURE__ */ jsxs("div", {
			className: "seo-global-grid",
			children: [/* @__PURE__ */ jsxs("section", {
				style: {
					display: "grid",
					gap: "18px"
				},
				children: [
					/* @__PURE__ */ jsxs("div", {
						style: {
							...CARD,
							padding: "22px",
							display: "grid",
							gap: "17px"
						},
						children: [
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
								style: {
									margin: "0 0 4px",
									fontSize: "14px",
									color: "#222"
								},
								children: "Site-identiteit & social defaults"
							}), /* @__PURE__ */ jsx("p", {
								style: {
									margin: 0,
									color: "#999",
									fontSize: "11px"
								},
								children: "Standaardwaarden voor pagina's zonder eigen social instellingen."
							})] }),
							/* @__PURE__ */ jsxs("div", {
								className: "seo-two-columns",
								children: [/* @__PURE__ */ jsx(Field, {
									label: "Organisatienaam",
									value: draft.global.organizationName || cms.site?.naam,
									onChange: (value) => updateGlobal("organizationName", value)
								}), /* @__PURE__ */ jsx(Select, {
									label: "Organisatietype",
									value: draft.global.organizationType,
									onChange: (value) => updateGlobal("organizationType", value),
									options: [
										{
											value: "LocalBusiness",
											label: "LocalBusiness (Aanbevolen voor Nederland)"
										},
										{
											value: "Organization",
											label: "Organization"
										},
										{
											value: "ProfessionalService",
											label: "ProfessionalService"
										},
										{
											value: "Corporation",
											label: "Corporation"
										}
									]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "seo-two-columns",
								children: [/* @__PURE__ */ jsx(Field, {
									label: "Title separator",
									value: draft.global.titleSeparator,
									onChange: (value) => updateGlobal("titleSeparator", value),
									placeholder: "|"
								}), /* @__PURE__ */ jsx(Field, {
									label: "X / Twitter username",
									value: draft.global.twitterUsername,
									onChange: (value) => updateGlobal("twitterUsername", value),
									placeholder: "@ferroworks"
								})]
							}),
							/* @__PURE__ */ jsx(ImagePicker, {
								label: "Standaard social image",
								value: draft.global.defaultOgImage,
								onChange: (value) => updateGlobal("defaultOgImage", value)
							}),
							/* @__PURE__ */ jsx(ImagePicker, {
								label: "Organization logo",
								value: draft.global.organizationLogo,
								onChange: (value) => updateGlobal("organizationLogo", value)
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						style: {
							...CARD,
							padding: "22px",
							display: "grid",
							gap: "17px"
						},
						children: [
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
								style: {
									margin: "0 0 4px",
									fontSize: "14px",
									color: "#222"
								},
								children: "Webmaster verificatie"
							}), /* @__PURE__ */ jsx("p", {
								style: {
									margin: 0,
									color: "#999",
									fontSize: "11px"
								},
								children: "Plak alleen de verification content-code, niet de volledige meta tag."
							})] }),
							/* @__PURE__ */ jsx(Field, {
								label: "Google Search Console",
								value: draft.global.googleVerification,
								onChange: (value) => updateGlobal("googleVerification", value),
								placeholder: "verification code"
							}),
							/* @__PURE__ */ jsx(Field, {
								label: "Bing Webmaster Tools",
								value: draft.global.bingVerification,
								onChange: (value) => updateGlobal("bingVerification", value),
								placeholder: "verification code"
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						style: {
							...CARD,
							padding: "22px",
							display: "grid",
							gap: "17px"
						},
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
							style: {
								margin: "0 0 4px",
								fontSize: "14px",
								color: "#222"
							},
							children: "robots.txt editor"
						}), /* @__PURE__ */ jsxs("p", {
							style: {
								margin: 0,
								color: "#999",
								fontSize: "11px"
							},
							children: [
								"Gebruik ",
								/* @__PURE__ */ jsx("code", { children: "{{siteUrl}}" }),
								" zodat het domein automatisch correct wordt ingevuld."
							]
						})] }), /* @__PURE__ */ jsx(Field, {
							label: "Robots configuratie",
							value: robotsText,
							onChange: setRobotsText,
							multiline: true,
							rows: 9
						})]
					})
				]
			}), /* @__PURE__ */ jsxs("aside", {
				style: {
					display: "grid",
					gap: "18px",
					alignContent: "start"
				},
				children: [/* @__PURE__ */ jsxs("div", {
					style: {
						...CARD,
						padding: "20px"
					},
					children: [/* @__PURE__ */ jsx("h3", {
						style: {
							margin: "0 0 14px",
							color: "#222",
							fontSize: "13px"
						},
						children: "Technische SEO tools"
					}), [
						{
							label: "XML Sitemap",
							text: "Bekijk alle indexeerbare URL's",
							href: "/sitemap.xml"
						},
						{
							label: "robots.txt",
							text: "Controleer crawler-instructies",
							href: "/robots.txt"
						},
						{
							label: "Google Rich Results Test",
							text: "Test structured data extern",
							href: `https://search.google.com/test/rich-results?url=${encodeURIComponent(siteOrigin)}`
						},
						{
							label: "PageSpeed Insights",
							text: "Controleer performance extern",
							href: `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(siteOrigin)}`
						}
					].map((tool) => /* @__PURE__ */ jsxs("a", {
						href: tool.href,
						target: "_blank",
						rel: "noreferrer",
						style: {
							display: "block",
							padding: "13px 0",
							borderBottom: "1px solid #eee",
							textDecoration: "none"
						},
						children: [/* @__PURE__ */ jsxs("strong", {
							style: {
								display: "block",
								color: "#333",
								fontSize: "12px"
							},
							children: [tool.label, " ↗"]
						}), /* @__PURE__ */ jsx("span", {
							style: {
								display: "block",
								color: "#999",
								fontSize: "10px",
								marginTop: "3px"
							},
							children: tool.text
						})]
					}, tool.label))]
				}), /* @__PURE__ */ jsxs("div", {
					style: {
						...CARD,
						padding: "20px",
						background: "#202222",
						borderColor: "#202222"
					},
					children: [
						/* @__PURE__ */ jsx("div", {
							style: {
								color: "var(--fw-dashboard-primary)",
								fontSize: "11px",
								textTransform: "uppercase",
								fontWeight: 900,
								marginBottom: "10px"
							},
							children: "SEO status"
						}),
						/* @__PURE__ */ jsxs("div", {
							style: {
								color: "#fff",
								fontSize: "28px",
								fontWeight: 900,
								marginBottom: "7px"
							},
							children: [averageScore, "/100"]
						}),
						/* @__PURE__ */ jsx("p", {
							style: {
								color: "#aaa",
								fontSize: "11px",
								lineHeight: 1.55,
								margin: "0 0 16px"
							},
							children: "Pre-rendering en Local Dutch SEO Foundation zijn 100% actief op alle pagina's."
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setTab("pages"),
							style: {
								width: "100%",
								border: 0,
								borderRadius: "7px",
								padding: "11px",
								background: "var(--fw-dashboard-primary)",
								color: "#1c1c1c",
								fontWeight: 900,
								cursor: "pointer"
							},
							children: "Pagina's bewerken"
						})
					]
				})]
			})]
		}) : null
	] });
}
//#endregion
//#region src/pages/HomepageContentEditor.jsx
function HomepageContentEditor({ page = "home" }) {
	const { cms, updateCms, loading } = useCms();
	const [selected, select] = useState(0);
	const [changes, change] = useState({});
	const [message, status] = useState("");
	const [busy, saving] = useState(false);
	const [frame, setFrame] = useState(null);
	const [mobile, setMobile] = useState(false);
	const sectionKey = page === "home" ? "hero" : "overOns";
	const preview = bindReference(page, {
		...cms,
		[sectionKey]: {
			...cms[sectionKey],
			referenceContent: {
				...cms[sectionKey]?.referenceContent,
				...changes
			}
		}
	}, {});
	const tree = bindReference(page, cms, {});
	const sections = tree.children.filter((n) => n?.tag === "section");
	const section = sections[selected];
	const fields = [];
	function visit(node, path) {
		if (!node || typeof node !== "object") return;
		if (node.children?.length && node.children.every((c) => typeof c === "string") && node.children.join("").trim()) fields.push({
			path,
			type: "text",
			value: node.children.join("")
		});
		if (node.richContent) fields.push({
			path,
			type: "richContent",
			value: node.richContent
		});
		if (node.mediaURL || node.attrs?.src) fields.push({
			path,
			type: node.mediaURL ? "mediaURL" : "src",
			value: node.mediaURL || node.attrs.src
		});
		if (node.attrs?.href) fields.push({
			path,
			type: "href",
			value: node.attrs.href
		});
		node.children?.forEach((child, i) => {
			if (typeof child === "string" && node.children.some((part) => typeof part === "object") && child.trim()) fields.push({
				path: `${path}.${i}`,
				type: "text-child",
				value: child
			});
			else visit(child, `${path}.${i}`);
		});
	}
	if (section) visit(section, String(tree.children.indexOf(section)));
	const set = (field, value) => change((prev) => ({
		...prev,
		[`${field.path}:${field.type}`]: value
	}));
	async function save() {
		saving(true);
		status(await updateCms(sectionKey, {
			...cms[sectionKey],
			referenceContent: {
				...cms[sectionKey]?.referenceContent,
				...changes
			}
		}) ? "Opgeslagen. Bekijk de homepage om uw wijzigingen te zien." : "Opslaan mislukt. Probeer opnieuw.");
		saving(false);
	}
	if (loading) return /* @__PURE__ */ jsx("p", { children: "Inhoud laden…" });
	return /* @__PURE__ */ jsxs("div", {
		className: "home-builder",
		children: [
			/* @__PURE__ */ jsxs("h1", { children: [page === "home" ? "Homepage" : "Over ons", " — visuele editor"] }),
			/* @__PURE__ */ jsx("p", { children: "Kies een sectie in de preview. Wijzigingen verschijnen direct; klik op Opslaan om te publiceren." }),
			/* @__PURE__ */ jsx("a", {
				href: page === "home" ? "/" : "/over-ons",
				target: "_blank",
				rel: "noreferrer",
				children: "Pagina bekijken ↗"
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "home-builder-grid",
				children: [
					/* @__PURE__ */ jsx("nav", {
						className: "home-builder-sections",
						children: sections.map((s, i) => /* @__PURE__ */ jsxs("button", {
							"aria-current": selected === i ? "step" : void 0,
							onClick: () => {
								select(i);
								frame?.getElementById(`preview-section-${i}`)?.scrollIntoView({ behavior: "smooth" });
							},
							children: [
								String(i + 1).padStart(2, "0"),
								" \xA0 ",
								page === "home" ? [
									"Hero",
									"Wie we zijn",
									"Uitgelicht project",
									"Diensten",
									"Kwaliteit",
									"Opdrachtgevers",
									"FAQ",
									"Contact"
								][i] || s.section : [
									"Intro",
									"Ons verhaal",
									"Tijdlijn",
									"Ons team",
									"Kernwaarden",
									"Werkgebied",
									"Contact & Michel"
								][i] || s.section
							]
						}, i))
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "home-builder-canvas",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "home-builder-toolbar",
								children: [
									/* @__PURE__ */ jsx("button", {
										"aria-pressed": !mobile,
										onClick: () => setMobile(false),
										children: "▣ Desktop"
									}),
									/* @__PURE__ */ jsx("button", {
										"aria-pressed": mobile,
										onClick: () => setMobile(true),
										children: "▯ Mobile"
									}),
									/* @__PURE__ */ jsx("span", { children: "● LIVE PREVIEW" })
								]
							}),
							/* @__PURE__ */ jsx("iframe", {
								title: "Page live preview",
								style: {
									width: mobile ? 390 : "100%",
									maxWidth: "100%",
									height: "72vh",
									border: 0,
									background: "#fff"
								},
								srcDoc: "<!doctype html><html><head><link href='https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800;900&display=swap' rel='stylesheet'></head><body style='margin:0'></body></html>",
								onLoad: (e) => setFrame(e.currentTarget.contentDocument)
							}),
							frame && createPortal(/* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("style", { children: [reference_styles_default[page], `body{margin:0}.editor-section{position:relative;cursor:pointer}.editor-section:hover{outline:3px solid #f4073b;outline-offset:-3px}.editor-section.selected{outline:3px solid #f4073b;outline-offset:-3px}`] }), /* @__PURE__ */ jsx("div", {
								className: "fw-reference",
								children: preview.children.filter((n) => n?.tag === "section").map((node, i) => /* @__PURE__ */ jsx("div", {
									id: `preview-section-${i}`,
									className: `editor-section ${selected === i ? "selected" : ""}`,
									onClickCapture: (e) => {
										e.preventDefault();
										e.stopPropagation();
										select(i);
									},
									children: /* @__PURE__ */ jsx(ReferenceNode, { node })
								}, i))
							})] }), frame.body)
						]
					}),
					/* @__PURE__ */ jsxs("aside", {
						className: "home-builder-fields",
						children: [
							/* @__PURE__ */ jsx("h2", { children: section?.section }),
							/* @__PURE__ */ jsx("div", {
								style: {
									display: "grid",
									gap: 16,
									maxWidth: 850
								},
								children: fields.map((field) => /* @__PURE__ */ jsxs("label", {
									style: {
										display: "grid",
										gap: 6
									},
									children: [
										field.type === "href" ? "Link" : ["src", "mediaURL"].includes(field.type) ? "Afbeelding URL / upload" : "Tekst",
										/* @__PURE__ */ jsx("textarea", {
											rows: field.type === "text" || field.type === "richContent" ? 3 : 1,
											style: {
												padding: 12,
												border: "1px solid #ccc",
												width: "100%"
											},
											value: changes[`${field.path}:${field.type}`] ?? field.value,
											onChange: (e) => set(field, e.target.value)
										}),
										["src", "mediaURL"].includes(field.type) && /* @__PURE__ */ jsx("input", {
											type: "file",
											accept: "image/*",
											onChange: async (e) => {
												const file = e.target.files?.[0];
												if (!file) return;
												try {
													saving(true);
													set(field, (await api.uploadCmsMedia(file)).publicUrl);
													status("Afbeelding geüpload. Klik op Opslaan.");
												} catch (error) {
													status(error.message);
												} finally {
													saving(false);
												}
											}
										})
									]
								}, `${field.path}:${field.type}`))
							}),
							/* @__PURE__ */ jsx("button", {
								disabled: busy,
								onClick: save,
								style: {
									marginTop: 24,
									padding: "14px 28px",
									background: "#F4073B",
									color: "#fff",
									border: 0
								},
								children: busy ? "Bezig…" : "Opslaan"
							}),
							/* @__PURE__ */ jsx("p", {
								role: "status",
								children: message
							})
						]
					})
				]
			})
		]
	});
}
//#endregion
//#region src/pages/AdminPage.jsx
var AdminPage_exports = /* @__PURE__ */ __exportAll({ default: () => AdminPage });
var DEFAULT_LOCALIZATION_SETTINGS = {
	enabled: false,
	defaultLocale: "nl",
	locales: ["nl", "en"],
	localizedContent: { en: {} }
};
function getLocalizationSettings(websiteSettings = {}) {
	return {
		...DEFAULT_LOCALIZATION_SETTINGS,
		...websiteSettings.localization || {},
		localizedContent: {
			...DEFAULT_LOCALIZATION_SETTINGS.localizedContent,
			...websiteSettings.localization?.localizedContent || {}
		}
	};
}
function mergeWebsiteSettings(websiteSettings = {}) {
	return {
		...websiteSettings,
		theme: {
			...DEFAULT_THEME_SETTINGS,
			...websiteSettings.theme || {}
		},
		localization: getLocalizationSettings(websiteSettings)
	};
}
function getLocalizedSectionValue(cms, locale, sectionKey) {
	if (!cms) return void 0;
	if (locale === "nl") {
		const val = cms[sectionKey];
		return val !== void 0 ? structuredClone(val) : void 0;
	}
	const val = localizeCmsContent({
		...cms,
		websiteSettings: mergeWebsiteSettings(cms.websiteSettings || {})
	}, locale)?.[sectionKey];
	return val !== void 0 ? structuredClone(val) : void 0;
}
function buildLocalizedWebsiteSettings(baseSettings, locale, sectionKey, value) {
	const nextWebsiteSettings = mergeWebsiteSettings(baseSettings || {});
	nextWebsiteSettings.localization = getLocalizationSettings(nextWebsiteSettings);
	nextWebsiteSettings.localization.localizedContent = {
		...nextWebsiteSettings.localization.localizedContent || {},
		[locale]: {
			...nextWebsiteSettings.localization.localizedContent?.[locale] || {},
			[sectionKey]: value
		}
	};
	return nextWebsiteSettings;
}
function LocaleToggle({ enabled, locale, onChange }) {
	return /* @__PURE__ */ jsx("div", {
		style: {
			display: "inline-flex",
			gap: "8px",
			alignItems: "center",
			flexWrap: "wrap"
		},
		children: ["nl", "en"].map((item) => /* @__PURE__ */ jsx("button", {
			type: "button",
			onClick: () => enabled && onChange(item),
			disabled: !enabled,
			style: {
				padding: "9px 14px",
				borderRadius: "999px",
				border: "none",
				background: locale === item ? "#1c1c1c" : "#f2f2f2",
				color: locale === item ? "#fff" : "#666",
				fontFamily: "var(--fw-dashboard-heading-font)",
				fontWeight: 900,
				fontSize: "11px",
				textTransform: "uppercase",
				cursor: enabled ? "pointer" : "not-allowed",
				opacity: enabled ? 1 : .55
			},
			children: item.toUpperCase()
		}, item))
	});
}
function SvgIcon({ d, size = 18, stroke = "currentColor", strokeWidth = 2 }) {
	return /* @__PURE__ */ jsx("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke,
		strokeWidth,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		style: { flexShrink: 0 },
		children: /* @__PURE__ */ jsx("path", { d })
	});
}
function ChevronIcon({ open, size = 14, color = "currentColor" }) {
	return /* @__PURE__ */ jsx("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsx("path", {
			d: open ? "M6 15l6-6 6 6" : "M9 6l6 6-6 6",
			stroke: color,
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
function makeSlug(value, fallback = "item") {
	return (value || fallback).toString().toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
}
function toTagInput(value) {
	return Array.isArray(value) ? value.join(", ") : value || "";
}
function parseTags(value) {
	return String(value || "").split(",").map((item) => item.trim()).filter(Boolean);
}
function baseInputStyle() {
	return {
		width: "100%",
		padding: "10px 14px",
		border: "1.5px solid #e0e0e0",
		borderRadius: "6px",
		fontSize: "14px",
		color: "#333",
		outline: "none",
		boxSizing: "border-box",
		transition: "border-color .15s",
		background: "#fff",
		fontFamily: "var(--fw-dashboard-body-font)"
	};
}
function FieldLabel({ children }) {
	return /* @__PURE__ */ jsx("label", {
		style: {
			display: "block",
			fontSize: "11px",
			fontFamily: "var(--fw-dashboard-heading-font)",
			fontWeight: 900,
			textTransform: "uppercase",
			color: "#999",
			letterSpacing: "0.5px",
			marginBottom: "8px"
		},
		children
	});
}
function FormField({ label, value, onChange, placeholder, multiline, rows = 3, type = "text" }) {
	const shared = baseInputStyle();
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(FieldLabel, { children: label }), multiline ? /* @__PURE__ */ jsx("textarea", {
		value: value || "",
		onChange: (e) => onChange(e.target.value),
		rows,
		placeholder,
		style: {
			...shared,
			resize: "vertical"
		},
		onFocus: (e) => {
			e.target.style.borderColor = "var(--fw-dashboard-primary)";
		},
		onBlur: (e) => {
			e.target.style.borderColor = "#e0e0e0";
		}
	}) : /* @__PURE__ */ jsx("input", {
		type,
		value: value || "",
		onChange: (e) => onChange(e.target.value),
		placeholder,
		style: type === "color" ? {
			...shared,
			padding: "6px",
			height: "44px",
			cursor: "pointer",
			background: "#fff"
		} : shared,
		onFocus: (e) => {
			e.target.style.borderColor = "var(--fw-dashboard-primary)";
		},
		onBlur: (e) => {
			e.target.style.borderColor = "#e0e0e0";
		}
	})] });
}
function SelectField({ label, value, onChange, options }) {
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(FieldLabel, { children: label }), /* @__PURE__ */ jsx("select", {
		value: value || "",
		onChange: (e) => onChange(e.target.value),
		style: baseInputStyle(),
		onFocus: (e) => {
			e.target.style.borderColor = "var(--fw-dashboard-primary)";
		},
		onBlur: (e) => {
			e.target.style.borderColor = "#e0e0e0";
		},
		children: options.map((option) => /* @__PURE__ */ jsx("option", {
			value: option.value,
			children: option.label
		}, option.value))
	})] });
}
function CheckboxField({ label, checked, onChange }) {
	return /* @__PURE__ */ jsxs("label", {
		style: {
			display: "flex",
			alignItems: "center",
			gap: "10px",
			fontSize: "14px",
			color: "#444",
			cursor: "pointer"
		},
		children: [/* @__PURE__ */ jsx("input", {
			type: "checkbox",
			checked: Boolean(checked),
			onChange: (e) => onChange(e.target.checked)
		}), /* @__PURE__ */ jsx("span", { children: label })]
	});
}
function Card({ children, style = {} }) {
	return /* @__PURE__ */ jsx("div", {
		style: {
			background: "#fff",
			borderRadius: "8px",
			boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
			overflow: "hidden",
			...style
		},
		children
	});
}
function SectionHeader({ title, sub, action }) {
	return /* @__PURE__ */ jsxs("div", {
		style: {
			display: "flex",
			alignItems: "center",
			justifyContent: "space-between",
			gap: "16px",
			marginBottom: "24px",
			flexWrap: "wrap"
		},
		children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
			style: {
				fontFamily: "var(--fw-dashboard-heading-font)",
				fontWeight: 900,
				fontSize: "16px",
				textTransform: "uppercase",
				color: "var(--fw-dashboard-secondary)",
				margin: "0 0 4px 0",
				letterSpacing: "-0.2px"
			},
			children: title
		}), sub ? /* @__PURE__ */ jsx("p", {
			style: {
				fontSize: "13px",
				color: "#999",
				margin: 0
			},
			children: sub
		}) : null] }), action]
	});
}
function PrimaryButton({ children, ...props }) {
	return /* @__PURE__ */ jsx("button", {
		...props,
		style: {
			padding: "12px 24px",
			background: "var(--fw-dashboard-primary)",
			color: "var(--fw-dashboard-secondary)",
			border: "none",
			borderRadius: "6px",
			cursor: "pointer",
			fontFamily: "var(--fw-dashboard-heading-font)",
			fontWeight: 900,
			fontSize: "12px",
			textTransform: "uppercase",
			...props.style
		},
		children
	});
}
function SecondaryButton({ children, ...props }) {
	return /* @__PURE__ */ jsx("button", {
		...props,
		style: {
			padding: "12px 20px",
			background: "#f4f4f4",
			color: "#666",
			border: "none",
			borderRadius: "6px",
			cursor: "pointer",
			fontFamily: "var(--fw-dashboard-heading-font)",
			fontWeight: 900,
			fontSize: "12px",
			textTransform: "uppercase",
			...props.style
		},
		children
	});
}
function ImageUpload({ label = "Afbeelding", value, onChange, accept = "image/*", helper = "PNG, JPG, WEBP" }) {
	const [uploading, setUploading] = useState(false);
	const handleFile = async (event) => {
		const file = event.target.files?.[0];
		if (!file) return;
		setUploading(true);
		try {
			onChange((await api.uploadCmsMedia(file)).publicUrl);
		} catch (error) {
			window.alert(error.message || "Upload mislukt.");
		} finally {
			setUploading(false);
		}
	};
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx(FieldLabel, { children: label }),
		/* @__PURE__ */ jsxs("label", {
			style: {
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				gap: "10px",
				border: "2px dashed #e0e0e0",
				borderRadius: "6px",
				padding: "20px",
				cursor: "pointer",
				background: value ? "transparent" : "#fafafa",
				overflow: "hidden",
				minHeight: "120px",
				position: "relative",
				transition: "border-color .15s"
			},
			children: [value ? /* @__PURE__ */ jsx("img", {
				src: resolveMediaUrl(value),
				alt: "preview",
				style: {
					maxHeight: "160px",
					maxWidth: "100%",
					objectFit: "contain",
					borderRadius: "4px"
				}
			}) : /* @__PURE__ */ jsxs(Fragment, { children: [
				/* @__PURE__ */ jsx(SvgIcon, {
					d: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4 M17 8l-5-5-5 5 M12 3v12",
					size: 28,
					stroke: "var(--fw-dashboard-primary)",
					strokeWidth: 1.8
				}),
				/* @__PURE__ */ jsx("span", {
					style: {
						fontSize: "13px",
						color: "#aaa"
					},
					children: uploading ? "Uploaden..." : "Klik om afbeelding te uploaden"
				}),
				/* @__PURE__ */ jsx("span", {
					style: {
						fontSize: "11px",
						color: "#ccc"
					},
					children: helper
				})
			] }), /* @__PURE__ */ jsx("input", {
				type: "file",
				accept,
				onChange: handleFile,
				style: {
					position: "absolute",
					inset: 0,
					opacity: 0,
					cursor: "pointer",
					width: "100%",
					height: "100%"
				}
			})]
		}),
		value ? /* @__PURE__ */ jsx("button", {
			type: "button",
			onClick: () => onChange(""),
			style: {
				marginTop: "8px",
				fontSize: "11px",
				color: "#dc2626",
				background: "none",
				border: "none",
				cursor: "pointer",
				fontFamily: "Arial Black, Arial, sans-serif",
				fontWeight: 900,
				padding: 0
			},
			children: "Afbeelding verwijderen"
		}) : null
	] });
}
function FileUpload({ label = "Bestand", value, onChange, accept = ".pdf", helper = "PDF" }) {
	const [uploading, setUploading] = useState(false);
	const filename = value ? value.split("/").pop() : "";
	const handleFile = async (event) => {
		const file = event.target.files?.[0];
		if (!file) return;
		setUploading(true);
		try {
			onChange((await api.uploadCmsMedia(file)).publicUrl);
		} catch (error) {
			window.alert(error.message || "Upload mislukt.");
		} finally {
			setUploading(false);
		}
	};
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx(FieldLabel, { children: label }),
		/* @__PURE__ */ jsxs("label", {
			style: {
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				gap: "10px",
				border: "2px dashed #e0e0e0",
				borderRadius: "6px",
				padding: "20px",
				cursor: "pointer",
				background: value ? "#fff" : "#fafafa",
				overflow: "hidden",
				minHeight: "120px",
				position: "relative",
				transition: "border-color .15s"
			},
			children: [value ? /* @__PURE__ */ jsxs(Fragment, { children: [
				/* @__PURE__ */ jsx(SvgIcon, {
					d: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8",
					size: 28,
					stroke: "var(--fw-dashboard-primary)",
					strokeWidth: 1.8
				}),
				/* @__PURE__ */ jsx("span", {
					style: {
						fontSize: "13px",
						color: "#555",
						textAlign: "center",
						wordBreak: "break-all"
					},
					children: filename
				}),
				/* @__PURE__ */ jsx("span", {
					style: {
						fontSize: "11px",
						color: "#aaa"
					},
					children: "Klik om bestand te vervangen"
				})
			] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
				/* @__PURE__ */ jsx(SvgIcon, {
					d: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M12 18v-6 M9 15l3-3 3 3",
					size: 28,
					stroke: "var(--fw-dashboard-primary)",
					strokeWidth: 1.8
				}),
				/* @__PURE__ */ jsx("span", {
					style: {
						fontSize: "13px",
						color: "#aaa"
					},
					children: uploading ? "Uploaden..." : "Klik om bestand te uploaden"
				}),
				/* @__PURE__ */ jsx("span", {
					style: {
						fontSize: "11px",
						color: "#ccc"
					},
					children: helper
				})
			] }), /* @__PURE__ */ jsx("input", {
				type: "file",
				accept,
				onChange: handleFile,
				style: {
					position: "absolute",
					inset: 0,
					opacity: 0,
					cursor: "pointer",
					width: "100%",
					height: "100%"
				}
			})]
		}),
		value ? /* @__PURE__ */ jsx("button", {
			type: "button",
			onClick: () => onChange(""),
			style: {
				marginTop: "8px",
				fontSize: "11px",
				color: "#dc2626",
				background: "none",
				border: "none",
				cursor: "pointer",
				fontFamily: "Arial Black, Arial, sans-serif",
				fontWeight: 900,
				padding: 0
			},
			children: "Bestand verwijderen"
		}) : null
	] });
}
function SaveBar({ saving, message, onSave, saveLabel = "Opslaan" }) {
	return /* @__PURE__ */ jsxs("div", {
		style: {
			display: "flex",
			alignItems: "center",
			justifyContent: "space-between",
			gap: "14px",
			marginTop: "28px",
			flexWrap: "wrap"
		},
		children: [/* @__PURE__ */ jsx("div", {
			style: {
				color: message ? "#10b981" : "#999",
				fontSize: "13px"
			},
			children: message || "Wijzigingen worden direct naar de database opgeslagen."
		}), /* @__PURE__ */ jsx(PrimaryButton, {
			type: "button",
			onClick: onSave,
			disabled: saving,
			style: { opacity: saving ? .7 : 1 },
			children: saving ? "Opslaan..." : saveLabel
		})]
	});
}
function Modal({ title, onClose, children }) {
	return /* @__PURE__ */ jsx("div", {
		style: {
			position: "fixed",
			inset: 0,
			background: "rgba(0,0,0,0.55)",
			zIndex: 400,
			display: "flex",
			alignItems: "flex-start",
			justifyContent: "center",
			padding: "40px 20px",
			overflowY: "auto"
		},
		children: /* @__PURE__ */ jsxs("div", {
			style: {
				background: "#fff",
				width: "100%",
				maxWidth: "720px",
				borderRadius: "8px",
				overflow: "hidden",
				boxShadow: "0 24px 64px rgba(0,0,0,0.35)"
			},
			children: [/* @__PURE__ */ jsxs("div", {
				style: {
					padding: "20px 28px",
					background: "#1c1c1c",
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ jsx("h3", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "14px",
						textTransform: "uppercase",
						color: "#fff",
						margin: 0
					},
					children: title
				}), /* @__PURE__ */ jsx("button", {
					onClick: onClose,
					style: {
						background: "none",
						border: "none",
						color: "#888",
						cursor: "pointer",
						fontSize: "22px",
						lineHeight: 1,
						padding: "0 4px"
					},
					children: "x"
				})]
			}), /* @__PURE__ */ jsx("div", {
				style: { padding: "28px" },
				children
			})]
		})
	});
}
var NAV_GROUPS = [
	{
		label: "Overzicht",
		items: [{
			to: "/admin/dashboard",
			label: "Dashboard",
			permission: "dashboard.view",
			d: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10"
		}]
	},
	{
		label: "Content",
		items: [
			{
				to: "/admin/homepage",
				label: "Homepage Blocks",
				permission: "content.homepage",
				d: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10"
			},
			{
				to: "/admin/over-ons",
				label: "Over Ons",
				permission: "content.about",
				d: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
			},
			{
				to: "/admin/pages",
				label: "Pages",
				permission: "content.pages",
				d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
			}
		]
	},
	{
		label: "Collections",
		items: [
			{
				to: "/admin/projecten",
				label: "Projecten",
				permission: "collections.blog",
				d: "M3 4h18v14H3z M7 8h10 M7 12h6 M5 20h14"
			},
			{
				to: "/admin/blog",
				label: "Blog",
				permission: "collections.blog",
				d: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8"
			},
			{
				to: "/admin/diensten",
				label: "Diensten",
				permission: "collections.services",
				d: "M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5"
			},
			{
				to: "/admin/sectoren",
				label: "Sectoren",
				permission: "collections.sectors",
				d: "M1 6l11-5 11 5v6c0 5.5-4.67 10.74-11 12C5.67 22.74 1 17.5 1 12V6z"
			},
			{
				to: "/admin/leads",
				label: "Contacts",
				permission: "leads.view",
				d: "M21 8a2 2 0 01-2 2H5l-4 4V6a2 2 0 012-2h16a2 2 0 012 2z M8 14h8 M8 18h5"
			}
		]
	},
	{
		label: "Marketing",
		items: [{
			to: "/admin/seo",
			label: "SEO Toolkit",
			permission: "settings.manage",
			d: "M3 3v18h18 M7 16l4-4 3 3 5-7 M16 8h3v3"
		}]
	},
	{
		label: "Platform",
		items: [{
			to: "/admin/staff",
			label: "Staff",
			permission: "staff.manage",
			d: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M9 7a4 4 0 100-8 4 4 0 000 8z M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75"
		}, {
			to: "/admin/instellingen",
			label: "Settings",
			permission: "settings.manage",
			d: "M12 15a3 3 0 100-6 3 3 0 000 6z M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"
		}]
	}
];
function pageMeta(pathname) {
	const list = [
		{
			match: "/admin/dashboard",
			title: "Dashboard",
			sub: "Overzicht van content en snelle acties"
		},
		{
			match: "/admin/projecten",
			title: "Projecten",
			sub: "Beheer projectcases via aparte overzichts- en editpagina's"
		},
		{
			match: "/admin/blog",
			title: "Blog",
			sub: "Beheer alle blogposts via aparte overzichts- en editpagina's"
		},
		{
			match: "/admin/diensten",
			title: "Diensten",
			sub: "Beheer diensten en hun SEO apart"
		},
		{
			match: "/admin/sectoren",
			title: "Sectoren",
			sub: "Beheer sectoren en hun SEO apart"
		},
		{
			match: "/admin/leads",
			title: "Contacts",
			sub: "Bekijk contactaanvragen en stuur replies vanuit het panel"
		},
		{
			match: "/admin/homepage",
			title: "Homepage Blocks",
			sub: "Bewerk homepage-secties zonder het design te wijzigen"
		},
		{
			match: "/admin/over-ons",
			title: "Over Ons",
			sub: "Bewerk de content van de Over Ons-pagina"
		},
		{
			match: "/admin/pages",
			title: "Pages",
			sub: "Beheer pagina-meta, indexatie en statische pagina-inhoud"
		},
		{
			match: "/admin/seo",
			title: "SEO Toolkit",
			sub: "Optimaliseer zoekresultaten, social previews en technische SEO"
		},
		{
			match: "/admin/staff",
			title: "Staff",
			sub: "Beheer accounts, rollen en toegangsrechten"
		},
		{
			match: "/admin/instellingen",
			title: "Settings",
			sub: "Website, robots en e-mailconfiguratie"
		}
	];
	return list.find((item) => pathname.startsWith(item.match)) || list[0];
}
function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
	const location = useLocation();
	const { can } = useAuth();
	const [openGroups, setOpenGroups] = useState(() => ({
		Content: true,
		Collections: true,
		Marketing: true,
		Platform: true,
		Overzicht: true
	}));
	const groups = NAV_GROUPS.map((group) => ({
		...group,
		items: group.items.filter((item) => !item.permission || can(item.permission))
	})).filter((group) => group.items.length);
	return /* @__PURE__ */ jsxs("aside", {
		className: `admin-sidebar ${mobileOpen ? "mobile-open" : ""}`,
		style: {
			width: collapsed ? 72 : 240,
			background: "#141616",
			minHeight: "100vh",
			display: "flex",
			flexDirection: "column",
			position: "fixed",
			top: 0,
			left: 0,
			zIndex: 200,
			height: "100vh",
			overflowY: "auto",
			transition: "transform .2s ease, width .2s ease",
			flexShrink: 0
		},
		children: [
			/* @__PURE__ */ jsx("div", {
				style: {
					padding: "18px 16px",
					borderBottom: "1px solid #252525",
					display: "flex",
					alignItems: "center",
					gap: "12px",
					userSelect: "none"
				},
				children: /* @__PURE__ */ jsx(Link, {
					to: "/",
					className: "shrink-0 no-underline",
					onClick: () => setMobileOpen && setMobileOpen(false),
					children: /* @__PURE__ */ jsx(BrandLogo, { variant: "header" })
				})
			}),
			/* @__PURE__ */ jsx("nav", {
				style: {
					padding: "12px 0",
					flex: 1
				},
				children: groups.map((group) => /* @__PURE__ */ jsxs("div", {
					style: { marginBottom: "10px" },
					children: [!collapsed ? /* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: () => setOpenGroups((prev) => ({
							...prev,
							[group.label]: !prev[group.label]
						})),
						style: {
							width: "100%",
							padding: "10px 20px",
							background: "transparent",
							border: "none",
							color: "#8a8a8a",
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							fontFamily: "var(--fw-dashboard-heading-font)",
							fontSize: "10px",
							textTransform: "uppercase",
							letterSpacing: "1px",
							cursor: "pointer"
						},
						children: [/* @__PURE__ */ jsx("span", { children: group.label }), /* @__PURE__ */ jsx(ChevronIcon, {
							open: openGroups[group.label],
							size: 14,
							color: "#8a8a8a"
						})]
					}) : null, collapsed || openGroups[group.label] ? group.items.map((item) => {
						const isActive = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
						return /* @__PURE__ */ jsxs(NavLink, {
							to: item.to,
							onClick: () => setMobileOpen && setMobileOpen(false),
							style: {
								width: "100%",
								display: "flex",
								alignItems: "center",
								gap: "12px",
								padding: collapsed ? "13px 0" : "13px 20px",
								justifyContent: collapsed ? "center" : "flex-start",
								background: isActive ? "rgba(200,212,0,0.1)" : "transparent",
								borderLeft: isActive ? "3px solid var(--fw-dashboard-primary)" : "3px solid transparent",
								color: isActive ? "var(--fw-dashboard-primary)" : "#666",
								fontFamily: "var(--fw-dashboard-heading-font)",
								fontWeight: 900,
								fontSize: "12px",
								letterSpacing: "0.4px",
								textTransform: "uppercase",
								transition: "all .15s ease",
								textDecoration: "none"
							},
							children: [/* @__PURE__ */ jsx(SvgIcon, {
								d: item.d,
								size: 17,
								stroke: "currentColor"
							}), !collapsed ? item.label : null]
						}, item.to);
					}) : null]
				}, group.label))
			}),
			/* @__PURE__ */ jsx("div", {
				style: {
					padding: "14px 16px",
					borderTop: "1px solid #252525"
				},
				children: /* @__PURE__ */ jsxs(Link, {
					to: "/",
					target: "_blank",
					onClick: () => setMobileOpen && setMobileOpen(false),
					style: {
						display: "flex",
						alignItems: "center",
						gap: "9px",
						justifyContent: collapsed ? "center" : "flex-start",
						color: "#555",
						fontSize: "11px",
						textDecoration: "none",
						fontFamily: "var(--fw-dashboard-heading-font)",
						fontWeight: 900,
						textTransform: "uppercase",
						letterSpacing: "0.4px"
					},
					children: [/* @__PURE__ */ jsx(SvgIcon, {
						d: "M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6 M15 3h6v6 M10 14L21 3",
						size: 16
					}), !collapsed ? "Bekijk site" : null]
				})
			})
		]
	});
}
function TopBar({ onLogout, collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
	const location = useLocation();
	const { user } = useAuth();
	const meta = pageMeta(location.pathname);
	const roleLabel = user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : "Staff";
	const [menuOpen, setMenuOpen] = useState(false);
	const menuRef = useRef(null);
	useEffect(() => {
		const handleOutside = (event) => {
			if (menuRef.current && !menuRef.current.contains(event.target)) setMenuOpen(false);
		};
		document.addEventListener("mousedown", handleOutside);
		return () => document.removeEventListener("mousedown", handleOutside);
	}, []);
	return /* @__PURE__ */ jsxs("header", {
		style: {
			background: "#fff",
			borderBottom: "1px solid #ebebeb",
			padding: "0 20px",
			minHeight: "72px",
			display: "flex",
			alignItems: "center",
			justifyContent: "space-between",
			gap: "10px",
			flexShrink: 0
		},
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-center gap-2",
			children: [
				/* @__PURE__ */ jsx("button", {
					className: "admin-mobile-toggle",
					onClick: () => setMobileOpen(!mobileOpen),
					children: /* @__PURE__ */ jsx(SvgIcon, {
						d: "M3 12h18M3 6h18M3 18h18",
						size: 24,
						stroke: "#1c1c1c"
					})
				}),
				/* @__PURE__ */ jsx("button", {
					className: "admin-desktop-toggle",
					onClick: () => setCollapsed(!collapsed),
					children: /* @__PURE__ */ jsx(SvgIcon, {
						d: "M3 12h18M3 6h18M3 18h18",
						size: 24,
						stroke: "#1c1c1c"
					})
				}),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
					style: {
						fontFamily: "var(--fw-dashboard-heading-font)",
						fontWeight: 900,
						fontSize: "17px",
						textTransform: "uppercase",
						color: "var(--fw-dashboard-secondary)",
						margin: 0,
						letterSpacing: "-0.2px"
					},
					children: meta.title
				}), /* @__PURE__ */ jsx("p", {
					style: {
						fontSize: "12px",
						color: "#aaa",
						margin: 0
					},
					className: "admin-topbar-sub",
					children: meta.sub
				})] })
			]
		}), /* @__PURE__ */ jsx("div", {
			style: {
				display: "flex",
				alignItems: "center",
				gap: "12px",
				flexWrap: "wrap",
				justifyContent: "flex-end"
			},
			children: /* @__PURE__ */ jsxs("div", {
				ref: menuRef,
				style: { position: "relative" },
				children: [/* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: () => setMenuOpen((prev) => !prev),
					style: {
						display: "flex",
						alignItems: "center",
						gap: "10px",
						padding: "8px 10px",
						border: "1px solid #ececec",
						borderRadius: "999px",
						background: "#fafafa",
						cursor: "pointer"
					},
					children: [
						/* @__PURE__ */ jsxs("div", {
							style: {
								textAlign: "right",
								minWidth: "74px"
							},
							children: [/* @__PURE__ */ jsx("div", {
								style: {
									fontFamily: "var(--fw-dashboard-heading-font)",
									fontSize: "11px",
									textTransform: "uppercase",
									color: "var(--fw-dashboard-secondary)",
									whiteSpace: "nowrap"
								},
								children: user?.name || "Admin"
							}), /* @__PURE__ */ jsx("div", {
								style: {
									fontSize: "11px",
									color: "#888"
								},
								children: roleLabel
							})]
						}),
						/* @__PURE__ */ jsx("div", {
							style: {
								width: "32px",
								height: "32px",
								borderRadius: "50%",
								background: "var(--fw-dashboard-primary)",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								flexShrink: 0
							},
							children: /* @__PURE__ */ jsx(SvgIcon, {
								d: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 11a4 4 0 100-8 4 4 0 000 8z",
								size: 15,
								stroke: "var(--fw-dashboard-secondary)",
								strokeWidth: 2.4
							})
						}),
						/* @__PURE__ */ jsx(ChevronIcon, {
							open: menuOpen,
							size: 14,
							color: "#666"
						})
					]
				}), menuOpen ? /* @__PURE__ */ jsxs("div", {
					style: {
						position: "absolute",
						top: "calc(100% + 10px)",
						right: 0,
						minWidth: "180px",
						background: "#fff",
						border: "1px solid #ececec",
						borderRadius: "12px",
						boxShadow: "0 16px 40px rgba(0,0,0,0.12)",
						padding: "8px",
						zIndex: 30
					},
					children: [/* @__PURE__ */ jsxs("div", {
						style: {
							padding: "10px 12px",
							borderBottom: "1px solid #f1f1f1",
							marginBottom: "6px"
						},
						children: [/* @__PURE__ */ jsx("div", {
							style: {
								fontFamily: "Arial Black, Arial, sans-serif",
								fontSize: "11px",
								textTransform: "uppercase",
								color: "#1c1c1c"
							},
							children: user?.name || "Admin"
						}), /* @__PURE__ */ jsx("div", {
							style: {
								fontSize: "11px",
								color: "#888",
								marginTop: "2px"
							},
							children: user?.email || ""
						})]
					}), /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => {
							setMenuOpen(false);
							onLogout();
						},
						style: {
							width: "100%",
							textAlign: "left",
							border: "none",
							background: "#fff7f7",
							color: "#b42318",
							borderRadius: "8px",
							padding: "12px 14px",
							cursor: "pointer",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontSize: "11px",
							textTransform: "uppercase"
						},
						children: "Logout"
					})]
				}) : null]
			})
		})]
	});
}
function LoginScreen() {
	const { login } = useAuth();
	const [credentials, setCredentials] = useState({
		email: "",
		password: ""
	});
	const [error, setError] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const handleLogin = async (event) => {
		event.preventDefault();
		setSubmitting(true);
		setError("");
		try {
			await login(credentials.email, credentials.password);
		} catch (err) {
			setError(err.message || "Inloggen mislukt.");
		} finally {
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ jsx("div", {
		style: {
			minHeight: "100vh",
			background: "#141616",
			display: "grid",
			placeItems: "center",
			padding: "24px"
		},
		children: /* @__PURE__ */ jsxs("form", {
			onSubmit: handleLogin,
			style: {
				width: "100%",
				maxWidth: "420px",
				background: "#fff",
				padding: "32px",
				borderRadius: "10px",
				boxShadow: "0 24px 64px rgba(0,0,0,0.28)"
			},
			children: [
				/* @__PURE__ */ jsx("h1", {
					style: {
						margin: "0 0 8px 0",
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "24px",
						textTransform: "uppercase",
						color: "#1c1c1c"
					},
					children: "Admin Login"
				}),
				/* @__PURE__ */ jsx("p", {
					style: {
						margin: "0 0 24px 0",
						color: "#777",
						lineHeight: 1.6
					},
					children: "Log in om CMS-content en SEO te beheren."
				}),
				/* @__PURE__ */ jsxs("div", {
					style: {
						display: "grid",
						gap: "16px"
					},
					children: [/* @__PURE__ */ jsx(FormField, {
						label: "E-mail",
						value: credentials.email,
						onChange: (value) => setCredentials((prev) => ({
							...prev,
							email: value
						})),
						type: "email"
					}), /* @__PURE__ */ jsx(FormField, {
						label: "Wachtwoord",
						value: credentials.password,
						onChange: (value) => setCredentials((prev) => ({
							...prev,
							password: value
						})),
						type: "password"
					})]
				}),
				error ? /* @__PURE__ */ jsx("div", {
					style: {
						marginTop: "16px",
						color: "#dc2626",
						fontSize: "13px"
					},
					children: error
				}) : null,
				/* @__PURE__ */ jsx(PrimaryButton, {
					type: "submit",
					disabled: submitting,
					style: {
						marginTop: "24px",
						width: "100%"
					},
					children: submitting ? "Bezig..." : "Inloggen"
				})
			]
		})
	});
}
function AdminShell() {
	const { user, loading, logout } = useAuth();
	const [collapsed, setCollapsed] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);
	const sidebarWidth = collapsed ? 72 : 240;
	if (loading) return /* @__PURE__ */ jsx("div", {
		style: {
			minHeight: "100vh",
			display: "grid",
			placeItems: "center",
			fontFamily: "Arial Black, Arial, sans-serif",
			color: "#555"
		},
		children: "Admin laden..."
	});
	if (!user) return /* @__PURE__ */ jsx(LoginScreen, {});
	return /* @__PURE__ */ jsxs("div", {
		style: {
			display: "flex",
			minHeight: "100vh",
			background: "#f2f3f5",
			fontFamily: "system-ui, -apple-system, sans-serif"
		},
		children: [
			mobileOpen ? /* @__PURE__ */ jsx("div", {
				className: "admin-overlay",
				onClick: () => setMobileOpen(false)
			}) : null,
			/* @__PURE__ */ jsx(Sidebar, {
				collapsed,
				setCollapsed,
				mobileOpen,
				setMobileOpen
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "admin-main-wrapper",
				style: {
					flex: 1,
					marginLeft: sidebarWidth,
					transition: "margin-left .2s ease",
					display: "flex",
					flexDirection: "column",
					minWidth: 0,
					minHeight: "100vh"
				},
				children: [/* @__PURE__ */ jsx(TopBar, {
					onLogout: logout,
					collapsed,
					setCollapsed,
					mobileOpen,
					setMobileOpen
				}), /* @__PURE__ */ jsx("main", {
					style: {
						flex: 1,
						overflowY: "auto",
						padding: "28px 32px"
					},
					children: /* @__PURE__ */ jsx(Outlet, {})
				})]
			})
		]
	});
}
function ForbiddenPage({ title = "Geen toegang", text = "Je account heeft geen toegang tot dit onderdeel." }) {
	return /* @__PURE__ */ jsxs(Card, {
		style: {
			padding: "28px",
			maxWidth: "720px"
		},
		children: [/* @__PURE__ */ jsx("h2", {
			style: {
				margin: "0 0 8px 0",
				fontFamily: "Arial Black, Arial, sans-serif",
				fontWeight: 900,
				fontSize: "18px",
				textTransform: "uppercase",
				color: "#1c1c1c"
			},
			children: title
		}), /* @__PURE__ */ jsx("p", {
			style: {
				margin: 0,
				color: "#666",
				lineHeight: 1.7
			},
			children: text
		})]
	});
}
function PermissionRoute({ permission, children }) {
	const { can } = useAuth();
	if (!can(permission)) return /* @__PURE__ */ jsx(ForbiddenPage, {});
	return children;
}
function getDefaultAdminPath(can) {
	return [
		["/admin/dashboard", "dashboard.view"],
		["/admin/homepage", "content.homepage"],
		["/admin/over-ons", "content.about"],
		["/admin/pages", "content.pages"],
		["/admin/blog", "collections.blog"],
		["/admin/diensten", "collections.services"],
		["/admin/sectoren", "collections.sectors"],
		["/admin/leads", "leads.view"],
		["/admin/staff", "staff.manage"],
		["/admin/instellingen", "settings.manage"]
	].find((item) => can(item[1]))?.[0] || "/admin/dashboard";
}
function DefaultAdminRedirect() {
	const { can } = useAuth();
	return /* @__PURE__ */ jsx(Navigate, {
		to: getDefaultAdminPath(can),
		replace: true
	});
}
function DashboardPage() {
	const { can } = useAuth();
	const { cms } = useCms();
	const stats = [
		{
			label: "Blog Posts",
			value: String((cms.blog || []).length),
			color: "#E31B23",
			d: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8"
		},
		{
			label: "Diensten",
			value: String((cms.diensten || []).length),
			color: "#3b82f6",
			d: "M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5"
		},
		{
			label: "Sectoren",
			value: String((cms.sectoren || []).length),
			color: "#10b981",
			d: "M1 6l11-5 11 5v6c0 5.5-4.67 10.74-11 12C5.67 22.74 1 17.5 1 12V6z"
		},
		{
			label: "FAQ",
			value: String((cms.faq || []).length),
			color: "#f59e0b",
			d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
		}
	];
	const recentBlog = [...cms.blog || []].slice(0, 4);
	const quickLinks = [
		{
			label: "Nieuwe blogpost",
			to: "/admin/blog/new",
			permission: "collections.blog"
		},
		{
			label: "Nieuwe dienst",
			to: "/admin/diensten/new",
			permission: "collections.services"
		},
		{
			label: "Nieuwe sector",
			to: "/admin/sectoren/new",
			permission: "collections.sectors"
		},
		{
			label: "Bekijk leads",
			to: "/admin/leads",
			permission: "leads.view"
		},
		{
			label: "SEO Toolkit",
			to: "/admin/seo",
			permission: "settings.manage"
		},
		{
			label: "Staff beheren",
			to: "/admin/staff",
			permission: "staff.manage"
		}
	].filter((item) => can(item.permission));
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx(SectionHeader, {
			title: "Dashboard",
			sub: "Snel overzicht van de belangrijkste contentblokken"
		}),
		/* @__PURE__ */ jsx("div", {
			className: "admin-stats-grid",
			children: stats.map((item) => /* @__PURE__ */ jsxs(Card, {
				style: {
					padding: "22px",
					display: "flex",
					alignItems: "center",
					gap: "16px"
				},
				children: [/* @__PURE__ */ jsx("div", {
					style: {
						width: "46px",
						height: "46px",
						borderRadius: "8px",
						background: `${item.color}1a`,
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						flexShrink: 0
					},
					children: /* @__PURE__ */ jsx(SvgIcon, {
						d: item.d,
						size: 22,
						stroke: item.color,
						strokeWidth: 1.8
					})
				}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "30px",
						color: "#1c1c1c",
						lineHeight: 1
					},
					children: item.value
				}), /* @__PURE__ */ jsx("div", {
					style: {
						fontSize: "11px",
						color: "#aaa",
						marginTop: "4px",
						textTransform: "uppercase",
						letterSpacing: "0.5px"
					},
					children: item.label
				})] })]
			}, item.label))
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "admin-layout-grid",
			children: [/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs("div", {
				style: {
					padding: "18px 22px",
					borderBottom: "1px solid #f2f2f2",
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ jsx("span", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "13px",
						textTransform: "uppercase",
						color: "#1c1c1c"
					},
					children: "Recente blogposts"
				}), /* @__PURE__ */ jsx(Link, {
					to: "/admin/blog",
					style: {
						fontSize: "12px",
						color: "#E31B23",
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						textTransform: "uppercase",
						textDecoration: "none"
					},
					children: "Alles bekijken"
				})]
			}), /* @__PURE__ */ jsx("div", {
				style: { padding: "10px 22px 22px" },
				children: recentBlog.length ? recentBlog.map((post) => /* @__PURE__ */ jsxs("div", {
					className: "admin-recent-grid",
					children: [
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
							style: {
								fontFamily: "Arial Black, Arial, sans-serif",
								fontSize: "12px",
								textTransform: "uppercase",
								color: "#1c1c1c",
								marginBottom: "5px"
							},
							children: post.title
						}), /* @__PURE__ */ jsxs("div", {
							style: {
								fontSize: "12px",
								color: "#888"
							},
							children: [
								post.category,
								" • ",
								post.date
							]
						})] }),
						/* @__PURE__ */ jsx("div", {
							style: {
								fontSize: "11px",
								color: post.status === "Gepubliceerd" ? "#10b981" : "#999",
								fontFamily: "Arial Black, Arial, sans-serif",
								textTransform: "uppercase"
							},
							children: post.status
						}),
						/* @__PURE__ */ jsx(Link, {
							to: `/admin/blog/${post.slug || post.id}/edit`,
							style: {
								fontSize: "12px",
								color: "#1c1c1c",
								textDecoration: "none"
							},
							children: "Bewerken"
						})
					]
				}, post.slug || post.id)) : /* @__PURE__ */ jsx("div", {
					style: {
						padding: "18px 0",
						color: "#999"
					},
					children: "Nog geen posts."
				})
			})] }), /* @__PURE__ */ jsxs(Card, {
				style: { padding: "22px" },
				children: [/* @__PURE__ */ jsx("div", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "13px",
						textTransform: "uppercase",
						color: "#1c1c1c",
						marginBottom: "16px"
					},
					children: "Snelle acties"
				}), /* @__PURE__ */ jsx("div", {
					style: {
						display: "grid",
						gap: "12px"
					},
					children: quickLinks.map((item) => /* @__PURE__ */ jsx(Link, {
						to: item.to,
						style: {
							padding: "14px 16px",
							background: "#f8f8f8",
							borderRadius: "8px",
							textDecoration: "none",
							color: "#222",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontSize: "12px",
							textTransform: "uppercase"
						},
						children: item.label
					}, item.to))
				})]
			})]
		})
	] });
}
function LeadsPage() {
	const { can } = useAuth();
	const [leads, setLeads] = useState([]);
	const [mailConfigured, setMailConfigured] = useState(false);
	const [emailSettings, setEmailSettings] = useState({ templates: [] });
	const [loadingLeads, setLoadingLeads] = useState(true);
	const [leadError, setLeadError] = useState("");
	const [viewLead, setViewLead] = useState(null);
	const [selectedLead, setSelectedLead] = useState(null);
	const [replyForm, setReplyForm] = useState({
		subject: "",
		message: "",
		htmlMessage: "",
		templateId: ""
	});
	const [replying, setReplying] = useState(false);
	useEffect(() => {
		let cancelled = false;
		Promise.all([api.getAdminLeads(), api.getEmailSettings()]).then(([leadData, emailData]) => {
			if (cancelled) return;
			setLeads(leadData.items || []);
			setMailConfigured(Boolean(leadData.mailConfigured));
			setEmailSettings(emailData || { templates: [] });
			setLeadError("");
		}).catch((error) => {
			if (cancelled) return;
			setLeadError(error.message || "Kon contactaanvragen niet laden.");
		}).finally(() => {
			if (!cancelled) setLoadingLeads(false);
		});
		return () => {
			cancelled = true;
		};
	}, []);
	const openReply = (lead) => {
		if (!can("leads.reply")) return;
		const firstTemplate = emailSettings.templates?.[0];
		const htmlMessage = firstTemplate?.htmlBody?.replace(/\{\{name\}\}/g, lead.name) || "";
		setSelectedLead(lead);
		setReplyForm({
			subject: firstTemplate?.subject?.replace(/\{\{name\}\}/g, lead.name) || "Re: uw aanvraag bij FerroWorks",
			message: firstTemplate?.body?.replace(/\{\{name\}\}/g, lead.name) || `Beste ${lead.name},\n\nBedankt voor uw bericht.\n\nMet vriendelijke groet,\nFerroWorks`,
			htmlMessage,
			templateId: firstTemplate?.id || ""
		});
	};
	const applyTemplate = (templateId) => {
		if (!selectedLead) return;
		const template = (emailSettings.templates || []).find((item) => item.id === templateId);
		if (!template) return;
		setReplyForm({
			templateId,
			subject: template.subject.replace(/\{\{name\}\}/g, selectedLead.name),
			message: template.body.replace(/\{\{name\}\}/g, selectedLead.name),
			htmlMessage: (template.htmlBody || "").replace(/\{\{name\}\}/g, selectedLead.name)
		});
	};
	const sendReply = async () => {
		if (!selectedLead) return;
		setReplying(true);
		try {
			const updated = await api.replyToLead(selectedLead.id, replyForm);
			setLeads((prev) => prev.map((item) => item.id === updated.id ? updated : item));
			setSelectedLead(null);
		} catch (error) {
			window.alert(error.message || "E-mail verzenden mislukt.");
		} finally {
			setReplying(false);
		}
	};
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx(SectionHeader, {
			title: "Contacts / Leads",
			sub: mailConfigured ? "Nieuwe inzendingen uit het contactformulier" : "Nieuwe inzendingen uit het contactformulier. SMTP is nog niet geconfigureerd."
		}),
		/* @__PURE__ */ jsxs(Card, { children: [
			/* @__PURE__ */ jsxs("div", {
				className: "admin-leads-header",
				style: {
					padding: "18px 22px",
					borderBottom: "1px solid #f2f2f2",
					fontSize: "11px",
					color: "#bbb",
					fontFamily: "Arial Black, Arial, sans-serif",
					textTransform: "uppercase"
				},
				children: [
					/* @__PURE__ */ jsx("div", { children: "Naam" }),
					/* @__PURE__ */ jsx("div", { children: "E-mail" }),
					/* @__PURE__ */ jsx("div", { children: "Datum" }),
					/* @__PURE__ */ jsx("div", { children: "Status" }),
					/* @__PURE__ */ jsx("div", {
						style: { textAlign: "right" },
						children: "Acties"
					})
				]
			}),
			loadingLeads ? /* @__PURE__ */ jsx("div", {
				style: {
					padding: "24px",
					color: "#999"
				},
				children: "Contactaanvragen laden..."
			}) : null,
			!loadingLeads && leadError ? /* @__PURE__ */ jsx("div", {
				style: {
					padding: "24px",
					color: "#dc2626"
				},
				children: leadError
			}) : null,
			!loadingLeads && !leadError && !leads.length ? /* @__PURE__ */ jsx("div", {
				style: {
					padding: "24px",
					color: "#999"
				},
				children: "Nog geen contactaanvragen ontvangen."
			}) : null,
			!loadingLeads && !leadError ? leads.map((lead) => /* @__PURE__ */ jsxs("div", {
				className: "admin-leads-row",
				style: {
					padding: "18px 22px",
					borderBottom: "1px solid #f5f5f5",
					alignItems: "center"
				},
				children: [
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontSize: "13px",
							color: "#1c1c1c",
							marginBottom: "5px"
						},
						children: lead.name
					}), /* @__PURE__ */ jsx("div", {
						style: {
							fontSize: "12px",
							color: "#888"
						},
						children: lead.company || stripHtml(lead.message).slice(0, 90)
					})] }),
					/* @__PURE__ */ jsx("div", {
						style: {
							color: "#666",
							fontSize: "13px"
						},
						children: lead.email
					}),
					/* @__PURE__ */ jsx("div", {
						style: {
							color: "#666",
							fontSize: "13px"
						},
						children: new Date(lead.createdAt).toLocaleDateString()
					}),
					/* @__PURE__ */ jsx("div", {
						style: {
							color: lead.status === "replied" ? "#10b981" : "#f59e0b",
							fontSize: "11px",
							fontFamily: "Arial Black, Arial, sans-serif",
							textTransform: "uppercase"
						},
						children: lead.status
					}),
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "flex",
							justifyContent: "flex-end",
							gap: "8px",
							flexWrap: "wrap"
						},
						children: [
							/* @__PURE__ */ jsx("button", {
								onClick: () => setViewLead(lead),
								style: {
									padding: "7px 14px",
									background: "#f0f0f0",
									color: "#555",
									border: "none",
									borderRadius: "4px",
									cursor: "pointer",
									fontSize: "11px",
									fontFamily: "Arial Black, Arial, sans-serif",
									textTransform: "uppercase"
								},
								children: "Bekijk"
							}),
							lead.attachment?.publicUrl ? /* @__PURE__ */ jsx(Link, {
								to: lead.attachment.publicUrl,
								target: "_blank",
								style: {
									padding: "7px 14px",
									background: "#f0f0f0",
									color: "#555",
									borderRadius: "4px",
									textDecoration: "none",
									fontSize: "11px",
									fontFamily: "Arial Black, Arial, sans-serif",
									textTransform: "uppercase"
								},
								children: "Bijlage"
							}) : null,
							can("leads.reply") ? /* @__PURE__ */ jsx("button", {
								onClick: () => openReply(lead),
								style: {
									padding: "7px 14px",
									background: "#f0f4e0",
									color: "#6b7a00",
									border: "none",
									borderRadius: "4px",
									cursor: "pointer",
									fontSize: "11px",
									fontFamily: "Arial Black, Arial, sans-serif",
									textTransform: "uppercase"
								},
								children: "Mail"
							}) : null
						]
					})
				]
			}, lead.id)) : null
		] }),
		viewLead ? /* @__PURE__ */ jsx(Modal, {
			title: `Lead van ${viewLead.name}`,
			onClose: () => setViewLead(null),
			children: /* @__PURE__ */ jsxs("div", {
				style: {
					display: "grid",
					gap: "16px"
				},
				children: [
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "grid",
							gridTemplateColumns: "160px 1fr",
							gap: "12px",
							fontSize: "14px",
							color: "#444"
						},
						children: [
							/* @__PURE__ */ jsx("div", {
								style: {
									fontFamily: "Arial Black, Arial, sans-serif",
									textTransform: "uppercase",
									color: "#999",
									fontSize: "11px"
								},
								children: "Naam"
							}),
							/* @__PURE__ */ jsx("div", { children: viewLead.name }),
							/* @__PURE__ */ jsx("div", {
								style: {
									fontFamily: "Arial Black, Arial, sans-serif",
									textTransform: "uppercase",
									color: "#999",
									fontSize: "11px"
								},
								children: "Bedrijf"
							}),
							/* @__PURE__ */ jsx("div", { children: viewLead.company || "-" }),
							/* @__PURE__ */ jsx("div", {
								style: {
									fontFamily: "Arial Black, Arial, sans-serif",
									textTransform: "uppercase",
									color: "#999",
									fontSize: "11px"
								},
								children: "E-mail"
							}),
							/* @__PURE__ */ jsx("div", { children: viewLead.email }),
							/* @__PURE__ */ jsx("div", {
								style: {
									fontFamily: "Arial Black, Arial, sans-serif",
									textTransform: "uppercase",
									color: "#999",
									fontSize: "11px"
								},
								children: "Telefoon"
							}),
							/* @__PURE__ */ jsx("div", { children: viewLead.phone || "-" }),
							/* @__PURE__ */ jsx("div", {
								style: {
									fontFamily: "Arial Black, Arial, sans-serif",
									textTransform: "uppercase",
									color: "#999",
									fontSize: "11px"
								},
								children: "Datum"
							}),
							/* @__PURE__ */ jsx("div", { children: new Date(viewLead.createdAt).toLocaleString() }),
							/* @__PURE__ */ jsx("div", {
								style: {
									fontFamily: "Arial Black, Arial, sans-serif",
									textTransform: "uppercase",
									color: "#999",
									fontSize: "11px"
								},
								children: "Status"
							}),
							/* @__PURE__ */ jsx("div", { children: viewLead.status })
						]
					}),
					/* @__PURE__ */ jsx("div", {
						style: {
							padding: "16px",
							background: "#fafafa",
							borderRadius: "8px",
							color: "#555",
							fontSize: "14px",
							lineHeight: 1.8,
							whiteSpace: "pre-wrap"
						},
						children: viewLead.message
					}),
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "flex",
							justifyContent: "flex-end",
							gap: "12px"
						},
						children: [viewLead.attachment?.publicUrl ? /* @__PURE__ */ jsx(Link, {
							to: viewLead.attachment.publicUrl,
							target: "_blank",
							style: { textDecoration: "none" },
							children: /* @__PURE__ */ jsx(SecondaryButton, {
								type: "button",
								children: "Bijlage openen"
							})
						}) : null, can("leads.reply") ? /* @__PURE__ */ jsx(PrimaryButton, {
							type: "button",
							onClick: () => {
								setViewLead(null);
								openReply(viewLead);
							},
							children: "Mail sturen"
						}) : null]
					})
				]
			})
		}) : null,
		selectedLead ? /* @__PURE__ */ jsx(Modal, {
			title: `Mail naar ${selectedLead.name}`,
			onClose: () => setSelectedLead(null),
			children: /* @__PURE__ */ jsxs("div", {
				style: {
					display: "grid",
					gap: "16px"
				},
				children: [
					/* @__PURE__ */ jsxs("div", {
						style: {
							padding: "16px",
							background: "#fafafa",
							borderRadius: "8px",
							color: "#555",
							fontSize: "14px",
							lineHeight: 1.7
						},
						children: [
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("strong", { children: "E-mail:" }),
								" ",
								selectedLead.email
							] }),
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("strong", { children: "Telefoon:" }),
								" ",
								selectedLead.phone || "-"
							] }),
							/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("strong", { children: "Bericht:" }) }),
							/* @__PURE__ */ jsx("div", { children: selectedLead.message })
						]
					}),
					!mailConfigured ? /* @__PURE__ */ jsxs("div", {
						style: {
							padding: "14px 16px",
							background: "#fff7e6",
							color: "#8a5a00",
							borderRadius: "8px",
							fontSize: "13px",
							lineHeight: 1.6
						},
						children: [
							"SMTP is nog niet geconfigureerd in ",
							/* @__PURE__ */ jsx("strong", { children: "server/.env" }),
							". Je kunt het bericht hier wel voorbereiden, maar verzenden werkt pas nadat `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` en `SMTP_FROM` zijn ingesteld."
						]
					}) : null,
					/* @__PURE__ */ jsx(SelectField, {
						label: "Template",
						value: replyForm.templateId || "",
						onChange: applyTemplate,
						options: [{
							value: "",
							label: "Kies template"
						}, ...(emailSettings.templates || []).map((item) => ({
							value: item.id,
							label: item.name
						}))]
					}),
					/* @__PURE__ */ jsx(FormField, {
						label: "Onderwerp",
						value: replyForm.subject,
						onChange: (value) => setReplyForm((prev) => ({
							...prev,
							subject: value
						}))
					}),
					/* @__PURE__ */ jsx(FormField, {
						label: "Bericht",
						value: replyForm.message,
						onChange: (value) => setReplyForm((prev) => ({
							...prev,
							message: value
						})),
						multiline: true,
						rows: 10
					}),
					/* @__PURE__ */ jsx(RichTextEditor, {
						label: "HTML template",
						value: replyForm.htmlMessage,
						onChange: (value) => setReplyForm((prev) => ({
							...prev,
							htmlMessage: value
						})),
						placeholder: "Ontwerp hier je HTML e-mailtemplate..."
					}),
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "flex",
							justifyContent: "flex-end",
							gap: "12px"
						},
						children: [/* @__PURE__ */ jsx(SecondaryButton, {
							type: "button",
							onClick: () => setSelectedLead(null),
							children: "Annuleren"
						}), /* @__PURE__ */ jsx(PrimaryButton, {
							type: "button",
							onClick: sendReply,
							disabled: replying || !mailConfigured,
							style: { opacity: replying || !mailConfigured ? .65 : 1 },
							children: replying ? "Verzenden..." : "Verzend mail"
						})]
					})
				]
			})
		}) : null
	] });
}
function CollectionRowActions({ editTo, publicTo, onDelete }) {
	return /* @__PURE__ */ jsxs("div", {
		style: {
			display: "flex",
			gap: "8px",
			justifyContent: "flex-end",
			flexWrap: "wrap"
		},
		children: [
			publicTo ? /* @__PURE__ */ jsx(Link, {
				to: publicTo,
				target: "_blank",
				style: {
					padding: "7px 14px",
					background: "#f0f0f0",
					color: "#555",
					borderRadius: "4px",
					textDecoration: "none",
					fontSize: "11px",
					fontFamily: "Arial Black, Arial, sans-serif",
					textTransform: "uppercase"
				},
				children: "Bekijk"
			}) : null,
			/* @__PURE__ */ jsx(Link, {
				to: editTo,
				style: {
					padding: "7px 14px",
					background: "#f0f4e0",
					color: "#6b7a00",
					borderRadius: "4px",
					textDecoration: "none",
					fontSize: "11px",
					fontFamily: "Arial Black, Arial, sans-serif",
					textTransform: "uppercase"
				},
				children: "Bewerk"
			}),
			/* @__PURE__ */ jsx("button", {
				onClick: onDelete,
				style: {
					padding: "7px 14px",
					background: "#fef2f2",
					color: "#dc2626",
					border: "none",
					borderRadius: "4px",
					cursor: "pointer",
					fontSize: "11px",
					fontFamily: "Arial Black, Arial, sans-serif",
					textTransform: "uppercase"
				},
				children: "Verwijder"
			})
		]
	});
}
function articleCollectionConfig(type = "blog") {
	const isProject = type === "projects";
	return {
		sectionKey: isProject ? "projecten" : "blog",
		title: isProject ? "Projecten" : "Blog",
		singular: isProject ? "project" : "blogpost",
		newLabel: isProject ? "Nieuw project" : "Nieuwe blogpost",
		editTitle: isProject ? "Project Bewerken" : "Blogpost Bewerken",
		newTitle: isProject ? "Nieuw Project" : "Nieuwe Blogpost",
		baseAdminPath: isProject ? "/admin/projecten" : "/admin/blog",
		publicBasePath: isProject ? "/projecten" : "/blog",
		slugFallback: isProject ? "project" : "blog-post"
	};
}
function BlogListPage({ type = "blog" }) {
	const config = articleCollectionConfig(type);
	const { cms, updateCms } = useCms();
	const localizationSettings = getLocalizationSettings(cms.websiteSettings || {});
	const enabledLocales = localizationSettings.enabled ? localizationSettings.locales || ["nl", "en"] : ["nl"];
	const [locale, setLocale] = useState("nl");
	const blogItems = useMemo(() => getLocalizedSectionValue(cms, locale, config.sectionKey) || [], [
		cms,
		locale,
		config.sectionKey
	]);
	useEffect(() => {
		if (!enabledLocales.includes(locale)) setLocale("nl");
	}, [enabledLocales, locale]);
	const isProjects = type === "projects";
	const [headerOpen, setHeaderOpen] = useState(false);
	const projectsPage = (cms.pages || []).find((p) => p.key === "projects") || {};
	const [heroTitle, setHeroTitle] = useState(projectsPage.heroTitle || "PROJECTEN");
	const [heroSubtitle, setHeroSubtitle] = useState(projectsPage.heroSubtitle || "Gerealiseerde metaalprojecten, constructies en maatwerk uit de werkplaats van FerroWorks in Boskoop — geleverd door heel Zuid-Holland en de Randstad.");
	const [heroImage, setHeroImage] = useState(projectsPage.heroImage || "");
	const [headerSaved, setHeaderSaved] = useState("");
	useEffect(() => {
		if (isProjects) {
			const pp = (cms.pages || []).find((p) => p.key === "projects") || {};
			setHeroTitle(pp.heroTitle || "PROJECTEN");
			setHeroSubtitle(pp.heroSubtitle || "Gerealiseerde metaalprojecten, constructies en maatwerk uit de werkplaats van FerroWorks in Boskoop — geleverd door heel Zuid-Holland en de Randstad.");
			setHeroImage(pp.heroImage || "");
		}
	}, [cms, isProjects]);
	const saveHeader = async () => {
		if (await updateCms("pages", (cms.pages || []).map((p) => p.key === "projects" ? {
			...p,
			heroTitle,
			heroSubtitle,
			heroImage
		} : p))) {
			setHeaderSaved("Pagina header opgeslagen.");
			window.setTimeout(() => setHeaderSaved(""), 1600);
		}
	};
	const handleDelete = async (slug) => {
		if (locale !== "nl") {
			window.alert("Items aanmaken of verwijderen doe je in de Nederlandse basiscontent. Gebruik EN alleen voor vertalingen.");
			return;
		}
		if (!window.confirm(`Weet je zeker dat je deze ${config.singular} wilt verwijderen?`)) return;
		const updated = (Array.isArray(cms[config.sectionKey]) ? cms[config.sectionKey] : []).filter((item, idx) => {
			return (item.slug || item.id || makeSlug(item.title) || `item-${idx + 1}`) !== slug && makeSlug(item.title) !== slug && item.id !== slug && item.slug !== slug;
		});
		await updateCms(config.sectionKey, updated);
	};
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx(SectionHeader, {
			title: config.title,
			sub: locale === "nl" ? `Elke ${config.singular} heeft een eigen create- en editpagina` : `Je bewerkt nu alleen de Engelse vertalingen van bestaande ${(config.title || "").toLowerCase()}`,
			action: /* @__PURE__ */ jsxs("div", {
				style: {
					display: "flex",
					gap: "12px",
					alignItems: "center"
				},
				children: [/* @__PURE__ */ jsx(LocaleToggle, {
					enabled: localizationSettings.enabled,
					locale,
					onChange: setLocale
				}), locale === "nl" ? /* @__PURE__ */ jsx(Link, {
					to: `${config.baseAdminPath}/new`,
					style: { textDecoration: "none" },
					children: /* @__PURE__ */ jsx(PrimaryButton, {
						type: "button",
						children: config.newLabel
					})
				}) : null]
			})
		}),
		isProjects && /* @__PURE__ */ jsxs(Card, {
			style: {
				padding: "18px 22px",
				marginBottom: "20px"
			},
			children: [/* @__PURE__ */ jsxs("div", {
				style: {
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					cursor: "pointer"
				},
				onClick: () => setHeaderOpen(!headerOpen),
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontSize: "13px",
						textTransform: "uppercase",
						color: "#1c1c1c"
					},
					children: "Pagina Banner & Hero Afbeelding"
				}), /* @__PURE__ */ jsx("div", {
					style: {
						color: "#888",
						fontSize: "12px",
						marginTop: "2px"
					},
					children: "Beheer de hoofdtitel, subtitel en achtergrondafbeelding van de /projecten overzichtspagina."
				})] }), /* @__PURE__ */ jsx("button", {
					type: "button",
					style: {
						background: "#f0f0f0",
						border: "none",
						borderRadius: "4px",
						padding: "6px 12px",
						cursor: "pointer",
						color: "#1c1c1c",
						fontFamily: "Arial Black, Arial, sans-serif",
						fontSize: "11px",
						textTransform: "uppercase"
					},
					children: headerOpen ? "Inklappen ▲" : "Bewerken ▼"
				})]
			}), headerOpen && /* @__PURE__ */ jsxs("div", {
				style: {
					display: "grid",
					gap: "16px",
					marginTop: "18px",
					paddingTop: "18px",
					borderTop: "1px solid #f0f0f0"
				},
				children: [
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "grid",
							gridTemplateColumns: "1fr 1fr",
							gap: "16px"
						},
						children: [/* @__PURE__ */ jsx(FormField, {
							label: "Hero titel",
							value: heroTitle,
							onChange: setHeroTitle
						}), /* @__PURE__ */ jsx(FormField, {
							label: "Hero subtitel",
							value: heroSubtitle,
							onChange: setHeroSubtitle
						})]
					}),
					/* @__PURE__ */ jsx(ImageUpload, {
						label: "Hero achtergrond afbeelding (bovenaan)",
						value: heroImage,
						onChange: setHeroImage
					}),
					/* @__PURE__ */ jsx(SaveBar, {
						saving: false,
						message: headerSaved,
						onSave: saveHeader
					})
				]
			})]
		}),
		/* @__PURE__ */ jsxs(Card, { children: [
			/* @__PURE__ */ jsxs("div", {
				className: "admin-table-row admin-hide-on-mobile",
				style: {
					padding: "20px 22px",
					borderBottom: "1px solid #f2f2f2",
					fontSize: "11px",
					color: "#bbb",
					fontFamily: "Arial Black, Arial, sans-serif",
					textTransform: "uppercase"
				},
				children: [
					/* @__PURE__ */ jsx("div", { children: "Titel" }),
					/* @__PURE__ */ jsx("div", { children: "Categorie" }),
					/* @__PURE__ */ jsx("div", { children: "Status" }),
					/* @__PURE__ */ jsx("div", {
						style: { textAlign: "right" },
						children: "Acties"
					})
				]
			}),
			(blogItems || []).map((post, idx) => {
				const itemSlug = post.slug || post.id || `item-${idx + 1}`;
				const itemExcerpt = post.excerpt || post.desc || post.description || "";
				return /* @__PURE__ */ jsxs("div", {
					className: "admin-table-row",
					style: {
						padding: "18px 22px",
						borderBottom: "1px solid #f5f5f5",
						alignItems: "center"
					},
					children: [
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
							style: {
								fontFamily: "Arial Black, Arial, sans-serif",
								fontSize: "13px",
								color: "#1c1c1c",
								marginBottom: "5px"
							},
							children: post.title || `Item ${idx + 1}`
						}), /* @__PURE__ */ jsx("div", {
							style: {
								fontSize: "12px",
								color: "#888"
							},
							children: stripHtml(itemExcerpt).slice(0, 120)
						})] }),
						/* @__PURE__ */ jsx("div", {
							style: {
								color: "#666",
								fontSize: "13px"
							},
							children: post.category || (type === "projects" ? "Maatwerk" : "Vakmanschap")
						}),
						/* @__PURE__ */ jsx("div", {
							style: {
								color: (post.status || "Gepubliceerd") === "Gepubliceerd" ? "#10b981" : "#999",
								fontSize: "11px",
								fontFamily: "Arial Black, Arial, sans-serif",
								textTransform: "uppercase"
							},
							children: post.status || "Gepubliceerd"
						}),
						/* @__PURE__ */ jsx(CollectionRowActions, {
							editTo: `${config.baseAdminPath}/${itemSlug}/edit`,
							publicTo: `${config.publicBasePath}/${itemSlug}`,
							onDelete: () => handleDelete(itemSlug)
						})
					]
				}, itemSlug);
			}),
			!blogItems?.length ? /* @__PURE__ */ jsxs("div", {
				style: {
					padding: "24px",
					color: "#999"
				},
				children: [
					"Nog geen ",
					(config.title || config.singular).toLowerCase(),
					"."
				]
			}) : null
		] })
	] });
}
function ServiceListPage() {
	const { cms, updateCms } = useCms();
	const localizationSettings = getLocalizationSettings(cms.websiteSettings || {});
	const enabledLocales = localizationSettings.enabled ? localizationSettings.locales || ["nl", "en"] : ["nl"];
	const [locale, setLocale] = useState("nl");
	const serviceItems = useMemo(() => getLocalizedSectionValue(cms, locale, "diensten") || [], [cms, locale]);
	useEffect(() => {
		if (!enabledLocales.includes(locale)) setLocale("nl");
	}, [enabledLocales, locale]);
	const [headerOpen, setHeaderOpen] = useState(false);
	const servicesPage = (cms.pages || []).find((p) => p.key === "services") || {};
	const [heroTitle, setHeroTitle] = useState(servicesPage.heroTitle || "ONZE DIENSTEN");
	const [heroSubtitle, setHeroSubtitle] = useState(servicesPage.heroSubtitle || "Van ontwerp en engineering tot productie, coating en montage — FerroWorks ontzorgt u volledig in metaalmaatwerk van A tot Z.");
	const [heroImage, setHeroImage] = useState(servicesPage.heroImage || "");
	const [headerSaved, setHeaderSaved] = useState("");
	useEffect(() => {
		const sp = (cms.pages || []).find((p) => p.key === "services") || {};
		setHeroTitle(sp.heroTitle || "ONZE DIENSTEN");
		setHeroSubtitle(sp.heroSubtitle || "Van ontwerp en engineering tot productie, coating en montage — FerroWorks ontzorgt u volledig in metaalmaatwerk van A tot Z.");
		setHeroImage(sp.heroImage || "");
	}, [cms]);
	const saveHeader = async () => {
		if (await updateCms("pages", (cms.pages || []).map((p) => p.key === "services" ? {
			...p,
			heroTitle,
			heroSubtitle,
			heroImage
		} : p))) {
			setHeaderSaved("Pagina header opgeslagen.");
			window.setTimeout(() => setHeaderSaved(""), 1600);
		}
	};
	const handleDelete = async (slug) => {
		if (locale !== "nl") {
			window.alert("Items aanmaken of verwijderen doe je in de Nederlandse basiscontent. Gebruik EN alleen voor vertalingen.");
			return;
		}
		if (!window.confirm("Weet je zeker dat je deze dienst wilt verwijderen?")) return;
		await updateCms("diensten", (cms.diensten || []).filter((item) => item.id !== slug));
	};
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx(SectionHeader, {
			title: "Diensten",
			sub: locale === "nl" ? "Elke dienst heeft een eigen create- en editpagina" : "Je bewerkt nu alleen de Engelse vertalingen van bestaande diensten",
			action: /* @__PURE__ */ jsxs("div", {
				style: {
					display: "flex",
					gap: "12px",
					alignItems: "center"
				},
				children: [/* @__PURE__ */ jsx(LocaleToggle, {
					enabled: localizationSettings.enabled,
					locale,
					onChange: setLocale
				}), locale === "nl" ? /* @__PURE__ */ jsx(Link, {
					to: "/admin/diensten/new",
					style: { textDecoration: "none" },
					children: /* @__PURE__ */ jsx(PrimaryButton, {
						type: "button",
						children: "Nieuwe dienst"
					})
				}) : null]
			})
		}),
		/* @__PURE__ */ jsxs(Card, {
			style: {
				padding: "18px 22px",
				marginBottom: "20px"
			},
			children: [/* @__PURE__ */ jsxs("div", {
				style: {
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					cursor: "pointer"
				},
				onClick: () => setHeaderOpen(!headerOpen),
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontSize: "13px",
						textTransform: "uppercase",
						color: "#1c1c1c"
					},
					children: "Pagina Banner & Hero Afbeelding"
				}), /* @__PURE__ */ jsx("div", {
					style: {
						color: "#888",
						fontSize: "12px",
						marginTop: "2px"
					},
					children: "Beheer de hoofdtitel, subtitel en achtergrondafbeelding van de /diensten overzichtspagina."
				})] }), /* @__PURE__ */ jsx("button", {
					type: "button",
					style: {
						background: "#f0f0f0",
						border: "none",
						borderRadius: "4px",
						padding: "6px 12px",
						cursor: "pointer",
						color: "#1c1c1c",
						fontFamily: "Arial Black, Arial, sans-serif",
						fontSize: "11px",
						textTransform: "uppercase"
					},
					children: headerOpen ? "Inklappen ▲" : "Bewerken ▼"
				})]
			}), headerOpen && /* @__PURE__ */ jsxs("div", {
				style: {
					display: "grid",
					gap: "16px",
					marginTop: "18px",
					paddingTop: "18px",
					borderTop: "1px solid #f0f0f0"
				},
				children: [
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "grid",
							gridTemplateColumns: "1fr 1fr",
							gap: "16px"
						},
						children: [/* @__PURE__ */ jsx(FormField, {
							label: "Hero titel",
							value: heroTitle,
							onChange: setHeroTitle
						}), /* @__PURE__ */ jsx(FormField, {
							label: "Hero subtitel",
							value: heroSubtitle,
							onChange: setHeroSubtitle
						})]
					}),
					/* @__PURE__ */ jsx(ImageUpload, {
						label: "Hero achtergrond afbeelding (bovenaan)",
						value: heroImage,
						onChange: setHeroImage
					}),
					/* @__PURE__ */ jsx(SaveBar, {
						saving: false,
						message: headerSaved,
						onSave: saveHeader
					})
				]
			})]
		}),
		/* @__PURE__ */ jsxs(Card, { children: [serviceItems.map((item) => /* @__PURE__ */ jsxs("div", {
			style: {
				padding: "18px 22px",
				borderBottom: "1px solid #f5f5f5",
				display: "grid",
				gridTemplateColumns: "90px 1.5fr 1fr 1fr",
				gap: "16px",
				alignItems: "center"
			},
			children: [
				/* @__PURE__ */ jsx("div", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						color: "#E31B23"
					},
					children: item.nr
				}),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontSize: "13px",
						color: "#1c1c1c",
						marginBottom: "5px"
					},
					children: item.title
				}), /* @__PURE__ */ jsx("div", {
					style: {
						fontSize: "12px",
						color: "#888"
					},
					children: item.subtitle
				})] }),
				/* @__PURE__ */ jsx("div", {
					style: {
						color: "#666",
						fontSize: "13px"
					},
					children: stripHtml(item.excerpt).slice(0, 90)
				}),
				/* @__PURE__ */ jsx(CollectionRowActions, {
					editTo: `/admin/diensten/${item.id}/edit`,
					publicTo: `/diensten/${item.id}`,
					onDelete: () => handleDelete(item.id)
				})
			]
		}, item.id)), !serviceItems.length ? /* @__PURE__ */ jsx("div", {
			style: {
				padding: "24px",
				color: "#999"
			},
			children: "Nog geen diensten."
		}) : null] })
	] });
}
function SectorListPage() {
	const { cms, updateCms } = useCms();
	const localizationSettings = getLocalizationSettings(cms.websiteSettings || {});
	const enabledLocales = localizationSettings.enabled ? localizationSettings.locales || ["nl", "en"] : ["nl"];
	const [locale, setLocale] = useState("nl");
	const sectorItems = useMemo(() => getLocalizedSectionValue(cms, locale, "sectoren") || [], [cms, locale]);
	useEffect(() => {
		if (!enabledLocales.includes(locale)) setLocale("nl");
	}, [enabledLocales, locale]);
	const [headerOpen, setHeaderOpen] = useState(false);
	const sectorsPage = (cms.pages || []).find((p) => p.key === "sectors" || p.path === "/sectoren") || {};
	const [heroTitle, setHeroTitle] = useState(sectorsPage.heroTitle || "STAAL, RVS & ALU IN ELKE SECTOR");
	const [heroSubtitle, setHeroSubtitle] = useState(sectorsPage.heroSubtitle || "FerroWorks levert maatwerk metaaloplossingen voor bouw, industrie, architectuur en maritieme toepassingen. Altijd vakkundig, altijd op maat.");
	const [heroImage, setHeroImage] = useState(sectorsPage.heroImage || "");
	const [headerSaved, setHeaderSaved] = useState("");
	useEffect(() => {
		const sp = (cms.pages || []).find((p) => p.key === "sectors" || p.path === "/sectoren") || {};
		setHeroTitle(sp.heroTitle || "STAAL, RVS & ALU IN ELKE SECTOR");
		setHeroSubtitle(sp.heroSubtitle || "FerroWorks levert maatwerk metaaloplossingen voor bouw, industrie, architectuur en maritieme toepassingen. Altijd vakkundig, altijd op maat.");
		setHeroImage(sp.heroImage || "");
	}, [cms]);
	const saveHeader = async () => {
		if (await updateCms("pages", (cms.pages || []).map((p) => p.key === "sectors" || p.path === "/sectoren" ? {
			...p,
			heroTitle,
			heroSubtitle,
			heroImage
		} : p))) {
			setHeaderSaved("Pagina header opgeslagen.");
			window.setTimeout(() => setHeaderSaved(""), 1600);
		}
	};
	const handleDelete = async (slug) => {
		if (locale !== "nl") {
			window.alert("Items aanmaken of verwijderen doe je in de Nederlandse basiscontent. Gebruik EN alleen voor vertalingen.");
			return;
		}
		if (!window.confirm("Weet je zeker dat je deze sector wilt verwijderen?")) return;
		await updateCms("sectoren", (cms.sectoren || []).filter((item) => item.id !== slug));
	};
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx(SectionHeader, {
			title: "Sectoren",
			sub: locale === "nl" ? "Elke sector heeft een eigen create- en editpagina" : "Je bewerkt nu alleen de Engelse vertalingen van bestaande sectoren",
			action: /* @__PURE__ */ jsxs("div", {
				style: {
					display: "flex",
					gap: "12px",
					alignItems: "center"
				},
				children: [/* @__PURE__ */ jsx(LocaleToggle, {
					enabled: localizationSettings.enabled,
					locale,
					onChange: setLocale
				}), locale === "nl" ? /* @__PURE__ */ jsx(Link, {
					to: "/admin/sectoren/new",
					style: { textDecoration: "none" },
					children: /* @__PURE__ */ jsx(PrimaryButton, {
						type: "button",
						children: "Nieuwe sector"
					})
				}) : null]
			})
		}),
		/* @__PURE__ */ jsxs(Card, {
			style: {
				padding: "18px 22px",
				marginBottom: "20px"
			},
			children: [/* @__PURE__ */ jsxs("div", {
				style: {
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					cursor: "pointer"
				},
				onClick: () => setHeaderOpen(!headerOpen),
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontSize: "13px",
						textTransform: "uppercase",
						color: "#1c1c1c"
					},
					children: "Pagina Banner & Hero Afbeelding"
				}), /* @__PURE__ */ jsx("div", {
					style: {
						color: "#888",
						fontSize: "12px",
						marginTop: "2px"
					},
					children: "Beheer de hoofdtitel, subtitel en achtergrondafbeelding van de /sectoren overzichtspagina."
				})] }), /* @__PURE__ */ jsx("button", {
					type: "button",
					style: {
						background: "#f0f0f0",
						border: "none",
						borderRadius: "4px",
						padding: "6px 12px",
						cursor: "pointer",
						color: "#1c1c1c",
						fontFamily: "Arial Black, Arial, sans-serif",
						fontSize: "11px",
						textTransform: "uppercase"
					},
					children: headerOpen ? "Inklappen ▲" : "Bewerken ▼"
				})]
			}), headerOpen && /* @__PURE__ */ jsxs("div", {
				style: {
					display: "grid",
					gap: "16px",
					marginTop: "18px",
					paddingTop: "18px",
					borderTop: "1px solid #f0f0f0"
				},
				children: [
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "grid",
							gridTemplateColumns: "1fr 1fr",
							gap: "16px"
						},
						children: [/* @__PURE__ */ jsx(FormField, {
							label: "Hero titel",
							value: heroTitle,
							onChange: setHeroTitle
						}), /* @__PURE__ */ jsx(FormField, {
							label: "Hero subtitel",
							value: heroSubtitle,
							onChange: setHeroSubtitle
						})]
					}),
					/* @__PURE__ */ jsx(ImageUpload, {
						label: "Hero achtergrond afbeelding (bovenaan)",
						value: heroImage,
						onChange: setHeroImage
					}),
					/* @__PURE__ */ jsx(SaveBar, {
						saving: false,
						message: headerSaved,
						onSave: saveHeader
					})
				]
			})]
		}),
		/* @__PURE__ */ jsxs(Card, { children: [sectorItems.map((item) => /* @__PURE__ */ jsxs("div", {
			className: "admin-table-row-4",
			style: {
				padding: "18px 22px",
				borderBottom: "1px solid #f5f5f5",
				alignItems: "center"
			},
			children: [
				/* @__PURE__ */ jsx("div", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						color: "#E31B23"
					},
					children: item.nr
				}),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontSize: "13px",
						color: "#1c1c1c",
						marginBottom: "5px"
					},
					children: item.naam
				}), /* @__PURE__ */ jsx("div", {
					style: {
						fontSize: "12px",
						color: "#888"
					},
					children: item.tagline
				})] }),
				/* @__PURE__ */ jsx(CollectionRowActions, {
					editTo: `/admin/sectoren/${item.id}/edit`,
					onDelete: () => handleDelete(item.id)
				})
			]
		}, item.id)), !sectorItems.length ? /* @__PURE__ */ jsx("div", {
			style: {
				padding: "24px",
				color: "#999"
			},
			children: "Nog geen sectoren."
		}) : null] })
	] });
}
function BlogFormPage({ type = "blog" }) {
	const config = articleCollectionConfig(type);
	const { slug } = useParams();
	const { cms, updateCms } = useCms();
	const navigate = useNavigate();
	const editing = Boolean(slug);
	const localizationSettings = getLocalizationSettings(cms.websiteSettings || {});
	const enabledLocales = localizationSettings.enabled ? localizationSettings.locales || ["nl", "en"] : ["nl"];
	const [locale, setLocale] = useState("nl");
	const blogItems = useMemo(() => getLocalizedSectionValue(cms, locale, config.sectionKey) || [], [
		cms,
		locale,
		config.sectionKey
	]);
	const source = useMemo(() => {
		return blogItems.find((item, idx) => {
			return (item.slug || item.id || makeSlug(item.title) || `item-${idx + 1}`) === slug || makeSlug(item.title) === slug || item.id === slug || item.slug === slug;
		});
	}, [blogItems, slug]);
	const [form, setForm] = useState({
		title: "",
		slug: "",
		category: "",
		regio: "",
		date: "",
		readTime: "",
		status: "Gepubliceerd",
		featured: false,
		excerpt: "",
		body: "",
		tags: "",
		image: "",
		seoTitle: "",
		seoDescription: ""
	});
	const [saving, setSaving] = useState(false);
	const [message, setMessage] = useState("");
	useEffect(() => {
		if (!enabledLocales.includes(locale)) setLocale("nl");
	}, [enabledLocales, locale]);
	useEffect(() => {
		if (source) setForm({
			title: source.title || "",
			slug: source.slug || source.id || makeSlug(source.title),
			category: source.category || "",
			regio: source.regio || source.region || "",
			date: source.date || "",
			readTime: source.readTime || "",
			status: source.status || "Gepubliceerd",
			featured: Boolean(source.featured),
			excerpt: source.excerpt || source.desc || source.description || "",
			body: source.body || source.desc || source.description || "",
			tags: toTagInput(source.tags),
			image: source.image || "",
			seoTitle: source.seoTitle || "",
			seoDescription: source.seoDescription || ""
		});
	}, [source]);
	if (editing && !source) return /* @__PURE__ */ jsx(Navigate, {
		to: config.baseAdminPath,
		replace: true
	});
	const setField = (key) => (value) => setForm((prev) => ({
		...prev,
		[key]: value
	}));
	const save = async () => {
		if (!form.title.trim()) {
			setMessage("Vul eerst een titel in.");
			return;
		}
		if (!editing && locale !== "nl") {
			window.alert("Nieuwe items maak je eerst in NL aan. Daarna kun je hier de EN-vertaling invullen.");
			return;
		}
		setSaving(true);
		const finalSlug = locale === "nl" ? makeSlug(form.slug || form.title, config.slugFallback) : source?.slug || source?.id || slug;
		const payload = {
			...form,
			id: finalSlug,
			slug: finalSlug,
			desc: form.excerpt || form.body,
			description: form.excerpt || form.body,
			tags: parseTags(form.tags)
		};
		const items = editing ? blogItems.map((item, idx) => {
			return (item.slug || item.id || makeSlug(item.title) || `item-${idx + 1}`) === slug || makeSlug(item.title) === slug || item.id === slug || item.slug === slug ? {
				...item,
				...payload,
				id: finalSlug,
				slug: finalSlug
			} : item;
		}) : [...blogItems, {
			...payload,
			id: finalSlug,
			slug: finalSlug
		}];
		const ok = locale === "nl" ? await updateCms(config.sectionKey, items) : await updateCms("websiteSettings", buildLocalizedWebsiteSettings(cms.websiteSettings, locale, config.sectionKey, items));
		setSaving(false);
		if (ok) {
			setMessage(`${config.singular} opgeslagen.`);
			navigate(config.baseAdminPath);
		} else setMessage("Opslaan mislukt. Controleer de melding bovenaan en probeer opnieuw.");
	};
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(SectionHeader, {
		title: editing ? config.editTitle : config.newTitle,
		sub: locale === "nl" ? "Titel, inhoud, rich text en SEO op een eigen pagina" : `Je bewerkt nu de Engelse vertaling van deze ${config.singular}`,
		action: /* @__PURE__ */ jsx(LocaleToggle, {
			enabled: localizationSettings.enabled,
			locale,
			onChange: setLocale
		})
	}), /* @__PURE__ */ jsxs(Card, {
		style: {
			padding: "28px",
			maxWidth: "980px"
		},
		children: [/* @__PURE__ */ jsxs("div", {
			style: {
				display: "grid",
				gap: "18px"
			},
			children: [
				/* @__PURE__ */ jsxs("div", {
					style: {
						display: "grid",
						gridTemplateColumns: "1.3fr 1fr",
						gap: "16px"
					},
					children: [/* @__PURE__ */ jsx(FormField, {
						label: "Titel",
						value: form.title,
						onChange: setField("title")
					}), /* @__PURE__ */ jsx(FormField, {
						label: "Slug",
						value: form.slug,
						onChange: setField("slug"),
						placeholder: "automatisch uit titel"
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					style: {
						display: "grid",
						gridTemplateColumns: type === "projects" ? "1fr 1fr 160px" : "1fr 160px 160px 160px",
						gap: "16px"
					},
					children: [
						/* @__PURE__ */ jsx(FormField, {
							label: "Categorie",
							value: form.category,
							onChange: setField("category"),
							placeholder: type === "projects" ? "Bouw & Utiliteit" : "Vakmanschap"
						}),
						type === "projects" ? /* @__PURE__ */ jsx(FormField, {
							label: "Regio / Locatie",
							value: form.regio,
							onChange: setField("regio"),
							placeholder: "Amsterdam / Boskoop"
						}) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(FormField, {
							label: "Datum",
							value: form.date,
							onChange: setField("date"),
							placeholder: "17 april 2026"
						}), /* @__PURE__ */ jsx(FormField, {
							label: "Leestijd",
							value: form.readTime,
							onChange: setField("readTime"),
							placeholder: "4 min"
						})] }),
						/* @__PURE__ */ jsx(SelectField, {
							label: "Status",
							value: form.status,
							onChange: setField("status"),
							options: [{
								value: "Concept",
								label: "Concept"
							}, {
								value: "Gepubliceerd",
								label: "Gepubliceerd"
							}]
						})
					]
				}),
				/* @__PURE__ */ jsx(CheckboxField, {
					label: type === "projects" ? "Uitgelicht project" : "Uitgelichte blogpost",
					checked: form.featured,
					onChange: setField("featured")
				}),
				/* @__PURE__ */ jsx(FormField, {
					label: "Korte samenvatting (Excerpt)",
					value: form.excerpt,
					onChange: setField("excerpt"),
					multiline: true,
					rows: 3
				}),
				/* @__PURE__ */ jsx(RichTextEditor, {
					label: "Volledige beschrijving / inhoud",
					value: form.body,
					onChange: setField("body")
				}),
				/* @__PURE__ */ jsx(FormField, {
					label: "Tags",
					value: form.tags,
					onChange: setField("tags"),
					placeholder: "Lassen, EN-1090, Kwaliteit"
				}),
				/* @__PURE__ */ jsx(ImageUpload, {
					label: "Uitgelichte afbeelding",
					value: form.image,
					onChange: setField("image")
				}),
				/* @__PURE__ */ jsxs(Card, {
					style: {
						padding: "18px",
						background: "#fafafa",
						boxShadow: "none"
					},
					children: [/* @__PURE__ */ jsx("div", {
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "12px",
							textTransform: "uppercase",
							color: "#1c1c1c",
							marginBottom: "16px"
						},
						children: "SEO Meta Info"
					}), /* @__PURE__ */ jsxs("div", {
						style: {
							display: "grid",
							gap: "16px"
						},
						children: [/* @__PURE__ */ jsx(FormField, {
							label: "Meta title",
							value: form.seoTitle,
							onChange: setField("seoTitle")
						}), /* @__PURE__ */ jsx(FormField, {
							label: "Meta description",
							value: form.seoDescription,
							onChange: setField("seoDescription"),
							multiline: true,
							rows: 3
						})]
					})]
				})
			]
		}), /* @__PURE__ */ jsx(SaveBar, {
			saving,
			message,
			onSave: save,
			saveLabel: editing ? "Wijzigingen opslaan" : `${config.singular} aanmaken`
		})]
	})] });
}
function ServiceFormPage() {
	const { slug } = useParams();
	const { cms, updateCms } = useCms();
	const navigate = useNavigate();
	const editing = Boolean(slug);
	const localizationSettings = getLocalizationSettings(cms.websiteSettings || {});
	const enabledLocales = localizationSettings.enabled ? localizationSettings.locales || ["nl", "en"] : ["nl"];
	const [locale, setLocale] = useState("nl");
	const serviceItems = useMemo(() => getLocalizedSectionValue(cms, locale, "diensten") || [], [cms, locale]);
	const source = useMemo(() => serviceItems.find((item) => item.id === slug), [serviceItems, slug]);
	const [form, setForm] = useState({
		nr: "",
		title: "",
		subtitle: "",
		slug: "",
		excerpt: "",
		checklist: "",
		body: "",
		image: "",
		seoTitle: "",
		seoDescription: ""
	});
	const [saving, setSaving] = useState(false);
	const [message, setMessage] = useState("");
	useEffect(() => {
		if (!enabledLocales.includes(locale)) setLocale("nl");
	}, [enabledLocales, locale]);
	useEffect(() => {
		if (source) setForm({
			nr: source.nr || "",
			title: source.title || "",
			subtitle: source.subtitle || "",
			slug: source.id || "",
			excerpt: source.excerpt || "",
			checklist: source.checklist || "",
			body: source.body || "",
			image: source.image || "",
			seoTitle: source.seoTitle || "",
			seoDescription: source.seoDescription || ""
		});
	}, [source]);
	if (editing && !source) return /* @__PURE__ */ jsx(Navigate, {
		to: "/admin/diensten",
		replace: true
	});
	const setField = (key) => (value) => setForm((prev) => ({
		...prev,
		[key]: value
	}));
	const save = async () => {
		if (!form.title.trim()) {
			setMessage("Vul eerst een titel in.");
			return;
		}
		if (!editing && locale !== "nl") {
			window.alert("Nieuwe items maak je eerst in NL aan. Daarna kun je hier de EN-vertaling invullen.");
			return;
		}
		setSaving(true);
		const finalSlug = locale === "nl" ? makeSlug(form.slug || form.title, "dienst") : source?.id || slug;
		const payload = {
			...form,
			id: finalSlug
		};
		const items = editing ? serviceItems.map((item) => item.id === slug ? payload : item) : [...serviceItems, payload];
		const ok = locale === "nl" ? await updateCms("diensten", items) : await updateCms("websiteSettings", buildLocalizedWebsiteSettings(cms.websiteSettings, locale, "diensten", items));
		setSaving(false);
		if (ok) {
			setMessage("Dienst opgeslagen.");
			navigate("/admin/diensten");
		} else setMessage("Opslaan mislukt. Controleer de melding bovenaan en probeer opnieuw.");
	};
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(SectionHeader, {
		title: editing ? "Dienst Bewerken" : "Nieuwe Dienst",
		sub: locale === "nl" ? "Eigen pagina voor inhoud, checklist en SEO" : "Je bewerkt nu de Engelse vertaling van deze dienst",
		action: /* @__PURE__ */ jsx(LocaleToggle, {
			enabled: localizationSettings.enabled,
			locale,
			onChange: setLocale
		})
	}), /* @__PURE__ */ jsxs(Card, {
		style: {
			padding: "28px",
			maxWidth: "980px"
		},
		children: [/* @__PURE__ */ jsxs("div", {
			style: {
				display: "grid",
				gap: "18px"
			},
			children: [
				/* @__PURE__ */ jsxs("div", {
					style: {
						display: "grid",
						gridTemplateColumns: "120px 1.4fr 1fr",
						gap: "16px"
					},
					children: [
						/* @__PURE__ */ jsx(FormField, {
							label: "Nummer",
							value: form.nr,
							onChange: setField("nr")
						}),
						/* @__PURE__ */ jsx(FormField, {
							label: "Titel",
							value: form.title,
							onChange: setField("title")
						}),
						/* @__PURE__ */ jsx(FormField, {
							label: "Slug",
							value: form.slug,
							onChange: setField("slug")
						})
					]
				}),
				/* @__PURE__ */ jsx(FormField, {
					label: "Subtitel",
					value: form.subtitle,
					onChange: setField("subtitle")
				}),
				/* @__PURE__ */ jsx(FormField, {
					label: "Korte beschrijving",
					value: form.excerpt,
					onChange: setField("excerpt"),
					multiline: true,
					rows: 3
				}),
				/* @__PURE__ */ jsx(FormField, {
					label: "Checklist (één per regel)",
					value: form.checklist,
					onChange: setField("checklist"),
					multiline: true,
					rows: 6
				}),
				/* @__PURE__ */ jsx(RichTextEditor, {
					label: "Beschrijving",
					value: form.body,
					onChange: setField("body")
				}),
				/* @__PURE__ */ jsx(ImageUpload, {
					label: "Afbeelding",
					value: form.image,
					onChange: setField("image")
				}),
				/* @__PURE__ */ jsxs(Card, {
					style: {
						padding: "18px",
						background: "#fafafa",
						boxShadow: "none"
					},
					children: [/* @__PURE__ */ jsx("div", {
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "12px",
							textTransform: "uppercase",
							color: "#1c1c1c",
							marginBottom: "16px"
						},
						children: "SEO Meta Info"
					}), /* @__PURE__ */ jsxs("div", {
						style: {
							display: "grid",
							gap: "16px"
						},
						children: [/* @__PURE__ */ jsx(FormField, {
							label: "Meta title",
							value: form.seoTitle,
							onChange: setField("seoTitle")
						}), /* @__PURE__ */ jsx(FormField, {
							label: "Meta description",
							value: form.seoDescription,
							onChange: setField("seoDescription"),
							multiline: true,
							rows: 3
						})]
					})]
				})
			]
		}), /* @__PURE__ */ jsx(SaveBar, {
			saving,
			message,
			onSave: save,
			saveLabel: editing ? "Wijzigingen opslaan" : "Dienst aanmaken"
		})]
	})] });
}
function SectorFormPage() {
	const { slug } = useParams();
	const { cms, updateCms } = useCms();
	const navigate = useNavigate();
	const editing = Boolean(slug);
	const localizationSettings = getLocalizationSettings(cms.websiteSettings || {});
	const enabledLocales = localizationSettings.enabled ? localizationSettings.locales || ["nl", "en"] : ["nl"];
	const [locale, setLocale] = useState("nl");
	const sectorItems = useMemo(() => getLocalizedSectionValue(cms, locale, "sectoren") || [], [cms, locale]);
	const source = useMemo(() => sectorItems.find((item) => item.id === slug), [sectorItems, slug]);
	const [form, setForm] = useState({
		nr: "",
		naam: "",
		tagline: "",
		slug: "",
		description: "",
		intro: "",
		items: "",
		image: "",
		seoTitle: "",
		seoDescription: ""
	});
	const [saving, setSaving] = useState(false);
	const [message, setMessage] = useState("");
	useEffect(() => {
		if (!enabledLocales.includes(locale)) setLocale("nl");
	}, [enabledLocales, locale]);
	useEffect(() => {
		if (source) setForm({
			nr: source.nr || "",
			naam: source.naam || "",
			tagline: source.tagline || "",
			slug: source.id || "",
			description: source.description || "",
			intro: source.intro || "",
			items: source.items || "",
			image: source.image || "",
			seoTitle: source.seoTitle || "",
			seoDescription: source.seoDescription || ""
		});
	}, [source]);
	if (editing && !source) return /* @__PURE__ */ jsx(Navigate, {
		to: "/admin/sectoren",
		replace: true
	});
	const setField = (key) => (value) => setForm((prev) => ({
		...prev,
		[key]: value
	}));
	const save = async () => {
		if (!editing && locale !== "nl") {
			window.alert("Nieuwe items maak je eerst in NL aan. Daarna kun je hier de EN-vertaling invullen.");
			return;
		}
		setSaving(true);
		const finalSlug = locale === "nl" ? makeSlug(form.slug || form.naam, "sector") : source?.id || slug;
		const payload = {
			...form,
			id: finalSlug
		};
		const items = editing ? sectorItems.map((item) => item.id === slug ? payload : item) : [...sectorItems, payload];
		const ok = locale === "nl" ? await updateCms("sectoren", items) : await updateCms("websiteSettings", buildLocalizedWebsiteSettings(cms.websiteSettings, locale, "sectoren", items));
		setSaving(false);
		if (ok) {
			setMessage("Sector opgeslagen.");
			navigate("/admin/sectoren");
		}
	};
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(SectionHeader, {
		title: editing ? "Sector Bewerken" : "Nieuwe Sector",
		sub: locale === "nl" ? "Eigen pagina voor sectorinformatie en SEO" : "Je bewerkt nu de Engelse vertaling van deze sector",
		action: /* @__PURE__ */ jsx(LocaleToggle, {
			enabled: localizationSettings.enabled,
			locale,
			onChange: setLocale
		})
	}), /* @__PURE__ */ jsxs(Card, {
		style: {
			padding: "28px",
			maxWidth: "980px"
		},
		children: [/* @__PURE__ */ jsxs("div", {
			style: {
				display: "grid",
				gap: "18px"
			},
			children: [
				/* @__PURE__ */ jsxs("div", {
					style: {
						display: "grid",
						gridTemplateColumns: "120px 1.4fr 1fr",
						gap: "16px"
					},
					children: [
						/* @__PURE__ */ jsx(FormField, {
							label: "Nummer",
							value: form.nr,
							onChange: setField("nr")
						}),
						/* @__PURE__ */ jsx(FormField, {
							label: "Naam",
							value: form.naam,
							onChange: setField("naam")
						}),
						/* @__PURE__ */ jsx(FormField, {
							label: "Slug",
							value: form.slug,
							onChange: setField("slug")
						})
					]
				}),
				/* @__PURE__ */ jsx(FormField, {
					label: "Tagline",
					value: form.tagline,
					onChange: setField("tagline")
				}),
				/* @__PURE__ */ jsx(RichTextEditor, {
					label: "Korte beschrijving",
					value: form.description,
					onChange: setField("description")
				}),
				/* @__PURE__ */ jsx(RichTextEditor, {
					label: "Intro",
					value: form.intro,
					onChange: setField("intro")
				}),
				/* @__PURE__ */ jsx(FormField, {
					label: "USP / items (één per regel)",
					value: form.items,
					onChange: setField("items"),
					multiline: true,
					rows: 6
				}),
				/* @__PURE__ */ jsx(ImageUpload, {
					label: "Afbeelding",
					value: form.image,
					onChange: setField("image")
				}),
				/* @__PURE__ */ jsxs(Card, {
					style: {
						padding: "18px",
						background: "#fafafa",
						boxShadow: "none"
					},
					children: [/* @__PURE__ */ jsx("div", {
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "12px",
							textTransform: "uppercase",
							color: "#1c1c1c",
							marginBottom: "16px"
						},
						children: "SEO Meta Info"
					}), /* @__PURE__ */ jsxs("div", {
						style: {
							display: "grid",
							gap: "16px"
						},
						children: [/* @__PURE__ */ jsx(FormField, {
							label: "Meta title",
							value: form.seoTitle,
							onChange: setField("seoTitle")
						}), /* @__PURE__ */ jsx(FormField, {
							label: "Meta description",
							value: form.seoDescription,
							onChange: setField("seoDescription"),
							multiline: true,
							rows: 3
						})]
					})]
				})
			]
		}), /* @__PURE__ */ jsx(SaveBar, {
			saving,
			message,
			onSave: save,
			saveLabel: editing ? "Wijzigingen opslaan" : "Sector aanmaken"
		})]
	})] });
}
function PagesPage() {
	const { cms, updateCms } = useCms();
	const localizationSettings = getLocalizationSettings(cms.websiteSettings || {});
	const enabledLocales = localizationSettings.enabled ? localizationSettings.locales || ["nl", "en"] : ["nl"];
	const [locale, setLocale] = useState("nl");
	const [pages, setPages] = useState(cms.pages || []);
	const [activeKey, setActiveKey] = useState((cms.pages || [])[0]?.key || "");
	const [saved, setSaved] = useState("");
	useEffect(() => {
		if (!enabledLocales.includes(locale)) setLocale("nl");
	}, [enabledLocales, locale]);
	useEffect(() => {
		const localizedPages = getLocalizedSectionValue(cms, locale, "pages") || [];
		setPages(localizedPages);
		if (!localizedPages.some((item) => item.key === activeKey)) setActiveKey(localizedPages[0]?.key || "");
	}, [
		activeKey,
		cms,
		locale
	]);
	const activePage = pages.find((item) => item.key === activeKey) || pages[0];
	const isLegalPage = ["privacy", "terms"].includes(activePage?.key);
	const updatePage = (field, value) => {
		setPages((prev) => prev.map((item) => item.key === activePage.key ? {
			...item,
			[field]: value
		} : item));
	};
	const save = async () => {
		if (locale === "nl" ? await updateCms("pages", pages) : await updateCms("websiteSettings", buildLocalizedWebsiteSettings(cms.websiteSettings, locale, "pages", pages))) {
			setSaved("Pagina-instellingen opgeslagen.");
			window.setTimeout(() => setSaved(""), 1600);
		}
	};
	if (!activePage) return null;
	return /* @__PURE__ */ jsxs("div", {
		style: {
			display: "grid",
			gridTemplateColumns: "320px minmax(0, 1fr)",
			gap: "24px"
		},
		children: [/* @__PURE__ */ jsxs("div", { children: [
			/* @__PURE__ */ jsx(SectionHeader, {
				title: "Pages",
				sub: "SEO, indexatie en statische pagina-inhoud"
			}),
			/* @__PURE__ */ jsxs("div", {
				style: {
					display: "flex",
					justifyContent: "space-between",
					gap: "12px",
					alignItems: "center",
					marginBottom: "18px"
				},
				children: [/* @__PURE__ */ jsx("div", {
					style: {
						color: "#888",
						fontSize: "12px",
						lineHeight: 1.6
					},
					children: localizationSettings.enabled ? "Kies of je Nederlandse of Engelse paginacontent wilt bewerken." : "Meertaligheid staat uit. Alleen Nederlandse paginacontent is actief."
				}), /* @__PURE__ */ jsx(LocaleToggle, {
					enabled: localizationSettings.enabled,
					locale,
					onChange: setLocale
				})]
			}),
			/* @__PURE__ */ jsx(Card, { children: pages.map((page) => /* @__PURE__ */ jsxs("button", {
				type: "button",
				onClick: () => setActiveKey(page.key),
				style: {
					width: "100%",
					textAlign: "left",
					padding: "18px 20px",
					border: "none",
					borderBottom: "1px solid #f2f2f2",
					background: page.key === activeKey ? "#f8fbeb" : "#fff",
					cursor: "pointer"
				},
				children: [/* @__PURE__ */ jsx("div", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontSize: "12px",
						textTransform: "uppercase",
						color: "#1c1c1c",
						marginBottom: "4px"
					},
					children: page.name
				}), /* @__PURE__ */ jsx("div", {
					style: {
						color: "#888",
						fontSize: "12px"
					},
					children: page.path
				})]
			}, page.key)) })
		] }), /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs(Card, {
			style: { padding: "28px" },
			children: [/* @__PURE__ */ jsxs("div", {
				style: {
					display: "grid",
					gap: "18px"
				},
				children: [
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "grid",
							gridTemplateColumns: "1fr 220px",
							gap: "16px"
						},
						children: [/* @__PURE__ */ jsx(FormField, {
							label: "Naam",
							value: activePage.name,
							onChange: (value) => updatePage("name", value)
						}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(FieldLabel, { children: "Path" }), /* @__PURE__ */ jsx("div", {
							style: {
								...baseInputStyle(),
								background: "#f7f7f7",
								color: "#666"
							},
							children: activePage.path
						})] })]
					}),
					/* @__PURE__ */ jsx(CheckboxField, {
						label: "Opnemen in index / sitemap",
						checked: activePage.isIndexed,
						onChange: (value) => updatePage("isIndexed", value)
					}),
					/* @__PURE__ */ jsx(FormField, {
						label: "Meta title",
						value: activePage.metaTitle,
						onChange: (value) => updatePage("metaTitle", value)
					}),
					/* @__PURE__ */ jsx(FormField, {
						label: "Meta description",
						value: activePage.metaDescription,
						onChange: (value) => updatePage("metaDescription", value),
						multiline: true,
						rows: 3
					}),
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "grid",
							gridTemplateColumns: "1fr 1fr",
							gap: "16px"
						},
						children: [/* @__PURE__ */ jsx(FormField, {
							label: "Hero title",
							value: activePage.heroTitle,
							onChange: (value) => updatePage("heroTitle", value)
						}), /* @__PURE__ */ jsx(FormField, {
							label: "Hero subtitle",
							value: activePage.heroSubtitle,
							onChange: (value) => updatePage("heroSubtitle", value)
						})]
					}),
					/* @__PURE__ */ jsx(ImageUpload, {
						label: "Hero achtergrond afbeelding",
						value: activePage.heroImage || "",
						onChange: (value) => updatePage("heroImage", value)
					}),
					isLegalPage ? /* @__PURE__ */ jsx(Card, {
						style: {
							padding: "18px",
							background: "#fafafa",
							boxShadow: "none"
						},
						children: /* @__PURE__ */ jsxs("div", {
							style: {
								display: "grid",
								gap: "16px"
							},
							children: [
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
									style: {
										fontFamily: "Arial Black, Arial, sans-serif",
										fontWeight: 900,
										fontSize: "12px",
										textTransform: "uppercase",
										color: "#1c1c1c",
										marginBottom: "8px"
									},
									children: "Juridisch document"
								}), /* @__PURE__ */ jsx("div", {
									style: {
										color: "#666",
										fontSize: "13px",
										lineHeight: 1.6
									},
									children: "Upload hier het officiële PDF-document voor deze juridische pagina. Op de website tonen we dit als nette documentkaart met duidelijke acties voor bekijken en downloaden."
								})] }),
								/* @__PURE__ */ jsxs("div", {
									style: {
										display: "grid",
										gridTemplateColumns: "1fr 1fr",
										gap: "16px"
									},
									children: [/* @__PURE__ */ jsx(FormField, {
										label: "PDF knoplabel",
										value: activePage.pdfLabel || "",
										onChange: (value) => updatePage("pdfLabel", value),
										placeholder: "Bekijk document"
									}), /* @__PURE__ */ jsx(FormField, {
										label: "PDF URL",
										value: activePage.pdfUrl || "",
										onChange: (value) => updatePage("pdfUrl", value),
										placeholder: "/uploads/document.pdf"
									})]
								}),
								activePage.pdfUrl ? /* @__PURE__ */ jsxs("div", {
									style: {
										display: "grid",
										gap: "8px"
									},
									children: [/* @__PURE__ */ jsx(FieldLabel, { children: "Bestandsnaam" }), /* @__PURE__ */ jsx("div", {
										style: {
											...baseInputStyle(),
											background: "#f7f7f7",
											color: "#666"
										},
										children: activePage.pdfUrl.split("/").pop()
									})]
								}) : null,
								/* @__PURE__ */ jsx(FileUpload, {
									label: "PDF upload",
									value: activePage.pdfUrl || "",
									onChange: (value) => updatePage("pdfUrl", value),
									accept: ".pdf,application/pdf",
									helper: "PDF bestanden tot 10 MB"
								}),
								/* @__PURE__ */ jsx(CheckboxField, {
									label: "Alleen download tonen, geen ingebedde preview",
									checked: Boolean(activePage.pdfDownloadOnly),
									onChange: (value) => updatePage("pdfDownloadOnly", value)
								})
							]
						})
					}) : null,
					["privacy", "terms"].includes(activePage.key) ? /* @__PURE__ */ jsx(RichTextEditor, {
						label: "Pagina-inhoud",
						value: activePage.body || "",
						onChange: (value) => updatePage("body", value)
					}) : null
				]
			}), /* @__PURE__ */ jsx(SaveBar, {
				saving: false,
				message: saved,
				onSave: save
			})]
		}) })]
	});
}
function StaffPage() {
	const [staff, setStaff] = useState([]);
	const [roles, setRoles] = useState([]);
	const [permissions, setPermissions] = useState([]);
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [saved, setSaved] = useState("");
	const [selectedId, setSelectedId] = useState("new");
	const blankForm = {
		id: "new",
		name: "",
		email: "",
		password: "",
		role: "editor",
		isActive: true,
		customPermissions: []
	};
	const [form, setForm] = useState(blankForm);
	const loadStaff = async () => {
		setLoading(true);
		try {
			const data = await api.getStaff();
			setStaff(data.items || []);
			setRoles(data.roles || []);
			setPermissions(data.permissions || []);
			if (selectedId !== "new" && !(data.items || []).some((item) => item.id === selectedId)) {
				setSelectedId("new");
				setForm(blankForm);
			}
		} catch (error) {
			window.alert(error.message || "Kon staff niet laden.");
		} finally {
			setLoading(false);
		}
	};
	useEffect(() => {
		loadStaff();
	}, []);
	const selectedRole = useMemo(() => roles.find((item) => item.key === form.role) || roles[0] || {
		key: "editor",
		permissions: []
	}, [roles, form.role]);
	const effectivePermissions = useMemo(() => {
		if ((selectedRole.permissions || []).includes("*")) return ["*"];
		return Array.from(new Set([...selectedRole.permissions || [], ...form.customPermissions || []]));
	}, [selectedRole, form.customPermissions]);
	const selectStaff = (item) => {
		if (!item) {
			setSelectedId("new");
			setForm(blankForm);
			return;
		}
		const basePermissions = item.role === "owner" ? [] : (roles.find((role) => role.key === item.role)?.permissions || []).filter((permission) => permission !== "*");
		const customPermissions = (item.permissions || []).filter((permission) => permission !== "*" && !basePermissions.includes(permission));
		setSelectedId(item.id);
		setForm({
			id: item.id,
			name: item.name || "",
			email: item.email || "",
			password: "",
			role: item.role || "editor",
			isActive: item.isActive !== false,
			customPermissions
		});
	};
	const togglePermission = (permissionKey) => {
		setForm((prev) => ({
			...prev,
			customPermissions: prev.customPermissions.includes(permissionKey) ? prev.customPermissions.filter((item) => item !== permissionKey) : [...prev.customPermissions, permissionKey]
		}));
	};
	const save = async () => {
		try {
			setSaving(true);
			const payload = {
				name: form.name,
				email: form.email,
				password: form.password,
				role: form.role,
				isActive: form.isActive,
				customPermissions: form.role === "owner" ? [] : form.customPermissions
			};
			if (selectedId === "new") await api.createStaff(payload);
			else await api.updateStaff(selectedId, payload);
			await loadStaff();
			setSaved(selectedId === "new" ? "Staff account aangemaakt." : "Staff account bijgewerkt.");
			window.setTimeout(() => setSaved(""), 1600);
			setForm((prev) => ({
				...prev,
				password: ""
			}));
			if (selectedId === "new") setSelectedId("new");
		} catch (error) {
			window.alert(error.message || "Opslaan mislukt.");
		} finally {
			setSaving(false);
		}
	};
	if (loading) return /* @__PURE__ */ jsx("div", {
		style: { color: "#666" },
		children: "Staff laden..."
	});
	return /* @__PURE__ */ jsxs("div", {
		style: {
			display: "grid",
			gridTemplateColumns: "320px minmax(0, 1fr)",
			gap: "24px"
		},
		children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(SectionHeader, {
			title: "Staff",
			sub: "Beheer teamaccounts, rollen en extra rechten",
			action: /* @__PURE__ */ jsx(PrimaryButton, {
				type: "button",
				onClick: () => selectStaff(null),
				children: "Nieuw account"
			})
		}), /* @__PURE__ */ jsx(Card, { children: staff.map((item) => /* @__PURE__ */ jsxs("button", {
			type: "button",
			onClick: () => selectStaff(item),
			style: {
				width: "100%",
				textAlign: "left",
				padding: "18px 20px",
				border: "none",
				borderBottom: "1px solid #f2f2f2",
				background: item.id === selectedId ? "#f8fbeb" : "#fff",
				cursor: "pointer"
			},
			children: [
				/* @__PURE__ */ jsxs("div", {
					style: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						gap: "12px"
					},
					children: [/* @__PURE__ */ jsx("div", {
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontSize: "12px",
							textTransform: "uppercase",
							color: "#1c1c1c"
						},
						children: item.name
					}), /* @__PURE__ */ jsx("div", {
						style: {
							fontSize: "10px",
							color: item.isActive ? "#10b981" : "#999",
							textTransform: "uppercase",
							fontFamily: "Arial Black, Arial, sans-serif"
						},
						children: item.isActive ? "Actief" : "Inactief"
					})]
				}),
				/* @__PURE__ */ jsx("div", {
					style: {
						color: "#888",
						fontSize: "12px",
						marginTop: "4px"
					},
					children: item.email
				}),
				/* @__PURE__ */ jsx("div", {
					style: {
						color: "#666",
						fontSize: "11px",
						marginTop: "8px",
						textTransform: "capitalize"
					},
					children: item.role
				})
			]
		}, item.id)) })] }), /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs(Card, {
			style: { padding: "28px" },
			children: [/* @__PURE__ */ jsxs("div", {
				style: {
					display: "grid",
					gap: "18px"
				},
				children: [
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "grid",
							gridTemplateColumns: "1fr 1fr",
							gap: "16px"
						},
						children: [/* @__PURE__ */ jsx(FormField, {
							label: "Naam",
							value: form.name,
							onChange: (value) => setForm((prev) => ({
								...prev,
								name: value
							}))
						}), /* @__PURE__ */ jsx(FormField, {
							label: "E-mail",
							value: form.email,
							onChange: (value) => setForm((prev) => ({
								...prev,
								email: value
							})),
							type: "email"
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "grid",
							gridTemplateColumns: "1fr 220px",
							gap: "16px"
						},
						children: [/* @__PURE__ */ jsx(FormField, {
							label: selectedId === "new" ? "Wachtwoord" : "Nieuw wachtwoord (optioneel)",
							value: form.password,
							onChange: (value) => setForm((prev) => ({
								...prev,
								password: value
							})),
							type: "password"
						}), /* @__PURE__ */ jsx(SelectField, {
							label: "Rol",
							value: form.role,
							onChange: (value) => setForm((prev) => ({
								...prev,
								role: value,
								customPermissions: []
							})),
							options: roles.map((role) => ({
								value: role.key,
								label: role.label
							}))
						})]
					}),
					/* @__PURE__ */ jsx(CheckboxField, {
						label: "Account actief",
						checked: form.isActive,
						onChange: (value) => setForm((prev) => ({
							...prev,
							isActive: value
						}))
					}),
					/* @__PURE__ */ jsxs(Card, {
						style: {
							padding: "18px",
							background: "#fafafa",
							boxShadow: "none"
						},
						children: [/* @__PURE__ */ jsx("div", {
							style: {
								fontFamily: "Arial Black, Arial, sans-serif",
								fontSize: "12px",
								textTransform: "uppercase",
								color: "#1c1c1c",
								marginBottom: "8px"
							},
							children: "Rolbeschrijving"
						}), /* @__PURE__ */ jsx("div", {
							style: {
								color: "#666",
								fontSize: "13px",
								lineHeight: 1.7
							},
							children: selectedRole.description || "Geen beschrijving beschikbaar."
						})]
					}),
					/* @__PURE__ */ jsxs(Card, {
						style: {
							padding: "18px",
							background: "#fafafa",
							boxShadow: "none"
						},
						children: [/* @__PURE__ */ jsx("div", {
							style: {
								fontFamily: "Arial Black, Arial, sans-serif",
								fontSize: "12px",
								textTransform: "uppercase",
								color: "#1c1c1c",
								marginBottom: "16px"
							},
							children: "Extra permissies"
						}), form.role === "owner" ? /* @__PURE__ */ jsx("div", {
							style: {
								color: "#666",
								fontSize: "13px"
							},
							children: "Owner heeft altijd volledige toegang."
						}) : /* @__PURE__ */ jsx("div", {
							style: {
								display: "grid",
								gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
								gap: "12px"
							},
							children: permissions.map((permission) => {
								const inherited = (selectedRole.permissions || []).includes(permission.key);
								return /* @__PURE__ */ jsx("label", {
									style: {
										border: "1px solid #e8e8e8",
										borderRadius: "8px",
										padding: "12px 14px",
										background: inherited ? "#f2f7df" : "#fff",
										cursor: inherited ? "default" : "pointer",
										opacity: inherited ? .9 : 1
									},
									children: /* @__PURE__ */ jsxs("div", {
										style: {
											display: "flex",
											gap: "10px",
											alignItems: "flex-start"
										},
										children: [/* @__PURE__ */ jsx("input", {
											type: "checkbox",
											checked: inherited || form.customPermissions.includes(permission.key),
											disabled: inherited,
											onChange: () => togglePermission(permission.key)
										}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
											style: {
												fontSize: "13px",
												color: "#1c1c1c",
												fontWeight: 600
											},
											children: permission.label
										}), /* @__PURE__ */ jsxs("div", {
											style: {
												fontSize: "11px",
												color: "#888",
												marginTop: "4px"
											},
											children: [permission.key, inherited ? " • via rol" : ""]
										})] })]
									})
								}, permission.key);
							})
						})]
					}),
					/* @__PURE__ */ jsxs(Card, {
						style: {
							padding: "18px",
							background: "#fafafa",
							boxShadow: "none"
						},
						children: [/* @__PURE__ */ jsx("div", {
							style: {
								fontFamily: "Arial Black, Arial, sans-serif",
								fontSize: "12px",
								textTransform: "uppercase",
								color: "#1c1c1c",
								marginBottom: "10px"
							},
							children: "Effectieve toegang"
						}), /* @__PURE__ */ jsx("div", {
							style: {
								display: "flex",
								flexWrap: "wrap",
								gap: "8px"
							},
							children: effectivePermissions.includes("*") ? /* @__PURE__ */ jsx("span", {
								style: {
									padding: "6px 10px",
									borderRadius: "999px",
									background: "#1c1c1c",
									color: "#fff",
									fontSize: "11px",
									textTransform: "uppercase",
									fontFamily: "Arial Black, Arial, sans-serif"
								},
								children: "Volledige toegang"
							}) : effectivePermissions.map((item) => /* @__PURE__ */ jsx("span", {
								style: {
									padding: "6px 10px",
									borderRadius: "999px",
									background: "#fff",
									color: "#555",
									fontSize: "11px",
									border: "1px solid #e6e6e6"
								},
								children: item
							}, item))
						})]
					})
				]
			}), /* @__PURE__ */ jsx(SaveBar, {
				saving,
				message: saved,
				onSave: save,
				saveLabel: selectedId === "new" ? "Staff aanmaken" : "Wijzigingen opslaan"
			})]
		}) })]
	});
}
function SettingsPage() {
	const { cms, updateCms } = useCms();
	const [tab, setTab] = useState("general");
	const [site, setSite] = useState(cms.site || {});
	const [websiteSettings, setWebsiteSettings] = useState(mergeWebsiteSettings(cms.websiteSettings || {}));
	const [emailSettings, setEmailSettings] = useState({
		host: "",
		port: 587,
		secure: false,
		user: "",
		pass: "",
		hasPassword: false,
		from: "",
		replyTo: "",
		templates: [],
		mailConfigured: false
	});
	const [testEmail, setTestEmail] = useState("");
	const [saved, setSaved] = useState("");
	const [emailBusy, setEmailBusy] = useState(false);
	useEffect(() => {
		setSite(cms.site || {});
		setWebsiteSettings(mergeWebsiteSettings(cms.websiteSettings || {}));
	}, [cms]);
	useEffect(() => {
		api.getEmailSettings().then((data) => setEmailSettings(data)).catch(() => {});
	}, []);
	const setField = (key) => (value) => setSite((prev) => ({
		...prev,
		[key]: value
	}));
	const setEmailField = (key) => (value) => setEmailSettings((prev) => ({
		...prev,
		[key]: value
	}));
	const setThemeField = (key) => (value) => setWebsiteSettings((prev) => ({
		...prev,
		theme: {
			...DEFAULT_THEME_SETTINGS,
			...prev.theme || {},
			[key]: value
		}
	}));
	const saveGeneral = async () => {
		if (await updateCms("site", site)) {
			setSaved("Algemene instellingen opgeslagen.");
			window.setTimeout(() => setSaved(""), 1600);
		}
	};
	const saveWebsite = async () => {
		if (await updateCms("websiteSettings", websiteSettings)) {
			setSaved("Website-instellingen opgeslagen.");
			window.setTimeout(() => setSaved(""), 1600);
		}
	};
	const resetThemeDefaults = () => {
		setWebsiteSettings((prev) => ({
			...prev,
			theme: { ...DEFAULT_THEME_SETTINGS }
		}));
		setSaved("Thema hersteld naar standaard. Klik nog op opslaan om dit te bewaren.");
		window.setTimeout(() => setSaved(""), 2200);
	};
	const saveEmail = async () => {
		try {
			setEmailBusy(true);
			const updated = await api.updateEmailSettings(emailSettings);
			setEmailSettings((prev) => ({
				...prev,
				...updated,
				pass: ""
			}));
			setSaved("E-mailconfiguratie opgeslagen.");
			window.setTimeout(() => setSaved(""), 1600);
		} catch (error) {
			window.alert(error.message || "Opslaan mislukt.");
		} finally {
			setEmailBusy(false);
		}
	};
	const sendTest = async () => {
		try {
			setEmailBusy(true);
			await api.sendTestEmail(testEmail);
			setSaved("Test e-mail verzonden.");
			window.setTimeout(() => setSaved(""), 1600);
		} catch (error) {
			window.alert(error.message || "Test e-mail mislukt.");
		} finally {
			setEmailBusy(false);
		}
	};
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx(SectionHeader, {
			title: "Settings",
			sub: "Website, robots.txt, SMTP en e-mailtemplates"
		}),
		/* @__PURE__ */ jsx("div", {
			style: {
				display: "flex",
				gap: "8px",
				marginBottom: "20px",
				flexWrap: "wrap"
			},
			children: [
				{
					id: "general",
					label: "General"
				},
				{
					id: "website",
					label: "Website"
				},
				{
					id: "theme",
					label: "Theme"
				},
				{
					id: "email",
					label: "Email"
				}
			].map((item) => /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: () => setTab(item.id),
				style: {
					padding: "10px 18px",
					border: "none",
					borderRadius: "999px",
					cursor: "pointer",
					background: tab === item.id ? "#1c1c1c" : "#fff",
					color: tab === item.id ? "#fff" : "#666",
					fontFamily: "Arial Black, Arial, sans-serif",
					fontSize: "11px",
					textTransform: "uppercase"
				},
				children: item.label
			}, item.id))
		}),
		/* @__PURE__ */ jsxs(Card, {
			style: {
				padding: "28px",
				width: "100%"
			},
			children: [
				tab === "general" ? /* @__PURE__ */ jsxs("div", {
					style: {
						display: "grid",
						gap: "18px"
					},
					children: [
						/* @__PURE__ */ jsxs("div", {
							style: {
								display: "grid",
								gridTemplateColumns: "1fr 1fr",
								gap: "16px"
							},
							children: [/* @__PURE__ */ jsx(FormField, {
								label: "Bedrijfsnaam",
								value: site.naam,
								onChange: setField("naam")
							}), /* @__PURE__ */ jsx(FormField, {
								label: "Tagline",
								value: site.tagline,
								onChange: setField("tagline")
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							style: {
								display: "grid",
								gridTemplateColumns: "1fr 1fr",
								gap: "16px"
							},
							children: [/* @__PURE__ */ jsx(FormField, {
								label: "Telefoon",
								value: site.tel,
								onChange: setField("tel")
							}), /* @__PURE__ */ jsx(FormField, {
								label: "E-mail",
								value: site.email,
								onChange: setField("email")
							})]
						}),
						/* @__PURE__ */ jsx(FormField, {
							label: "Adres",
							value: site.adres,
							onChange: setField("adres")
						}),
						/* @__PURE__ */ jsxs("div", {
							style: {
								display: "grid",
								gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
								gap: "16px"
							},
							children: [
								/* @__PURE__ */ jsx(FormField, {
									label: "KVK",
									value: site.kvk,
									onChange: setField("kvk")
								}),
								/* @__PURE__ */ jsx(FormField, {
									label: "BTW",
									value: site.btw,
									onChange: setField("btw")
								}),
								/* @__PURE__ */ jsx(FormField, {
									label: "Website",
									value: site.website,
									onChange: setField("website")
								}),
								/* @__PURE__ */ jsx(FormField, {
									label: "LinkedIn",
									value: site.linkedin,
									onChange: setField("linkedin")
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							style: {
								display: "grid",
								gridTemplateColumns: "1fr 1fr",
								gap: "16px"
							},
							children: [/* @__PURE__ */ jsx(FormField, {
								label: "Instagram",
								value: site.instagram,
								onChange: setField("instagram")
							}), /* @__PURE__ */ jsx(FormField, {
								label: "Facebook",
								value: site.facebook,
								onChange: setField("facebook")
							})]
						}),
						/* @__PURE__ */ jsx(Card, {
							style: {
								padding: "18px",
								background: "#fafafa",
								boxShadow: "none"
							},
							children: /* @__PURE__ */ jsxs("div", {
								style: {
									display: "grid",
									gap: "16px"
								},
								children: [/* @__PURE__ */ jsx(FormField, {
									label: "Globale meta title",
									value: site.metaTitle,
									onChange: setField("metaTitle")
								}), /* @__PURE__ */ jsx(FormField, {
									label: "Globale meta description",
									value: site.metaDesc,
									onChange: setField("metaDesc"),
									multiline: true,
									rows: 4
								})]
							})
						}),
						/* @__PURE__ */ jsx(SaveBar, {
							saving: false,
							message: saved,
							onSave: saveGeneral
						})
					]
				}) : null,
				tab === "website" ? /* @__PURE__ */ jsxs("div", {
					style: {
						display: "grid",
						gap: "18px"
					},
					children: [
						/* @__PURE__ */ jsx(Card, {
							style: {
								padding: "18px",
								background: "#fafafa",
								boxShadow: "none"
							},
							children: /* @__PURE__ */ jsxs("div", {
								style: {
									display: "grid",
									gap: "16px"
								},
								children: [
									/* @__PURE__ */ jsx("div", {
										style: {
											fontFamily: "var(--fw-dashboard-heading-font)",
											fontWeight: 900,
											fontSize: "12px",
											textTransform: "uppercase",
											color: "#1c1c1c"
										},
										children: "Branding"
									}),
									/* @__PURE__ */ jsx("div", {
										style: {
											color: "#666",
											fontSize: "13px",
											lineHeight: 1.6
										},
										children: "Upload hier het hoofdlogo voor de publieke website. Als dit veld leeg blijft, gebruikt de site automatisch het standaard FerroWorks-woordmerk."
									}),
									/* @__PURE__ */ jsx(ImageUpload, {
										label: "Website logo",
										value: websiteSettings.logoImage || "",
										onChange: (value) => setWebsiteSettings((prev) => ({
											...prev,
											logoImage: value
										})),
										accept: "image/*"
									}),
									/* @__PURE__ */ jsx("div", {
										style: {
											color: "#666",
											fontSize: "13px",
											lineHeight: 1.6,
											marginTop: "8px"
										},
										children: "Upload hier het favicon (browser tab-icoon). Aanbevolen formaat: vierkant, minimaal 32x32 pixels. Ondersteunt PNG, SVG en ICO."
									}),
									/* @__PURE__ */ jsx(ImageUpload, {
										label: "Favicon",
										value: websiteSettings.faviconImage || "",
										onChange: (value) => setWebsiteSettings((prev) => ({
											...prev,
											faviconImage: value
										})),
										accept: "image/png,image/svg+xml,image/x-icon,image/vnd.microsoft.icon,.ico",
										helper: "PNG, SVG, ICO"
									})
								]
							})
						}),
						/* @__PURE__ */ jsx(FormField, {
							label: "Default OG image URL",
							value: websiteSettings.defaultOgImage || "",
							onChange: (value) => setWebsiteSettings((prev) => ({
								...prev,
								defaultOgImage: value
							}))
						}),
						/* @__PURE__ */ jsxs("div", {
							style: {
								display: "grid",
								gridTemplateColumns: "1fr 1fr",
								gap: "16px"
							},
							children: [/* @__PURE__ */ jsx(FormField, {
								label: "Google Analytics ID",
								value: websiteSettings.googleAnalyticsId || "",
								onChange: (value) => setWebsiteSettings((prev) => ({
									...prev,
									googleAnalyticsId: value
								})),
								placeholder: "G-XXXXXXXXXX"
							}), /* @__PURE__ */ jsx(FormField, {
								label: "Google Tag Manager ID",
								value: websiteSettings.googleTagManagerId || "",
								onChange: (value) => setWebsiteSettings((prev) => ({
									...prev,
									googleTagManagerId: value
								})),
								placeholder: "GTM-XXXXXXX"
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							style: {
								display: "grid",
								gridTemplateColumns: "1fr 1fr",
								gap: "16px"
							},
							children: [/* @__PURE__ */ jsx(FormField, {
								label: "Meta Pixel ID",
								value: websiteSettings.metaPixelId || "",
								onChange: (value) => setWebsiteSettings((prev) => ({
									...prev,
									metaPixelId: value
								})),
								placeholder: "123456789012345"
							}), /* @__PURE__ */ jsx(FormField, {
								label: "LinkedIn Insight Tag ID",
								value: websiteSettings.linkedInInsightTagId || "",
								onChange: (value) => setWebsiteSettings((prev) => ({
									...prev,
									linkedInInsightTagId: value
								})),
								placeholder: "1234567"
							})]
						}),
						/* @__PURE__ */ jsxs(Card, {
							style: {
								padding: "18px",
								background: "#fafafa",
								boxShadow: "none"
							},
							children: [/* @__PURE__ */ jsx("div", {
								style: {
									fontFamily: "Arial Black, Arial, sans-serif",
									fontWeight: 900,
									fontSize: "12px",
									textTransform: "uppercase",
									color: "#1c1c1c",
									marginBottom: "16px"
								},
								children: "Tracking status"
							}), /* @__PURE__ */ jsx("div", {
								style: {
									display: "grid",
									gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
									gap: "12px"
								},
								children: [
									{
										label: "GA4",
										active: Boolean(websiteSettings.googleAnalyticsId),
										value: websiteSettings.googleAnalyticsId || "Niet ingesteld"
									},
									{
										label: "GTM",
										active: Boolean(websiteSettings.googleTagManagerId),
										value: websiteSettings.googleTagManagerId || "Niet ingesteld"
									},
									{
										label: "Meta Pixel",
										active: Boolean(websiteSettings.metaPixelId),
										value: websiteSettings.metaPixelId || "Niet ingesteld"
									},
									{
										label: "LinkedIn",
										active: Boolean(websiteSettings.linkedInInsightTagId),
										value: websiteSettings.linkedInInsightTagId || "Niet ingesteld"
									}
								].map((item) => /* @__PURE__ */ jsxs("div", {
									style: {
										padding: "14px",
										background: "#fff",
										border: "1px solid #eee",
										borderRadius: "8px"
									},
									children: [/* @__PURE__ */ jsx("div", {
										style: {
											fontFamily: "Arial Black, Arial, sans-serif",
											fontSize: "11px",
											textTransform: "uppercase",
											color: item.active ? "#10b981" : "#999",
											marginBottom: "8px"
										},
										children: item.label
									}), /* @__PURE__ */ jsx("div", {
										style: {
											fontSize: "12px",
											color: "#555",
											wordBreak: "break-word"
										},
										children: item.value
									})]
								}, item.label))
							})]
						}),
						/* @__PURE__ */ jsxs(Card, {
							style: {
								padding: "18px",
								background: "#fafafa",
								boxShadow: "none"
							},
							children: [/* @__PURE__ */ jsx("div", {
								style: {
									fontFamily: "var(--fw-dashboard-heading-font)",
									fontWeight: 900,
									fontSize: "12px",
									textTransform: "uppercase",
									color: "#1c1c1c",
									marginBottom: "12px"
								},
								children: "Localization & internationalization"
							}), /* @__PURE__ */ jsxs("div", {
								style: {
									display: "grid",
									gap: "14px"
								},
								children: [
									/* @__PURE__ */ jsx(CheckboxField, {
										label: "Meertalige website inschakelen (NL + EN)",
										checked: websiteSettings.localization?.enabled,
										onChange: (value) => setWebsiteSettings((prev) => ({
											...prev,
											localization: {
												...getLocalizationSettings(prev),
												enabled: value
											}
										}))
									}),
									/* @__PURE__ */ jsx("div", {
										style: {
											color: "#666",
											fontSize: "13px",
											lineHeight: 1.6
										},
										children: "Handig als je deze website verkoopt: laat meertaligheid uit voor enkelvoudige sites, of zet het aan om aparte Nederlandse en Engelse content te beheren in de contentpagina's."
									}),
									/* @__PURE__ */ jsxs("div", {
										style: {
											fontSize: "12px",
											color: "#888"
										},
										children: ["Beschikbare locales: ", (websiteSettings.localization?.locales || ["nl", "en"]).map((item) => item.toUpperCase()).join(", ")]
									})
								]
							})]
						}),
						/* @__PURE__ */ jsx(FormField, {
							label: "robots.txt configuratie",
							value: websiteSettings.robotsText || "",
							onChange: (value) => setWebsiteSettings((prev) => ({
								...prev,
								robotsText: value
							})),
							multiline: true,
							rows: 8
						}),
						/* @__PURE__ */ jsx(FormField, {
							label: "Extra head HTML",
							value: websiteSettings.extraHeadHtml || "",
							onChange: (value) => setWebsiteSettings((prev) => ({
								...prev,
								extraHeadHtml: value
							})),
							multiline: true,
							rows: 8
						}),
						/* @__PURE__ */ jsx(SaveBar, {
							saving: false,
							message: saved,
							onSave: saveWebsite
						})
					]
				}) : null,
				tab === "theme" ? /* @__PURE__ */ jsxs("div", {
					style: {
						display: "grid",
						gap: "18px"
					},
					children: [/* @__PURE__ */ jsxs(Card, {
						style: {
							padding: "18px",
							background: "#fafafa",
							boxShadow: "none"
						},
						children: [
							/* @__PURE__ */ jsxs("div", {
								style: {
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									gap: "12px",
									flexWrap: "wrap",
									marginBottom: "16px"
								},
								children: [/* @__PURE__ */ jsx("div", {
									style: {
										fontFamily: "var(--fw-dashboard-heading-font)",
										fontWeight: 900,
										fontSize: "12px",
										textTransform: "uppercase",
										color: "#1c1c1c"
									},
									children: "Theme settings"
								}), /* @__PURE__ */ jsx(SecondaryButton, {
									type: "button",
									onClick: resetThemeDefaults,
									style: { padding: "9px 14px" },
									children: "Reset to default"
								})]
							}),
							/* @__PURE__ */ jsx("div", {
								style: {
									color: "#666",
									fontSize: "13px",
									lineHeight: 1.6,
									marginBottom: "16px"
								},
								children: "Kies aparte fonts en kleuren voor het dashboard en de website. Reset zet alleen deze themavelden terug naar het standaard FerroWorks-thema."
							}),
							/* @__PURE__ */ jsxs("div", {
								style: {
									display: "grid",
									gap: "18px"
								},
								children: [/* @__PURE__ */ jsxs("div", {
									style: {
										display: "grid",
										gridTemplateColumns: "1fr 1fr",
										gap: "16px"
									},
									children: [/* @__PURE__ */ jsx(SelectField, {
										label: "Dashboard font",
										value: websiteSettings.theme?.dashboardFont || DEFAULT_THEME_SETTINGS.dashboardFont,
										onChange: setThemeField("dashboardFont"),
										options: FONT_OPTIONS.map((font) => ({
											value: font.value,
											label: font.label
										}))
									}), /* @__PURE__ */ jsx(SelectField, {
										label: "Website font",
										value: websiteSettings.theme?.websiteFont || DEFAULT_THEME_SETTINGS.websiteFont,
										onChange: setThemeField("websiteFont"),
										options: FONT_OPTIONS.map((font) => ({
											value: font.value,
											label: font.label
										}))
									})]
								}), /* @__PURE__ */ jsxs("div", {
									style: {
										display: "grid",
										gridTemplateColumns: "1fr 1fr 1fr 1fr",
										gap: "16px"
									},
									children: [
										/* @__PURE__ */ jsx(FormField, {
											label: "Dashboard primary",
											value: websiteSettings.theme?.dashboardPrimaryColor || "",
											onChange: setThemeField("dashboardPrimaryColor"),
											type: "color"
										}),
										/* @__PURE__ */ jsx(FormField, {
											label: "Dashboard secondary",
											value: websiteSettings.theme?.dashboardSecondaryColor || "",
											onChange: setThemeField("dashboardSecondaryColor"),
											type: "color"
										}),
										/* @__PURE__ */ jsx(FormField, {
											label: "Website primary",
											value: websiteSettings.theme?.websitePrimaryColor || "",
											onChange: setThemeField("websitePrimaryColor"),
											type: "color"
										}),
										/* @__PURE__ */ jsx(FormField, {
											label: "Website secondary",
											value: websiteSettings.theme?.websiteSecondaryColor || "",
											onChange: setThemeField("websiteSecondaryColor"),
											type: "color"
										})
									]
								})]
							})
						]
					}), /* @__PURE__ */ jsx(SaveBar, {
						saving: false,
						message: saved,
						onSave: saveWebsite
					})]
				}) : null,
				tab === "email" ? /* @__PURE__ */ jsxs("div", {
					style: {
						display: "grid",
						gap: "18px"
					},
					children: [
						/* @__PURE__ */ jsx(Card, {
							style: {
								padding: "18px",
								background: "#fafafa",
								boxShadow: "none"
							},
							children: /* @__PURE__ */ jsxs("div", {
								style: {
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									gap: "16px",
									flexWrap: "wrap"
								},
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
									style: {
										fontFamily: "Arial Black, Arial, sans-serif",
										fontSize: "12px",
										textTransform: "uppercase",
										color: emailSettings.mailConfigured ? "#10b981" : "#999"
									},
									children: emailSettings.mailConfigured ? "SMTP actief" : "SMTP nog niet actief"
								}), /* @__PURE__ */ jsx("div", {
									style: {
										color: "#666",
										fontSize: "13px",
										marginTop: "6px"
									},
									children: emailSettings.mailConfigured ? "Configuratie lijkt compleet." : "Sla eerst host, poort, afzender en credentials op."
								})] }), /* @__PURE__ */ jsxs("div", {
									style: {
										display: "grid",
										gridTemplateColumns: "1fr auto",
										gap: "10px",
										minWidth: 0,
										flex: "1 1 360px"
									},
									children: [/* @__PURE__ */ jsx(FormField, {
										label: "Test e-mail naar",
										value: testEmail,
										onChange: setTestEmail,
										type: "email",
										placeholder: "naam@bedrijf.nl"
									}), /* @__PURE__ */ jsx(PrimaryButton, {
										type: "button",
										onClick: sendTest,
										disabled: emailBusy || !testEmail,
										style: {
											alignSelf: "end",
											opacity: emailBusy || !testEmail ? .65 : 1
										},
										children: emailBusy ? "Bezig..." : "Test mail"
									})]
								})]
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							style: {
								display: "grid",
								gridTemplateColumns: "1.2fr 120px 120px",
								gap: "16px"
							},
							children: [
								/* @__PURE__ */ jsx(FormField, {
									label: "SMTP host",
									value: emailSettings.host || "",
									onChange: setEmailField("host")
								}),
								/* @__PURE__ */ jsx(FormField, {
									label: "Port",
									value: String(emailSettings.port || 587),
									onChange: (value) => setEmailField("port")(Number(value))
								}),
								/* @__PURE__ */ jsx(CheckboxField, {
									label: "Secure",
									checked: emailSettings.secure,
									onChange: setEmailField("secure")
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							style: {
								display: "grid",
								gridTemplateColumns: "1fr 1fr",
								gap: "16px"
							},
							children: [/* @__PURE__ */ jsx(FormField, {
								label: "SMTP user",
								value: emailSettings.user || "",
								onChange: setEmailField("user")
							}), /* @__PURE__ */ jsx(FormField, {
								label: emailSettings.hasPassword ? "SMTP password (laat leeg om te behouden)" : "SMTP password",
								value: emailSettings.pass || "",
								onChange: setEmailField("pass"),
								type: "password"
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							style: {
								display: "grid",
								gridTemplateColumns: "1fr 1fr",
								gap: "16px"
							},
							children: [/* @__PURE__ */ jsx(FormField, {
								label: "From e-mail",
								value: emailSettings.from || "",
								onChange: setEmailField("from")
							}), /* @__PURE__ */ jsx(FormField, {
								label: "Default reply-to",
								value: emailSettings.replyTo || "",
								onChange: setEmailField("replyTo")
							})]
						}),
						/* @__PURE__ */ jsxs(Card, {
							style: {
								padding: "18px",
								background: "#fafafa",
								boxShadow: "none"
							},
							children: [/* @__PURE__ */ jsx("div", {
								style: {
									fontFamily: "Arial Black, Arial, sans-serif",
									fontWeight: 900,
									fontSize: "12px",
									textTransform: "uppercase",
									color: "#1c1c1c",
									marginBottom: "16px"
								},
								children: "Templates"
							}), /* @__PURE__ */ jsx("div", {
								style: {
									display: "grid",
									gap: "18px"
								},
								children: (emailSettings.templates || []).map((template, index) => /* @__PURE__ */ jsx(Card, {
									style: {
										padding: "18px",
										background: "#fff",
										boxShadow: "none",
										border: "1px solid #eee"
									},
									children: /* @__PURE__ */ jsxs("div", {
										style: {
											display: "grid",
											gap: "14px"
										},
										children: [
											/* @__PURE__ */ jsx(FormField, {
												label: "Template naam",
												value: template.name,
												onChange: (value) => setEmailSettings((prev) => ({
													...prev,
													templates: prev.templates.map((item, i) => i === index ? {
														...item,
														name: value
													} : item)
												}))
											}),
											/* @__PURE__ */ jsx(FormField, {
												label: "Onderwerp",
												value: template.subject,
												onChange: (value) => setEmailSettings((prev) => ({
													...prev,
													templates: prev.templates.map((item, i) => i === index ? {
														...item,
														subject: value
													} : item)
												}))
											}),
											/* @__PURE__ */ jsx(FormField, {
												label: "Bericht",
												value: template.body,
												onChange: (value) => setEmailSettings((prev) => ({
													...prev,
													templates: prev.templates.map((item, i) => i === index ? {
														...item,
														body: value
													} : item)
												})),
												multiline: true,
												rows: 6
											}),
											/* @__PURE__ */ jsx(RichTextEditor, {
												label: "HTML design template",
												value: template.htmlBody || "",
												onChange: (value) => setEmailSettings((prev) => ({
													...prev,
													templates: prev.templates.map((item, i) => i === index ? {
														...item,
														htmlBody: value
													} : item)
												})),
												placeholder: "Ontwerp hier de HTML-versie van deze e-mail..."
											})
										]
									})
								}, template.id || index))
							})]
						}),
						/* @__PURE__ */ jsx(SaveBar, {
							saving: emailBusy,
							message: saved,
							onSave: saveEmail
						})
					]
				}) : null
			]
		})
	] });
}
function AdminPage() {
	return /* @__PURE__ */ jsx(Routes, { children: /* @__PURE__ */ jsxs(Route, {
		element: /* @__PURE__ */ jsx(AdminShell, {}),
		children: [
			/* @__PURE__ */ jsx(Route, {
				index: true,
				element: /* @__PURE__ */ jsx(DefaultAdminRedirect, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "dashboard",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "dashboard.view",
					children: /* @__PURE__ */ jsx(DashboardPage, {})
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "projecten",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "collections.blog",
					children: /* @__PURE__ */ jsx(BlogListPage, { type: "projects" })
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "projecten/new",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "collections.blog",
					children: /* @__PURE__ */ jsx(BlogFormPage, { type: "projects" })
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "projecten/:slug/edit",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "collections.blog",
					children: /* @__PURE__ */ jsx(BlogFormPage, { type: "projects" })
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "blog",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "collections.blog",
					children: /* @__PURE__ */ jsx(BlogListPage, {})
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "blog/new",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "collections.blog",
					children: /* @__PURE__ */ jsx(BlogFormPage, {})
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "blog/:slug/edit",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "collections.blog",
					children: /* @__PURE__ */ jsx(BlogFormPage, {})
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "diensten",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "collections.services",
					children: /* @__PURE__ */ jsx(ServiceListPage, {})
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "diensten/new",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "collections.services",
					children: /* @__PURE__ */ jsx(ServiceFormPage, {})
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "diensten/:slug/edit",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "collections.services",
					children: /* @__PURE__ */ jsx(ServiceFormPage, {})
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "sectoren",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "collections.sectors",
					children: /* @__PURE__ */ jsx(SectorListPage, {})
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "sectoren/new",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "collections.sectors",
					children: /* @__PURE__ */ jsx(SectorFormPage, {})
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "sectoren/:slug/edit",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "collections.sectors",
					children: /* @__PURE__ */ jsx(SectorFormPage, {})
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "leads",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "leads.view",
					children: /* @__PURE__ */ jsx(LeadsPage, {})
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "homepage",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "content.homepage",
					children: /* @__PURE__ */ jsx(HomepageContentEditor, {})
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "over-ons",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "content.about",
					children: /* @__PURE__ */ jsx(HomepageContentEditor, { page: "over-ons" })
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "pages",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "content.pages",
					children: /* @__PURE__ */ jsx(PagesPage, {})
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "seo",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "settings.manage",
					children: /* @__PURE__ */ jsx(SeoToolsPage, {})
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "staff",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "staff.manage",
					children: /* @__PURE__ */ jsx(StaffPage, {})
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "instellingen",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "settings.manage",
					children: /* @__PURE__ */ jsx(SettingsPage, {})
				})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "*",
				element: /* @__PURE__ */ jsx(DefaultAdminRedirect, {})
			})
		]
	}) });
}
//#endregion
export { getActiveLocales as C, localizePath as D, getLocaleFromPathname as E, normalizePathname as O, api as S, getCanonicalPathname as T, useCms as _, ExactReferencePage as a, LanguageProvider as b, ferroworks_logo_default as c, about_us1_default as d, hero_background_default as f, CmsProvider as g, templates_default as h, getFontOption as i, PROJECT_IMAGES as l, stripHtml as m, AuthProvider as n, ReferenceLayout as o, RichTextContent as p, DEFAULT_THEME_SETTINGS as r, michel_default as s, AdminPage_exports as t, about_us2_default as u, resolveMediaUrl as v, isLocalizationEnabled as w, useLanguage as x, DEFAULT_CMS as y };
