import { Fragment, createContext, createElement, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, Navigate, Outlet, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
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
//#region src/api/base.js
var configuredApiBase = "https://feroworks-server.vercel.app/api".replace(/\/+$/, "");
var API_BASE = typeof window !== "undefined" && ["localhost", "127.0.0.1"].includes(window.location.hostname) && window.location.port === "4000" ? "" : configuredApiBase;
//#endregion
//#region src/api/client.js
function apiUrl(path) {
	if (!API_BASE) return path;
	if (API_BASE.endsWith("/api") && path.startsWith("/api/")) return `${API_BASE}${path.slice(4)}`;
	return `${API_BASE}${path}`;
}
async function request(path, options = {}) {
	const viaCpanel = typeof window !== "undefined" && [
		"ferro.works",
		"www.ferro.works",
		"ferroworks.nl",
		"www.ferroworks.nl"
	].includes(window.location.hostname) && /^\/api\/(auth|admin)\//.test(path);
	const url = viaCpanel ? "/cms-api.php?route=" + encodeURIComponent(path) : apiUrl(path);
	const response = await fetch(url, {
		...options,
		credentials: "include",
		headers: {
			...options.body instanceof FormData ? {} : { "Content-Type": "application/json" },
			...viaCpanel ? { "X-CMS-Request": "1" } : {},
			...options.headers || {}
		}
	});
	const payload = await response.json().catch(() => null);
	if (!response.ok || !payload?.ok) {
		if (response.status === 401 && path.startsWith("/api/admin/")) throw new Error("Je sessie is verlopen. Log opnieuw in en probeer het nogmaals.");
		throw new Error(payload?.error?.message || `Request failed (HTTP ${response.status}).`);
	}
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
			"slug": "hekwerk-amsterdam-de-pijp",
			"title": "Hekwerk Amsterdam De Pijp | RVS balustrade op maat",
			"desc": "Gerealiseerde metaalprojecten, constructies en maatwerk uit de werkplaats van FerroWorks in Boskoop — geleverd door heel Zuid-Holland en de Randstad.",
			"category": "Hekwerken",
			"regio": "Amsterdam",
			"image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1789381057/feroworks/1789381054222-7fba50c4-1788288385664-0a683fd0-chatgpt-image-1-sep-2026-10-26-02.png"
		},
		{
			"slug": "stalen-balkonconstructie-zoeterwoude-dorp",
			"title": "Stalen balkonconstructie Zoeterwoude-Dorp",
			"desc": "Voor een woning in Zoeterwoude-Dorp realiseerde FerroWorks een stalen balkonconstructie op maat. Van engineering en productie tot montage: een duurzame oplossing waarmee extra buitenruimte aan de woning is gecreëerd.",
			"category": "Balkon",
			"regio": "Zoeterwoude",
			"image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788285048/feroworks/1788285047929-70cdf703-img-0945.jpg"
		},
		{
			"slug": "stalen-buitentrap-schiedam",
			"title": "Stalen buitentrap Schiedam | Trap op maat",
			"desc": "Voor een woning in Schiedam realiseerde FerroWorks deze stalen buitentrap op maat met houten treden. De trap vormt de eerste fase van een groter project waarbij later ook een balkonconstructie en stalen hekwerken worden geplaatst.",
			"category": "Trappen",
			"regio": "Schiedam",
			"image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788285239/feroworks/1788285239194-e16a0ba3-img-9962.jpg"
		},
		{
			"slug": "rvs-buitentrap-den-haag-binnentuin",
			"title": "RVS buitentrap binnentuin Den Haag",
			"desc": "Voor Donker Groep Hazerswoude realiseerde FerroWorks in Den Haag een maatwerkoplossing voor een RVS buitentrap in een binnentuin. De bestaande trap is voorzien van op maat gemaakte RVS traanplaat voor een duurzame en praktische afwerking.",
			"category": "Trappen",
			"regio": "Den Haag",
			"image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788285369/feroworks/1788285369481-1b8b7eda-img-9229.jpg"
		},
		{
			"slug": "franse-balkons-woubrugge",
			"title": "Franse balkons Woubrugge | Stalen hekwerken op maat",
			"desc": "Voor een woonhuis in Woubrugge realiseerde FerroWorks meerdere Franse balkons op maat. De stalen balkonhekwerken zijn afgestemd op de gevel en zorgen voor een veilige afscherming van de openslaande deuren.",
			"category": "Hekwerk",
			"regio": "Woubrugge",
			"image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788285570/feroworks/1788285570229-82d54d56-img-7599.jpg"
		},
		{
			"slug": "balkonhekwerk-amsterdam-oud-west",
			"title": "Balkonhekwerk Amsterdam Oud-West | Balkonrenovatie",
			"desc": "In Amsterdam Oud-West leverde en monteerde FerroWorks nieuwe stalen balkonhekwerken als onderdeel van een renovatieproject. De hekwerken zijn uitgevoerd in RAL 9001 en sluiten aan op de bestaande architectuur van het pand.",
			"category": "Hekwerken",
			"regio": "Amsterdam",
			"image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788288204/feroworks/1788288203817-fe6cb8f4-img-1316.jpg"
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
	productPages: [
		{
			"path": "/diensten/balkons",
			"title": "Balkons op maat",
			"intro": "FerroWorks maakt stalen balkonconstructies en balkonhekwerken op maat, van technische uitwerking tot montage.",
			"image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788285048/feroworks/1788285047929-70cdf703-img-0945.jpg",
			"makes": [
				"Stalen balkonconstructies",
				"Uitbreiding van bestaande balkons",
				"Balkonhekwerken en balustrades"
			],
			"projects": ["stalen-balkonconstructie-zoeterwoude-dorp"],
			"faqs": [
				{
					"q": "Kunnen jullie een bestaand balkon uitbreiden?",
					"a": "Dat hangt af van de bestaande constructie en de verankering. We bekijken de situatie en werken een passende oplossing uit."
				},
				{
					"q": "Maken jullie ook het hekwerk?",
					"a": "Ja, een balkon kan inclusief passend hekwerk worden uitgewerkt."
				},
				{
					"q": "Hoe vraag ik een offerte aan?",
					"a": "Stuur een tekening, foto of beschrijving via de contactpagina. We bespreken daarna de mogelijkheden."
				}
			],
			"status": "Gepubliceerd",
			"seoTitle": "Balkons op maat | FerroWorks",
			"seoDescription": "FerroWorks maakt stalen balkonconstructies en balkonhekwerken op maat, van technische uitwerking tot montage."
		},
		{
			"path": "/diensten/trappen",
			"title": "Trappen op maat",
			"intro": "Stalen en RVS trappen op maat voor woningen, bedrijfspanden en buitenruimtes.",
			"image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788285239/feroworks/1788285239194-e16a0ba3-img-9962.jpg",
			"makes": [
				"Stalen buitentrappen",
				"RVS trappen en treden",
				"Leuningen en balustrades"
			],
			"projects": ["stalen-buitentrap-schiedam", "rvs-buitentrap-den-haag-binnentuin"],
			"faqs": [
				{
					"q": "Maken jullie trappen voor buiten?",
					"a": "Ja, we maken trappen voor buitengebruik met een materiaal en afwerking die passen bij de locatie."
				},
				{
					"q": "Kan een trap op een bestaande situatie worden aangesloten?",
					"a": "We meten de situatie in en stemmen de aansluiting af op de bestaande constructie."
				},
				{
					"q": "Welke gegevens zijn nodig voor een offerte?",
					"a": "Afmetingen, foto?s en een tekening helpen om de trap en montage te beoordelen."
				}
			],
			"status": "Gepubliceerd",
			"seoTitle": "Trappen op maat | FerroWorks",
			"seoDescription": "Stalen en RVS trappen op maat voor woningen, bedrijfspanden en buitenruimtes."
		},
		{
			"path": "/diensten/hekwerken",
			"title": "Hekwerken op maat",
			"intro": "Hekwerken en balustrades in staal of RVS, passend bij gebouw, gebruik en gewenste uitstraling.",
			"image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788288204/feroworks/1788288203817-fe6cb8f4-img-1316.jpg",
			"makes": [
				"Balkonhekwerken",
				"Franse balkons",
				"RVS balustrades",
				"Leuningen en maatwerk hekwerken"
			],
			"projects": [
				"hekwerk-amsterdam-de-pijp",
				"balkonhekwerk-amsterdam-oud-west",
				"franse-balkons-woubrugge"
			],
			"faqs": [
				{
					"q": "Maken jullie hekwerken op maat?",
					"a": "Ja, we stemmen maatvoering, materiaal en afwerking af op de situatie."
				},
				{
					"q": "Kunnen jullie bestaande hekwerken vervangen?",
					"a": "Dat is vaak mogelijk. We bekijken de bevestiging en de bestaande constructie eerst."
				},
				{
					"q": "Kunnen jullie ook monteren?",
					"a": "Ja, productie en montage kunnen onderdeel zijn van dezelfde opdracht."
				}
			],
			"status": "Gepubliceerd",
			"seoTitle": "Hekwerken op maat | FerroWorks",
			"seoDescription": "Hekwerken en balustrades in staal of RVS, passend bij gebouw, gebruik en gewenste uitstraling."
		},
		{
			"path": "/diensten/staalconstructies",
			"title": "Staalconstructies",
			"intro": "FerroWorks maakt stalen draagconstructies en constructiewerk op maat voor bouwprojecten. We denken mee over maakbaarheid, produceren in eigen werkplaats en stemmen de montage af op de situatie ter plaatse.",
			"image": "/blog-images/maatwerk-staal-industrie.webp",
			"makes": [
				"Draagconstructies",
				"Hulpstaal",
				"Constructiewerk op maat"
			],
			"projects": [],
			"faqs": [
				{
					"q": "Welke informatie is nodig voor een offerte?",
					"a": "Een tekening of beschrijving van het project is een goed startpunt."
				},
				{
					"q": "Kunnen jullie meedenken over de uitvoering?",
					"a": "Ja, we bespreken de maakbaarheid en montage in het voortraject."
				},
				{
					"q": "Is montage mogelijk?",
					"a": "Neem contact op om de mogelijkheden voor het project te bespreken."
				}
			],
			"status": "Gepubliceerd",
			"seoTitle": "Staalconstructies | FerroWorks",
			"seoDescription": "Stalen draagconstructies en constructiewerk op maat voor bouwprojecten. Engineering, productie en montage door FerroWorks."
		},
		{
			"path": "/sectoren/industrie",
			"title": "Industrie",
			"intro": "Voor industriële toepassingen maakt FerroWorks staal-, RVS- en aluminiumonderdelen op maat. We stemmen materiaal, toleranties, afwerking en planning af op het gebruik van het onderdeel.",
			"image": "/blog-images/prijs-rvs-laswerk.webp",
			"makes": [
				"TIG-laswerk",
				"Machineframes",
				"Seriewerk",
				"Reparaties"
			],
			"projects": [],
			"faqs": [
				{
					"q": "Welk laswerk voeren jullie uit?",
					"a": "Vertel ons welke materialen en verbindingen nodig zijn; we bespreken de technische mogelijkheden."
				},
				{
					"q": "Kunnen jullie seriewerk maken?",
					"a": "We beoordelen aantallen, toleranties en planning per aanvraag."
				},
				{
					"q": "Doen jullie reparaties op locatie?",
					"a": "Bekijk onze reparatiedienst of neem contact op voor de situatie ter plaatse."
				}
			],
			"status": "Gepubliceerd",
			"seoTitle": "Industrie | FerroWorks",
			"seoDescription": "RVS-, aluminium- en staalmaatwerk voor industriële toepassingen. Van tekening tot productie en montage."
		},
		{
			"path": "/sectoren/scheepsbouw",
			"title": "Scheepsbouw",
			"intro": "FerroWorks maakt aluminium en RVS onderdelen op maat voor jacht- en scheepsbouw. We bespreken de tekening, de toepassing aan boord en de gewenste afwerking voordat de productie begint.",
			"image": "/blog-images/aluminium-maatwerk-jachtbouw.webp",
			"makes": [
				"Aluminium decking",
				"Railingwerk",
				"Storage-uitrusting"
			],
			"projects": [],
			"faqs": [
				{
					"q": "Werken jullie met aluminium?",
					"a": "Ja, neem contact op met de specificaties zodat we de toepassing kunnen beoordelen."
				},
				{
					"q": "Is maatwerk mogelijk?",
					"a": "We stemmen afmetingen, materiaal en afwerking af op het project."
				},
				{
					"q": "Hoe vraag ik een offerte aan?",
					"a": "Stuur een tekening of omschrijving via de contactpagina."
				}
			],
			"status": "Gepubliceerd",
			"seoTitle": "Scheepsbouw | FerroWorks",
			"seoDescription": "Aluminium en RVS maatwerk voor jacht- en scheepsbouw. Onderdelen op maat van tekening tot afwerking."
		}
	],
	sectoren: [
		{
			id: "bouw",
			nr: "01",
			naam: "Utiliteit en woningbouw",
			tagline: "Staalconstructies, hekwerken en prefab balkons voor de bouwsector",
			description: "Staalconstructies, standaard hekwerken en prefab balkons voor bouw- en utiliteitsprojecten.",
			intro: "In de bouw- en utiliteitssector levert FerroWorks staalconstructies die voldoen aan de strengste normen. Van draagframes tot prefab balkons — alles CE-gecertificeerd conform EN-1090.",
			items: "Staalconstructies en draagframes\nStandaard hekwerken\nPrefab balkons en bordessen\nTrappen, leuningen en vluchttrapstructuren\nGevelelementen en kozijnstaal\nCE-gecertificeerd conform EN-1090\nDesign trappen in staal en RVS\nBalustrades en leuningwerken\nSierwerk, poorten en toegangspartijen",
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
			id: "maritiem",
			nr: "04",
			naam: "Scheepsbouw",
			tagline: "Jachtbouw, offshore constructies en maritieme coating",
			description: "Maatwerk staal- en aluminium constructies voor jachtbouw en maritieme toepassingen.",
			intro: "Maritieme omstandigheden vereisen het beste materiaal en de beste coating. FerroWorks levert voor jachtbouw, offshore en havenÂ­infrastructuur.",
			items: "Jachtbouw en scheepsinterieurs\nOffshore staal- en RVS-constructies\nDekuitrusting en handrelingen\nAluminium loopbruggen en vlonders\nMaritieme coating (C5-M, ISO 12944)\nReparaties in haven en aan boord",
			image: null
		}
	],
	blog: [
		...[
			{
				"id": "balkon-vervangen-uitbreiden-aannemer",
				"slug": "balkon-vervangen-uitbreiden-aannemer",
				"title": "Balkon vervangen of uitbreiden: wat moet je als aannemer vooraf weten?",
				"category": "Blog",
				"date": "2026-12-19",
				"publishedAt": "2026-12-19",
				"readTime": "3 min",
				"status": "Gepubliceerd",
				"isPublished": true,
				"author": "Michel Bedijn",
				"seoTitle": "Balkon vervangen of uitbreiden: dit moet je vooraf weten | FerroWorks",
				"seoDescription": "Een stalen balkon vervangen of uitbreiden? Lees waar het aan vast kan, wat eigendom en vergunning betekenen en hoe je verrassingen voorkomt.",
				"linkInstructions": "“stalen balkons” → /diensten/balkons · “Schiedam” → its project page · “Zoeterwoude-Dorp” → /projecten/stalen-balkonconstructie-zoeterwoude-dorp · “ophangen, uitkragen of op kolommen” → /blog/balkon-ophangen-uitkragen- kolommen · related blogs: /blog/balkon-ophangen-uitkragen-kolommen, /blog/stalen- balustrades-appartementen",
				"links": [
					{
						"text": "stalen balkons",
						"url": "/diensten/balkons"
					},
					{
						"text": "Zoeterwoude-Dorp",
						"url": "/projecten/stalen-balkonconstructie-zoeterwoude-dorp"
					},
					{
						"text": "ophangen, uitkragen of op kolommen",
						"url": "/blog/balkon-ophangen-uitkragen-kolommen"
					}
				],
				"related": ["/blog/balkon-ophangen-uitkragen-kolommen", "/blog/stalen-balustrades-appartementen"],
				"photoDescription": "appartementengebouw met stalen balkons",
				"image": "/blog-images/balkon-vervangen-uitbreiden-aannemer.webp",
				"photo2": "/blog-images/balkon-vervangen-uitbreiden-aannemer.webp",
				"imageAlt": "appartementengebouw met stalen balkons",
				"excerpt": "Voor een nieuw of groter balkon moet je vier dingen weten: waar het aan vast kan, van wie de delen zijn waar je op steunt, of er een vergunning nodig is en hoe het balkon op zijn plek komt. Zoek dat uit voordat je een prijs afgeeft. Dan voorkom je verrassingen tijdens de uitvoering, en meerwerk dat je niet meer kunt doorrekenen.",
				"body": [
					{
						"type": "h2",
						"text": "Renoveren of meteen uitbreiden?"
					},
					{
						"type": "p",
						"text": "Moet een balkon toch helemaal gerenoveerd worden, reken dan ook een uitbreiding door. Dat deden wij bij projecten in Schiedam en Zoeterwoude-Dorp. Uitbreiden bleek daar maar een fractie meer te kosten dan alleen renoveren. De opdrachtgever kreeg voor een klein verschil een groter balkon, en dat is een sterk verhaal in je offerte."
					},
					{
						"type": "p",
						"text": "Of dat bij jouw project ook zo uitpakt, hangt af van de constructie, de gewenste maat en de vergunning. Vraag daarom beide opties tegelijk aan. Dan kun je ze eerlijk naast elkaar leggen en de opdrachtgever een echte keuze geven."
					},
					{
						"type": "h2",
						"text": "Waar kan het balkon aan vast?"
					},
					{
						"type": "p",
						"text": "Begin bij het gebouw, niet bij het balkon. Een betonvloer, een houten balklaag en een gemetselde gevel vragen elk om een andere oplossing. Oude tekeningen helpen, maar laten niet altijd zien hoe het echt gebouwd is. Het komt regelmatig voor dat een vloer anders ligt of een gevel anders is opgebouwd dan op papier."
					},
					{
						"type": "p",
						"text": "Maak daarom waar nodig een klein stuk open voordat de constructie wordt uitgewerkt. De constructeur bepaalt daarna of de bestaande constructie de krachten aankan en welke manier van dragen past. Daarover lees je meer in onze blog over ophangen, uitkragen of op kolommen."
					},
					{
						"type": "h2",
						"text": "Van wie is het deel waar je op steunt?"
					},
					{
						"type": "p",
						"text": "Een uitbouw onder het balkon of de tuin van de onderburen lijkt soms een logische plek voor een kolom of steunpunt. Hoort dat deel bij een andere woning, dan kun je het niet zomaar gebruiken. Controleer daarom vooraf wat van de opdrachtgever is, wat van de buren en wat gemeenschappelijk. Bij een appartement heb je bijna altijd ook met de VvE te maken, en die moet vaak eerst instemmen."
					},
					{
						"type": "p",
						"text": "Praat ook vroeg met de buren. Een ontwerp dat technisch klopt maar waar de onderburen niet mee akkoord gaan, moet later worden omgegooid. Dat kost tijd en geld."
					},
					{
						"type": "h2",
						"text": "Heb je een vergunning nodig?"
					},
					{
						"type": "p",
						"text": "Vaak wel, omdat een balkon het aanzicht van het gebouw verandert. Doe de vergunningcheck in het Omgevingsloket en vraag bij twijfel de gemeente. Houd er rekening mee dat de gemeente om extra constructieve stukken kan vragen, zoals een berekening van de aansluiting op de bestaande vloer. Start de productie pas als duidelijk is wat er is goedgekeurd. Een balkon dat al gemaakt is en dan anders moet, is het duurste scenario."
					},
					{
						"type": "h2",
						"text": "Hoe komt het balkon op zijn plek?"
					},
					{
						"type": "p",
						"text": "Een balkon aan de achtergevel kan op tekening hetzelfde zijn als een balkon aan de straatkant. In de uitvoering is het een ander verhaal. Kijk daarom vooraf naar de toegang, de ruimte voor een kraan, de steigers en wat er eventueel door de woning moet. Soms is het slimmer om een balkon in delen te maken en op de bouw met bouten te verbinden. Dat scheelt een kraan en houdt de planning in de hand."
					},
					{
						"type": "h2",
						"text": "Wat stuur je mee met je aanvraag?"
					},
					{
						"type": "p",
						"text": "Voor een goede prijs heeft de staalbouwer het adres en de verdieping nodig, foto’s van de gevel, de onderkant en de omgeving, en de gewenste breedte en diepte. Stuur bestaande tekeningen mee als die er zijn, en geef aan wat je weet over de vloer en de gevel. Vermeld van wie de delen eronder en ernaast zijn, hoe het staat met de vergunning en de constructieberekening, en welk hekwerk, welke vloer en welke kleur de opdrachtgever wil. Geef ook aan hoe de plek bereikbaar is voor de montage."
					},
					{
						"type": "p",
						"text": "Is nog niet alles bekend? Begin dan met foto’s en globale maten. Geef wel aan wat nog onzeker is, zodat dat duidelijk in de offerte staat en niet later als meerwerk terugkomt."
					}
				],
				"faq": [
					{
						"q": "Kan een bestaand balkon groter worden gemaakt?",
						"a": "Vaak wel. Of het kan, hangt af van wat de gevel en de vloer kunnen dragen en wat de gemeente toestaat. Bij een renovatie is het vaak maar een klein verschil in prijs."
					},
					{
						"q": "Hoe lang duurt het om een stalen balkon te maken?",
						"a": "Dat hangt af van de vergunning, het tekenwerk en het aantal balkons. De productie en montage zelf gaan snel, omdat het balkon in de werkplaats wordt gemaakt en op de bouw alleen nog wordt geplaatst."
					},
					{
						"q": "Wie regelt de constructieve berekening?",
						"a": "De constructeur van het project. Wij leveren de werktekeningen en stemmen de details met hem af."
					}
				],
				"cta": {
					"title": "Laat ons meekijken",
					"text": "FerroWorks maakt stalen balkons voor aannemers, van inmeten en werktekening tot productie en montage. Stuur je foto’s of tekening, dan kijken wij mee welke oplossing past.",
					"button": "Stuur je foto’s of tekening",
					"url": "/contact"
				}
			},
			{
				"id": "balkon-ophangen-uitkragen-kolommen",
				"slug": "balkon-ophangen-uitkragen-kolommen",
				"title": "Balkon ophangen, uitkragen of op kolommen: wat past bij welk gebouw?",
				"category": "Blog",
				"date": "2026-12-19",
				"publishedAt": "2026-12-19",
				"readTime": "3 min",
				"status": "Gepubliceerd",
				"isPublished": true,
				"author": "Michel Bedijn",
				"seoTitle": "Balkon ophangen, uitkragen of op kolommen? | FerroWorks",
				"seoDescription": "Drie manieren om een stalen balkon te dragen. Lees wanneer je uitkragen, ophangen of kolommen kiest en wat dat betekent voor je project.",
				"linkInstructions": "“stalen balkons” → /diensten/balkons · “Amsterdam” → its project page, if there is one · “balkon vervangen of uitbreiden” → /blog/balkon-vervangen-uitbreiden- aannemer · related blogs: /blog/balkon-vervangen-uitbreiden-aannemer, /blog/stalen- balustrades-appartementen",
				"links": [{
					"text": "stalen balkons",
					"url": "/diensten/balkons"
				}, {
					"text": "balkon vervangen of uitbreiden",
					"url": "/blog/balkon-vervangen-uitbreiden-aannemer"
				}],
				"related": ["/blog/balkon-vervangen-uitbreiden-aannemer", "/blog/stalen-balustrades-appartementen"],
				"photoDescription": "gevel met stalen balkons, van onderaf",
				"image": "/blog-images/balkon-ophangen-uitkragen-kolommen.webp",
				"photo2": "/blog-images/balkon-ophangen-uitkragen-kolommen.webp",
				"imageAlt": "gevel met stalen balkons, van onderaf",
				"excerpt": "Een stalen balkon kan vrij uitkragen, aan trekstangen hangen of op kolommen staan. Welke oplossing past, hangt vooral af van wat de gevel en de vloer kunnen dragen, en of de ruimte onder het balkon vrij moet blijven. De keuze bepaalt niet alleen hoe het balkon eruitziet, maar ook de prijs, de planning en wie er toestemming moet geven.",
				"body": [
					{
						"type": "h2",
						"text": "De drie opties naast elkaar"
					},
					{
						"type": "p",
						"text": "Type Past goed als Let op"
					},
					{
						"type": "p",
						"text": "Uitkragend de vloer sterk genoeg is en je niets onder of boven het balkon wilt grote krachten op de aansluiting, zeker bij een diep balkon"
					},
					{
						"type": "p",
						"text": "Opgehangen de ruimte onder het balkon vrij moet blijven er is een sterk punt boven het balkon nodig en de stangen blijven in zicht"
					},
					{
						"type": "p",
						"text": "Op kolommen de gevel weinig kan dragen of het balkon diep wordt er is een fundering en ruimte op de grond nodig"
					},
					{
						"type": "h2",
						"text": "Wanneer kies je een uitkragend balkon?"
					},
					{
						"type": "p",
						"text": "Een uitkragend balkon oogt rustig, omdat je geen kolommen of stangen ziet. Daar staat tegenover dat de aansluiting op het gebouw alle krachten opvangt. Bij een betonvloer zijn er vaak meer mogelijkheden dan bij een houten balklaag. Bij een diep balkon wordt de aansluiting al snel zwaar en dus duurder. Let ook op de koudebrug: waar het staal door de gevel naar binnen loopt, is een thermische onderbreking nodig om condens en kou binnen te voorkomen."
					},
					{
						"type": "h2",
						"text": "Wanneer hang je een balkon op?"
					},
					{
						"type": "p",
						"text": "Trekstangen nemen een deel van de belasting over, waardoor de aansluiting bij de vloer minder zwaar wordt belast. De gevel boven het balkon moet dan wel sterk genoeg zijn. Controleer ook of de stangen niet voor een raam of deur langs lopen, want ze blijven altijd zichtbaar. Laat de opdrachtgever daarom vroeg een tekening of schets zien van hoe het eruit komt te zien."
					},
					{
						"type": "h2",
						"text": "Wanneer zet je een balkon op kolommen?"
					},
					{
						"type": "p",
						"text": "Kolommen brengen de belasting naar de grond en ontlasten de gevel. Dat is handig bij oudere gebouwen met een zwakke gevel of bij grotere balkons. Je hebt dan wel een fundering nodig, en toestemming om de kolommen op die plek te zetten. Bij meerdere verdiepingen kunnen balkons boven elkaar dezelfde kolommen gebruiken, wat per balkon voordeliger is."
					},
					{
						"type": "h2",
						"text": "Wat doe je als kolommen niet mogen?"
					},
					{
						"type": "p",
						"text": "Bij een balkonproject in Amsterdam wilden de onderburen geen kolommen in hun tuin. Daarom kozen we voor verankering aan de gevel met staafankers. De tuin bleef vrij en het balkon had geen kolommen nodig. Voor zo’n situatie is dat een mooie oplossing, maar de gevel moet het wel aankunnen. De constructeur bepaalt welke ankers nodig zijn en hoe diep ze de gevel in moeten. Vraag de onderburen daarom vroeg naar hun wensen. Dat voorkomt dat je het ontwerp later moet omgooien. Meer over eigendom en toestemming lees je in onze blog over balkon vervangen of uitbreiden."
					},
					{
						"type": "h2",
						"text": "Kun je de opties combineren?"
					},
					{
						"type": "p",
						"text": "Ja. Een balkon kan bijvoorbeeld aan de gevel vastzitten en aan de voorkant op twee kolommen staan. Zo verdeel je de krachten over de gevel en de fundering, en hoeft geen van beide alles te dragen. Bij renovaties is zo’n combinatie vaak de oplossing die het best past bij een bestaand gebouw."
					},
					{
						"type": "h2",
						"text": "Wie maakt de keuze?"
					},
					{
						"type": "p",
						"text": "De constructeur rekent de oplossing door. De staalbouwer kijkt of die goed te maken en te monteren is. Laat die twee vroeg met elkaar praten. Een detail dat op papier klopt, kan in de werkplaats of op de steiger veel extra werk geven. Wij stemmen de details daarom altijd af met de constructeur voordat de werktekeningen definitief zijn."
					}
				],
				"faq": [
					{
						"q": "Welke oplossing is het goedkoopst?",
						"a": "Dat verschilt per gebouw. Een uitkragend balkon heeft geen fundering nodig, maar wel een zware aansluiting. Kolommen ontlasten de gevel, maar vragen een fundering. De constructie en de situatie bepalen wat het voordeligst is."
					},
					{
						"q": "Heb je voor kolommen toestemming van de buren nodig?",
						"a": "Als de kolommen op grond van de buren of van de VvE komen, wel. Regel dat vooraf, anders loopt het project vast."
					},
					{
						"q": "Wat is een koudebrug bij een balkon?",
						"a": "Een koudebrug ontstaat als staal van buiten doorloopt naar binnen. Daar koelt de vloer af en kan condens ontstaan. Een thermische onderbreking tussen balkon en vloer voorkomt dat."
					}
				],
				"cta": {
					"title": "Weet je nog niet welke optie past?",
					"text": "Stuur foto’s van de gevel en de ruimte eronder, met de gewenste maten. Wij denken mee over de constructie van je stalen balkons en stemmen die af met de constructeur.",
					"button": "Stuur je foto’s of tekening",
					"url": "/contact"
				}
			},
			{
				"id": "stalen-trap-inmeten",
				"slug": "stalen-trap-inmeten",
				"title": "Stalen trap inmeten: wanneer kan het en wat moet er klaar zijn?",
				"category": "Blog",
				"date": "2026-12-19",
				"publishedAt": "2026-12-19",
				"readTime": "3 min",
				"status": "Gepubliceerd",
				"isPublished": true,
				"author": "Michel Bedijn",
				"seoTitle": "Stalen trap inmeten: wanneer en wat moet klaar zijn? | FerroWorks",
				"seoDescription": "Te vroeg inmeten geeft passingsproblemen, te laat kost planning. Lees wanneer je een stalen trap inmeet en wat er dan klaar moet zijn.",
				"linkInstructions": "“stalen trappen” → /diensten/trappen · “balustrades” → /blog/stalen- balustrades-appartementen · related blogs: /blog/stalen-balustrades- appartementen, /blog/balkon-vervangen-uitbreiden-aannemer",
				"links": [{
					"text": "stalen trappen",
					"url": "/diensten/trappen"
				}, {
					"text": "balustrades",
					"url": "/blog/stalen-balustrades-appartementen"
				}],
				"related": ["/blog/stalen-balustrades-appartementen", "/blog/balkon-vervangen-uitbreiden-aannemer"],
				"photoDescription": "stalen trap in een nieuwbouwproject",
				"image": "/blog-images/stalen-trap-inmeten.webp",
				"photo2": "/blog-images/stalen-trap-inmeten.webp",
				"imageAlt": "stalen trap in een nieuwbouwproject",
				"excerpt": "Meet een stalen trap in zodra de aansluitpunten vastzitten en de afgewerkte vloerhoogtes bekend zijn. De vloeren hoeven dan nog niet klaar te zijn, zolang de opbouwhoogtes definitief zijn. Te vroeg inmeten geeft een trap die net niet past. Te laat inmeten kost je weken in de planning.",
				"body": [
					{
						"type": "h2",
						"text": "Waarom is de afgewerkte vloerhoogte zo belangrijk?"
					},
					{
						"type": "p",
						"text": "De totale hoogte van een trap wordt verdeeld over gelijke optreden. Komt er later 20 millimeter dekvloer of tegelwerk bij, dan krijgt de eerste of laatste trede een andere hoogte dan de rest. Dat loopt slecht, voldoet mogelijk niet meer aan de eisen en is in staal lastig te herstellen. Meet daarom altijd vanaf het peil en noteer de vloeropbouw beneden en boven. Geef het direct door als die opbouw nog verandert."
					},
					{
						"type": "h2",
						"text": "Wat moet er klaar zijn voor het inmeten?"
					},
					{
						"type": "p",
						"text": "Het trapgat moet de definitieve maat hebben en het peil moet duidelijk zijn aangegeven. De vloeropbouw onder en boven moet vaststaan. De wanden langs de trap staan bij voorkeur al, of in elk geval is bekend hoe dik de afwerking wordt. De plekken waar de trap aan vast komt moeten bereikbaar zijn, en het moet duidelijk zijn waar leidingen en installaties in de buurt lopen. Is dat allemaal bekend, dan kan er worden ingemeten, ook als de bouw nog volop bezig is."
					},
					{
						"type": "h2",
						"text": "Hoe meten wij een trap in?"
					},
					{
						"type": "p",
						"text": "Wij meten alle aansluitingen zelf in voordat de productie begint. Is de situatie ingewikkeld, dan kunnen we ook in 3D inmeten. Die maten verwerken we in de werktekening, zodat de trap maatvast op de bouw aankomt en past op de plek waar hij moet komen. De tekening krijg je ter controle voordat we gaan maken."
					},
					{
						"type": "h2",
						"text": "Wat doe je als de planning niet kan wachten?"
					},
					{
						"type": "p",
						"text": "Soms moet de productie starten voordat de bouw zover is. Spreek dan vaste maten af en leg vast wie ze bewaakt. Houd stelruimte op de plekken waar dat kan, bijvoorbeeld bij de voetplaat of de aansluiting op het bordes. Zo vang je kleine afwijkingen op zonder op de bouw te hoeven slijpen of lassen."
					},
					{
						"type": "h2",
						"text": "Wat gaat er vaak mis?"
					},
					{
						"type": "p",
						"text": "De meest voorkomende fout is dat de tekening als maat wordt gebruikt, terwijl de bouw afwijkt. Een trapgat dat 30 millimeter kleiner is dan getekend, is op de bouw een groot probleem. Ook komt het voor dat de vloeropbouw na het inmeten nog verandert, zonder dat de staalbouwer het hoort."
					},
					{
						"type": "p",
						"text": "Een klassieker is de trap die precies past, maar niet meer naar binnen kan. Dat klinkt als een grap, tot je met een trap voor een dichte gevel staat. Controleer daarom de route naar binnen tegelijk met de maten, en bespreek of de trap in delen moet worden gemaakt. Let ten slotte op de leuning: die kan botsen met een kozijn, een deur of een leiding die op de tekening nergens stond."
					},
					{
						"type": "h2",
						"text": "Hoe plan je het inmeten?"
					},
					{
						"type": "p",
						"text": "Werk terug vanaf de montagedatum. Reken tijd voor de werktekening, de controle en het akkoord, de productie, het verzinken of coaten en het transport. Plan het inmeten vóór het definitieve akkoord op de tekening, zodat de werkelijke maten erin staan. En geef wijzigingen na het inmeten direct door, niet pas als de trap al in productie is."
					}
				],
				"faq": [
					{
						"q": "Kan een stalen trap worden ingemeten voordat de vloeren liggen?",
						"a": "Ja, als de opbouwhoogte van de vloeren definitief is. De vloer zelf hoeft er nog niet te liggen."
					},
					{
						"q": "Hoe lang duurt het van inmeten tot montage?",
						"a": "Dat hangt af van het tekenwerk, het akkoord en de afwerking. Geef je gewenste montagedatum door, dan plannen we het inmeten zo dat die haalbaar is."
					},
					{
						"q": "Wat als de maten op de bouw afwijken van de tekening?",
						"a": "Daarom meten wij altijd zelf in. De trap wordt gemaakt op de werkelijke maten, niet op die van de tekening."
					}
				],
				"cta": {
					"title": "Een stalen trap in je planning?",
					"text": "FerroWorks meet in, tekent, produceert en monteert stalen trappen en bordessen voor aannemers. Stuur je tekening en gewenste montagedatum, dan kijken we wanneer inmeten het beste kan. Lees ook wat je nodig hebt voor de balustrades erbij.",
					"button": "Stuur je tekening",
					"url": "/contact"
				}
			},
			{
				"id": "stalen-balustrades-appartementen",
				"slug": "stalen-balustrades-appartementen",
				"title": "Stalen balustrades voor appartementen: wat heeft de staalbouwer nodig voor een prijs?",
				"category": "Blog",
				"date": "2026-12-19",
				"publishedAt": "2026-12-19",
				"readTime": "3 min",
				"status": "Gepubliceerd",
				"isPublished": true,
				"author": "Michel Bedijn",
				"seoTitle": "Stalen balustrades appartementen: zo vraag je een prijs aan | FerroWorks",
				"seoDescription": "Welke gegevens heeft een staalbouwer nodig voor een goede prijs van balustrades? Uitleg over herhaling, hoogte, bevestiging en montage.",
				"linkInstructions": "“hekwerken en balustrades” → /diensten/hekwerken · “De Pijp” → /projecten/hekwerk-amsterdam-de-pijp · “verzinken of RVS” → /blog/verzinken-of-rvs · related blogs: /blog/verzinken-of-rvs, /blog/balkon-vervangen-uitbreiden-aannemer",
				"links": [
					{
						"text": "hekwerken en balustrades",
						"url": "/diensten/hekwerken"
					},
					{
						"text": "De Pijp",
						"url": "/projecten/hekwerk-amsterdam-de-pijp"
					},
					{
						"text": "verzinken of RVS",
						"url": "/blog/verzinken-of-rvs"
					}
				],
				"related": ["/blog/verzinken-of-rvs", "/blog/balkon-vervangen-uitbreiden-aannemer"],
				"photoDescription": "appartementengebouw met stalen balustrades",
				"image": "/blog-images/stalen-balustrades-appartementen.webp",
				"photo2": "/blog-images/stalen-balustrades-appartementen.webp",
				"imageAlt": "appartementengebouw met stalen balustrades",
				"excerpt": "Voor een goede prijs heeft een staalbouwer de lengtes, het aantal hoeken, de bevestiging, het type vulling en de afwerking nodig. Alleen het aantal meters is niet genoeg. Twee projecten met evenveel meters kunnen heel verschillend zijn om te maken en te monteren, en dus ook in prijs.",
				"body": [
					{
						"type": "h2",
						"text": "Waarom zegt een meterprijs niet alles?"
					},
					{
						"type": "p",
						"text": "Honderd meter in gelijke, rechte delen maak je in serie. Honderd meter verdeeld over balkons met verschillende maten en hoeken vraagt veel meer tekenwerk, lassen en montage. Vraag je een meterprijs, stuur dan altijd een overzicht mee van de typen en aantallen. Anders vergelijk je prijzen die niet over hetzelfde gaan."
					},
					{
						"type": "h2",
						"text": "Wat bepaalt de prijs?"
					},
					{
						"type": "p",
						"text": "Herhaling is de grootste factor: hoeveel balustrades zijn precies gelijk? Daarna tellen de hoeken, want elke hoek vraagt extra werk. De vulling maakt verschil, zoals spijlen, lamellen of een ander type. De bevestiging bepaalt veel van het montagewerk: op de vloer, tegen de zijkant van de vloer of tussen wanden. De afwerking telt mee, zoals verzinkt, gepoedercoat of allebei, en in welke kleur. En tot slot de montage: kan dat vanaf een steiger, een hoogwerker of alleen vanaf het balkon zelf?"
					},
					{
						"type": "h2",
						"text": "Welke hoogte moet een balustrade hebben?"
					},
					{
						"type": "p",
						"text": "Bij nieuwbouw is een vloerafscheiding in de basis minimaal 1 meter hoog, gemeten vanaf de vloer. Ligt de vloer meer dan 13 meter boven het terrein, dan is dat minimaal 1,2 meter. Dat staat in artikel 4.21 van het Besluit bouwwerken leefomgeving. Er zijn uitzonderingen, en voor openingen in de balustrade gelden aparte regels. Bij renovatie kunnen andere eisen gelden."
					},
					{
						"type": "p",
						"text": "Meet altijd vanaf de afgewerkte vloer. Komt er nog een vlonder of tegels op het balkon, dan blijft er minder hoogte over dan op de ruwbouwtekening staat. Dat is een bekende valkuil."
					},
					{
						"type": "h2",
						"text": "Hoe houd je de prijs beheersbaar?"
					},
					{
						"type": "p",
						"text": "Kijk of je maten gelijk kunt trekken. Door een klein verschil per balkon moeten onderdelen soms apart worden getekend en gezaagd. Met een paar vaste typen kan de staalbouwer grotere series maken en gaat de montage vlotter. Bespreek dit voordat de tekeningen definitief zijn, want daarna is het lastig om nog te schuiven."
					},
					{
						"type": "p",
						"text": "Ook de materiaalkeuze telt. Voor grote series is verzinkt staal vaak voordelig. Bij kleinere hekwerken kan RVS juist goedkoper uitpakken. Lees daarover onze blog over verzinken of RVS."
					},
					{
						"type": "h2",
						"text": "Waarom telt de montageroute mee in de prijs?"
					},
					{
						"type": "p",
						"text": "De route naar het balkon bepaalt hoe groot de delen kunnen zijn en of er een kraan nodig is. Bij een balkonproject in De Pijp in Amsterdam keken we na het inmeten daarom eerst naar die route. Daarop hebben we de lengte van de hekwerken afgestemd. Ze konden in twee delen door de woning naar het balkon en zijn daar gemonteerd, zonder dure kraan."
					},
					{
						"type": "p",
						"text": "Stuur bij je aanvraag dus ook foto’s mee van de toegang, het trappenhuis en de deuren. Dan kan de staalbouwer daar bij het ontwerp en de prijs al rekening mee houden."
					},
					{
						"type": "h2",
						"text": "Wat stuur je mee met je prijsaanvraag?"
					},
					{
						"type": "p",
						"text": "Stuur gevelaanzichten en plattegronden, en een overzicht van de aantallen per type met lengtes en hoeken. Geef de hoogte en de afgewerkte vloeropbouw aan, het type vulling, het bevestigingsdetail en de ondergrond, en de afwerking en kleur. Vermeld wie de constructieve berekening verzorgt, hoe er gemonteerd kan worden en wat de gewenste planning is. Hoe completer de aanvraag, hoe scherper en betrouwbaarder de prijs."
					}
				],
				"faq": [
					{
						"q": "Kun je een prijs per meter geven?",
						"a": "Als indicatie wel, maar alleen met een overzicht van typen, hoeken en aantallen. Zonder die gegevens zegt een meterprijs weinig."
					},
					{
						"q": "Moet een balustrade constructief worden berekend?",
						"a": "Ja, een balustrade moet de voorgeschreven belasting kunnen opnemen. Meestal rekent de constructeur van het project dit door, of wordt het in overleg met ons geregeld."
					},
					{
						"q": "Kan een balustrade in een RAL-kleur?",
						"a": "Ja. Meestal wordt het staal eerst verzinkt en daarna gepoedercoat in de gewenste kleur."
					}
				],
				"cta": {
					"title": "Balustrades in je project?",
					"text": "FerroWorks maakt en monteert stalen hekwerken en balustrades voor aannemers, met spijlen of lamellen. Stuur je tekeningen, dan kijken we ook waar herhaling mogelijk is.",
					"button": "Stuur je tekeningen",
					"url": "/contact"
				}
			},
			{
				"id": "verzinken-of-rvs",
				"slug": "verzinken-of-rvs",
				"title": "Verzinken of RVS? Kijk verder dan de kiloprijs",
				"category": "Blog",
				"date": "2026-12-19",
				"publishedAt": "2026-12-19",
				"readTime": "2 min",
				"status": "Gepubliceerd",
				"isPublished": true,
				"author": "Michel Bedijn",
				"seoTitle": "Verzinken of RVS? Zo kies je voor jouw project | FerroWorks",
				"seoDescription": "RVS kost per kilo meer dan staal, maar kijk ook naar verzinken, transport en tijd. Lees wanneer verzinkt staal of RVS beter past.",
				"linkInstructions": "“hekwerken” → /diensten/hekwerken · “staalconstructies” → /diensten/staalconstructies · “De Pijp” → /projecten/hekwerk-amsterdam-de-pijp · “304 of 316” → /blog/rvs-304-of-316 · related blogs: /blog/rvs-304-of-316, /blog/prijs- rvs-laswerk",
				"links": [
					{
						"text": "hekwerken",
						"url": "/diensten/hekwerken"
					},
					{
						"text": "staalconstructies",
						"url": "/diensten/staalconstructies"
					},
					{
						"text": "De Pijp",
						"url": "/projecten/hekwerk-amsterdam-de-pijp"
					},
					{
						"text": "304 of 316",
						"url": "/blog/rvs-304-of-316"
					}
				],
				"related": ["/blog/rvs-304-of-316", "/blog/prijs-rvs-laswerk"],
				"photoDescription": "RVS-hekwerk naast verzinkt staalwerk",
				"image": "/blog-images/verzinken-of-rvs.webp",
				"photo2": "/blog-images/verzinken-of-rvs.webp",
				"imageAlt": "RVS-hekwerk naast verzinkt staalwerk",
				"excerpt": "Verzinkt staal is vaak de logische keuze voor staalwerk buiten. RVS is per kilo duurder, maar kan bij kleine onderdelen of een krappe planning toch voordeliger uitpakken. Vergelijk daarom niet alleen de kiloprijs, maar de totale kosten en de doorlooptijd.",
				"body": [
					{
						"type": "h2",
						"text": "Waarom zegt de kiloprijs niet alles?"
					},
					{
						"type": "p",
						"text": "Verzinkt staal gaat na het lassen nog naar de verzinkerij. Dat betekent extra transport, extra tijd in de planning en soms nabewerking als er na het verzinken iets moet worden rechtgezet of bijgewerkt. Bij RVS valt die stap weg, maar zijn het materiaal en vaak ook de bewerking duurder."
					},
					{
						"type": "p",
						"text": "Zet daarom alle posten naast elkaar: het materiaal, het zagen, lassen en afwerken, het verzinken of een andere oppervlaktebehandeling, het transport en de doorlooptijd. Bij zwaar constructiewerk telt het materiaal meestal het zwaarst. Bij kleine onderdelen wegen de andere posten relatief veel meer mee."
					},
					{
						"type": "h2",
						"text": "Wanneer kies je verzinkt staal?"
					},
					{
						"type": "p",
						"text": "Verzinkt staal past goed bij grotere en zwaardere constructies, zoals staalconstructies, balkons en trappen buiten. Het is ook de logische keuze als het staal toch een kleur krijgt met poedercoating. En het werkt goed als er genoeg tijd in de planning zit voor het verzinken en het transport."
					},
					{
						"type": "p",
						"text": "Houd bij het ontwerp wel rekening met het zinkbad. Holle profielen hebben gaten nodig om lucht en zink te laten in- en uitstromen, en dun of ongelijk materiaal kan in het hete bad vervormen. Een goede staalbouwer houdt daar in de werktekening al rekening mee."
					},
					{
						"type": "h2",
						"text": "Wanneer is RVS het bekijken waard?"
					},
					{
						"type": "p",
						"text": "RVS is interessant bij kleine of fijne onderdelen met weinig gewicht, als de planning krap is, bij leuningen en andere delen die mensen vaak aanraken, en als je het materiaal in het zicht wilt houden zonder coating. RVS heeft geen zinklaag of verf nodig als bescherming tegen roest. Met de juiste soort en af en toe schoonmaken blijft het lang mooi."
					},
					{
						"type": "h2",
						"text": "Waarom maken wij kleinere hekwerken vaak in RVS?"
					},
					{
						"type": "p",
						"text": "Bij verzinken betaal je ook opstartkosten. Bij een klein hekwerk drukken die zwaar op de prijs, omdat je ze over weinig meters verdeelt. Met RVS heb je die kosten niet, en ook geen extra transport en wachttijd. Daarom maken wij kleinere hekwerken over het algemeen in RVS, zoals bij projecten in De Pijp, Oud-Zuid en Den Haag."
					},
					{
						"type": "h2",
						"text": "RVS 304 of 316?"
					},
					{
						"type": "p",
						"text": "Ook RVS kan vlekken krijgen als de soort niet past bij de plek. Voor veel toepassingen is 304 geschikt. Dicht bij zee, bij strooizout of bij een zwembad ligt 316 meer voor de hand. Lees daarover meer in onze blog over 304 of 316."
					},
					{
						"type": "h2",
						"text": "Vier vragen voordat je kiest"
					},
					{
						"type": "p",
						"text": "Waar komt het staalwerk te staan, binnen, buiten of aan de kust? Hoe zwaar is het, en is het dragend? Hoeveel tijd zit er tussen de opdracht en de montage? En moet het een kleur krijgen? Met de antwoorden op die vier vragen is de keuze meestal snel gemaakt."
					}
				],
				"faq": [
					{
						"q": "Is RVS altijd duurder dan verzinkt staal?",
						"a": "Per kilo wel. Maar bij kleine onderdelen kan RVS toch voordeliger zijn, omdat de opstartkosten van het verzinken en het transport wegvallen."
					},
					{
						"q": "Hoe lang duurt verzinken?",
						"a": "Reken op enkele dagen tot een week extra in de planning, inclusief transport. Bij drukte bij de verzinkerij kan dat langer zijn."
					},
					{
						"q": "Kan RVS ook een kleur krijgen?",
						"a": "Ja, RVS kan worden gecoat, maar meestal wordt het juist gekozen omdat het zonder coating mooi blijft."
					}
				],
				"cta": {
					"title": "Twijfel je bij jouw project?",
					"text": "Stuur je tekening. Wij kijken welke uitvoering past bij het gebruik, de planning en het budget.",
					"button": "Stuur je tekening",
					"url": "/contact"
				}
			},
			{
				"id": "rvs-304-of-316",
				"slug": "rvs-304-of-316",
				"title": "RVS 304 of 316: welke zet je in je bestek of offerte?",
				"category": "Blog",
				"date": "2026-12-19",
				"publishedAt": "2026-12-19",
				"readTime": "2 min",
				"status": "Gepubliceerd",
				"isPublished": true,
				"author": "Michel Bedijn",
				"seoTitle": "RVS 304 of 316? Zo kies je voor jouw project | FerroWorks",
				"seoDescription": "Moet je hekwerk of leuning in RVS 304 of 316? Lees wanneer 304 genoeg is, wanneer je 316 nodig hebt en wat het kost als je verkeerd kiest.",
				"linkInstructions": "“hekwerken” → /diensten/hekwerken · “scheepsbouw” → /sectoren/scheepsbouw · “roestvlekken” → /blog/roestvlekken-rvs-voorkomen · related blogs: /blog/verzinken-of-rvs, /blog/prijs-rvs-laswerk",
				"links": [
					{
						"text": "hekwerken",
						"url": "/diensten/hekwerken"
					},
					{
						"text": "scheepsbouw",
						"url": "/sectoren/scheepsbouw"
					},
					{
						"text": "roestvlekken",
						"url": "/blog/roestvlekken-rvs-voorkomen"
					}
				],
				"related": ["/blog/verzinken-of-rvs", "/blog/prijs-rvs-laswerk"],
				"photoDescription": "RVS-balustrade buiten, dichtbij",
				"image": "/blog-images/rvs-304-of-316.webp",
				"photo2": "/blog-images/rvs-304-of-316.webp",
				"imageAlt": "RVS-balustrade buiten, dichtbij",
				"excerpt": "Staat het RVS binnen, of buiten in het binnenland zonder strooizout? Dan is 304 meestal genoeg. Komt er zout of chloor bij, zoals aan de kust, op een schip, boven een gestrooide weg of bij een zwembad? Kies dan 316. Wie hier bezuinigt op de verkeerde plek, krijgt binnen een paar jaar bruine vlekken en een ontevreden opdrachtgever.",
				"body": [
					{
						"type": "h2",
						"text": "Waarom maakt het uit?"
					},
					{
						"type": "p",
						"text": "Beide soorten zijn roestvast, maar niet even goed bestand tegen zout. RVS 316 bevat molybdeen, en dat maakt het veel beter bestand tegen zeewater, strooizout en chloor. Bij 304 kan zout op den duur kleine putjes en bruine vlekken geven. Dat is geen constructief probleem, maar wel een zichtbaar probleem. En op een balkonhek of entreeleuning is dat precies waar de bewoner of opdrachtgever naar kijkt."
					},
					{
						"type": "table",
						"headers": [
							"",
							"RVS 304",
							"RVS 316"
						],
						"rows": [
							[
								"Binnen",
								"goed",
								"niet nodig"
							],
							[
								"Buiten, binnenland",
								"goed, met af en toe schoonmaken",
								"als het mooi moet blijven met weinig onderhoud"
							],
							[
								"Kust, strooizout, zwembad",
								"niet geschikt",
								"goed"
							],
							[
								"Op of aan een schip",
								"niet geschikt",
								"standaard"
							],
							[
								"Prijs",
								"lager",
								"hoger"
							]
						]
					},
					{
						"type": "h2",
						"text": "Wanneer is 304 genoeg?"
					},
					{
						"type": "p",
						"text": "Voor binnenwerk zoals trapleuningen, balustrades in een trappenhuis of een vide is 304 bijna altijd voldoende. Ook voor hekwerken en leuningen buiten in een woonwijk midden in het land werkt 304 goed, zolang de regen het kan schoonspoelen. Let wel op plekken waar vuil blijft liggen, zoals onder een overkapping of vlak langs een drukke weg. Daar helpt het om het een of twee keer per jaar af te nemen met water."
					},
					{
						"type": "h2",
						"text": "Wanneer moet je 316 kiezen?"
					},
					{
						"type": "p",
						"text": "Binnen een paar kilometer van de kust, op balkons boven een weg waar in de winter gestrooid wordt, bij zwembaden en in de scheepsbouw kies je 316. Ook als de opdrachtgever een hekwerk wil dat jarenlang mooi blijft zonder dat iemand ernaar omkijkt, is 316 de veilige keuze."
					},
					{
						"type": "h2",
						"text": "Is het verschil in prijs groot?"
					},
					{
						"type": "p",
						"text": "Het materiaal van 316 is duidelijk duurder dan 304. Maar bij een hekwerk of leuning zit het grootste deel van de prijs in het maken, lassen en afwerken, niet in het materiaal. Op het totaal valt het verschil daarom vaak mee. Vergelijk dat met de kosten van achteraf: roestvlekken laten verwijderen, onderdelen vervangen of een klacht van de opdrachtgever afhandelen. Dan is 316 op de juiste plek bijna altijd de goedkoopste keuze."
					},
					{
						"type": "h2",
						"text": "Zet het duidelijk in je stukken"
					},
					{
						"type": "p",
						"text": "Noem in je bestek of aanvraag niet alleen “RVS”, maar de soort. Een veelgebruikte omschrijving is RVS 304L (1.4307) of RVS 316L (1.4404). De L staat voor een variant die beter geschikt is om te lassen. Vraag bij oplevering het materiaalcertificaat op. Dan weet je zeker dat er geleverd is wat je hebt gevraagd, want aan de buitenkant zie je het verschil niet."
					},
					{
						"type": "h2",
						"text": "Ook 316 heeft goede afwerking nodig"
					},
					{
						"type": "p",
						"text": "Ook RVS 316 kan bruine vlekken krijgen als het na het lassen niet goed is schoongemaakt. De soort is dus niet het enige dat telt. Lees in onze blog over roestvlekken waar je verder op let."
					}
				],
				"faq": [
					{
						"q": "Kun je zien of een hekwerk van 304 of 316 is?",
						"a": "Nee, met het blote oog niet. Vraag het materiaalcertificaat van de leverancier op, of laat het meten."
					},
					{
						"q": "Wat kies ik als ik twijfel?",
						"a": "Kies buiten bij twijfel voor 316. Het verschil op het totaal is meestal klein, en je voorkomt klachten achteraf."
					},
					{
						"q": "Moet RVS buiten onderhouden worden?",
						"a": "Weinig. Een of twee keer per jaar afnemen met water en een zachte doek of borstel houdt het mooi, vooral op plekken waar de regen niet komt."
					}
				],
				"cta": {
					"title": "Twijfel je welke soort je nodig hebt?",
					"text": "Stuur je tekening of een paar foto’s van de plek. Wij adviseren welke RVS-soort past en wat dat betekent voor de prijs.",
					"button": "Stuur je tekening",
					"url": "/contact"
				}
			},
			{
				"id": "tig-laswerk-uitbesteden",
				"slug": "tig-laswerk-uitbesteden",
				"title": "RVS- of aluminium laswerk uitbesteden: zo krijg je wat je verwacht",
				"category": "Blog",
				"date": "2026-12-19",
				"publishedAt": "2026-12-19",
				"readTime": "2 min",
				"status": "Gepubliceerd",
				"isPublished": true,
				"author": "Michel Bedijn",
				"seoTitle": "RVS of aluminium laswerk uitbesteden: waar let je op? | FerroWorks",
				"seoDescription": "Laat je RVS of aluminium maken? Lees wat je aanlevert, hoe je de afwerking vastlegt en hoe je een werkplaats kiest die levert wat je verwacht.",
				"linkInstructions": "“staalconstructies” → /diensten/staalconstructies · “industrie” → /sectoren/industrie · “prijs” → /blog/prijs-rvs-laswerk · related blogs: /blog/rvs-304-of- 316, /blog/roestvlekken-rvs-voorkomen",
				"links": [
					{
						"text": "staalconstructies",
						"url": "/diensten/staalconstructies"
					},
					{
						"text": "industrie",
						"url": "/sectoren/industrie"
					},
					{
						"text": "prijs",
						"url": "/blog/prijs-rvs-laswerk"
					}
				],
				"related": ["/blog/rvs-304-of-316", "/blog/roestvlekken-rvs-voorkomen"],
				"photoDescription": "strakke TIG-las op een RVS-leuning, dichtbij",
				"image": "/blog-images/tig-laswerk-uitbesteden.webp",
				"photo2": "/blog-images/tig-laswerk-uitbesteden.webp",
				"imageAlt": "strakke TIG-las op een RVS-leuning, dichtbij",
				"excerpt": "Bij RVS- en aluminium laswerk gaat het zelden mis op het lassen zelf. Het gaat mis op verwachtingen: de afwerking is anders dan bedoeld, de maten kloppen net niet of het RVS krijgt na een jaar vlekken. Je voorkomt dat door vooraf drie dingen vast te leggen: wat je aanlevert, hoe het eruit moet zien en wie het maakt.",
				"body": [
					{
						"type": "h2",
						"text": "Lever aan wat de werkplaats nodig heeft"
					},
					{
						"type": "p",
						"text": "Hoe duidelijker je aanvraag, hoe beter de prijs klopt en hoe minder meerwerk achteraf. Stuur een tekening of 3D-model met maten. Noem de materiaalsoort, bijvoorbeeld RVS 316L of aluminium, en de diktes als die al bekend zijn. Geef aan hoeveel stuks je nodig hebt en wanneer het klaar moet zijn. Heb je nog geen tekening, stuur dan een schets met foto’s van de situatie. Een goede werkplaats denkt mee en kan het tekenwerk vaak overnemen."
					},
					{
						"type": "h2",
						"text": "Leg de afwerking vast, met een voorbeeld"
					},
					{
						"type": "p",
						"text": "Dit is het punt waar de meeste misverstanden ontstaan. “Netjes gelast” betekent voor iedereen iets anders. De las kan zichtbaar blijven als strakke rups, hij kan worden schoongemaakt, of hij kan helemaal worden weggeslepen en geborsteld zodat je niet meer ziet waar hij zit. Dat laatste kost veel meer tijd en dus geld."
					},
					{
						"type": "p",
						"text": "Geef daarom per onderdeel aan welke lassen in het zicht komen en hoe die eruit moeten zien. Het makkelijkst is een foto van een voorbeeld dat je goed vindt. Bespreek ook of het werk na het lassen wordt gereinigd. Bij RVS buiten is dat nodig om roestvlekken te voorkomen."
					},
					{
						"type": "h2",
						"text": "Kies de werkplaats op eerder werk"
					},
					{
						"type": "p",
						"text": "Vraag foto’s van vergelijkbaar werk en kijk naar de lassen. Een goede las is gelijkmatig van breedte en heeft een regelmatig patroon. Bij RVS is een lichte, goudgele kleur langs de las een goed teken. Donkerblauwe of grijze verkleuring betekent meer nabewerking, en als dat niet goed gebeurt, roest het daar later."
					},
					{
						"type": "p",
						"text": "Vraag ook hoe de werkplaats RVS en aluminium gescheiden houdt van gewoon staal. Slijpstof van staal op RVS geeft roestplekjes die op het werk lijken te zitten, terwijl het materiaal zelf goed is."
					},
					{
						"type": "h2",
						"text": "Vraag naar certificering bij dragend werk"
					},
					{
						"type": "p",
						"text": "Is het onderdeel dragend, zoals een frame, een bordes of een onderdeel van een staalconstructie? Dan moet de maker gecertificeerd zijn volgens EN 1090. Dat geldt ook voor RVS en aluminium. FerroWorks is gecertificeerd volgens EN 1090 in uitvoeringsklasse EXC2. Bij leidingwerk of werk in de voedingsmiddelen- en procesindustrie gelden vaak eigen eisen van de opdrachtgever. Stuur die mee bij je aanvraag."
					},
					{
						"type": "h2",
						"text": "Wat bepaalt de prijs?"
					},
					{
						"type": "p",
						"text": "Bij RVS en aluminium is de tijd meestal de grootste post, meer dan het materiaal. Het aantal meter las, het aantal zichtlassen en vooral de afwerking bepalen hoeveel uur er in een stuk gaat. Wil je weten waar je kunt besparen, lees dan onze blog over de prijs van RVS-laswerk."
					}
				],
				"faq": [
					{
						"q": "Welk lasproces wordt er gebruikt voor RVS en aluminium?",
						"a": "Meestal TIG-lassen. Dat geeft een strakke las met weinig nabewerking en is geschikt voor dun materiaal. Voor dikker werk wordt soms MIG gebruikt, omdat dat sneller gaat."
					},
					{
						"q": "Kan ik een los onderdeel laten maken, of alleen complete projecten?",
						"a": "Beide. Wij maken losse onderdelen en series, maar ook complete constructies voor de bouw en de industrie."
					},
					{
						"q": "Hoe snel kan het klaar zijn?",
						"a": "Dat hangt af van de omvang, het materiaal en de planning. Geef bij je aanvraag aan wanneer je het nodig hebt, dan zeggen wij direct of dat haalbaar is."
					}
				],
				"cta": {
					"title": "Zoek je een werkplaats voor RVS- of aluminium laswerk?",
					"text": "Stuur je tekening of schets. Wij kijken mee naar de uitvoering en de afwerking, en geven een prijs waar je op kunt rekenen.",
					"button": "Stuur je tekening",
					"url": "/contact"
				}
			},
			{
				"id": "roestvlekken-rvs-voorkomen",
				"slug": "roestvlekken-rvs-voorkomen",
				"title": "Roestvlekken op RVS: hoe voorkom je het bij je hekwerk of leuning?",
				"category": "Blog",
				"date": "2026-12-19",
				"publishedAt": "2026-12-19",
				"readTime": "2 min",
				"status": "Gepubliceerd",
				"isPublished": true,
				"author": "Michel Bedijn",
				"seoTitle": "Roestvlekken op RVS hekwerk voorkomen | FerroWorks",
				"seoDescription": "Bruine vlekken op een nieuw RVS-hekwerk of leuning? Lees waar het vandaan komt, hoe je het voorkomt en wat je vooraf afspreekt.",
				"linkInstructions": "“hekwerken” → /diensten/hekwerken · “balkons” → /diensten/balkons · “304 of 316” → /blog/rvs-304-of-316 · related blogs: /blog/rvs-304-of-316, /blog/tig-laswerk- uitbesteden",
				"links": [
					{
						"text": "hekwerken",
						"url": "/diensten/hekwerken"
					},
					{
						"text": "balkons",
						"url": "/diensten/balkons"
					},
					{
						"text": "304 of 316",
						"url": "/blog/rvs-304-of-316"
					}
				],
				"related": ["/blog/rvs-304-of-316", "/blog/tig-laswerk-uitbesteden"],
				"photoDescription": "RVS-leuning buiten, schoon en zonder vlekken",
				"image": "/blog-images/roestvlekken-rvs-voorkomen.webp",
				"photo2": "/blog-images/roestvlekken-rvs-voorkomen.webp",
				"imageAlt": "RVS-leuning buiten, schoon en zonder vlekken",
				"excerpt": "Bruine vlekken op een nieuw RVS-hekwerk komen bijna nooit door slecht materiaal. Meestal is het hekwerk na het lassen niet goed schoongemaakt, is de verkeerde RVS- soort gekozen of zit er vervuiling op het oppervlak. Dat is alle drie te voorkomen, als je het vooraf goed afspreekt.",
				"body": [
					{
						"type": "h2",
						"text": "Waar komen de vlekken vandaan?"
					},
					{
						"type": "p",
						"text": "RVS beschermt zichzelf met een dun, onzichtbaar laagje op het oppervlak. Op drie plekken kan dat laagje het laten afweten."
					},
					{
						"type": "p",
						"text": "De eerste is de las. Bij het lassen verkleurt het RVS ernaast geel, bruin of blauw. Op die verkleurde strook is het materiaal minder goed beschermd. Wordt die verkleuring niet goed verwijderd, dan verschijnen daar na een tijdje bruine strepen."
					},
					{
						"type": "p",
						"text": "De tweede is vervuiling. Als RVS wordt geslepen met gereedschap dat ook op gewoon staal is gebruikt, blijven er kleine ijzerdeeltjes op het oppervlak achter. Die roesten, en het lijkt alsof het RVS roest. Dat gebeurt ook op de bouw, als er vlak naast het hekwerk staal wordt geslepen."
					},
					{
						"type": "p",
						"text": "De derde is de omgeving. Zout uit zeelucht of strooizout tast RVS 304 aan. Op zulke plekken hoort RVS 316. Lees daarover onze blog over 304 of 316."
					},
					{
						"type": "h2",
						"text": "Spreek de nabehandeling af"
					},
					{
						"type": "p",
						"text": "Na het lassen moet RVS worden gereinigd. Dat heet beitsen of passiveren. Daarbij wordt de verkleuring langs de las verwijderd en herstelt de beschermlaag zich. Het kan met een pasta, in een bad of met een apparaat dat de las elektrisch schoonmaakt. Voor de klant maakt de methode niet veel uit. Wat telt, is dat het gebeurt."
					},
					{
						"type": "p",
						"text": "Vraag daarom bij elke offerte voor RVS hekwerken, leuningen of balustrades of het reinigen erin zit. Staat het er niet in, dan is de prijs misschien lager, maar loop je het risico dat je na een jaar vlekken hebt. Bij FerroWorks hoort het reinigen bij het laswerk."
					},
					{
						"type": "h2",
						"text": "Bescherm het hekwerk op de bouw"
					},
					{
						"type": "p",
						"text": "Het hekwerk kan in de werkplaats perfect zijn en op de bouw alsnog vervuilen. Slijpwerk aan staal in de buurt, cementspatten en bouwstof zijn de bekende boosdoeners. Monteer RVS daarom het liefst zo laat mogelijk in de bouw, of laat de beschermfolie zitten tot de vuile werkzaamheden klaar zijn. Spreek met de andere partijen af dat er niet vlak naast het RVS wordt geslepen. Dat geldt ook bij balkons waar later nog gevelwerk wordt gedaan."
					},
					{
						"type": "h2",
						"text": "Zitten er toch vlekken op?"
					},
					{
						"type": "p",
						"text": "Lichte vlekken door vervuiling zijn vaak goed te verwijderen met een RVS-reiniger en een zachte doek of schuursponsje zonder staal. Gebruik nooit staalwol of een staalborstel, want dat brengt nieuwe ijzerdeeltjes aan. Komen de vlekken steeds terug langs de lassen, dan is het reinigen na het lassen waarschijnlijk niet goed gedaan. Neem dan contact op met de maker."
					}
				],
				"faq": [
					{
						"q": "Is RVS helemaal onderhoudsvrij?",
						"a": "Niet helemaal. Buiten is een of twee keer per jaar afnemen met water genoeg, vooral op plekken waar de regen niet komt."
					},
					{
						"q": "Kan roest op RVS weer weg?",
						"a": "Meestal wel. Oppervlakkige vlekken zijn met een RVS-reiniger te verwijderen. Bij diepere aantasting moet het plaatselijk opnieuw worden gereinigd en gepassiveerd."
					},
					{
						"q": "Krijgt 316 ook vlekken?",
						"a": "Ja, als het na het lassen niet goed is gereinigd of als het vervuild raakt. De juiste soort en een goede nabehandeling horen bij elkaar."
					}
				],
				"cta": {
					"title": "Wil je RVS dat mooi blijft?",
					"text": "Stuur je tekening of je vraag. Wij adviseren de juiste RVS-soort en afwerking voor jouw plek, zodat je niet achteraf voor verrassingen staat.",
					"button": "Stuur je tekening",
					"url": "/contact"
				}
			},
			{
				"id": "aluminium-maatwerk-jachtbouw",
				"slug": "aluminium-maatwerk-jachtbouw",
				"title": "Aluminium en RVS maatwerk voor de jachtbouw uitbesteden: waar let je op?",
				"category": "Blog",
				"date": "2026-12-19",
				"publishedAt": "2026-12-19",
				"readTime": "2 min",
				"status": "Gepubliceerd",
				"isPublished": true,
				"author": "Michel Bedijn",
				"seoTitle": "Aluminium en RVS maatwerk voor de jachtbouw | FerroWorks",
				"seoDescription": "Zoek je een maker voor aluminium of RVS onderdelen aan boord? Lees wat je kunt uitbesteden, wat je aanlevert en waar het vaak misgaat.",
				"linkInstructions": "“scheepsbouw” → /sectoren/scheepsbouw (twice) · “RVS 316” → /blog/rvs-304- of-316 · “uitbesteden” → /blog/tig-laswerk-uitbesteden · related blogs: /blog/tig- laswerk-uitbesteden, /blog/rvs-304-of-316",
				"links": [
					{
						"text": "scheepsbouw",
						"url": "/sectoren/scheepsbouw"
					},
					{
						"text": "RVS 316",
						"url": "/blog/rvs-304-of-316"
					},
					{
						"text": "uitbesteden",
						"url": "/blog/tig-laswerk-uitbesteden"
					}
				],
				"related": ["/blog/tig-laswerk-uitbesteden", "/blog/rvs-304-of-316"],
				"photoDescription": "aluminium onderdeel voor een jacht, in de werkplaats",
				"image": "/blog-images/aluminium-maatwerk-jachtbouw.webp",
				"photo2": "/blog-images/aluminium-maatwerk-jachtbouw.webp",
				"imageAlt": "aluminium onderdeel voor een jacht, in de werkplaats",
				"excerpt": "In de jachtbouw draait alles om gewicht, maatvoering en afwerking. Aluminium en RVS maatwerk aan boord moet precies passen, licht zijn en er na jaren nog goed uitzien. Besteed je dat uit, kies dan een maker die weet hoe het aan boord werkt, en leg vooraf vast wat de werf verwacht.",
				"body": [
					{
						"type": "h2",
						"text": "Wat kun je laten maken?"
					},
					{
						"type": "p",
						"text": "Aan boord zit veel maatwerk dat niet door de werf zelf wordt gemaakt. Denk aan onderconstructies voor teakdekken, frames voor storage, kasten en technische ruimtes, steunen voor apparatuur, trappen en luiken, kabelgoten en railingwerk. Vaak in aluminium vanwege het gewicht, en in RVS waar het in het zicht komt of veel wordt aangeraakt. Onze achtergrond ligt deels in de luxe jachtbouw, en dit soort werk maken wij nog steeds voor de scheepsbouw."
					},
					{
						"type": "h2",
						"text": "Waarom ervaring in de jachtbouw telt"
					},
					{
						"type": "p",
						"text": "Werk aan boord is anders dan werk in de bouw. De ruimtes zijn krap, er is weinig recht, en alles moet passen tussen het werk van andere partijen. De eisen aan afwerking zijn hoog, ook op plekken die je pas ziet als een luik open gaat. En een werf werkt met eigen voorschriften voor materiaal, bevestigingen en documentatie. Een maker die dat kent, stelt de juiste vragen voordat hij begint. Dat scheelt aanpassingen aan boord, en dat is waar het duur wordt."
					},
					{
						"type": "h2",
						"text": "Wat lever je aan?"
					},
					{
						"type": "p",
						"text": "Stuur de tekening of het 3D-model van het onderdeel, met de plek aan boord. Voeg de specificatie van de werf toe: welk materiaal, welke afwerking, welke bevestigingen en welke documentatie er bij oplevering nodig is. Gaat het om constructieve delen, dan gelden vaak de regels van een klassebureau zoals Lloyd’s Register, DNV of Bureau Veritas. Geef dat vooraf aan, want het bepaalt welke lasser en welke lasmethode er nodig is."
					},
					{
						"type": "p",
						"text": "Is de situatie aan boord nog niet goed bekend, spreek dan af dat er wordt ingemeten of dat er eerst een mal wordt gemaakt. Bij oudere schepen of een refit is dat bijna altijd nodig."
					},
					{
						"type": "h2",
						"text": "Let op waar aluminium en RVS samenkomen"
					},
					{
						"type": "p",
						"text": "Aan boord komen aluminium en RVS vaak samen, bijvoorbeeld bij een RVS 316 railing op een aluminium voet of bij RVS bouten in aluminium. In zout water gaat het aluminium op die plek corroderen als de metalen elkaar raken. Dat is na een paar seizoenen al te zien. Zorg dat er in het ontwerp isolatie tussen zit, zoals kunststof ringen en bussen of een tussenlaag, en controleer dat bij oplevering. Een goede maker wijst je hier zelf op."
					},
					{
						"type": "h2",
						"text": "Plan het op tijd"
					},
					{
						"type": "p",
						"text": "Maatwerk voor een jacht staat vaak op het kritieke pad: het teakdek kan niet gelegd worden zonder onderconstructie, de technische ruimte niet worden afgebouwd zonder frames. Betrek de maker daarom vroeg, het liefst al als het ontwerp nog niet vastligt. Dan kan hij meedenken over gewicht en maakbaarheid, en voorkom je dat onderdelen te laat klaar zijn."
					}
				],
				"faq": [
					{
						"q": "Kunnen jullie ook aan boord meten en monteren?",
						"a": "Ja. Wij kunnen aan boord inmeten, en in overleg met de werf ook monteren of passen."
					},
					{
						"q": "Werken jullie alleen voor superjachten?",
						"a": "Nee. Wij maken aluminium en RVS maatwerk voor jachten, werkschepen en andere schepen, van losse onderdelen tot complete onderconstructies."
					},
					{
						"q": "Welke aluminium soort wordt gebruikt aan boord?",
						"a": "Voor plaatwerk meestal een zeewaterbestendige soort zoals 5083. De werf of de constructeur legt dat vast, wij werken volgens die specificatie."
					}
				],
				"cta": {
					"title": "Werk je aan een jacht of schip?",
					"text": "Stuur je tekening of de vraag van de werf. Wij kijken mee naar materiaal, gewicht en uitvoering, en zeggen eerlijk wat er nodig is. Lees ook waar je op let bij het uitbesteden van RVS- en aluminium laswerk, of bekijk wat wij doen voor de scheepsbouw.",
					"button": "Stuur je tekening",
					"url": "/contact"
				}
			},
			{
				"id": "prijs-rvs-laswerk",
				"slug": "prijs-rvs-laswerk",
				"title": "Wat bepaalt de prijs van RVS-laswerk?",
				"category": "Blog",
				"date": "2026-12-19",
				"publishedAt": "2026-12-19",
				"readTime": "3 min",
				"status": "Gepubliceerd",
				"isPublished": true,
				"author": "Michel Bedijn",
				"seoTitle": "Wat kost RVS-laswerk? Dit bepaalt de prijs | FerroWorks",
				"seoDescription": "Waarom verschillen prijzen voor RVS-laswerk zo? Uitleg over materiaal, laswerk, afwerking, aantallen en hoe je een scherpe prijs krijgt.",
				"linkInstructions": "“hekwerken” → /diensten/hekwerken · “trappen” → /diensten/trappen · “304 of 316” → /blog/rvs-304-of-316 · “roestvlekken” → /blog/roestvlekken-rvs-voorkomen · related blogs: /blog/verzinken-of-rvs, /blog/tig-laswerk-uitbesteden",
				"links": [
					{
						"text": "hekwerken",
						"url": "/diensten/hekwerken"
					},
					{
						"text": "trappen",
						"url": "/diensten/trappen"
					},
					{
						"text": "304 of 316",
						"url": "/blog/rvs-304-of-316"
					},
					{
						"text": "roestvlekken",
						"url": "/blog/roestvlekken-rvs-voorkomen"
					}
				],
				"related": ["/blog/verzinken-of-rvs", "/blog/tig-laswerk-uitbesteden"],
				"photoDescription": "RVS-onderdelen en een tekening op een werkbank",
				"image": "/blog-images/prijs-rvs-laswerk.webp",
				"photo2": "/blog-images/prijs-rvs-laswerk.webp",
				"imageAlt": "RVS-onderdelen en een tekening op een werkbank",
				"excerpt": "De prijs van RVS-laswerk wordt vooral bepaald door de tijd die erin gaat, niet alleen door het materiaal. Het aantal meter las, de afwerking, het aantal stuks en hoe duidelijk de tekening is, maken samen het verschil. Wie die factoren kent, kan prijzen beter vergelijken en vaak ook besparen.",
				"body": [
					{
						"type": "h2",
						"text": "Waaruit bestaat de prijs?"
					},
					{
						"type": "p",
						"text": "Een prijs voor RVS-laswerk bestaat grofweg uit vijf delen: het materiaal, het snijden en zetten, het lassen, de afwerking en de bijkomende kosten zoals tekenwerk, transport en montage. Bij gewoon staal is het materiaal vaak de grootste post. Bij RVS is dat anders: daar is de arbeid meestal het grootste deel. Factor Wat het duurder maakt Wat het voordeliger maakt"
					},
					{
						"type": "p",
						"text": "Materiaal 316 in plaats van 304, dikke plaat, bijzondere profielen 304 waar het kan, standaard maten"
					},
					{
						"type": "p",
						"text": "Snijden en zetten veel losse delen die gelast moeten worden delen laseren en zetten in plaats van lassen"
					},
					{
						"type": "p",
						"text": "Lassen veel meter las, zichtlassen, moeilijke posities minder naden, lassen aan de achterkant"
					},
					{
						"type": "p",
						"text": "Afwerking lassen wegslijpen, polijsten, beitsen las zichtbaar laten, elektrolytisch reinigen"
					},
					{
						"type": "p",
						"text": "Aantallen één stuk, steeds andere maten series, herhaling, een mal"
					},
					{
						"type": "h2",
						"text": "Materiaal: soort en prijsschommelingen"
					},
					{
						"type": "p",
						"text": "RVS 316 is duurder dan 304, vooral door het molybdeen en het hogere nikkelgehalte. Welke soort je nodig hebt, hangt af van de plek. Lees daarover onze blog over 304 of 316. De prijs van RVS beweegt ook mee met de nikkelprijs op de wereldmarkt. Daarom zijn offertes voor RVS vaak korter geldig dan voor gewoon staal."
					},
					{
						"type": "p",
						"text": "Ook de vorm van het materiaal telt. Standaard buizen, kokers en strips zijn voordeliger dan bijzondere maten. Gezette plaat is vaak goedkoper dan een samengesteld profiel dat uit losse stukken moet worden gelast."
					},
					{
						"type": "h2",
						"text": "Lassen: elke meter telt"
					},
					{
						"type": "p",
						"text": "RVS wordt meestal met TIG gelast, en dat gaat langzamer dan lassen met MIG/MAG. Elke meter las kost dus tijd. Een ontwerp met minder naden is daarom direct voordeliger. Denk aan een plaat die wordt gezet in plaats van uit losse stroken gelast, of een buis die wordt gebogen in plaats van in verstek gezaagd en gelast."
					},
					{
						"type": "p",
						"text": "De plek van de las telt ook. Een las in de werkplaats, op de lastafel en in een goede positie, gaat sneller dan een las boven het hoofd of op de bouw. En een las aan de achterkant hoeft minder netjes te zijn dan een zichtlas."
					},
					{
						"type": "h2",
						"text": "Afwerking: vaak de verborgen post"
					},
					{
						"type": "p",
						"text": "De afwerking wordt vaak onderschat. Een las vlak slijpen en daarna borstelen tot hij niet meer te zien is, kan meer tijd kosten dan het lassen zelf. Polijsten tot een spiegelglans nog meer. Daarnaast moet gelast RVS worden gereinigd om roestvlekken te voorkomen. Kies daarom per onderdeel de afwerking die past. Een leuning die mensen aanraken in een entree vraagt om een fraaie afwerking. Een frame achter een plint niet."
					},
					{
						"type": "h2",
						"text": "Aantallen en herhaling"
					},
					{
						"type": "p",
						"text": "Bij één stuk zit een groot deel van de prijs in voorbereiding: tekenen, materiaal bestellen, instellen en een mal maken. Bij tien dezelfde stukken verdeel je die kosten over meer stuks. Daarom is de prijs per stuk bij een serie flink lager. Bij hekwerken en balustrades loont het dus om zoveel mogelijk dezelfde maten aan te houden."
					},
					{
						"type": "h2",
						"text": "Bijkomende kosten"
					},
					{
						"type": "p",
						"text": "Vergeet bij het vergelijken van offertes de bijkomende kosten niet. Wordt het tekenwerk meegenomen? Zit inmeten op de bouw erbij? Zijn transport en montage inbegrepen? Is er een materiaalcertificaat of CE-markering nodig? Een lage prijs zonder montage is uiteindelijk niet altijd goedkoper dan een hogere prijs die alles omvat."
					},
					{
						"type": "h2",
						"text": "Hoe krijg je een scherpe prijs?"
					},
					{
						"type": "p",
						"text": "Stuur een duidelijke tekening met maten, materiaal en afwerking. Geef aan welke lassen in het zicht komen. Vraag of het ontwerp met minder naden of met standaardmaten kan. En vraag de maker vroeg om mee te denken. Een kleine aanpassing in het ontwerp, bijvoorbeeld bij trappen of leuningen, scheelt vaak meer dan onderhandelen over de prijs."
					}
				],
				"faq": [
					{
						"q": "Waarom verschillen offertes voor RVS-laswerk zo veel?",
						"a": "Door verschillen in afwerking, in wat er is inbegrepen en in de manier van werken. Vergelijk daarom niet alleen het bedrag, maar ook wat er precies wordt geleverd."
					},
					{
						"q": "Is RVS altijd duurder dan verzinkt staal?",
						"a": "Per kilo wel. Maar bij kleine onderdelen kan RVS toch voordeliger uitpakken, omdat het verzinken en het transport naar de verzinkerij wegvallen."
					},
					{
						"q": "Kun je een prijs geven zonder tekening?",
						"a": "Een grove indicatie kan soms op basis van foto’s en maten. Voor een vaste prijs is een tekening nodig, omdat het aantal meter las en de afwerking de prijs bepalen."
					}
				],
				"cta": {
					"title": "Wil je een prijs voor je RVS-werk?",
					"text": "Stuur je tekening of je schets. Wij kijken mee waar het slimmer of voordeliger kan, en geven een prijs waarin alles staat wat erbij hoort.",
					"button": "Stuur je tekening",
					"url": "/contact"
				}
			},
			{
				"id": "lassen-op-locatie",
				"slug": "lassen-op-locatie",
				"title": "Lassen op locatie: wat moet je als aannemer regelen?",
				"category": "Blog",
				"date": "2026-12-19",
				"publishedAt": "2026-12-19",
				"readTime": "4 min",
				"status": "Gepubliceerd",
				"isPublished": true,
				"author": "Michel Bedijn",
				"seoTitle": "Lassen op locatie: zo bereid je het goed voor | FerroWorks",
				"seoDescription": "Moet er op de bouw gelast worden? Lees wat je regelt voor stroom, brandveiligheid, weer en verzinkt staal, en wanneer bouten beter zijn.",
				"linkInstructions": "“staalconstructies” → /diensten/staalconstructies · “balkons” → /diensten/balkons · “hekwerken” → /diensten/hekwerken · “industrie” → /sectoren/industrie · related blogs: /blog/tig-laswerk-uitbesteden, /blog/verzinken- of-rvs",
				"links": [
					{
						"text": "staalconstructies",
						"url": "/diensten/staalconstructies"
					},
					{
						"text": "balkons",
						"url": "/diensten/balkons"
					},
					{
						"text": "hekwerken",
						"url": "/diensten/hekwerken"
					},
					{
						"text": "industrie",
						"url": "/sectoren/industrie"
					}
				],
				"related": ["/blog/tig-laswerk-uitbesteden", "/blog/verzinken-of-rvs"],
				"photoDescription": "lasser aan het werk op de bouw, met afscherming",
				"image": "/blog-images/lassen-op-locatie.webp",
				"photo2": "/blog-images/lassen-op-locatie.webp",
				"imageAlt": "lasser aan het werk op de bouw, met afscherming",
				"excerpt": "Lassen op locatie is nodig als een onderdeel te groot is om te vervoeren, als het aan een bestaande constructie vast moet of als er op de bouw iets moet worden aangepast. Het werk gaat het beste als vooraf vastligt wie zorgt voor stroom, brandveiligheid en bereikbaarheid. En soms is een boutverbinding een betere keuze dan lassen.",
				"body": [
					{
						"type": "h2",
						"text": "Wanneer wordt er op locatie gelast?"
					},
					{
						"type": "p",
						"text": "Het meeste staalwerk wordt in de werkplaats gelast. Daar zijn de omstandigheden beter, gaat het sneller en is de kwaliteit makkelijker te controleren. Toch is lassen op locatie soms niet te vermijden. Denk aan het vastzetten van een stalen ligger aan een bestaande constructie, het aanpassen van een balkon of hekwerk dat niet past, het verlengen van kolommen, of het maken van onderdelen die door een smalle doorgang moeten en pas op de plek worden samengevoegd."
					},
					{
						"type": "p",
						"text": "Ook in de industrie wordt veel op locatie gelast, bijvoorbeeld bij het aanpassen van bordessen, steunen en frames in een bestaande fabriek, vaak tijdens een stilstand."
					},
					{
						"type": "h2",
						"text": "Lassen of bouten?"
					},
					{
						"type": "p",
						"text": "Voor dragende verbindingen op de bouw kiezen wij waar het kan voor een boutverbinding. Bouten zijn sneller te monteren, makkelijker te controleren en minder afhankelijk van het weer. Bij verzinkt staal blijft de zinklaag dan ook heel. Bij staalconstructies wordt dat daarom meestal al in het ontwerp zo uitgewerkt."
					},
					{
						"type": "p",
						"text": "Moet een dragende verbinding toch op de bouw worden gelast, dan moet dat in de berekening en in de lasmethode zijn vastgelegd. Volgens EN 1090 gelden voor montagelassen dezelfde eisen als voor lassen in de werkplaats. Spreek het daarom vooraf af met de constructeur."
					},
					{
						"type": "h2",
						"text": "Wat moet er op de bouw geregeld zijn?"
					},
					{
						"type": "p",
						"text": "De lasser heeft stroom nodig. Voor de meeste lasapparaten is dat een krachtstroomaansluiting van 400 volt, soms is 230 volt genoeg. Is er nog geen bouwstroom, dan kan er met een aggregaat worden gewerkt, maar dat moet vooraf bekend zijn. Zorg ook dat de werkplek bereikbaar is met het materiaal en dat er een veilige plek is om te staan, zoals een steiger, hoogwerker of rolsteiger."
					},
					{
						"type": "p",
						"text": "Leg daarnaast vast waar er gewerkt wordt en wanneer. Lassen geeft fel licht, vonken en rook. Andere vakmensen in de buurt moeten daarvan weten, en waar nodig wordt er afgeschermd met lasschermen of brandwerende dekens."
					},
					{
						"type": "h2",
						"text": "Brandveiligheid: heet werk"
					},
					{
						"type": "p",
						"text": "Lassen, slijpen en snijden met een brander heet in de bouw heet werk. Het is een van de bekende oorzaken van brand op bouwplaatsen en in bestaande gebouwen. Vonken kunnen meters ver springen en blijven soms lang smeulen in isolatie, hout of afval."
					},
					{
						"type": "p",
						"text": "Daarom gelden er bij heet werk vaak extra regels. Veel opdrachtgevers en verzekeraars eisen een werkvergunning voor heet werk, het verwijderen of afdekken van brandbaar materiaal, een blusmiddel binnen handbereik en een brandwacht tijdens en na het werk. Na afloop wordt de plek nog een tijd gecontroleerd op smeulende resten. Vraag vooraf welke regels er op jouw project gelden, zodat het werk niet stil komt te liggen."
					},
					{
						"type": "h2",
						"text": "Veiligheid en VCA"
					},
					{
						"type": "p",
						"text": "Op de meeste bouwplaatsen moet iedereen een VCA-diploma hebben. Voor het lassen zelf voert de lasser vooraf een laatste-minuut-risicoanalyse uit: is de plek veilig, is brandbaar materiaal weg, is er ventilatie en weet iedereen in de buurt wat er gaat gebeuren? Bij lassen in een kleine of afgesloten ruimte zijn extra maatregelen nodig, zoals afzuiging en gasmeting."
					},
					{
						"type": "h2",
						"text": "Weer en wind"
					},
					{
						"type": "p",
						"text": "Buiten is het weer een factor. Bij MIG- en TIG-lassen beschermt een gas het smeltbad tegen de lucht. Wind blaast dat gas weg, en dan krijgt de las gaatjes en wordt hij zwak. Bij wind wordt daarom afgeschermd met een tent of scherm, of er wordt gelast met beklede elektrodes of gevulde draad zonder gas. Bij regen moet de lasplek droog zijn, en bij vorst moet dik staal soms eerst worden voorverwarmd."
					},
					{
						"type": "h2",
						"text": "Lassen aan verzinkt staal"
					},
					{
						"type": "p",
						"text": "Lassen aan verzinkt staal kan, maar vraagt om voorbereiding. Het zink verdampt bij het lassen en die dampen zijn schadelijk om in te ademen. Daarom wordt de zinklaag op de lasplek eerst weggeslepen en wordt er gewerkt met goede ventilatie of afzuiging. Na het lassen is de bescherming op die plek weg. De las en het geslepen deel moeten daarom worden bijgewerkt met een zinkrijke verf of een ander systeem dat past bij de rest van het werk. Spreek vooraf af wie dat doet."
					},
					{
						"type": "p",
						"text": "Bij RVS hekwerken en leuningen geldt iets vergelijkbaars: een las op de bouw moet na afloop worden schoongemaakt en gepassiveerd, anders kan het RVS daar gaan verkleuren."
					}
				],
				"faq": [
					{
						"q": "Is lassen op locatie duurder dan in de werkplaats?",
						"a": "Meestal wel. Het werk gaat langzamer, er zijn extra voorbereidingen nodig en er komen reistijd en materieel bij. Daarom wordt zoveel mogelijk in de werkplaats voorbereid."
					},
					{
						"q": "Mag je overal op de bouw lassen?",
						"a": "Niet zonder afspraak. Op veel projecten heb je een werkvergunning nodig voor heet werk, en in bestaande gebouwen gelden vaak extra brandregels."
					},
					{
						"q": "Kan er ook in een bewoond gebouw worden gelast?",
						"a": "Ja, met goede afspraken. Denk aan afscherming tegen vonken en rook, het tijdelijk uitschakelen van rookmelders in overleg met de beheerder, en een brandwacht."
					}
				],
				"cta": {
					"title": "Moet er op jouw project gelast worden?",
					"text": "FerroWorks laat zoveel mogelijk in de werkplaats gebeuren en last op locatie waar dat nodig is. Stuur je tekening of een paar foto’s van de situatie, dan bespreken wij wat er op de bouw geregeld moet worden.",
					"button": "Stuur je tekening",
					"url": "/contact"
				}
			}
		],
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
			image: "/blog-images/kwaliteitscontrole-lassen.webp"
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
			image: "/blog-images/staalconstructies-offshore.webp"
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
			image: "/blog-images/natlak-vs-poedercoating.webp"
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
			image: "/blog-images/en-1090-certificering.webp"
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
			image: "/blog-images/productieproces-ferroworks.webp"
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
			image: "/blog-images/maatwerk-staal-industrie.webp"
		},
		{
			"id": "balkon-vervangen-of-uitbreiden",
			"slug": "balkon-vervangen-of-uitbreiden",
			"title": "Balkon vervangen of uitbreiden",
			"category": "Balkons",
			"date": "2026-12-19",
			"readTime": "3 min",
			"status": "Gepubliceerd",
			"featured": false,
			"excerpt": "Een bestaand balkon vervangen of uitbreiden vraagt om een goede beoordeling van de gevel, de draagconstructie en het gebruik.",
			"body": "<p>Wie een balkon wil vervangen of uitbreiden, begint met de bestaande situatie. Hoe is het balkon bevestigd, wat kan de gevel dragen en welke ruimte is er voor montage? Met foto?s, afmetingen en beschikbare bouwtekeningen kan een metaalbedrijf de mogelijkheden gericht bespreken.</p><p>Een uitbreiding kan een nieuwe stalen draagconstructie vragen. Ook het hekwerk, de vloer en de afwatering horen bij de uitwerking. Door die onderdelen tegelijk te bekijken, sluiten ze bij de montage op elkaar aan.</p><p>Bij een woning in Zoeterwoude-Dorp maakte FerroWorks een balkonconstructie op maat. Dat project laat zien hoe engineering, productie en montage samenkomen. De juiste oplossing blijft afhankelijk van de situatie ter plaatse.</p><p>Bekijk ook <a href=\"/diensten/balkons\">balkons op maat</a> en het project <a href=\"/projecten/stalen-balkonconstructie-zoeterwoude-dorp\">Stalen balkonconstructie Zoeterwoude-Dorp</a>.</p>",
			"image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788285048/feroworks/1788285047929-70cdf703-img-0945.jpg",
			"author": "FerroWorks",
			"seoTitle": "Balkon vervangen of uitbreiden | FerroWorks",
			"seoDescription": "Een bestaand balkon vervangen of uitbreiden vraagt om een goede beoordeling van de gevel, de draagconstructie en het gebruik."
		},
		{
			"id": "balkon-ophangen-uitkragen-of-op-kolommen",
			"slug": "balkon-ophangen-uitkragen-of-op-kolommen",
			"title": "Balkon ophangen, uitkragen of op kolommen",
			"category": "Balkons",
			"date": "2026-12-19",
			"readTime": "3 min",
			"status": "Gepubliceerd",
			"featured": false,
			"excerpt": "Drie manieren om een balkon te ondersteunen, met verschillende gevolgen voor gevel, fundering en montage.",
			"body": "<p>Bij een nieuw balkon bepaalt de ondersteuning veel van het ontwerp. Een opgehangen balkon draagt via bevestigingen aan het gebouw. Een uitkragend balkon steekt vanuit de constructie naar buiten. Een balkon op kolommen brengt de belasting via staanders naar beneden.</p><p>Welke variant past, hangt af van de bestaande draagstructuur, de beschikbare ruimte, de ondergrond en het gewenste uiterlijk. De aansluiting aan het gebouw moet voor elk project apart worden beoordeeld. Een tekening en een inspectie op locatie helpen om de mogelijkheden te vergelijken.</p><p>Ook het hekwerk, de loopruimte en de bereikbaarheid voor montage spelen mee. Laat deze keuzes vroeg in het ontwerp samen beoordelen, zodat de stalen constructie en de rest van het balkon op elkaar aansluiten.</p><p>Bekijk ook <a href=\"/diensten/balkons\">balkons op maat</a> en het project <a href=\"/projecten/stalen-balkonconstructie-zoeterwoude-dorp\">Stalen balkonconstructie Zoeterwoude-Dorp</a>.</p>",
			"image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788285048/feroworks/1788285047929-70cdf703-img-0945.jpg",
			"author": "FerroWorks",
			"seoTitle": "Balkon ophangen, uitkragen of op kolommen | FerroWorks",
			"seoDescription": "Drie manieren om een balkon te ondersteunen, met verschillende gevolgen voor gevel, fundering en montage."
		},
		{
			"id": "stalen-balustrades-voor-appartementen",
			"slug": "stalen-balustrades-voor-appartementen",
			"title": "Stalen balustrades voor appartementen",
			"category": "Hekwerken",
			"date": "2026-12-19",
			"readTime": "3 min",
			"status": "Gepubliceerd",
			"featured": false,
			"excerpt": "Een balustrade voor een appartement vraagt om maatwerk in bevestiging, afwerking en uitstraling.",
			"body": "<p>Bij appartementen moet een balustrade aansluiten op de bestaande gevel en balkonconstructie. Bij vervanging is het zinvol eerst de huidige bevestigingspunten en de staat van de ondergrond te bekijken.</p><p>Het ontwerp bepaalt de uitstraling, maar ook de maakbaarheid en montage. Denk aan de verdeling van de spijlen, de positie van de leuning en de gekozen afwerking. Bij meerdere appartementen helpt ??n duidelijk maatplan om de onderdelen consistent te produceren.</p><p>Voor een renovatie in Amsterdam Oud-West leverde en monteerde FerroWorks stalen balkonhekwerken. Het project toont hoe nieuw hekwerk op een bestaande gevel kan worden afgestemd.</p><p>Bekijk ook <a href=\"/diensten/hekwerken\">hekwerken op maat</a> en het project <a href=\"/projecten/balkonhekwerk-amsterdam-oud-west\">Balkonhekwerk Amsterdam Oud-West | Balkonrenovatie</a>.</p>",
			"image": "https://res.cloudinary.com/dkgns3zgq/image/upload/v1788288204/feroworks/1788288203817-fe6cb8f4-img-1316.jpg",
			"author": "FerroWorks",
			"seoTitle": "Stalen balustrades voor appartementen | FerroWorks",
			"seoDescription": "Een balustrade voor een appartement vraagt om maatwerk in bevestiging, afwerking en uitstraling."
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
			key: "quality",
			name: "Kwaliteit",
			path: "/kwaliteit",
			metaTitle: "Kwaliteit en certificering | FerroWorks",
			metaDescription: "Lees hoe FerroWorks kwaliteit vastlegt bij metaalmaatwerk en welke documenten beschikbaar zijn.",
			heroTitle: "KWALITEIT",
			heroSubtitle: "Zorgvuldig werk van tekening tot oplevering.",
			heroImage: "",
			body: "",
			certificateEn1090: "",
			certificateVca: "",
			exampleDossier: "",
			isIndexed: true
		},
		{
			key: "sectors",
			name: "Sectoren",
			path: "/sectoren",
			metaTitle: "Metaalmaatwerk voor Bouw, Industrie & Scheepsbouw",
			metaDescription: "FerroWorks maakt staal, RVS en aluminium maatwerk voor utiliteit, woningbouw, industrie en scheepsbouw.",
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
				metaDescription: "Staalconstructies Nederland voor bouw, industrie en scheepsbouw. FerroWorks levert maatwerk in staal, RVS en aluminium.",
				ogTitle: "Staalconstructies Nederland | FerroWorks",
				ogDescription: "Maatwerk staalconstructies voor bouw, industrie en scheepsbouw.",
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
function fillNewContentSections(data) {
	if (!data || typeof data !== "object") return data;
	const existingPosts = Array.isArray(data.blog) ? data.blog : [];
	const knownSlugs = new Set(existingPosts.map((post) => post.slug));
	return {
		...data,
		productPages: Array.isArray(data.productPages) ? data.productPages : DEFAULT_CMS.productPages,
		blog: [...existingPosts.map((post) => {
			const fallback = DEFAULT_CMS.blog.find((item) => item.slug === post.slug);
			return fallback ? {
				...fallback,
				...post,
				isPublished: post.status === "Gepubliceerd" && post.isPublished !== false,
				image: post.image || fallback.image,
				photo2: post.photo2 || fallback.photo2,
				imageAlt: post.imageAlt || fallback.imageAlt
			} : post;
		}), ...DEFAULT_CMS.blog.filter((post) => !knownSlugs.has(post.slug))]
	};
}
function CmsProvider({ children, initialCms = null }) {
	const { language } = useLanguage();
	const isAdminRoute = useLocation().pathname.startsWith("/admin");
	const [rawCms, setRawCms] = useState(() => fillNewContentSections(getInitialCms(initialCms)));
	const [loading, setLoading] = useState(!initialCms && !getInitialCms(initialCms));
	const [ready, setReady] = useState(false);
	const [error, setError] = useState("");
	const pendingRefresh = useRef(null);
	const refreshCms = async () => {
		pendingRefresh.current?.abort();
		const controller = new AbortController();
		pendingRefresh.current = controller;
		const timeoutId = setTimeout(() => controller.abort(), 8e3);
		try {
			const data = await api.getCms({ signal: controller.signal });
			if (pendingRefresh.current !== controller) return;
			if (data && typeof data === "object") {
				setRawCms(resolveCmsMedia(fillNewContentSections(data)));
				setReady(true);
				if (typeof window !== "undefined") try {
					localStorage.setItem(CMS_CACHE_KEY, JSON.stringify(data));
				} catch (_) {}
			} else setRawCms(resolveCmsMedia(DEFAULT_CMS));
			setError("");
		} catch (err) {
			if (pendingRefresh.current !== controller) return;
			setRawCms((prev) => prev || resolveCmsMedia(DEFAULT_CMS));
			setError(err.name === "AbortError" ? "Server niet bereikbaar." : err.message || "Kon CMS data niet laden.");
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
		ready,
		error
	}), [
		cms,
		rawCms,
		loading,
		ready,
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
function projectSlug(project, index = 0) {
	return String(project.slug || project.id || project.title || `project-${index + 1}`).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function getProjects(cms) {
	if (!cms || !Array.isArray(cms.projecten)) return [];
	return cms.projecten.map((project, index) => ({
		...project,
		id: project.id || `proj-${index + 1}`,
		slug: projectSlug(project, index),
		category: project.category || project.type || "Maatwerk",
		regio: project.regio || project.region || (index % 3 === 0 ? "Amsterdam" : index % 3 === 1 ? "Den Haag" : "Boskoop e.o."),
		excerpt: project.desc || project.description || project.excerpt || "",
		body: project.body || project.desc || project.description || "",
		featured: Boolean(project.featured || index === 0)
	}));
}
//#endregion
//#region src/redesign/homeSections.js
function sectorTarget(id, index) {
	if (id === "utiliteit-en-woningbouw") return [
		"/diensten/staalconstructies",
		"/diensten/balkons",
		"/diensten/trappen",
		"/diensten/hekwerken"
	][index];
	if (id === "industrie" && index === 3) return "/diensten/reparatie";
	return "/sectoren/" + id;
}
function homeSections(source, cms) {
	const saved = cms.hero?.referenceContent || {};
	const node = (tag, attrs, ...children) => ({
		tag,
		attrs,
		children
	});
	const div = (name, ...children) => node("div", { class: name }, ...children);
	function field(id, tag, text, attrs = {}) {
		const path = "home." + id;
		for (const key of ["href", "src"]) if (key in attrs) attrs[key] = saved[path + ":" + key] ?? attrs[key];
		return {
			...node(tag, attrs, ...tag === "img" ? [] : [saved[path + ":text"] ?? text]),
			editorPath: path
		};
	}
	const image = (id, src) => field(id, "img", "", {
		src,
		alt: "",
		loading: "lazy"
	});
	const link = (id, text, href, cls = "") => field(id, "a", text, {
		href,
		class: cls
	});
	const title = (id, label, heading, description) => [field(id + "Label", "div", label, { class: "lbl" }), div("fw-home-section-title", field(id + "Title", "h2", heading), field(id + "Intro", "p", description))];
	const section = (section, cls, ...children) => ({
		...node("section", { class: cls }, ...children),
		section,
		redesign: true
	});
	const about = section("Wie we zijn", "fw-container fw-home-about", div("", field("aboutLabel", "div", "Wie we zijn", { class: "lbl" }), field("aboutTitle", "h2", "Precisie uit de\njachtbouw", { style: "white-space:pre-line" })), div("", field("aboutIntro", "p", "FerroWorks is een metaalbedrijf uit Boskoop. We maken staalconstructies, balkons, trappen en hekwerken op maat, en laswerk in RVS en aluminium."), field("aboutBody", "p", "In de jachtbouw leerden we nauwkeurig werken, en dat doen we nog steeds. We denken vooraf met je mee en blijven betrokken tot het staat."), link("aboutLink", "Meer over ons →", "/over-ons")));
	const sectors = [
		[
			"Utiliteit en woningbouw",
			getProjects(cms)[0]?.image || PROJECT_IMAGES[0],
			"utiliteit-en-woningbouw",
			[
				"Staalconstructies",
				"Balkons",
				"Trappen",
				"Hekwerken"
			]
		],
		[
			"Industrie",
			Offshore_constructie_300x190_default,
			"industrie",
			[
				"TIG-laswerk",
				"Machineframes",
				"Seriewerk",
				"Reparaties"
			]
		],
		[
			"Scheepsbouw",
			"",
			"scheepsbouw",
			[
				"Aluminium decking",
				"Railingwerk",
				"Storage-uitrusting"
			]
		]
	];
	const active = section("Actief in", "fw-container fw-home-sectors", ...title("sectors", "Actief in", "Bouw, industrie en scheepsbouw", "Maatwerk in staal, RVS en aluminium."), div("fw-home-sector-grid", ...sectors.map(([name, src, id, items], i) => {
		const photo = image(id + "Image", src);
		const url = "/sectoren/" + id;
		return node("article", {}, div("fw-home-sector-photo" + (photo.attrs.src ? "" : " is-placeholder"), photo, div("", field(id + "Title", "h3", name), i ? link(id + "Link", "Lees meer →", url) : field(id + "Intro", "span", "Kies wat je zoekt"))), node("ul", {}, ...items.map((item, j) => node("li", {}, link(id + j, item, sectorTarget(id, j))))));
	})));
	const steps = [
		[
			"Engineering & Ontwerp",
			"Van eerste schets tot goedgekeurde productietekening",
			about_us2_default
		],
		[
			"Productie & Bewerking",
			"Zagen, lasersnijden, zetten en gecertificeerd laswerk in eigen werkplaats",
			about_us1_default
		],
		[
			"Montage en reparatie op locatie",
			"Plaatsen, lassen en herstellen",
			PROJECT_IMAGES[1]
		]
	];
	const credentials = [
		["EN 1090", "EXC2 en CE-markering voor constructief staal."],
		["VCA", "Veilig en volgens de regels werken op de bouwplaats."],
		["Metaalunie", "Lid, met heldere afspraken over levering en garantie."]
	];
	const process = section("Zo werken we", "fw-home-process", div("fw-container", ...title("process", "Van tekening tot montage", "Zo werken we", "Eén partij voor het hele traject. Je kunt ons voor één stap inschakelen, of voor alles."), div("fw-home-steps", ...steps.map(([name, description, src], i) => node("article", {}, div("fw-home-step-photo", image("stepImage" + i, src), field("stepNumber" + i, "span", "0" + (i + 1))), field("stepTitle" + i, "h3", name), field("stepText" + i, "p", description)))), div("fw-home-credentials", ...credentials.map(([name, description], i) => div("", field("certTitle" + i, "h3", name), field("certText" + i, "p", description)))), link("qualityLink", "Meer over kwaliteit →", "/kwaliteit", "btn")));
	const named = (name) => source.children.find((n) => n.section === name);
	return [
		named("HERO"),
		about,
		active,
		named("UITGELICHT PROJECT"),
		process,
		named("OPDRACHTGEVERS"),
		named("FAQ"),
		named("CONTACT")
	];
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
//#region src/assets/ferroworks-logo.png
var ferroworks_logo_default = "/assets/ferroworks-logo-DKXSLdmR.png";
//#endregion
//#region src/assets/michel.jpg
var michel_default = "/assets/michel-C0ABfsRJ.jpg";
//#endregion
//#region src/assets/about/about-us3.jpeg
var about_us3_default = "/assets/about-us3-De6QPg3_.jpeg";
//#endregion
//#region src/redesign/DesignPage.jsx
var text = (n) => typeof n === "string" ? n : (n?.children || []).map(text).join(" ");
var children = (n) => (n?.children || []).filter((c) => typeof c !== "string");
var attrs = {
	class: "className",
	for: "htmlFor",
	tabindex: "tabIndex",
	colspan: "colSpan",
	rowspan: "rowSpan",
	autocomplete: "autoComplete",
	viewbox: "viewBox",
	"stroke-width": "strokeWidth",
	"stroke-linecap": "strokeLinecap",
	"stroke-linejoin": "strokeLinejoin"
};
function styleObject(css = "") {
	return Object.fromEntries(css.split(";").filter((x) => x.includes(":")).map((x) => {
		const i = x.indexOf(":");
		return [x.slice(0, i).trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase()), x.slice(i + 1).trim()];
	}));
}
var routeNames = [
	["over ons", "/over-ons"],
	["diensten", "/diensten"],
	["projecten", "/projecten"],
	["kwaliteit", "/kwaliteit"],
	["blog", "/blog"],
	["contact", "/contact"],
	["privacy", "/privacy-policy"],
	["voorwaarden", "/algemene-voorwaarden"]
];
function destination(label, href) {
	const s = label.toLowerCase().trim();
	if (s === "home" || s.includes("ferro works")) return "/";
	if (/engineering|ontwerp/.test(s) && s.length < 70) return "/diensten/engineering";
	if (/productie|bewerking/.test(s) && s.length < 70) return "/diensten/productie";
	if (/montage/.test(s) && s.length < 40) return "/diensten/montage";
	if (/reparatie|onderhoud/.test(s) && s.length < 60) return "/diensten/reparatie";
	if (href && href !== "#" && !href.endsWith(".html")) return href;
	if (/offerte|tekening|bespreek|bericht|vraag|bel ons|download/.test(s)) return "/contact";
	if (/project/.test(s) && !/projecten/.test(s)) return "/projecten";
	return routeNames.find(([name]) => s.includes(name))?.[1] || "/contact";
}
function Photo({ src, alt, className = "", style }) {
	return /* @__PURE__ */ jsx("div", {
		className: `fw-photo ${className}`,
		style,
		children: /* @__PURE__ */ jsx("img", {
			src: src || "/assets/about-us1-Fdlmxb8O.jpeg",
			alt: alt || "Metaalmaatwerk uit de werkplaats van FerroWorks",
			loading: "lazy"
		})
	});
}
function Template({ node, page = "home", path = "0" }) {
	const { cms } = useCms();
	const { localizePath } = useLanguage();
	if (typeof node === "string") {
		if (node.trim() === "06 20 87 50 37") return cms.site?.tel || node;
		if (/^info@ferro\.works$/.test(node.trim())) return cms.site?.email || node;
		if (/^Rijneveld/.test(node.trim())) return cms.site?.adres || node;
		return node.replace(/\[AANVULLEN[^\]]*\]/g, "").replace(/\[DATUM\]/g, "").replace(/\[NAAM\]/g, "FerroWorks");
	}
	if (!node) return null;
	const { tag, attrs: a, children: contents } = node;
	const props = {};
	for (const [k, v] of Object.entries(a)) props[attrs[k] || k] = k === "style" ? styleObject(v) : v === null ? true : v;
	if (tag === "script") return null;
	if (tag === "div" && children(node).some((c) => c.attrs?.class === "tile")) return /* @__PURE__ */ jsx(Services, { compact: true });
	if (tag === "a" && /Download/.test(text(node))) return /* @__PURE__ */ jsx(Link, {
		...props,
		to: localizePath("/contact"),
		children: text(node).replace(/Download.*$/, "Opvragen →")
	});
	if (tag === "h1" && page === "home" && cms.hero?.line1 && cms.hero.line1 !== DEFAULT_CMS.hero.line1) return /* @__PURE__ */ jsx("h1", {
		...props,
		children: cms.hero.line1
	});
	if (tag === "p" && page === "home" && text(node).startsWith("Van tekening tot montage.") && cms.hero?.subtitle && cms.hero.subtitle !== DEFAULT_CMS.hero.subtitle) return /* @__PURE__ */ jsx("p", {
		...props,
		children: cms.hero.subtitle
	});
	if (tag === "h1" && page !== "home") {
		const key = {
			"over-ons": "about",
			diensten: "services",
			projecten: "projects",
			blog: "blog",
			contact: "contactPage",
			kwaliteit: "quality"
		}[page];
		const custom = (cms.pages || []).find((p) => p.key === key);
		const original = (DEFAULT_CMS.pages || []).find((p) => p.key === key);
		if (custom?.heroTitle && custom.heroTitle !== original?.heroTitle) return /* @__PURE__ */ jsx("h1", {
			...props,
			children: custom.heroTitle
		});
	}
	if (tag === "header") return /* @__PURE__ */ jsx(Header, {});
	if (tag === "footer") return /* @__PURE__ */ jsx(Footer, {});
	if (tag === "form") return /* @__PURE__ */ jsx(ContactForm, { style: props.style });
	if (tag === "a") {
		let href = destination(text(node), a.href);
		if (href.startsWith("tel:")) href = `tel:${(cms.site?.tel || "+31620875037").replace(/[^+\d]/g, "")}`;
		if (href.startsWith("mailto:")) href = `mailto:${cms.site?.email || "info@ferro.works"}`;
		if (href.startsWith("/")) return /* @__PURE__ */ jsx(Link, {
			...props,
			to: localizePath(href),
			children: contents.map((n, i) => /* @__PURE__ */ jsx(Template, {
				node: n,
				page,
				path: `${path}.${i}`
			}, i))
		});
		props.href = href;
	}
	if (a.class?.split(" ").includes("ph")) {
		const caption = contents.filter((n) => typeof n === "string").join(" ");
		if (/^KAART:/i.test(caption.trim())) {
			const address = cms.site?.adres || "Rijneveld 83A, 2771 XW Boskoop";
			return /* @__PURE__ */ jsxs("div", {
				className: "fw-location-map",
				style: props.style,
				children: [/* @__PURE__ */ jsx("iframe", {
					title: "Locatie FerroWorks in Boskoop",
					src: `https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`,
					loading: "lazy",
					referrerPolicy: "no-referrer-when-downgrade"
				}), /* @__PURE__ */ jsxs("a", {
					href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
					target: "_blank",
					rel: "noopener noreferrer",
					children: [address, " — Route bekijken ↗"]
				})]
			});
		}
		const isHero = tag === "section";
		const photo = /michel/i.test(caption) ? michel_default : /richard|team|eigenaar/i.test(caption) ? about_us3_default : /detail|lasnaad|verbinding/i.test(caption) ? about_us1_default : /tekening|model/i.test(caption) ? about_us2_default : about_us1_default;
		props.style = {
			...props.style,
			backgroundImage: "none",
			backgroundColor: "#242527",
			position: props.style?.position || "relative",
			overflow: "hidden"
		};
		props.className = "fw-photo-slot";
		return createElement(tag, props, /* @__PURE__ */ jsx("img", {
			className: "fw-slot-image",
			src: isHero ? cms.hero?.image || "/assets/hero-background-a4nmQpHQ.jpeg" : photo,
			alt: isHero ? "" : "FerroWorks — staal, RVS en aluminium",
			loading: isHero ? "eager" : "lazy"
		}), isHero && /* @__PURE__ */ jsx("div", { className: "fw-hero-shade" }), contents.filter((n) => typeof n !== "string" && !/FOTO:/.test(text(n))).map((n, i) => /* @__PURE__ */ jsx(Template, {
			node: n,
			page,
			path: `${path}.${i}`
		}, i)));
	}
	if (typeof contents?.[0] === "string" && /^FOTO:/.test(contents[0].trim())) return null;
	return createElement(tag, props, ...contents.map((n, i) => /* @__PURE__ */ jsx(Template, {
		node: n,
		page,
		path: `${path}.${i}`
	}, i)));
}
function Header() {
	const { cms } = useCms();
	const { localizePath } = useLanguage();
	const { pathname } = useLocation();
	const [open, setOpen] = useState(false);
	return /* @__PURE__ */ jsx("header", {
		className: "fw-header",
		children: /* @__PURE__ */ jsxs("div", {
			className: "fw-container fw-nav",
			children: [
				/* @__PURE__ */ jsx(Link, {
					to: localizePath("/"),
					className: "fw-brand",
					"aria-label": "FerroWorks home",
					children: /* @__PURE__ */ jsx("img", {
						className: "fw-brand-image",
						src: ferroworks_logo_default,
						alt: "FerroWorks",
						width: "651",
						height: "316"
					})
				}),
				/* @__PURE__ */ jsx("button", {
					className: "fw-menu",
					"aria-expanded": open,
					"aria-controls": "fw-navigation",
					onClick: () => setOpen(!open),
					children: open ? "Sluiten ×" : "Menu ☰"
				}),
				/* @__PURE__ */ jsx("nav", {
					id: "fw-navigation",
					className: open ? "is-open" : "",
					"aria-label": "Hoofdnavigatie",
					children: routeNames.slice(0, 6).map(([label, url]) => /* @__PURE__ */ jsx(Link, {
						to: localizePath(url),
						"aria-current": pathname === localizePath(url) ? "page" : void 0,
						onClick: () => setOpen(false),
						children: label.charAt(0).toUpperCase() + label.slice(1)
					}, url))
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "fw-nav-contact",
					children: [/* @__PURE__ */ jsx("a", {
						href: "tel:+31620875037",
						children: cms.site?.tel || "06 20 87 50 37"
					}), /* @__PURE__ */ jsx(Link, {
						to: localizePath("/contact"),
						className: "btn",
						children: "Neem contact op"
					})]
				})
			]
		})
	});
}
function Footer() {
	const { cms } = useCms();
	const { localizePath } = useLanguage();
	const site = cms.site || {};
	return /* @__PURE__ */ jsxs("footer", {
		className: "fw-footer",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "fw-container fw-footer-grid",
			children: [
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Link, {
					to: localizePath("/"),
					className: "fw-brand",
					"aria-label": "FerroWorks home",
					children: /* @__PURE__ */ jsx("img", {
						className: "fw-brand-image",
						src: ferroworks_logo_default,
						alt: "FerroWorks",
						width: "651",
						height: "316"
					})
				}), /* @__PURE__ */ jsxs("p", { children: [
					"Staalbouw & metaalmaatwerk.",
					/* @__PURE__ */ jsx("br", {}),
					"Van tekening tot montage."
				] })] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", { children: "FerroWorks" }), routeNames.slice(0, 6).map(([label, url]) => /* @__PURE__ */ jsx(Link, {
					to: localizePath(url),
					children: label.charAt(0).toUpperCase() + label.slice(1)
				}, url))] }),
				/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("h3", { children: "Contact" }),
					/* @__PURE__ */ jsx("p", { children: site.adres || "Rijneveld 83a, 2771 XW Boskoop" }),
					/* @__PURE__ */ jsx("a", {
						href: "tel:+31620875037",
						children: site.tel || "06 20 87 50 37"
					}),
					/* @__PURE__ */ jsx("a", {
						href: `mailto:${site.email || "info@ferro.works"}`,
						children: site.email || "info@ferro.works"
					})
				] })
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "fw-container fw-footer-bottom",
			children: [/* @__PURE__ */ jsxs("span", { children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" FerroWorks"
			] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Link, {
				to: localizePath("/privacy-policy"),
				children: "Privacyverklaring"
			}), /* @__PURE__ */ jsx(Link, {
				to: localizePath("/algemene-voorwaarden"),
				children: "Algemene voorwaarden"
			})] })]
		})]
	});
}
function ContactForm({ style }) {
	const [status, setStatus] = useState("");
	const [error, setError] = useState("");
	const [file, setFile] = useState("");
	async function submit(e) {
		e.preventDefault();
		if (status === "sending") return;
		const form = e.currentTarget;
		const data = new FormData(form);
		const attachment = data.get("attachment");
		if (attachment?.size > 10 * 1024 * 1024) {
			setError("De bijlage mag maximaal 10 MB zijn.");
			return;
		}
		if (!attachment?.size) data.delete("attachment");
		const kind = data.get("onderwerp");
		data.delete("onderwerp");
		if (kind) data.set("bericht", `Onderwerp: ${kind}\n\n${data.get("bericht")}`);
		setStatus("sending");
		setError("");
		try {
			await api.submitContact(data);
			setStatus("success");
			form.reset();
			setFile("");
		} catch (err) {
			setStatus("");
			setError(err.message || "Versturen mislukt. Probeer het opnieuw.");
		}
	}
	return /* @__PURE__ */ jsxs("form", {
		className: "fw-contact-form",
		style,
		onSubmit: submit,
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "lbl",
				children: "Vertel ons over je project"
			}),
			/* @__PURE__ */ jsx("h2", {
				className: "h2",
				children: "Waar kunnen we mee helpen?"
			}),
			/* @__PURE__ */ jsx("p", { children: "Stuur je tekening of vraag. We denken graag met je mee." }),
			/* @__PURE__ */ jsx("div", {
				className: "fw-form-grid",
				children: [
					[
						"naam",
						"Naam",
						"text",
						true,
						"name"
					],
					[
						"bedrijf",
						"Bedrijf",
						"text",
						false,
						"organization"
					],
					[
						"email",
						"E-mailadres",
						"email",
						true,
						"email"
					],
					[
						"telefoon",
						"Telefoon",
						"tel",
						false,
						"tel"
					]
				].map(([name, label, type, required, autoComplete]) => /* @__PURE__ */ jsxs("label", { children: [
					label,
					required && " *",
					/* @__PURE__ */ jsx("input", {
						name,
						type,
						required,
						autoComplete
					})
				] }, name))
			}),
			/* @__PURE__ */ jsxs("label", { children: ["Waar gaat je vraag over?", /* @__PURE__ */ jsxs("select", {
				name: "onderwerp",
				children: [/* @__PURE__ */ jsx("option", {
					value: "",
					children: "Kies…"
				}), [
					"Balkon",
					"Hekwerk / balustrade",
					"Trap",
					"Constructiewerk",
					"Reparatie & onderhoud",
					"Anders"
				].map((s) => /* @__PURE__ */ jsx("option", { children: s }, s))]
			})] }),
			/* @__PURE__ */ jsxs("label", { children: ["Je bericht *", /* @__PURE__ */ jsx("textarea", {
				name: "bericht",
				rows: 5,
				required: true
			})] }),
			/* @__PURE__ */ jsxs("label", {
				className: "fw-upload",
				children: [
					"Tekening of foto toevoegen",
					/* @__PURE__ */ jsx("input", {
						name: "attachment",
						type: "file",
						accept: ".pdf,.dwg,.dxf,.jpg,.jpeg,.png",
						onChange: (e) => setFile(e.target.files[0]?.name || "")
					}),
					/* @__PURE__ */ jsx("small", { children: file || "PDF, DWG, DXF, JPG of PNG · maximaal 10 MB" })
				]
			}),
			/* @__PURE__ */ jsx("button", {
				className: "btn",
				disabled: status === "sending",
				type: "submit",
				children: status === "sending" ? "Bezig met versturen…" : "Verstuur bericht →"
			}),
			error && /* @__PURE__ */ jsx("p", {
				role: "alert",
				className: "fw-error",
				children: error
			}),
			status === "success" && /* @__PURE__ */ jsx("p", {
				role: "status",
				className: "fw-success",
				children: "Bedankt! Je bericht is ontvangen. We nemen contact met je op."
			})
		]
	});
}
function Cta() {
	return /* @__PURE__ */ jsx(Template, { node: children(templates_default.home).find((n) => n.section === "CONTACT") });
}
var sectorCards = [
	{
		title: "Utiliteit en woningbouw",
		image: PROJECT_IMAGES[0],
		intro: "Kies wat je zoekt",
		anchor: "utiliteit-en-woningbouw",
		items: [
			"Staalconstructies",
			"Balkons",
			"Trappen",
			"Hekwerken"
		]
	},
	{
		title: "Industrie",
		image: Offshore_constructie_300x190_default,
		anchor: "industrie",
		items: [
			"TIG-laswerk",
			"Machineframes",
			"Seriewerk",
			"Reparaties"
		]
	},
	{
		title: "Scheepsbouw",
		anchor: "scheepsbouw",
		items: [
			"Aluminium decking",
			"Railingwerk",
			"Storage-uitrusting"
		]
	}
];
function ActiveIn() {
	const { localizePath } = useLanguage();
	const { cms } = useCms();
	const cards = sectorCards.map((card, index) => index === 0 ? {
		...card,
		image: getProjects(cms)[0]?.image || card.image
	} : card);
	return /* @__PURE__ */ jsxs("section", {
		className: "fw-container fw-home-sectors",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "lbl",
				children: "Actief in"
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "fw-home-section-title",
				children: [/* @__PURE__ */ jsx("h2", { children: "Bouw, industrie en scheepsbouw" }), /* @__PURE__ */ jsx("p", { children: "Maatwerk in staal, RVS en aluminium." })]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "fw-home-sector-grid",
				children: cards.map((card, index) => /* @__PURE__ */ jsxs("article", { children: [/* @__PURE__ */ jsxs("div", {
					className: `fw-home-sector-photo ${card.image ? "" : "is-placeholder"}`,
					children: [card.image && /* @__PURE__ */ jsx("img", {
						src: card.image,
						alt: "",
						loading: "lazy"
					}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", { children: card.title }), index === 0 ? /* @__PURE__ */ jsx("span", { children: card.intro }) : /* @__PURE__ */ jsx(Link, {
						to: localizePath(`/sectoren/${card.anchor}`),
						children: "Lees meer →"
					})] })]
				}), /* @__PURE__ */ jsx("ul", { children: card.items.map((item, j) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(Link, {
					to: localizePath(sectorTarget(card.anchor, j)),
					children: [item, /* @__PURE__ */ jsx("span", { children: "→" })]
				}) }, item)) })] }, card.title))
			})
		]
	});
}
function Services({ compact = false }) {
	const { cms } = useCms();
	const { localizePath } = useLanguage();
	const allServices = cms.diensten || [];
	const ordered = [
		"engineering",
		"productie",
		"montage",
		"reparatie"
	].map((id) => allServices.find((s) => (s.slug || s.id) === id)).filter(Boolean);
	const services = compact && ordered.length === 4 ? ordered : allServices;
	if (compact) return /* @__PURE__ */ jsx("div", {
		className: "fw-service-tiles",
		children: services.slice(0, 4).map((service, i) => /* @__PURE__ */ jsxs(Link, {
			className: "tile",
			to: localizePath(`/diensten/${service.slug || service.id}`),
			children: [/* @__PURE__ */ jsx(Photo, {
				src: service.image || [
					PROJECT_IMAGES[0],
					"/assets/about-us1-Fdlmxb8O.jpeg",
					PROJECT_IMAGES[1],
					"/assets/hero-background-a4nmQpHQ.jpeg"
				][i],
				alt: service.title
			}), /* @__PURE__ */ jsxs("div", {
				className: "bar",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "fw-service-number",
						children: String(i + 1).padStart(2, "0")
					}),
					/* @__PURE__ */ jsx("h3", { children: service.title }),
					/* @__PURE__ */ jsx("p", { children: stripHtml(service.subtitle || service.excerpt || "") })
				]
			})]
		}, service.id || i))
	});
	return /* @__PURE__ */ jsx("section", {
		className: "fw-container",
		children: services.map((service, i) => /* @__PURE__ */ jsxs("article", {
			className: `fw-service-row ${i % 2 ? "reverse" : ""}`,
			children: [/* @__PURE__ */ jsx(Photo, {
				src: service.image || [
					PROJECT_IMAGES[0],
					"/assets/about-us1-Fdlmxb8O.jpeg",
					PROJECT_IMAGES[1],
					"/assets/hero-background-a4nmQpHQ.jpeg"
				][i % 4],
				alt: service.title
			}), /* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsx("span", {
					className: "fw-service-number",
					children: String(i + 1).padStart(2, "0")
				}),
				/* @__PURE__ */ jsx("h2", { children: service.title }),
				/* @__PURE__ */ jsx("p", { children: stripHtml(service.excerpt || service.subtitle || "") }),
				service.checklist && /* @__PURE__ */ jsx("ul", { children: service.checklist.split("\n").map((t) => /* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					children: "✓"
				}), t] }, t)) }),
				/* @__PURE__ */ jsx(Link, {
					className: "fw-read",
					to: localizePath(`/diensten/${service.slug || service.id}`),
					children: "Meer over deze dienst →"
				})
			] })]
		}, service.id || i))
	});
}
function DesignSupplement({ sectors = false }) {
	const { cms } = useCms();
	const { pathname, hash } = useLocation();
	const { localizePath } = useLanguage();
	const navigate = useNavigate();
	useEffect(() => {
		if (!sectors || !hash) return;
		if (pathname === "/sectoren" && ["#industrie", "#scheepsbouw"].includes(hash)) {
			navigate("/sectoren/" + hash.slice(1), { replace: true });
			return;
		}
		document.getElementById(hash.slice(1))?.scrollIntoView();
	}, [
		sectors,
		pathname,
		hash,
		navigate
	]);
	const canonical = pathname.replace("/en/terms-and-conditions", "/algemene-voorwaarden").replace("/en/privacy-policy", "/privacy-policy");
	const config = (cms.pages || []).find((p) => p.path === canonical) || {};
	const title = sectors ? "Actief in jouw sector." : config.heroTitle || config.name || "Pagina niet gevonden";
	const sourceSectors = cms.sectoren || [];
	const design = sourceSectors.find((item) => item.id === "architectuur");
	const sectorList = [
		sourceSectors.find((item) => ["bouw", "utiliteit-en-woningbouw"].includes(item.id)),
		sourceSectors.find((item) => item.id === "industrie"),
		sourceSectors.find((item) => ["maritiem", "scheepsbouw"].includes(item.id))
	].filter(Boolean).map((item, i) => i === 0 ? {
		...item,
		naam: "Utiliteit en woningbouw",
		items: [item.items, design?.items].filter(Boolean).join("\n")
	} : i === 2 ? {
		...item,
		naam: "Scheepsbouw",
		intro: "Voor scheepsbouw en maritieme toepassingen maken we onderdelen in staal, RVS en aluminium. We denken mee over uitvoering en montage."
	} : item);
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx("section", {
			className: "fw-supplement-hero",
			children: /* @__PURE__ */ jsxs("div", {
				className: "fw-container",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "lbl",
						children: "FerroWorks · Boskoop"
					}),
					/* @__PURE__ */ jsx("h1", { children: title }),
					/* @__PURE__ */ jsx("p", { children: sectors ? "Staal, RVS en aluminium op maat. Van ontwerp en engineering tot montage op locatie." : config.heroSubtitle || config.metaDescription })
				]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "fw-container fw-section",
			children: sectors ? /* @__PURE__ */ jsx("div", {
				className: "fw-service-grid",
				children: sectorList.map((sector, i) => /* @__PURE__ */ jsxs("article", {
					id: i === 0 ? "utiliteit-en-woningbouw" : i === 1 ? "industrie" : "scheepsbouw",
					className: "fw-card fw-sector-card",
					children: [i === 2 && !sector.image ? /* @__PURE__ */ jsxs("div", {
						className: "fw-photo fw-sector-photo-pending",
						children: [/* @__PURE__ */ jsx("span", { children: "Scheepsbouw" }), /* @__PURE__ */ jsx("small", { children: "Projectfoto volgt" })]
					}) : /* @__PURE__ */ jsx(Photo, {
						src: sector.image || PROJECT_IMAGES[i % PROJECT_IMAGES.length],
						alt: sector.naam || sector.title
					}), /* @__PURE__ */ jsxs("div", {
						className: "fw-card-body",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "lbl",
								children: String(i + 1).padStart(2, "0")
							}),
							/* @__PURE__ */ jsx("h2", { children: sector.naam || sector.title }),
							/* @__PURE__ */ jsx("p", { children: stripHtml(sector.intro || sector.omschrijving || sector.tagline || sector.desc || "") }),
							sector.items && /* @__PURE__ */ jsx("ul", { children: sector.items.split("\n").map((t) => /* @__PURE__ */ jsx("li", { children: t }, t)) }),
							/* @__PURE__ */ jsx(Link, {
								className: "fw-read",
								to: localizePath("/contact"),
								children: "Bespreek je project →"
							})
						]
					})]
				}, sector.id || i))
			}) : /* @__PURE__ */ jsxs("article", {
				className: "fw-legal",
				children: [/* @__PURE__ */ jsx(RichTextContent, { content: config.body || "Neem contact op voor meer informatie." }), config.pdfUrl && /* @__PURE__ */ jsxs("a", {
					className: "btn",
					href: config.pdfUrl,
					target: "_blank",
					rel: "noopener noreferrer",
					children: [config.pdfLabel || "Bekijk document", " ↗"]
				})]
			})
		}),
		/* @__PURE__ */ jsx(Cta, {})
	] });
}
//#endregion
//#region src/redesign/ProductArticle.jsx
function ProductArticle({ page: p, site }) {
	const sector = p.path.startsWith("/sectoren/");
	const phone = site.tel || "06 20 87 50 37";
	const button = /* @__PURE__ */ jsxs(Link, {
		className: "btn",
		to: "/contact",
		children: [p.button, " →"]
	});
	const headings = p.body.flatMap((b, i) => typeof b === "string" && b.startsWith("##") ? [i] : []);
	const middle = headings[Math.ceil(headings.length / 2)];
	return /* @__PURE__ */ jsxs("article", {
		className: "pa",
		children: [
			/* @__PURE__ */ jsx("script", {
				type: "application/ld+json",
				dangerouslySetInnerHTML: { __html: JSON.stringify({
					"@context": "https://schema.org",
					"@type": "FAQPage",
					mainEntity: p.faqs.map(({ q, a }) => ({
						"@type": "Question",
						name: q,
						acceptedAnswer: {
							"@type": "Answer",
							text: a
						}
					}))
				}).replace(/</g, "\\u003c") }
			}),
			/* @__PURE__ */ jsx("header", { children: /* @__PURE__ */ jsxs("div", {
				className: "pa-grid",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsxs("nav", { children: [
						/* @__PURE__ */ jsx(Link, {
							to: "/",
							children: "Home"
						}),
						" / ",
						/* @__PURE__ */ jsx(Link, {
							to: sector ? "/sectoren" : "/diensten",
							children: sector ? "Sectoren" : "Diensten"
						}),
						" / ",
						p.short
					] }),
					/* @__PURE__ */ jsxs("h1", { children: [
						p.title.slice(0, p.title.lastIndexOf(" ")),
						" ",
						/* @__PURE__ */ jsx("span", { children: p.title.split(" ").at(-1) })
					] }),
					/* @__PURE__ */ jsx("p", { children: p.intro }),
					button
				] }), /* @__PURE__ */ jsx("img", {
					src: p.image,
					alt: p.imageAlt || p.alts[0]
				})]
			}) }),
			/* @__PURE__ */ jsxs("div", {
				className: "pa-grid",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					p.body.map((b, i) => /* @__PURE__ */ jsxs(Fragment, { children: [i === middle && p.photo2 && /* @__PURE__ */ jsx("img", {
						src: p.photo2,
						alt: p.photoAlt || p.alts[1] || p.title
					}), Array.isArray(b) ? /* @__PURE__ */ jsx("div", {
						className: "pa-scroll",
						children: /* @__PURE__ */ jsxs("table", { children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { children: b[0].map((c, j) => /* @__PURE__ */ jsx("th", {
							scope: "col",
							children: c
						}, j)) }) }), /* @__PURE__ */ jsx("tbody", { children: b.slice(1).map((r, k) => /* @__PURE__ */ jsx("tr", { children: r.map((c, j) => j ? /* @__PURE__ */ jsx("td", { children: c }, j) : /* @__PURE__ */ jsx("th", {
							scope: "row",
							children: c
						}, j)) }, k)) })] })
					}) : b.startsWith("##") ? /* @__PURE__ */ jsx("h2", { children: b.slice(2) }) : /* @__PURE__ */ jsx("p", { children: b })] }, i)),
					p.example && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("h2", { children: "Projectvoorbeeld" }), /* @__PURE__ */ jsx("p", { children: p.example })] }),
					/* @__PURE__ */ jsx("h2", { children: p.faqTitle }),
					p.faqs.map(({ q, a }) => /* @__PURE__ */ jsxs("details", { children: [/* @__PURE__ */ jsx("summary", { children: q }), /* @__PURE__ */ jsx("p", { children: a })] }, q)),
					/* @__PURE__ */ jsx("h2", { children: "Lees ook" }),
					p.links.map(([url, label]) => /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsxs(Link, {
						to: url,
						children: [label, " →"]
					}) }, url)),
					button,
					/* @__PURE__ */ jsx("h2", { children: "Werkgebied" }),
					/* @__PURE__ */ jsx("p", { children: p.area })
				] }), /* @__PURE__ */ jsxs("aside", { children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("h3", { children: p.sidebar }),
					/* @__PURE__ */ jsx("p", { children: "Stuur je tekeningen, dan denken we met je mee en maken we een prijs." }),
					button,
					/* @__PURE__ */ jsxs("a", {
						className: "btn out",
						href: "tel:" + phone.replace(/[^+0-9]/g, ""),
						children: [phone, " →"]
					})
				] }), /* @__PURE__ */ jsxs("section", { children: [
					/* @__PURE__ */ jsx("strong", { children: "Waarom FerroWorks" }),
					/* @__PURE__ */ jsx("br", {}),
					"✓ Eén partij van tekening tot montage",
					/* @__PURE__ */ jsx("br", {}),
					"✓ EN 1090 EXC2 gecertificeerd",
					/* @__PURE__ */ jsx("br", {}),
					"✓ Eigen werkplaats in Boskoop"
				] })] })]
			})
		]
	});
}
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
var projectCategory = (item) => /^hekwerk(en)?$/i.test(String(item.category || "")) ? "Hekwerken" : item.category || "Maatwerk";
var publicPosts = (cms) => (cms.blog || []).filter((p) => p.isPublished !== false && !["concept", "draft"].includes(String(p.status).toLowerCase()));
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
	put(ph && tag(ph, "span")[0], type === "project" ? projectCategory(item) : item.category || "");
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
function bindCta(source, cms) {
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
	photo(cls(cta, "ph")[0], about.ctaImage || cms.ctaSection?.image || "/assets/michel-cta-rFb2fvkk.jpeg", "Michel");
}
function bindReference(page, cms, { category = "Alles", slide = 0, slug: currentSlug, language = "nl" } = {}) {
	const source = clone(templates_default[page] || templates_default.home);
	const sections = nodes(source).filter((n) => n.tag === "section");
	const site = cms.site || {};
	function global(node) {
		if (typeof node === "string") return node;
		if (node.tag === "a" && node.attrs.href?.startsWith("tel:")) {
			node.attrs.href = "tel:+31620875037";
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
			const categories = ["Alles", ...new Set(projects.map(projectCategory))];
			const selected = projects.filter((p) => category === "Alles" || projectCategory(p) === category);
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
		const categories = ["Alles", ...new Set(cms.projecten.map(projectCategory))];
		filters(nodes(section).find((n) => nodes(n).some((c) => c.tag === "a" && txt(c) === "Alles")), categories, category);
		repeat(grid, nodes(grid)[0], cms.projecten.filter((p) => category === "Alles" || projectCategory(p) === category), (n, p, i) => bindCard(n, p, i));
	}
	if (page === "blog") {
		all(source, (n) => n.tag === "p" && /voorbeelden/i.test(txt(n))).forEach((n) => put(n, ""));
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
	if (page === "kwaliteit") {
		const quality = (cms.pages || []).find((item) => item.key === "quality" || item.path === "/kwaliteit") || {};
		for (const [pattern, field] of [
			[/EN 1090-certificaat/i, "certificateEn1090"],
			[/VCA-certificaat/i, "certificateVca"],
			[/Voorbeeld opleverdossier/i, "exampleDossier"]
		]) {
			const node = tag(source, "a").find((item) => pattern.test(txt(item)));
			if (!node) continue;
			if (quality[field]) link(node, quality[field]);
			else {
				node.tag = "span";
				delete node.attrs.href;
				put(node, txt(node).replace(/Download\s*[↓↗→]?/i, "PDF volgt"));
			}
		}
	}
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
	bindCta(source, cms);
	function indexFields(node, path) {
		if (typeof node === "string") return;
		node.editorPath = path;
		node.children.forEach((child, index) => indexFields(child, path ? path + "." + index : String(index)));
	}
	if (page === "home" || page === "over-ons") indexFields(source, "");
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
	if (page === "home") {
		const storyPhoto = cls(sections[1], "ph")[0];
		if (storyPhoto) storyPhoto.children = storyPhoto.children.filter((n) => typeof n === "string" || !nodes(n).some((c) => txt(c).trim() === "± 1 MM"));
		const copy = nodes(nodes(sections.find((n) => n.section === "UITGELICHT PROJECT")).at(-1))[0];
		if (copy) copy.children = copy.children.filter((n) => typeof n === "string" || !n.attrs.style?.includes("grid-template-columns"));
		tag(copy, "a").forEach((a) => tag(a, "span").forEach((span) => {
			span.attrs.style = "color: #fff";
		}));
		tag(sections.find((n) => n.section === "FAQ"), "details").forEach((n) => {
			delete n.attrs.open;
		});
	}
	if (page === "over-ons") source.children = source.children.filter((n) => n !== sections[3]);
	if (page === "diensten") nodes(sections[1]).forEach((row, i) => {
		const service = cms.diensten?.[i];
		if (!service) return;
		nodes(row).find((n) => !(n.attrs.class || "").split(" ").includes("ph"))?.children.push({
			tag: "a",
			attrs: {
				class: "btn reference-service-link",
				href: `/diensten/${service.slug || service.id}`,
				"aria-label": `${language === "en" ? "View service" : "Bekijk de dienst"}: ${stripHtml(service.title || "")}`,
				style: "align-self: flex-start; margin-top: 24px"
			},
			children: [language === "en" ? "View service " : "Bekijk de dienst ", {
				tag: "span",
				attrs: { "aria-hidden": "true" },
				children: ["→"]
			}]
		});
	});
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
	if (tag === "img" && !attrs.src) return null;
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
	if (node.mediaURL && tag === "div" && (attrs.class || "").split(" ").includes("ph")) {
		props.style = {
			...props.style,
			position: "relative",
			overflow: "hidden"
		};
		return createElement(tag, props, /* @__PURE__ */ jsx("img", {
			src: node.mediaURL,
			alt: node.mediaAlt || "",
			style: {
				position: "absolute",
				inset: 0,
				width: "100%",
				height: "100%",
				objectFit: "cover"
			}
		}, "photo"), ...content);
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
	if (/\/sectoren|\/en\/sectors/.test(path)) return "diensten";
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
	const sharedCta = /\/(diensten|services|blog|sectoren)\/[^/]+$/.test(pathname) ? elements(bindReference("over-ons", cms)).find((n) => n.section === "CONTACT") : null;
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
	const { language } = useLanguage();
	const { cms } = useCms();
	const { slug } = useParams();
	const [search, setSearch] = useSearchParams();
	const [slide, setSlide] = useState(0);
	const source = bindReference(page, cms, {
		slug,
		category: search.get("category") || "Alles",
		slide,
		language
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
	const sections = elements(source).filter((n) => n.tag !== "header" && n.tag !== "footer");
	if (page === "home") return homeSections(source, cms).map((node) => /* @__PURE__ */ jsx(HomeSection, {
		node,
		onAction
	}, node.section));
	if (page === "diensten") return sections.map((node, i) => i === 3 ? /* @__PURE__ */ jsx("div", {
		className: "fw-redesign",
		children: /* @__PURE__ */ jsx(ActiveIn, {})
	}, "actief-in") : /* @__PURE__ */ jsx(ReferenceNode, {
		node,
		onAction
	}, i));
	if (page === "project-voorbeeld") {
		const product = (cms.productPages || []).find((item) => item.status === "Gepubliceerd" && item.image && (item.projects || []).includes(slug));
		return sections.flatMap((node, i) => node.section === "CONTACT" && product ? [/* @__PURE__ */ jsx("div", {
			className: "reference-product-link",
			children: /* @__PURE__ */ jsxs(Link, {
				to: product.path,
				children: [
					"Bekijk ",
					product.title.toLowerCase(),
					" →"
				]
			})
		}, "product-link"), /* @__PURE__ */ jsx(ReferenceNode, {
			node,
			onAction
		}, i)] : [/* @__PURE__ */ jsx(ReferenceNode, {
			node,
			onAction
		}, i)]);
	}
	return sections.map((node, i) => /* @__PURE__ */ jsx(ReferenceNode, {
		node,
		onAction
	}, i));
}
function HomeSection({ node, onAction }) {
	const content = /* @__PURE__ */ jsx(ReferenceNode, {
		node,
		onAction
	});
	return node.redesign ? /* @__PURE__ */ jsx("div", {
		className: "fw-redesign",
		children: content
	}) : content;
}
//#endregion
//#region src/redesign/ContentDetail.jsx
var bullets = (value) => Array.isArray(value) ? value : String(value || "").split("\n").filter(Boolean);
function LinkedText({ value, links = [], localizePath }) {
	const matches = links.filter((link) => link.text && link.url).sort((a, b) => b.text.length - a.text.length);
	if (!matches.length) return value;
	const pattern = new RegExp(`(${matches.map((link) => link.text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
	return String(value).split(pattern).map((part, i) => {
		const match = matches.find((link) => link.text.toLowerCase() === part.toLowerCase());
		return match ? /* @__PURE__ */ jsx(Link, {
			to: localizePath(match.url),
			children: part
		}, i) : part;
	});
}
function Body({ value, links, localizePath, photo, photoAlt }) {
	if (!Array.isArray(value)) return /<[a-z][\s\S]*>/i.test(value || "") ? /* @__PURE__ */ jsx(RichTextContent, { content: value || "" }) : String(value || "").split(/\n\s*\n/).filter(Boolean).map((paragraph, i) => /* @__PURE__ */ jsx("p", { children: paragraph }, i));
	return value.flatMap((block, i) => {
		const output = [];
		if (photo && i === Math.floor(value.length / 2)) output.push(/* @__PURE__ */ jsxs("figure", {
			className: "cd-inline-photo",
			children: [/* @__PURE__ */ jsx("img", {
				src: photo,
				alt: photoAlt || "Metaalwerk van FerroWorks"
			}), /* @__PURE__ */ jsx("figcaption", { children: photoAlt || "Metaalwerk van FerroWorks" })]
		}, "inline-photo"));
		if (block.type === "table") return [...output, /* @__PURE__ */ jsxs("table", { children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { children: block.headers.map((cell, j) => /* @__PURE__ */ jsx("th", { children: cell }, j)) }) }), /* @__PURE__ */ jsx("tbody", { children: block.rows.map((row, j) => /* @__PURE__ */ jsx("tr", { children: row.map((cell, k) => /* @__PURE__ */ jsx("td", { children: cell }, k)) }, j)) })] }, i)];
		if (typeof block === "string") return [...output, /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(LinkedText, {
			value: block,
			links,
			localizePath
		}) }, i)];
		const title = block.heading || block.title;
		if (block.type === "h2") return [...output, /* @__PURE__ */ jsx("h2", { children: block.text }, i)];
		if (block.type === "quote" || block.quote) return [...output, /* @__PURE__ */ jsx("blockquote", { children: block.quote || block.text }, i)];
		if (block.type === "list") return [...output, /* @__PURE__ */ jsx("ul", { children: bullets(block.items).map((s, j) => /* @__PURE__ */ jsx("li", { children: s }, j)) }, i)];
		return [...output, /* @__PURE__ */ jsxs("section", { children: [
			title && /* @__PURE__ */ jsx("h2", { children: title }),
			links?.length ? /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(LinkedText, {
				value: block.text || block.content || "",
				links,
				localizePath
			}) }) : /* @__PURE__ */ jsx(RichTextContent, { content: block.text || block.content || "" }),
			block.bullets && /* @__PURE__ */ jsx("ul", { children: bullets(block.bullets).map((s, j) => /* @__PURE__ */ jsx("li", { children: s }, j)) })
		] }, i)];
	});
}
function ContentDetail({ type = "service", allowDraft = false }) {
	const { cms } = useCms();
	const { slug } = useParams();
	const { localizePath } = useLanguage();
	const service = type === "service";
	const records = service ? cms.diensten || [] : cms.blog || [];
	const item = records.find((p) => String(p.slug || p.id) === slug && (service || allowDraft || p.isPublished !== false && !["concept", "draft"].includes(String(p.status).toLowerCase())));
	const overview = service ? "/diensten" : "/blog";
	const overviewLabel = service ? "Diensten" : "Blog";
	const site = cms.site || {};
	const available = records.filter((p) => p !== item && (allowDraft || p.isPublished !== false && !["concept", "draft"].includes(String(p.status).toLowerCase())));
	const related = item?.related?.length ? item.related.map((path) => available.find((p) => path === `/blog/${p.slug || p.id}`)).filter(Boolean) : available.slice(0, 3);
	const relatedService = !service && item?.links?.map((link) => (cms.productPages || []).find((entry) => link.url === entry.path) || (cms.diensten || []).find((entry) => link.url === `/diensten/${entry.slug || entry.id}`)).find(Boolean);
	if (!item) return /* @__PURE__ */ jsxs("div", {
		className: "cd-shell cd-missing",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "lbl",
				children: "FerroWorks"
			}),
			/* @__PURE__ */ jsx("h1", { children: "Pagina niet gevonden" }),
			/* @__PURE__ */ jsxs(Link, {
				className: "btn",
				to: localizePath(overview),
				children: [
					"Terug naar ",
					overviewLabel.toLowerCase(),
					" →"
				]
			})
		]
	});
	const checklist = bullets(item.checklist);
	const lead = item.subtitle || item.excerpt || item.desc || "";
	const image = item.image || "/assets/hero-background-a4nmQpHQ.jpeg";
	return /* @__PURE__ */ jsxs("div", {
		className: `content-detail ${service ? "is-service" : "is-article"}`,
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "cd-shell",
				children: /* @__PURE__ */ jsxs("nav", {
					className: "cd-breadcrumb",
					"aria-label": "Broodkruimel",
					children: [
						/* @__PURE__ */ jsx(Link, {
							to: localizePath("/"),
							children: "Home"
						}),
						/* @__PURE__ */ jsx("span", { children: "/" }),
						/* @__PURE__ */ jsx(Link, {
							to: localizePath(overview),
							children: overviewLabel
						}),
						/* @__PURE__ */ jsx("span", { children: "/" }),
						/* @__PURE__ */ jsx("span", { children: item.title })
					]
				})
			}),
			/* @__PURE__ */ jsx("header", {
				className: "cd-hero",
				children: /* @__PURE__ */ jsxs("div", {
					className: "cd-shell cd-hero-grid",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "cd-hero-copy",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "lbl",
								children: service ? `Onze expertise${item.nr ? ` · ${item.nr}` : ""}` : item.category || "Kennis & praktijk"
							}),
							/* @__PURE__ */ jsx("h1", { children: item.title }),
							!service && /* @__PURE__ */ jsx("div", {
								className: "cd-meta",
								children: [
									item.date,
									item.author && `Door ${item.author}, FerroWorks`,
									item.readTime
								].filter(Boolean).join(" · ")
							}),
							/* @__PURE__ */ jsx("p", { children: stripHtml(lead) }),
							service && /* @__PURE__ */ jsxs(Link, {
								className: "btn",
								to: localizePath("/contact"),
								children: ["Bespreek je project ", /* @__PURE__ */ jsx("span", {
									"aria-hidden": "true",
									children: "↗"
								})]
							})
						]
					}), /* @__PURE__ */ jsxs("figure", {
						className: "cd-hero-image",
						children: [/* @__PURE__ */ jsx("img", {
							src: image,
							alt: item.image ? item.imageAlt || item.title : "Metaalbewerking in de werkplaats",
							width: "960",
							height: "760",
							fetchPriority: "high"
						}), /* @__PURE__ */ jsxs("figcaption", { children: [/* @__PURE__ */ jsx("span", { children: "FERROWORKS" }), /* @__PURE__ */ jsx("span", { children: service ? "Van tekening tot montage" : item.category || "Kennis & praktijk" })] })]
					})]
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "cd-shell cd-layout",
				children: [/* @__PURE__ */ jsxs("article", {
					className: "cd-article",
					children: [
						service && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("div", {
							className: "lbl",
							children: "Over deze dienst"
						}), /* @__PURE__ */ jsx("h2", { children: item.subtitle || item.title })] }),
						/* @__PURE__ */ jsx(Body, {
							value: item.body || item.sections || item.description || item.excerpt || item.desc,
							links: item.links,
							localizePath,
							photo: !service && item.photoDescription ? image : item.photo2,
							photoAlt: item.image ? item.imageAlt : "Metaalbewerking in de werkplaats"
						}),
						item.faq?.length > 0 && /* @__PURE__ */ jsxs("section", {
							className: "cd-faq",
							children: [/* @__PURE__ */ jsx("h2", { children: "Veelgestelde vragen" }), item.faq.map((entry, i) => /* @__PURE__ */ jsxs("details", { children: [/* @__PURE__ */ jsx("summary", { children: entry.q }), /* @__PURE__ */ jsx("p", { children: entry.a })] }, i))]
						}),
						item.cta?.title && /* @__PURE__ */ jsxs("section", {
							className: "cd-article-cta",
							children: [
								/* @__PURE__ */ jsx("h2", { children: item.cta.title }),
								/* @__PURE__ */ jsx("p", { children: item.cta.text }),
								/* @__PURE__ */ jsxs(Link, {
									className: "btn",
									to: localizePath(item.cta.url || "/contact"),
									children: [item.cta.button, " →"]
								})
							]
						}),
						checklist.length > 0 && /* @__PURE__ */ jsxs("section", {
							className: "cd-scope",
							children: [/* @__PURE__ */ jsx("h2", { children: "Wat we voor je doen" }), /* @__PURE__ */ jsx("ul", { children: checklist.map((line, i) => /* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								children: "✓"
							}), line] }, i)) })]
						})
					]
				}), /* @__PURE__ */ jsxs("aside", {
					className: "cd-sidebar",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "cd-contact",
						children: [
							/* @__PURE__ */ jsx("h2", { children: service ? "Jouw project. Onze expertise." : "Vraag over je project?" }),
							/* @__PURE__ */ jsx("p", { children: service ? "Bespreek je project met ons." : "Stuur je tekening, dan denken we mee en maken we een prijs." }),
							/* @__PURE__ */ jsxs(Link, {
								className: "btn",
								to: localizePath("/contact"),
								children: [service ? "Neem contact op" : "Stuur je tekening", " →"]
							}),
							site.tel && /* @__PURE__ */ jsxs("a", {
								className: "cd-phone",
								href: `tel:${site.tel.replace(/[^+\d]/g, "")}`,
								children: [site.tel, " →"]
							})
						]
					}), service ? /* @__PURE__ */ jsxs("nav", {
						className: "cd-side-nav",
						"aria-label": overviewLabel,
						children: [/* @__PURE__ */ jsx("h3", { children: "Onze diensten" }), available.slice(0, 5).map((p, i) => /* @__PURE__ */ jsx(Link, {
							to: localizePath(`${overview}/${p.slug || p.id}`),
							children: p.title
						}, p.slug || p.id || i))]
					}) : /* @__PURE__ */ jsxs("div", {
						className: "cd-why",
						children: [/* @__PURE__ */ jsx("h3", { children: "Waarom FerroWorks" }), /* @__PURE__ */ jsxs("ul", { children: [
							/* @__PURE__ */ jsx("li", { children: "Één partij van tekening tot montage" }),
							/* @__PURE__ */ jsx("li", { children: "EN 1090 EXC2 gecertificeerd" }),
							/* @__PURE__ */ jsx("li", { children: "Eigen werkplaats in Boskoop" })
						] })]
					})]
				})]
			}),
			(related.length > 0 || relatedService) && /* @__PURE__ */ jsx("section", {
				className: "cd-related",
				children: /* @__PURE__ */ jsxs("div", {
					className: "cd-shell",
					children: [/* @__PURE__ */ jsx("div", {
						className: "cd-related-heading",
						children: /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("h2", { children: service ? "Ook voor jouw project" : "Lees ook" }) })
					}), /* @__PURE__ */ jsx("div", {
						className: "cd-related-grid",
						children: [...related.map((p) => ({
							p,
							path: allowDraft ? `/admin/blog/${p.slug || p.id}/preview` : `${overview}/${p.slug || p.id}`,
							label: service ? "Dienst" : "Blog"
						})), ...relatedService ? [{
							p: relatedService,
							path: relatedService.path || `/diensten/${relatedService.slug || relatedService.id}`,
							label: "Dienst"
						}] : []].slice(0, 3).map(({ p, path, label }, i) => /* @__PURE__ */ jsxs(Link, {
							className: "cd-related-card",
							to: localizePath(path),
							children: [/* @__PURE__ */ jsx("img", {
								src: p.image || image,
								alt: p.imageAlt || p.title
							}), /* @__PURE__ */ jsxs("div", {
								className: "cd-related-card-copy",
								children: [/* @__PURE__ */ jsx("span", {
									className: "cd-card-number",
									children: label
								}), /* @__PURE__ */ jsx("h3", { children: p.title })]
							})]
						}, path || i))
					})]
				})
			})
		]
	});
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
//#region src/cms/productDrafts.json
var productDrafts_default = /* @__PURE__ */ JSON.parse("[{\"path\":\"/diensten/balkons\",\"seoTitle\":\"Stalen balkons op maat | Uitvoeringen, opbouw en prijs | FerroWorks\",\"seoDescription\":\"Alles over stalen balkons: uitkragend, opgehangen of op kolommen, de opbouw, afwerking, regels en wat de prijs bepaalt. Op maat gemaakt in Boskoop.\",\"title\":\"Stalen balkons op maat\",\"intro\":\"FerroWorks maakt stalen balkons voor nieuwbouw en renovatie, van ontwerp tot montage. Op deze pagina lees je welke uitvoeringen er zijn, hoe een stalen balkon is opgebouwd, waar je op moet letten en wat de prijs bepaalt.\",\"body\":[\"##Wat is een stalen balkon?\",\"Een stalen balkon is een buitenruimte waarvan de draagconstructie van staal is. Die constructie wordt aan of tegen een gebouw geplaatst en draagt de vloer en de balustrade. Meestal bestaat ze uit consoles of liggers die aan het gebouw vastzitten, met aan de voorkant een randligger die alles met elkaar verbindt en het balkon stijf maakt.\",\"Het grote voordeel van staal is dat het licht en sterk is. Een stalen balkon weegt veel minder dan een betonnen balkon van dezelfde maat, waardoor de aansluiting op het gebouw minder zwaar belast wordt. Bovendien wordt het balkon volledig in de werkplaats gemaakt. Op de bouwplaats hoeft het alleen nog met een kraan op zijn plek te worden gezet en vastgezet. Dat scheelt tijd, overlast en weersafhankelijkheid. Daardoor is een stalen balkon niet alleen geschikt voor nieuwbouw, maar juist ook voor bestaande gebouwen. Denk aan een appartementencomplex waar de oude betonnen balkons versleten zijn, of een kantoorpand dat wordt omgebouwd tot woningen en er balkons bij krijgt.\",\"##Waar wordt een stalen balkon toegepast?\",\"Bij nieuwbouw worden stalen balkons vaak gekozen vanwege de vrijheid in vorm en de slanke uitstraling. Een stalen randligger kan veel dunner blijven dan een betonnen plaat, wat een lichter en moderner gevelbeeld geeft.\",\"Bij renovatie gaat het meestal om het vervangen van bestaande balkons. Betonnen balkons uit de jaren zestig en zeventig hebben vaak last van betonrot en koudebruggen. Een stalen balkon kan dan het oude balkon vervangen, soms zelfs zonder dat de gevel ver open hoeft. Ook een balkonuitbreiding, waarbij een bestaand balkon groter wordt gemaakt, is met staal goed te doen.\",\"Daarnaast komen stalen balkons veel voor bij transformatieprojecten, waarbij een kantoor of bedrijfspand wordt omgebouwd tot woningen. Elke woning heeft dan een buitenruimte nodig, en een stalen balkon is de snelste manier om die toe te voegen. Dezelfde techniek wordt gebruikt voor galerijen, dakterrassen en vluchtbalkons.\",\"##De drie uitvoeringen van een stalen balkon\",\"Het belangrijkste verschil tussen stalen balkons is de manier waarop het gewicht wordt afgedragen. Welke uitvoering past, hangt af van wat het gebouw kan dragen. Dat bepaalt de constructeur, maar het helpt om de opties vooraf te kennen.\",\"Bij een uitkragend balkon worden de stalen dragers aan de vloer of het casco achter de gevel bevestigd. Het balkon steekt vrij naar buiten en er staat niets onder. Dit geeft het strakste beeld, maar de vloer erachter moet het buigend moment kunnen opnemen. Omdat het staal door de gevel heen loopt, is een thermisch onderbroken aansluiting nodig. Anders ontstaat er een koudebrug en kan er binnen condens ontstaan.\",\"Bij een opgehangen balkon ligt de achterkant van het balkon op consoles of een ligger tegen de gevel. De voorkant hangt aan trekstangen die schuin omhoog naar de gevel lopen. Een groot deel van het gewicht gaat zo via de trekstangen naar de gevel erboven. Deze uitvoering wordt veel gebruikt bij renovatie, wanneer de bestaande vloer weinig extra belasting kan hebben. De gevel moet de trekkracht dan wel kunnen opnemen.\",\"Bij een balkon op kolommen rust de voorkant van het balkon op stalen kolommen met een eigen fundering. Het gebouw hoeft dan weinig of niets te dragen. Dat maakt deze oplossing geschikt voor laagbouw, voor gevels die niet belast mogen worden en voor situaties waarin balkons boven elkaar worden gestapeld. Er moet wel ruimte zijn voor de kolommen en de fundering op maaiveld.\",[[\"Uitvoering\",\"Gewicht gaat naar\",\"Past vooral bij\",\"Aandachtspunt\"],[\"Uitkragend\",\"De vloer achter de gevel\",\"Nieuwbouw, betonvloeren\",\"Thermische onderbreking tegen koudebrug\"],[\"Opgehangen\",\"Gevel en trekstangen\",\"Renovatie, lichte vloeren\",\"Trekkracht op de gevel erboven\"],[\"Op kolommen\",\"Eigen fundering\",\"Laagbouw, onbelastbare gevel\",\"Ruimte voor kolommen en fundering\"]],\"##Hoe is een stalen balkon opgebouwd?\",\"De basis van elk stalen balkon is de draagconstructie. Die bestaat uit consoles of liggers die het gewicht naar het gebouw of de kolommen brengen, en een randligger aan de voorkant. De randligger koppelt de dragers aan elkaar, verdeelt de krachten en vormt meteen de rand waar de balustrade op komt.\",\"De aansluiting op het gebouw is het meest kritische onderdeel. Hier komen ankers of een stalen kopplaat die in of op het casco worden bevestigd. Bij uitkragende balkons wordt hier een thermisch onderbroken element toegepast, zodat de warmte binnen blijft en er geen condens of schimmel ontstaat. De maatvoering van deze aansluiting moet precies kloppen, want daar hangt de rest van het balkon aan.\",\"Op de draagconstructie komt de vloer. Een stalen roostervloer is licht, laat water en licht door en vraagt weinig onderhoud. Een dichte vloer van stalen plaat, composiet, hout of beton loopt prettiger en houdt het balkon eronder droog, maar vraagt wel een goede afwatering. De vloer loopt dan licht af van de gevel en het water wordt via een goot of spuwer afgevoerd, zodat het niet tegen het kozijn blijft staan.\",\"Tot slot komt de balustrade, die op of tegen de randligger wordt bevestigd. Die kan bestaan uit verticale spijlen, vlakke of geperforeerde plaat, of glas in een stalen profiel. Op onze pagina over hekwerken lees je meer over de verschillende mogelijkheden.\",\"##Afwerking en onderhoud\",\"Staal dat buiten komt, moet beschermd worden tegen roest. Daarom wordt een stalen balkon na de productie thermisch verzinkt. Het staal wordt daarbij ondergedompeld in vloeibaar zink, waardoor het van binnen en van buiten een beschermende zinklaag krijgt. Een verzinkt balkon heeft een zilvergrijze, industriële uitstraling. Wil je het balkon in een kleur, bijvoorbeeld passend bij de kozijnen of de gevel, dan wordt het na het verzinken gepoedercoat. Deze combinatie van verzinken en poedercoaten heet een duplexsysteem. Het zink beschermt tegen roest en de poedercoating zorgt voor de kleur en een extra beschermlaag.\",\"Een verzinkt of gecoat balkon vraagt weinig onderhoud. Het is verstandig om het balkon af en toe schoon te maken en de bevestigingen te controleren. Beschadigingen in de coating, bijvoorbeeld door een vallende bloembak, kun je het beste op tijd laten herstellen.\",\"##Regels en vergunning voor een stalen balkon\",\"Een nieuw balkon of een groter balkon verandert het aanzicht van een gebouw. Daarom is er vaak een omgevingsvergunning nodig. Of dat in jouw situatie zo is, hangt af van de gemeente en de plek van het balkon. Check dit altijd vooraf bij de gemeente of via het Omgevingsloket. Wij leveren de tekeningen en gegevens die je voor de aanvraag nodig hebt.\",\"De constructieve berekening van het balkon en de aansluiting op het gebouw wordt gemaakt door de constructeur van het project. Wij maken op basis daarvan de werktekeningen en stemmen de details met de constructeur af, zodat tekening en berekening op elkaar aansluiten.\",\"Voor de balustrade gelden eisen aan de hoogte en de veiligheid. Die staan in het Besluit bouwwerken leefomgeving (Bbl) en hangen af van de functie van het gebouw en de valhoogte. Daarnaast moet een dragende staalconstructie volgens de Europese norm EN 1090 gemaakt zijn en een CE-markering hebben. FerroWorks is gecertificeerd volgens EN 1090 in uitvoeringsklasse EXC2.\",\"##Wat bepaalt de prijs van een stalen balkon?\",\"De prijs van een stalen balkon wordt vooral bepaald door de uitvoering. Een uitkragend balkon vraagt een zwaardere aansluiting, terwijl een balkon op kolommen een fundering nodig heeft. Daarnaast spelen de maat en het aantal een grote rol. Worden er meerdere gelijke balkons gemaakt, dan daalt de prijs per balkon, omdat het tekenwerk en de opzet in de werkplaats maar één keer nodig zijn.\",\"Ook de vloer, de balustrade en de afwerking tellen mee. Een roostervloer met spijlenbalustrade, alleen verzinkt, is de voordeligste combinatie. Een dichte vloer met glazen balustrade in een RAL-kleur ligt hoger in prijs.\",\"Tot slot hangt de prijs af van de situatie op de bouw. Kan er een kraan bij, moet er een oud balkon worden verwijderd, en hoe is de gevel opgebouwd? Daarom maken we altijd een prijs per project, op basis van de tekeningen en de situatie ter plaatse.\",\"##Van aanvraag tot montage\",\"Elk balkonproject begint met inmeten. We bekijken de gevel, de vloer en de bereikbaarheid, en bespreken welke uitvoering het beste past. Daarna maken we de werktekeningen en stemmen die af met de constructeur. Na goedkeuring wordt het balkon in onze werkplaats in Boskoop gemaakt en verzinkt. Tot slot monteren we het balkon zelf op de bouw, zodat de aansluiting op de gevel precies klopt en jij één aanspreekpunt hebt van tekening tot oplevering.\"],\"faqTitle\":\"Veelgestelde vragen over stalen balkons\",\"faqs\":[{\"q\":\"Welke uitvoering past bij mijn gebouw?\",\"a\":\"Dat hangt af van de gevel en de vloer erachter. Kan de vloer het gewicht dragen, dan is uitkragen vaak het mooist. Anders wordt het balkon opgehangen of op kolommen gezet.\"},{\"q\":\"Heb ik een vergunning nodig voor een nieuw balkon?\",\"a\":\"Meestal wel, omdat een balkon het aanzicht van het gebouw verandert. Check dit vooraf bij de gemeente; wij leveren de tekeningen en gegevens die je daarvoor nodig hebt.\"},{\"q\":\"Wat is een koudebrug bij een balkon?\",\"a\":\"Een koudebrug ontstaat als staal van buiten doorloopt naar binnen. Daar koelt de vloer af en kan condens ontstaan. Een thermische onderbreking tussen balkon en vloer voorkomt dat.\"},{\"q\":\"Kan een oud balkon worden vervangen zonder de gevel open te breken?\",\"a\":\"Vaak wel, door het nieuwe balkon op te hangen of op kolommen te zetten. Of dat kan, hangt af van de gevel en de bestaande bevestiging.\"},{\"q\":\"Welke vloer is het beste voor een stalen balkon?\",\"a\":\"Een roostervloer laat licht en water door en is onderhoudsarm. Een dichte vloer is prettiger om op te lopen, maar vraagt een goede afwatering.\"},{\"q\":\"Wie maakt de constructieve berekening?\",\"a\":\"De constructeur van het project. Wij leveren de werktekeningen en stemmen de details met hem af.\"},{\"q\":\"Wat kost een stalen balkon?\",\"a\":\"Dat hangt af van de uitvoering, de maat, de vloer, de balustrade en de bereikbaarheid. Stuur ons de tekeningen, dan maken we een prijs per project.\"}],\"area\":\"Vanuit onze werkplaats in Boskoop maken en monteren we stalen balkons in de hele Randstad, onder andere in Alphen aan den Rijn, Gouda, Leiden, Zoetermeer, Den Haag, Delft, Rotterdam, Schiedam, Utrecht en Amsterdam.\",\"alts\":[\"Stalen balkon gemonteerd door FerroWorks\",\"Montage stalen balkon aan de gevel\"],\"short\":\"Balkons\",\"sidebar\":\"Stalen balkons nodig?\",\"button\":\"Vraag een prijs aan\",\"links\":[[\"/blog/balkon-vervangen-uitbreiden-aannemer\",\"Balkon vervangen of uitbreiden: wat moet je als aannemer vooraf weten?\"],[\"/blog/balkon-ophangen-uitkragen-kolommen\",\"Balkon ophangen, uitkragen of op kolommen: wat past bij welk gebouw?\"],[\"/diensten/hekwerken\",\"Stalen hekwerken en balustrades\"]],\"image\":\"/blog-images/balkon-vervangen-uitbreiden-aannemer.webp\",\"imageAlt\":\"appartementengebouw met stalen balkons\",\"photo2\":\"/blog-images/balkon-ophangen-uitkragen-kolommen.webp\",\"photoAlt\":\"gevel met stalen balkons, van onderaf\",\"status\":\"Gepubliceerd\"},{\"path\":\"/diensten/trappen\",\"seoTitle\":\"Stalen trappen op maat voor aannemers | FerroWorks\",\"seoDescription\":\"Stalen trappen en bordessen op maat, binnen en buiten. Inmeten, engineering, productie en montage door één partij uit Boskoop.\",\"title\":\"Stalen trappen op maat\",\"intro\":\"FerroWorks maakt stalen trappen en bordessen op maat, voor binnen en buiten, van inmeten tot montage. Op deze pagina lees je welke soorten stalen trappen er zijn, hoe een trap is opgebouwd, waar je op moet letten bij de maatvoering en wat de prijs bepaalt.\",\"body\":[\"##Wat is een stalen trap?\",\"Een stalen trap is een trap waarvan de dragende delen van staal zijn. Meestal zijn dat twee trapbomen, de schuine liggers aan weerszijden van de trap, waartussen of waarop de treden worden bevestigd. Bij sommige trappen draagt één middenboom de treden, wat een heel open en licht beeld geeft.\",\"Staal is sterk, waardoor een stalen trap grote afstanden kan overbruggen met slanke profielen. Daarnaast wordt de trap volledig in de werkplaats gemaakt en in één of enkele delen op de bouw geplaatst. Dat maakt een stalen trap snel te monteren en goed te combineren met beton, hout of glas.\",\"##Waar wordt een stalen trap toegepast?\",\"In woningen en appartementen worden stalen trappen gebruikt als hoofdtrap of als open trap in een vide. Door de slanke trapbomen en open treden blijft er veel licht en ruimte over. In de utiliteitsbouw, zoals kantoren, scholen en bedrijfspanden, is de stalen trap vaak de standaard, omdat hij robuust is en weinig onderhoud vraagt.\",\"Buiten worden stalen trappen veel toegepast als buitentrap naar een bovenwoning, als trap naar een dakterras of als vluchttrap langs de gevel. Ook in bedrijfshallen komen ze veel voor, bijvoorbeeld als trap naar een entresol of bordes.\",\"##Soorten stalen trappen\",\"De vorm van een trap hangt af van de ruimte en de hoogte die overbrugd moet worden. Een rechte steektrap loopt in één rechte lijn van beneden naar boven. Dat is de eenvoudigste en vaak voordeligste vorm, maar hij vraagt wel een lange vrije ruimte.\",\"Is die ruimte er niet, dan wordt vaak gekozen voor een kwartslagtrap. Die maakt onderweg een draai van negentig graden, met treden in de draai of met een klein bordes. Bij grotere hoogtes, zoals in een trappenhuis of bij een buitentrap langs een gevel, wordt een bordestrap gebruikt: twee of meer lopen met een tussenbordes waarop je even kunt rusten en draaien.\",\"Daarnaast verschillen trappen in de treden. Een trap met open treden heeft gezette stalen treden zonder stootbord, wat een lichte, moderne uitstraling geeft. Een trap met dichte treden heeft treden die worden gevuld met beton of afgedekt met hout. Die trappen voelen steviger aan en geven minder loopgeluid, wat in woningbouw vaak een voordeel is.\",[[\"Soort\",\"Kenmerk\",\"Veel gebruikt voor\"],[\"Rechte steektrap\",\"Eén rechte loop\",\"Woningen, kantoren, entresols\"],[\"Kwartslagtrap\",\"Draait 90 graden\",\"Krappe ruimtes, hoekoplossingen\"],[\"Bordestrap\",\"Meerdere lopen met tussenbordes\",\"Trappenhuizen, buitentrappen\"],[\"Open treden\",\"Gezette stalen treden\",\"Moderne interieurs, utiliteit\"],[\"Dichte treden\",\"Gevuld met beton of afgedekt met hout\",\"Woningbouw, minder loopgeluid\"],[\"Buiten- en vluchttrap\",\"Verzinkt, met roostertreden\",\"Gevels, dakterrassen, vluchtroutes\"]],\"##Hoe is een stalen trap opgebouwd?\",\"De trapbomen vormen de ruggengraat van de trap. Ze worden gemaakt van plaat of profielstaal en lopen schuin van de onderste naar de bovenste vloer. Aan de boven- en onderkant worden ze met ankers of een kopplaat bevestigd aan beton, staal of hout.\",\"Tussen of op de trapbomen komen de treden. Gezette treden worden van stalen plaat gezet tot een trede met opstaande randen. Ze kunnen open blijven of worden gevuld met beton of belegd met hout. Bij buitentrappen worden vaak roostertreden gebruikt, omdat die water doorlaten en stroef zijn.\",\"Bij een bordestrap komt halverwege een stalen bordes, dat op de trapbomen of op eigen kolommen rust. Tot slot krijgt de trap een leuning en, aan de open zijde, een balustrade. Die maken we in dezelfde stijl als de trap, zodat alles op elkaar aansluit.\",\"##Maatvoering: optrede, aantrede en hoofdhoogte\",\"Een trap loopt alleen prettig als de maten kloppen. De optrede is de hoogte van elke stap, de aantrede de diepte. Een veelgebruikte vuistregel is dat twee keer de optrede plus de aantrede tussen de 57 en 65 centimeter ligt. De precieze eisen staan in het Besluit bouwwerken leefomgeving (Bbl) en hangen af van de functie van het gebouw.\",\"De belangrijkste maat is de hoogte tussen de afgewerkte vloeren. Wordt de trap ingemeten voordat de vloerafwerking bekend is, dan kan de onderste of bovenste trede afwijken van de rest. Daarom meten we in als de vloerhoogtes vastliggen, of rekenen we met de afgewerkte hoogtes uit de tekening en bouwen we een stelmarge in.\",\"Ook de vrije hoofdhoogte boven de trap moet kloppen. Bij een sparing in de vloer of een balk boven de trap controleren we vooraf of je overal rechtop kunt lopen.\",\"##Afwerking en onderhoud\",\"Binnentrappen worden meestal gepoedercoat in een RAL-kleur. Dat geeft een egale, slijtvaste laag die makkelijk schoon te houden is. Voor een industriële uitstraling kan de trap ook blank gelakt worden.\",\"Buitentrappen worden thermisch verzinkt, zodat ze niet gaan roesten. Wil je ook buiten een kleur, dan wordt de trap na het verzinken gepoedercoat. Een stalen trap vraagt daarna weinig onderhoud: af en toe schoonmaken en beschadigingen in de coating op tijd herstellen.\",\"##Regels en certificering\",\"Voor trappen gelden eisen aan de optrede, de aantrede, de breedte, de hoofdhoogte en de leuning. Die staan in het Bbl en verschillen per functie, bijvoorbeeld een woning of een vluchtroute in een kantoor. Voor vluchttrappen gelden extra eisen aan de breedte en de bereikbaarheid.\",\"Een dragende stalen trap valt onder de Europese norm EN 1090 en moet een CE- markering hebben. FerroWorks is gecertificeerd volgens EN 1090 in uitvoeringsklasse EXC2.\",\"##Wat bepaalt de prijs van een stalen trap?\",\"De prijs van een stalen trap hangt vooral af van de vorm en de hoogte. Een rechte trap is eenvoudiger te maken dan een kwartslag- of bordestrap, en een trap over twee verdiepingen vraagt meer materiaal dan een trap naar een entresol.\",\"Daarnaast tellen de treden, de leuning en de afwerking mee. Open gezette treden zijn voordeliger dan dichte treden met beton of hout. Een eenvoudige leuning kost minder dan een balustrade met glas. Ook de bereikbaarheid voor montage en de bevestiging aan het gebouw spelen mee. Daarom maken we altijd een prijs per project, op basis van de tekeningen met vloerhoogtes.\",\"##Van inmeten tot montage\",\"Elk trapproject begint met inmeten, op het moment dat de vloerhoogtes vastliggen. Daarna maken we de werktekening en stemmen die af met de constructeur en de architect. De trap wordt in onze werkplaats in Boskoop gemaakt en gecontroleerd. Tot slot plaatsen we de trap zelf en sluiten we hem aan op de vloeren, zodat hij in één keer goed staat.\"],\"faqTitle\":\"Veelgestelde vragen over stalen trappen\",\"faqs\":[{\"q\":\"Wanneer kan een stalen trap worden ingemeten?\",\"a\":\"Als de vloeren liggen en de afgewerkte vloerhoogtes bekend zijn. Meet je te vroeg in, dan kan de onderste of bovenste trede afwijken.\"},{\"q\":\"Wat als de planning niet kan wachten op het inmeten?\",\"a\":\"Dan rekenen we met de vloerhoogtes uit de tekening en bouwen we een stelmarge in. Dat stemmen we vooraf met je af.\"},{\"q\":\"Welke optrede is comfortabel?\",\"a\":\"Een veelgebruikte vuistregel is dat twee keer de optrede plus de aantrede tussen de 57 en 65 centimeter ligt. De precieze eisen staan in het Bbl. Kan een stalen trap houten treden krijgen? Ja. We maken de stalen draagconstructie en bevestigen daar houten of andere treden op.\"},{\"q\":\"Kan een stalen trap ook buiten staan?\",\"a\":\"Ja. Voor buiten wordt de trap thermisch verzinkt, eventueel met een poedercoating erover.\"},{\"q\":\"Maken jullie ook de leuning en balustrade?\",\"a\":\"Ja. Trap, leuning en balustrade komen van ons, zodat ze qua maat en afwerking bij elkaar passen.\"},{\"q\":\"Wat kost een stalen trap?\",\"a\":\"Dat hangt af van de vorm, de hoogte, de treden, de leuning en de afwerking. Stuur ons de tekeningen met vloerhoogtes, dan maken we een prijs per project.\"}],\"area\":\"Vanuit onze werkplaats in Boskoop maken en monteren we stalen trappen in de hele Randstad, onder andere in Alphen aan den Rijn, Gouda, Leiden, Zoetermeer, Den Haag, Delft, Rotterdam, Schiedam, Utrecht en Amsterdam.\",\"alts\":[\"Stalen trap op maat gemaakt door FerroWorks\"],\"short\":\"Trappen\",\"sidebar\":\"Stalen trappen nodig?\",\"button\":\"Vraag een prijs aan\",\"links\":[[\"/blog/stalen-trap-inmeten\",\"Stalen trap inmeten: wanneer kan het en wat moet er klaar zijn?\"],[\"/diensten/hekwerken\",\"Stalen hekwerken en balustrades\"],[\"/projecten?category=Trappen\",\"Projecten · Trappen\"]],\"image\":\"/blog-images/stalen-trap-inmeten.webp\",\"imageAlt\":\"stalen trap in een nieuwbouwproject\",\"photo2\":\"/blog-images/stalen-balustrades-appartementen.webp\",\"photoAlt\":\"appartementengebouw met stalen balustrades\",\"status\":\"Gepubliceerd\"},{\"path\":\"/diensten/hekwerken\",\"seoTitle\":\"Stalen hekwerken en balustrades op maat | FerroWorks\",\"seoDescription\":\"Stalen hekwerken en balustrades voor balkons, trappen en galerijen. Op maat of met het FORM-systeem. Productie en montage vanuit Boskoop.\",\"title\":\"Stalen hekwerken en balustrades\",\"intro\":\"FerroWorks maakt stalen hekwerken en balustrades voor balkons, trappen, galerijen en dakterrassen, van tekening tot montage. Op deze pagina lees je wat het verschil is tussen een hekwerk en een balustrade, welke vullingen en bevestigingen er zijn, waar de regels op letten en wat de prijs bepaalt.\",\"body\":[\"##Wat is een stalen balustrade of hekwerk?\",\"Een balustrade is een hekwerk dat mensen beschermt tegen vallen, op plekken waar een hoogteverschil is. Denk aan de rand van een balkon, een galerij, een vide of de open zijde van een trap. Een hekwerk is een breder begrip: dat kan ook een afscheiding zijn tussen twee terrassen of rond een dakterras, zonder dat er direct valgevaar is.\",\"Een stalen balustrade bestaat uit staanders, een leuning of bovenregel en een vulling daartussen. De staanders worden bevestigd aan de vloer of de rand van het balkon en dragen de krachten af die ontstaan als iemand tegen de balustrade leunt of duwt. Staal is daar heel geschikt voor: het is sterk, kan slank blijven en is in elke vorm te maken.\",\"##Waar worden stalen balustrades toegepast?\",\"De meeste stalen balustrades komen op balkons en galerijen van woongebouwen. Bij een appartementencomplex gaat het vaak om tientallen gelijke balustrades, waarbij een vaste uitvoering en een voorspelbare prijs belangrijk zijn. Daarnaast worden stalen balustrades veel gebruikt langs trappen en vides, waar ze tegelijk als trapleuning dienen.\",\"Op dakterrassen en platte daken worden stalen hekwerken gebruikt als valbeveiliging en als afscheiding. In de utiliteitsbouw en bedrijfshallen komen ze voor langs entresols, bordessen en loopbruggen.\",\"##Soorten vulling\",\"De vulling bepaalt voor een groot deel hoe een balustrade eruitziet en hoe veilig hij is. Verticale spijlen zijn de klassieke keuze. Ze zijn moeilijk te beklimmen, laten licht en zicht door en passen bij bijna elke gevel. Daarom worden ze veel toegepast in de woningbouw, waar kinderen kunnen spelen.\",\"Een vulling van vlakke of geperforeerde plaat geeft meer privacy en een strak, gesloten aanzicht. Met perforaties of uitgesneden patronen blijft er toch wat licht en zicht door de balustrade. Glas wordt gekozen als het zicht vrij moet blijven, bijvoorbeeld bij een balkon met uitzicht. Het glas wordt dan gevat in een stalen of RVS-profiel.\",\"Voor bedrijfspanden en dakterrassen wordt soms gekozen voor staafmatten of gaas. Die zijn licht en voordelig, maar hebben een meer functionele uitstraling.\",\"##Bevestiging van een balustrade\",\"Een balustrade kan op twee manieren worden bevestigd. Bij een bovenbevestiging staan de staanders op de vloer van het balkon of de galerij. Dat is eenvoudig te monteren, maar de staanders nemen wat ruimte in en de bevestiging ligt in het waterpad. Bij een zijbevestiging worden de staanders tegen de kopse kant van de vloer of de randligger gezet. Het balkon houdt dan zijn volle breedte en de bevestiging blijft uit het water.\",\"Welke bevestiging mogelijk is, hangt af van de ondergrond. Beton, staal en hout vragen elk een eigen soort anker. Daarom tekenen we de bevestiging vooraf uit en stemmen we die af met de constructeur.\",\"##Maatwerk of het FORM-hekwerksysteem\",\"FerroWorks maakt balustrades volledig op maat, maar heeft ook een eigen hekwerksysteem: FORM. Bij maatwerk zijn de vorm, de vulling en de details vrij te kiezen. Dat past bij bijzondere architectuur en renovatie, waar elke situatie anders is.\",\"Het FORM-systeem werkt met vaste uitvoeringen en onderdelen. Daardoor zijn de prijs en de levertijd voorspelbaarder, vooral bij grotere aantallen gelijke balkons. Dat maakt FORM geschikt voor nieuwbouwprojecten met veel herhaling.\",[[\"\",\"Maatwerk\",\"FORM-hekwerksysteem\"],[\"Vorm en vulling\",\"Vrij te kiezen\",\"Vaste uitvoeringen\"],[\"Prijs\",\"Per project berekend\",\"Voorspelbaar, ook bij grote aantallen\"],[\"Levertijd\",\"Afhankelijk van het ontwerp\",\"Korter door vaste onderdelen\"],[\"Past bij\",\"Bijzondere architectuur, renovatie\",\"Nieuwbouw met herhaling\"]],\"##Afwerking en onderhoud\",\"Balustrades die buiten komen, worden thermisch verzinkt. Daarmee is het staal beschermd tegen roest. Wil je de balustrade in de kleur van de kozijnen of de gevel, dan wordt hij na het verzinken gepoedercoat in een RAL-kleur. Binnen kan een balustrade direct gepoedercoat worden.\",\"Een stalen balustrade vraagt weinig onderhoud. Maak hem af en toe schoon, controleer de bevestigingen en laat beschadigingen in de coating op tijd herstellen.\",\"##Regels voor balustrades\",\"Voor balustrades gelden eisen uit het Besluit bouwwerken leefomgeving (Bbl). Die gaan over de hoogte, de sterkte en de vorm van de vulling, zoals de maximale grootte van openingen en het voorkomen van opstapmogelijkheden waardoor kinderen erover kunnen klimmen. De precieze eisen hangen af van de functie van het gebouw en de valhoogte.\",\"We stemmen de uitvoering altijd af op de bouwtekeningen en de constructeur. Zo weet je zeker dat de balustrade aan de regels voldoet voordat hij wordt gemaakt.\",\"##Wat bepaalt de prijs van een stalen balustrade?\",\"Een prijs per strekkende meter zegt bij balustrades weinig. Het aantal hoeken, eindstukken en aansluitingen bepaalt de prijs vaak meer dan de lengte. Een rechte balustrade van tien meter is eenvoudiger dan tien meter met vier hoeken en twee aansluitingen op een gevel.\",\"Daarnaast tellen de vulling, de bevestiging en de afwerking mee. Spijlen zijn voordeliger dan glas, en alleen verzinken is voordeliger dan verzinken en poedercoaten. Bij grote aantallen gelijke balustrades daalt de prijs per stuk, zeker met het FORM-systeem.\",\"##Van inmeten tot montage\",\"We meten de situatie op de bouw in en maken een werktekening met de maten, de bevestiging en de afwerking. Na jouw goedkeuring maken we de balustrades in onze werkplaats in Boskoop en laten we ze verzinken en eventueel coaten. Tot slot monteren we ze zelf, zodat de aansluiting op vloeren, trappen en gevels klopt.\"],\"faqTitle\":\"Veelgestelde vragen over stalen balustrades\",\"faqs\":[{\"q\":\"Wat is het verschil tussen een balustrade en een hekwerk?\",\"a\":\"Een balustrade beschermt tegen vallen bij een hoogteverschil. Een hekwerk is breder: dat kan ook een afscheiding zijn zonder valgevaar.\"},{\"q\":\"Hoe hoog moet een balustrade zijn?\",\"a\":\"Dat staat in het Bbl en hangt af van de functie van het gebouw en de valhoogte. We stemmen de hoogte altijd af met de constructeur en de bouwtekeningen.\"},{\"q\":\"Welke vulling is het meest geschikt voor woningen?\",\"a\":\"Verticale spijlen zijn het veiligst voor kinderen, omdat ze lastig te beklimmen zijn. Plaat en glas kunnen ook, mits er geen opstapmogelijkheden in zitten. Waarom verschilt de prijs per meter zo veel? Hoeken, bevestiging, vulling en afwerking bepalen de prijs meer dan de lengte. Daarom rekenen we per project.\"},{\"q\":\"Wat is het FORM-hekwerksysteem?\",\"a\":\"Een eigen FerroWorks-systeem voor hekwerken en balustrades met vaste uitvoeringen. Daardoor zijn prijs en levertijd voorspelbaarder dan bij volledig maatwerk.\"},{\"q\":\"Kan een balustrade in de kleur van de gevel?\",\"a\":\"Ja. Na het verzinken wordt de balustrade gepoedercoat in elke gewenste RAL-kleur.\"},{\"q\":\"Maken jullie ook het balkon en de trap erbij?\",\"a\":\"Ja. Omdat balkon, trap en hekwerk van ons komen, sluiten ze zonder gedoe op elkaar aan.\"}],\"area\":\"Vanuit onze werkplaats in Boskoop leveren en monteren we balustrades en hekwerken in de hele Randstad, onder andere in Alphen aan den Rijn, Gouda, Leiden, Zoetermeer, Den Haag, Delft, Rotterdam, Schiedam, Utrecht en Amsterdam.\",\"alts\":[\"Stalen balustrade gemaakt door FerroWorks\"],\"short\":\"Hekwerken\",\"sidebar\":\"Hekwerk of balustrade nodig?\",\"button\":\"Vraag een prijs aan\",\"links\":[[\"/blog/stalen-balustrades-appartementen\",\"Stalen balustrades voor appartementen: wat heeft de staalbouwer nodig voor een prijs?\"],[\"/diensten/balkons\",\"Stalen balkons op maat\"],[\"/diensten/trappen\",\"Stalen trappen op maat\"]],\"image\":\"/blog-images/stalen-balustrades-appartementen.webp\",\"imageAlt\":\"appartementengebouw met stalen balustrades\",\"photo2\":\"/blog-images/rvs-304-of-316.webp\",\"photoAlt\":\"RVS-balustrade buiten, dichtbij\",\"status\":\"Gepubliceerd\"},{\"path\":\"/diensten/staalconstructies\",\"seoTitle\":\"Staalconstructies EN 1090 EXC2 voor aannemers | FerroWorks\",\"seoDescription\":\"Staalconstructies voor nieuwbouw en verbouw: kolommen, liggers, overkappingen en hulpstaal. EN 1090 EXC2 gecertificeerd. Van tekening tot montage.\",\"title\":\"Staalconstructies voor bouw en verbouw\",\"intro\":\"FerroWorks levert staalconstructies voor nieuwbouw en verbouw, van een enkele ligger tot de complete draagconstructie, inclusief het kleine hulpstaal. Op deze pagina lees je waaruit een staalconstructie bestaat, welke staalsoorten en profielen er zijn, wat EN 1090 betekent en wat de prijs bepaalt.\",\"body\":[\"##Wat is een staalconstructie?\",\"Een staalconstructie is het stalen skelet dat een gebouw of een deel daarvan draagt. Het bestaat uit kolommen, liggers en verbindingen die samen het gewicht van vloeren, daken en gebruik naar de fundering brengen. Dat kan een complete draagconstructie van een hal of uitbreiding zijn, maar ook een enkele stalen ligger die bij een verbouwing een dragende muur vervangt.\",\"Staal wordt in de bouw veel gebruikt omdat het een hoge sterkte heeft bij een relatief laag gewicht. Daardoor kunnen grote overspanningen worden gemaakt met slanke profielen. De onderdelen worden in de werkplaats op maat gemaakt en op de bouw alleen nog gemonteerd, wat snel gaat en weinig afhankelijk is van het weer.\",\"##Waar worden staalconstructies toegepast?\",\"Bij nieuwbouw vormen staalconstructies vaak de draagconstructie van bedrijfshallen, kantoren, scholen en uitbreidingen. Ook in woningbouw wordt staal veel toegepast, bijvoorbeeld voor een dakopbouw, een grote glazen pui of een open ruimte zonder tussenmuren.\",\"Bij verbouw en renovatie gaat het vaak om kleinere ingrepen met grote gevolgen. Denk aan een stalen ligger of raveelconstructie om een dragende muur weg te halen, een sparing in een vloer voor een trap, of een stalen frame om een gevel te ondersteunen. Daarnaast maken we overkappingen, luifels, entresols en bordessen.\",\"##Waaruit bestaat een staalconstructie?\",\"De kolommen zijn de verticale dragers die het gewicht naar beneden brengen. Ze staan met een voetplaat op de fundering of op een onderliggende constructie en worden met ankers vastgezet. De liggers zijn de horizontale dragers die vloeren en daken dragen en hun gewicht naar de kolommen brengen. Bij hallen en grote daken worden vaak spanten gebruikt: samengestelde liggers of portalen die een grote overspanning maken.\",\"De onderdelen worden met elkaar verbonden door middel van verbindingen. Die kunnen gelast of gebout zijn. In de werkplaats wordt vooral gelast, omdat dat sterk en nauwkeurig is. Op de bouw wordt vooral gebout, omdat dat snel en controleerbaar is. Om de constructie stabiel te maken tegen wind en scheefstand, worden er windverbanden of stijve verbindingen toegepast.\",\"Tot slot is er het hulpstaal: hoeklijnen, lateien, randprofielen, ankers en bevestigingsmateriaal. Het is klein werk, maar zonder hulpstaal kan de rest van de bouw niet verder. Juist daar gaat het in projecten vaak mis, en daarom nemen wij het altijd mee.\",\"##Staalsoorten en profielen\",\"In de bouw worden vooral de staalsoorten S235 en S355 gebruikt. Het getal geeft de minimale vloeigrens aan in megapascal: S355 is dus sterker dan S235. Met S355 kan vaak een lichter profiel worden gebruikt, wat gewicht en soms kosten bespaart. Welke staalsoort nodig is, bepaalt de constructeur.\",\"De vorm van het staal heet het profiel. Elk profiel heeft zijn eigen sterke punten, afhankelijk van de belasting en de plek in de constructie.\",[[\"Profiel\",\"Vorm\",\"Veel gebruikt voor\"],[\"HEA / HEB\",\"Brede H-vorm\",\"Kolommen en zwaar belaste liggers\"],[\"IPE\",\"Smalle I-vorm\",\"Liggers met een grote overspanning\"],[\"UNP / UPE\",\"U-vorm\",\"Randliggers, raveelconstructies\"],[\"Koker (vierkant of rechthoekig)\",\"Gesloten buis\",\"Kolommen, zichtwerk, frames\"],[\"Hoeklijn\",\"L-vorm\",\"Hulpstaal, lateien, randen\"]],\"##Conservering en brandwerendheid\",\"Staal dat binnen in een droge ruimte blijft, heeft vaak weinig of geen conservering nodig, of alleen een grondlaag. Staal dat buiten komt of in een vochtige omgeving, wordt thermisch verzinkt. Voor een kleur wordt het daarna gepoedercoat of geschilderd, een zogenoemd duplexsysteem.\",\"In sommige gebouwen moet een staalconstructie bij brand een bepaalde tijd blijven staan. Dat heet brandwerendheid. Dit kan worden bereikt met een brandwerende coating, met bekleding of door het profiel zwaarder te maken. Welke eis geldt, volgt uit het Bbl en het brandveiligheidsconcept van het gebouw. Wij stemmen dat vooraf af, zodat de conservering in één keer goed is.\",\"##EN 1090 en uitvoeringsklassen\",\"Een dragende staalconstructie mag in Europa alleen worden geleverd als hij gemaakt is volgens de norm EN 1090 en een CE-markering heeft. De norm stelt eisen aan het hele productieproces: de materialen, het lassen, de controles en de vastlegging.\",\"EN 1090 kent vier uitvoeringsklassen, van EXC1 tot EXC4. Hoe hoger de klasse, hoe zwaarder de eisen. EXC2 is de klasse voor de meeste gebouwen, zoals woningen, kantoren, scholen en bedrijfshallen. FerroWorks is gecertificeerd volgens EN 1090 in uitvoeringsklasse EXC2. Bij elke constructie leveren we de werktekeningen, de materiaalcertificaten en het EN 1090-dossier mee.\",\"##Wat bepaalt de prijs van een staalconstructie?\",\"De prijs van een staalconstructie wordt voor een deel bepaald door het gewicht, omdat het materiaal per kilo wordt ingekocht. Maar het gewicht is lang niet alles. Het aantal verbindingen en de complexiteit van de details bepalen hoeveel werk er in de werkplaats nodig is. Een constructie met veel verschillende knopen kost meer uren dan een eenvoudige constructie van hetzelfde gewicht.\",\"Daarnaast tellen de conservering en de montage zwaar mee. Verzinken, coaten of brandwerend schilderen zijn aparte stappen met eigen kosten. Bij de montage spelen de bereikbaarheid, de hijsmiddelen en de volgorde op de bouw een rol. Daarom maken we altijd een prijs per project, op basis van de tekeningen en de berekening.\",\"##Van tekening tot montage\",\"We beginnen met het meekijken naar de constructie en de details. Zo signaleren we vroeg wat in de uitvoering lastig wordt. Daarna maken we de werktekeningen en stemmen die af met de constructeur. De onderdelen worden in onze werkplaats in Boskoop gemaakt, gecontroleerd en vastgelegd volgens EN 1090. Tot slot monteren we de constructie zelf en leveren we de onderdelen in de volgorde waarin de bouw ze nodig heeft, inclusief het hulpstaal.\"],\"faqTitle\":\"Veelgestelde vragen over staalconstructies\",\"faqs\":[{\"q\":\"Wat betekent EN 1090 EXC2?\",\"a\":\"EN 1090 is de Europese norm voor het maken van staalconstructies. EXC2 is de uitvoeringsklasse voor de meeste gebouwen. Met dit certificaat mogen we CE-markering op onze constructies zetten.\"},{\"q\":\"Wanneer moet een staalconstructie een CE-markering hebben?\",\"a\":\"Dragende staalconstructies die in een gebouw worden toegepast, moeten volgens EN 1090 gemaakt en CE-gemarkeerd zijn.\"},{\"q\":\"Wat is het verschil tussen S235 en S355?\",\"a\":\"S355 is sterker dan S235. De constructeur bepaalt welke staalsoort nodig is; vaak kan met S355 een lichter profiel worden gebruikt.\"},{\"q\":\"Maken jullie ook de berekening?\",\"a\":\"De constructieve berekening komt van de constructeur van het project. Wij maken de werktekeningen en stemmen de details met hem af.\"},{\"q\":\"Leveren jullie ook kleine stukken staal?\",\"a\":\"Ja. Juist het hulpstaal en de kleine onderdelen nemen we mee, zodat je niet voor elk stuk een andere leverancier nodig hebt.\"},{\"q\":\"Monteren jullie de constructie zelf?\",\"a\":\"Ja. We monteren zelf, zodat één partij verantwoordelijk is van tekening tot plaatsing.\"},{\"q\":\"Wat kost een staalconstructie?\",\"a\":\"Dat hangt af van het gewicht, het aantal verbindingen, de conservering en de montage. Stuur ons de tekeningen en berekening, dan maken we een prijs per project.\"}],\"area\":\"Vanuit onze werkplaats in Boskoop leveren en monteren we staalconstructies in de hele Randstad, onder andere in Alphen aan den Rijn, Gouda, Leiden, Zoetermeer, Den Haag, Delft, Rotterdam, Schiedam, Utrecht, Almere en Amsterdam.\",\"alts\":[\"Staalconstructie geleverd en gemonteerd door FerroWorks\"],\"short\":\"Staalconstructies\",\"sidebar\":\"Staalconstructie nodig?\",\"button\":\"Vraag een prijs aan\",\"links\":[[\"/blog/verzinken-of-rvs\",\"Verzinken of RVS? Kijk verder dan de kiloprijs\"],[\"/kwaliteit\",\"Kwaliteit\"],[\"/projecten?category=Staalconstructies\",\"Projecten · Staalconstructies\"]],\"image\":\"/blog-images/lassen-op-locatie.webp\",\"imageAlt\":\"lasser aan het werk op de bouw, met afscherming\",\"photo2\":\"/blog-images/prijs-rvs-laswerk.webp\",\"photoAlt\":\"RVS-onderdelen en een tekening op een werkbank\",\"status\":\"Gepubliceerd\"},{\"path\":\"/sectoren/industrie\",\"seoTitle\":\"TIG-laswerk RVS en aluminium, machineframes | FerroWorks\",\"seoDescription\":\"TIG-laswerk in RVS, aluminium en staal. Machineframes, seriewerk en reparaties voor de industrie. Op tekening of STEP-bestand, vanuit Boskoop.\",\"title\":\"Metaalwerk voor de industrie\",\"intro\":\"FerroWorks maakt RVS-, aluminium- en staalwerk voor machinebouwers, installateurs en productiebedrijven: los laswerk, machineframes, seriewerk en reparaties. Op deze pagina lees je wat je bij ons kunt laten maken, welk materiaal en welke afwerking bij je werk past, wat je aanlevert en wat de prijs bepaalt.\",\"body\":[\"##Wat kun je bij ons laten maken?\",\"Veel bedrijven hebben af en toe laswerk nodig dat ze niet zelf kunnen of willen doen. Denk aan een RVS-onderdeel voor een machine, een aluminium kap of frame, een beugel die precies moet passen of een kleine serie van hetzelfde onderdeel. Dat maken wij op tekening of op basis van een STEP-bestand, in RVS, aluminium of staal.\",\"RVS en aluminium lassen we met TIG. Dat geeft een strakke, schone las die weinig nabewerking nodig heeft, en het is geschikt voor dun materiaal en zichtwerk. Voor dikker staal en constructiewerk gebruiken we MIG/MAG, omdat dat sneller en dus voordeliger is. Per onderdeel kiezen we het proces dat past.\",\"##Machineframes en onderstellen\",\"We bouwen complete machineframes en onderstellen voor machines, transportbanden en installaties. Bij een frame draait alles om maatvoering en haaksheid, want daar moet later een machine precies op passen. Die controleren we tijdens het lassen, niet pas achteraf. Zo komt het frame op maat bij je aan en hoeft er op locatie niets meer te worden gericht of aangepast.\",\"##Seriewerk en prototypes\",\"Voor terugkerende onderdelen maken we seriewerk. We maken dan een vaste opzet met mallen, zodat elk stuk precies hetzelfde wordt. Daardoor blijven de prijs en de levertijd voorspelbaar, ook bij herhaalorders. Vaak beginnen we met een prototype. Jij test het, wij verwerken je feedback, en daarna zetten we het om naar een serie.\",\"##Reparaties en aanpassingen\",\"We doen ook reparaties: een gescheurd frame, een versleten onderdeel of een aanpassing aan een bestaande constructie. Afhankelijk van de klus doen we dat in onze werkplaats of bij jou op locatie, zodat je productie zo kort mogelijk stilstaat.\",\"##RVS, aluminium of staal?\",\"De keuze hangt af van de plek, het gebruik en het budget. Staal is het voordeligst en sterk, maar moet worden beschermd tegen roest. RVS heeft geen coating nodig en is makkelijk schoon te houden, en daarom de standaard in de voedingsmiddelenindustrie en bij vochtige omgevingen. Aluminium kies je als gewicht telt.\",[[\"Materiaal\",\"Kies je als\",\"Afwerking\"],[\"Staal\",\"het onderdeel sterk en voordelig moet zijn\",\"verzinkt, gepoedercoat of gegrond\"],[\"RVS 304\",\"het binnen of in een droge omgeving komt\",\"geborsteld, geslepen of gebeitst\"],[\"RVS 316\",\"er zout, chloor of agressieve reinigingsmiddelen bij komen\",\"geborsteld, geslepen of gebeitst\"],[\"Aluminium\",\"het licht moet zijn\",\"blank, geanodiseerd of gepoedercoat\"]],\"Twijfel je tussen 304 en 316, lees dan onze blog over RVS 304 of 316.\",\"##Leg de afwerking vooraf vast\",\"Bij RVS en aluminium gaan de meeste misverstanden over de afwerking. Een las kan zichtbaar blijven als strakke rups, hij kan worden schoongemaakt, of hij kan helemaal worden weggeslepen en geborsteld. Dat laatste kost veel meer tijd. Geef daarom per onderdeel aan welke lassen in het zicht komen en hoe die eruit moeten zien. Een foto van een voorbeeld werkt het best. RVS kan na het lassen worden gebeitst en gepassiveerd. Dat spreken we per opdracht af. Bij RVS dat buiten, in een vochtige omgeving of in de voedingsmiddelenindustrie komt, adviseren we het altijd, omdat het anders langs de lassen kan gaan verkleuren. Voor RVS gebruiken we apart gereedschap, zodat er geen staaldeeltjes op komen die later roestvlekken geven.\",\"##Wat lever je aan?\",\"Voor een goede prijs hebben we een tekening nodig, als pdf of dwg, of een 3D-model als STEP-bestand. Vermeld daarbij het materiaal, de aantallen, de gewenste afwerking en de gewenste levertijd. Heb je nog geen uitgewerkte tekening, dan kijken we mee naar de maakbaarheid. Een kleine aanpassing in het ontwerp kan het werkstuk vaak een stuk eenvoudiger en goedkoper maken.\",\"##Wat bepaalt de prijs?\",\"De prijs van laswerk wordt vooral bepaald door de tijd die erin gaat. Het aantal en de lengte van de lasnaden, het aantal zichtlassen en de afwerking tellen zwaarder mee dan het materiaal zelf. Een las die strak wordt weggeslepen kost meer tijd dan een las die niet zichtbaar blijft.\",\"Daarnaast spelen het materiaal en de aantallen mee. RVS en aluminium zijn duurder dan staal. Bij series daalt de prijs per stuk, omdat de opzet en de mallen maar één keer nodig zijn. Beitsen, passiveren of coaten komen er als aparte stap bij.\",\"##Zo werken we\",\"Je stuurt je tekening of STEP-bestand. Wij kijken mee naar de maakbaarheid en sturen een prijs. Bij nieuwe onderdelen maken we eerst een prototype. Daarna maken we het werk in onze werkplaats in Boskoop, controleren we de maten en leveren we het klaar voor gebruik, of monteren we het bij jou op locatie.\"],\"faqTitle\":\"Veelgestelde vragen over laswerk voor de industrie\",\"faqs\":[{\"q\":\"Welke materialen lassen jullie?\",\"a\":\"RVS (onder andere 304 en 316), aluminium en staal. Per onderdeel kiezen we het passende lasproces. Wanneer kies je RVS 316 in plaats van 304? Als er zout, chloor of agressieve reinigingsmiddelen bij komen, bijvoorbeeld in de voedingsmiddelenindustrie of aan de kust. Anders is 304 meestal genoeg.\"},{\"q\":\"Wordt RVS na het lassen gebeitst en gepassiveerd?\",\"a\":\"Dat spreken we per opdracht af. Bij RVS dat buiten of in een vochtige omgeving komt, adviseren we het altijd.\"},{\"q\":\"Wat moeten we aanleveren?\",\"a\":\"Een tekening (pdf of dwg) of een STEP-bestand, met materiaal, aantallen, gewenste afwerking en levertijd.\"},{\"q\":\"Kunnen jullie ook seriewerk en prototypes maken?\",\"a\":\"Ja. We maken een eerste exemplaar, verwerken jouw feedback en zetten het daarna om naar seriewerk met mallen.\"},{\"q\":\"Doen jullie ook reparaties op locatie?\",\"a\":\"Ja, in de werkplaats of bij jou op locatie, afhankelijk van de klus.\"},{\"q\":\"Wat kost laswerk?\",\"a\":\"Dat hangt vooral af van de tijd: het aantal lasnaden, de zichtlassen en de afwerking. Stuur je tekening, dan krijg je een prijs.\"}],\"area\":\"Vanuit onze werkplaats in Boskoop werken we voor bedrijven in heel Zuid-Holland en de rest van de Randstad, onder andere in Alphen aan den Rijn, Gouda, Leiden, Zoetermeer, Den Haag, Delft, Rotterdam en Utrecht.\",\"alts\":[\"TIG-laswerk aan RVS bij FerroWorks\"],\"short\":\"Industrie\",\"sidebar\":\"Laswerk nodig?\",\"button\":\"Stuur je tekening\",\"links\":[[\"/blog/verzinken-of-rvs\",\"Verzinken of RVS? Kijk verder dan de kiloprijs\"],[\"/blog/tig-laswerk-uitbesteden\",\"RVS- of aluminium laswerk uitbesteden: zo krijg je wat je verwacht\"],[\"/blog/rvs-304-of-316\",\"RVS 304 of 316: welke zet je in je bestek of offerte?\"],[\"/blog/prijs-rvs-laswerk\",\"Wat bepaalt de prijs van RVS-laswerk?\"],[\"/projecten?category=Industrie\",\"Projecten · Industrie\"]],\"image\":\"/blog-images/tig-laswerk-uitbesteden.webp\",\"imageAlt\":\"strakke TIG-las op een RVS-leuning, dichtbij\",\"photo2\":\"/blog-images/prijs-rvs-laswerk.webp\",\"photoAlt\":\"RVS-onderdelen en een tekening op een werkbank\",\"status\":\"Gepubliceerd\"},{\"path\":\"/sectoren/scheepsbouw\",\"seoTitle\":\"Aluminium en RVS voor jacht- en scheepsbouw | FerroWorks\",\"seoDescription\":\"Aluminium decking, railingwerk en storage-uitrusting voor jacht- en scheepswerven. Zeewaterbestendig maatwerk in aluminium en RVS uit Boskoop.\",\"title\":\"Metaalwerk voor jacht- en scheepsbouw\",\"intro\":\"FerroWorks maakt aluminium en RVS maatwerk voor jacht- en scheepswerven: aluminium decking, railingwerk en storage-uitrusting. Op deze pagina lees je wat je bij ons kunt laten maken, waarom ervaring in de jachtbouw telt, wat je aanlevert en wat de prijs bepaalt.\",\"body\":[\"##Metaalwerk voor de jacht- en scheepsbouw\",\"Aan boord van een jacht of schip zit veel meer metaalwerk dan je op het eerste gezicht ziet. Naast de romp en de opbouw gaat het om dekdelen en platforms, relingen en steunen, frames en rekken voor opslag, beugels, luiken en bevestigingen. Al die onderdelen moeten licht zijn, bestand tegen zout water en precies passen in een schip waar geen enkele hoek recht is.\",\"##Waarom ervaring in de jachtbouw telt\",\"Werk aan boord is anders dan werk in de bouw. De ruimtes zijn krap, er is weinig recht, en alles moet passen tussen het werk van andere partijen. De eisen aan afwerking zijn hoog, ook op plekken die je pas ziet als een luik opengaat. En elke werf werkt met eigen voorschriften voor materiaal, bevestigingen en documentatie.\",\"Onze manier van werken komt uit de luxe jachtbouw, waar elke millimeter en elke las telt. We weten welke vragen we vooraf moeten stellen, zodat er aan boord niets hoeft te worden aangepast. Daar wordt het namelijk duur.\",\"##Aluminium decking\",\"Aluminium decking zijn de dekdelen, platforms en loopvlakken van een jacht of schip. Aluminium is daarvoor heel geschikt, omdat het licht en sterk is en niet roest. Elke kilo die aan boord wordt bespaard, komt ten goede aan het vaargedrag en het verbruik. Afhankelijk van de plek krijgt het decking een antislip-oppervlak of een coating, of wordt het later belegd met teak of een kunststof dekbedekking. Wij maken de onderconstructie op maat, zodat de dekbedekking er strak op past.\",\"##Railingwerk\",\"Railingwerk omvat de relingen, steunen, leuningen en handgrepen aan dek. Die moeten sterk genoeg zijn om iemand op te vangen, en tegelijk strak en mooi afgewerkt, omdat ze zo zichtbaar zijn. Railingwerk maken we meestal in RVS 316, omdat dat bestand is tegen zout water. Soms kiezen we aluminium om gewicht te besparen. De lassen worden strak geslepen en het RVS wordt geborsteld, gepolijst of gebeitst, zodat het na jaren nog mooi is.\",\"##Storage-uitrusting\",\"Aan boord is ruimte schaars, en alles moet vastzitten als het schip beweegt. Storage- uitrusting zijn de frames, rekken, beugels en bevestigingen waarmee spullen veilig worden opgeborgen: van rekken voor fenders en lijnen tot frames voor tenders, duikflessen of technische installaties. We maken dit meestal van aluminium profielen, zodat het licht blijft, en precies afgestemd op de ruimte waar het in moet passen.\",[[\"Toepassing\",\"Materiaal\",\"Afwerking\"],[\"Decking en platforms\",\"zeewaterbestendig aluminium\",\"blank, gestraald of gecoat\"],[\"Railingwerk\",\"RVS 316 of aluminium\",\"geborsteld, gepolijst of gebeitst\"],[\"Storage en frames\",\"aluminium profielen\",\"blank of gepoedercoat\"]],\"De werf of de constructeur legt de exacte materiaalsoort vast. Wij werken volgens die specificatie.\",\"##Aluminium en RVS samen\",\"Aan boord komen aluminium en RVS vaak samen, bijvoorbeeld bij een RVS railing op een aluminium voet. Raken die metalen elkaar in zout water, dan gaat het aluminium corroderen. Dat heet galvanische corrosie en is na een paar seizoenen al te zien. Wij isoleren de metalen daarom van elkaar met kunststof tussenlagen, ringen en de juiste bevestigers. Dat nemen we al mee in het ontwerp, niet pas bij de montage.\",\"##Wat lever je aan?\",\"Stuur de tekeningen of STEP-bestanden van de werf, met de plek aan boord. Voeg de specificatie van de werf toe: materiaal, afwerking, bevestigingen en welke documentatie er bij oplevering nodig is. Gelden er eisen van een klassebureau, geef dat dan vooraf aan. Is de situatie aan boord nog niet goed bekend, bijvoorbeeld bij een refit, dan meten we aan boord in.\",\"##Wat bepaalt de prijs?\",\"De prijs hangt vooral af van de hoeveelheid werk en de afwerking. Zichtwerk dat strak geslepen en gepolijst moet worden, kost meer tijd dan een onderdeel dat later wordt weggewerkt. Daarnaast spelen het materiaal, de complexiteit van de vorm en de aantallen mee. Het monteren aan boord is een aparte post, omdat dat afhangt van de bereikbaarheid en de planning van de werf.\",\"##Van tekening tot oplevering\",\"We werken vanaf de tekeningen of STEP-bestanden van de werf, of we meten aan boord in. Daarna maken we de werktekeningen en stemmen de details af met de werf. Alles wordt in onze werkplaats in Boskoop gemaakt en afgewerkt tot het zichtwerk is. We stemmen de planning af op de bouwfases van de werf, zodat de onderdelen op het juiste moment klaarliggen. Tot slot leveren we ze klaar voor montage, of monteren we ze zelf aan boord als de werf dat wil.\"],\"faqTitle\":\"Veelgestelde vragen over metaalwerk voor de scheepsbouw\",\"faqs\":[{\"q\":\"Welke materialen gebruiken jullie aan boord?\",\"a\":\"Zeewaterbestendig aluminium en RVS 316. De keuze hangt af van de plek aan boord, het gewicht en de gewenste afwerking. De werf legt de exacte soort vast.\"},{\"q\":\"Waarom RVS 316 en geen 304 aan boord?\",\"a\":\"RVS 316 is veel beter bestand tegen zout water. RVS 304 krijgt aan boord al snel bruine vlekken.\"},{\"q\":\"Kunnen aluminium en RVS samen worden gebruikt?\",\"a\":\"Ja, mits ze goed van elkaar worden geïsoleerd. Anders gaat het aluminium corroderen. Daar houden we in het ontwerp rekening mee.\"},{\"q\":\"Kunnen jullie aan boord inmeten?\",\"a\":\"Ja. Bij een refit of als de situatie niet goed bekend is, meten we aan boord in voordat we gaan maken.\"},{\"q\":\"Monteren jullie ook aan boord?\",\"a\":\"Ja, als de werf dat wil. We kunnen ook alleen leveren, klaar voor montage door de werf.\"},{\"q\":\"Kunnen jullie werken volgens de tekeningen van de werf?\",\"a\":\"Ja. We werken vanaf de tekeningen of STEP-bestanden van de werf en stemmen details vooraf af.\"}],\"area\":\"Vanuit onze werkplaats in Boskoop leveren we aan werven in heel Nederland, met de nadruk op Zuid-Holland en de werven langs de rivieren en de kust.\",\"alts\":[\"Aluminium railingwerk voor de jachtbouw door FerroWorks\"],\"short\":\"Scheepsbouw\",\"sidebar\":\"Metaalwerk voor aan boord nodig?\",\"button\":\"Stuur je tekening\",\"links\":[[\"/blog/aluminium-maatwerk-jachtbouw\",\"Aluminium en RVS maatwerk voor de jachtbouw uitbesteden: waar let je op?\"],[\"/sectoren/industrie\",\"Metaalwerk voor de industrie\"],[\"/projecten?category=Scheepsbouw\",\"Projecten · Scheepsbouw\"]],\"image\":\"/blog-images/aluminium-maatwerk-jachtbouw.webp\",\"imageAlt\":\"aluminium onderdeel voor een jacht, in de werkplaats\",\"photo2\":\"/blog-images/tig-laswerk-uitbesteden.webp\",\"photoAlt\":\"strakke TIG-las op een RVS-leuning, dichtbij\",\"status\":\"Gepubliceerd\"}]");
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
	const [width, setWidth] = useState(0);
	const [canvas, setCanvas] = useState(null);
	useEffect(() => {
		if (!canvas) return;
		const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
		observer.observe(canvas);
		return () => observer.disconnect();
	}, [canvas]);
	const home = page === "home";
	const viewport = mobile ? 390 : Math.max(1440, width);
	const scale = width ? Math.min(1, width / viewport) : 1;
	const previewCms = {
		...cms,
		[sectionKey]: {
			...cms[sectionKey],
			referenceContent: {
				...cms[sectionKey]?.referenceContent,
				...changes
			}
		}
	};
	const preview = bindReference(page, previewCms);
	const tree = bindReference(page, cms);
	const getSections = (source, data) => home ? homeSections(source, data) : source.children.filter((n) => n?.tag === "section");
	const sections = getSections(tree, cms);
	const visible = getSections(preview, previewCms);
	function loadFrame(event) {
		const doc = event.currentTarget.contentDocument;
		if (doc.documentElement.dataset.editorReady) return;
		doc.documentElement.dataset.editorReady = "true";
		document.querySelectorAll("link[rel=\"stylesheet\"],style[data-vite-dev-id]").forEach((el) => doc.head.appendChild(el.cloneNode(true)));
		setFrame(doc);
	}
	const section = sections[selected];
	const fields = [];
	function visit(node, path) {
		if (!node || typeof node !== "object") return;
		path = node.editorPath ?? path;
		if (node.children?.length && node.children.every((c) => typeof c === "string") && node.children.join("").trim()) fields.push({
			path,
			type: "text",
			value: node.children.join("")
		});
		if (node.richContent != null) fields.push({
			path,
			type: "richContent",
			value: node.richContent
		});
		if (node.mediaURL != null || node.attrs?.src != null || node.attrs?.class?.split(" ").includes("ph")) fields.push({
			path,
			type: node.tag === "img" ? "src" : "mediaURL",
			value: node.mediaURL || node.attrs.src || ""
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
	if (!loading && section) visit(section, String(tree.children.indexOf(section)));
	const set = (field, value) => change((prev) => ({
		...prev,
		[`${field.path}:${field.type}`]: value
	}));
	async function save() {
		saving(true);
		const ok = await updateCms(sectionKey, {
			...cms[sectionKey],
			referenceContent: {
				...cms[sectionKey]?.referenceContent,
				...changes
			}
		});
		if (ok) change({});
		status(ok ? "Wijzigingen opgeslagen." : "Opslaan mislukt. Probeer opnieuw.");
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
									"Actief in",
									"Uitgelicht project",
									"Zo werken we",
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
						ref: setCanvas,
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
							/* @__PURE__ */ jsx("div", {
								style: {
									height: "72vh",
									overflow: "hidden"
								},
								children: /* @__PURE__ */ jsx("iframe", {
									title: "Page live preview",
									style: {
										display: "block",
										width: viewport,
										maxWidth: "none",
										height: 72 / scale + "vh",
										transform: "scale(" + scale + ")",
										transformOrigin: "top left",
										border: 0,
										background: "#fff"
									},
									srcDoc: "<!doctype html><html lang='nl'><head></head><body style='margin:0'></body></html>",
									onLoad: loadFrame
								})
							}),
							frame && createPortal(/* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("style", { children: [reference_styles_default[page], "body{margin:0}.editor-section{cursor:pointer;scroll-margin-top:80px}.editor-section:hover,.editor-section.selected{outline:3px solid #f4073b;outline-offset:-3px}"] }), /* @__PURE__ */ jsxs("div", {
								className: "fw-reference",
								onClickCapture: (e) => e.preventDefault(),
								children: [
									home && /* @__PURE__ */ jsx(ReferenceNode, { node: preview.children.find((n) => n.tag === "header") }),
									/* @__PURE__ */ jsx("main", { children: visible.map((node, i) => /* @__PURE__ */ jsx("div", {
										id: "preview-section-" + i,
										className: "editor-section " + (selected === i ? "selected" : ""),
										onClickCapture: (e) => {
											e.stopPropagation();
											select(i);
										},
										children: /* @__PURE__ */ jsx(HomeSection, { node })
									}, i)) }),
									home && /* @__PURE__ */ jsx(ReferenceNode, { node: preview.children.find((n) => n.tag === "footer") })
								]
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
											disabled: busy,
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
											disabled: busy,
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
					}, selected)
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
function ImageUpload({ onUploadingChange, label = "Afbeelding", value, onChange, accept = "image/*", helper = "PNG, JPG, WEBP" }) {
	const [uploading, setUploading] = useState(false);
	const handleFile = async (event) => {
		const file = event.target.files?.[0];
		if (!file) return;
		onUploadingChange?.(true);
		setUploading(true);
		try {
			onChange((await api.uploadCmsMedia(file)).publicUrl);
		} catch (error) {
			window.alert(error.message || "Upload mislukt.");
		} finally {
			onUploadingChange?.(false);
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
			}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [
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
				disabled: uploading,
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
			children: [value ? /* @__PURE__ */ jsxs(Fragment$1, { children: [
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
			] }) : /* @__PURE__ */ jsxs(Fragment$1, { children: [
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
			},
			{
				to: "/admin/productpagina",
				label: "Productpagina's",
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
			match: "/admin/productpagina",
			title: "Productpagina's",
			sub: "Bewerk zes pagina's en bepaal welke online zijn"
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
	const { ready, error, refreshCms } = useCms();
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
				}), /* @__PURE__ */ jsxs("main", {
					style: {
						flex: 1,
						overflowY: "auto",
						padding: "28px 32px"
					},
					children: [error && /* @__PURE__ */ jsx("p", {
						role: "alert",
						children: error
					}), ready ? /* @__PURE__ */ jsx(Outlet, {}) : error ? /* @__PURE__ */ jsx("button", {
						onClick: refreshCms,
						children: "Opnieuw laden"
					}) : /* @__PURE__ */ jsx("p", { children: "Inhoud laden..." })]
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
						/* @__PURE__ */ jsxs("div", {
							style: {
								display: "flex",
								alignItems: "center",
								gap: "14px"
							},
							children: [post.image ? /* @__PURE__ */ jsx("img", {
								src: post.image,
								alt: post.imageAlt || post.title || "Blogafbeelding",
								style: {
									width: "88px",
									height: "64px",
									objectFit: "cover",
									flex: "0 0 auto"
								}
							}) : null, /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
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
							})] })]
						}),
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
						/* @__PURE__ */ jsxs("div", {
							style: {
								display: "flex",
								alignItems: "center",
								gap: "10px"
							},
							children: [!isProjects && post.status === "Concept" && /* @__PURE__ */ jsx(Link, {
								to: `/admin/blog/${itemSlug}/preview`,
								children: "Preview"
							}), /* @__PURE__ */ jsx(CollectionRowActions, {
								editTo: `${config.baseAdminPath}/${itemSlug}/edit`,
								publicTo: post.status === "Concept" ? void 0 : `${config.publicBasePath}/${itemSlug}`,
								onDelete: () => handleDelete(itemSlug)
							})]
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
	const [uploading, setUploading] = useState(false);
	const [saving, setSaving] = useState(false);
	const [message, setMessage] = useState("");
	const editableBody = (value) => Array.isArray(value) ? value.map((block) => {
		if (typeof block === "string") return `<p>${block}</p>`;
		if (block.type === "h2") return `<h2>${block.text || ""}</h2>`;
		if (block.type === "table") return `<table><thead><tr>${(block.headers || []).map((cell) => `<th>${cell}</th>`).join("")}</tr></thead><tbody>${(block.rows || []).map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
		return `<p>${block.text || block.content || ""}</p>`;
	}).join("") : value || "";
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
			body: editableBody(source.body || source.desc || source.description || ""),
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
			body: source && Array.isArray(source.body) && form.body === editableBody(source.body) ? source.body : form.body,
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
						}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(FormField, {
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
					onUploadingChange: setUploading,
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
			saving: saving || uploading,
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
	const [uploading, setUploading] = useState(false);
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
					onUploadingChange: setUploading,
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
			saving: saving || uploading,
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
	const [uploading, setUploading] = useState(false);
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
		} else setMessage("Opslaan mislukt.");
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
					onUploadingChange: setUploading,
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
			saving: saving || uploading,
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
					activePage.key === "quality" ? /* @__PURE__ */ jsxs(Card, {
						style: {
							padding: 18,
							background: "#fafafa"
						},
						children: [
							/* @__PURE__ */ jsx("h3", { children: "Certificaten en documenten" }),
							/* @__PURE__ */ jsx(FileUpload, {
								label: "EN 1090-certificaat",
								value: activePage.certificateEn1090 || "",
								onChange: (value) => updatePage("certificateEn1090", value),
								accept: ".pdf,application/pdf"
							}),
							/* @__PURE__ */ jsx(FileUpload, {
								label: "VCA-certificaat",
								value: activePage.certificateVca || "",
								onChange: (value) => updatePage("certificateVca", value),
								accept: ".pdf,application/pdf"
							}),
							/* @__PURE__ */ jsx(FileUpload, {
								label: "Voorbeeld opleverdossier",
								value: activePage.exampleDossier || "",
								onChange: (value) => updatePage("exampleDossier", value),
								accept: ".pdf,application/pdf"
							})
						]
					}) : null,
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
function ProductPagesPage() {
	const { cms, updateCms } = useCms();
	const [preview, setPreview] = useState(false);
	const [items, setItems] = useState(cms.productPages || []);
	const [activePath, setActivePath] = useState((cms.productPages || [])[0]?.path || "");
	const [message, setMessage] = useState("");
	const [saving, setSaving] = useState(false);
	useEffect(() => setItems(cms.productPages || []), [cms.productPages]);
	const active = items.find((item) => item.path === activePath) || items[0];
	const draft = productDrafts_default.find((item) => item.path === active?.path);
	const setField = (key, value) => setItems((prev) => prev.map((item) => item.path === active.path ? {
		...item,
		[key]: value
	} : item));
	const save = async () => {
		setSaving(true);
		const ok = await updateCms("productPages", items);
		setSaving(false);
		setMessage(ok ? "Pagina opgeslagen." : "Opslaan mislukt.");
	};
	if (!active) return /* @__PURE__ */ jsx(SectionHeader, {
		title: "Productpagina's",
		sub: "Geen pagina's beschikbaar."
	});
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(SectionHeader, {
		title: "Productpagina's",
		sub: "Pas tekst, foto's, projecten, FAQ en SEO aan. Conceptpagina's blijven offline."
	}), /* @__PURE__ */ jsxs("div", {
		style: {
			display: "grid",
			gridTemplateColumns: "260px minmax(0,1fr)",
			gap: 24
		},
		children: [/* @__PURE__ */ jsx(Card, { children: items.map((item) => /* @__PURE__ */ jsxs("button", {
			type: "button",
			onClick: () => setActivePath(item.path),
			style: {
				display: "block",
				width: "100%",
				textAlign: "left",
				padding: 16,
				border: 0,
				borderBottom: "1px solid #eee",
				background: item.path === active.path ? "#f8fbeb" : "#fff",
				cursor: "pointer"
			},
			children: [/* @__PURE__ */ jsx("strong", { children: item.title }), /* @__PURE__ */ jsxs("small", {
				style: {
					display: "block",
					color: "#777"
				},
				children: [
					item.path,
					" · ",
					item.status
				]
			})]
		}, item.path)) }), /* @__PURE__ */ jsxs(Card, {
			style: { padding: 28 },
			children: [
				/* @__PURE__ */ jsxs("div", {
					style: {
						display: "grid",
						gap: 18
					},
					children: [
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(FieldLabel, { children: "URL" }), /* @__PURE__ */ jsx("div", {
							style: {
								...baseInputStyle(),
								background: "#f7f7f7"
							},
							children: active.path
						})] }),
						draft && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setPreview(!preview),
							children: preview ? "Sluiten" : "PDF-concept bekijken"
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => {
								if (window.confirm("PDF-tekst in het formulier laden? Controleer de foto’s en status voor je opslaat.")) {
									setItems((prev) => prev.map((row) => row.path === active.path ? {
										...row,
										...draft,
										status: row.status,
										image: row.image || draft.image,
										imageAlt: row.imageAlt || row.title
									} : row));
									setPreview(false);
								}
							},
							children: "PDF-tekst in formulier laden"
						})] }),
						/* @__PURE__ */ jsx(SelectField, {
							label: "Status",
							value: active.status || "Concept",
							onChange: (value) => setField("status", value),
							options: [{
								value: "Concept",
								label: "Concept (offline)"
							}, {
								value: "Gepubliceerd",
								label: "Gepubliceerd"
							}]
						}),
						/* @__PURE__ */ jsx(FormField, {
							label: "Titel / H1",
							value: active.title || "",
							onChange: (value) => setField("title", value)
						}),
						/* @__PURE__ */ jsx(FormField, {
							label: "Korte intro",
							value: active.intro || "",
							onChange: (value) => setField("intro", value),
							multiline: true,
							rows: 3
						}),
						/* @__PURE__ */ jsx(ImageUpload, {
							label: "Hoofdfoto",
							value: active.image || "",
							onChange: (value) => setField("image", value)
						}),
						active.faqTitle && /* @__PURE__ */ jsxs(Fragment$1, { children: [
							/* @__PURE__ */ jsx(FormField, {
								label: "Alt hoofdbeeld",
								value: active.imageAlt || "",
								onChange: (v) => setField("imageAlt", v)
							}),
							/* @__PURE__ */ jsx(ImageUpload, {
								label: "Tweede foto",
								value: active.photo2 || "",
								onChange: (v) => setField("photo2", v)
							}),
							/* @__PURE__ */ jsx(FormField, {
								label: "Alt tweede foto",
								value: active.photoAlt || "",
								onChange: (v) => setField("photoAlt", v)
							}),
							active.body.map((block, i) => {
								const change = (v) => setField("body", active.body.map((b, j) => i === j ? v : b));
								if (Array.isArray(block)) return /* @__PURE__ */ jsx("div", { children: block.map((row, r) => /* @__PURE__ */ jsx("div", {
									style: {
										display: "flex",
										gap: 8
									},
									children: row.map((cell, c) => /* @__PURE__ */ jsx(FormField, {
										label: block[0][c] || "Kolom",
										value: cell,
										onChange: (v) => change(block.map((cells, k) => k === r ? cells.map((x, l) => l === c ? v : x) : cells))
									}, c))
								}, r)) }, i);
								const heading = block.startsWith("##");
								return /* @__PURE__ */ jsx(FormField, {
									label: heading ? "H2" : "Tekst",
									multiline: !heading,
									rows: 4,
									value: heading ? block.slice(2) : block,
									onChange: (v) => change(heading ? "##" + v : v)
								}, i);
							}),
							/* @__PURE__ */ jsx(FormField, {
								label: "Projectvoorbeeld",
								multiline: true,
								value: active.example || "",
								onChange: (v) => setField("example", v)
							}),
							/* @__PURE__ */ jsx(FormField, {
								label: "Werkgebied",
								multiline: true,
								value: active.area,
								onChange: (v) => setField("area", v)
							})
						] }),
						!active.faqTitle && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(FormField, {
							label: "Wat we maken (één per regel)",
							value: (active.makes || []).join("\n"),
							onChange: (value) => setField("makes", value.split("\n").filter(Boolean)),
							multiline: true,
							rows: 5
						}), /* @__PURE__ */ jsx(FormField, {
							label: "Project-slugs (één per regel)",
							value: (active.projects || []).join("\n"),
							onChange: (value) => setField("projects", value.split("\n").filter(Boolean)),
							multiline: true,
							rows: 4
						})] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(FieldLabel, { children: "Veelgestelde vragen" }), (active.faqs || []).map((faq, index) => /* @__PURE__ */ jsxs("div", {
							style: {
								display: "grid",
								gap: 8,
								marginBottom: 16
							},
							children: [/* @__PURE__ */ jsx(FormField, {
								label: `Vraag ${index + 1}`,
								value: faq.q || "",
								onChange: (value) => setField("faqs", active.faqs.map((row, i) => i === index ? {
									...row,
									q: value
								} : row))
							}), /* @__PURE__ */ jsx(FormField, {
								label: "Antwoord",
								value: faq.a || "",
								onChange: (value) => setField("faqs", active.faqs.map((row, i) => i === index ? {
									...row,
									a: value
								} : row)),
								multiline: true,
								rows: 2
							})]
						}, index))] }),
						/* @__PURE__ */ jsx(FormField, {
							label: "SEO title",
							value: active.seoTitle || "",
							onChange: (value) => setField("seoTitle", value)
						}),
						/* @__PURE__ */ jsx(FormField, {
							label: "Meta description",
							value: active.seoDescription || "",
							onChange: (value) => setField("seoDescription", value),
							multiline: true,
							rows: 3
						})
					]
				}),
				/* @__PURE__ */ jsx(SaveBar, {
					saving,
					message,
					onSave: save
				}),
				preview && draft && /* @__PURE__ */ jsxs("div", {
					className: "fw-reference",
					style: {
						position: "fixed",
						inset: 0,
						overflow: "auto",
						background: "white",
						zIndex: 9999
					},
					children: [/* @__PURE__ */ jsx("button", {
						type: "button",
						style: {
							position: "sticky",
							top: 0,
							zIndex: 2,
							padding: 15
						},
						onClick: () => setPreview(false),
						children: "← Terug naar beheer"
					}), /* @__PURE__ */ jsx(ProductArticle, {
						page: active.faqTitle ? active : draft,
						site: cms.site
					})]
				})
			]
		})]
	})] });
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
				path: "blog/:slug/preview",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "collections.blog",
					children: /* @__PURE__ */ jsxs("div", {
						className: "fw-reference",
						children: [/* @__PURE__ */ jsx(Link, {
							to: "/admin/blog",
							style: {
								display: "block",
								padding: "18px 32px"
							},
							children: "← Terug naar blogbeheer"
						}), /* @__PURE__ */ jsx(ContentDetail, {
							type: "blog",
							allowDraft: true
						})]
					})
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
					children: /* @__PURE__ */ jsx(HomepageContentEditor, { page: "over-ons" }, "over-ons")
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
				path: "productpagina",
				element: /* @__PURE__ */ jsx(PermissionRoute, {
					permission: "content.pages",
					children: /* @__PURE__ */ jsx(ProductPagesPage, {})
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
export { normalizePathname as S, getActiveLocales as _, ContentDetail as a, getLocaleFromPathname as b, ProductArticle as c, stripHtml as d, CmsProvider as f, useLanguage as g, LanguageProvider as h, getFontOption as i, DesignSupplement as l, resolveMediaUrl as m, AuthProvider as n, ExactReferencePage as o, useCms as p, DEFAULT_THEME_SETTINGS as r, ReferenceLayout as s, AdminPage_exports as t, ferroworks_logo_default as u, isLocalizationEnabled as v, localizePath as x, getCanonicalPathname as y };
