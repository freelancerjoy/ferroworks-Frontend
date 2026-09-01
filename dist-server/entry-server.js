import { A as useLanguage, C as HeroBanner, D as useCms, E as CmsProvider, F as getLocaleFromPathname, I as localizePath, L as normalizePathname, M as getActiveLocales, N as isLocalizationEnabled, O as resolveMediaUrl, P as getCanonicalPathname, S as over_ons2_default, T as BrandLogo, _ as WatOnsAndersMaakt, a as RichTextContent, b as WatFernaSection, c as Offshore_constructie_300x190_default, d as Afwerking_staalconstructie_met_natlak_300x225_default, f as UwProjectSection, g as OnzeSectoren, h as about_us1_default, i as getFontOption, j as api, k as LanguageProvider, l as lascertificaat_verplicht_featured_300x158_default, m as about_us2_default, n as AuthProvider, o as FaqSection, p as about_us3_default, r as DEFAULT_THEME_SETTINGS, s as ProjectenSlider, u as kwaliteitscontrole_lassen_featured_300x225_default, v as over_ons1_default, x as over_ons3_default, y as ClientLogosSection } from "./assets/admin-Dhu4Xc6D.js";
import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { renderToString } from "react-dom/server";
import { BrowserRouter, Link, Navigate, Outlet, Route, Routes, StaticRouter, useLocation, useNavigate, useParams } from "react-router-dom";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region src/components/Navbar.jsx
var navLinks = [
	{
		key: "overOns",
		to: "/over-ons"
	},
	{
		key: "diensten",
		to: "/diensten"
	},
	{
		key: "sectoren",
		to: "/sectoren"
	},
	{
		key: "blog",
		to: "/blog"
	},
	{
		key: "contact",
		to: "/contact"
	}
];
function Navbar() {
	const [menuOpen, setMenuOpen] = useState(false);
	const { t, language, setLanguage, supportedLanguages, localizePath } = useLanguage();
	const { cms } = useCms();
	const phone = cms.site?.tel || "+31 (0)165 205 617";
	const localizationEnabled = isLocalizationEnabled(cms.websiteSettings || {});
	const visibleLanguages = supportedLanguages.filter((item) => getActiveLocales(cms.websiteSettings || {}).includes(item.code));
	return /* @__PURE__ */ jsxs("nav", {
		className: "w-full bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "w-full max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between",
			style: { height: "78px" },
			children: [
				/* @__PURE__ */ jsx(Link, {
					to: localizePath("/"),
					className: "shrink-0 no-underline",
					children: /* @__PURE__ */ jsx(BrandLogo, { variant: "header" })
				}),
				/* @__PURE__ */ jsx("ul", {
					className: "hidden lg:flex items-center gap-7 xl:gap-9 list-none flex-1 justify-center m-0 p-0",
					children: navLinks.map((item) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
						to: localizePath(item.to),
						className: "site-heading text-gray-800 text-[17px] font-semibold tracking-[0.01em] no-underline transition-colors duration-200 whitespace-nowrap",
						onMouseEnter: (e) => e.currentTarget.style.color = "var(--fw-website-primary)",
						onMouseLeave: (e) => e.currentTarget.style.color = "",
						children: t(`nav.${item.key}`, item.key)
					}) }, item.key))
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "hidden lg:flex items-center gap-5 xl:gap-6 shrink-0",
					children: [
						/* @__PURE__ */ jsx("a", {
							href: `tel:${phone.replace(/[\s()]/g, "")}`,
							className: "text-gray-800 text-[16px] font-medium no-underline hover:text-[var(--fw-website-primary-strong)] transition-colors duration-200 whitespace-nowrap",
							children: phone
						}),
						localizationEnabled ? /* @__PURE__ */ jsx("div", {
							style: {
								display: "inline-flex",
								alignItems: "center",
								gap: "2px",
								border: "1px solid #ececec",
								borderRadius: "999px",
								padding: "2px"
							},
							"aria-label": t("nav.languageLabel", "Language"),
							children: visibleLanguages.map((item) => /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => setLanguage(item.code),
								style: {
									minWidth: "32px",
									border: "none",
									borderRadius: "999px",
									background: language === item.code ? "var(--fw-website-primary)" : "transparent",
									color: language === item.code ? "var(--fw-website-secondary)" : "#556070",
									fontSize: "10px",
									fontWeight: 700,
									letterSpacing: "0.4px",
									padding: "4px 8px",
									cursor: "pointer",
									textTransform: "uppercase",
									lineHeight: 1
								},
								children: item.shortLabel || item.code
							}, item.code))
						}) : null,
						/* @__PURE__ */ jsx(Link, {
							to: localizePath("/contact"),
							className: "site-heading no-underline text-white text-[14px] font-bold tracking-wide px-6 py-3 rounded-full whitespace-nowrap transition-colors duration-200 theme-primary-bg",
							style: { color: "#fff" },
							onMouseEnter: (e) => e.currentTarget.style.filter = "brightness(0.94)",
							onMouseLeave: (e) => e.currentTarget.style.filter = "none",
							children: t("nav.cta", "CONTACT US")
						})
					]
				}),
				/* @__PURE__ */ jsxs("button", {
					className: "site-menu-button lg:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-10 bg-transparent border-none cursor-pointer p-0",
					onClick: () => setMenuOpen(!menuOpen),
					"aria-label": t("nav.menuToggle", "Toggle menu"),
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "block w-6 h-0.5 bg-gray-800 transition-all duration-300",
							style: { transform: menuOpen ? "rotate(45deg) translateY(8px)" : "none" }
						}),
						/* @__PURE__ */ jsx("span", {
							className: "block w-6 h-0.5 bg-gray-800 transition-all duration-300",
							style: { opacity: menuOpen ? 0 : 1 }
						}),
						/* @__PURE__ */ jsx("span", {
							className: "block w-6 h-0.5 bg-gray-800 transition-all duration-300",
							style: { transform: menuOpen ? "rotate(-45deg) translateY(-8px)" : "none" }
						})
					]
				})
			]
		}), menuOpen && /* @__PURE__ */ jsxs("div", {
			className: "lg:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4",
			children: [
				navLinks.map((item) => /* @__PURE__ */ jsx(Link, {
					to: localizePath(item.to),
					className: "text-gray-800 text-[18px] font-semibold no-underline py-3 border-b border-gray-100",
					onClick: () => setMenuOpen(false),
					children: t(`nav.${item.key}`, item.key)
				}, item.key)),
				localizationEnabled ? /* @__PURE__ */ jsx("div", {
					style: {
						display: "flex",
						gap: "8px",
						paddingTop: "4px"
					},
					children: visibleLanguages.map((item) => /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => {
							setLanguage(item.code);
							setMenuOpen(false);
						},
						style: {
							border: "1px solid #e5e7eb",
							borderRadius: "999px",
							background: language === item.code ? "var(--fw-website-primary)" : "#fff",
							color: language === item.code ? "var(--fw-website-secondary)" : "#4b5563",
							fontSize: "11px",
							fontWeight: 800,
							letterSpacing: "0.6px",
							padding: "8px 12px",
							textTransform: "uppercase"
						},
						children: item.shortLabel || item.code
					}, item.code))
				}) : null,
				/* @__PURE__ */ jsx("a", {
					href: `tel:${phone.replace(/[\s()]/g, "")}`,
					className: "text-gray-800 text-[16px] font-medium no-underline py-3",
					children: phone
				}),
				/* @__PURE__ */ jsx(Link, {
					to: localizePath("/contact"),
					className: "site-heading no-underline text-[14px] font-bold tracking-wide px-6 py-3 rounded-full text-center theme-primary-bg",
					style: { color: "#fff" },
					onClick: () => setMenuOpen(false),
					children: t("nav.cta", "CONTACT US")
				})
			]
		})]
	});
}
//#endregion
//#region src/components/CtaSection.jsx
function CtaSection() {
	const { cms } = useCms();
	const { localizePath } = useLanguage();
	const ref = useRef(null);
	const [vis, setVis] = useState(false);
	const cta = cms.cta || {};
	useEffect(() => {
		const obs = new IntersectionObserver(([e]) => {
			if (e.isIntersecting) setVis(true);
		}, { threshold: .15 });
		if (ref.current) obs.observe(ref.current);
		return () => obs.disconnect();
	}, []);
	return /* @__PURE__ */ jsxs("section", {
		style: {
			background: "#141616",
			padding: "96px 0",
			overflow: "hidden"
		},
		children: [/* @__PURE__ */ jsx("style", { children: `
        .cta-wrap { opacity:0; transform:translateY(24px); transition: opacity .65s ease, transform .65s ease; }
        .cta-vis  { opacity:1; transform:none; }
        .cta-btn:hover { background: var(--fw-website-primary) !important; }
      ` }), /* @__PURE__ */ jsxs("div", {
			ref,
			className: "max-w-7xl mx-auto px-6 md:px-8 cta-wrap " + (vis ? "cta-vis" : ""),
			style: { textAlign: "center" },
			children: [
				/* @__PURE__ */ jsx("p", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "12px",
						textTransform: "uppercase",
						letterSpacing: "3px",
						color: "var(--fw-website-primary)",
						margin: "0 0 20px 0"
					},
					children: cta.eyebrow || "KLAAR OM TE STARTEN?"
				}),
				/* @__PURE__ */ jsxs("h2", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "clamp(28px, 4vw, 54px)",
						lineHeight: 1.08,
						letterSpacing: "-0.5px",
						margin: "0 0 24px 0"
					},
					children: [/* @__PURE__ */ jsxs("span", {
						style: { color: "#ffffff" },
						children: [cta.titleMain || "MAAK VAN UW IDEE", " "]
					}), /* @__PURE__ */ jsx("span", {
						style: { color: "var(--fw-website-primary)" },
						children: cta.titleAccent || "EEN PROJECT"
					})]
				}),
				/* @__PURE__ */ jsx("p", {
					style: {
						fontSize: "16px",
						color: "#999",
						lineHeight: 1.7,
						maxWidth: "560px",
						margin: "0 auto 44px auto"
					},
					children: cta.text || "Neem contact op en ontdek hoe FerroWorks uw project van ontwerp tot realisatie begeleidt."
				}),
				/* @__PURE__ */ jsxs("div", {
					style: {
						display: "flex",
						gap: "16px",
						justifyContent: "center",
						flexWrap: "wrap"
					},
					children: [/* @__PURE__ */ jsx(Link, {
						to: cta.ctaLink || localizePath("/contact"),
						className: "cta-btn",
						style: {
							display: "inline-block",
							background: "var(--fw-website-primary-strong)",
							color: "#fff",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "13px",
							textTransform: "uppercase",
							letterSpacing: "0.8px",
							padding: "18px 44px",
							borderRadius: "50px",
							textDecoration: "none",
							transition: "background 0.2s"
						},
						children: cta.ctaLabel || "NEEM CONTACT OP"
					}), /* @__PURE__ */ jsx(Link, {
						to: cta.secondaryLink || localizePath("/diensten"),
						style: {
							display: "inline-block",
							background: "transparent",
							color: "#ccc",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "13px",
							textTransform: "uppercase",
							letterSpacing: "0.8px",
							padding: "18px 44px",
							borderRadius: "50px",
							textDecoration: "none",
							border: "1.5px solid #444",
							transition: "border-color 0.2s, color 0.2s"
						},
						onMouseEnter: (e) => {
							e.currentTarget.style.borderColor = "var(--fw-website-primary)";
							e.currentTarget.style.color = "var(--fw-website-primary)";
						},
						onMouseLeave: (e) => {
							e.currentTarget.style.borderColor = "#444";
							e.currentTarget.style.color = "#ccc";
						},
						children: cta.secondaryLabel || "ONZE DIENSTEN"
					})]
				})
			]
		})]
	});
}
//#endregion
//#region src/components/Footer.jsx
function Footer() {
	const { cms } = useCms();
	const { t, localizePath } = useLanguage();
	const site = cms.site || {};
	const phone = site.tel || "+31 (0)165 205 601";
	const email = site.email || "info@ferroworks.nl";
	const addressLines = (site.adres || "WESTELIJKE HAVENDIJK 31\n4703 RL ROOSENDAAL").split("\n");
	const linkedin = site.linkedin ? `https://${site.linkedin.replace(/^https?:\/\//, "")}` : "#";
	const instagram = site.instagram ? `https://${site.instagram.replace(/^https?:\/\//, "")}` : "#";
	return /* @__PURE__ */ jsxs("footer", {
		style: { background: "var(--fw-website-secondary)" },
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "max-w-7xl mx-auto px-6 md:px-8",
				style: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					padding: "40px 0",
					flexWrap: "wrap",
					gap: "28px"
				},
				children: [
					/* @__PURE__ */ jsx("img", {
						src: "/whitelogo.png",
						alt: site.naam || "FerroWorks",
						style: {
							height: "42px",
							width: "auto",
							maxWidth: "200px",
							objectFit: "contain",
							display: "block"
						}
					}),
					/* @__PURE__ */ jsx("div", {
						style: {
							color: "#ccc",
							fontSize: "13px",
							lineHeight: 1.7,
							fontWeight: 700,
							textTransform: "uppercase",
							letterSpacing: "0.2px"
						},
						children: addressLines.map((line) => /* @__PURE__ */ jsx("div", { children: line }, line))
					}),
					/* @__PURE__ */ jsx("div", {
						style: {
							width: "1px",
							height: "40px",
							background: "#555",
							flexShrink: 0
						},
						className: "hidden md:block"
					}),
					/* @__PURE__ */ jsxs("div", {
						style: {
							fontSize: "13px",
							lineHeight: 1.8
						},
						children: [/* @__PURE__ */ jsx("div", {
							style: {
								color: "#ccc",
								fontWeight: 700,
								letterSpacing: "0.2px"
							},
							children: phone
						}), /* @__PURE__ */ jsx("a", {
							href: `mailto:${email}`,
							className: "theme-primary-text no-theme-link",
							style: {
								fontWeight: 700,
								letterSpacing: "0.2px",
								textDecoration: "none"
							},
							children: email.toUpperCase()
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "flex",
							gap: "10px",
							flexShrink: 0
						},
						children: [
							/* @__PURE__ */ jsx("a", {
								href: "#",
								"aria-label": "Facebook",
								style: socialStyle,
								children: /* @__PURE__ */ jsx("svg", {
									width: "18",
									height: "18",
									viewBox: "0 0 24 24",
									fill: "white",
									children: /* @__PURE__ */ jsx("path", { d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" })
								})
							}),
							/* @__PURE__ */ jsx("a", {
								href: linkedin,
								"aria-label": "LinkedIn",
								style: socialStyle,
								children: /* @__PURE__ */ jsxs("svg", {
									width: "18",
									height: "18",
									viewBox: "0 0 24 24",
									fill: "white",
									children: [/* @__PURE__ */ jsx("path", { d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" }), /* @__PURE__ */ jsx("circle", {
										cx: "4",
										cy: "4",
										r: "2",
										fill: "white"
									})]
								})
							}),
							/* @__PURE__ */ jsx("a", {
								href: instagram,
								"aria-label": "Instagram",
								style: socialStyle,
								children: /* @__PURE__ */ jsxs("svg", {
									width: "18",
									height: "18",
									viewBox: "0 0 24 24",
									fill: "none",
									children: [
										/* @__PURE__ */ jsx("rect", {
											x: "3",
											y: "3",
											width: "18",
											height: "18",
											rx: "5",
											stroke: "white",
											strokeWidth: "2"
										}),
										/* @__PURE__ */ jsx("circle", {
											cx: "12",
											cy: "12",
											r: "4",
											stroke: "white",
											strokeWidth: "2"
										}),
										/* @__PURE__ */ jsx("circle", {
											cx: "17.5",
											cy: "6.5",
											r: "1.2",
											fill: "white"
										})
									]
								})
							})
						]
					})
				]
			}),
			/* @__PURE__ */ jsx("div", { style: { borderTop: "1px solid #4e4e4e" } }),
			/* @__PURE__ */ jsxs("div", {
				className: "max-w-7xl mx-auto px-6 md:px-8",
				style: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					padding: "20px 0",
					flexWrap: "wrap",
					gap: "16px"
				},
				children: [/* @__PURE__ */ jsx("p", {
					style: {
						color: "#888",
						fontSize: "12.5px",
						margin: 0
					},
					children: t("footer.rights", "© FerroWorks. All Rights Reserved")
				}), /* @__PURE__ */ jsx("nav", {
					style: {
						display: "flex",
						gap: "32px",
						flexWrap: "wrap"
					},
					children: [{
						label: t("footer.privacy", "PRIVACY POLICY"),
						href: localizePath("/privacy-policy")
					}, {
						label: t("footer.terms", "ALGEMENE VOORWAARDEN"),
						href: localizePath("/algemene-voorwaarden")
					}].map((link) => /* @__PURE__ */ jsx("a", {
						href: link.href,
						style: {
							color: "#ccc",
							fontSize: "12px",
							fontWeight: 700,
							letterSpacing: "0.5px",
							textDecoration: "none",
							fontFamily: "var(--fw-website-heading-font)"
						},
						onMouseEnter: (e) => e.currentTarget.style.color = "var(--fw-website-primary)",
						onMouseLeave: (e) => e.currentTarget.style.color = "#ccc",
						children: link.label
					}, link.label))
				})]
			})
		]
	});
}
var socialStyle = {
	width: "36px",
	height: "36px",
	borderRadius: "50%",
	background: "#555",
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	transition: "background 0.2s",
	textDecoration: "none"
};
//#endregion
//#region src/pages/OverOnsPage.jsx
function useInView$6(threshold = .12) {
	const ref = useRef(null);
	const [vis, setVis] = useState(false);
	useEffect(() => {
		const obs = new IntersectionObserver(([e]) => {
			if (e.isIntersecting) setVis(true);
		}, { threshold });
		if (ref.current) obs.observe(ref.current);
		return () => obs.disconnect();
	}, [threshold]);
	return [ref, vis];
}
function CheckIcon$2() {
	return /* @__PURE__ */ jsx("svg", {
		width: "22",
		height: "22",
		viewBox: "0 0 22 22",
		fill: "none",
		style: {
			flexShrink: 0,
			marginTop: "3px"
		},
		children: /* @__PURE__ */ jsx("polyline", {
			points: "3,11 9,17 20,5",
			stroke: "var(--fw-website-primary)",
			strokeWidth: "2.8",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
function PageHero$4() {
	const { t, localizePath } = useLanguage();
	const { cms } = useCms();
	const cmsPage = (cms.pages || []).find((p) => p.key === "about") || {};
	const cmsTitle = cmsPage.heroTitle || "";
	const cmsText = cmsPage.heroSubtitle || "";
	return /* @__PURE__ */ jsxs("section", {
		style: {
			position: "relative",
			width: "100%",
			minHeight: "380px",
			display: "flex",
			alignItems: "center",
			overflow: "hidden",
			background: "#141616"
		},
		children: [
			/* @__PURE__ */ jsx("div", { style: {
				position: "absolute",
				inset: 0,
				backgroundImage: `url(${cms.hero?.image || "/assets/hero-background-a4nmQpHQ.jpeg"})`,
				backgroundSize: "cover",
				backgroundPosition: "center right"
			} }),
			/* @__PURE__ */ jsx("div", { style: {
				position: "absolute",
				inset: 0,
				background: "linear-gradient(90deg, rgba(20,22,22,0.93) 0%, rgba(20,22,22,0.75) 55%, rgba(20,22,22,0.4) 100%)"
			} }),
			/* @__PURE__ */ jsxs("div", {
				className: "relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8",
				style: {
					paddingTop: "64px",
					paddingBottom: "64px"
				},
				children: [
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: "8px",
							marginBottom: "24px"
						},
						children: [
							/* @__PURE__ */ jsx(Link, {
								to: localizePath("/"),
								style: {
									color: "var(--fw-website-primary)",
									fontSize: "13px",
									textDecoration: "none",
									fontWeight: 700,
									letterSpacing: "0.5px",
									textTransform: "uppercase"
								},
								children: t("common.home", "Home")
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "#666",
									fontSize: "13px"
								},
								children: ">"
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "#aaa",
									fontSize: "13px",
									fontWeight: 700,
									letterSpacing: "0.5px",
									textTransform: "uppercase"
								},
								children: t("aboutPage.breadcrumb", "About")
							})
						]
					}),
					/* @__PURE__ */ jsx("h1", {
						style: {
							margin: "0 0 16px 0",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "clamp(28px, 4vw, 56px)",
							lineHeight: 1.05,
							letterSpacing: "-0.5px",
							textTransform: "uppercase"
						},
						children: cmsTitle ? /* @__PURE__ */ jsx("span", {
							style: { color: "var(--fw-website-primary)" },
							children: cmsTitle
						}) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", {
							style: { color: "var(--fw-website-primary)" },
							children: t("aboutPage.heroTitle", "METAL ")
						}), /* @__PURE__ */ jsx("span", {
							style: { color: "#fff" },
							children: t("aboutPage.heroAccent", "MAKERS")
						})] })
					}),
					/* @__PURE__ */ jsx("p", {
						style: {
							margin: 0,
							color: "#bbb",
							fontSize: "clamp(14px, 1.6vw, 17px)",
							lineHeight: 1.6,
							maxWidth: "520px"
						},
						children: cmsText || t("aboutPage.heroText", "FerroWorks guides metal projects from design and engineering to production and installation. Specialists in custom Steel, Stainless Steel and Aluminium.")
					}),
					/* @__PURE__ */ jsx("div", { style: {
						width: "56px",
						height: "4px",
						background: "var(--fw-website-primary)",
						marginTop: "28px",
						borderRadius: "2px"
					} })
				]
			})
		]
	});
}
function OnsVerhaal() {
	const [ref, vis] = useInView$6();
	const { cms } = useCms();
	const { t } = useLanguage();
	const v = cms.overOns && cms.overOns.verhaal || {};
	return /* @__PURE__ */ jsxs("section", {
		style: {
			background: "#f4f4f4",
			padding: "80px 0"
		},
		children: [/* @__PURE__ */ jsx("style", { children: `
        .ov-left { opacity:0; transform:translateX(-36px); transition: opacity .65s ease, transform .65s ease; }
        .ov-img1 { opacity:0; transform:translateY(-24px); transition: opacity .65s .2s ease, transform .65s .2s ease; }
        .ov-img2 { opacity:0; transform:translateY(24px);  transition: opacity .65s .4s ease, transform .65s .4s ease; }
        .ov-sq   { opacity:0; transform:scale(0.4);        transition: opacity .5s .55s ease, transform .5s .55s ease; }
        .ov-on .ov-left, .ov-on .ov-img1, .ov-on .ov-img2, .ov-on .ov-sq { opacity:1; transform:none; }
        @media (max-width: 768px) { .ov-grid { grid-template-columns: 1fr !important; } .ov-photos { height: 300px !important; } }
      ` }), /* @__PURE__ */ jsxs("div", {
			ref,
			className: "max-w-7xl mx-auto px-6 md:px-8 ov-grid " + (vis ? "ov-on" : ""),
			style: {
				display: "grid",
				gridTemplateColumns: "1fr 1.3fr",
				gap: "72px",
				alignItems: "start"
			},
			children: [/* @__PURE__ */ jsxs("div", {
				className: "ov-left",
				children: [
					/* @__PURE__ */ jsx("p", {
						style: {
							margin: "0 0 12px 0",
							color: "var(--fw-website-primary)",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "11px",
							letterSpacing: "2px",
							textTransform: "uppercase"
						},
						children: t("aboutPage.storyEyebrow", "OUR STORY")
					}),
					/* @__PURE__ */ jsxs("h2", {
						style: {
							margin: "0 0 24px 0",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "clamp(20px, 2.4vw, 30px)",
							lineHeight: 1.1,
							textTransform: "uppercase",
							letterSpacing: "-0.3px"
						},
						children: [
							/* @__PURE__ */ jsx("span", {
								style: { color: "var(--fw-website-primary)" },
								children: v.title1 || "GEBOUWD OP"
							}),
							/* @__PURE__ */ jsx("br", {}),
							/* @__PURE__ */ jsx("span", {
								style: { color: "#1c1c1c" },
								children: v.title2 || "VAKMANSCHAP"
							})
						]
					}),
					/* @__PURE__ */ jsx("p", {
						style: {
							color: "#555",
							fontSize: "15px",
							lineHeight: 1.75,
							margin: "0 0 18px 0"
						},
						children: v.tekst1 || "FerroWorks is een familiebedrijf met meer dan 15 jaar ervaring in metaalmaatwerk. We begeleiden projecten van A tot Z â€” van ontwerp en engineering tot productie, coating en montage op locatie."
					}),
					/* @__PURE__ */ jsx("p", {
						style: {
							color: "#555",
							fontSize: "15px",
							lineHeight: 1.75,
							margin: "0 0 18px 0"
						},
						children: v.tekst2 || "Specialist in maatwerk staal, RVS en aluminium voor industrie, bouw & utiliteit, architectuur & design en maritieme toepassingen."
					}),
					/* @__PURE__ */ jsx("p", {
						style: {
							color: "#555",
							fontSize: "15px",
							lineHeight: 1.75,
							margin: 0
						},
						children: v.tekst3 || "Heldere afspraken, transparante kosten en Ã©Ã©n aanspreekpunt van begin tot eind. Dat is hoe wij werken."
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "ov-photos",
				style: {
					position: "relative",
					height: "380px"
				},
				children: [/* @__PURE__ */ jsx("div", {
					className: "ov-img1",
					style: {
						position: "absolute",
						top: 0,
						left: 0,
						width: "42%",
						height: "75%",
						overflow: "hidden",
						zIndex: 2,
						boxShadow: "0 4px 18px rgba(0,0,0,0.13)"
					},
					children: /* @__PURE__ */ jsx("img", {
						src: v.image1 || "/assets/over-ons2-Cfi8JRv3.png",
						alt: "FerroWorks productie",
						style: {
							width: "100%",
							height: "100%",
							objectFit: "cover",
							objectPosition: "center",
							display: "block"
						}
					})
				}), /* @__PURE__ */ jsx("div", {
					className: "ov-img2",
					style: {
						position: "absolute",
						bottom: 0,
						right: 0,
						width: "56%",
						height: "62%",
						overflow: "hidden",
						zIndex: 3,
						boxShadow: "0 4px 20px rgba(0,0,0,0.15)"
					},
					children: /* @__PURE__ */ jsx("img", {
						src: v.image2 || "/assets/over-ons3-B7TQ4OxP.png",
						alt: "FerroWorks medewerker",
						style: {
							width: "100%",
							height: "100%",
							objectFit: "cover",
							objectPosition: "top",
							display: "block"
						}
					})
				})]
			})]
		})]
	});
}
var FALLBACK_SERVICES = [
	"Heldere afspraken, zonder verrassingen.",
	"Totaal ontzorgen van ontwerp tot montage.",
	"Reparatie en onderhoud op locatie.",
	"Advies en ondersteuning bij ontwerp en uitvoerbaarheid.",
	"Ã‰Ã©n partner voor het volledige traject.",
	"Maakbaar, praktisch en doordacht.",
	"Transparant in kosten en planning."
];
function WatWeDoen() {
	const [ref, vis] = useInView$6();
	const { cms } = useCms();
	const { t } = useLanguage();
	const wwd = cms.overOns && cms.overOns.watWeDoen || {};
	const services = wwd.items ? typeof wwd.items === "string" ? wwd.items.split("\n").filter(Boolean) : wwd.items : FALLBACK_SERVICES;
	return /* @__PURE__ */ jsxs("section", {
		style: {
			background: "#fff",
			padding: "80px 0"
		},
		children: [/* @__PURE__ */ jsx("style", { children: `
        .wwd-left  { opacity:0; transform:translateX(-32px); transition: opacity .6s ease, transform .6s ease; }
        .wwd-right { opacity:0; transform:translateX(32px);  transition: opacity .6s .2s ease, transform .6s .2s ease; }
        .wwd-on .wwd-left, .wwd-on .wwd-right { opacity:1; transform:none; }
        @media (max-width: 768px) { .wwd-grid { grid-template-columns: 1fr !important; } }
      ` }), /* @__PURE__ */ jsxs("div", {
			ref,
			className: "max-w-7xl mx-auto px-6 md:px-8 wwd-grid " + (vis ? "wwd-on" : ""),
			style: {
				display: "grid",
				gridTemplateColumns: "1fr 1fr",
				gap: "80px",
				alignItems: "center"
			},
			children: [/* @__PURE__ */ jsxs("div", {
				className: "wwd-left",
				children: [
					/* @__PURE__ */ jsx("p", {
						style: {
							margin: "0 0 12px 0",
							color: "var(--fw-website-primary)",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "11px",
							letterSpacing: "2px",
							textTransform: "uppercase"
						},
						children: t("aboutPage.servicesEyebrow", "OUR SERVICES")
					}),
					/* @__PURE__ */ jsxs("h2", {
						style: {
							margin: "0 0 32px 0",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "clamp(22px, 2.6vw, 34px)",
							textTransform: "uppercase",
							lineHeight: 1.1,
							letterSpacing: "-0.3px"
						},
						children: [
							/* @__PURE__ */ jsx("span", {
								style: { color: "var(--fw-website-primary)" },
								children: t("aboutPage.servicesTitle", "WHAT FERROWORKS")
							}),
							/* @__PURE__ */ jsx("br", {}),
							/* @__PURE__ */ jsx("span", {
								style: { color: "#1c1c1c" },
								children: t("aboutPage.servicesAccent", "DOES FOR YOU")
							})
						]
					}),
					/* @__PURE__ */ jsx("div", {
						style: {
							display: "flex",
							flexDirection: "column",
							gap: "14px"
						},
						children: services.map((s, i) => /* @__PURE__ */ jsxs("div", {
							style: {
								display: "flex",
								alignItems: "flex-start",
								gap: "10px"
							},
							children: [/* @__PURE__ */ jsx(CheckIcon$2, {}), /* @__PURE__ */ jsx("span", {
								style: {
									color: "#555",
									fontSize: "15px",
									lineHeight: 1.6
								},
								children: s
							})]
						}, i))
					})
				]
			}), /* @__PURE__ */ jsx("div", {
				className: "wwd-right",
				style: { position: "relative" },
				children: /* @__PURE__ */ jsx("div", {
					style: {
						position: "relative",
						zIndex: 1,
						overflow: "hidden",
						boxShadow: "0 8px 32px rgba(0,0,0,0.12)"
					},
					children: /* @__PURE__ */ jsx("img", {
						className: "wwd-image",
						src: wwd.image || "/assets/over-ons1-DD0I2h8C.png",
						alt: "FerroWorks productie",
						style: {
							width: "100%",
							height: "340px",
							objectFit: "cover",
							objectPosition: "center",
							display: "block"
						}
					})
				})
			})]
		})]
	});
}
var FALLBACK_DIFFERENTIATORS = [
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
];
function WatOnsAnders() {
	const [ref, vis] = useInView$6();
	const { cms } = useCms();
	const { t } = useLanguage();
	const differentiators = cms.overOns && cms.overOns.andersItems && cms.overOns.andersItems.length ? cms.overOns.andersItems : FALLBACK_DIFFERENTIATORS;
	return /* @__PURE__ */ jsxs("section", {
		style: {
			background: "#f4f4f4",
			padding: "80px 0"
		},
		children: [/* @__PURE__ */ jsx("style", { children: `
        .woa2-head { opacity:0; transform:translateY(-20px); transition: opacity .55s ease, transform .55s ease; }
        .woa2-card { opacity:0; transform:translateY(28px); transition: opacity .55s ease, transform .55s ease; }
        .woa2-on .woa2-head { opacity:1; transform:none; }
        .woa2-on .woa2-card:nth-child(1) { opacity:1; transform:none; transition-delay:.1s; }
        .woa2-on .woa2-card:nth-child(2) { opacity:1; transform:none; transition-delay:.22s; }
        .woa2-on .woa2-card:nth-child(3) { opacity:1; transform:none; transition-delay:.34s; }
      ` }), /* @__PURE__ */ jsxs("div", {
			ref,
			className: "max-w-7xl mx-auto px-6 md:px-8 " + (vis ? "woa2-on" : ""),
			children: [/* @__PURE__ */ jsxs("div", {
				className: "woa2-head",
				style: { marginBottom: "48px" },
				children: [/* @__PURE__ */ jsx("p", {
					style: {
						margin: "0 0 10px 0",
						color: "var(--fw-website-primary)",
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "11px",
						letterSpacing: "2px",
						textTransform: "uppercase"
					},
					children: t("aboutPage.whyEyebrow", "WHY FERROWORKS")
				}), /* @__PURE__ */ jsxs("h2", {
					style: {
						margin: 0,
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "clamp(22px, 2.6vw, 34px)",
						textTransform: "uppercase",
						lineHeight: 1.1,
						letterSpacing: "-0.3px"
					},
					children: [/* @__PURE__ */ jsx("span", {
						style: { color: "#1c1c1c" },
						children: t("aboutPage.whyTitle", "WHAT MAKES US ")
					}), /* @__PURE__ */ jsx("span", {
						style: { color: "var(--fw-website-primary)" },
						children: t("aboutPage.whyAccent", "DIFFERENT")
					})]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "fw-three-col-grid",
				style: {
					display: "grid",
					gridTemplateColumns: "repeat(3, 1fr)",
					gap: "32px"
				},
				children: differentiators.map((d, i) => /* @__PURE__ */ jsxs("div", {
					className: "woa2-card",
					style: {
						background: "#fff",
						padding: "36px 28px",
						borderBottom: "4px solid var(--fw-website-primary)"
					},
					children: [/* @__PURE__ */ jsx("h3", {
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "14px",
							textTransform: "uppercase",
							letterSpacing: "0.2px",
							color: "#1c1c1c",
							margin: "0 0 12px 0",
							lineHeight: 1.25
						},
						children: d.title
					}), /* @__PURE__ */ jsx("p", {
						style: {
							fontSize: "14px",
							color: "#666",
							lineHeight: 1.7,
							margin: 0
						},
						children: d.desc
					})]
				}, i))
			})]
		})]
	});
}
function Certificeringen() {
	const [ref, vis] = useInView$6();
	const { t } = useLanguage();
	const certs = [
		{
			code: t("aboutPage.certs.0.code", "VCA"),
			label: t("aboutPage.certs.0.label", "Safety, health and environment")
		},
		{
			code: t("aboutPage.certs.1.code", "EN-1090"),
			label: t("aboutPage.certs.1.label", "Steel and aluminium structures")
		},
		{
			code: t("aboutPage.certs.2.code", "CE"),
			label: t("aboutPage.certs.2.label", "Conformity and safety standard")
		}
	];
	return /* @__PURE__ */ jsxs("section", {
		style: {
			background: "#fff",
			padding: "72px 0"
		},
		children: [/* @__PURE__ */ jsx("style", { children: `
        .ce2-head { opacity:0; transform:translateY(-18px); transition: opacity .5s ease, transform .5s ease; }
        .ce2-card { opacity:0; transform:translateY(24px); transition: opacity .5s ease, transform .5s ease; }
        .ce2-on .ce2-head { opacity:1; transform:none; }
        .ce2-on .ce2-card:nth-child(1) { opacity:1; transform:none; transition-delay:.08s; }
        .ce2-on .ce2-card:nth-child(2) { opacity:1; transform:none; transition-delay:.2s; }
        .ce2-on .ce2-card:nth-child(3) { opacity:1; transform:none; transition-delay:.32s; }
      ` }), /* @__PURE__ */ jsxs("div", {
			ref,
			className: "max-w-7xl mx-auto px-6 md:px-8 " + (vis ? "ce2-on" : ""),
			children: [/* @__PURE__ */ jsxs("div", {
				className: "ce2-head",
				style: { marginBottom: "48px" },
				children: [/* @__PURE__ */ jsx("p", {
					style: {
						margin: "0 0 10px 0",
						color: "var(--fw-website-primary)",
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "11px",
						letterSpacing: "2px",
						textTransform: "uppercase"
					},
					children: t("aboutPage.certEyebrow", "OUR CERTIFICATIONS")
				}), /* @__PURE__ */ jsxs("h2", {
					style: {
						margin: 0,
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "clamp(22px, 2.6vw, 34px)",
						textTransform: "uppercase",
						lineHeight: 1.1,
						letterSpacing: "-0.3px"
					},
					children: [/* @__PURE__ */ jsx("span", {
						style: { color: "#1c1c1c" },
						children: t("aboutPage.certTitle", "CERTIFIED ")
					}), /* @__PURE__ */ jsx("span", {
						style: { color: "var(--fw-website-primary)" },
						children: t("aboutPage.certAccent", "VCA, EN-1090 & CE")
					})]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "fw-three-col-grid",
				style: {
					display: "grid",
					gridTemplateColumns: "repeat(3, 1fr)",
					gap: "24px"
				},
				children: certs.map((c, i) => /* @__PURE__ */ jsxs("div", {
					className: "ce2-card",
					style: {
						border: "1.5px solid #e0e0e0",
						padding: "36px 28px",
						display: "flex",
						flexDirection: "column",
						alignItems: "flex-start",
						gap: "10px",
						position: "relative",
						overflow: "hidden"
					},
					children: [
						/* @__PURE__ */ jsx("div", { style: {
							position: "absolute",
							top: 0,
							left: 0,
							width: "4px",
							height: "100%",
							background: "var(--fw-website-primary)"
						} }),
						/* @__PURE__ */ jsx("span", {
							style: {
								fontFamily: "Arial Black, Arial, sans-serif",
								fontWeight: 900,
								fontSize: "26px",
								color: "#1c1c1c",
								letterSpacing: "-0.3px"
							},
							children: c.code
						}),
						/* @__PURE__ */ jsx("span", {
							style: {
								fontSize: "13px",
								color: "#777",
								lineHeight: 1.4
							},
							children: c.label
						}),
						/* @__PURE__ */ jsx("div", { style: {
							width: "32px",
							height: "3px",
							background: "var(--fw-website-primary)",
							marginTop: "4px"
						} })
					]
				}, i))
			})]
		})]
	});
}
function OverOnsPage() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero$4, {}),
		/* @__PURE__ */ jsx(OnsVerhaal, {}),
		/* @__PURE__ */ jsx(WatWeDoen, {}),
		/* @__PURE__ */ jsx(WatOnsAnders, {}),
		/* @__PURE__ */ jsx(UwProjectSection, {}),
		/* @__PURE__ */ jsx(Certificeringen, {}),
		/* @__PURE__ */ jsx(CtaSection, {})
	] });
}
//#endregion
//#region src/pages/ContactPage.jsx
function useInView$5(threshold = .12) {
	const ref = useRef(null);
	const [vis, setVis] = useState(false);
	useEffect(() => {
		const obs = new IntersectionObserver(([e]) => {
			if (e.isIntersecting) setVis(true);
		}, { threshold });
		if (ref.current) obs.observe(ref.current);
		return () => obs.disconnect();
	}, [threshold]);
	return [ref, vis];
}
function PageHero$3() {
	const { cms } = useCms();
	const { t, localizePath } = useLanguage();
	const hero = (cms.contact || {}).hero || {};
	const cmsPage = (cms.pages || []).find((p) => p.key === "contactPage") || {};
	const cmsTitle = cmsPage.heroTitle || "";
	const cmsText = cmsPage.heroSubtitle || "";
	return /* @__PURE__ */ jsxs("section", {
		style: {
			position: "relative",
			width: "100%",
			minHeight: "340px",
			display: "flex",
			alignItems: "center",
			overflow: "hidden",
			background: "#141616"
		},
		children: [
			/* @__PURE__ */ jsx("div", { style: {
				position: "absolute",
				inset: 0,
				backgroundImage: `url(${cms.hero?.image || "/assets/hero-background-a4nmQpHQ.jpeg"})`,
				backgroundSize: "cover",
				backgroundPosition: "center right"
			} }),
			/* @__PURE__ */ jsx("div", { style: {
				position: "absolute",
				inset: 0,
				background: "linear-gradient(90deg, rgba(20,22,22,0.93) 0%, rgba(20,22,22,0.75) 55%, rgba(20,22,22,0.4) 100%)"
			} }),
			/* @__PURE__ */ jsxs("div", {
				className: "relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8",
				style: {
					paddingTop: "64px",
					paddingBottom: "64px"
				},
				children: [
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: "8px",
							marginBottom: "24px"
						},
						children: [
							/* @__PURE__ */ jsx(Link, {
								to: localizePath("/"),
								style: {
									color: "var(--fw-website-primary)",
									fontSize: "13px",
									textDecoration: "none",
									fontWeight: 700,
									letterSpacing: "0.5px",
									textTransform: "uppercase"
								},
								children: t("common.home", "Home")
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "#666",
									fontSize: "13px"
								},
								children: ">"
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "#aaa",
									fontSize: "13px",
									fontWeight: 700,
									letterSpacing: "0.5px",
									textTransform: "uppercase"
								},
								children: t("contactPage.breadcrumb", "Contact")
							})
						]
					}),
					/* @__PURE__ */ jsx("h1", {
						style: {
							margin: "0 0 16px 0",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "clamp(28px, 4vw, 56px)",
							lineHeight: 1.05,
							letterSpacing: "-0.5px",
							textTransform: "uppercase"
						},
						children: cmsTitle ? /* @__PURE__ */ jsx("span", {
							style: { color: "var(--fw-website-primary)" },
							children: cmsTitle
						}) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("span", {
							style: { color: "var(--fw-website-primary)" },
							children: [hero.title1 || "NEEM", " "]
						}), /* @__PURE__ */ jsx("span", {
							style: { color: "#fff" },
							children: hero.title2 || "CONTACT OP"
						})] })
					}),
					/* @__PURE__ */ jsx("p", {
						style: {
							margin: 0,
							color: "#bbb",
							fontSize: "clamp(14px, 1.6vw, 17px)",
							lineHeight: 1.6,
							maxWidth: "520px"
						},
						children: cmsText || hero.subtitle || "Stuur uw tekening op of stel uw vraag. Wij reageren binnen 24 uur."
					}),
					/* @__PURE__ */ jsx("div", { style: {
						width: "56px",
						height: "4px",
						background: "var(--fw-website-primary)",
						marginTop: "28px",
						borderRadius: "2px"
					} })
				]
			})
		]
	});
}
function ContactMain() {
	const [ref, vis] = useInView$5(.08);
	const { cms } = useCms();
	const { t } = useLanguage();
	const c = cms.contact || {};
	const site = cms.site || {};
	const [formData, setFormData] = useState({
		naam: "",
		bedrijf: "",
		email: "",
		telefoon: "",
		bericht: ""
	});
	const [attachment, setAttachment] = useState(null);
	const [submitted, setSubmitted] = useState(false);
	const [sending, setSending] = useState(false);
	const [error, setError] = useState("");
	const tel = site.tel || c.tel || "+31 (0)165 205 601";
	const email = site.email || c.email || "info@ferroworks.nl";
	const adres = site.adres || c.adres || "Rijneveld 83a\n2771 XW Boskoop, Netherlands";
	const openingstijden = c.openingstijden ? c.openingstijden.split("\n").map((line) => {
		const parts = line.split(":");
		const time = parts.slice(1).join(":").trim();
		return [parts[0].trim(), time];
	}).filter((p) => p[0]) : [
		["Maandag – Vrijdag", "07:30 – 17:00"],
		["Zaterdag", "Op afspraak"],
		["Zondag", "Gesloten"]
	];
	function handleChange(e) {
		setFormData((prev) => ({
			...prev,
			[e.target.name]: e.target.value
		}));
	}
	async function handleSubmit(e) {
		e.preventDefault();
		setSending(true);
		setError("");
		try {
			const payload = new FormData();
			payload.append("naam", formData.naam);
			payload.append("bedrijf", formData.bedrijf);
			payload.append("email", formData.email);
			payload.append("telefoon", formData.telefoon);
			payload.append("bericht", formData.bericht);
			if (attachment) payload.append("attachment", attachment);
			await api.submitContact(payload);
			setSending(false);
			setSubmitted(true);
		} catch (err) {
			setSending(false);
			setError(err.message || t("contactPage.error", "Sending failed."));
		}
	}
	const inputStyle = {
		width: "100%",
		background: "#f4f4f4",
		border: "1.5px solid #e0e0e0",
		padding: "14px 16px",
		fontSize: "14px",
		color: "#1c1c1c",
		outline: "none",
		fontFamily: "Arial, sans-serif",
		boxSizing: "border-box",
		transition: "border-color .2s"
	};
	const labelStyle = {
		fontFamily: "Arial Black, Arial, sans-serif",
		fontWeight: 900,
		fontSize: "11px",
		letterSpacing: "1.2px",
		textTransform: "uppercase",
		color: "#444",
		display: "block",
		marginBottom: "6px"
	};
	return /* @__PURE__ */ jsxs("section", {
		style: {
			background: "#fff",
			padding: "80px 0"
		},
		children: [/* @__PURE__ */ jsx("style", { children: `
        .cm-form  { opacity:0; transform:translateX(-32px); transition: opacity .65s ease, transform .65s ease; }
        .cm-info  { opacity:0; transform:translateX(32px);  transition: opacity .65s .15s ease, transform .65s .15s ease; }
        .cm-on .cm-form, .cm-on .cm-info { opacity:1; transform:none; }
        .fw-input:focus { border-color: var(--fw-website-primary) !important; }
        @media (max-width: 768px) { .cm-grid { grid-template-columns: 1fr !important; } }
      ` }), /* @__PURE__ */ jsxs("div", {
			ref,
			className: "max-w-7xl mx-auto px-6 md:px-8 cm-grid " + (vis ? "cm-on" : ""),
			style: {
				display: "grid",
				gridTemplateColumns: "1.1fr 0.9fr",
				gap: "72px",
				alignItems: "start"
			},
			children: [/* @__PURE__ */ jsxs("div", {
				className: "cm-form",
				children: [
					/* @__PURE__ */ jsx("p", {
						style: {
							margin: "0 0 12px 0",
							color: "var(--fw-website-primary)",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "11px",
							letterSpacing: "2px",
							textTransform: "uppercase"
						},
						children: t("contactPage.sendMessage", "SEND A MESSAGE")
					}),
					/* @__PURE__ */ jsxs("h2", {
						style: {
							margin: "0 0 36px 0",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "clamp(22px, 2.4vw, 30px)",
							lineHeight: 1.1,
							textTransform: "uppercase",
							letterSpacing: "-0.3px"
						},
						children: [/* @__PURE__ */ jsx("span", {
							style: { color: "#1c1c1c" },
							children: t("contactPage.replyWithin", "WE RESPOND ")
						}), /* @__PURE__ */ jsx("span", {
							style: { color: "var(--fw-website-primary)" },
							children: t("contactPage.replyWithinAccent", "WITHIN 24 HOURS")
						})]
					}),
					submitted ? /* @__PURE__ */ jsxs("div", {
						style: {
							background: "#f4f4f4",
							borderLeft: "4px solid var(--fw-website-primary)",
							padding: "32px 28px"
						},
						children: [/* @__PURE__ */ jsx("div", {
							style: {
								fontFamily: "Arial Black, Arial, sans-serif",
								fontWeight: 900,
								fontSize: "18px",
								color: "#1c1c1c",
								textTransform: "uppercase",
								marginBottom: "10px"
							},
							children: t("contactPage.successTitle", "Message received!")
						}), /* @__PURE__ */ jsx("p", {
							style: {
								color: "#555",
								fontSize: "15px",
								lineHeight: 1.7,
								margin: 0
							},
							children: t("contactPage.successText", "Thank you for your message. We will get back to you as soon as possible.")
						})]
					}) : /* @__PURE__ */ jsxs("form", {
						onSubmit: handleSubmit,
						style: {
							display: "flex",
							flexDirection: "column",
							gap: "20px"
						},
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "form-row",
								style: {
									display: "grid",
									gridTemplateColumns: "1fr 1fr",
									gap: "16px"
								},
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									style: labelStyle,
									children: t("contactPage.fieldName", "Name *")
								}), /* @__PURE__ */ jsx("input", {
									className: "fw-input",
									style: inputStyle,
									type: "text",
									name: "naam",
									value: formData.naam,
									onChange: handleChange,
									placeholder: t("contactPage.placeholderName", "Your name"),
									required: true
								})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									style: labelStyle,
									children: t("contactPage.fieldCompany", "Company")
								}), /* @__PURE__ */ jsx("input", {
									className: "fw-input",
									style: inputStyle,
									type: "text",
									name: "bedrijf",
									value: formData.bedrijf,
									onChange: handleChange,
									placeholder: t("contactPage.placeholderCompany", "Your company name")
								})] })]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "form-row",
								style: {
									display: "grid",
									gridTemplateColumns: "1fr 1fr",
									gap: "16px"
								},
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									style: labelStyle,
									children: t("contactPage.fieldEmail", "Email address *")
								}), /* @__PURE__ */ jsx("input", {
									className: "fw-input",
									style: inputStyle,
									type: "email",
									name: "email",
									value: formData.email,
									onChange: handleChange,
									placeholder: t("contactPage.placeholderEmail", "your@email.com"),
									required: true
								})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									style: labelStyle,
									children: t("contactPage.fieldPhone", "Phone")
								}), /* @__PURE__ */ jsx("input", {
									className: "fw-input",
									style: inputStyle,
									type: "tel",
									name: "telefoon",
									value: formData.telefoon,
									onChange: handleChange,
									placeholder: t("contactPage.placeholderPhone", "+31 ...")
								})] })]
							}),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								style: labelStyle,
								children: t("contactPage.fieldMessage", "Message *")
							}), /* @__PURE__ */ jsx("textarea", {
								className: "fw-input",
								style: {
									...inputStyle,
									resize: "vertical",
									minHeight: "140px"
								},
								name: "bericht",
								value: formData.bericht,
								onChange: handleChange,
								placeholder: t("contactPage.placeholderMessage", "Describe your project or question..."),
								required: true
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								style: labelStyle,
								children: t("contactPage.fieldAttachment", "Drawing / attachment")
							}), /* @__PURE__ */ jsxs("div", {
								style: {
									border: "1.5px dashed #ccc",
									background: "#f9f9f9",
									padding: "20px 16px",
									textAlign: "center",
									cursor: "pointer",
									position: "relative"
								},
								children: [
									/* @__PURE__ */ jsx("input", {
										type: "file",
										accept: ".pdf,.dwg,.dxf,.jpg,.jpeg,.png",
										onChange: (e) => setAttachment(e.target.files?.[0] || null),
										style: {
											position: "absolute",
											inset: 0,
											opacity: 0,
											cursor: "pointer",
											width: "100%",
											height: "100%"
										}
									}),
									/* @__PURE__ */ jsxs("svg", {
										width: "28",
										height: "28",
										viewBox: "0 0 24 24",
										fill: "none",
										style: { margin: "0 auto 8px" },
										children: [
											/* @__PURE__ */ jsx("path", {
												d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
												stroke: "var(--fw-website-primary)",
												strokeWidth: "2",
												strokeLinecap: "round",
												strokeLinejoin: "round"
											}),
											/* @__PURE__ */ jsx("polyline", {
												points: "17 8 12 3 7 8",
												stroke: "var(--fw-website-primary)",
												strokeWidth: "2",
												strokeLinecap: "round",
												strokeLinejoin: "round"
											}),
											/* @__PURE__ */ jsx("line", {
												x1: "12",
												y1: "3",
												x2: "12",
												y2: "15",
												stroke: "var(--fw-website-primary)",
												strokeWidth: "2",
												strokeLinecap: "round"
											})
										]
									}),
									/* @__PURE__ */ jsxs("p", {
										style: {
											fontSize: "13px",
											color: "#888",
											margin: 0
										},
										children: [t("contactPage.uploadPrompt", "Drop a file or "), /* @__PURE__ */ jsx("span", {
											style: {
												color: "var(--fw-website-primary)",
												fontWeight: 700
											},
											children: t("contactPage.uploadAction", "click to upload")
										})]
									}),
									/* @__PURE__ */ jsx("p", {
										style: {
											fontSize: "11px",
											color: "#bbb",
											margin: "4px 0 0"
										},
										children: attachment ? attachment.name : t("contactPage.uploadTypes", "PDF, DWG, DXF, JPG, PNG")
									})
								]
							})] }),
							error && /* @__PURE__ */ jsx("div", {
								style: {
									color: "#dc2626",
									fontSize: "13px"
								},
								children: error
							}),
							/* @__PURE__ */ jsx("button", {
								type: "submit",
								disabled: sending,
								style: {
									fontFamily: "Arial Black, Arial, sans-serif",
									fontWeight: 900,
									fontSize: "13px",
									textTransform: "uppercase",
									letterSpacing: "0.8px",
									color: "#1c1c1c",
									background: sending ? "var(--fw-website-primary-strong)" : "var(--fw-website-primary)",
									border: "none",
									padding: "18px 40px",
									cursor: sending ? "default" : "pointer",
									transition: "background .2s",
									alignSelf: "flex-start"
								},
								onMouseEnter: (e) => {
									if (!sending) e.currentTarget.style.background = "var(--fw-website-primary-strong)";
								},
								onMouseLeave: (e) => {
									if (!sending) e.currentTarget.style.background = "var(--fw-website-primary)";
								},
								children: sending ? t("contactPage.sending", "SENDING...") : t("contactPage.send", "SEND MESSAGE")
							})
						]
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "cm-info",
				style: {
					display: "flex",
					flexDirection: "column",
					gap: "0"
				},
				children: [
					/* @__PURE__ */ jsx("p", {
						style: {
							margin: "0 0 12px 0",
							color: "var(--fw-website-primary)",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "11px",
							letterSpacing: "2px",
							textTransform: "uppercase"
						},
						children: t("contactPage.details", "CONTACT DETAILS")
					}),
					/* @__PURE__ */ jsxs("h2", {
						style: {
							margin: "0 0 36px 0",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "clamp(22px, 2.4vw, 30px)",
							lineHeight: 1.1,
							textTransform: "uppercase",
							letterSpacing: "-0.3px"
						},
						children: [/* @__PURE__ */ jsx("span", {
							style: { color: "#1c1c1c" },
							children: t("contactPage.reachable", "DIRECTLY ")
						}), /* @__PURE__ */ jsx("span", {
							style: { color: "var(--fw-website-primary)" },
							children: t("contactPage.reachableAccent", "AVAILABLE")
						})]
					}),
					[
						{
							icon: /* @__PURE__ */ jsx("svg", {
								width: "22",
								height: "22",
								viewBox: "0 0 24 24",
								fill: "none",
								children: /* @__PURE__ */ jsx("path", {
									d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.1 11.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z",
									stroke: "var(--fw-website-primary)",
									strokeWidth: "2",
									strokeLinecap: "round",
									strokeLinejoin: "round"
								})
							}),
							label: t("contactPage.phone", "Phone"),
							value: tel,
							href: `tel:${tel.replace(/[\s()]/g, "")}`
						},
						{
							icon: /* @__PURE__ */ jsxs("svg", {
								width: "22",
								height: "22",
								viewBox: "0 0 24 24",
								fill: "none",
								children: [/* @__PURE__ */ jsx("path", {
									d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z",
									stroke: "var(--fw-website-primary)",
									strokeWidth: "2",
									strokeLinecap: "round",
									strokeLinejoin: "round"
								}), /* @__PURE__ */ jsx("polyline", {
									points: "22,6 12,13 2,6",
									stroke: "var(--fw-website-primary)",
									strokeWidth: "2",
									strokeLinecap: "round",
									strokeLinejoin: "round"
								})]
							}),
							label: t("contactPage.email", "Email"),
							value: email,
							href: `mailto:${email}`
						},
						{
							icon: /* @__PURE__ */ jsxs("svg", {
								width: "22",
								height: "22",
								viewBox: "0 0 24 24",
								fill: "none",
								children: [/* @__PURE__ */ jsx("path", {
									d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z",
									stroke: "var(--fw-website-primary)",
									strokeWidth: "2",
									strokeLinecap: "round",
									strokeLinejoin: "round"
								}), /* @__PURE__ */ jsx("circle", {
									cx: "12",
									cy: "10",
									r: "3",
									stroke: "var(--fw-website-primary)",
									strokeWidth: "2"
								})]
							}),
							label: t("contactPage.address", "Address"),
							value: adres,
							href: `https://maps.google.com/?q=${encodeURIComponent(adres.replace(/\n/g, " "))}`
						}
					].map((item, i) => /* @__PURE__ */ jsxs("a", {
						href: item.href,
						target: item.label === "Adres" ? "_blank" : void 0,
						rel: item.label === "Adres" ? "noopener noreferrer" : void 0,
						style: {
							display: "flex",
							alignItems: "flex-start",
							gap: "16px",
							padding: "24px 0",
							borderBottom: "1px solid #eee",
							textDecoration: "none"
						},
						onMouseEnter: (e) => e.currentTarget.style.opacity = "0.75",
						onMouseLeave: (e) => e.currentTarget.style.opacity = "1",
						children: [/* @__PURE__ */ jsx("div", {
							style: {
								width: "44px",
								height: "44px",
								background: "#f4f4f4",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								flexShrink: 0
							},
							children: item.icon
						}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
							style: {
								fontFamily: "Arial Black, Arial, sans-serif",
								fontWeight: 900,
								fontSize: "11px",
								letterSpacing: "1.5px",
								textTransform: "uppercase",
								color: "#999",
								marginBottom: "4px"
							},
							children: item.label
						}), /* @__PURE__ */ jsx("div", {
							style: {
								fontFamily: "Arial Black, Arial, sans-serif",
								fontWeight: 900,
								fontSize: "15px",
								color: "#1c1c1c",
								whiteSpace: "pre-line",
								lineHeight: 1.5
							},
							children: item.value
						})] })]
					}, i)),
					/* @__PURE__ */ jsxs("div", {
						style: {
							marginTop: "32px",
							background: "#f4f4f4",
							padding: "24px 24px"
						},
						children: [/* @__PURE__ */ jsx("div", {
							style: {
								fontFamily: "Arial Black, Arial, sans-serif",
								fontWeight: 900,
								fontSize: "11px",
								letterSpacing: "2px",
								textTransform: "uppercase",
								color: "var(--fw-website-primary)",
								marginBottom: "16px"
							},
							children: t("contactPage.hours", "OPENING HOURS")
						}), openingstijden.map(([dag, tijd], i) => /* @__PURE__ */ jsxs("div", {
							style: {
								display: "flex",
								justifyContent: "space-between",
								alignItems: "center",
								padding: "8px 0",
								borderBottom: i < openingstijden.length - 1 ? "1px solid #e4e4e4" : "none"
							},
							children: [/* @__PURE__ */ jsx("span", {
								style: {
									fontSize: "13px",
									color: "#555"
								},
								children: dag
							}), /* @__PURE__ */ jsx("span", {
								style: {
									fontFamily: "Arial Black, Arial, sans-serif",
									fontWeight: 900,
									fontSize: "13px",
									color: "#1c1c1c"
								},
								children: tijd
							})]
						}, i))]
					})
				]
			})]
		})]
	});
}
function MapSection() {
	const { cms } = useCms();
	const { t } = useLanguage();
	const c = cms.contact || {};
	const adres = (cms.site || {}).adres || c.adres || "Rijneveld 83a\n2771 XW Boskoop, Netherlands";
	const mapSrc = c.mapEmbed || "https://www.google.com/maps?q=Rijneveld+83a,+2771+XW+Boskoop,+Netherlands&z=17&output=embed";
	return /* @__PURE__ */ jsx("section", {
		style: {
			background: "#f4f4f4",
			padding: "0"
		},
		children: /* @__PURE__ */ jsxs("div", {
			style: {
				width: "100%",
				height: "420px",
				position: "relative",
				overflow: "hidden"
			},
			children: [/* @__PURE__ */ jsx("iframe", {
				title: t("contactPage.mapTitle", "FerroWorks location"),
				src: mapSrc,
				width: "100%",
				height: "420",
				style: {
					border: 0,
					display: "block",
					filter: "grayscale(0.3)"
				},
				allowFullScreen: "",
				loading: "lazy",
				referrerPolicy: "no-referrer-when-downgrade"
			}), /* @__PURE__ */ jsxs("div", {
				className: "map-badge",
				style: {
					position: "absolute",
					top: "24px",
					left: "24px",
					background: "#1c1c1c",
					padding: "14px 20px",
					display: "flex",
					alignItems: "center",
					gap: "10px"
				},
				children: [/* @__PURE__ */ jsx("div", { style: {
					width: "8px",
					height: "8px",
					background: "var(--fw-website-primary)",
					flexShrink: 0
				} }), /* @__PURE__ */ jsx("span", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "12px",
						textTransform: "uppercase",
						color: "#fff",
						letterSpacing: "0.5px"
					},
					children: adres.replace("\n", " · ")
				})]
			})]
		})
	});
}
function ContactStrip() {
	const [ref, vis] = useInView$5(.2);
	const { cms } = useCms();
	const { t } = useLanguage();
	const c = cms.contact || {};
	const site = cms.site || {};
	const tel = site.tel || c.tel || "+31 (0)165 205 601";
	const email = site.email || c.email || "info@ferroworks.nl";
	const adres = site.adres || c.adres || "Rijneveld 83a\n2771 XW Boskoop, Netherlands";
	const items = [
		{
			icon: /* @__PURE__ */ jsx("svg", {
				width: "28",
				height: "28",
				viewBox: "0 0 24 24",
				fill: "none",
				children: /* @__PURE__ */ jsx("path", {
					d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.1 11.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z",
					stroke: "var(--fw-website-primary)",
					strokeWidth: "2",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			}),
			title: t("contactPage.call", "CALL"),
			value: tel,
			href: `tel:${tel.replace(/[\s()]/g, "")}`
		},
		{
			icon: /* @__PURE__ */ jsxs("svg", {
				width: "28",
				height: "28",
				viewBox: "0 0 24 24",
				fill: "none",
				children: [/* @__PURE__ */ jsx("path", {
					d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z",
					stroke: "var(--fw-website-primary)",
					strokeWidth: "2",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				}), /* @__PURE__ */ jsx("polyline", {
					points: "22,6 12,13 2,6",
					stroke: "var(--fw-website-primary)",
					strokeWidth: "2",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})]
			}),
			title: t("contactPage.mail", "EMAIL"),
			value: email,
			href: `mailto:${email}`
		},
		{
			icon: /* @__PURE__ */ jsxs("svg", {
				width: "28",
				height: "28",
				viewBox: "0 0 24 24",
				fill: "none",
				children: [/* @__PURE__ */ jsx("path", {
					d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z",
					stroke: "var(--fw-website-primary)",
					strokeWidth: "2",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				}), /* @__PURE__ */ jsx("circle", {
					cx: "12",
					cy: "10",
					r: "3",
					stroke: "var(--fw-website-primary)",
					strokeWidth: "2"
				})]
			}),
			title: t("contactPage.visit", "VISIT"),
			value: adres,
			href: `https://maps.google.com/?q=${encodeURIComponent(adres.replace(/\n/g, " "))}`
		}
	];
	return /* @__PURE__ */ jsxs("section", {
		style: {
			background: "#1c1c1c",
			padding: "52px 0"
		},
		children: [/* @__PURE__ */ jsx("style", { children: `
        .cs-item { opacity:0; transform:translateY(16px); transition: opacity .5s ease, transform .5s ease; }
        .cs-on .cs-item:nth-child(1) { opacity:1; transform:none; transition-delay:.0s; }
        .cs-on .cs-item:nth-child(2) { opacity:1; transform:none; transition-delay:.12s; }
        .cs-on .cs-item:nth-child(3) { opacity:1; transform:none; transition-delay:.24s; }
      ` }), /* @__PURE__ */ jsx("div", {
			ref,
			className: "max-w-7xl mx-auto px-6 md:px-8 contact-strip-grid " + (vis ? "cs-on" : ""),
			style: {
				display: "grid",
				gridTemplateColumns: "repeat(3, 1fr)",
				gap: "0",
				alignItems: "stretch"
			},
			children: items.map((item, i) => /* @__PURE__ */ jsxs("a", {
				href: item.href,
				target: item.title === "BEZOEKEN" ? "_blank" : void 0,
				rel: item.title === "BEZOEKEN" ? "noopener noreferrer" : void 0,
				className: "cs-item",
				style: {
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					gap: "12px",
					padding: "36px 24px",
					textDecoration: "none",
					borderRight: i < 2 ? "1px solid #333" : "none",
					transition: "background .2s"
				},
				onMouseEnter: (e) => e.currentTarget.style.background = "#252525",
				onMouseLeave: (e) => e.currentTarget.style.background = "transparent",
				children: [
					item.icon,
					/* @__PURE__ */ jsx("div", {
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "12px",
							letterSpacing: "1.5px",
							textTransform: "uppercase",
							color: "#888"
						},
						children: item.title
					}),
					/* @__PURE__ */ jsx("div", {
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "15px",
							color: "#fff",
							textAlign: "center",
							whiteSpace: "pre-line",
							lineHeight: 1.5
						},
						children: item.value
					})
				]
			}, i))
		})]
	});
}
function ContactPage() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero$3, {}),
		/* @__PURE__ */ jsx(ContactMain, {}),
		/* @__PURE__ */ jsx(MapSection, {}),
		/* @__PURE__ */ jsx(ContactStrip, {})
	] });
}
//#endregion
//#region src/pages/BlogPage.jsx
var BLOG_FALLBACK_IMAGES$1 = [
	kwaliteitscontrole_lassen_featured_300x225_default,
	Offshore_constructie_300x190_default,
	Afwerking_staalconstructie_met_natlak_300x225_default,
	lascertificaat_verplicht_featured_300x158_default,
	over_ons1_default,
	over_ons2_default
];
function useInView$4(threshold = .1) {
	const ref = useRef(null);
	const [vis, setVis] = useState(false);
	useEffect(() => {
		const obs = new IntersectionObserver(([e]) => {
			if (e.isIntersecting) setVis(true);
		}, { threshold });
		if (ref.current) obs.observe(ref.current);
		return () => obs.disconnect();
	}, [threshold]);
	return [ref, vis];
}
var FALLBACK_POSTS$1 = [
	{
		id: 1,
		category: "Vakmanschap",
		date: "8 april 2026",
		readTime: "4 min",
		title: "Waarom kwaliteitscontrole bij lassen het verschil maakt",
		excerpt: "In de metaalbewerking is lassen een van de meest kritische processen. Een kleine fout in de las kan grote gevolgen hebben voor de veiligheid en levensduur van een constructie. Ontdek hoe FerroWorks kwaliteitscontrole inzet als standaard â€” niet als uitzondering.",
		img: kwaliteitscontrole_lassen_featured_300x225_default,
		featured: true
	},
	{
		id: 2,
		category: "Offshore",
		date: "1 april 2026",
		readTime: "5 min",
		title: "Staalconstructies voor offshore: eisen en uitdagingen",
		excerpt: "Offshore staalwerk staat bloot aan extreme omstandigheden: zout water, hoge druk en constante mechanische belasting. Wij leggen uit welke materialen en coatings wij inzetten voor duurzame offshore constructies.",
		img: Offshore_constructie_300x190_default,
		featured: false
	},
	{
		id: 3,
		category: "Afwerking",
		date: "24 maart 2026",
		readTime: "3 min",
		title: "Natlak vs. poedercoating: wat past bij uw project?",
		excerpt: "De keuze tussen natlak en poedercoating heeft invloed op zowel de uitstraling als de beschermingsgraad van een staalconstructie. We zetten de voor- en nadelen van beide methoden op een rij.",
		img: Afwerking_staalconstructie_met_natlak_300x225_default,
		featured: false
	},
	{
		id: 4,
		category: "Certificering",
		date: "17 maart 2026",
		readTime: "6 min",
		title: "Lascertificaat verplicht? Alles wat u moet weten over EN-1090",
		excerpt: "Sinds de invoering van de EN-1090 norm is een lascertificaat voor veel staalconstructies verplicht. Maar wat houdt dat precies in, en wanneer is het van toepassing? FerroWorks legt het u helder uit.",
		img: lascertificaat_verplicht_featured_300x158_default,
		featured: false
	},
	{
		id: 5,
		category: "Productie",
		date: "10 maart 2026",
		readTime: "4 min",
		title: "Van tekening tot product: zo werkt ons productieproces",
		excerpt: "Hoe gaat een metaalproject van CAD-tekening naar afgewerkt product? We nemen u stap voor stap mee door het productieproces van FerroWorks: van intake en engineering tot productie, afwerking en montage.",
		img: over_ons1_default,
		featured: false
	},
	{
		id: 6,
		category: "Industrie",
		date: "3 maart 2026",
		readTime: "5 min",
		title: "Maatwerk staal voor de industrie: 5 veelgemaakte fouten vermeden",
		excerpt: "Bij industrieel staalmaatwerk gaat het soms mis â€” niet door slechte intenties, maar door gebrek aan kennis of slechte communicatie. We bespreken vijf veelgemaakte fouten en hoe u ze kunt voorkomen.",
		img: over_ons2_default,
		featured: false
	}
];
function PageHero$2() {
	const { t, localizePath } = useLanguage();
	const { cms } = useCms();
	const blogPage = (cms.pages || []).find((p) => p.key === "blog") || {};
	const cmsTitle = blogPage.heroTitle || "";
	const cmsText = blogPage.heroSubtitle || "";
	return /* @__PURE__ */ jsxs("section", {
		style: {
			position: "relative",
			width: "100%",
			minHeight: "340px",
			display: "flex",
			alignItems: "center",
			overflow: "hidden",
			background: "#141616"
		},
		children: [
			/* @__PURE__ */ jsx("div", { style: {
				position: "absolute",
				inset: 0,
				backgroundImage: `url(${cms.hero?.image || "/assets/hero-background-a4nmQpHQ.jpeg"})`,
				backgroundSize: "cover",
				backgroundPosition: "center right"
			} }),
			/* @__PURE__ */ jsx("div", { style: {
				position: "absolute",
				inset: 0,
				background: "linear-gradient(90deg, rgba(20,22,22,0.93) 0%, rgba(20,22,22,0.75) 55%, rgba(20,22,22,0.4) 100%)"
			} }),
			/* @__PURE__ */ jsxs("div", {
				className: "relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8",
				style: {
					paddingTop: "64px",
					paddingBottom: "64px"
				},
				children: [
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: "8px",
							marginBottom: "24px"
						},
						children: [
							/* @__PURE__ */ jsx(Link, {
								to: localizePath("/"),
								style: {
									color: "var(--fw-website-primary)",
									fontSize: "13px",
									textDecoration: "none",
									fontWeight: 700,
									letterSpacing: "0.5px",
									textTransform: "uppercase"
								},
								children: t("common.home", "Home")
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "#666",
									fontSize: "13px"
								},
								children: ">"
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "#aaa",
									fontSize: "13px",
									fontWeight: 700,
									letterSpacing: "0.5px",
									textTransform: "uppercase"
								},
								children: t("nav.blog", "Project")
							})
						]
					}),
					/* @__PURE__ */ jsx("h1", {
						style: {
							margin: "0 0 16px 0",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "clamp(28px, 4vw, 56px)",
							lineHeight: 1.05,
							letterSpacing: "-0.5px",
							textTransform: "uppercase"
						},
						children: cmsTitle ? /* @__PURE__ */ jsx("span", {
							style: { color: "var(--fw-website-primary)" },
							children: cmsTitle
						}) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", {
							style: { color: "var(--fw-website-primary)" },
							children: t("blogPage.heroTitle", "KENNIS & ")
						}), /* @__PURE__ */ jsx("span", {
							style: { color: "#fff" },
							children: t("blogPage.heroAccent", "INZICHTEN")
						})] })
					}),
					/* @__PURE__ */ jsx("p", {
						style: {
							margin: 0,
							color: "#bbb",
							fontSize: "clamp(14px, 1.6vw, 17px)",
							lineHeight: 1.6,
							maxWidth: "520px"
						},
						children: cmsText || t("blogPage.heroText", "Vakartikelen, projectverhalen en technische inzichten vanuit de dagelijkse praktijk van FerroWorks.")
					}),
					/* @__PURE__ */ jsx("div", { style: {
						width: "56px",
						height: "4px",
						background: "var(--fw-website-primary)",
						marginTop: "28px",
						borderRadius: "2px"
					} })
				]
			})
		]
	});
}
function FeaturedPost({ post, imgSrc }) {
	const [ref, vis] = useInView$4();
	const { t, localizePath } = useLanguage();
	return /* @__PURE__ */ jsxs("section", {
		style: {
			background: "#f4f4f4",
			padding: "72px 0"
		},
		children: [/* @__PURE__ */ jsx("style", { children: `
        .fp-left  { opacity:0; transform:translateX(-32px); transition: opacity .65s ease, transform .65s ease; }
        .fp-right { opacity:0; transform:translateX(32px);  transition: opacity .65s .15s ease, transform .65s .15s ease; }
        .fp-on .fp-left, .fp-on .fp-right { opacity:1; transform:none; }
        @media (max-width: 768px) { .fp-grid { grid-template-columns: 1fr !important; } }
      ` }), /* @__PURE__ */ jsxs("div", {
			ref,
			className: "max-w-7xl mx-auto px-6 md:px-8 fp-grid " + (vis ? "fp-on" : ""),
			style: {
				display: "grid",
				gridTemplateColumns: "1.2fr 1fr",
				gap: "64px",
				alignItems: "center"
			},
			children: [/* @__PURE__ */ jsxs("div", {
				className: "fp-left",
				style: {
					position: "relative",
					overflow: "hidden"
				},
				children: [
					/* @__PURE__ */ jsx("div", { style: {
						position: "absolute",
						top: "-12px",
						left: "-12px",
						width: "64px",
						height: "64px",
						background: "var(--fw-website-primary)",
						zIndex: 0
					} }),
					/* @__PURE__ */ jsx("img", {
						className: "fp-image",
						src: imgSrc,
						alt: post.title,
						style: {
							position: "relative",
							zIndex: 1,
							width: "100%",
							height: "400px",
							objectFit: "cover",
							display: "block",
							boxShadow: "0 8px 32px rgba(0,0,0,0.14)"
						}
					}),
					/* @__PURE__ */ jsx("div", {
						style: {
							position: "absolute",
							bottom: "20px",
							left: "20px",
							zIndex: 2,
							background: "var(--fw-website-primary)",
							padding: "6px 14px"
						},
						children: /* @__PURE__ */ jsx("span", {
							style: {
								fontFamily: "Arial Black, Arial, sans-serif",
								fontWeight: 900,
								fontSize: "11px",
								textTransform: "uppercase",
								letterSpacing: "1px",
								color: "#1c1c1c"
							},
							children: t("blogPage.featured", "Featured")
						})
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "fp-right",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "fp-meta",
						style: {
							display: "flex",
							alignItems: "center",
							gap: "12px",
							marginBottom: "16px"
						},
						children: /* @__PURE__ */ jsx("span", {
							style: {
								background: "#1c1c1c",
								color: "var(--fw-website-primary)",
								fontFamily: "Arial Black, Arial, sans-serif",
								fontWeight: 900,
								fontSize: "10px",
								letterSpacing: "1.5px",
								textTransform: "uppercase",
								padding: "4px 10px"
							},
							children: post.category
						})
					}),
					/* @__PURE__ */ jsx("h2", {
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "clamp(20px, 2.4vw, 28px)",
							lineHeight: 1.15,
							letterSpacing: "-0.3px",
							color: "#1c1c1c",
							textTransform: "uppercase",
							margin: "0 0 20px 0"
						},
						children: post.title
					}),
					/* @__PURE__ */ jsx("p", {
						style: {
							color: "#555",
							fontSize: "15px",
							lineHeight: 1.75,
							margin: "0 0 32px 0"
						},
						children: post.excerpt
					}),
					/* @__PURE__ */ jsx(Link, {
						to: localizePath(`/blog/${post.slug || post.id}`),
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "13px",
							textTransform: "uppercase",
							letterSpacing: "0.5px",
							color: "#1c1c1c",
							background: "var(--fw-website-primary)",
							padding: "16px 32px",
							textDecoration: "none",
							display: "inline-block",
							transition: "background .2s"
						},
						onMouseEnter: (e) => e.currentTarget.style.background = "var(--fw-website-primary-strong)",
						onMouseLeave: (e) => e.currentTarget.style.background = "var(--fw-website-primary)",
						children: t("common.readArticle", "READ ARTICLE")
					})
				]
			})]
		})]
	});
}
function BlogCard({ post, imgSrc, delay = 0 }) {
	const { t, localizePath } = useLanguage();
	return /* @__PURE__ */ jsxs("div", {
		className: "blog-card",
		style: {
			background: "#fff",
			display: "flex",
			flexDirection: "column",
			boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
			transition: "transform .25s ease, box-shadow .25s ease",
			animationDelay: `${delay}s`
		},
		onMouseEnter: (e) => {
			e.currentTarget.style.transform = "translateY(-4px)";
			e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,0.11)";
		},
		onMouseLeave: (e) => {
			e.currentTarget.style.transform = "translateY(0)";
			e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.06)";
		},
		children: [/* @__PURE__ */ jsxs("div", {
			style: {
				position: "relative",
				overflow: "hidden",
				height: "200px"
			},
			children: [/* @__PURE__ */ jsx("img", {
				src: imgSrc,
				alt: post.title,
				style: {
					width: "100%",
					height: "100%",
					objectFit: "cover",
					display: "block",
					transition: "transform .4s ease"
				},
				onMouseEnter: (e) => e.currentTarget.style.transform = "scale(1.04)",
				onMouseLeave: (e) => e.currentTarget.style.transform = "scale(1)"
			}), /* @__PURE__ */ jsx("div", {
				style: {
					position: "absolute",
					top: "14px",
					left: "14px",
					background: "var(--fw-website-primary)",
					padding: "4px 10px"
				},
				children: /* @__PURE__ */ jsx("span", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "10px",
						textTransform: "uppercase",
						letterSpacing: "1px",
						color: "#1c1c1c"
					},
					children: post.category
				})
			})]
		}), /* @__PURE__ */ jsxs("div", {
			style: {
				padding: "28px 24px",
				display: "flex",
				flexDirection: "column",
				flex: 1
			},
			children: [
				/* @__PURE__ */ jsx("h3", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "16px",
						lineHeight: 1.25,
						letterSpacing: "-0.2px",
						color: "#1c1c1c",
						textTransform: "uppercase",
						margin: "0 0 14px 0"
					},
					children: post.title
				}),
				/* @__PURE__ */ jsxs("p", {
					style: {
						color: "#777",
						fontSize: "13.5px",
						lineHeight: 1.7,
						margin: "0 0 24px 0",
						flex: 1
					},
					children: [post.excerpt.substring(0, 120), "..."]
				}),
				/* @__PURE__ */ jsxs(Link, {
					to: localizePath(`/blog/${post.slug || post.id}`),
					style: {
						display: "inline-flex",
						alignItems: "center",
						gap: "6px",
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "12px",
						textTransform: "uppercase",
						letterSpacing: "0.5px",
						color: "var(--fw-website-primary)",
						textDecoration: "none",
						marginTop: "auto"
					},
					onMouseEnter: (e) => e.currentTarget.style.gap = "10px",
					onMouseLeave: (e) => e.currentTarget.style.gap = "6px",
					children: [t("common.readMore", "READ MORE"), /* @__PURE__ */ jsx("svg", {
						width: "14",
						height: "14",
						viewBox: "0 0 24 24",
						fill: "none",
						children: /* @__PURE__ */ jsx("path", {
							d: "M5 12h14M12 5l7 7-7 7",
							stroke: "var(--fw-website-primary)",
							strokeWidth: "2.5",
							strokeLinecap: "round",
							strokeLinejoin: "round"
						})
					})]
				})
			]
		})]
	});
}
function BlogGrid({ posts }) {
	const [ref, vis] = useInView$4(.05);
	const { t } = useLanguage();
	const categories = [
		t("blogPage.categories.all", "All"),
		t("blogPage.categories.craftsmanship", "Craftsmanship"),
		t("blogPage.categories.offshore", "Offshore"),
		t("blogPage.categories.finishing", "Finishing"),
		t("blogPage.categories.certification", "Certification"),
		t("blogPage.categories.production", "Production"),
		t("blogPage.categories.industry", "Industry")
	];
	const [activeCategory, setActiveCategory] = useState(categories[0]);
	const filtered = activeCategory === categories[0] ? posts.filter((p) => !p.featured) : posts.filter((p) => !p.featured && p.category === activeCategory);
	return /* @__PURE__ */ jsxs("section", {
		style: {
			background: "#f4f4f4",
			padding: "72px 0"
		},
		children: [/* @__PURE__ */ jsx("style", { children: `
        .bg-grid { opacity:0; transform:translateY(24px); transition: opacity .6s ease, transform .6s ease; }
        .bg-on .bg-grid { opacity:1; transform:none; }
        .cat-btn { background: transparent; border: 1.5px solid #ddd; cursor: pointer; transition: all .2s; }
        .cat-btn:hover { border-color: var(--fw-website-primary); color: #1c1c1c !important; }
        .cat-btn.active { background: var(--fw-website-primary) !important; border-color: var(--fw-website-primary) !important; color: #1c1c1c !important; }
      ` }), /* @__PURE__ */ jsxs("div", {
			ref,
			className: "max-w-7xl mx-auto px-6 md:px-8 " + (vis ? "bg-on" : ""),
			children: [/* @__PURE__ */ jsxs("div", {
				style: {
					display: "flex",
					alignItems: "flex-end",
					justifyContent: "space-between",
					flexWrap: "wrap",
					gap: "20px",
					marginBottom: "48px"
				},
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
					style: {
						margin: "0 0 10px 0",
						color: "var(--fw-website-primary)",
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "11px",
						letterSpacing: "2px",
						textTransform: "uppercase"
					},
					children: t("blogPage.allArticles", "ALL ARTICLES")
				}), /* @__PURE__ */ jsxs("h2", {
					style: {
						margin: 0,
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "clamp(22px, 2.4vw, 30px)",
						textTransform: "uppercase",
						lineHeight: 1.1,
						letterSpacing: "-0.3px"
					},
					children: [/* @__PURE__ */ jsx("span", {
						style: { color: "#1c1c1c" },
						children: t("blogPage.recentTitle", "RECENT ")
					}), /* @__PURE__ */ jsx("span", {
						style: { color: "var(--fw-website-primary)" },
						children: t("blogPage.recentAccent", "PUBLICATIONS")
					})]
				})] }), /* @__PURE__ */ jsx("div", {
					style: {
						display: "flex",
						flexWrap: "wrap",
						gap: "8px"
					},
					children: categories.map((cat) => /* @__PURE__ */ jsx("button", {
						onClick: () => setActiveCategory(cat),
						className: "cat-btn" + (activeCategory === cat ? " active" : ""),
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "11px",
							letterSpacing: "0.8px",
							textTransform: "uppercase",
							color: activeCategory === cat ? "#1c1c1c" : "#777",
							padding: "8px 16px"
						},
						children: cat
					}, cat))
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "bg-grid fw-three-col-grid",
				style: {
					display: "grid",
					gridTemplateColumns: "repeat(3, 1fr)",
					gap: "28px"
				},
				children: filtered.length > 0 ? filtered.map((post, i) => /* @__PURE__ */ jsx(BlogCard, {
					post,
					imgSrc: post.image || BLOG_FALLBACK_IMAGES$1[i % BLOG_FALLBACK_IMAGES$1.length],
					delay: i * .1
				}, post.id)) : /* @__PURE__ */ jsx("div", {
					style: {
						gridColumn: "1 / -1",
						textAlign: "center",
						padding: "60px 0",
						color: "#aaa",
						fontFamily: "Arial Black, Arial, sans-serif",
						fontSize: "14px",
						textTransform: "uppercase",
						letterSpacing: "1px"
					},
					children: t("blogPage.noResults", "No articles found in this category.")
				})
			})]
		})]
	});
}
function BlogPage() {
	const { cms } = useCms();
	const posts = cms.blog && cms.blog.length ? cms.blog : FALLBACK_POSTS$1;
	const featIdx = posts.findIndex((p) => p.featured);
	const featured = featIdx >= 0 ? posts[featIdx] : null;
	const featuredImgSrc = featured ? featured.image || BLOG_FALLBACK_IMAGES$1[0] : null;
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero$2, {}),
		featured && /* @__PURE__ */ jsx(FeaturedPost, {
			post: featured,
			imgSrc: featuredImgSrc
		}),
		/* @__PURE__ */ jsx(BlogGrid, { posts }),
		/* @__PURE__ */ jsx(CtaSection, {})
	] });
}
//#endregion
//#region src/pages/BlogDetailPage.jsx
var BLOG_FALLBACK_IMAGES = [
	kwaliteitscontrole_lassen_featured_300x225_default,
	Offshore_constructie_300x190_default,
	Afwerking_staalconstructie_met_natlak_300x225_default,
	lascertificaat_verplicht_featured_300x158_default,
	over_ons1_default,
	over_ons2_default
];
function useInView$3(threshold = .1) {
	const ref = useRef(null);
	const [vis, setVis] = useState(false);
	useEffect(() => {
		const obs = new IntersectionObserver(([e]) => {
			if (e.isIntersecting) setVis(true);
		}, { threshold });
		if (ref.current) obs.observe(ref.current);
		return () => obs.disconnect();
	}, [threshold]);
	return [ref, vis];
}
var FALLBACK_POSTS = [
	{
		id: 1,
		category: "Vakmanschap",
		date: "8 april 2026",
		readTime: "4 min",
		title: "Waarom kwaliteitscontrole bij lassen het verschil maakt",
		excerpt: "In de metaalbewerking is lassen een van de meest kritische processen. Een kleine fout in de las kan grote gevolgen hebben voor de veiligheid en levensduur van een constructie. Ontdek hoe FerroWorks kwaliteitscontrole inzet als standaard â€” niet als uitzondering.",
		img: kwaliteitscontrole_lassen_featured_300x225_default,
		featured: true,
		body: [
			{
				type: "intro",
				text: "Lassen is het hart van elke staalconstructie. Of het nu gaat om een industriÃ«le installatie, een offshore platform of een architectonische trap â€” de kwaliteit van de las bepaalt in grote mate hoe lang een constructie meegaat en hoe veilig die is. Bij FerroWorks behandelen we kwaliteitscontrole niet als een afsluiting van het productieproces, maar als een rode draad die door het hele traject loopt."
			},
			{
				type: "h2",
				text: "Wat kan er misgaan bij lassen?"
			},
			{ text: "Een onvolledige doorlassing, poreusheid in het lasmateriaal of een verkeerde electrodekeuze â€” het zijn fouten die met het blote oog niet altijd zichtbaar zijn, maar die onder belasting tot breuk kunnen leiden. Met name bij constructies die dynamische krachten opvangen, zoals kabelgoten, hefconstructies of dragende balken, is een tekortkoming in de las een veiligheidsrisico." },
			{
				type: "h2",
				text: "Hoe werkt kwaliteitscontrole bij FerroWorks?"
			},
			{ text: "Ons kwaliteitsproces bestaat uit meerdere lagen. Elke lasser die bij FerroWorks werkt, is gecertificeerd en werkt volgens vastgestelde lasprocedures (WPS). Tijdens productie worden lasnaden visueel beoordeeld en indien vereist getest via niet-destructief onderzoek (NDO) â€” zoals magnetisch poederonderzoek, penetrantonderzoek of ultrageluidsinspectie." },
			{
				type: "bullets",
				items: [
					"Gecertificeerde lassers conform EN-1090 en VCA",
					"Vastgestelde lasprocedures (WPS) per project",
					"Visuele inspectie na elke lasstap",
					"NDO-testen waar van toepassing",
					"Digitale laslogboeken per constructie"
				]
			},
			{
				type: "h2",
				text: "Waarom EN-1090 zo belangrijk is"
			},
			{ text: "De EN-1090 norm stelt minimumeisen aan de uitvoering van staal- en aluminiumconstructies die op de Europese markt worden gebracht. Voor FerroWorks is dit no-nonsense vakwerk: we werken standaard volgens deze norm, ongeacht of een klant er expliciet om vraagt. Dat zorgt voor een consistent, controleerbaar niveau van uitvoering bij elk project." },
			{
				type: "quote",
				text: "Kwaliteit zit niet in de afronding â€” het zit in elke stap van het proces."
			},
			{
				type: "h2",
				text: "Wat betekent dit voor uw project?"
			},
			{ text: "Als u een project uitbesteedt aan FerroWorks, weet u dat elke las gedocumenteerd is, dat onze lassers gecertificeerd zijn en dat er een duidelijk kwaliteitsprotocol achter uw product zit. Geen verrassingen achteraf, geen discussies over aansprakelijkheid. Gewoon degelijk vakwerk dat u kunt vertrouwen." }
		],
		tags: [
			"Kwaliteit",
			"Lassen",
			"EN-1090",
			"Vakmanschap"
		]
	},
	{
		id: 2,
		category: "Offshore",
		date: "1 april 2026",
		readTime: "5 min",
		title: "Staalconstructies voor offshore: eisen en uitdagingen",
		excerpt: "Offshore staalwerk staat bloot aan extreme omstandigheden: zout water, hoge druk en constante mechanische belasting. Wij leggen uit welke materialen en coatings wij inzetten voor duurzame offshore constructies.",
		img: Offshore_constructie_300x190_default,
		featured: false,
		body: [
			{
				type: "intro",
				text: "De offshore-industrie stelt extreem hoge eisen aan staalconstructies. Waar landgebonden constructies doorgaans beschermd zijn tegen de ergste weersinvloeden, worden offshore constructies continu blootgesteld aan zeewatercorrosie, hoge windkrachten, dynamische belastingen en temperatuurwisselingen. FerroWorks heeft jarenlange ervaring met maatwerk staalwerk voor maritieme en offshore toepassingen."
			},
			{
				type: "h2",
				text: "De vijf grootste uitdagingen bij offshore staalwerk"
			},
			{
				type: "bullets",
				items: [
					"Corrosie door zout zeewatermilieu",
					"Dynamische belastingen door golven en trillingen",
					"Extreme temperatuurwisselingen tussen dag en nacht",
					"Zware montageomstandigheden op locatie",
					"Strenge certificeringseisen (DNVGL, Lloyd's, etc.)"
				]
			},
			{
				type: "h2",
				text: "Materiaalkeuze: staal, RVS of duplex?"
			},
			{ text: "Voor offshore toepassingen is de materiaalkeuze cruciaal. Gewoon constructiestaal (S235 of S355) is prima voor constructies die goed beschermd worden met coatings en regelmatig onderhoud krijgen. RVS (AISI 316L) biedt betere corrosiebestendigheid maar is zwaarder en duurder. Duplex roestvast staal combineert de sterkte van constructiestaal met de corrosiebestendigheid van RVS â€” ideaal voor kritische offshore componenten." },
			{
				type: "h2",
				text: "Coating en corrosiebescherming"
			},
			{ text: "Een goede coating is onmisbaar bij offshore staalwerk. Wij werken met meerlaagse sytemen: een zinkrijke grondlaag, een epoxy-midcoat en een polyurethaan-topcoat. Dit systeem voldoet aan de corrosiviteitscategorie C5 (mariene omgeving) zoals beschreven in ISO 12944. De voorbereiding van het staaloppervlak â€” staalstralen tot Sa2,5 â€” is minstens zo belangrijk als de coating zelf." },
			{
				type: "quote",
				text: "Een offshore constructie is zo sterk als zijn zwakste las â€” en zo duurzaam als zijn coating."
			},
			{
				type: "h2",
				text: "FerroWorks en offshore: wat wij bieden"
			},
			{ text: "Van het ontwerp en engineering op basis van uw specificaties, tot de productie, coatingbehandeling en levering kant-en-klaar op uw locatie. Wij werken nauw samen met onze opdrachtgevers en hun inspectie-engineers om te zorgen dat elk onderdeel aan de gestelde eisen voldoet. Documentatie, materiaalcertificaten en inspectierapporten worden standaard meegeleverd." }
		],
		tags: [
			"Offshore",
			"Corrosie",
			"Coating",
			"Maritiem"
		]
	},
	{
		id: 3,
		category: "Afwerking",
		date: "24 maart 2026",
		readTime: "3 min",
		title: "Natlak vs. poedercoating: wat past bij uw project?",
		excerpt: "De keuze tussen natlak en poedercoating heeft invloed op zowel de uitstraling als de beschermingsgraad van een staalconstructie. We zetten de voor- en nadelen van beide methoden op een rij.",
		img: Afwerking_staalconstructie_met_natlak_300x225_default,
		featured: false,
		body: [
			{
				type: "intro",
				text: "Wanneer uw staalconstructie klaar is voor de afwerking, staat u voor een belangrijke keuze: natlak of poedercoating? Beide methoden bieden uitstekende bescherming, maar ze verschillen in toepassing, uitstraling en geschiktheid voor specifieke situaties. In dit artikel zetten we de voornaamste verschillen op een rij, zodat u samen met FerroWorks de juiste keuze kunt maken."
			},
			{
				type: "h2",
				text: "Wat is poedercoating?"
			},
			{ text: "Poedercoating is een droog verfproces waarbij kleurpoeder elektrostatisch op het metaal wordt aangebracht en vervolgens wordt uitgehard in een oven (180â€“200 Â°C). Het resultaat is een egale, harde laag die krasbestendig en milieuvriendelijk is (geen oplosmiddelen). Poedercoating is bij uitstek geschikt voor geveltoepassingen, hekwerken, sporttoestellen en binnendeuren." },
			{
				type: "h2",
				text: "Wat is natlak?"
			},
			{ text: "Natlak (vloeibare verf) wordt aangebracht via spuiten, kwast of roller. Het droogt door verdamping van oplosmiddelen of door chemische uitharding (2K-systemen). Natlak is flexibeler qua toepasbaarheid: het werkt ook op grote constructies die niet in een oven passen, complexe geometrieÃ«n en herstellingen in het veld." },
			{
				type: "bullets",
				items: [
					"Poedercoating: ideaal voor seriematige productie in standaardmaten",
					"Natlak: noodzakelijk voor grote of complexe constructies",
					"Poedercoating: egaler en krasbestendiger oppervlak",
					"Natlak: geschikt voor C4/C5 corrosiviteitscategorieÃ«n (industrieel, offshore)",
					"Natlak: makkelijker te herstellen ter plaatse"
				]
			},
			{
				type: "h2",
				text: "Wanneer kiest u voor welke methode?"
			},
			{ text: "De vuistregel is simpel: past het in de oven? Dan is poedercoating doorgaans de beste keuze voor binnenwerk, lichte construties en gevelelementen. Voor zware staaldelen, buitentoepassingen in agressieve omgevingen of grote constructies die niet verplaatst kunnen worden, is natlak de aangewezen route." },
			{
				type: "quote",
				text: "De beste coating is degene die aansluit op de omgeving, het gebruik en het budget van uw project."
			}
		],
		tags: [
			"Afwerking",
			"Coating",
			"Poedercoating",
			"Natlak"
		]
	},
	{
		id: 4,
		category: "Certificering",
		date: "17 maart 2026",
		readTime: "6 min",
		title: "Lascertificaat verplicht? Alles wat u moet weten over EN-1090",
		excerpt: "Sinds de invoering van de EN-1090 norm is een lascertificaat voor veel staalconstructies verplicht. Maar wat houdt dat precies in, en wanneer is het van toepassing? FerroWorks legt het u helder uit.",
		img: lascertificaat_verplicht_featured_300x158_default,
		featured: false,
		body: [
			{
				type: "intro",
				text: "Steeds vaker krijgen wij de vraag: 'Is een lascertificaat verplicht voor mijn project?' Het antwoord hangt af van het type constructie en de toepassing â€” maar in veel gevallen is het antwoord simpelweg: ja. De Europese norm EN-1090 regelt de uitvoering van staal- en aluminiumconstructies en stelt eisen aan zowel het bedrijf als de individuele lassers. In dit artikel leggen we het u stap voor stap uit."
			},
			{
				type: "h2",
				text: "Wat is EN-1090?"
			},
			{ text: "EN-1090 is de Europese norm voor de fabricage van staal- en aluminiumconstructies. De norm bestaat uit twee delen: EN-1090-1 (CE-markering en conformiteitsbeoordeling) en EN-1090-2 (technische eisen voor staalconstructies). Een bedrijf dat CE-gemarkeerde staalconstructies op de Europese markt wil brengen, moet gecertificeerd zijn conform EN-1090-1." },
			{
				type: "h2",
				text: "Voor welke constructies is het verplicht?"
			},
			{ text: "De CE-markering op basis van EN-1090 is verplicht voor constructieve staalproducten die vallen onder de Europese Bouwproductenverordening (CPR). Concreet gaat het om dragende elementen zoals kolommen, liggers, vakwerkspanten, trappen en balustrades die deel uitmaken van gebouwen of civieltechnische werken." },
			{
				type: "bullets",
				items: [
					"Dragende staalconstructies in gebouwen (EXC2 of hoger)",
					"Bruggen en civieltechnische constructies",
					"IndustriÃ«le platforms en loopbruggen",
					"Trappen en balustrades als constructief element",
					"Offshore- en industriÃ«le constructies met hoge veiligheidseisen"
				]
			},
			{
				type: "h2",
				text: "Uitvoeringsklassen: EXC1 t/m EXC4"
			},
			{ text: "De norm kent vier uitvoeringsklassen (EXC1 t/m EXC4), waarbij EXC1 de laagste eisen stelt en EXC4 de hoogste. De keuze van de uitvoeringsklasse hangt af van de gevolgklasse (consequence class) van de constructie: hoe groter de gevolgen bij falen, hoe hoger de klasse. Voor de meeste industriÃ«le en utiliteitsbouwprojecten geldt EXC2 als standaard." },
			{
				type: "quote",
				text: "FerroWorks is gecertificeerd voor uitvoeringsklassen EXC1 en EXC2 â€” de meest voorkomende klassen in bouw, industrie en architectuur."
			},
			{
				type: "h2",
				text: "Wat betekent dit voor u als opdrachtgever?"
			},
			{ text: "Als u een gecertificeerd bedrijf inschakelt zoals FerroWorks, ontvangt u bij oplevering een volledige CE-verklaring van prestatie (DoP) met bijbehorende documentatie. Dit beschermt u als opdrachtgever juridisch en garandeert dat de constructie voldoet aan de Europese veiligheidseisen." }
		],
		tags: [
			"EN-1090",
			"Certificering",
			"CE-markering",
			"Uitvoeringsklassen"
		]
	},
	{
		id: 5,
		category: "Productie",
		date: "10 maart 2026",
		readTime: "4 min",
		title: "Van tekening tot product: zo werkt ons productieproces",
		excerpt: "Hoe gaat een metaalproject van CAD-tekening naar afgewerkt product? We nemen u stap voor stap mee door het productieproces van FerroWorks: van intake en engineering tot productie, afwerking en montage.",
		img: over_ons1_default,
		featured: false,
		body: [
			{
				type: "intro",
				text: "Een metaalproject bouwen is meer dan knippen, lassen en lakken. Achter elk FerroWorks-product zit een gestructureerd proces dat begint op het moment dat u contact met ons opneemt â€” en eindigt pas als uw constructie gemonteerd, geÃ¯nspecteerd en opgeleverd is. In dit artikel nemen we u mee door onze werkwijze."
			},
			{
				type: "h2",
				text: "Stap 1: Intake en offerte"
			},
			{ text: "Elk project begint met een gesprek. We willen begrijpen wat u nodig heeft: de toepassing, de omgeving, de belastingen en uw budget. Op basis hiervan stellen wij een heldere offerte op met vaste prijs, duidelijke scope en realistische planning. Geen verrassingen achteraf." },
			{
				type: "h2",
				text: "Stap 2: Engineering en tekeningen"
			},
			{ text: "Na akkoord op de offerte start onze engineeringsafdeling met het uitwerken van de productietekeningen. We werken met moderne CAD-software en stemmen de tekeningen af met uw ontwerper of constructeur. Pas als u de tekeningen goedkeurt, gaan we de productie in." },
			{
				type: "h2",
				text: "Stap 3: Productie"
			},
			{ text: "In onze eigen werkplaats in Roosendaal beschikken we over moderne zaagmachines, lasersnijders, knipmachines, lasmachines en buigapparatuur. We werken met staal, RVS en aluminium en produceren alles in eigen beheer â€” geen uitbesteding, volledige controle." },
			{
				type: "bullets",
				items: [
					"Zaag- en laserwerkzaamheden in eigen beheer",
					"Gecertificeerd laswerk conform EN-1090",
					"Bewerkingen voor RVS, staal en aluminium",
					"Kwaliteitscontrole tijdens en na productie"
				]
			},
			{
				type: "h2",
				text: "Stap 4: Afwerking en coating"
			},
			{ text: "Na productie volgt de oppervlaktebehandeling: stralen, gronden, natlakken of poedercoaten. We adviseren u over de meest geschikte methode op basis van de toepassing en omgevingscondities. Alle coatings worden aangebracht conform de geldende normen." },
			{
				type: "h2",
				text: "Stap 5: Montage en oplevering"
			},
			{ text: "Onze montageploeg plaatst de constructie op uw locatie. Na montage volgt een eindinspectie en ontvangen u een volledig opleverdossier: tekeningen, materiaalcertificaten, laskwaliteitsrapporten en â€” indien van toepassing â€” een CE-verklaring." },
			{
				type: "quote",
				text: "EÃ©n aanspreekpunt, van eerste schets tot laatste bout. Dat is de FerroWorks-werkwijze."
			}
		],
		tags: [
			"Productie",
			"Werkwijze",
			"Engineering",
			"Montage"
		]
	},
	{
		id: 6,
		category: "Industrie",
		date: "3 maart 2026",
		readTime: "5 min",
		title: "Maatwerk staal voor de industrie: 5 veelgemaakte fouten vermeden",
		excerpt: "Bij industrieel staalmaatwerk gaat het soms mis â€” niet door slechte intenties, maar door gebrek aan kennis of slechte communicatie. We bespreken vijf veelgemaakte fouten en hoe u ze kunt voorkomen.",
		img: over_ons2_default,
		featured: false,
		body: [
			{
				type: "intro",
				text: "Industrieel staalmaatwerk is complex. Er zijn veel partijen bij betrokken â€” opdrachtgevers, constructeurs, uitvoerders, toeleveranciers â€” en elke schakel kan een foutbron zijn. In onze jarenlange praktijk bij FerroWorks hebben we bepaalde patronen zien terugkomen. In dit artikel bespreken we vijf veelgemaakte fouten en hoe u ze kunt voorkomen."
			},
			{
				type: "h2",
				text: "Fout 1: Onvolledige of vage specificaties"
			},
			{ text: "De meest voorkomende oorzaak van meerkosten en vertraging is een onvolledige opdracht. 'Zo sterk als nodig' of 'standaard kwaliteit' zijn geen bruikbare specificaties voor een staalconstructie. Definieer vooraf: het materiaaltype (staal/RVS/alu), de belastingen, de omgeving, de uitvoeringsklasse (EXC) en de coatingeis." },
			{
				type: "h2",
				text: "Fout 2: Certificering vergeten"
			},
			{ text: "Pas als de constructie al gebouwd is, blijkt dat er een EN-1090-certificaat vereist is. Dit leidt in het beste geval tot extra documentatiewerk â€” in het slechtste geval tot herbouw. Check vooraf of uw constructie CE-markering vereist en of uw leverancier gecertificeerd is." },
			{
				type: "h2",
				text: "Fout 3: Geen rekening houden met montageomstandigheden"
			},
			{ text: "Een constructie die in de werkplaats perfect past, past niet door de toegangsdeur van de fabriek. Of de liftcapaciteit op locatie is onvoldoende. Denk al in de engineeringsfase na over transport, kraaninzet, toegankelijkheid en montagevolgorde." },
			{
				type: "h2",
				text: "Fout 4: Coating kiezen op basis van prijs alleen"
			},
			{ text: "Een goedkope coating die na twee jaar loslaat, is duurder dan een degelijk systeem dat tien jaar meegaat. De coatingkeuze hangt af van de omgeving (C1â€“C5), de gewenste levensduur en het onderhoudsprofiel. Vraag advies â€” het betaalt zichzelf terug." },
			{
				type: "h2",
				text: "Fout 5: Ã‰Ã©n leverancier met alles uitbesteden zonder controle"
			},
			{ text: "Vertrouwen is goed, controle is beter. Een goede leverancier verwelkomt tussentijdse inspecties, levert materiaalcertificaten en rapporteert transparant over afwijkingen. Als een partij dit niet doet, is dat een waarschuwingssignaal." },
			{
				type: "bullets",
				items: [
					"Vraag altijd om materiaalcertificaten (EN 10204 3.1 of 3.2)",
					"Laat lasrapporten overleggen bij certificeringsplichtige constructies",
					"Plan een tussentijdse inspectie in de productie",
					"Controleer coatingdikte na oplevering met een meetapparaat"
				]
			},
			{
				type: "quote",
				text: "Goede communicatie en heldere afspraken zijn de beste bescherming tegen kostbare fouten."
			}
		],
		tags: [
			"Industrie",
			"Maatwerk",
			"Kwaliteit",
			"Tips"
		]
	}
];
function PostHero({ post, imgSrc }) {
	const { t, localizePath } = useLanguage();
	return /* @__PURE__ */ jsxs("section", {
		style: {
			position: "relative",
			width: "100%",
			minHeight: "400px",
			display: "flex",
			alignItems: "flex-end",
			overflow: "hidden",
			background: "#141616"
		},
		children: [
			/* @__PURE__ */ jsx("div", { style: {
				position: "absolute",
				inset: 0,
				backgroundImage: `url(${imgSrc})`,
				backgroundSize: "cover",
				backgroundPosition: "center"
			} }),
			/* @__PURE__ */ jsx("div", { style: {
				position: "absolute",
				inset: 0,
				background: "linear-gradient(0deg, rgba(20,22,22,0.97) 0%, rgba(20,22,22,0.7) 50%, rgba(20,22,22,0.35) 100%)"
			} }),
			/* @__PURE__ */ jsxs("div", {
				className: "relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8",
				style: {
					paddingBottom: "56px",
					paddingTop: "96px"
				},
				children: [
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: "8px",
							marginBottom: "20px",
							flexWrap: "wrap"
						},
						children: [
							/* @__PURE__ */ jsx(Link, {
								to: localizePath("/"),
								style: {
									color: "var(--fw-website-primary)",
									fontSize: "12px",
									textDecoration: "none",
									fontWeight: 700,
									letterSpacing: "0.5px",
									textTransform: "uppercase"
								},
								children: t("common.home", "Home")
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "#555",
									fontSize: "12px"
								},
								children: "›"
							}),
							/* @__PURE__ */ jsx(Link, {
								to: localizePath("/blog"),
								style: {
									color: "var(--fw-website-primary)",
									fontSize: "12px",
									textDecoration: "none",
									fontWeight: 700,
									letterSpacing: "0.5px",
									textTransform: "uppercase"
								},
								children: t("nav.blog", "Blog")
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "#555",
									fontSize: "12px"
								},
								children: "›"
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "#888",
									fontSize: "12px",
									fontWeight: 700,
									letterSpacing: "0.5px",
									textTransform: "uppercase"
								},
								children: post.category
							})
						]
					}),
					/* @__PURE__ */ jsx("div", {
						style: { marginBottom: "16px" },
						children: /* @__PURE__ */ jsx("span", {
							style: {
								background: "var(--fw-website-primary)",
								fontFamily: "Arial Black, Arial, sans-serif",
								fontWeight: 900,
								fontSize: "10px",
								letterSpacing: "1.5px",
								textTransform: "uppercase",
								color: "#1c1c1c",
								padding: "5px 12px"
							},
							children: post.category
						})
					}),
					/* @__PURE__ */ jsx("h1", {
						style: {
							margin: "0 0 20px 0",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "clamp(24px, 3.5vw, 48px)",
							lineHeight: 1.08,
							letterSpacing: "-0.5px",
							textTransform: "uppercase",
							color: "#fff",
							maxWidth: "820px"
						},
						children: post.title
					}),
					/* @__PURE__ */ jsx("div", { style: {
						width: "56px",
						height: "4px",
						background: "var(--fw-website-primary)",
						marginTop: "28px",
						borderRadius: "2px"
					} })
				]
			})
		]
	});
}
function ArticleBody({ post, allPosts }) {
	const [ref, vis] = useInView$3(.05);
	return /* @__PURE__ */ jsxs("section", {
		style: {
			background: "#f4f4f4",
			padding: "72px 0"
		},
		children: [/* @__PURE__ */ jsx("style", { children: `
        .ab-wrap { opacity:0; transform:translateY(20px); transition: opacity .6s ease, transform .6s ease; }
        .ab-on .ab-wrap { opacity:1; transform:none; }
        .ab-body h2 {
          font-family: "Arial Black", Arial, sans-serif;
          font-weight: 900;
          font-size: clamp(18px, 2vw, 22px);
          text-transform: uppercase;
          letter-spacing: -0.2px;
          color: #1c1c1c;
          margin: 40px 0 16px 0;
          line-height: 1.2;
        }
        .ab-body p {
          color: #555;
          font-size: 15.5px;
          line-height: 1.8;
          margin: 0 0 18px 0;
        }
        .ab-body .intro-p {
          font-size: 17px;
          color: #444;
          border-left: 4px solid var(--fw-website-primary);
          padding-left: 20px;
          margin-bottom: 32px;
          line-height: 1.8;
        }
        .ab-body blockquote {
          background: #1c1c1c;
          border-left: 5px solid var(--fw-website-primary);
          margin: 36px 0;
          padding: 28px 32px;
          font-family: "Arial Black", Arial, sans-serif;
          font-weight: 900;
          font-size: clamp(15px, 1.6vw, 18px);
          color: #fff;
          line-height: 1.4;
          font-style: italic;
          text-transform: uppercase;
          letter-spacing: -0.2px;
        }
        .ab-body ul {
          margin: 8px 0 24px 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .ab-body ul li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          color: #555;
          font-size: 15px;
          line-height: 1.6;
        }
        .ab-body ul li::before {
          content: "";
          display: block;
          width: 8px;
          height: 8px;
          background: var(--fw-website-primary);
          flex-shrink: 0;
          margin-top: 6px;
        }
      ` }), /* @__PURE__ */ jsxs("div", {
			ref,
			className: "max-w-7xl mx-auto px-6 md:px-8 ab-layout " + (vis ? "ab-on" : ""),
			style: {
				display: "grid",
				gridTemplateColumns: "1fr 340px",
				gap: "64px",
				alignItems: "start"
			},
			children: [/* @__PURE__ */ jsxs("article", {
				className: "ab-wrap ab-body",
				children: [typeof post.body === "string" ? /<[^>]+>/.test(post.body) ? /* @__PURE__ */ jsx(RichTextContent, { html: post.body }) : post.body.split("\n\n").map((paragraph, i) => i === 0 ? /* @__PURE__ */ jsx("p", {
					className: "intro-p",
					children: paragraph
				}, i) : /* @__PURE__ */ jsx("p", { children: paragraph }, i)) : post.body.map((block, i) => {
					if (block.type === "intro") return /* @__PURE__ */ jsx("p", {
						className: "intro-p",
						children: block.text
					}, i);
					if (block.type === "h2") return /* @__PURE__ */ jsx("h2", { children: block.text }, i);
					if (block.type === "quote") return /* @__PURE__ */ jsxs("blockquote", { children: [
						"\"",
						block.text,
						"\""
					] }, i);
					if (block.type === "bullets") return /* @__PURE__ */ jsx("ul", { children: block.items.map((item, j) => /* @__PURE__ */ jsx("li", { children: item }, j)) }, i);
					return /* @__PURE__ */ jsx("p", { children: block.text }, i);
				}), /* @__PURE__ */ jsxs("div", {
					style: {
						marginTop: "48px",
						paddingTop: "32px",
						borderTop: "1.5px solid #e0e0e0"
					},
					children: [/* @__PURE__ */ jsx("span", {
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "11px",
							letterSpacing: "1.5px",
							textTransform: "uppercase",
							color: "#aaa",
							marginRight: "12px"
						},
						children: "Tags:"
					}), (post.tags || []).map((tag, i) => /* @__PURE__ */ jsx("span", {
						style: {
							display: "inline-block",
							background: "#e8e8e8",
							color: "#555",
							fontSize: "12px",
							fontWeight: 700,
							padding: "4px 12px",
							marginRight: "8px",
							marginBottom: "8px",
							letterSpacing: "0.3px"
						},
						children: tag
					}, i))]
				})]
			}), /* @__PURE__ */ jsx(Sidebar$1, {
				post,
				allPosts
			})]
		})]
	});
}
function Sidebar$1({ post, allPosts }) {
	const others = allPosts.filter((p) => p.id !== post.id).slice(0, 3);
	return /* @__PURE__ */ jsxs("aside", {
		style: {
			display: "flex",
			flexDirection: "column",
			gap: "32px"
		},
		children: [
			/* @__PURE__ */ jsxs("div", {
				style: {
					background: "#1c1c1c",
					padding: "28px 24px"
				},
				children: [
					/* @__PURE__ */ jsxs("h3", {
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "14px",
							textTransform: "uppercase",
							letterSpacing: "-0.1px",
							color: "#fff",
							margin: "0 0 12px 0",
							lineHeight: 1.2
						},
						children: ["EEN PROJECT ", /* @__PURE__ */ jsx("span", {
							style: { color: "var(--fw-website-primary)" },
							children: "IN GEDACHTEN?"
						})]
					}),
					/* @__PURE__ */ jsx("p", {
						style: {
							color: "#888",
							fontSize: "13px",
							lineHeight: 1.6,
							margin: "0 0 20px 0"
						},
						children: "Neem contact op met ons team. We reageren binnen 24 uur."
					}),
					/* @__PURE__ */ jsx(Link, {
						to: "/contact",
						style: {
							display: "block",
							textAlign: "center",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "12px",
							textTransform: "uppercase",
							letterSpacing: "0.5px",
							color: "#fff",
							background: "var(--fw-website-primary)",
							padding: "14px 20px",
							textDecoration: "none",
							transition: "background .2s"
						},
						onMouseEnter: (e) => e.currentTarget.style.background = "var(--fw-website-primary-strong)",
						onMouseLeave: (e) => e.currentTarget.style.background = "var(--fw-website-primary)",
						children: "NEEM CONTACT OP"
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				style: {
					background: "#fff",
					padding: "24px",
					borderTop: "4px solid var(--fw-website-primary)"
				},
				children: [/* @__PURE__ */ jsx("h4", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "12px",
						textTransform: "uppercase",
						letterSpacing: "1px",
						color: "#1c1c1c",
						margin: "0 0 16px 0"
					},
					children: "DIRECT CONTACT"
				}), /* @__PURE__ */ jsx("div", {
					style: {
						display: "flex",
						flexDirection: "column",
						gap: "10px"
					},
					children: [{
						label: "Telefoon",
						val: "+31 (6)20 87 50 37",
						href: "tel:+31620875037"
					}, {
						label: "E-mail",
						val: "info@ferro.works",
						href: "mailto:info@ferro.works"
					}].map((item, i) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
						style: {
							fontSize: "10px",
							fontWeight: 700,
							letterSpacing: "1px",
							textTransform: "uppercase",
							color: "#aaa",
							marginBottom: "2px"
						},
						children: item.label
					}), /* @__PURE__ */ jsx("a", {
						href: item.href,
						style: {
							color: "#1c1c1c",
							fontSize: "13px",
							fontWeight: 700,
							textDecoration: "none"
						},
						onMouseEnter: (e) => e.currentTarget.style.color = "var(--fw-website-primary)",
						onMouseLeave: (e) => e.currentTarget.style.color = "#1c1c1c",
						children: item.val
					})] }, i))
				})]
			}),
			/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
				style: {
					fontFamily: "Arial Black, Arial, sans-serif",
					fontWeight: 900,
					fontSize: "12px",
					textTransform: "uppercase",
					letterSpacing: "1.5px",
					color: "#1c1c1c",
					margin: "0 0 20px 0",
					paddingBottom: "12px",
					borderBottom: "2px solid var(--fw-website-primary)"
				},
				children: "MEER ARTIKELEN"
			}), /* @__PURE__ */ jsx("div", {
				style: {
					display: "flex",
					flexDirection: "column",
					gap: "16px"
				},
				children: others.map((p) => /* @__PURE__ */ jsxs(Link, {
					to: `/blog/${p.slug || p.id}`,
					style: {
						display: "flex",
						gap: "12px",
						textDecoration: "none",
						alignItems: "flex-start"
					},
					onMouseEnter: (e) => e.currentTarget.querySelector(".rel-title").style.color = "var(--fw-website-primary)",
					onMouseLeave: (e) => e.currentTarget.querySelector(".rel-title").style.color = "#1c1c1c",
					children: [/* @__PURE__ */ jsx("img", {
						src: p.image || BLOG_FALLBACK_IMAGES[allPosts.indexOf(p) % BLOG_FALLBACK_IMAGES.length],
						alt: p.title,
						style: {
							width: "64px",
							height: "48px",
							objectFit: "cover",
							flexShrink: 0
						}
					}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
						style: {
							fontSize: "10px",
							fontWeight: 700,
							letterSpacing: "1px",
							color: "var(--fw-website-primary)",
							textTransform: "uppercase",
							marginBottom: "4px"
						},
						children: p.category
					}), /* @__PURE__ */ jsx("div", {
						className: "rel-title",
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "12px",
							textTransform: "uppercase",
							color: "#1c1c1c",
							lineHeight: 1.3,
							transition: "color .2s"
						},
						children: p.title
					})] })]
				}, p.id))
			})] })
		]
	});
}
function MorePosts({ currentId, allPosts }) {
	const [ref, vis] = useInView$3(.1);
	const related = allPosts.filter((p) => p.id !== currentId).slice(0, 3);
	return /* @__PURE__ */ jsxs("section", {
		style: {
			background: "#1c1c1c",
			padding: "72px 0"
		},
		children: [/* @__PURE__ */ jsx("style", { children: `
        .mp-card { opacity:0; transform:translateY(24px); transition: opacity .55s ease, transform .55s ease; }
        .mp-on .mp-card:nth-child(1) { opacity:1; transform:none; transition-delay:.05s; }
        .mp-on .mp-card:nth-child(2) { opacity:1; transform:none; transition-delay:.18s; }
        .mp-on .mp-card:nth-child(3) { opacity:1; transform:none; transition-delay:.31s; }
        @media (max-width: 768px) { .mp-grid { grid-template-columns: 1fr !important; } }
      ` }), /* @__PURE__ */ jsxs("div", {
			ref,
			className: "max-w-7xl mx-auto px-6 md:px-8 " + (vis ? "mp-on" : ""),
			children: [/* @__PURE__ */ jsxs("div", {
				style: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					marginBottom: "40px",
					flexWrap: "wrap",
					gap: "16px"
				},
				children: [/* @__PURE__ */ jsxs("h2", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "clamp(18px, 2vw, 24px)",
						textTransform: "uppercase",
						letterSpacing: "-0.3px",
						margin: 0
					},
					children: [/* @__PURE__ */ jsx("span", {
						style: { color: "#fff" },
						children: "MEER "
					}), /* @__PURE__ */ jsx("span", {
						style: { color: "var(--fw-website-primary)" },
						children: "ARTIKELEN"
					})]
				}), /* @__PURE__ */ jsxs(Link, {
					to: "/blog",
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "12px",
						textTransform: "uppercase",
						letterSpacing: "0.5px",
						color: "var(--fw-website-primary)",
						textDecoration: "none",
						display: "flex",
						alignItems: "center",
						gap: "6px"
					},
					onMouseEnter: (e) => e.currentTarget.style.gap = "10px",
					onMouseLeave: (e) => e.currentTarget.style.gap = "6px",
					children: ["ALLE ARTIKELEN", /* @__PURE__ */ jsx("svg", {
						width: "14",
						height: "14",
						viewBox: "0 0 24 24",
						fill: "none",
						children: /* @__PURE__ */ jsx("path", {
							d: "M5 12h14M12 5l7 7-7 7",
							stroke: "var(--fw-website-primary)",
							strokeWidth: "2.5",
							strokeLinecap: "round",
							strokeLinejoin: "round"
						})
					})]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "mp-grid",
				style: {
					display: "grid",
					gridTemplateColumns: "repeat(3, 1fr)",
					gap: "24px"
				},
				children: related.map((p) => /* @__PURE__ */ jsxs(Link, {
					to: `/blog/${p.slug || p.id}`,
					className: "mp-card",
					style: {
						textDecoration: "none",
						background: "#252525",
						display: "block",
						transition: "transform .25s ease, box-shadow .25s ease"
					},
					onMouseEnter: (e) => {
						e.currentTarget.style.transform = "translateY(-4px)";
						e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,0.3)";
					},
					onMouseLeave: (e) => {
						e.currentTarget.style.transform = "none";
						e.currentTarget.style.boxShadow = "none";
					},
					children: [/* @__PURE__ */ jsx("div", {
						style: {
							overflow: "hidden",
							height: "180px"
						},
						children: /* @__PURE__ */ jsx("img", {
							src: p.image || BLOG_FALLBACK_IMAGES[allPosts.indexOf(p) % BLOG_FALLBACK_IMAGES.length],
							alt: p.title,
							style: {
								width: "100%",
								height: "100%",
								objectFit: "cover",
								display: "block",
								transition: "transform .4s ease"
							},
							onMouseEnter: (e) => e.currentTarget.style.transform = "scale(1.05)",
							onMouseLeave: (e) => e.currentTarget.style.transform = "scale(1)"
						})
					}), /* @__PURE__ */ jsxs("div", {
						style: { padding: "22px 20px" },
						children: [
							/* @__PURE__ */ jsx("div", {
								style: {
									display: "flex",
									gap: "10px",
									marginBottom: "10px"
								},
								children: /* @__PURE__ */ jsx("span", {
									style: {
										background: "var(--fw-website-primary)",
										fontFamily: "Arial Black, Arial, sans-serif",
										fontWeight: 900,
										fontSize: "9px",
										letterSpacing: "1px",
										textTransform: "uppercase",
										color: "#1c1c1c",
										padding: "3px 8px"
									},
									children: p.category
								})
							}),
							/* @__PURE__ */ jsx("h3", {
								style: {
									fontFamily: "Arial Black, Arial, sans-serif",
									fontWeight: 900,
									fontSize: "13px",
									textTransform: "uppercase",
									color: "#fff",
									margin: "0 0 10px 0",
									lineHeight: 1.3,
									letterSpacing: "-0.1px"
								},
								children: p.title
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "var(--fw-website-primary)",
									fontFamily: "Arial Black, Arial, sans-serif",
									fontWeight: 900,
									fontSize: "11px",
									textTransform: "uppercase",
									letterSpacing: "0.5px"
								},
								children: "LEES MEER →"
							})
						]
					})]
				}, p.id))
			})]
		})]
	});
}
function BlogDetailPage() {
	const { slug } = useParams();
	const navigate = useNavigate();
	const { cms } = useCms();
	const allPosts = cms.blog && cms.blog.length ? cms.blog : FALLBACK_POSTS;
	const post = allPosts.find((p) => p.slug === slug) || allPosts.find((p) => String(p.id) === String(slug));
	const postIdx = allPosts.indexOf(post);
	const imgSrc = post ? post.image || BLOG_FALLBACK_IMAGES[postIdx % BLOG_FALLBACK_IMAGES.length] : null;
	useEffect(() => {
		if (!post) navigate("/blog", { replace: true });
		else window.scrollTo({
			top: 0,
			behavior: "instant"
		});
	}, [post, navigate]);
	if (!post) return null;
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PostHero, {
			post,
			imgSrc
		}),
		/* @__PURE__ */ jsx(ArticleBody, {
			post,
			allPosts
		}),
		/* @__PURE__ */ jsx(MorePosts, {
			currentId: post.id,
			allPosts
		}),
		/* @__PURE__ */ jsx(CtaSection, {})
	] });
}
//#endregion
//#region src/pages/DienstenPage.jsx
var FALLBACK_IMAGES$2 = [
	about_us1_default,
	over_ons1_default,
	over_ons2_default,
	over_ons3_default,
	about_us2_default
];
function useInView$2(threshold = .1) {
	const ref = useRef(null);
	const [vis, setVis] = useState(false);
	useEffect(() => {
		const obs = new IntersectionObserver(([e]) => {
			if (e.isIntersecting) setVis(true);
		}, { threshold });
		if (ref.current) obs.observe(ref.current);
		return () => obs.disconnect();
	}, [threshold]);
	return [ref, vis];
}
function CheckIcon$1() {
	return /* @__PURE__ */ jsx("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 22 22",
		fill: "none",
		style: {
			flexShrink: 0,
			marginTop: "2px"
		},
		children: /* @__PURE__ */ jsx("polyline", {
			points: "3,11 9,17 20,5",
			stroke: "var(--fw-website-primary)",
			strokeWidth: "2.8",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
function PageHero$1() {
	const { t, localizePath } = useLanguage();
	const { cms } = useCms();
	const cmsPage = (cms.pages || []).find((p) => p.key === "services") || {};
	const cmsTitle = cmsPage.heroTitle || "";
	const cmsText = cmsPage.heroSubtitle || "";
	return /* @__PURE__ */ jsxs("section", {
		style: {
			position: "relative",
			width: "100%",
			minHeight: "380px",
			display: "flex",
			alignItems: "center",
			overflow: "hidden",
			background: "#141616"
		},
		children: [
			/* @__PURE__ */ jsx("div", { style: {
				position: "absolute",
				inset: 0,
				backgroundImage: `url(${cms.hero?.image || "/assets/hero-background-a4nmQpHQ.jpeg"})`,
				backgroundSize: "cover",
				backgroundPosition: "center right"
			} }),
			/* @__PURE__ */ jsx("div", { style: {
				position: "absolute",
				inset: 0,
				background: "linear-gradient(90deg,rgba(20,22,22,0.94) 0%,rgba(20,22,22,0.76) 55%,rgba(20,22,22,0.4) 100%)"
			} }),
			/* @__PURE__ */ jsxs("div", {
				className: "relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8",
				style: {
					paddingTop: "64px",
					paddingBottom: "64px"
				},
				children: [
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: "8px",
							marginBottom: "24px"
						},
						children: [
							/* @__PURE__ */ jsx(Link, {
								to: localizePath("/"),
								style: {
									color: "var(--fw-website-primary)",
									fontSize: "13px",
									textDecoration: "none",
									fontWeight: 700,
									letterSpacing: "0.5px",
									textTransform: "uppercase"
								},
								children: t("common.home", "Home")
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "#666",
									fontSize: "13px"
								},
								children: ">"
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "#aaa",
									fontSize: "13px",
									fontWeight: 700,
									letterSpacing: "0.5px",
									textTransform: "uppercase"
								},
								children: t("servicesPage.breadcrumb", "Services")
							})
						]
					}),
					/* @__PURE__ */ jsx("h1", {
						style: {
							margin: "0 0 16px 0",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "clamp(28px,4vw,56px)",
							lineHeight: 1.05,
							letterSpacing: "-0.5px",
							textTransform: "uppercase"
						},
						children: cmsTitle ? /* @__PURE__ */ jsx("span", {
							style: { color: "var(--fw-website-primary)" },
							children: cmsTitle
						}) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", {
							style: { color: "var(--fw-website-primary)" },
							children: t("servicesPage.heroTitle", "OUR ")
						}), /* @__PURE__ */ jsx("span", {
							style: { color: "#fff" },
							children: t("servicesPage.heroAccent", "SERVICES")
						})] })
					}),
					/* @__PURE__ */ jsx("p", {
						style: {
							margin: 0,
							color: "#bbb",
							fontSize: "clamp(14px,1.6vw,17px)",
							lineHeight: 1.6,
							maxWidth: "560px"
						},
						children: cmsText || t("servicesPage.heroText", "From design and engineering to production, coating and installation - FerroWorks supports your custom metal project from A to Z.")
					}),
					/* @__PURE__ */ jsx("div", { style: {
						width: "56px",
						height: "4px",
						background: "var(--fw-website-primary)",
						marginTop: "28px",
						borderRadius: "2px"
					} })
				]
			})
		]
	});
}
function DienstBlock({ dienst, index }) {
	const [ref, vis] = useInView$2();
	const { t, localizePath } = useLanguage();
	const isEven = index % 2 === 0;
	const hideMarkedTag = [
		"engineering",
		"productie",
		"montage",
		"reparatie"
	].includes(dienst.id);
	const hideMarkedAccent = [
		"engineering",
		"productie",
		"montage",
		"reparatie"
	].includes(dienst.id);
	const bg = isEven ? "#f4f4f4" : "#fff";
	const img = dienst.image || FALLBACK_IMAGES$2[index % FALLBACK_IMAGES$2.length];
	const checkItems = dienst.checklist ? dienst.checklist.split("\n").filter(Boolean) : [];
	const textBlock = /* @__PURE__ */ jsxs("div", { children: [
		!hideMarkedTag && /* @__PURE__ */ jsx("div", {
			style: {
				display: "inline-block",
				background: isEven ? "var(--fw-website-primary)" : "#1c1c1c",
				padding: "6px 14px",
				marginBottom: "20px"
			},
			children: /* @__PURE__ */ jsxs("span", {
				style: {
					fontFamily: "Arial Black, Arial, sans-serif",
					fontWeight: 900,
					fontSize: "10px",
					letterSpacing: "1.5px",
					textTransform: "uppercase",
					color: isEven ? "#1c1c1c" : "var(--fw-website-primary)"
				},
				children: [
					dienst.nr,
					" â€” ",
					dienst.title
				]
			})
		}),
		/* @__PURE__ */ jsx("h2", {
			style: {
				margin: "0 0 12px 0",
				fontFamily: "Arial Black, Arial, sans-serif",
				fontWeight: 900,
				fontSize: "clamp(22px,2.6vw,34px)",
				textTransform: "uppercase",
				lineHeight: 1.1,
				letterSpacing: "-0.3px",
				color: "#1c1c1c"
			},
			children: dienst.title
		}),
		/* @__PURE__ */ jsx("p", {
			style: {
				color: "#777",
				fontSize: "13.5px",
				fontStyle: "italic",
				margin: "0 0 20px 0"
			},
			children: dienst.subtitle
		}),
		/* @__PURE__ */ jsx("p", {
			style: {
				color: "#555",
				fontSize: "15px",
				lineHeight: 1.8,
				margin: "0 0 24px 0"
			},
			children: dienst.excerpt
		}),
		/* @__PURE__ */ jsx("div", {
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "12px",
				marginBottom: "28px"
			},
			children: checkItems.map((item, i) => /* @__PURE__ */ jsxs("div", {
				style: {
					display: "flex",
					alignItems: "flex-start",
					gap: "10px"
				},
				children: [/* @__PURE__ */ jsx(CheckIcon$1, {}), /* @__PURE__ */ jsx("span", {
					style: {
						color: "#555",
						fontSize: "14.5px",
						lineHeight: 1.6
					},
					children: item
				})]
			}, i))
		})
	] });
	const imageBlock = /* @__PURE__ */ jsxs("div", {
		style: { position: "relative" },
		children: [!hideMarkedAccent && /* @__PURE__ */ jsx("div", {
			className: "service-accent",
			style: {
				position: "absolute",
				...isEven ? {
					top: "-16px",
					right: "-16px"
				} : {
					bottom: "-16px",
					left: "-16px"
				},
				width: "72px",
				height: "72px",
				background: "var(--fw-website-primary)",
				zIndex: 0
			}
		}), /* @__PURE__ */ jsx("div", {
			style: {
				position: "relative",
				zIndex: 1,
				overflow: "hidden",
				boxShadow: "0 8px 32px rgba(0,0,0,0.12)"
			},
			children: /* @__PURE__ */ jsx("img", {
				className: "service-image",
				src: img,
				alt: dienst.title,
				style: {
					width: "100%",
					height: "380px",
					objectFit: "cover",
					objectPosition: "center",
					display: "block"
				}
			})
		})]
	});
	return /* @__PURE__ */ jsxs("section", {
		id: dienst.id,
		style: {
			background: bg,
			padding: "80px 0"
		},
		children: [/* @__PURE__ */ jsx("style", { children: `
        .db${index}-l{opacity:0;transform:translateX(-36px);transition:opacity .65s ease,transform .65s ease}
        .db${index}-r{opacity:0;transform:translateX(36px);transition:opacity .65s .15s ease,transform .65s .15s ease}
        .db${index}-on .db${index}-l,.db${index}-on .db${index}-r{opacity:1;transform:none}
        @media(max-width:768px){.db${index}-g{grid-template-columns:1fr!important}}
      ` }), /* @__PURE__ */ jsxs("div", {
			ref,
			className: `max-w-7xl mx-auto px-6 md:px-8 fw-service-grid db${index}-g` + (vis ? ` db${index}-on` : ""),
			style: {
				display: "grid",
				gridTemplateColumns: "1fr 1fr",
				gap: "80px",
				alignItems: "center"
			},
			children: [/* @__PURE__ */ jsx("div", {
				className: `db${index}-l`,
				children: isEven ? textBlock : imageBlock
			}), /* @__PURE__ */ jsx("div", {
				className: `db${index}-r`,
				children: isEven ? imageBlock : textBlock
			})]
		})]
	});
}
function DienstenPage() {
	const { cms } = useCms();
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero$1, {}),
		(cms.diensten || []).filter((d) => d.id !== "coating").map((dienst, i) => /* @__PURE__ */ jsx(DienstBlock, {
			dienst,
			index: i
		}, dienst.id)),
		/* @__PURE__ */ jsx(CtaSection, {})
	] });
}
//#endregion
//#region src/pages/DienstDetailPage.jsx
var FALLBACK_IMAGES$1 = {
	engineering: about_us1_default,
	productie: over_ons1_default,
	coating: over_ons2_default,
	montage: about_us2_default,
	reparatie: about_us3_default
};
function useInView$1(threshold = .1) {
	const ref = useRef(null);
	const [vis, setVis] = useState(false);
	useEffect(() => {
		const obs = new IntersectionObserver(([e]) => {
			if (e.isIntersecting) setVis(true);
		}, { threshold });
		if (ref.current) obs.observe(ref.current);
		return () => obs.disconnect();
	}, [threshold]);
	return [ref, vis];
}
var diensten_fallback = [
	{
		id: "engineering",
		nr: "01",
		title: "Engineering & Ontwerp",
		subtitle: "Van eerste schets tot goedgekeurde productietekening",
		img: about_us1_default,
		excerpt: "Elk project begint met een goed ontwerp. Onze engineers werken met moderne CAD-software en vertalen uw wensen naar haalbare, maakbare productietekeningen.",
		body: [
			{
				type: "intro",
				text: "Een goed metaalproject begint niet in de werkplaats â€” het begint op de tekentafel. Bij FerroWorks beschikken we over een eigen engineeringsafdeling die uw idee of specificatie omzet naar een volledig uitgewerkte, maakbare productietekening. We denken actief mee over de beste constructieve oplossing, de juiste materiaalkeuze en eventuele kostenbesparingen."
			},
			{
				type: "h2",
				text: "Van schets tot goedgekeurde tekening"
			},
			{ text: "Of u nu aankomt met een gedetailleerde constructietekening, een ruwe schets op papier of enkel een idee â€” wij werken het uit. We stellen gerichte vragen om uw toepassing, belasting, omgeving en eindgebruik goed te begrijpen. Vervolgens werken onze engineers de productietekeningen uit in 2D of 3D, afhankelijk van de complexiteit." },
			{
				type: "h2",
				text: "Wat wij bieden"
			},
			{
				type: "bullets",
				items: [
					"2D- en 3D-tekeningen via CAD/CAM software",
					"Constructieve berekeningen en toetsing",
					"Materiaalkeuze: staal, RVS of aluminium",
					"Kostenadvies en optimalisatie in het ontwerp",
					"Toetsing op maakbaarheid vÃ³Ã³r productie",
					"Goedkeuringsproces met de opdrachtgever",
					"Revisietekeningen na wijzigingen"
				]
			},
			{
				type: "h2",
				text: "Heeft u al een tekening?"
			},
			{ text: "Geen probleem â€” we reviewen uw bestaande tekeningen op maakbaarheid, normconformiteit (EN-1090) en eventuele verbeterpunten. We passen tekeningen aan waar nodig en zorgen dat de uiteindelijke productietekening overeenkomt met wat u wilt en wat wij kunnen maken." },
			{
				type: "quote",
				text: "Een uur extra aandacht in het ontwerp bespaart een dag in de productie."
			},
			{
				type: "h2",
				text: "Samenwerking met uw constructeur"
			},
			{ text: "Werkt u met een extern constructiebedrijf of architect? Dan stemmen wij direct met hen af. We brengen de uitvoerbaarheid in vanuit de fabrikant â€” zodat wat op papier staat ook echt te maken is." }
		],
		checkitems: [
			"2D- en 3D-tekeningen (CAD/CAM)",
			"Constructieve berekeningen",
			"Materiaalkeuze en kostenadvies",
			"Toetsing op maakbaarheid",
			"Goedkeuringsproces met de opdrachtgever"
		],
		tags: [
			"Engineering",
			"CAD",
			"Ontwerp",
			"Tekeningen"
		]
	},
	{
		id: "productie",
		nr: "02",
		title: "Productie in eigen beheer",
		subtitle: "Volledig machinepark, gecertificeerde lassers, volledige controle",
		img: over_ons1_default,
		excerpt: "In onze moderne werkplaats in Roosendaal produceren we alles in eigen beheer â€” staal, RVS en aluminium â€” zonder uitbesteding, met volledige kwaliteitscontrole.",
		body: [
			{
				type: "intro",
				text: "In de werkplaats van FerroWorks in Roosendaal ziet u vakmanschap in actie. Onze eigen machinisten, lassers en metaalbewerkers verwerken staal, RVS en aluminium tot producten die nauwkeurig aansluiten op uw specificaties. Geen uitbesteding, geen kwaliteitsverlies â€” volledige controle van begin tot eind."
			},
			{
				type: "h2",
				text: "Ons machinepark"
			},
			{ text: "We beschikken over moderne machines voor het gehele bewerkingstraject: van zaag en lasersnijder tot knipmachine, buigpers en lasapparatuur. Dit stelt ons in staat om zowel enkelstuks als series efficiÃ«nt en nauwkeurig te produceren." },
			{
				type: "bullets",
				items: [
					"Bandzaag en cirkelzaag voor staal en aluminium",
					"Lasersnijwerk met hoge nauwkeurigheid",
					"Knipmachine en afkantpers voor plaatwerk",
					"Buigen en walsen van buizen en profielen",
					"Boren en frezen"
				]
			},
			{
				type: "h2",
				text: "Gecertificeerd laswerk"
			},
			{ text: "Al onze lassers zijn gecertificeerd en werken conform de Europese norm EN-1090. We gebruiken MIG/MAG-, TIG- en WIG-lassen, afhankelijk van het materiaal en de toepassing. Elk laswerk wordt tijdens en na productie visueel geÃ¯nspecteerd. Waar vereist passen we niet-destructief onderzoek (NDO) toe." },
			{
				type: "h2",
				text: "Kwaliteitscontrole"
			},
			{ text: "Kwaliteit zit ingebakken in ons proces. We werken met vastgestelde lasprocedures (WPS), houden een digitaal laslogboek bij en leveren bij gecertificeerde projecten volledige documentatie: materiaalcertificaten (EN 10204), inspectierapporten en de CE-verklaring van prestatie." },
			{
				type: "quote",
				text: "Eigen productie betekent geen verrassingen â€” wij zijn verantwoordelijk van eerste zaagsnede tot laatste las."
			},
			{
				type: "h2",
				text: "Materialen"
			},
			{ text: "We verwerken constructiestaal (S235/S355/S420), roestvast staal (AISI 304, AISI 316L, duplex) en aluminium (6060, 6082, 5083). Ons team kent de specifieke eigenschappen van elk materiaal en past de bewerkings- en lasparameters dienovereenkomstig aan." }
		],
		checkitems: [
			"Zaag- en lasersnijwerk",
			"Boren, frezen en knippen",
			"Gecertificeerd lassen (MIG/MAG, TIG, WIG)",
			"Buigen en walsen",
			"Prefab-productie en maatwerk in alle series"
		],
		tags: [
			"Productie",
			"Lassen",
			"Machinepark",
			"EN-1090"
		]
	},
	{
		id: "coating",
		nr: "03",
		title: "Coating & Afwerking",
		subtitle: "De juiste bescherming en uitstraling voor uw constructie",
		img: over_ons2_default,
		excerpt: "Een goede afwerking beschermt uw constructie en bepaalt de uitstraling. FerroWorks adviseert en verzorgt de juiste coatingoplossing op basis van omgeving, gebruik en levensduur.",
		body: [
			{
				type: "intro",
				text: "De coating is het laatste â€” en een van de belangrijkste â€” onderdelen van het productieproces. Het beschermt de constructie tegen corrosie, slijtage en weersinvloeden, en bepaalt mede de uitstraling. FerroWorks adviseert u over de meest geschikte coatingmethode en -systeem, en verzorgt de uitvoering conform de geldende normen."
			},
			{
				type: "h2",
				text: "Welke coatingmethode past bij uw project?"
			},
			{ text: "De keuze voor een coating hangt af van meerdere factoren: de omgevingscategorie (C1 t/m C5), de gewenste levensduur, het materiaal (staal, RVS, aluminium) en het gebruik. We adviseren u proactief en transparant over de voor- en nadelen van elke optie." },
			{
				type: "h2",
				text: "Onze coatingmethoden"
			},
			{
				type: "bullets",
				items: [
					"Stralen tot Sa2,5 voor optimale hechting van de coating",
					"Zinkrijke of epoxy grondlaag (corrosiewerende basislaag)",
					"Natlak â€” geschikt voor grote constructies, complexe geometrieÃ«n en C4/C5",
					"Poedercoating â€” egaal, krasbestendig, ideaal voor seriematige productie",
					"RVS-polijsten â€” decoratief of hygiÃ«nisch finish (spiegel, geborsteld)",
					"Galvaniseren â€” langdurige zinkbescherming voor buitenapplicaties"
				]
			},
			{
				type: "h2",
				text: "Conform ISO 12944"
			},
			{ text: "Onze coatingsystemen worden toegepast conform ISO 12944 voor de corrosiviteitscategorie die aansluit op uw project. Dit varieert van C1 (droog binnenmilieu) tot C5 (industrieel of mariene omgeving). We documenteren de coatingdikte, laagopbouw en gebruikte producten in een coatingrapport." },
			{
				type: "quote",
				text: "Een goede coating kost geld eenmalig. Een slechte coating kost u elke paar jaar opnieuw."
			},
			{
				type: "h2",
				text: "Natlak vs. Poedercoating"
			},
			{ text: "Poedercoating is snel, egaal en milieuvriendelijk â€” ideaal voor seriematige, kleinere constructies die in een oven passen. Natlak is flexibeler en noodzakelijk voor grote of complexe constructies die niet verplaatst of verhit kunnen worden. We adviseren altijd de beste oplossing voor uw situatie." }
		],
		checkitems: [
			"Stralen tot Sa2,5",
			"Grondlagen (zinkrijk/epoxy)",
			"Natlak voor complexe constructies",
			"Poedercoating seriematig",
			"RVS-polijsten en galvaniseren"
		],
		tags: [
			"Coating",
			"Afwerking",
			"ISO 12944",
			"Corrosiebescherming"
		]
	},
	{
		id: "montage",
		nr: "04",
		title: "Montage op locatie",
		subtitle: "Eigen montageploeg â€” van prefab tot oplevering",
		img: about_us2_default,
		excerpt: "Onze montageploeg plaatst uw constructie op locatie, coÃ¶rdineert het kraanwerk en levert op met volledig documentatiepakket inclusief CE-verklaring.",
		body: [
			{
				type: "intro",
				text: "Een ijzersterke constructie verdient ook een professionele montage. FerroWorks beschikt over een eigen montageploeg die uw project op locatie plaatst â€” veilig, nauwkeurig en conform de geldende bouwnormen. Van eenvoudige hekplaatsing tot complexe staalconstructies op hoogte: wij coÃ¶rdineren het gehele montageproces."
			},
			{
				type: "h2",
				text: "Wat doet onze montageploeg?"
			},
			{ text: "Onze monteurs zijn VCA-gecertificeerd en hebben jarenlange ervaring met montage op industriÃ«le locaties, bouwplaatsen en offshore-toepassingen. Ze brengen de benodigde gereedschappen, hef- en hijsmiddelen mee en werken nauw samen met de hoofdaannemer of projectleider ter plaatse." },
			{
				type: "bullets",
				items: [
					"Montage van staal-, RVS- en aluminiumconstructies",
					"Kraanbegeleiding en coÃ¶rdinatie hef- en hijswerk",
					"Aansluitlassen en correcties op locatie",
					"Werken op hoogte (gecertificeerd)",
					"Afstemming met bouwplaatsleiding en hoofdaannemer",
					"Eindinspectie na montage"
				]
			},
			{
				type: "h2",
				text: "Veiligheid staat voorop"
			},
			{ text: "Al onze monteurs werken VCA-gecertificeerd. Voor elke montage stellen we een werkplan op met de montagevolgorde, de benodigde hef- en veiligheidsmiddelen en de risicobeoordeling. We werken altijd met een actueel VCA-veiligheidsplan en registreren incidenten conform de norm." },
			{
				type: "quote",
				text: "Wij leveren niet aan de poort â€” wij leveren op locatie, gemonteerd en goedgekeurd."
			},
			{
				type: "h2",
				text: "Opleverdossier"
			},
			{ text: "Bij oplevering ontvangt u een volledig documentatiepakket: as-built tekeningen, materiaalcertificaten (EN 10204 3.1 of 3.2), lasrapporten en â€” indien van toepassing â€” een CE-verklaring van prestatie (DoP) conform EN-1090-1. Zo heeft u alles wat u nodig heeft voor uw eigen dossier en eventuele keuring door derden." }
		],
		checkitems: [
			"Eigen montageploeg, VCA gecertificeerd",
			"Montage van staal, RVS en aluminium",
			"Kraanbegeleiding en veiligheidsbeheer",
			"Aansluitlassen en correcties op locatie",
			"Eindinspectie en opleverdossier"
		],
		tags: [
			"Montage",
			"VCA",
			"Oplevering",
			"CE-markering"
		]
	},
	{
		id: "reparatie",
		nr: "05",
		title: "Reparatie & Onderhoud",
		subtitle: "Snel ter plaatse â€” ook voor spoedreparaties",
		img: about_us3_default,
		excerpt: "FerroWorks voert reparaties en onderhoud uit op staalconstructies, zowel in de werkplaats als direct op uw locatie. Snel, vakkundig, conform de normen.",
		body: [
			{
				type: "intro",
				text: "Staalconstructies zijn duurzaam â€” maar niet onverwoestbaar. Door mechanische schade, corrosie, vermoeiing of onvoorziene belastingen kunnen reparaties noodzakelijk zijn. FerroWorks voert deze reparaties snel en vakkundig uit, zowel in onze eigen werkplaats als bij u op locatie."
			},
			{
				type: "h2",
				text: "Welke reparaties voeren wij uit?"
			},
			{ text: "We behandelen zowel structurele reparaties (gebroken lassen, vervormd staalwerk, scheurvorming) als oppervlaktereparaties (corrosie, beschadigde coating). Onze lassers beoordelen de schade, bepalen de oorzaak en voeren de reparatie uit conform de geldende normen." },
			{
				type: "bullets",
				items: [
					"Lasreparaties in staal, RVS en aluminium",
					"Herstel van corrosieschade en beschadigde coating",
					"Structurele versterking van bestaande constructies",
					"Vervanging van slijtdelen en beschadigde onderdelen",
					"Spoedreparaties op locatie (korte responstijd)",
					"Onderhoudscontracten op aanvraag"
				]
			},
			{
				type: "h2",
				text: "Reparatie op locatie"
			},
			{ text: "Niet alles kan naar onze werkplaats worden gebracht. Daarom beschikken we over een mobiele reparatieploeg die bij u op locatie aan de slag gaat â€” of het nu gaat om een industrieel platform, een hekwerk op een bouwplaats of een maritieme constructie. We brengen alles mee wat nodig is." },
			{
				type: "quote",
				text: "Stilstand kost geld. Wij zorgen dat uw constructie snel en veilig weer in bedrijf is."
			},
			{
				type: "h2",
				text: "Preventief onderhoud"
			},
			{ text: "Voorkomen is beter dan genezen. We bieden ook preventieve inspecties en onderhoudsprogramma's aan voor bedrijven die regelmatig staalwerk in gebruik hebben. Tijdige inspectie en coatingherstel verlengen de levensduur van uw constructies aanzienlijk en voorkomt dure onverwachte uitval." },
			{
				type: "h2",
				text: "Documentatie na reparatie"
			},
			{ text: "Na elke reparatie leveren we een kortrapport met de aard van de schade, de uitgevoerde werkzaamheden en de gebruikte materialen. Zo heeft u een volledig dossier voor uw eigen administratie en eventuele keuringsinstanties." }
		],
		checkitems: [
			"Lasreparaties in staal, RVS en aluminium",
			"Herstel van corrosieschade en coating",
			"Structurele versterking",
			"Spoedreparaties op locatie",
			"Onderhoudscontracten op aanvraag"
		],
		tags: [
			"Reparatie",
			"Onderhoud",
			"Spoed",
			"Locatie"
		]
	}
];
function DienstHero({ dienst }) {
	return /* @__PURE__ */ jsxs("section", {
		style: {
			position: "relative",
			width: "100%",
			minHeight: "400px",
			display: "flex",
			alignItems: "flex-end",
			overflow: "hidden",
			background: "#141616"
		},
		children: [
			/* @__PURE__ */ jsx("div", { style: {
				position: "absolute",
				inset: 0,
				backgroundImage: `url(${dienst.image || FALLBACK_IMAGES$1[dienst.id] || "/assets/about-us1-Fdlmxb8O.jpeg"})`,
				backgroundSize: "cover",
				backgroundPosition: "center"
			} }),
			/* @__PURE__ */ jsx("div", { style: {
				position: "absolute",
				inset: 0,
				background: "linear-gradient(0deg, rgba(20,22,22,0.97) 0%, rgba(20,22,22,0.72) 50%, rgba(20,22,22,0.35) 100%)"
			} }),
			/* @__PURE__ */ jsxs("div", {
				className: "relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8",
				style: {
					paddingBottom: "56px",
					paddingTop: "96px"
				},
				children: [
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: "8px",
							marginBottom: "20px",
							flexWrap: "wrap"
						},
						children: [
							/* @__PURE__ */ jsx(Link, {
								to: "/",
								style: {
									color: "var(--fw-website-primary)",
									fontSize: "12px",
									textDecoration: "none",
									fontWeight: 700,
									letterSpacing: "0.5px",
									textTransform: "uppercase"
								},
								children: "Home"
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "#555",
									fontSize: "12px"
								},
								children: "›"
							}),
							/* @__PURE__ */ jsx(Link, {
								to: "/diensten",
								style: {
									color: "var(--fw-website-primary)",
									fontSize: "12px",
									textDecoration: "none",
									fontWeight: 700,
									letterSpacing: "0.5px",
									textTransform: "uppercase"
								},
								children: "Diensten"
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "#555",
									fontSize: "12px"
								},
								children: "›"
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "#888",
									fontSize: "12px",
									fontWeight: 700,
									letterSpacing: "0.5px",
									textTransform: "uppercase"
								},
								children: dienst.title
							})
						]
					}),
					/* @__PURE__ */ jsx("div", {
						style: { marginBottom: "16px" },
						children: /* @__PURE__ */ jsxs("span", {
							style: {
								background: "var(--fw-website-primary)",
								fontFamily: "Arial Black, Arial, sans-serif",
								fontWeight: 900,
								fontSize: "10px",
								letterSpacing: "1.5px",
								textTransform: "uppercase",
								color: "#1c1c1c",
								padding: "5px 12px"
							},
							children: [dienst.nr, " — DIENST"]
						})
					}),
					/* @__PURE__ */ jsx("h1", {
						style: {
							margin: "0 0 14px 0",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "clamp(24px, 3.5vw, 52px)",
							lineHeight: 1.08,
							letterSpacing: "-0.5px",
							textTransform: "uppercase",
							color: "#fff",
							maxWidth: "780px"
						},
						children: dienst.title.toUpperCase()
					}),
					/* @__PURE__ */ jsx("p", {
						style: {
							margin: "0 0 28px 0",
							color: "#aaa",
							fontSize: "clamp(13px, 1.4vw, 16px)",
							lineHeight: 1.6,
							maxWidth: "520px"
						},
						children: dienst.subtitle
					}),
					/* @__PURE__ */ jsx("div", { style: {
						width: "56px",
						height: "4px",
						background: "var(--fw-website-primary)",
						borderRadius: "2px"
					} })
				]
			})
		]
	});
}
function DienstBody({ dienst, allDiensten = [] }) {
	const [ref, vis] = useInView$1(.05);
	return /* @__PURE__ */ jsxs("section", {
		style: {
			background: "#f4f4f4",
			padding: "72px 0"
		},
		children: [/* @__PURE__ */ jsx("style", { children: `
        .db-wrap { opacity:0; transform:translateY(20px); transition: opacity .6s ease, transform .6s ease; }
        .db-on .db-wrap { opacity:1; transform:none; }
        .db-article h2 {
          font-family: "Arial Black", Arial, sans-serif;
          font-weight: 900;
          font-size: clamp(18px, 2vw, 22px);
          text-transform: uppercase;
          letter-spacing: -0.2px;
          color: #1c1c1c;
          margin: 40px 0 16px 0;
          line-height: 1.2;
        }
        .db-article p {
          color: #555;
          font-size: 15.5px;
          line-height: 1.8;
          margin: 0 0 18px 0;
        }
        .db-article .intro-p {
          font-size: 17px;
          color: #444;
          border-left: 4px solid var(--fw-website-primary);
          padding-left: 20px;
          margin-bottom: 32px;
          line-height: 1.8;
        }
        .db-article blockquote {
          background: #1c1c1c;
          border-left: 5px solid var(--fw-website-primary);
          margin: 36px 0;
          padding: 28px 32px;
          font-family: "Arial Black", Arial, sans-serif;
          font-weight: 900;
          font-size: clamp(15px, 1.6vw, 18px);
          color: #fff;
          line-height: 1.4;
          font-style: italic;
          text-transform: uppercase;
          letter-spacing: -0.2px;
        }
        .db-article ul {
          margin: 8px 0 24px 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .db-article ul li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          color: #555;
          font-size: 15px;
          line-height: 1.6;
        }
        .db-article ul li::before {
          content: "";
          display: block;
          width: 8px;
          height: 8px;
          background: var(--fw-website-primary);
          flex-shrink: 0;
          margin-top: 6px;
        }
        @media (max-width: 900px) { .db-layout { grid-template-columns: 1fr !important; } }
      ` }), /* @__PURE__ */ jsxs("div", {
			ref,
			className: "max-w-7xl mx-auto px-6 md:px-8 db-layout " + (vis ? "db-on" : ""),
			style: {
				display: "grid",
				gridTemplateColumns: "1fr 320px",
				gap: "64px",
				alignItems: "start"
			},
			children: [/* @__PURE__ */ jsxs("article", {
				className: "db-wrap db-article",
				children: [typeof dienst.body === "string" ? /<[^>]+>/.test(dienst.body) ? /* @__PURE__ */ jsx(RichTextContent, { html: dienst.body }) : dienst.body.split("\n\n").map((para, i) => i === 0 ? /* @__PURE__ */ jsx("p", {
					className: "intro-p",
					children: para
				}, i) : /* @__PURE__ */ jsx("p", { children: para }, i)) : (dienst.body || []).map((block, i) => {
					if (block.type === "intro") return /* @__PURE__ */ jsx("p", {
						className: "intro-p",
						children: block.text
					}, i);
					if (block.type === "h2") return /* @__PURE__ */ jsx("h2", { children: block.text }, i);
					if (block.type === "quote") return /* @__PURE__ */ jsxs("blockquote", { children: [
						"\"",
						block.text,
						"\""
					] }, i);
					if (block.type === "bullets") return /* @__PURE__ */ jsx("ul", { children: block.items.map((item, j) => /* @__PURE__ */ jsx("li", { children: item }, j)) }, i);
					return /* @__PURE__ */ jsx("p", { children: block.text }, i);
				}), dienst.tags && dienst.tags.length > 0 && /* @__PURE__ */ jsxs("div", {
					style: {
						marginTop: "48px",
						paddingTop: "32px",
						borderTop: "1.5px solid #e0e0e0"
					},
					children: [/* @__PURE__ */ jsx("span", {
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "11px",
							letterSpacing: "1.5px",
							textTransform: "uppercase",
							color: "#aaa",
							marginRight: "12px"
						},
						children: "Tags:"
					}), dienst.tags.map((tag, i) => /* @__PURE__ */ jsx("span", {
						style: {
							display: "inline-block",
							background: "#e8e8e8",
							color: "#555",
							fontSize: "12px",
							fontWeight: 700,
							padding: "4px 12px",
							marginRight: "8px",
							marginBottom: "8px",
							letterSpacing: "0.3px"
						},
						children: tag
					}, i))]
				})]
			}), /* @__PURE__ */ jsx(Sidebar, {
				dienst,
				allDiensten
			})]
		})]
	});
}
function Sidebar({ dienst, allDiensten = [] }) {
	const others = allDiensten.filter((d) => d.id !== dienst.id);
	return /* @__PURE__ */ jsxs("aside", {
		style: {
			display: "flex",
			flexDirection: "column",
			gap: "32px"
		},
		children: [
			/* @__PURE__ */ jsxs("div", {
				style: {
					background: "#1c1c1c",
					padding: "28px 24px"
				},
				children: [/* @__PURE__ */ jsxs("h3", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "12px",
						textTransform: "uppercase",
						letterSpacing: "1px",
						color: "#fff",
						margin: "0 0 20px 0"
					},
					children: ["WAT WIJ ", /* @__PURE__ */ jsx("span", {
						style: { color: "var(--fw-website-primary)" },
						children: "LEVEREN"
					})]
				}), /* @__PURE__ */ jsx("div", {
					style: {
						display: "flex",
						flexDirection: "column",
						gap: "10px"
					},
					children: (typeof dienst.checklist === "string" ? dienst.checklist.split("\n").filter(Boolean) : dienst.checkitems || []).map((item, i) => /* @__PURE__ */ jsxs("div", {
						style: {
							display: "flex",
							alignItems: "flex-start",
							gap: "8px"
						},
						children: [/* @__PURE__ */ jsx("svg", {
							width: "16",
							height: "16",
							viewBox: "0 0 22 22",
							fill: "none",
							style: {
								flexShrink: 0,
								marginTop: "2px"
							},
							children: /* @__PURE__ */ jsx("polyline", {
								points: "3,11 9,17 20,5",
								stroke: "var(--fw-website-primary)",
								strokeWidth: "2.8",
								strokeLinecap: "round",
								strokeLinejoin: "round"
							})
						}), /* @__PURE__ */ jsx("span", {
							style: {
								color: "#ccc",
								fontSize: "13px",
								lineHeight: 1.55
							},
							children: item
						})]
					}, i))
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				style: {
					background: "#fff",
					padding: "24px",
					borderTop: "4px solid var(--fw-website-primary)"
				},
				children: [
					/* @__PURE__ */ jsx("h4", {
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "12px",
							textTransform: "uppercase",
							letterSpacing: "1px",
							color: "#1c1c1c",
							margin: "0 0 10px 0"
						},
						children: "OFFERTE AANVRAGEN"
					}),
					/* @__PURE__ */ jsxs("p", {
						style: {
							color: "#888",
							fontSize: "13px",
							lineHeight: 1.6,
							margin: "0 0 16px 0"
						},
						children: [
							"Interesse in ",
							dienst.title.toLowerCase(),
							"? Neem contact op â€” we reageren binnen 24 uur."
						]
					}),
					/* @__PURE__ */ jsx(Link, {
						to: "/contact",
						style: {
							display: "block",
							textAlign: "center",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "12px",
							textTransform: "uppercase",
							letterSpacing: "0.5px",
							color: "#fff",
							background: "var(--fw-website-primary)",
							padding: "14px 20px",
							textDecoration: "none",
							transition: "background .2s",
							marginBottom: "10px"
						},
						onMouseEnter: (e) => e.currentTarget.style.background = "var(--fw-website-primary-strong)",
						onMouseLeave: (e) => e.currentTarget.style.background = "var(--fw-website-primary)",
						children: "NEEM CONTACT OP"
					}),
					/* @__PURE__ */ jsx("a", {
						href: "tel:+31165205601",
						style: {
							display: "block",
							textAlign: "center",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "12px",
							textTransform: "uppercase",
							letterSpacing: "0.5px",
							color: "#888",
							textDecoration: "none",
							fontSize: "12px",
							marginTop: "8px"
						},
						children: "+31 (0)165 205 601"
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
				style: {
					fontFamily: "Arial Black, Arial, sans-serif",
					fontWeight: 900,
					fontSize: "12px",
					textTransform: "uppercase",
					letterSpacing: "1.5px",
					color: "#1c1c1c",
					margin: "0 0 20px 0",
					paddingBottom: "12px",
					borderBottom: "2px solid var(--fw-website-primary)"
				},
				children: "ANDERE DIENSTEN"
			}), /* @__PURE__ */ jsx("div", {
				style: {
					display: "flex",
					flexDirection: "column",
					gap: "4px"
				},
				children: others.map((d) => /* @__PURE__ */ jsxs(Link, {
					to: `/diensten/${d.id}`,
					style: {
						display: "flex",
						alignItems: "center",
						gap: "10px",
						padding: "10px 0",
						borderBottom: "1px solid #eee",
						textDecoration: "none"
					},
					onMouseEnter: (e) => {
						e.currentTarget.querySelector(".od-nr").style.background = "var(--fw-website-primary)";
						e.currentTarget.querySelector(".od-title").style.color = "var(--fw-website-primary)";
					},
					onMouseLeave: (e) => {
						e.currentTarget.querySelector(".od-nr").style.background = "#1c1c1c";
						e.currentTarget.querySelector(".od-title").style.color = "#1c1c1c";
					},
					children: [/* @__PURE__ */ jsx("span", {
						className: "od-nr",
						style: {
							background: "#1c1c1c",
							color: "var(--fw-website-primary)",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "10px",
							padding: "3px 7px",
							flexShrink: 0,
							transition: "background .2s"
						},
						children: d.nr
					}), /* @__PURE__ */ jsx("span", {
						className: "od-title",
						style: {
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "12px",
							textTransform: "uppercase",
							color: "#1c1c1c",
							lineHeight: 1.3,
							transition: "color .2s"
						},
						children: d.title
					})]
				}, d.id))
			})] })
		]
	});
}
function MeerDiensten({ currentId, allDiensten }) {
	const [ref, vis] = useInView$1(.1);
	const related = allDiensten.filter((d) => d.id !== currentId).slice(0, 3);
	return /* @__PURE__ */ jsxs("section", {
		style: {
			background: "#1c1c1c",
			padding: "72px 0"
		},
		children: [/* @__PURE__ */ jsx("style", { children: `
        .md-card { opacity:0; transform:translateY(24px); transition: opacity .55s ease, transform .55s ease; }
        .md-on .md-card:nth-child(1) { opacity:1; transform:none; transition-delay:.05s; }
        .md-on .md-card:nth-child(2) { opacity:1; transform:none; transition-delay:.18s; }
        .md-on .md-card:nth-child(3) { opacity:1; transform:none; transition-delay:.31s; }
        @media (max-width: 768px) { .md-grid { grid-template-columns: 1fr !important; } }
      ` }), /* @__PURE__ */ jsxs("div", {
			ref,
			className: "max-w-7xl mx-auto px-6 md:px-8 " + (vis ? "md-on" : ""),
			children: [/* @__PURE__ */ jsxs("div", {
				style: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					marginBottom: "40px",
					flexWrap: "wrap",
					gap: "16px"
				},
				children: [/* @__PURE__ */ jsxs("h2", {
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "clamp(18px, 2vw, 24px)",
						textTransform: "uppercase",
						letterSpacing: "-0.3px",
						margin: 0
					},
					children: [/* @__PURE__ */ jsx("span", {
						style: { color: "#fff" },
						children: "ANDERE "
					}), /* @__PURE__ */ jsx("span", {
						style: { color: "var(--fw-website-primary)" },
						children: "DIENSTEN"
					})]
				}), /* @__PURE__ */ jsxs(Link, {
					to: "/diensten",
					style: {
						fontFamily: "Arial Black, Arial, sans-serif",
						fontWeight: 900,
						fontSize: "12px",
						textTransform: "uppercase",
						letterSpacing: "0.5px",
						color: "var(--fw-website-primary)",
						textDecoration: "none",
						display: "flex",
						alignItems: "center",
						gap: "6px",
						transition: "gap .2s"
					},
					onMouseEnter: (e) => e.currentTarget.style.gap = "10px",
					onMouseLeave: (e) => e.currentTarget.style.gap = "6px",
					children: ["ALLE DIENSTEN", /* @__PURE__ */ jsx("svg", {
						width: "14",
						height: "14",
						viewBox: "0 0 24 24",
						fill: "none",
						children: /* @__PURE__ */ jsx("path", {
							d: "M5 12h14M12 5l7 7-7 7",
							stroke: "var(--fw-website-primary)",
							strokeWidth: "2.5",
							strokeLinecap: "round",
							strokeLinejoin: "round"
						})
					})]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "md-grid",
				style: {
					display: "grid",
					gridTemplateColumns: "repeat(3, 1fr)",
					gap: "24px"
				},
				children: related.map((d) => /* @__PURE__ */ jsxs(Link, {
					to: `/diensten/${d.id}`,
					className: "md-card",
					style: {
						textDecoration: "none",
						background: "#252525",
						display: "block",
						transition: "transform .25s ease, box-shadow .25s ease"
					},
					onMouseEnter: (e) => {
						e.currentTarget.style.transform = "translateY(-4px)";
						e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,0.3)";
					},
					onMouseLeave: (e) => {
						e.currentTarget.style.transform = "none";
						e.currentTarget.style.boxShadow = "none";
					},
					children: [/* @__PURE__ */ jsx("div", {
						style: {
							overflow: "hidden",
							height: "180px"
						},
						children: /* @__PURE__ */ jsx("img", {
							src: d.image || FALLBACK_IMAGES$1[d.id] || "/assets/about-us1-Fdlmxb8O.jpeg",
							alt: d.title,
							style: {
								width: "100%",
								height: "100%",
								objectFit: "cover",
								display: "block",
								transition: "transform .4s ease"
							},
							onMouseEnter: (e) => e.currentTarget.style.transform = "scale(1.05)",
							onMouseLeave: (e) => e.currentTarget.style.transform = "scale(1)"
						})
					}), /* @__PURE__ */ jsxs("div", {
						style: { padding: "22px 20px" },
						children: [
							/* @__PURE__ */ jsx("div", {
								style: {
									display: "flex",
									alignItems: "center",
									gap: "10px",
									marginBottom: "10px"
								},
								children: /* @__PURE__ */ jsx("span", {
									style: {
										background: "var(--fw-website-primary)",
										fontFamily: "Arial Black, Arial, sans-serif",
										fontWeight: 900,
										fontSize: "9px",
										letterSpacing: "1px",
										textTransform: "uppercase",
										color: "#1c1c1c",
										padding: "3px 8px"
									},
									children: d.nr
								})
							}),
							/* @__PURE__ */ jsx("h3", {
								style: {
									fontFamily: "Arial Black, Arial, sans-serif",
									fontWeight: 900,
									fontSize: "14px",
									textTransform: "uppercase",
									color: "#fff",
									margin: "0 0 10px 0",
									lineHeight: 1.3,
									letterSpacing: "-0.1px"
								},
								children: d.title
							}),
							/* @__PURE__ */ jsxs("p", {
								style: {
									color: "#777",
									fontSize: "12.5px",
									lineHeight: 1.6,
									margin: "0 0 14px 0"
								},
								children: [d.excerpt.substring(0, 90), "..."]
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "var(--fw-website-primary)",
									fontFamily: "Arial Black, Arial, sans-serif",
									fontWeight: 900,
									fontSize: "11px",
									textTransform: "uppercase",
									letterSpacing: "0.5px"
								},
								children: "MEER INFORMATIE →"
							})
						]
					})]
				}, d.id))
			})]
		})]
	});
}
function DienstDetailPage() {
	const { slug } = useParams();
	const navigate = useNavigate();
	const { cms } = useCms();
	const allDiensten = cms.diensten && cms.diensten.length ? cms.diensten : diensten_fallback;
	const dienst = allDiensten.find((d) => d.id === slug);
	useEffect(() => {
		if (!dienst) navigate("/diensten", { replace: true });
		else window.scrollTo({
			top: 0,
			behavior: "instant"
		});
	}, [
		id,
		dienst,
		navigate
	]);
	if (!dienst) return null;
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(DienstHero, { dienst }),
		/* @__PURE__ */ jsx(DienstBody, {
			dienst,
			allDiensten
		}),
		/* @__PURE__ */ jsx(MeerDiensten, {
			currentId: dienst.id,
			allDiensten
		}),
		/* @__PURE__ */ jsx(CtaSection, {})
	] });
}
//#endregion
//#region src/pages/SectorenPage.jsx
var FALLBACK_IMAGES = [
	about_us1_default,
	over_ons1_default,
	over_ons2_default,
	about_us2_default,
	about_us3_default
];
function useInView(threshold = .1) {
	const ref = useRef(null);
	const [vis, setVis] = useState(false);
	useEffect(() => {
		const obs = new IntersectionObserver(([e]) => {
			if (e.isIntersecting) setVis(true);
		}, { threshold });
		if (ref.current) obs.observe(ref.current);
		return () => obs.disconnect();
	}, [threshold]);
	return [ref, vis];
}
function CheckIcon() {
	return /* @__PURE__ */ jsx("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 22 22",
		fill: "none",
		style: {
			flexShrink: 0,
			marginTop: "3px"
		},
		children: /* @__PURE__ */ jsx("polyline", {
			points: "3,11 9,17 20,5",
			stroke: "var(--fw-website-primary)",
			strokeWidth: "2.8",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
function PageHero() {
	const { t, localizePath } = useLanguage();
	const { cms } = useCms();
	const cmsPage = (cms.pages || []).find((p) => p.key === "sectors") || {};
	const cmsTitle = cmsPage.heroTitle || "";
	const cmsText = cmsPage.heroSubtitle || "";
	return /* @__PURE__ */ jsxs("section", {
		style: {
			position: "relative",
			width: "100%",
			minHeight: "380px",
			display: "flex",
			alignItems: "center",
			overflow: "hidden",
			background: "#141616"
		},
		children: [
			/* @__PURE__ */ jsx("div", { style: {
				position: "absolute",
				inset: 0,
				backgroundImage: `url(${cms.hero?.image || "/assets/hero-background-a4nmQpHQ.jpeg"})`,
				backgroundSize: "cover",
				backgroundPosition: "center right"
			} }),
			/* @__PURE__ */ jsx("div", { style: {
				position: "absolute",
				inset: 0,
				background: "linear-gradient(90deg,rgba(20,22,22,0.94) 0%,rgba(20,22,22,0.76) 55%,rgba(20,22,22,0.4) 100%)"
			} }),
			/* @__PURE__ */ jsxs("div", {
				className: "relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8",
				style: {
					paddingTop: "64px",
					paddingBottom: "64px"
				},
				children: [
					/* @__PURE__ */ jsxs("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: "8px",
							marginBottom: "24px"
						},
						children: [
							/* @__PURE__ */ jsx(Link, {
								to: localizePath("/"),
								style: {
									color: "var(--fw-website-primary)",
									fontSize: "13px",
									textDecoration: "none",
									fontWeight: 700,
									letterSpacing: "0.5px",
									textTransform: "uppercase"
								},
								children: t("common.home", "Home")
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "#666",
									fontSize: "13px"
								},
								children: ">"
							}),
							/* @__PURE__ */ jsx("span", {
								style: {
									color: "#aaa",
									fontSize: "13px",
									fontWeight: 700,
									letterSpacing: "0.5px",
									textTransform: "uppercase"
								},
								children: t("sectorsPage.breadcrumb", "Sectors")
							})
						]
					}),
					/* @__PURE__ */ jsx("h1", {
						style: {
							margin: "0 0 16px 0",
							fontFamily: "Arial Black, Arial, sans-serif",
							fontWeight: 900,
							fontSize: "clamp(28px,4vw,56px)",
							lineHeight: 1.05,
							letterSpacing: "-0.5px",
							textTransform: "uppercase"
						},
						children: cmsTitle ? /* @__PURE__ */ jsx("span", {
							style: { color: "var(--fw-website-primary)" },
							children: cmsTitle
						}) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", {
							style: { color: "var(--fw-website-primary)" },
							children: t("sectorsPage.heroTitle", "STEEL, STAINLESS & ALU ")
						}), /* @__PURE__ */ jsx("span", {
							style: { color: "#fff" },
							children: t("sectorsPage.heroAccent", "FOR EVERY SECTOR")
						})] })
					}),
					/* @__PURE__ */ jsx("p", {
						style: {
							margin: 0,
							color: "#bbb",
							fontSize: "clamp(14px,1.6vw,17px)",
							lineHeight: 1.6,
							maxWidth: "540px"
						},
						children: cmsText || t("sectorsPage.heroText", "FerroWorks delivers custom metal solutions for construction, industry, architecture and maritime applications. Always skilled, always tailored.")
					}),
					/* @__PURE__ */ jsx("div", { style: {
						width: "56px",
						height: "4px",
						background: "var(--fw-website-primary)",
						marginTop: "28px",
						borderRadius: "2px"
					} })
				]
			})
		]
	});
}
function SectorBlock({ sector, index }) {
	const [ref, vis] = useInView();
	const { t, localizePath } = useLanguage();
	const isEven = index % 2 === 0;
	const bg = isEven ? "#f4f4f4" : "#fff";
	const img = sector.image || FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
	const checkItems = sector.items ? sector.items.split("\n").filter(Boolean) : [];
	const textBlock = /* @__PURE__ */ jsxs("div", { children: [
		false,
		/* @__PURE__ */ jsx("h2", {
			style: {
				margin: "12px 0 16px 0",
				fontFamily: "Arial Black, Arial, sans-serif",
				fontWeight: 900,
				fontSize: "clamp(22px,2.6vw,36px)",
				textTransform: "uppercase",
				lineHeight: 1.1,
				letterSpacing: "-0.3px",
				color: "#1c1c1c"
			},
			children: sector.naam
		}),
		sector.intro && /<[^>]+>/.test(sector.intro) ? /* @__PURE__ */ jsx(RichTextContent, {
			html: sector.intro,
			style: {
				color: "#666",
				fontSize: "15px",
				lineHeight: 1.7,
				margin: "0 0 28px 0"
			}
		}) : /* @__PURE__ */ jsx("p", {
			style: {
				color: "#666",
				fontSize: "15px",
				lineHeight: 1.7,
				margin: "0 0 28px 0"
			},
			children: sector.intro || sector.tagline
		}),
		/* @__PURE__ */ jsx("div", {
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "11px",
				marginBottom: "32px"
			},
			children: checkItems.map((item, i) => /* @__PURE__ */ jsxs("div", {
				style: {
					display: "flex",
					alignItems: "flex-start",
					gap: "10px"
				},
				children: [/* @__PURE__ */ jsx(CheckIcon, {}), /* @__PURE__ */ jsx("span", {
					style: {
						color: "#555",
						fontSize: "14.5px",
						lineHeight: 1.6
					},
					children: item
				})]
			}, i))
		})
	] });
	const imageBlock = /* @__PURE__ */ jsx("div", {
		style: { position: "relative" },
		children: /* @__PURE__ */ jsx("div", {
			style: {
				position: "relative",
				zIndex: 1,
				overflow: "hidden",
				boxShadow: "0 8px 32px rgba(0,0,0,0.12)"
			},
			children: /* @__PURE__ */ jsx("img", {
				className: "sector-image",
				src: img,
				alt: sector.naam,
				style: {
					width: "100%",
					height: "400px",
					objectFit: "cover",
					objectPosition: "center",
					display: "block"
				}
			})
		})
	});
	return /* @__PURE__ */ jsxs("section", {
		id: sector.id,
		style: {
			background: bg,
			padding: "88px 0"
		},
		children: [/* @__PURE__ */ jsx("style", { children: `
        .sb${index}-l{opacity:0;transform:translateX(-36px);transition:opacity .65s ease,transform .65s ease}
        .sb${index}-r{opacity:0;transform:translateX(36px);transition:opacity .65s .15s ease,transform .65s .15s ease}
        .sb${index}-on .sb${index}-l,.sb${index}-on .sb${index}-r{opacity:1;transform:none}
        @media(max-width:768px){.sb${index}-g{grid-template-columns:1fr!important}}
      ` }), /* @__PURE__ */ jsxs("div", {
			ref,
			className: `max-w-7xl mx-auto px-6 md:px-8 fw-sector-grid sb${index}-g` + (vis ? ` sb${index}-on` : ""),
			style: {
				display: "grid",
				gridTemplateColumns: "1fr 1fr",
				gap: "80px",
				alignItems: "center"
			},
			children: [/* @__PURE__ */ jsx("div", {
				className: `sb${index}-l`,
				children: isEven ? textBlock : imageBlock
			}), /* @__PURE__ */ jsx("div", {
				className: `sb${index}-r`,
				children: isEven ? imageBlock : textBlock
			})]
		})]
	});
}
function SectorenPage() {
	const { cms } = useCms();
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero, {}),
		(cms.sectoren || []).map((sector, i) => /* @__PURE__ */ jsx(SectorBlock, {
			sector,
			index: i
		}, sector.id)),
		/* @__PURE__ */ jsx(CtaSection, {})
	] });
}
//#endregion
//#region src/pages/ManagedContentPage.jsx
function ManagedContentPage() {
	const { cms } = useCms();
	const { t, localizePath } = useLanguage();
	const location = useLocation();
	const page = (cms.pages || []).find((item) => item.path === location.pathname);
	if (!page) return null;
	const pdfUrl = page.pdfUrl ? resolveMediaUrl(page.pdfUrl) : "";
	const pdfLabel = page.pdfLabel || t("managedPage.pdfLabel", "Bekijk document");
	const pdfDownloadOnly = Boolean(page.pdfDownloadOnly);
	const isLegalPage = ["privacy", "terms"].includes(page.key);
	const pdfFilename = pdfUrl ? pdfUrl.split("/").pop() : "";
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsxs("section", {
			style: {
				position: "relative",
				width: "100%",
				minHeight: "320px",
				display: "flex",
				alignItems: "center",
				overflow: "hidden",
				background: "#141616"
			},
			children: [
				/* @__PURE__ */ jsx("div", { style: {
					position: "absolute",
					inset: 0,
					backgroundImage: `url(${cms.hero?.image || "/assets/hero-background-a4nmQpHQ.jpeg"})`,
					backgroundSize: "cover",
					backgroundPosition: "center right"
				} }),
				/* @__PURE__ */ jsx("div", { style: {
					position: "absolute",
					inset: 0,
					background: "linear-gradient(90deg, rgba(20,22,22,0.93) 0%, rgba(20,22,22,0.75) 55%, rgba(20,22,22,0.4) 100%)"
				} }),
				/* @__PURE__ */ jsxs("div", {
					className: "relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8",
					style: {
						paddingTop: "64px",
						paddingBottom: "64px"
					},
					children: [
						/* @__PURE__ */ jsxs("div", {
							style: {
								display: "flex",
								alignItems: "center",
								gap: "8px",
								marginBottom: "24px"
							},
							children: [
								/* @__PURE__ */ jsx(Link, {
									to: localizePath("/"),
									style: {
										color: "var(--fw-website-primary)",
										fontSize: "13px",
										textDecoration: "none",
										fontWeight: 700,
										letterSpacing: "0.5px",
										textTransform: "uppercase"
									},
									children: t("common.home", "Home")
								}),
								/* @__PURE__ */ jsx("span", {
									style: {
										color: "#666",
										fontSize: "13px"
									},
									children: ">"
								}),
								/* @__PURE__ */ jsx("span", {
									style: {
										color: "#aaa",
										fontSize: "13px",
										fontWeight: 700,
										letterSpacing: "0.5px",
										textTransform: "uppercase"
									},
									children: page.name
								})
							]
						}),
						/* @__PURE__ */ jsx("h1", {
							style: {
								margin: "0 0 16px 0",
								fontFamily: "Arial Black, Arial, sans-serif",
								fontWeight: 900,
								fontSize: "clamp(28px, 4vw, 56px)",
								lineHeight: 1.05,
								letterSpacing: "-0.5px",
								textTransform: "uppercase"
							},
							children: /* @__PURE__ */ jsx("span", {
								style: { color: "var(--fw-website-primary)" },
								children: page.heroTitle || page.name
							})
						}),
						/* @__PURE__ */ jsx("p", {
							style: {
								margin: 0,
								color: "#bbb",
								fontSize: "clamp(14px, 1.6vw, 17px)",
								lineHeight: 1.6,
								maxWidth: "680px"
							},
							children: page.heroSubtitle || page.metaDescription
						})
					]
				})
			]
		}),
		/* @__PURE__ */ jsx("section", {
			style: {
				background: "#f4f4f4",
				padding: "80px 0"
			},
			children: /* @__PURE__ */ jsxs("div", {
				className: "max-w-5xl mx-auto px-6 md:px-8",
				children: [/* @__PURE__ */ jsx("div", {
					style: {
						background: "#fff",
						padding: "48px",
						boxShadow: "0 10px 35px rgba(0,0,0,0.05)"
					},
					children: /* @__PURE__ */ jsx(RichTextContent, {
						html: page.body || `<p>${t("managedPage.noContent", "No content configured yet.")}</p>`,
						className: "managed-content-page"
					})
				}), pdfUrl ? /* @__PURE__ */ jsxs("div", {
					style: {
						background: "#fff",
						padding: "28px 32px",
						boxShadow: "0 10px 35px rgba(0,0,0,0.05)",
						marginTop: "24px",
						display: "grid",
						gap: "20px"
					},
					children: [/* @__PURE__ */ jsxs("div", {
						style: {
							display: "flex",
							alignItems: "flex-start",
							justifyContent: "space-between",
							gap: "16px",
							flexWrap: "wrap"
						},
						children: [/* @__PURE__ */ jsxs("div", {
							style: {
								display: "grid",
								gap: "8px"
							},
							children: [
								/* @__PURE__ */ jsx("div", {
									style: {
										fontFamily: "Arial Black, Arial, sans-serif",
										fontSize: "12px",
										textTransform: "uppercase",
										color: "#1c1c1c",
										marginBottom: "2px"
									},
									children: isLegalPage ? "Officieel document" : "Document"
								}),
								/* @__PURE__ */ jsx("div", {
									style: {
										fontSize: "14px",
										color: "#666",
										lineHeight: 1.7
									},
									children: pdfDownloadOnly ? t("managedPage.pdfDownloadDescription", "Download the attached PDF document for this page.") : t("managedPage.pdfDescription", "Open or download the attached PDF document for this page.")
								}),
								/* @__PURE__ */ jsx("div", {
									style: {
										fontSize: "12px",
										color: "#999",
										wordBreak: "break-all"
									},
									children: pdfFilename
								})
							]
						}), /* @__PURE__ */ jsx("div", {
							style: {
								display: "flex",
								gap: "10px",
								flexWrap: "wrap"
							},
							children: /* @__PURE__ */ jsx("a", {
								href: pdfUrl,
								target: "_blank",
								rel: "noreferrer",
								style: {
									display: "inline-flex",
									alignItems: "center",
									justifyContent: "center",
									padding: "12px 22px",
									borderRadius: "999px",
									background: "var(--fw-website-primary)",
									color: "var(--fw-website-secondary)",
									textDecoration: "none",
									fontWeight: 800,
									fontSize: "13px",
									letterSpacing: "0.4px",
									textTransform: "uppercase",
									whiteSpace: "nowrap"
								},
								children: pdfLabel
							})
						})]
					}), !pdfDownloadOnly ? /* @__PURE__ */ jsx("div", {
						style: {
							border: "1px solid #ececec",
							borderRadius: "10px",
							overflow: "hidden",
							background: "#f9f9f9"
						},
						children: /* @__PURE__ */ jsx("iframe", {
							src: pdfUrl,
							title: `${page.name} PDF`,
							style: {
								width: "100%",
								minHeight: "720px",
								border: "none",
								display: "block"
							}
						})
					}) : null]
				}) : null]
			})
		}),
		/* @__PURE__ */ jsx("style", { children: `
        .managed-content-page h2 {
          font-family: Arial Black, Arial, sans-serif;
          font-size: 24px;
          line-height: 1.15;
          text-transform: uppercase;
          color: #1c1c1c;
          margin: 32px 0 16px;
        }
        .managed-content-page p {
          color: #555;
          font-size: 15px;
          line-height: 1.8;
          margin: 0 0 18px;
        }
        .managed-content-page ul {
          margin: 0 0 24px;
          padding-left: 20px;
          color: #555;
          line-height: 1.8;
        }
      ` })
	] });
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
	} else if (canonicalPath === "/sectoren") title = pageConfig?.metaTitle || `Sectoren | ${site.naam || "FerroWorks"}`;
	else if (canonicalPath === "/blog") title = pageConfig?.metaTitle || `Blog | ${site.naam || "FerroWorks"}`;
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
				areaServed: ["Netherlands", "Belgium"],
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
				areaServed: schemaType === "Service" ? ["Netherlands", "Belgium"] : void 0,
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
var AdminPage = lazy(() => import("./assets/admin-Dhu4Xc6D.js").then((n) => n.t));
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
function HomePage() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(HeroBanner, {}),
		/* @__PURE__ */ jsx(WatFernaSection, {}),
		/* @__PURE__ */ jsx(ClientLogosSection, {}),
		/* @__PURE__ */ jsx(WatOnsAndersMaakt, {}),
		/* @__PURE__ */ jsx(OnzeSectoren, {}),
		/* @__PURE__ */ jsx(ProjectenSlider, {}),
		/* @__PURE__ */ jsx(UwProjectSection, {}),
		/* @__PURE__ */ jsx(FaqSection, {}),
		/* @__PURE__ */ jsx(CtaSection, {})
	] });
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
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(RouteSeo, {}),
		/* @__PURE__ */ jsx(Navbar, {}),
		/* @__PURE__ */ jsx("main", {
			className: "fw-page",
			children: /* @__PURE__ */ jsx(Outlet, {})
		}, location.pathname),
		/* @__PURE__ */ jsx(Footer, {})
	] });
}
function AppSkeleton() {
	const isAdmin = useLocation().pathname.startsWith("/admin");
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("style", { children: `
        @keyframes fw-skeleton-pulse {
          0% { opacity: 0.5; }
          50% { opacity: 1; }
          100% { opacity: 0.5; }
        }
      ` }), /* @__PURE__ */ jsx("div", {
		style: {
			minHeight: "100vh",
			background: isAdmin ? "#f2f3f5" : "#ffffff",
			animation: "fw-skeleton-pulse 1.6s ease-in-out infinite"
		},
		children: isAdmin ? /* @__PURE__ */ jsxs("div", {
			style: {
				display: "flex",
				minHeight: "100vh"
			},
			children: [/* @__PURE__ */ jsx("div", { style: {
				width: "240px",
				background: "#141616"
			} }), /* @__PURE__ */ jsxs("div", {
				style: { flex: 1 },
				children: [/* @__PURE__ */ jsx("div", { style: {
					height: "72px",
					background: "#ffffff",
					borderBottom: "1px solid #ebebeb"
				} }), /* @__PURE__ */ jsxs("div", {
					style: { padding: "28px 32px" },
					children: [
						/* @__PURE__ */ jsx("div", { style: {
							height: "22px",
							width: "220px",
							background: "#e5e7eb",
							borderRadius: "8px",
							marginBottom: "12px"
						} }),
						/* @__PURE__ */ jsx("div", { style: {
							height: "12px",
							width: "380px",
							background: "#eceef1",
							borderRadius: "999px",
							marginBottom: "28px"
						} }),
						/* @__PURE__ */ jsx("div", {
							style: {
								display: "grid",
								gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
								gap: "18px",
								marginBottom: "24px"
							},
							children: Array.from({ length: 4 }).map((_, index) => /* @__PURE__ */ jsx("div", { style: {
								height: "108px",
								background: "#ffffff",
								borderRadius: "10px",
								boxShadow: "0 1px 4px rgba(0,0,0,0.05)"
							} }, index))
						}),
						/* @__PURE__ */ jsxs("div", {
							style: {
								display: "grid",
								gridTemplateColumns: "minmax(0, 1fr) 320px",
								gap: "20px"
							},
							children: [/* @__PURE__ */ jsx("div", { style: {
								height: "320px",
								background: "#ffffff",
								borderRadius: "10px",
								boxShadow: "0 1px 4px rgba(0,0,0,0.05)"
							} }), /* @__PURE__ */ jsx("div", { style: {
								height: "320px",
								background: "#ffffff",
								borderRadius: "10px",
								boxShadow: "0 1px 4px rgba(0,0,0,0.05)"
							} })]
						})
					]
				})]
			})]
		}) : /* @__PURE__ */ jsxs(Fragment, { children: [
			/* @__PURE__ */ jsx("div", { style: {
				height: "78px",
				borderBottom: "1px solid #f1f1f1",
				background: "#ffffff"
			} }),
			/* @__PURE__ */ jsx("div", {
				style: {
					background: "#141616",
					padding: "80px 24px"
				},
				children: /* @__PURE__ */ jsxs("div", {
					style: {
						maxWidth: "1200px",
						margin: "0 auto"
					},
					children: [
						/* @__PURE__ */ jsx("div", { style: {
							height: "56px",
							width: "48%",
							background: "rgba(255,255,255,0.10)",
							borderRadius: "10px",
							marginBottom: "14px"
						} }),
						/* @__PURE__ */ jsx("div", { style: {
							height: "56px",
							width: "42%",
							background: "rgba(255,255,255,0.08)",
							borderRadius: "10px",
							marginBottom: "28px"
						} }),
						/* @__PURE__ */ jsx("div", { style: {
							height: "16px",
							width: "54%",
							background: "rgba(255,255,255,0.10)",
							borderRadius: "999px",
							marginBottom: "12px"
						} }),
						/* @__PURE__ */ jsx("div", { style: {
							height: "16px",
							width: "46%",
							background: "rgba(255,255,255,0.08)",
							borderRadius: "999px",
							marginBottom: "36px"
						} }),
						/* @__PURE__ */ jsx("div", { style: {
							height: "48px",
							width: "220px",
							background: "rgba(255,255,255,0.10)",
							borderRadius: "999px"
						} })
					]
				})
			}),
			/* @__PURE__ */ jsx("div", {
				style: {
					maxWidth: "1200px",
					margin: "0 auto",
					padding: "48px 24px"
				},
				children: /* @__PURE__ */ jsx("div", {
					style: {
						display: "grid",
						gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
						gap: "24px"
					},
					children: Array.from({ length: 6 }).map((_, index) => /* @__PURE__ */ jsx("div", { style: {
						height: "220px",
						background: "#f5f5f5",
						borderRadius: "12px"
					} }, index))
				})
			})
		] })
	})] });
}
function AppContent() {
	const { loading } = useCms();
	if (loading) return /* @__PURE__ */ jsx(AppSkeleton, {});
	return /* @__PURE__ */ jsx(AppRoutes, {});
}
function AppRoutes() {
	return /* @__PURE__ */ jsxs(Routes, { children: [/* @__PURE__ */ jsxs(Route, {
		element: /* @__PURE__ */ jsx(PublicLayout, {}),
		children: [
			/* @__PURE__ */ jsx(Route, {
				path: "/",
				element: /* @__PURE__ */ jsx(HomePage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en",
				element: /* @__PURE__ */ jsx(HomePage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/over-ons",
				element: /* @__PURE__ */ jsx(OverOnsPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/about",
				element: /* @__PURE__ */ jsx(OverOnsPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/diensten",
				element: /* @__PURE__ */ jsx(DienstenPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/diensten/:slug",
				element: /* @__PURE__ */ jsx(DienstDetailPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/services",
				element: /* @__PURE__ */ jsx(DienstenPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/services/:slug",
				element: /* @__PURE__ */ jsx(DienstDetailPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/sectoren",
				element: /* @__PURE__ */ jsx(SectorenPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/sectors",
				element: /* @__PURE__ */ jsx(SectorenPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/blog",
				element: /* @__PURE__ */ jsx(BlogPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/blog/:slug",
				element: /* @__PURE__ */ jsx(BlogDetailPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/blog",
				element: /* @__PURE__ */ jsx(BlogPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/blog/:slug",
				element: /* @__PURE__ */ jsx(BlogDetailPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/contact",
				element: /* @__PURE__ */ jsx(ContactPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/contact",
				element: /* @__PURE__ */ jsx(ContactPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/privacy-policy",
				element: /* @__PURE__ */ jsx(ManagedContentPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/privacy-policy",
				element: /* @__PURE__ */ jsx(ManagedContentPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/algemene-voorwaarden",
				element: /* @__PURE__ */ jsx(ManagedContentPage, {})
			}),
			/* @__PURE__ */ jsx(Route, {
				path: "/en/terms-and-conditions",
				element: /* @__PURE__ */ jsx(ManagedContentPage, {})
			})
		]
	}), /* @__PURE__ */ jsx(Route, {
		path: "/admin/*",
		element: /* @__PURE__ */ jsx(AdminRoute, {})
	})] });
}
function App({ RouterComponent = BrowserRouter, routerProps = {}, initialCms = null }) {
	return /* @__PURE__ */ jsx(RouterComponent, {
		...routerProps,
		children: /* @__PURE__ */ jsx(LanguageProvider, { children: /* @__PURE__ */ jsxs(CmsProvider, {
			initialCms,
			children: [/* @__PURE__ */ jsx(ThemeStyles, {}), /* @__PURE__ */ jsx(AppContent, {})]
		}) })
	});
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
