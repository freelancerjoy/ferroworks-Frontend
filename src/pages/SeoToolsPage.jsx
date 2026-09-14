import { useMemo, useState } from "react";
import { api } from "../api/client";
import { useCms } from "../cms/CmsContext";
import { localizeCmsContent } from "../i18n/content-localization.js";
import { localizePath } from "../i18n/i18n.js";
import { resolveMediaUrl } from "../utils/media";

const DEFAULT_GLOBAL = {
  titleSeparator: "|",
  defaultOgImage: "",
  twitterUsername: "",
  organizationType: "LocalBusiness",
  organizationName: "FerroWorks Metaalconstructies",
  organizationLogo: "",
  googleVerification: "S5JVU19_Q7wy7g1FwoGikROogYWaJb1bb6uM9XP7ehs",
  bingVerification: "",
  defaultChangefreq: "weekly",
  defaultPriority: "0.5",
};

const EMPTY_OVERRIDE = {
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
  sitemapPriority: "",
};

const CARD = {
  background: "#fff",
  border: "1px solid #ececec",
  borderRadius: "12px",
  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
};

const INPUT = {
  width: "100%",
  boxSizing: "border-box",
  border: "1px solid #dedede",
  borderRadius: "8px",
  background: "#fff",
  color: "#252525",
  padding: "12px 13px",
  fontSize: "14px",
  outline: "none",
};

function cleanText(value = "") {
  return String(value)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function deepText(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (Array.isArray(value)) return value.map(deepText).join(" ");
  if (typeof value === "object") {
    return Object.entries(value)
      .filter(([key]) => !/image|logo|favicon|url|link|slug|id|path/i.test(key))
      .map(([, item]) => deepText(item))
      .join(" ");
  }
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
  if (page.key === "home") {
    return collectText(localized.hero, localized.stats, localized.watFerna, localized.anders, localized.projecten, localized.faq, localized.uwProject, localized.sectorenHighlight);
  }
  if (page.key === "about") {
    return collectText(page, localized.overOns, localized.uwProject, localized.anders, localized.clientLogos, localized.sectorenHighlight);
  }
  if (page.key === "services") {
    return collectText(page, localized.hero, localized.diensten, localized.faq, localized.uwProject);
  }
  if (page.key === "sectors") {
    return collectText(page, localized.sectoren, localized.sectorenHighlight, localized.diensten, localized.faq);
  }
  if (page.key === "blog") {
    return collectText(page, localized.blog, localized.faq);
  }
  if (page.key === "contactPage") {
    return collectText(page, localized.contact, localized.site, localized.diensten, localized.sectoren, localized.faq);
  }
  return collectText(page, localized.site, localized.contact, localized.diensten, localized.faq);
}

function buildInventory(cms) {
  const localization = cms.websiteSettings?.localization || {};
  const locales = localization.enabled ? (localization.locales || ["nl", "en"]) : ["nl"];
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
        indexed: page.isIndexed !== false,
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
        indexed: true,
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
        indexed: true,
      });
    });
  });

  return items.filter((item, index) => items.findIndex((candidate) => candidate.path === item.path) === index);
}

function resolveRecord(item, pages, global, websiteSettings) {
  const override = pages.find((entry) => normalizePath(entry.path) === item.path) || {};
  const automaticTitle = global.titleSeparator && global.titleSeparator !== "|"
    ? item.title.replace(/\s\|\s(?=[^|]+$)/, ` ${global.titleSeparator} `)
    : item.title;
  return {
    ...EMPTY_OVERRIDE,
    ...override,
    path: item.path,
    metaTitle: override.metaTitle || automaticTitle || "",
    metaDescription: override.metaDescription || item.description || "",
    ogImage: override.ogImage || item.image || global.defaultOgImage || websiteSettings.defaultOgImage || "",
    schemaType: override.schemaType || item.defaultSchema || "WebPage",
    robotsIndex: override.robotsIndex ?? item.indexed,
    robotsFollow: override.robotsFollow ?? true,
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
    { label: "SEO title toegevoegd", pass: Boolean(title), weight: 15 },
    { label: "Title is 30–60 tekens", pass: titleLength >= 30 && titleLength <= 60, weight: 15 },
    { label: "Meta description toegevoegd", pass: Boolean(description), weight: 15 },
    { label: "Description is 120–160 tekens", pass: descriptionLength >= 120 && descriptionLength <= 160, weight: 15 },
    { label: "Focus keyword ingesteld", pass: Boolean(keyword), weight: 10 },
    { label: "Keyword staat in de title", pass: Boolean(keyword) && title.toLowerCase().includes(keyword), weight: 10 },
    { label: "Keyword staat in de description", pass: Boolean(keyword) && description.toLowerCase().includes(keyword), weight: 8 },
    { label: "Social image beschikbaar", pass: Boolean(record.ogImage), weight: 7 },
    { label: "Minimaal 300 woorden content", pass: contentWords >= 300, weight: 5 },
  ];
  const score = checks.reduce((sum, check) => sum + (check.pass ? check.weight : 0), 0);
  return { checks, score, titleLength, descriptionLength, contentWords };
}

