import { C as getActiveLocales, D as localizePath, E as getLocaleFromPathname, O as normalizePathname, S as api, T as getCanonicalPathname, _ as useCms, a as ExactReferencePage, b as LanguageProvider, c as ferroworks_logo_default, d as about_us1_default, g as CmsProvider, h as templates_default, i as getFontOption, l as PROJECT_IMAGES, m as stripHtml, n as AuthProvider, o as ReferenceLayout, p as RichTextContent, r as DEFAULT_THEME_SETTINGS, s as michel_default, u as about_us2_default, v as resolveMediaUrl, w as isLocalizationEnabled, x as useLanguage, y as DEFAULT_CMS } from "./assets/admin-CWKgEMm5.js";
import { Suspense, createElement, lazy, useEffect, useState } from "react";
import { renderToString } from "react-dom/server";
import { BrowserRouter, Link, Navigate, Route, Routes, StaticRouter, useLocation, useParams } from "react-router-dom";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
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
						href: `tel:${(cms.site?.tel || "+31620875037").replace(/[^+\d]/g, "")}`,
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
						href: `tel:${(site.tel || "+31620875037").replace(/[^+\d]/g, "")}`,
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
	const { pathname } = useLocation();
	const { localizePath } = useLanguage();
	const canonical = pathname.replace("/en/terms-and-conditions", "/algemene-voorwaarden").replace("/en/privacy-policy", "/privacy-policy");
	const config = (cms.pages || []).find((p) => p.path === canonical) || {};
	const title = sectors ? "Actief in jouw sector." : config.heroTitle || config.name || "Pagina niet gevonden";
	return /* @__PURE__ */ jsxs(Fragment, { children: [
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
				children: (cms.sectoren || []).map((sector, i) => /* @__PURE__ */ jsxs("article", {
					className: "fw-card",
					children: [/* @__PURE__ */ jsx(Photo, {
						src: sector.image || PROJECT_IMAGES[i % PROJECT_IMAGES.length],
						alt: sector.naam || sector.title
					}), /* @__PURE__ */ jsxs("div", {
						className: "fw-card-body",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "lbl",
								children: sector.nr || String(i + 1).padStart(2, "0")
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
//#region src/redesign/ContentDetail.jsx
var bullets = (value) => Array.isArray(value) ? value : String(value || "").split("\n").filter(Boolean);
function Body({ value }) {
	if (!Array.isArray(value)) return /<[a-z][\s\S]*>/i.test(value || "") ? /* @__PURE__ */ jsx(RichTextContent, { content: value || "" }) : String(value || "").split(/\n\s*\n/).filter(Boolean).map((paragraph, i) => /* @__PURE__ */ jsx("p", { children: paragraph }, i));
	return value.map((block, i) => {
		if (typeof block === "string") return /* @__PURE__ */ jsx("p", { children: block }, i);
		const title = block.heading || block.title;
		if (block.type === "h2") return /* @__PURE__ */ jsx("h2", { children: block.text }, i);
		if (block.type === "quote" || block.quote) return /* @__PURE__ */ jsx("blockquote", { children: block.quote || block.text }, i);
		if (block.type === "list") return /* @__PURE__ */ jsx("ul", { children: bullets(block.items).map((s, j) => /* @__PURE__ */ jsx("li", { children: s }, j)) }, i);
		return /* @__PURE__ */ jsxs("section", { children: [
			title && /* @__PURE__ */ jsx("h2", { children: title }),
			/* @__PURE__ */ jsx(RichTextContent, { content: block.text || block.content || "" }),
			block.bullets && /* @__PURE__ */ jsx("ul", { children: bullets(block.bullets).map((s, j) => /* @__PURE__ */ jsx("li", { children: s }, j)) })
		] }, i);
	});
}
function ContentDetail({ type = "service" }) {
	const { cms } = useCms();
	const { slug } = useParams();
	const { localizePath } = useLanguage();
	const service = type === "service";
	const records = service ? cms.diensten || [] : cms.blogPosts?.length ? cms.blogPosts : cms.blog || [];
	const item = records.find((p) => String(p.slug || p.id) === slug && (service || !["concept", "draft"].includes(String(p.status).toLowerCase())));
	const overview = service ? "/diensten" : "/blog";
	const overviewLabel = service ? "Diensten" : "Blog";
	const site = cms.site || {};
	const related = records.filter((p) => p !== item && !["concept", "draft"].includes(String(p.status).toLowerCase())).slice(0, 3);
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
							/* @__PURE__ */ jsx("p", { children: stripHtml(lead) }),
							service ? /* @__PURE__ */ jsxs(Link, {
								className: "btn",
								to: localizePath("/contact"),
								children: ["Bespreek je project ", /* @__PURE__ */ jsx("span", {
									"aria-hidden": "true",
									children: "↗"
								})]
							}) : /* @__PURE__ */ jsx("div", {
								className: "cd-meta",
								children: [item.date, item.readTime].filter(Boolean).join(" · ")
							})
						]
					}), /* @__PURE__ */ jsxs("figure", {
						className: "cd-hero-image",
						children: [/* @__PURE__ */ jsx("img", {
							src: image,
							alt: item.title,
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
						/* @__PURE__ */ jsx("div", {
							className: "lbl",
							children: service ? "Over deze dienst" : "Het artikel"
						}),
						/* @__PURE__ */ jsx("h2", { children: service ? item.subtitle || item.title : item.title }),
						/* @__PURE__ */ jsx(Body, { value: item.body || item.sections || item.description || item.excerpt || item.desc }),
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
							/* @__PURE__ */ jsx("div", {
								className: "lbl",
								children: "Direct contact"
							}),
							/* @__PURE__ */ jsxs("h2", { children: [
								"Jouw project.",
								/* @__PURE__ */ jsx("br", {}),
								"Onze expertise."
							] }),
							/* @__PURE__ */ jsxs("p", { children: [
								"Een vraag over ",
								service ? "deze dienst" : "dit onderwerp",
								"? Bespreek het met ons."
							] }),
							/* @__PURE__ */ jsx(Link, {
								className: "btn",
								to: localizePath("/contact"),
								children: "Neem contact op →"
							}),
							site.tel && /* @__PURE__ */ jsx("a", {
								className: "cd-phone",
								href: `tel:${site.tel.replace(/[^+\d]/g, "")}`,
								children: site.tel
							}),
							site.email && /* @__PURE__ */ jsx("a", {
								className: "cd-email",
								href: `mailto:${site.email}`,
								children: site.email
							})
						]
					}), /* @__PURE__ */ jsxs("nav", {
						className: "cd-side-nav",
						"aria-label": overviewLabel,
						children: [/* @__PURE__ */ jsx("h3", { children: service ? "Onze diensten" : "Meer artikelen" }), records.filter((p) => !["concept", "draft"].includes(String(p.status).toLowerCase())).map((p, i) => /* @__PURE__ */ jsxs(Link, {
							"aria-current": p === item ? "page" : void 0,
							to: localizePath(`${overview}/${p.slug || p.id}`),
							children: [/* @__PURE__ */ jsx("span", { children: p.title }), /* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								children: "↗"
							})]
						}, p.slug || p.id || i))]
					})]
				})]
			}),
			related.length > 0 && /* @__PURE__ */ jsx("section", {
				className: "cd-related",
				children: /* @__PURE__ */ jsxs("div", {
					className: "cd-shell",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "cd-related-heading",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
							className: "lbl",
							children: "Verder ontdekken"
						}), /* @__PURE__ */ jsx("h2", { children: service ? "Ook voor jouw project" : "Lees ook" })] }), /* @__PURE__ */ jsxs(Link, {
							to: localizePath(overview),
							children: [
								"Alle ",
								overviewLabel.toLowerCase(),
								" ↗"
							]
						})]
					}), /* @__PURE__ */ jsx("div", {
						className: "cd-related-grid",
						children: related.map((p, i) => /* @__PURE__ */ jsxs(Link, {
							className: "cd-related-card",
							to: localizePath(`${overview}/${p.slug || p.id}`),
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "cd-card-number",
									children: service ? p.nr || String(i + 1).padStart(2, "0") : p.category || "Artikel"
								}),
								/* @__PURE__ */ jsx("h3", { children: p.title }),
								/* @__PURE__ */ jsx("p", { children: stripHtml(p.subtitle || p.excerpt || p.desc || "") }),
								/* @__PURE__ */ jsxs("span", {
									className: "cd-card-link",
									children: [
										service ? "Bekijk dienst" : "Lees artikel",
										" ",
										/* @__PURE__ */ jsx("span", {
											"aria-hidden": "true",
											children: "↗"
										})
									]
								})
							]
						}, p.slug || p.id || i))
					})]
				})
			})
		]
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
		const post = (cms.blogPosts || []).find((item) => item.slug === slug || String(item.id) === slug);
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
				} : void 0
			};
			structuredData.push(pageSchema);
		}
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
var AdminPage = lazy(() => import("./assets/admin-CWKgEMm5.js").then((n) => n.t));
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
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(RouteSeo, {}), /* @__PURE__ */ jsx(ReferenceLayout, {})] });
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
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("style", { children: loadingStyles }), /* @__PURE__ */ jsxs("div", {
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
				element: /* @__PURE__ */ jsx(DesignSupplement, { sectors: true })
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
	return createElement(RouterComponent, routerProps, /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(LanguageProvider, { children: /* @__PURE__ */ jsxs(CmsProvider, {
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