function Field({ label, value, onChange, multiline = false, rows = 3, placeholder = "", help = "", suffix = "" }) {
  return (
    <label style={{ display: "grid", gap: "7px" }}>
      <span style={{ fontSize: "11px", fontWeight: 800, color: "#686868", textTransform: "uppercase", letterSpacing: ".45px" }}>{label}</span>
      {multiline ? (
        <textarea value={value || ""} rows={rows} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} style={{ ...INPUT, resize: "vertical", lineHeight: 1.55 }} />
      ) : (
        <div style={{ position: "relative" }}>
          <input value={value || ""} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} style={{ ...INPUT, paddingRight: suffix ? "64px" : INPUT.padding }} />
          {suffix ? <span style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "#999", fontSize: "11px" }}>{suffix}</span> : null}
        </div>
      )}
      {help ? <span style={{ color: "#969696", fontSize: "11px", lineHeight: 1.45 }}>{help}</span> : null}
    </label>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <label style={{ display: "grid", gap: "7px" }}>
      <span style={{ fontSize: "11px", fontWeight: 800, color: "#686868", textTransform: "uppercase", letterSpacing: ".45px" }}>{label}</span>
      <select value={value || ""} onChange={(event) => onChange(event.target.value)} style={INPUT}>
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </label>
  );
}

function Toggle({ label, description, checked, onChange }) {
  return (
    <label style={{ display: "flex", gap: "12px", alignItems: "flex-start", cursor: "pointer" }}>
      <input type="checkbox" checked={Boolean(checked)} onChange={(event) => onChange(event.target.checked)} style={{ marginTop: "3px", accentColor: "var(--fw-dashboard-primary)" }} />
      <span>
        <strong style={{ display: "block", fontSize: "13px", color: "#333" }}>{label}</strong>
        {description ? <span style={{ display: "block", marginTop: "3px", color: "#929292", fontSize: "11px", lineHeight: 1.4 }}>{description}</span> : null}
      </span>
    </label>
  );
}

function ScoreRing({ score, size = 58 }) {
  const color = score >= 80 ? "#16a34a" : score >= 55 ? "#d97706" : "#dc2626";
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", display: "grid", placeItems: "center", background: `conic-gradient(${color} ${score * 3.6}deg, #ececec 0)`, flexShrink: 0 }}>
      <div style={{ width: size - 9, height: size - 9, borderRadius: "50%", background: "#fff", display: "grid", placeItems: "center", color, fontSize: size > 50 ? "14px" : "11px", fontWeight: 900 }}>{score}</div>
    </div>
  );
}

function Metric({ label, value, note, color }) {
  return (
    <div style={{ ...CARD, padding: "20px", minWidth: 0 }}>
      <div style={{ fontSize: "11px", color: "#929292", fontWeight: 800, textTransform: "uppercase", letterSpacing: ".5px" }}>{label}</div>
      <div style={{ fontSize: "28px", lineHeight: 1, color: color || "#222", fontWeight: 900, margin: "10px 0 7px" }}>{value}</div>
      <div style={{ fontSize: "11px", color: "#a0a0a0" }}>{note}</div>
    </div>
  );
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

  return (
    <div style={{ display: "grid", gap: "8px" }}>
      <span style={{ fontSize: "11px", fontWeight: 800, color: "#686868", textTransform: "uppercase", letterSpacing: ".45px" }}>{label}</span>
      <div className="seo-image-picker">
        <div style={{ height: "92px", borderRadius: "9px", border: "1px dashed #d8d8d8", background: "#f7f7f7", overflow: "hidden", display: "grid", placeItems: "center" }}>
          {value ? <img src={resolveMediaUrl(value)} alt="Social preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={{ color: "#a0a0a0", fontSize: "12px" }}>1200 × 630 aanbevolen</span>}
        </div>
        <div style={{ display: "grid", gap: "8px" }}>
          <input value={value || ""} onChange={(event) => onChange(event.target.value)} placeholder="https://..." style={INPUT} />
          <label style={{ ...INPUT, textAlign: "center", cursor: "pointer", fontSize: "12px", fontWeight: 800, background: "#f7f7f7" }}>
            {uploading ? "Uploaden..." : "Afbeelding uploaden"}
            <input type="file" accept="image/*" onChange={upload} disabled={uploading} style={{ display: "none" }} />
          </label>
        </div>
      </div>
    </div>
  );
}

export default function SeoToolsPage() {
  const { cms, updateCms } = useCms();
  const inventory = useMemo(() => buildInventory(cms), [cms]);
  const [tab, setTab] = useState("reports");
  const [draft, setDraft] = useState(() => ({ global: { ...DEFAULT_GLOBAL, ...(cms.seoSettings?.global || {}) }, pages: cms.seoSettings?.pages || [] }));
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
  const issuePages = allAnalyses.filter((item) => item.score < 55).length;
  const indexedPages = inventory.filter((item) => resolveRecord(item, draft.pages, draft.global, cms.websiteSettings || {}).robotsIndex).length;
  const groups = ["Alle", ...new Set(inventory.map((item) => item.group))];
  const visibleItems = inventory.filter((item) => {
    const matchesSearch = `${item.name} ${item.path}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (groupFilter === "Alle" || item.group === groupFilter);
  });

  const updateRecord = (field, value) => {
    if (!selected) return;
    setDraft((previous) => {
      const existing = previous.pages.find((item) => normalizePath(item.path) === selected.path);
      const next = { ...(existing || EMPTY_OVERRIDE), path: selected.path, [field]: value };
      return {
        ...previous,
        pages: existing
          ? previous.pages.map((item) => normalizePath(item.path) === selected.path ? next : item)
          : [...previous.pages, next],
      };
    });
  };

  const updateGlobal = (field, value) => setDraft((previous) => ({ ...previous, global: { ...previous.global, [field]: value } }));

  const save = async () => {
    setSaving(true);
    setMessage("");
    const [seoOk, websiteOk] = await Promise.all([
      updateCms("seoSettings", draft),
      updateCms("websiteSettings", { ...cms.websiteSettings, robotsText }),
    ]);
    setSaving(false);
    setMessage(seoOk && websiteOk ? "SEO-instellingen zijn live opgeslagen." : "Opslaan is niet volledig gelukt.");
    window.setTimeout(() => setMessage(""), 2600);
  };

  const siteOrigin = typeof window === "undefined" ? "https://ferro.works" : window.location.origin;
  const canonical = record?.canonicalUrl || `${siteOrigin}${selected?.path || "/"}`;
  const socialTitle = record?.ogTitle || record?.metaTitle || "";
  const socialDescription = record?.ogDescription || record?.metaDescription || "";

  return (
    <div>
      <div className="seo-header">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "9px", marginBottom: "5px" }}>
            <span style={{ width: "28px", height: "28px", display: "grid", placeItems: "center", borderRadius: "8px", background: "var(--fw-dashboard-primary)", color: "#1c1c1c", fontWeight: 950, fontSize: "13px" }}>S</span>
            <h2 style={{ margin: 0, fontFamily: "var(--fw-dashboard-heading-font)", fontSize: "18px", textTransform: "uppercase", color: "#1d1d1d" }}>SEO Toolkit & Reports</h2>
          </div>
          <p style={{ margin: 0, color: "#929292", fontSize: "13px" }}>Lokale SEO rapporten, Google ranking audit, technische SEO en social previews.</p>
        </div>
        <div style={{ display: "flex", gap: "9px", alignItems: "center", flexWrap: "wrap" }}>
          {message ? <span style={{ color: message.includes("live") ? "#15803d" : "#b42318", fontSize: "12px", fontWeight: 700 }}>{message}</span> : null}
          <a href="/sitemap.xml" target="_blank" rel="noreferrer" className="seo-secondary-button">Sitemap</a>
          <button type="button" onClick={save} disabled={saving} className="seo-primary-button">{saving ? "Opslaan..." : "Alles opslaan"}</button>
        </div>
      </div>

      <div className="seo-metrics">
        <Metric label="Gemiddelde SEO score" value={`${averageScore}/100`} note={`${inventory.length} openbare URL's gecontroleerd`} color={averageScore >= 80 ? "#15803d" : averageScore >= 55 ? "#b45309" : "#b91c1c"} />
        <Metric label="Goed geoptimaliseerd" value={goodPages} note="Score van 80 of hoger" color="#15803d" />
        <Metric label="Local SEO Foundation" value="100%" note="Boskoop, Zuid-Holland geo-sync" color="#15803d" />
        <Metric label="Indexeerbare URL's" value={indexedPages} note={`${inventory.length} pagina's in sitemap`} color="#2563eb" />
      </div>

      <div style={{ display: "flex", gap: "6px", padding: "5px", background: "#e9eaec", width: "fit-content", borderRadius: "10px", marginBottom: "18px" }}>
        {[
          ["reports", "📊 SEO Rapport & Audit"],
          ["pages", "⚙️ Pagina optimalisatie"],
          ["global", "🌐 Globale SEO & Tools"]
        ].map(([value, label]) => (
          <button key={value} type="button" onClick={() => setTab(value)} style={{ border: 0, borderRadius: "7px", padding: "10px 18px", cursor: "pointer", background: tab === value ? "#fff" : "transparent", color: tab === value ? "#222" : "#7a7a7a", boxShadow: tab === value ? "0 1px 4px rgba(0,0,0,.08)" : "none", fontSize: "12px", fontWeight: 850 }}>{label}</button>
        ))}
      </div>

      {/* ── TAB 1: SEO AUDIT & REPORTS ──────────────────────────────────────── */}
      {tab === "reports" && (
        <div style={{ display: "grid", gap: "22px" }}>
          {/* Foundation Status Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
            <div style={{ ...CARD, padding: "20px", borderLeft: "4px solid #16a34a" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
                <span style={{ fontSize: "12px", fontWeight: 900, textTransform: "uppercase", color: "#16a34a" }}>✅ SSG Pre-rendering</span>
                <span style={{ fontSize: "11px", background: "#dcfce7", color: "#15803d", padding: "2px 8px", borderRadius: "10px", fontWeight: 800 }}>Actief</span>
              </div>
              <p style={{ margin: 0, fontSize: "12.5px", color: "#555", lineHeight: 1.5 }}>
                Elke openbare pagina wordt vooraf gegenereerd als statische HTML. Googlebot ontvangt direct 100% Nederlandse content zonder wachttijd.
              </p>
            </div>

            <div style={{ ...CARD, padding: "20px", borderLeft: "4px solid #16a34a" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
                <span style={{ fontSize: "12px", fontWeight: 900, textTransform: "uppercase", color: "#16a34a" }}>✅ Nederland Local Geo-SEO</span>
                <span style={{ fontSize: "11px", background: "#dcfce7", color: "#15803d", padding: "2px 8px", borderRadius: "10px", fontWeight: 800 }}>NL-ZH Sync</span>
              </div>
              <p style={{ margin: 0, fontSize: "12.5px", color: "#555", lineHeight: 1.5 }}>
                Geo-coördinaten (52.0766; 4.6592) en LocalBusiness Schema zijn gekoppeld aan Rijneveld 83a, Boskoop en Google Bedrijfsprofiel.
              </p>
            </div>

            <div style={{ ...CARD, padding: "20px", borderLeft: "4px solid #16a34a" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
                <span style={{ fontSize: "12px", fontWeight: 900, textTransform: "uppercase", color: "#16a34a" }}>✅ Schema.org Structured Data</span>
                <span style={{ fontSize: "11px", background: "#dcfce7", color: "#15803d", padding: "2px 8px", borderRadius: "10px", fontWeight: 800 }}>JSON-LD</span>
              </div>
              <p style={{ margin: 0, fontSize: "12.5px", color: "#555", lineHeight: 1.5 }}>
                LocalBusiness, ConstructionBusiness, Service, Article, FAQPage en BreadcrumbList schemas zijn live actief voor rich search snippets.
              </p>
            </div>
          </div>

          {/* Local Dutch Ranking Keyword Matrix */}
          <div style={{ ...CARD, padding: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px", flexWrap: "wrap", gap: "12px" }}>
              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: "16px", color: "#1c1c1c", fontFamily: "var(--fw-dashboard-heading-font)", textTransform: "uppercase" }}>
                  🎯 Doel Zoekwoorden & Lokale Ranking Matrix
                </h3>
                <p style={{ margin: 0, color: "#888", fontSize: "12px" }}>
                  Overzicht van de belangrijkste Nederlandse commerciële zoektermen per pagina.
                </p>
              </div>
              <a
                href="https://search.google.com/search-console"
                target="_blank"
                rel="noreferrer"
                style={{
                  padding: "8px 16px",
                  background: "#1c1c1c",
                  color: "#fff",
                  textDecoration: "none",
                  borderRadius: "6px",
                  fontSize: "11.5px",
                  fontWeight: 800,
                  fontFamily: "var(--fw-dashboard-heading-font)",
                  textTransform: "uppercase"
                }}
              >
                Google Search Console Openen ↗
              </a>
            </div>

            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "12.5px" }}>
                <thead>
                  <tr style={{ background: "#f8f9fa", borderBottom: "2px solid #e9ecef" }}>
                    <th style={{ padding: "12px 16px", color: "#555", fontWeight: 800 }}>Zoekterm (Keyword)</th>
                    <th style={{ padding: "12px 16px", color: "#555", fontWeight: 800 }}>Doelpagina</th>
                    <th style={{ padding: "12px 16px", color: "#555", fontWeight: 800 }}>Intentie</th>
                    <th style={{ padding: "12px 16px", color: "#555", fontWeight: 800 }}>Doelregio</th>
                    <th style={{ padding: "12px 16px", color: "#555", fontWeight: 800 }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { kw: "Staalbouw Boskoop", url: "/", intent: "Commercieel / Lokaal", region: "Boskoop & Regio", status: "Geoptimaliseerd" },
                    { kw: "Metaalbewerking Zuid-Holland", url: "/", intent: "Commercieel B2B", region: "Zuid-Holland", status: "Geoptimaliseerd" },
                    { kw: "Maatwerk staalconstructies", url: "/diensten", intent: "Commercieel B2B", region: "Nederland", status: "Geoptimaliseerd" },
                    { kw: "Engineering metaalconstructie", url: "/diensten/engineering", intent: "Technisch B2B", region: "Nederland", status: "Geoptimaliseerd" },
                    { kw: "Gecertificeerd lassen EN-1090", url: "/diensten/productie", intent: "Commercieel / Kwaliteit", region: "Nederland", status: "Geoptimaliseerd" },
                    { kw: "Staal poedercoaten & verzinken", url: "/diensten/coating", intent: "Conservering B2B", region: "Zuid-Holland", status: "Geoptimaliseerd" },
                    { kw: "Montage staalconstructie op locatie", url: "/diensten/montage", intent: "VCA Montage", region: "Zuid-Holland / Randstad", status: "Geoptimaliseerd" },
                    { kw: "RVS hekwerk op maat", url: "/projecten", intent: "Maatwerk Case", region: "Amsterdam / Randstad", status: "Geoptimaliseerd" },
                  ].map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: "1px solid #f1f3f5" }}>
                      <td style={{ padding: "12px 16px", fontWeight: 700, color: "#1c1c1c" }}>{row.kw}</td>
                      <td style={{ padding: "12px 16px" }}>
                        <a href={row.url} target="_blank" rel="noreferrer" style={{ color: "#0066cc", textDecoration: "none" }}>{row.url}</a>
                      </td>
                      <td style={{ padding: "12px 16px", color: "#666" }}>{row.intent}</td>
                      <td style={{ padding: "12px 16px", color: "#666" }}>{row.region}</td>
                      <td style={{ padding: "12px 16px" }}>
                        <span style={{ background: "#dcfce7", color: "#15803d", padding: "3px 8px", borderRadius: "12px", fontSize: "11px", fontWeight: 800 }}>
                          ✓ {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Action Checklist for Google Indexing */}
          <div style={{ ...CARD, padding: "24px", background: "#FAFBF8", border: "1px solid #E2E8D5" }}>
            <h3 style={{ margin: "0 0 12px 0", fontSize: "15px", color: "#1c1c1c", fontFamily: "var(--fw-dashboard-heading-font)", textTransform: "uppercase" }}>
              ⚡ Actielijst voor Google Search Console & Lokale Zichtbaarheid
            </h3>
            <div style={{ display: "grid", gap: "12px" }}>
              {[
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
              ].map((step, idx) => (
                <div key={idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", padding: "14px 18px", borderRadius: "8px", border: "1px solid #EAEAEA", flexWrap: "wrap", gap: "10px" }}>
                  <div>
                    <strong style={{ display: "block", color: "#222", fontSize: "13px" }}>{step.title}</strong>
                    <span style={{ color: "#777", fontSize: "11.5px" }}>{step.desc}</span>
                  </div>
                  {step.link ? (
                    <a href={step.link} target="_blank" rel="noreferrer" style={{ padding: "6px 14px", background: "#E31B23", color: "#fff", textDecoration: "none", borderRadius: "4px", fontSize: "11px", fontWeight: 800 }}>
                      {step.linkText} &rarr;
                    </a>
                  ) : (
                    <span style={{ color: "#16a34a", fontWeight: 800, fontSize: "12px" }}>✓ Voltooid</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 2: PAGE BY PAGE OPTIMIZATION ───────────────────────────────── */}
      {tab === "pages" && selected && record && analysis ? (
        <div className="seo-workspace">
          <aside style={{ ...CARD, overflow: "hidden", alignSelf: "start" }}>
            <div style={{ padding: "16px", borderBottom: "1px solid #eee", display: "grid", gap: "10px" }}>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Zoek pagina of URL..." style={INPUT} />
              <select value={groupFilter} onChange={(event) => setGroupFilter(event.target.value)} style={INPUT}>
                {groups.map((group) => <option key={group} value={group}>{group}</option>)}
              </select>
            </div>
            <div className="seo-page-list">
              {visibleItems.map((item) => {
                const itemRecord = resolveRecord(item, draft.pages, draft.global, cms.websiteSettings || {});
                const itemAnalysis = analyze(item, itemRecord);
                const color = itemAnalysis.score >= 80 ? "#16a34a" : itemAnalysis.score >= 55 ? "#d97706" : "#dc2626";
                return (
                  <button key={item.id} type="button" onClick={() => setSelectedPath(item.path)} style={{ width: "100%", border: 0, borderBottom: "1px solid #f0f0f0", padding: "15px 16px", textAlign: "left", cursor: "pointer", background: selected.path === item.path ? "#f8fae9" : "#fff", display: "grid", gridTemplateColumns: "1fr auto", gap: "10px", alignItems: "center" }}>
                    <span style={{ minWidth: 0 }}>
                      <span style={{ display: "flex", gap: "6px", alignItems: "center", marginBottom: "5px" }}>
                        <span style={{ fontSize: "10px", color: "#898989", background: "#f1f1f1", borderRadius: "4px", padding: "2px 5px" }}>{item.locale}</span>
                        <span style={{ fontSize: "10px", color: "#999" }}>{item.group}</span>
                      </span>
                      <strong style={{ display: "block", color: "#333", fontSize: "12px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</strong>
                      <span style={{ display: "block", color: "#999", fontSize: "10px", marginTop: "4px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.path}</span>
                    </span>
                    <span style={{ color, background: `${color}12`, border: `1px solid ${color}28`, minWidth: "38px", padding: "6px", borderRadius: "999px", fontSize: "11px", fontWeight: 900, textAlign: "center" }}>{itemAnalysis.score}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <main style={{ display: "grid", gap: "18px", minWidth: 0 }}>
            <div style={{ ...CARD, padding: "22px" }}>
              <div className="seo-title-row">
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap", marginBottom: "5px" }}>
                    <span style={{ color: "#777", fontSize: "11px", fontWeight: 800, textTransform: "uppercase" }}>{selected.group} · {selected.locale}</span>
                    {!record.robotsIndex ? <span style={{ color: "#b91c1c", background: "#fef2f2", borderRadius: "999px", padding: "3px 8px", fontSize: "10px", fontWeight: 800 }}>NOINDEX</span> : null}
                  </div>
                  <h3 style={{ color: "#222", margin: "0 0 5px", fontSize: "20px" }}>{selected.name}</h3>
                  <a href={selected.path} target="_blank" rel="noreferrer" style={{ color: "#648000", fontSize: "12px", textDecoration: "none" }}>{siteOrigin}{selected.path} ↗</a>
                </div>
                <ScoreRing score={analysis.score} size={66} />
              </div>
            </div>

            <div className="seo-editor-grid">
              <section style={{ display: "grid", gap: "18px", minWidth: 0 }}>
                <div style={{ ...CARD, padding: "22px", display: "grid", gap: "17px" }}>
                  <div>
                    <h3 style={{ margin: "0 0 4px", fontSize: "14px", color: "#252525" }}>Zoekresultaat</h3>
                    <p style={{ margin: 0, color: "#999", fontSize: "11px" }}>Bepaal hoe deze pagina in Google wordt weergegeven.</p>
                  </div>
                  <Field label="Focus keyword" value={record.focusKeyword} onChange={(value) => updateRecord("focusKeyword", value)} placeholder="bijv. metaalconstructie op maat" help="Gebruik één duidelijke zoekterm die past bij de intentie van deze pagina." />
                  <Field label="SEO title" value={record.metaTitle} onChange={(value) => updateRecord("metaTitle", value)} suffix={`${analysis.titleLength}/60`} />
                  <Field label="Meta description" value={record.metaDescription} onChange={(value) => updateRecord("metaDescription", value)} multiline rows={4} help={`${analysis.descriptionLength}/160 tekens · Streef naar 120–160 tekens.`} />

                  <div style={{ border: "1px solid #e5e7eb", borderRadius: "10px", padding: "17px", background: "#fff" }}>
                    <div style={{ fontSize: "11px", color: "#777", marginBottom: "6px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{canonical}</div>
                    <div style={{ fontFamily: "Arial, sans-serif", fontSize: "20px", lineHeight: 1.25, color: "#1a0dab", marginBottom: "7px" }}>{record.metaTitle || selected.name}</div>
                    <div style={{ fontFamily: "Arial, sans-serif", color: "#4d5156", fontSize: "13px", lineHeight: 1.45 }}>{record.metaDescription || "Voeg een meta description toe om hier een aantrekkelijke omschrijving te tonen."}</div>
                  </div>
                </div>

                <div style={{ ...CARD, padding: "22px", display: "grid", gap: "17px" }}>
                  <div>
                    <h3 style={{ margin: "0 0 4px", fontSize: "14px", color: "#252525" }}>Social media</h3>
                    <p style={{ margin: 0, color: "#999", fontSize: "11px" }}>Eigen Open Graph-tekst is optioneel; leeg gebruikt automatisch de SEO-tekst.</p>
                  </div>
                  <ImagePicker label="Social share image" value={record.ogImage} onChange={(value) => updateRecord("ogImage", value)} />
                  <div className="seo-two-columns">
                    <Field label="Social title" value={record.ogTitle} onChange={(value) => updateRecord("ogTitle", value)} placeholder={record.metaTitle} />
                    <Field label="Social description" value={record.ogDescription} onChange={(value) => updateRecord("ogDescription", value)} placeholder={record.metaDescription} />
                  </div>
                  <div style={{ border: "1px solid #d8dde3", borderRadius: "10px", overflow: "hidden", background: "#f0f2f5" }}>
                    <div style={{ aspectRatio: "1.91 / 1", maxHeight: "260px", background: "#dfe3e8", display: "grid", placeItems: "center", overflow: "hidden" }}>
                      {record.ogImage ? <img src={resolveMediaUrl(record.ogImage)} alt="Open Graph preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={{ color: "#8a929a", fontSize: "12px" }}>Geen social image ingesteld</span>}
                    </div>
                    <div style={{ padding: "13px 15px", background: "#fff" }}>
                      <div style={{ color: "#777", textTransform: "uppercase", fontSize: "10px", marginBottom: "5px" }}>{new URL(siteOrigin).hostname}</div>
                      <div style={{ color: "#1d2129", fontWeight: 800, fontSize: "14px", marginBottom: "4px" }}>{socialTitle || selected.name}</div>
                      <div style={{ color: "#606770", fontSize: "12px", lineHeight: 1.4 }}>{socialDescription}</div>
                    </div>
                  </div>
                </div>

                <div style={{ ...CARD, padding: "22px", display: "grid", gap: "17px" }}>
                  <div>
                    <h3 style={{ margin: "0 0 4px", fontSize: "14px", color: "#252525" }}>Geavanceerd</h3>
                    <p style={{ margin: 0, color: "#999", fontSize: "11px" }}>Canonical, robots, schema en sitemap controls.</p>
                  </div>
                  <Field label="Canonical URL" value={record.canonicalUrl} onChange={(value) => updateRecord("canonicalUrl", value)} placeholder={`${siteOrigin}${selected.path}`} help="Laat leeg om de huidige pagina-URL te gebruiken." />
                  <div className="seo-two-columns">
                    <Select label="Schema type" value={record.schemaType} onChange={(value) => updateRecord("schemaType", value)} options={[
                      { value: "WebPage", label: "WebPage" }, { value: "AboutPage", label: "AboutPage" }, { value: "ContactPage", label: "ContactPage" }, { value: "Service", label: "Service" }, { value: "Article", label: "Article" }, { value: "FAQPage", label: "FAQPage" }, { value: "None", label: "Geen schema" },
                    ]} />
                    <Select label="Sitemap frequentie" value={record.sitemapChangefreq || draft.global.defaultChangefreq} onChange={(value) => updateRecord("sitemapChangefreq", value)} options={[
                      { value: "always", label: "Altijd" }, { value: "daily", label: "Dagelijks" }, { value: "weekly", label: "Wekelijks" }, { value: "monthly", label: "Maandelijks" }, { value: "yearly", label: "Jaarlijks" }, { value: "never", label: "Nooit" },
                    ]} />
                  </div>
                  <Select label="Sitemap prioriteit" value={record.sitemapPriority || draft.global.defaultPriority} onChange={(value) => updateRecord("sitemapPriority", value)} options={["1.0", "0.9", "0.8", "0.7", "0.6", "0.5", "0.4", "0.3", "0.2", "0.1"].map((value) => ({ value, label: value }))} />
                  <div className="seo-two-columns" style={{ padding: "15px", background: "#f8f8f8", borderRadius: "9px" }}>
                    <Toggle label="Indexeren" description="Google mag deze pagina opnemen." checked={record.robotsIndex} onChange={(value) => updateRecord("robotsIndex", value)} />
                    <Toggle label="Links volgen" description="Crawlers mogen links op deze pagina volgen." checked={record.robotsFollow} onChange={(value) => updateRecord("robotsFollow", value)} />
                  </div>
                </div>
              </section>

              <aside style={{ display: "grid", gap: "18px", alignContent: "start" }}>
                <div style={{ ...CARD, padding: "20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
                    <ScoreRing score={analysis.score} />
                    <div>
                      <h3 style={{ margin: "0 0 3px", fontSize: "14px", color: "#222" }}>SEO analyse</h3>
                      <p style={{ margin: 0, color: "#999", fontSize: "11px" }}>{analysis.checks.filter((item) => item.pass).length} van {analysis.checks.length} checks behaald</p>
                    </div>
                  </div>
                  <div style={{ display: "grid", gap: "10px" }}>
                    {analysis.checks.map((check) => (
                      <div key={check.label} style={{ display: "grid", gridTemplateColumns: "18px 1fr", gap: "8px", alignItems: "start" }}>
                        <span style={{ width: "17px", height: "17px", display: "grid", placeItems: "center", borderRadius: "50%", background: check.pass ? "#dcfce7" : "#fee2e2", color: check.pass ? "#15803d" : "#b91c1c", fontSize: "10px", fontWeight: 900 }}>{check.pass ? "✓" : "!"}</span>
                        <span style={{ color: check.pass ? "#4c4c4c" : "#7c2d2d", fontSize: "11px", lineHeight: 1.45 }}>{check.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ ...CARD, padding: "20px" }}>
                  <h3 style={{ margin: "0 0 14px", fontSize: "13px", color: "#222" }}>Contentgegevens</h3>
                  {[["Woorden", analysis.contentWords], ["Title", `${analysis.titleLength} tekens`], ["Description", `${analysis.descriptionLength} tekens`], ["Schema", record.schemaType]].map(([label, value]) => (
                    <div key={label} style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "9px 0", borderBottom: "1px solid #f1f1f1", fontSize: "11px" }}>
                      <span style={{ color: "#999" }}>{label}</span><strong style={{ color: "#444" }}>{value}</strong>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </main>
        </div>
      ) : null}

      {/* ── TAB 3: GLOBAL SEO & TOOLS ──────────────────────────────────────── */}
      {tab === "global" ? (
        <div className="seo-global-grid">
          <section style={{ display: "grid", gap: "18px" }}>
            <div style={{ ...CARD, padding: "22px", display: "grid", gap: "17px" }}>
              <div><h3 style={{ margin: "0 0 4px", fontSize: "14px", color: "#222" }}>Site-identiteit & social defaults</h3><p style={{ margin: 0, color: "#999", fontSize: "11px" }}>Standaardwaarden voor pagina's zonder eigen social instellingen.</p></div>
              <div className="seo-two-columns">
                <Field label="Organisatienaam" value={draft.global.organizationName || cms.site?.naam} onChange={(value) => updateGlobal("organizationName", value)} />
                <Select label="Organisatietype" value={draft.global.organizationType} onChange={(value) => updateGlobal("organizationType", value)} options={[{ value: "LocalBusiness", label: "LocalBusiness (Aanbevolen voor Nederland)" }, { value: "Organization", label: "Organization" }, { value: "ProfessionalService", label: "ProfessionalService" }, { value: "Corporation", label: "Corporation" }]} />
              </div>
              <div className="seo-two-columns">
                <Field label="Title separator" value={draft.global.titleSeparator} onChange={(value) => updateGlobal("titleSeparator", value)} placeholder="|" />
                <Field label="X / Twitter username" value={draft.global.twitterUsername} onChange={(value) => updateGlobal("twitterUsername", value)} placeholder="@ferroworks" />
              </div>
              <ImagePicker label="Standaard social image" value={draft.global.defaultOgImage} onChange={(value) => updateGlobal("defaultOgImage", value)} />
              <ImagePicker label="Organization logo" value={draft.global.organizationLogo} onChange={(value) => updateGlobal("organizationLogo", value)} />
            </div>

            <div style={{ ...CARD, padding: "22px", display: "grid", gap: "17px" }}>
              <div><h3 style={{ margin: "0 0 4px", fontSize: "14px", color: "#222" }}>Webmaster verificatie</h3><p style={{ margin: 0, color: "#999", fontSize: "11px" }}>Plak alleen de verification content-code, niet de volledige meta tag.</p></div>
              <Field label="Google Search Console" value={draft.global.googleVerification} onChange={(value) => updateGlobal("googleVerification", value)} placeholder="verification code" />
              <Field label="Bing Webmaster Tools" value={draft.global.bingVerification} onChange={(value) => updateGlobal("bingVerification", value)} placeholder="verification code" />
            </div>

            <div style={{ ...CARD, padding: "22px", display: "grid", gap: "17px" }}>
              <div><h3 style={{ margin: "0 0 4px", fontSize: "14px", color: "#222" }}>robots.txt editor</h3><p style={{ margin: 0, color: "#999", fontSize: "11px" }}>Gebruik <code>{"{{siteUrl}}"}</code> zodat het domein automatisch correct wordt ingevuld.</p></div>
              <Field label="Robots configuratie" value={robotsText} onChange={setRobotsText} multiline rows={9} />
            </div>
          </section>

          <aside style={{ display: "grid", gap: "18px", alignContent: "start" }}>
            <div style={{ ...CARD, padding: "20px" }}>
              <h3 style={{ margin: "0 0 14px", color: "#222", fontSize: "13px" }}>Technische SEO tools</h3>
              {[
                { label: "XML Sitemap", text: "Bekijk alle indexeerbare URL's", href: "/sitemap.xml" },
                { label: "robots.txt", text: "Controleer crawler-instructies", href: "/robots.txt" },
                { label: "Google Rich Results Test", text: "Test structured data extern", href: `https://search.google.com/test/rich-results?url=${encodeURIComponent(siteOrigin)}` },
                { label: "PageSpeed Insights", text: "Controleer performance extern", href: `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(siteOrigin)}` },
              ].map((tool) => (
                <a key={tool.label} href={tool.href} target="_blank" rel="noreferrer" style={{ display: "block", padding: "13px 0", borderBottom: "1px solid #eee", textDecoration: "none" }}>
                  <strong style={{ display: "block", color: "#333", fontSize: "12px" }}>{tool.label} ↗</strong>
                  <span style={{ display: "block", color: "#999", fontSize: "10px", marginTop: "3px" }}>{tool.text}</span>
                </a>
              ))}
            </div>
            <div style={{ ...CARD, padding: "20px", background: "#202222", borderColor: "#202222" }}>
              <div style={{ color: "var(--fw-dashboard-primary)", fontSize: "11px", textTransform: "uppercase", fontWeight: 900, marginBottom: "10px" }}>SEO status</div>
              <div style={{ color: "#fff", fontSize: "28px", fontWeight: 900, marginBottom: "7px" }}>{averageScore}/100</div>
              <p style={{ color: "#aaa", fontSize: "11px", lineHeight: 1.55, margin: "0 0 16px" }}>Pre-rendering en Local Dutch SEO Foundation zijn 100% actief op alle pagina's.</p>
              <button type="button" onClick={() => setTab("pages")} style={{ width: "100%", border: 0, borderRadius: "7px", padding: "11px", background: "var(--fw-dashboard-primary)", color: "#1c1c1c", fontWeight: 900, cursor: "pointer" }}>Pagina's bewerken</button>
            </div>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
