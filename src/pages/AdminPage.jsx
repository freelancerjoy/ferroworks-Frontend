import { useEffect, useMemo, useRef, useState } from "react";
import {
  Link,
  NavLink,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../auth/AuthContext";
import { CmsContext, useCms } from "../cms/CmsContext";
import HeroBanner from "../components/HeroBanner";
import ClientLogosSection from "../components/ClientLogosSection";
import WatFernaSection from "../components/WatFernaSection";
import WatOnsAndersMaakt from "../components/WatOnsAndersMaakt";
import StatsSection from "../components/StatsSection";
import OnzeSectorenSection from "../components/OnzeSectorenSection";
import ProjectenSlider from "../components/ProjectenSlider";
import UwProjectSection from "../components/UwProjectSection";
import FaqSection from "../components/FaqSection";
import RichTextEditor from "../components/RichTextEditor";
import { stripHtml } from "../components/RichTextContent";
import { localizeCmsContent } from "../i18n/content-localization.js";
import { DEFAULT_THEME_SETTINGS, FONT_OPTIONS } from "../theme/themeConfig";
import { resolveMediaUrl } from "../utils/media";
import BrandLogo from "../components/BrandLogo.jsx";
import SeoToolsPage from "./SeoToolsPage.jsx";

const DEFAULT_LOCALIZATION_SETTINGS = {
  enabled: false,
  defaultLocale: "nl",
  locales: ["nl", "en"],
  localizedContent: { en: {} },
};

function getLocalizationSettings(websiteSettings = {}) {
  return {
    ...DEFAULT_LOCALIZATION_SETTINGS,
    ...(websiteSettings.localization || {}),
    localizedContent: {
      ...DEFAULT_LOCALIZATION_SETTINGS.localizedContent,
      ...(websiteSettings.localization?.localizedContent || {}),
    },
  };
}

function mergeWebsiteSettings(websiteSettings = {}) {
  return {
    ...websiteSettings,
    theme: { ...DEFAULT_THEME_SETTINGS, ...(websiteSettings.theme || {}) },
    localization: getLocalizationSettings(websiteSettings),
  };
}

function getLocalizedSectionValue(cms, locale, sectionKey) {
  if (!cms) return undefined;
  if (locale === "nl") {
    const val = cms[sectionKey];
    return val !== undefined ? structuredClone(val) : undefined;
  }
  const localizedCms = localizeCmsContent({ ...cms, websiteSettings: mergeWebsiteSettings(cms.websiteSettings || {}) }, locale);
  const val = localizedCms?.[sectionKey];
  return val !== undefined ? structuredClone(val) : undefined;
}

function buildLocalizedWebsiteSettings(baseSettings, locale, sectionKey, value) {
  const nextWebsiteSettings = mergeWebsiteSettings(baseSettings || {});
  nextWebsiteSettings.localization = getLocalizationSettings(nextWebsiteSettings);
  nextWebsiteSettings.localization.localizedContent = {
    ...(nextWebsiteSettings.localization.localizedContent || {}),
    [locale]: {
      ...(nextWebsiteSettings.localization.localizedContent?.[locale] || {}),
      [sectionKey]: value,
    },
  };
  return nextWebsiteSettings;
}

function PreviewCmsProvider({ cms, children }) {
  const previewValue = useMemo(
    () => ({
      cms,
      rawCms: cms,
      updateCms: async () => false,
      resetCms: async () => {},
      refreshCms: async () => {},
      loading: false,
      error: "",
    }),
    [cms],
  );

  return <CmsContext.Provider value={previewValue}>{children}</CmsContext.Provider>;
}

function LocaleToggle({ enabled, locale, onChange }) {
  const locales = ["nl", "en"];
  return (
    <div style={{ display: "inline-flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
      {locales.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => enabled && onChange(item)}
          disabled={!enabled}
          style={{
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
            opacity: enabled ? 1 : 0.55,
          }}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function SvgIcon({ d, size = 18, stroke = "currentColor", strokeWidth = 2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d={d} />
    </svg>
  );
}

function ChevronIcon({ open, size = 14, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={open ? "M6 15l6-6 6 6" : "M9 6l6 6-6 6"}
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function makeSlug(value, fallback = "item") {
  return (value || fallback)
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function parseLines(value) {
  return (value || "").split("\n").map((item) => item.trim()).filter(Boolean);
}

function toMultiline(value) {
  return Array.isArray(value) ? value.join("\n") : value || "";
}

function toTagInput(value) {
  return Array.isArray(value) ? value.join(", ") : value || "";
}

function parseTags(value) {
  return String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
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
    fontFamily: "var(--fw-dashboard-body-font)",
  };
}

function FieldLabel({ children }) {
  return (
    <label style={{ display: "block", fontSize: "11px", fontFamily: "var(--fw-dashboard-heading-font)", fontWeight: 900, textTransform: "uppercase", color: "#999", letterSpacing: "0.5px", marginBottom: "8px" }}>
      {children}
    </label>
  );
}

function FormField({ label, value, onChange, placeholder, multiline, rows = 3, type = "text" }) {
  const shared = baseInputStyle();
  const isColor = type === "color";

  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      {multiline ? (
        <textarea
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          placeholder={placeholder}
          style={{ ...shared, resize: "vertical" }}
          onFocus={(e) => { e.target.style.borderColor = "var(--fw-dashboard-primary)"; }}
          onBlur={(e) => { e.target.style.borderColor = "#e0e0e0"; }}
        />
      ) : (
        <input
          type={type}
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={isColor ? {
            ...shared,
            padding: "6px",
            height: "44px",
            cursor: "pointer",
            background: "#fff",
          } : shared}
          onFocus={(e) => { e.target.style.borderColor = "var(--fw-dashboard-primary)"; }}
          onBlur={(e) => { e.target.style.borderColor = "#e0e0e0"; }}
        />
      )}
    </div>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <select
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        style={baseInputStyle()}
        onFocus={(e) => { e.target.style.borderColor = "var(--fw-dashboard-primary)"; }}
        onBlur={(e) => { e.target.style.borderColor = "#e0e0e0"; }}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function CheckboxField({ label, checked, onChange }) {
  return (
    <label style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", color: "#444", cursor: "pointer" }}>
      <input type="checkbox" checked={Boolean(checked)} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

function Card({ children, style = {} }) {
  return <div style={{ background: "#fff", borderRadius: "8px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", overflow: "hidden", ...style }}>{children}</div>;
}

function SectionHeader({ title, sub, action }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", marginBottom: "24px", flexWrap: "wrap" }}>
      <div>
        <h2 style={{ fontFamily: "var(--fw-dashboard-heading-font)", fontWeight: 900, fontSize: "16px", textTransform: "uppercase", color: "var(--fw-dashboard-secondary)", margin: "0 0 4px 0", letterSpacing: "-0.2px" }}>{title}</h2>
        {sub ? <p style={{ fontSize: "13px", color: "#999", margin: 0 }}>{sub}</p> : null}
      </div>
      {action}
    </div>
  );
}

function PrimaryButton({ children, ...props }) {
  return (
    <button
      {...props}
      style={{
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
        ...props.style,
      }}
    >
      {children}
    </button>
  );
}

function SecondaryButton({ children, ...props }) {
  return (
    <button
      {...props}
      style={{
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
        ...props.style,
      }}
    >
      {children}
    </button>
  );
}

function ImageUpload({ label = "Afbeelding", value, onChange, accept = "image/*", helper = "PNG, JPG, WEBP" }) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setUploading(true);
    try {
      const asset = await api.uploadCmsMedia(file);
      onChange(asset.publicUrl);
    } catch (error) {
      window.alert(error.message || "Upload mislukt.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <label style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "10px", border: "2px dashed #e0e0e0", borderRadius: "6px", padding: "20px", cursor: "pointer", background: value ? "transparent" : "#fafafa", overflow: "hidden", minHeight: "120px", position: "relative", transition: "border-color .15s" }}>
        {value ? (
          <img src={resolveMediaUrl(value)} alt="preview" style={{ maxHeight: "160px", maxWidth: "100%", objectFit: "contain", borderRadius: "4px" }} />
        ) : (
          <>
            <SvgIcon d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4 M17 8l-5-5-5 5 M12 3v12" size={28} stroke="var(--fw-dashboard-primary)" strokeWidth={1.8} />
            <span style={{ fontSize: "13px", color: "#aaa" }}>{uploading ? "Uploaden..." : "Klik om afbeelding te uploaden"}</span>
            <span style={{ fontSize: "11px", color: "#ccc" }}>{helper}</span>
          </>
        )}
        <input type="file" accept={accept} onChange={handleFile} style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer", width: "100%", height: "100%" }} />
      </label>
      {value ? (
        <button type="button" onClick={() => onChange("")} style={{ marginTop: "8px", fontSize: "11px", color: "#dc2626", background: "none", border: "none", cursor: "pointer", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, padding: 0 }}>
          Afbeelding verwijderen
        </button>
      ) : null}
    </div>
  );
}

function FileUpload({ label = "Bestand", value, onChange, accept = ".pdf", helper = "PDF" }) {
  const [uploading, setUploading] = useState(false);
  const filename = value ? value.split("/").pop() : "";

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setUploading(true);
    try {
      const asset = await api.uploadCmsMedia(file);
      onChange(asset.publicUrl);
    } catch (error) {
      window.alert(error.message || "Upload mislukt.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <label style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "10px", border: "2px dashed #e0e0e0", borderRadius: "6px", padding: "20px", cursor: "pointer", background: value ? "#fff" : "#fafafa", overflow: "hidden", minHeight: "120px", position: "relative", transition: "border-color .15s" }}>
        {value ? (
          <>
            <SvgIcon d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8" size={28} stroke="var(--fw-dashboard-primary)" strokeWidth={1.8} />
            <span style={{ fontSize: "13px", color: "#555", textAlign: "center", wordBreak: "break-all" }}>{filename}</span>
            <span style={{ fontSize: "11px", color: "#aaa" }}>Klik om bestand te vervangen</span>
          </>
        ) : (
          <>
            <SvgIcon d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M12 18v-6 M9 15l3-3 3 3" size={28} stroke="var(--fw-dashboard-primary)" strokeWidth={1.8} />
            <span style={{ fontSize: "13px", color: "#aaa" }}>{uploading ? "Uploaden..." : "Klik om bestand te uploaden"}</span>
            <span style={{ fontSize: "11px", color: "#ccc" }}>{helper}</span>
          </>
        )}
        <input type="file" accept={accept} onChange={handleFile} style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer", width: "100%", height: "100%" }} />
      </label>
      {value ? (
        <button type="button" onClick={() => onChange("")} style={{ marginTop: "8px", fontSize: "11px", color: "#dc2626", background: "none", border: "none", cursor: "pointer", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, padding: 0 }}>
          Bestand verwijderen
        </button>
      ) : null}
    </div>
  );
}

function SaveBar({ saving, message, onSave, saveLabel = "Opslaan" }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "14px", marginTop: "28px", flexWrap: "wrap" }}>
      <div style={{ color: message ? "#10b981" : "#999", fontSize: "13px" }}>{message || "Wijzigingen worden direct naar de database opgeslagen."}</div>
      <PrimaryButton type="button" onClick={onSave} disabled={saving} style={{ opacity: saving ? 0.7 : 1 }}>
        {saving ? "Opslaan..." : saveLabel}
      </PrimaryButton>
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 400, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "40px 20px", overflowY: "auto" }}>
      <div style={{ background: "#fff", width: "100%", maxWidth: "720px", borderRadius: "8px", overflow: "hidden", boxShadow: "0 24px 64px rgba(0,0,0,0.35)" }}>
        <div style={{ padding: "20px 28px", background: "#1c1c1c", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h3 style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "14px", textTransform: "uppercase", color: "#fff", margin: 0 }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#888", cursor: "pointer", fontSize: "22px", lineHeight: 1, padding: "0 4px" }}>
            x
          </button>
        </div>
        <div style={{ padding: "28px" }}>{children}</div>
      </div>
    </div>
  );
}

const NAV_GROUPS = [
  {
    label: "Overzicht",
    items: [
      { to: "/admin/dashboard", label: "Dashboard", permission: "dashboard.view", d: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10" },
    ],
  },
  {
    label: "Content",
    items: [
      { to: "/admin/homepage", label: "Homepage Blocks", permission: "content.homepage", d: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10" },
      { to: "/admin/over-ons", label: "Over Ons", permission: "content.about", d: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" },
      { to: "/admin/pages", label: "Pages", permission: "content.pages", d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
    ],
  },
  {
    label: "Collections",
    items: [
      { to: "/admin/projecten", label: "Projecten", permission: "collections.blog", d: "M3 4h18v14H3z M7 8h10 M7 12h6 M5 20h14" },
      { to: "/admin/blog", label: "Blog", permission: "collections.blog", d: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8" },
      { to: "/admin/diensten", label: "Diensten", permission: "collections.services", d: "M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5" },
      { to: "/admin/sectoren", label: "Sectoren", permission: "collections.sectors", d: "M1 6l11-5 11 5v6c0 5.5-4.67 10.74-11 12C5.67 22.74 1 17.5 1 12V6z" },
      { to: "/admin/leads", label: "Contacts", permission: "leads.view", d: "M21 8a2 2 0 01-2 2H5l-4 4V6a2 2 0 012-2h16a2 2 0 012 2z M8 14h8 M8 18h5" },
    ],
  },
  {
    label: "Marketing",
    items: [
      { to: "/admin/seo", label: "SEO Toolkit", permission: "settings.manage", d: "M3 3v18h18 M7 16l4-4 3 3 5-7 M16 8h3v3" },
    ],
  },
  {
    label: "Platform",
    items: [
      { to: "/admin/staff", label: "Staff", permission: "staff.manage", d: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M9 7a4 4 0 100-8 4 4 0 000 8z M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75" },
      { to: "/admin/instellingen", label: "Settings", permission: "settings.manage", d: "M12 15a3 3 0 100-6 3 3 0 000 6z M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" },
    ],
  },
];

function pageMeta(pathname) {
  const list = [
    { match: "/admin/dashboard", title: "Dashboard", sub: "Overzicht van content en snelle acties" },
    { match: "/admin/projecten", title: "Projecten", sub: "Beheer projectcases via aparte overzichts- en editpagina's" },
    { match: "/admin/blog", title: "Blog", sub: "Beheer alle blogposts via aparte overzichts- en editpagina's" },
    { match: "/admin/diensten", title: "Diensten", sub: "Beheer diensten en hun SEO apart" },
    { match: "/admin/sectoren", title: "Sectoren", sub: "Beheer sectoren en hun SEO apart" },
    { match: "/admin/leads", title: "Contacts", sub: "Bekijk contactaanvragen en stuur replies vanuit het panel" },
    { match: "/admin/homepage", title: "Homepage Blocks", sub: "Bewerk homepage-secties zonder het design te wijzigen" },
    { match: "/admin/over-ons", title: "Over Ons", sub: "Bewerk de content van de Over Ons-pagina" },
    { match: "/admin/pages", title: "Pages", sub: "Beheer pagina-meta, indexatie en statische pagina-inhoud" },
    { match: "/admin/seo", title: "SEO Toolkit", sub: "Optimaliseer zoekresultaten, social previews en technische SEO" },
    { match: "/admin/staff", title: "Staff", sub: "Beheer accounts, rollen en toegangsrechten" },
    { match: "/admin/instellingen", title: "Settings", sub: "Website, robots en e-mailconfiguratie" },
  ];

  return list.find((item) => pathname.startsWith(item.match)) || list[0];
}

function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const location = useLocation();
  const { can } = useAuth();
  const [openGroups, setOpenGroups] = useState(() => ({ Content: true, Collections: true, Marketing: true, Platform: true, Overzicht: true }));
  const groups = NAV_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter((item) => !item.permission || can(item.permission)),
  })).filter((group) => group.items.length);

  return (
    <aside className={`admin-sidebar ${mobileOpen ? "mobile-open" : ""}`} style={{ width: collapsed ? 72 : 240, background: "#141616", minHeight: "100vh", display: "flex", flexDirection: "column", position: "fixed", top: 0, left: 0, zIndex: 200, height: "100vh", overflowY: "auto", transition: "transform .2s ease, width .2s ease", flexShrink: 0 }}>
      <div  style={{ padding: "18px 16px", borderBottom: "1px solid #252525", display: "flex", alignItems: "center", gap: "12px", userSelect: "none" }}>
              <Link to="/" className="shrink-0 no-underline" onClick={() => setMobileOpen && setMobileOpen(false)}>
          <BrandLogo variant="header" />
        </Link>
      </div>

      <nav style={{ padding: "12px 0", flex: 1 }}>
        {groups.map((group) => (
          <div key={group.label} style={{ marginBottom: "10px" }}>
            {!collapsed ? (
              <button
                type="button"
                onClick={() => setOpenGroups((prev) => ({ ...prev, [group.label]: !prev[group.label] }))}
                style={{ width: "100%", padding: "10px 20px", background: "transparent", border: "none", color: "#8a8a8a", display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: "var(--fw-dashboard-heading-font)", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1px", cursor: "pointer" }}
              >
                <span>{group.label}</span>
                <ChevronIcon open={openGroups[group.label]} size={14} color="#8a8a8a" />
              </button>
            ) : null}
            {(collapsed || openGroups[group.label]) ? group.items.map((item) => {
              const isActive = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen && setMobileOpen(false)}
                  style={{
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
                    textDecoration: "none",
                  }}
                >
                  <SvgIcon d={item.d} size={17} stroke="currentColor" />
                  {!collapsed ? item.label : null}
                </NavLink>
              );
            }) : null}
          </div>
        ))}
      </nav>

      <div style={{ padding: "14px 16px", borderTop: "1px solid #252525" }}>
        <Link to="/" target="_blank" onClick={() => setMobileOpen && setMobileOpen(false)} style={{ display: "flex", alignItems: "center", gap: "9px", justifyContent: collapsed ? "center" : "flex-start", color: "#555", fontSize: "11px", textDecoration: "none", fontFamily: "var(--fw-dashboard-heading-font)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.4px" }}>
          <SvgIcon d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6 M15 3h6v6 M10 14L21 3" size={16} />
          {!collapsed ? "Bekijk site" : null}
        </Link>
      </div>
    </aside>
  );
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
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <header style={{ background: "#fff", borderBottom: "1px solid #ebebeb", padding: "0 20px", minHeight: "72px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", flexShrink: 0 }}>
      <div className="flex items-center gap-2">
        <button className="admin-mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
          <SvgIcon d="M3 12h18M3 6h18M3 18h18" size={24} stroke="#1c1c1c" />
        </button>
        <button className="admin-desktop-toggle" onClick={() => setCollapsed(!collapsed)}>
          <SvgIcon d="M3 12h18M3 6h18M3 18h18" size={24} stroke="#1c1c1c" />
        </button>
        <div>
        <h1 style={{ fontFamily: "var(--fw-dashboard-heading-font)", fontWeight: 900, fontSize: "17px", textTransform: "uppercase", color: "var(--fw-dashboard-secondary)", margin: 0, letterSpacing: "-0.2px" }}>{meta.title}</h1>
        <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }} className="admin-topbar-sub">{meta.sub}</p>
        </div>
      </div>
          
      <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", justifyContent: "flex-end" }}>
        <div ref={menuRef} style={{ position: "relative" }}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            style={{ display: "flex", alignItems: "center", gap: "10px", padding: "8px 10px", border: "1px solid #ececec", borderRadius: "999px", background: "#fafafa", cursor: "pointer" }}
          >
            <div style={{ textAlign: "right", minWidth: "74px" }}>
              <div style={{ fontFamily: "var(--fw-dashboard-heading-font)", fontSize: "11px", textTransform: "uppercase", color: "var(--fw-dashboard-secondary)", whiteSpace: "nowrap" }}>{user?.name || "Admin"}</div>
              <div style={{ fontSize: "11px", color: "#888" }}>{roleLabel}</div>
            </div>
            <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: "var(--fw-dashboard-primary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <SvgIcon d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 11a4 4 0 100-8 4 4 0 000 8z" size={15} stroke="var(--fw-dashboard-secondary)" strokeWidth={2.4} />
            </div>
            <ChevronIcon open={menuOpen} size={14} color="#666" />
          </button>

          {menuOpen ? (
            <div style={{ position: "absolute", top: "calc(100% + 10px)", right: 0, minWidth: "180px", background: "#fff", border: "1px solid #ececec", borderRadius: "12px", boxShadow: "0 16px 40px rgba(0,0,0,0.12)", padding: "8px", zIndex: 30 }}>
              <div style={{ padding: "10px 12px", borderBottom: "1px solid #f1f1f1", marginBottom: "6px" }}>
                <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "11px", textTransform: "uppercase", color: "#1c1c1c" }}>{user?.name || "Admin"}</div>
                <div style={{ fontSize: "11px", color: "#888", marginTop: "2px" }}>{user?.email || ""}</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onLogout();
                }}
                style={{ width: "100%", textAlign: "left", border: "none", background: "#fff7f7", color: "#b42318", borderRadius: "8px", padding: "12px 14px", cursor: "pointer", fontFamily: "Arial Black, Arial, sans-serif", fontSize: "11px", textTransform: "uppercase" }}
              >
                Logout
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}

function LoginScreen() {
  const { login } = useAuth();
  const [credentials, setCredentials] = useState({ email: "", password: "" });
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

  return (
    <div style={{ minHeight: "100vh", background: "#141616", display: "grid", placeItems: "center", padding: "24px" }}>
      <form onSubmit={handleLogin} style={{ width: "100%", maxWidth: "420px", background: "#fff", padding: "32px", borderRadius: "10px", boxShadow: "0 24px 64px rgba(0,0,0,0.28)" }}>
        <h1 style={{ margin: "0 0 8px 0", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "24px", textTransform: "uppercase", color: "#1c1c1c" }}>Admin Login</h1>
        <p style={{ margin: "0 0 24px 0", color: "#777", lineHeight: 1.6 }}>Log in om CMS-content en SEO te beheren.</p>
        <div style={{ display: "grid", gap: "16px" }}>
          <FormField label="E-mail" value={credentials.email} onChange={(value) => setCredentials((prev) => ({ ...prev, email: value }))} type="email" />
          <FormField label="Wachtwoord" value={credentials.password} onChange={(value) => setCredentials((prev) => ({ ...prev, password: value }))} type="password" />
        </div>
        {error ? <div style={{ marginTop: "16px", color: "#dc2626", fontSize: "13px" }}>{error}</div> : null}
        <PrimaryButton type="submit" disabled={submitting} style={{ marginTop: "24px", width: "100%" }}>
          {submitting ? "Bezig..." : "Inloggen"}
        </PrimaryButton>
      </form>
    </div>
  );
}

function AdminShell() {
  const { user, loading, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const sidebarWidth = collapsed ? 72 : 240;

  if (loading) {
    return <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", fontFamily: "Arial Black, Arial, sans-serif", color: "#555" }}>Admin laden...</div>;
  }

  if (!user) {
    return <LoginScreen />;
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f2f3f5", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      {mobileOpen ? <div className="admin-overlay" onClick={() => setMobileOpen(false)}></div> : null}
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <div className="admin-main-wrapper" style={{ flex: 1, marginLeft: sidebarWidth, transition: "margin-left .2s ease", display: "flex", flexDirection: "column", minWidth: 0, minHeight: "100vh" }}>
        <TopBar onLogout={logout} collapsed={collapsed} setCollapsed={setCollapsed} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
        <main style={{ flex: 1, overflowY: "auto", padding: "28px 32px" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function ForbiddenPage({ title = "Geen toegang", text = "Je account heeft geen toegang tot dit onderdeel." }) {
  return (
    <Card style={{ padding: "28px", maxWidth: "720px" }}>
      <h2 style={{ margin: "0 0 8px 0", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "18px", textTransform: "uppercase", color: "#1c1c1c" }}>{title}</h2>
      <p style={{ margin: 0, color: "#666", lineHeight: 1.7 }}>{text}</p>
    </Card>
  );
}

function PermissionRoute({ permission, children }) {
  const { can } = useAuth();

  if (!can(permission)) {
    return <ForbiddenPage />;
  }

  return children;
}

function getDefaultAdminPath(can) {
  const routeOrder = [
    ["/admin/dashboard", "dashboard.view"],
    ["/admin/homepage", "content.homepage"],
    ["/admin/over-ons", "content.about"],
    ["/admin/pages", "content.pages"],
    ["/admin/blog", "collections.blog"],
    ["/admin/diensten", "collections.services"],
    ["/admin/sectoren", "collections.sectors"],
    ["/admin/leads", "leads.view"],
    ["/admin/staff", "staff.manage"],
    ["/admin/instellingen", "settings.manage"],
  ];

  return routeOrder.find((item) => can(item[1]))?.[0] || "/admin/dashboard";
}

function DefaultAdminRedirect() {
  const { can } = useAuth();
  return <Navigate to={getDefaultAdminPath(can)} replace />;
}

function DashboardPage() {
  const { can } = useAuth();
  const { cms } = useCms();
  const stats = [
    { label: "Blog Posts", value: String((cms.blog || []).length), color: "#E31B23", d: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8" },
    { label: "Diensten", value: String((cms.diensten || []).length), color: "#3b82f6", d: "M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5" },
    { label: "Sectoren", value: String((cms.sectoren || []).length), color: "#10b981", d: "M1 6l11-5 11 5v6c0 5.5-4.67 10.74-11 12C5.67 22.74 1 17.5 1 12V6z" },
    { label: "FAQ", value: String((cms.faq || []).length), color: "#f59e0b", d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  ];

  const recentBlog = [...(cms.blog || [])].slice(0, 4);
  const quickLinks = [
    { label: "Nieuwe blogpost", to: "/admin/blog/new", permission: "collections.blog" },
    { label: "Nieuwe dienst", to: "/admin/diensten/new", permission: "collections.services" },
    { label: "Nieuwe sector", to: "/admin/sectoren/new", permission: "collections.sectors" },
    { label: "Bekijk leads", to: "/admin/leads", permission: "leads.view" },
    { label: "SEO Toolkit", to: "/admin/seo", permission: "settings.manage" },
    { label: "Staff beheren", to: "/admin/staff", permission: "staff.manage" },
  ].filter((item) => can(item.permission));

  return (
    <div>
      <SectionHeader title="Dashboard" sub="Snel overzicht van de belangrijkste contentblokken" />
      <div className="admin-stats-grid">
        {stats.map((item) => (
          <Card key={item.label} style={{ padding: "22px", display: "flex", alignItems: "center", gap: "16px" }}>
            <div style={{ width: "46px", height: "46px", borderRadius: "8px", background: `${item.color}1a`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <SvgIcon d={item.d} size={22} stroke={item.color} strokeWidth={1.8} />
            </div>
            <div>
              <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "30px", color: "#1c1c1c", lineHeight: 1 }}>{item.value}</div>
              <div style={{ fontSize: "11px", color: "#aaa", marginTop: "4px", textTransform: "uppercase", letterSpacing: "0.5px" }}>{item.label}</div>
            </div>
          </Card>
        ))}
      </div>

      <div className="admin-layout-grid">
        <Card>
          <div style={{ padding: "18px 22px", borderBottom: "1px solid #f2f2f2", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "13px", textTransform: "uppercase", color: "#1c1c1c" }}>Recente blogposts</span>
            <Link to="/admin/blog" style={{ fontSize: "12px", color: "#E31B23", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, textTransform: "uppercase", textDecoration: "none" }}>Alles bekijken</Link>
          </div>
          <div style={{ padding: "10px 22px 22px" }}>
            {recentBlog.length ? recentBlog.map((post) => (
              <div key={post.slug || post.id} className="admin-recent-grid">
                <div>
                  <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase", color: "#1c1c1c", marginBottom: "5px" }}>{post.title}</div>
                  <div style={{ fontSize: "12px", color: "#888" }}>{post.category} • {post.date}</div>
                </div>
                <div style={{ fontSize: "11px", color: post.status === "Gepubliceerd" ? "#10b981" : "#999", fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase" }}>{post.status}</div>
                <Link to={`/admin/blog/${post.slug || post.id}/edit`} style={{ fontSize: "12px", color: "#1c1c1c", textDecoration: "none" }}>Bewerken</Link>
              </div>
            )) : <div style={{ padding: "18px 0", color: "#999" }}>Nog geen posts.</div>}
          </div>
        </Card>

        <Card style={{ padding: "22px" }}>
          <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "13px", textTransform: "uppercase", color: "#1c1c1c", marginBottom: "16px" }}>Snelle acties</div>
          <div style={{ display: "grid", gap: "12px" }}>
            {quickLinks.map((item) => (
              <Link key={item.to} to={item.to} style={{ padding: "14px 16px", background: "#f8f8f8", borderRadius: "8px", textDecoration: "none", color: "#222", fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase" }}>
                {item.label}
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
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
  const [replyForm, setReplyForm] = useState({ subject: "", message: "", htmlMessage: "", templateId: "" });
  const [replying, setReplying] = useState(false);

  useEffect(() => {
    let cancelled = false;

    Promise.all([api.getAdminLeads(), api.getEmailSettings()])
      .then(([leadData, emailData]) => {
        if (cancelled) return;
        setLeads(leadData.items || []);
        setMailConfigured(Boolean(leadData.mailConfigured));
        setEmailSettings(emailData || { templates: [] });
        setLeadError("");
      })
      .catch((error) => {
        if (cancelled) return;
        setLeadError(error.message || "Kon contactaanvragen niet laden.");
      })
      .finally(() => {
        if (!cancelled) setLoadingLeads(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const openReply = (lead) => {
    if (!can("leads.reply")) {
      return;
    }
    const firstTemplate = emailSettings.templates?.[0];
    const htmlMessage = firstTemplate?.htmlBody?.replace(/\{\{name\}\}/g, lead.name) || "";
    setSelectedLead(lead);
    setReplyForm({
      subject: firstTemplate?.subject?.replace(/\{\{name\}\}/g, lead.name) || "Re: uw aanvraag bij FerroWorks",
      message: firstTemplate?.body?.replace(/\{\{name\}\}/g, lead.name) || `Beste ${lead.name},\n\nBedankt voor uw bericht.\n\nMet vriendelijke groet,\nFerroWorks`,
      htmlMessage,
      templateId: firstTemplate?.id || "",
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
      htmlMessage: (template.htmlBody || "").replace(/\{\{name\}\}/g, selectedLead.name),
    });
  };

  const sendReply = async () => {
    if (!selectedLead) return;
    setReplying(true);
    try {
      const updated = await api.replyToLead(selectedLead.id, replyForm);
      setLeads((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      setSelectedLead(null);
    } catch (error) {
      window.alert(error.message || "E-mail verzenden mislukt.");
    } finally {
      setReplying(false);
    }
  };

  return (
    <div>
      <SectionHeader
        title="Contacts / Leads"
        sub={mailConfigured ? "Nieuwe inzendingen uit het contactformulier" : "Nieuwe inzendingen uit het contactformulier. SMTP is nog niet geconfigureerd."}
      />
      <Card>
        <div className="admin-leads-header" style={{ padding: "18px 22px", borderBottom: "1px solid #f2f2f2", fontSize: "11px", color: "#bbb", fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase" }}>
          <div>Naam</div>
          <div>E-mail</div>
          <div>Datum</div>
          <div>Status</div>
          <div style={{ textAlign: "right" }}>Acties</div>
        </div>
        {loadingLeads ? <div style={{ padding: "24px", color: "#999" }}>Contactaanvragen laden...</div> : null}
        {!loadingLeads && leadError ? <div style={{ padding: "24px", color: "#dc2626" }}>{leadError}</div> : null}
        {!loadingLeads && !leadError && !leads.length ? <div style={{ padding: "24px", color: "#999" }}>Nog geen contactaanvragen ontvangen.</div> : null}
        {!loadingLeads && !leadError ? leads.map((lead) => (
          <div key={lead.id} className="admin-leads-row" style={{ padding: "18px 22px", borderBottom: "1px solid #f5f5f5", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "13px", color: "#1c1c1c", marginBottom: "5px" }}>{lead.name}</div>
              <div style={{ fontSize: "12px", color: "#888" }}>{lead.company || stripHtml(lead.message).slice(0, 90)}</div>
            </div>
            <div style={{ color: "#666", fontSize: "13px" }}>{lead.email}</div>
            <div style={{ color: "#666", fontSize: "13px" }}>{new Date(lead.createdAt).toLocaleDateString()}</div>
            <div style={{ color: lead.status === "replied" ? "#10b981" : "#f59e0b", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase" }}>{lead.status}</div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", flexWrap: "wrap" }}>
              <button onClick={() => setViewLead(lead)} style={{ padding: "7px 14px", background: "#f0f0f0", color: "#555", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase" }}>Bekijk</button>
              {lead.attachment?.publicUrl ? <Link to={lead.attachment.publicUrl} target="_blank" style={{ padding: "7px 14px", background: "#f0f0f0", color: "#555", borderRadius: "4px", textDecoration: "none", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase" }}>Bijlage</Link> : null}
              {can("leads.reply") ? <button onClick={() => openReply(lead)} style={{ padding: "7px 14px", background: "#f0f4e0", color: "#6b7a00", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase" }}>Mail</button> : null}
            </div>
          </div>
        )) : null}
      </Card>

      {viewLead ? (
        <Modal title={`Lead van ${viewLead.name}`} onClose={() => setViewLead(null)}>
          <div style={{ display: "grid", gap: "16px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: "12px", fontSize: "14px", color: "#444" }}>
              <div style={{ fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase", color: "#999", fontSize: "11px" }}>Naam</div>
              <div>{viewLead.name}</div>
              <div style={{ fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase", color: "#999", fontSize: "11px" }}>Bedrijf</div>
              <div>{viewLead.company || "-"}</div>
              <div style={{ fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase", color: "#999", fontSize: "11px" }}>E-mail</div>
              <div>{viewLead.email}</div>
              <div style={{ fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase", color: "#999", fontSize: "11px" }}>Telefoon</div>
              <div>{viewLead.phone || "-"}</div>
              <div style={{ fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase", color: "#999", fontSize: "11px" }}>Datum</div>
              <div>{new Date(viewLead.createdAt).toLocaleString()}</div>
              <div style={{ fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase", color: "#999", fontSize: "11px" }}>Status</div>
              <div>{viewLead.status}</div>
            </div>
            <div style={{ padding: "16px", background: "#fafafa", borderRadius: "8px", color: "#555", fontSize: "14px", lineHeight: 1.8, whiteSpace: "pre-wrap" }}>
              {viewLead.message}
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px" }}>
              {viewLead.attachment?.publicUrl ? <Link to={viewLead.attachment.publicUrl} target="_blank" style={{ textDecoration: "none" }}><SecondaryButton type="button">Bijlage openen</SecondaryButton></Link> : null}
              {can("leads.reply") ? <PrimaryButton type="button" onClick={() => { setViewLead(null); openReply(viewLead); }}>Mail sturen</PrimaryButton> : null}
            </div>
          </div>
        </Modal>
      ) : null}

      {selectedLead ? (
        <Modal title={`Mail naar ${selectedLead.name}`} onClose={() => setSelectedLead(null)}>
          <div style={{ display: "grid", gap: "16px" }}>
            <div style={{ padding: "16px", background: "#fafafa", borderRadius: "8px", color: "#555", fontSize: "14px", lineHeight: 1.7 }}>
              <div><strong>E-mail:</strong> {selectedLead.email}</div>
              <div><strong>Telefoon:</strong> {selectedLead.phone || "-"}</div>
              <div><strong>Bericht:</strong></div>
              <div>{selectedLead.message}</div>
            </div>
            {!mailConfigured ? (
              <div style={{ padding: "14px 16px", background: "#fff7e6", color: "#8a5a00", borderRadius: "8px", fontSize: "13px", lineHeight: 1.6 }}>
                SMTP is nog niet geconfigureerd in <strong>server/.env</strong>. Je kunt het bericht hier wel voorbereiden, maar verzenden werkt pas nadat `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` en `SMTP_FROM` zijn ingesteld.
              </div>
            ) : null}
            <SelectField
              label="Template"
              value={replyForm.templateId || ""}
              onChange={applyTemplate}
              options={[
                { value: "", label: "Kies template" },
                ...((emailSettings.templates || []).map((item) => ({ value: item.id, label: item.name }))),
              ]}
            />
            <FormField label="Onderwerp" value={replyForm.subject} onChange={(value) => setReplyForm((prev) => ({ ...prev, subject: value }))} />
            <FormField label="Bericht" value={replyForm.message} onChange={(value) => setReplyForm((prev) => ({ ...prev, message: value }))} multiline rows={10} />
            <RichTextEditor label="HTML template" value={replyForm.htmlMessage} onChange={(value) => setReplyForm((prev) => ({ ...prev, htmlMessage: value }))} placeholder="Ontwerp hier je HTML e-mailtemplate..." />
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px" }}>
              <SecondaryButton type="button" onClick={() => setSelectedLead(null)}>Annuleren</SecondaryButton>
              <PrimaryButton type="button" onClick={sendReply} disabled={replying || !mailConfigured} style={{ opacity: replying || !mailConfigured ? 0.65 : 1 }}>{replying ? "Verzenden..." : "Verzend mail"}</PrimaryButton>
            </div>
          </div>
        </Modal>
      ) : null}
    </div>
  );
}

function CollectionRowActions({ editTo, publicTo, onDelete }) {
  return (
    <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end", flexWrap: "wrap" }}>
      {publicTo ? (
        <Link to={publicTo} target="_blank" style={{ padding: "7px 14px", background: "#f0f0f0", color: "#555", borderRadius: "4px", textDecoration: "none", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase" }}>
          Bekijk
        </Link>
      ) : null}
      <Link to={editTo} style={{ padding: "7px 14px", background: "#f0f4e0", color: "#6b7a00", borderRadius: "4px", textDecoration: "none", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase" }}>
        Bewerk
      </Link>
      <button onClick={onDelete} style={{ padding: "7px 14px", background: "#fef2f2", color: "#dc2626", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase" }}>
        Verwijder
      </button>
    </div>
  );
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
    slugFallback: isProject ? "project" : "blog-post",
  };
}

function BlogListPage({ type = "blog" }) {
  const config = articleCollectionConfig(type);
  const { cms, updateCms } = useCms();
  const localizationSettings = getLocalizationSettings(cms.websiteSettings || {});
  const enabledLocales = localizationSettings.enabled ? localizationSettings.locales || ["nl", "en"] : ["nl"];
  const [locale, setLocale] = useState("nl");
  const blogItems = useMemo(() => getLocalizedSectionValue(cms, locale, config.sectionKey) || [], [cms, locale, config.sectionKey]);

  useEffect(() => {
    if (!enabledLocales.includes(locale)) {
      setLocale("nl");
    }
  }, [enabledLocales, locale]);

  const handleDelete = async (slug) => {
    if (locale !== "nl") {
      window.alert("Items aanmaken of verwijderen doe je in de Nederlandse basiscontent. Gebruik EN alleen voor vertalingen.");
      return;
    }
    if (!window.confirm(`Weet je zeker dat je deze ${config.singular} wilt verwijderen?`)) {
      return;
    }
    const currentList = Array.isArray(cms[config.sectionKey]) ? cms[config.sectionKey] : [];
    const updated = currentList.filter((item, idx) => {
      const itemKey = item.slug || item.id || makeSlug(item.title) || `item-${idx + 1}`;
      return itemKey !== slug && makeSlug(item.title) !== slug && item.id !== slug && item.slug !== slug;
    });
    await updateCms(config.sectionKey, updated);
  };

  return (
    <div>
      <SectionHeader
        title={config.title}
        sub={locale === "nl" ? `Elke ${config.singular} heeft een eigen create- en editpagina` : `Je bewerkt nu alleen de Engelse vertalingen van bestaande ${(config.title || "").toLowerCase()}`}
        action={
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <LocaleToggle enabled={localizationSettings.enabled} locale={locale} onChange={setLocale} />
            {locale === "nl" ? <Link to={`${config.baseAdminPath}/new`} style={{ textDecoration: "none" }}><PrimaryButton type="button">{config.newLabel}</PrimaryButton></Link> : null}
          </div>
        }
      />
      <Card>
        <div className="admin-table-row admin-hide-on-mobile" style={{ padding: "20px 22px", borderBottom: "1px solid #f2f2f2", fontSize: "11px", color: "#bbb", fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase" }}>
          <div>Titel</div>
          <div>Categorie</div>
          <div>Status</div>
          <div style={{ textAlign: "right" }}>Acties</div>
        </div>
        {(blogItems || []).map((post, idx) => {
          const itemSlug = post.slug || post.id || `item-${idx + 1}`;
          const itemExcerpt = post.excerpt || post.desc || post.description || "";
          return (
            <div key={itemSlug} className="admin-table-row" style={{ padding: "18px 22px", borderBottom: "1px solid #f5f5f5", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "13px", color: "#1c1c1c", marginBottom: "5px" }}>{post.title || `Item ${idx + 1}`}</div>
                <div style={{ fontSize: "12px", color: "#888" }}>{stripHtml(itemExcerpt).slice(0, 120)}</div>
              </div>
              <div style={{ color: "#666", fontSize: "13px" }}>{post.category || (type === "projects" ? "Maatwerk" : "Vakmanschap")}</div>
              <div style={{ color: (post.status || "Gepubliceerd") === "Gepubliceerd" ? "#10b981" : "#999", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase" }}>{post.status || "Gepubliceerd"}</div>
              <CollectionRowActions editTo={`${config.baseAdminPath}/${itemSlug}/edit`} publicTo={`${config.publicBasePath}/${itemSlug}`} onDelete={() => handleDelete(itemSlug)} />
            </div>
          );
        })}
        {!blogItems?.length ? <div style={{ padding: "24px", color: "#999" }}>Nog geen {(config.title || config.singular).toLowerCase()}.</div> : null}
      </Card>
    </div>
  );
}

function ServiceListPage() {
  const { cms, updateCms } = useCms();
  const localizationSettings = getLocalizationSettings(cms.websiteSettings || {});
  const enabledLocales = localizationSettings.enabled ? localizationSettings.locales || ["nl", "en"] : ["nl"];
  const [locale, setLocale] = useState("nl");
  const serviceItems = useMemo(() => getLocalizedSectionValue(cms, locale, "diensten") || [], [cms, locale]);

  useEffect(() => {
    if (!enabledLocales.includes(locale)) {
      setLocale("nl");
    }
  }, [enabledLocales, locale]);

  const handleDelete = async (slug) => {
    if (locale !== "nl") {
      window.alert("Items aanmaken of verwijderen doe je in de Nederlandse basiscontent. Gebruik EN alleen voor vertalingen.");
      return;
    }
    if (!window.confirm("Weet je zeker dat je deze dienst wilt verwijderen?")) {
      return;
    }
    await updateCms("diensten", (cms.diensten || []).filter((item) => item.id !== slug));
  };

  return (
    <div>
      <SectionHeader
        title="Diensten"
        sub={locale === "nl" ? "Elke dienst heeft een eigen create- en editpagina" : "Je bewerkt nu alleen de Engelse vertalingen van bestaande diensten"}
        action={
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <LocaleToggle enabled={localizationSettings.enabled} locale={locale} onChange={setLocale} />
            {locale === "nl" ? <Link to="/admin/diensten/new" style={{ textDecoration: "none" }}><PrimaryButton type="button">Nieuwe dienst</PrimaryButton></Link> : null}
          </div>
        }
      />
      <Card>
        {serviceItems.map((item) => (
          <div key={item.id} style={{ padding: "18px 22px", borderBottom: "1px solid #f5f5f5", display: "grid", gridTemplateColumns: "90px 1.5fr 1fr 1fr", gap: "16px", alignItems: "center" }}>
            <div style={{ fontFamily: "Arial Black, Arial, sans-serif", color: "#E31B23" }}>{item.nr}</div>
            <div>
              <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "13px", color: "#1c1c1c", marginBottom: "5px" }}>{item.title}</div>
              <div style={{ fontSize: "12px", color: "#888" }}>{item.subtitle}</div>
            </div>
            <div style={{ color: "#666", fontSize: "13px" }}>{stripHtml(item.excerpt).slice(0, 90)}</div>
            <CollectionRowActions editTo={`/admin/diensten/${item.id}/edit`} publicTo={`/diensten/${item.id}`} onDelete={() => handleDelete(item.id)} />
          </div>
        ))}
        {!serviceItems.length ? <div style={{ padding: "24px", color: "#999" }}>Nog geen diensten.</div> : null}
      </Card>
    </div>
  );
}

function SectorListPage() {
  const { cms, updateCms } = useCms();
  const localizationSettings = getLocalizationSettings(cms.websiteSettings || {});
  const enabledLocales = localizationSettings.enabled ? localizationSettings.locales || ["nl", "en"] : ["nl"];
  const [locale, setLocale] = useState("nl");
  const sectorItems = useMemo(() => getLocalizedSectionValue(cms, locale, "sectoren") || [], [cms, locale]);

  useEffect(() => {
    if (!enabledLocales.includes(locale)) {
      setLocale("nl");
    }
  }, [enabledLocales, locale]);

  const handleDelete = async (slug) => {
    if (locale !== "nl") {
      window.alert("Items aanmaken of verwijderen doe je in de Nederlandse basiscontent. Gebruik EN alleen voor vertalingen.");
      return;
    }
    if (!window.confirm("Weet je zeker dat je deze sector wilt verwijderen?")) {
      return;
    }
    await updateCms("sectoren", (cms.sectoren || []).filter((item) => item.id !== slug));
  };

  return (
    <div>
      <SectionHeader
        title="Sectoren"
        sub={locale === "nl" ? "Elke sector heeft een eigen create- en editpagina" : "Je bewerkt nu alleen de Engelse vertalingen van bestaande sectoren"}
        action={
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <LocaleToggle enabled={localizationSettings.enabled} locale={locale} onChange={setLocale} />
            {locale === "nl" ? <Link to="/admin/sectoren/new" style={{ textDecoration: "none" }}><PrimaryButton type="button">Nieuwe sector</PrimaryButton></Link> : null}
          </div>
        }
      />
      <Card>
        {sectorItems.map((item) => (
          <div key={item.id} className="admin-table-row-4" style={{ padding: "18px 22px", borderBottom: "1px solid #f5f5f5", alignItems: "center" }}>
            <div style={{ fontFamily: "Arial Black, Arial, sans-serif", color: "#E31B23" }}>{item.nr}</div>
            <div>
              <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "13px", color: "#1c1c1c", marginBottom: "5px" }}>{item.naam}</div>
              <div style={{ fontSize: "12px", color: "#888" }}>{item.tagline}</div>
            </div>
            <CollectionRowActions editTo={`/admin/sectoren/${item.id}/edit`} onDelete={() => handleDelete(item.id)} />
          </div>
        ))}
        {!sectorItems.length ? <div style={{ padding: "24px", color: "#999" }}>Nog geen sectoren.</div> : null}
      </Card>
    </div>
  );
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
  const blogItems = useMemo(() => getLocalizedSectionValue(cms, locale, config.sectionKey) || [], [cms, locale, config.sectionKey]);
  const source = useMemo(() => {
    return blogItems.find((item, idx) => {
      const itemKey = item.slug || item.id || makeSlug(item.title) || `item-${idx + 1}`;
      return itemKey === slug || makeSlug(item.title) === slug || item.id === slug || item.slug === slug;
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
    seoDescription: "",
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!enabledLocales.includes(locale)) {
      setLocale("nl");
    }
  }, [enabledLocales, locale]);

  useEffect(() => {
    if (source) {
      setForm({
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
        seoDescription: source.seoDescription || "",
      });
    }
  }, [source]);

  if (editing && !source) {
    return <Navigate to={config.baseAdminPath} replace />;
  }

  const setField = (key) => (value) => setForm((prev) => ({ ...prev, [key]: value }));

  const save = async () => {
    if (!editing && locale !== "nl") {
      window.alert("Nieuwe items maak je eerst in NL aan. Daarna kun je hier de EN-vertaling invullen.");
      return;
    }
    setSaving(true);
    const finalSlug = locale === "nl"
      ? makeSlug(form.slug || form.title, config.slugFallback)
      : (source?.slug || source?.id || slug);
    const payload = {
      ...form,
      id: finalSlug,
      slug: finalSlug,
      desc: form.excerpt || form.body,
      description: form.excerpt || form.body,
      tags: parseTags(form.tags),
    };
    const items = editing
      ? blogItems.map((item, idx) => {
          const itemKey = item.slug || item.id || makeSlug(item.title) || `item-${idx + 1}`;
          const matches = itemKey === slug || makeSlug(item.title) === slug || item.id === slug || item.slug === slug;
          return matches ? { ...item, ...payload, id: finalSlug, slug: finalSlug } : item;
        })
      : [...blogItems, { ...payload, id: finalSlug, slug: finalSlug }];

    const ok = locale === "nl"
      ? await updateCms(config.sectionKey, items)
      : await updateCms("websiteSettings", buildLocalizedWebsiteSettings(cms.websiteSettings, locale, config.sectionKey, items));
    setSaving(false);
    if (ok) {
      setMessage(`${config.singular} opgeslagen.`);
      navigate(config.baseAdminPath);
    }
  };

  return (
    <div>
      <SectionHeader
        title={editing ? config.editTitle : config.newTitle}
        sub={locale === "nl" ? "Titel, inhoud, rich text en SEO op een eigen pagina" : `Je bewerkt nu de Engelse vertaling van deze ${config.singular}`}
        action={<LocaleToggle enabled={localizationSettings.enabled} locale={locale} onChange={setLocale} />}
      />
      <Card style={{ padding: "28px", maxWidth: "980px" }}>
        <div style={{ display: "grid", gap: "18px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: "16px" }}>
            <FormField label="Titel" value={form.title} onChange={setField("title")} />
            <FormField label="Slug" value={form.slug} onChange={setField("slug")} placeholder="automatisch uit titel" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: type === "projects" ? "1fr 1fr 160px" : "1fr 160px 160px 160px", gap: "16px" }}>
            <FormField label="Categorie" value={form.category} onChange={setField("category")} placeholder={type === "projects" ? "Bouw & Utiliteit" : "Vakmanschap"} />
            {type === "projects" ? (
              <FormField label="Regio / Locatie" value={form.regio} onChange={setField("regio")} placeholder="Amsterdam / Boskoop" />
            ) : (
              <>
                <FormField label="Datum" value={form.date} onChange={setField("date")} placeholder="17 april 2026" />
                <FormField label="Leestijd" value={form.readTime} onChange={setField("readTime")} placeholder="4 min" />
              </>
            )}
            <SelectField label="Status" value={form.status} onChange={setField("status")} options={[{ value: "Concept", label: "Concept" }, { value: "Gepubliceerd", label: "Gepubliceerd" }]} />
          </div>
          <CheckboxField label={type === "projects" ? "Uitgelicht project" : "Uitgelichte blogpost"} checked={form.featured} onChange={setField("featured")} />
          <FormField label="Korte samenvatting (Excerpt)" value={form.excerpt} onChange={setField("excerpt")} multiline rows={3} />
          <RichTextEditor label="Volledige beschrijving / inhoud" value={form.body} onChange={setField("body")} />
          <FormField label="Tags" value={form.tags} onChange={setField("tags")} placeholder="Lassen, EN-1090, Kwaliteit" />
          <ImageUpload label="Uitgelichte afbeelding" value={form.image} onChange={setField("image")} />
          <Card style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
            <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "12px", textTransform: "uppercase", color: "#1c1c1c", marginBottom: "16px" }}>SEO Meta Info</div>
            <div style={{ display: "grid", gap: "16px" }}>
              <FormField label="Meta title" value={form.seoTitle} onChange={setField("seoTitle")} />
              <FormField label="Meta description" value={form.seoDescription} onChange={setField("seoDescription")} multiline rows={3} />
            </div>
          </Card>
        </div>
        <SaveBar saving={saving} message={message} onSave={save} saveLabel={editing ? "Wijzigingen opslaan" : `${config.singular} aanmaken`} />
      </Card>
    </div>
  );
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
    seoDescription: "",
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!enabledLocales.includes(locale)) {
      setLocale("nl");
    }
  }, [enabledLocales, locale]);

  useEffect(() => {
    if (source) {
      setForm({
        nr: source.nr || "",
        title: source.title || "",
        subtitle: source.subtitle || "",
        slug: source.id || "",
        excerpt: source.excerpt || "",
        checklist: source.checklist || "",
        body: source.body || "",
        image: source.image || "",
        seoTitle: source.seoTitle || "",
        seoDescription: source.seoDescription || "",
      });
    }
  }, [source]);

  if (editing && !source) {
    return <Navigate to="/admin/diensten" replace />;
  }

  const setField = (key) => (value) => setForm((prev) => ({ ...prev, [key]: value }));

  const save = async () => {
    if (!editing && locale !== "nl") {
      window.alert("Nieuwe items maak je eerst in NL aan. Daarna kun je hier de EN-vertaling invullen.");
      return;
    }
    setSaving(true);
    const finalSlug = locale === "nl"
      ? makeSlug(form.slug || form.title, "dienst")
      : (source?.id || slug);
    const payload = { ...form, id: finalSlug };
    const items = editing
      ? serviceItems.map((item) => (item.id === slug ? payload : item))
      : [...serviceItems, payload];

    const ok = locale === "nl"
      ? await updateCms("diensten", items)
      : await updateCms("websiteSettings", buildLocalizedWebsiteSettings(cms.websiteSettings, locale, "diensten", items));
    setSaving(false);
    if (ok) {
      setMessage("Dienst opgeslagen.");
      navigate("/admin/diensten");
    }
  };

  return (
    <div>
      <SectionHeader
        title={editing ? "Dienst Bewerken" : "Nieuwe Dienst"}
        sub={locale === "nl" ? "Eigen pagina voor inhoud, checklist en SEO" : "Je bewerkt nu de Engelse vertaling van deze dienst"}
        action={<LocaleToggle enabled={localizationSettings.enabled} locale={locale} onChange={setLocale} />}
      />
      <Card style={{ padding: "28px", maxWidth: "980px" }}>
        <div style={{ display: "grid", gap: "18px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "120px 1.4fr 1fr", gap: "16px" }}>
            <FormField label="Nummer" value={form.nr} onChange={setField("nr")} />
            <FormField label="Titel" value={form.title} onChange={setField("title")} />
            <FormField label="Slug" value={form.slug} onChange={setField("slug")} />
          </div>
          <FormField label="Subtitel" value={form.subtitle} onChange={setField("subtitle")} />
          <FormField label="Korte beschrijving" value={form.excerpt} onChange={setField("excerpt")} multiline rows={3} />
          <FormField label="Checklist (één per regel)" value={form.checklist} onChange={setField("checklist")} multiline rows={6} />
          <RichTextEditor label="Beschrijving" value={form.body} onChange={setField("body")} />
          <ImageUpload label="Afbeelding" value={form.image} onChange={setField("image")} />
          <Card style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
            <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "12px", textTransform: "uppercase", color: "#1c1c1c", marginBottom: "16px" }}>SEO Meta Info</div>
            <div style={{ display: "grid", gap: "16px" }}>
              <FormField label="Meta title" value={form.seoTitle} onChange={setField("seoTitle")} />
              <FormField label="Meta description" value={form.seoDescription} onChange={setField("seoDescription")} multiline rows={3} />
            </div>
          </Card>
        </div>
        <SaveBar saving={saving} message={message} onSave={save} saveLabel={editing ? "Wijzigingen opslaan" : "Dienst aanmaken"} />
      </Card>
    </div>
  );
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
    seoDescription: "",
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!enabledLocales.includes(locale)) {
      setLocale("nl");
    }
  }, [enabledLocales, locale]);

  useEffect(() => {
    if (source) {
      setForm({
        nr: source.nr || "",
        naam: source.naam || "",
        tagline: source.tagline || "",
        slug: source.id || "",
        description: source.description || "",
        intro: source.intro || "",
        items: source.items || "",
        image: source.image || "",
        seoTitle: source.seoTitle || "",
        seoDescription: source.seoDescription || "",
      });
    }
  }, [source]);

  if (editing && !source) {
    return <Navigate to="/admin/sectoren" replace />;
  }

  const setField = (key) => (value) => setForm((prev) => ({ ...prev, [key]: value }));

  const save = async () => {
    if (!editing && locale !== "nl") {
      window.alert("Nieuwe items maak je eerst in NL aan. Daarna kun je hier de EN-vertaling invullen.");
      return;
    }
    setSaving(true);
    const finalSlug = locale === "nl"
      ? makeSlug(form.slug || form.naam, "sector")
      : (source?.id || slug);
    const payload = { ...form, id: finalSlug };
    const items = editing
      ? sectorItems.map((item) => (item.id === slug ? payload : item))
      : [...sectorItems, payload];

    const ok = locale === "nl"
      ? await updateCms("sectoren", items)
      : await updateCms("websiteSettings", buildLocalizedWebsiteSettings(cms.websiteSettings, locale, "sectoren", items));
    setSaving(false);
    if (ok) {
      setMessage("Sector opgeslagen.");
      navigate("/admin/sectoren");
    }
  };

  return (
    <div>
      <SectionHeader
        title={editing ? "Sector Bewerken" : "Nieuwe Sector"}
        sub={locale === "nl" ? "Eigen pagina voor sectorinformatie en SEO" : "Je bewerkt nu de Engelse vertaling van deze sector"}
        action={<LocaleToggle enabled={localizationSettings.enabled} locale={locale} onChange={setLocale} />}
      />
      <Card style={{ padding: "28px", maxWidth: "980px" }}>
        <div style={{ display: "grid", gap: "18px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "120px 1.4fr 1fr", gap: "16px" }}>
            <FormField label="Nummer" value={form.nr} onChange={setField("nr")} />
            <FormField label="Naam" value={form.naam} onChange={setField("naam")} />
            <FormField label="Slug" value={form.slug} onChange={setField("slug")} />
          </div>
          <FormField label="Tagline" value={form.tagline} onChange={setField("tagline")} />
          <RichTextEditor label="Korte beschrijving" value={form.description} onChange={setField("description")} />
          <RichTextEditor label="Intro" value={form.intro} onChange={setField("intro")} />
          <FormField label="USP / items (één per regel)" value={form.items} onChange={setField("items")} multiline rows={6} />
          <ImageUpload label="Afbeelding" value={form.image} onChange={setField("image")} />
          <Card style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
            <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "12px", textTransform: "uppercase", color: "#1c1c1c", marginBottom: "16px" }}>SEO Meta Info</div>
            <div style={{ display: "grid", gap: "16px" }}>
              <FormField label="Meta title" value={form.seoTitle} onChange={setField("seoTitle")} />
              <FormField label="Meta description" value={form.seoDescription} onChange={setField("seoDescription")} multiline rows={3} />
            </div>
          </Card>
        </div>
        <SaveBar saving={saving} message={message} onSave={save} saveLabel={editing ? "Wijzigingen opslaan" : "Sector aanmaken"} />
      </Card>
    </div>
  );
}

function HomepageEditorPage() {
  const { cms, updateCms } = useCms();
  const localizationSettings = getLocalizationSettings(cms.websiteSettings || {});
  const enabledLocales = localizationSettings.enabled ? localizationSettings.locales || ["nl", "en"] : ["nl"];
  const [locale, setLocale] = useState("nl");
  const [hero, setHero] = useState(cms.hero || {});
  const [watFerna, setWatFerna] = useState(cms.watFerna || {});
  const [anders, setAnders] = useState(cms.anders || { items: [] });
  const [projecten, setProjecten] = useState(cms.projecten || []);
  const [faq, setFaq] = useState(cms.faq || []);
  const [clientLogos, setClientLogos] = useState(cms.clientLogos || { items: [] });
  const [sectorenHighlight, setSectorenHighlight] = useState(cms.sectorenHighlight || {});
  const [uwProject, setUwProject] = useState(cms.uwProject || {});
  const [statsText, setStatsText] = useState(() => (cms.stats || []).map((item) => `${item.number} | ${item.desc}`).join("\n"));
  const [proofStats, setProofStats] = useState(cms.proofStats || {});
  const [testimonials, setTestimonials] = useState(cms.testimonials || { eyebrow: "", title: "", items: [] });
  const [featuredCaseStudy, setFeaturedCaseStudy] = useState(cms.featuredCaseStudy || {});
  const [teamSection, setTeamSection] = useState(cms.teamSection || {});
  const [ctaSection, setCtaSection] = useState(cms.ctaSection || {});
  const [saved, setSaved] = useState("");
  const [openSection, setOpenSection] = useState("hero");

  useEffect(() => {
    if (!enabledLocales.includes(locale)) {
      setLocale("nl");
    }
  }, [enabledLocales, locale]);

  useEffect(() => {
    setHero(getLocalizedSectionValue(cms, locale, "hero") || {});
    setWatFerna(getLocalizedSectionValue(cms, locale, "watFerna") || {});
    setAnders(getLocalizedSectionValue(cms, locale, "anders") || { items: [] });
    setProjecten(getLocalizedSectionValue(cms, locale, "projecten") || []);
    setFaq(getLocalizedSectionValue(cms, locale, "faq") || []);
    setClientLogos(getLocalizedSectionValue(cms, locale, "clientLogos") || { items: [] });
    setSectorenHighlight(getLocalizedSectionValue(cms, locale, "sectorenHighlight") || {});
    setUwProject(getLocalizedSectionValue(cms, locale, "uwProject") || {});
    const localizedStats = getLocalizedSectionValue(cms, locale, "stats") || [];
    setStatsText(localizedStats.map((item) => `${item.number} | ${item.desc}`).join("\n"));
    setProofStats(getLocalizedSectionValue(cms, locale, "proofStats") || {});
    setTestimonials(getLocalizedSectionValue(cms, locale, "testimonials") || { eyebrow: "", title: "", items: [] });
    setFeaturedCaseStudy(getLocalizedSectionValue(cms, locale, "featuredCaseStudy") || {});
    setTeamSection(getLocalizedSectionValue(cms, locale, "teamSection") || {});
    setCtaSection(getLocalizedSectionValue(cms, locale, "ctaSection") || {});
  }, [cms, locale]);

  const parsedStats = useMemo(
    () => parseLines(statsText).map((line) => {
      const [number, ...descParts] = line.split("|");
      return { number: (number || "").trim(), desc: descParts.join("|").trim() };
    }),
    [statsText],
  );

  const previewCms = useMemo(() => ({
    ...cms,
    hero,
    watFerna,
    anders,
    projecten,
    faq,
    clientLogos,
    sectorenHighlight,
    uwProject,
    stats: parsedStats,
    proofStats,
    testimonials,
    featuredCaseStudy,
    teamSection,
    ctaSection,
  }), [anders, clientLogos, cms, faq, hero, parsedStats, projecten, sectorenHighlight, uwProject, watFerna, proofStats, testimonials, featuredCaseStudy, teamSection, ctaSection]);

  const saveSection = async (key, value) => {
    let ok = false;
    if (locale === "nl") {
      ok = await updateCms(key, value);
    } else {
      const nextWebsiteSettings = buildLocalizedWebsiteSettings(cms.websiteSettings, locale, key, value);
      ok = await updateCms("websiteSettings", nextWebsiteSettings);
    }

    if (ok) {
      setSaved(key);
      window.setTimeout(() => setSaved(""), 1600);
    }
  };

  const sections = [
    {
      key: "hero",
      title: "Hero",
      preview: <HeroBanner />,
      note: "Bewerk headline, subtitel, CTA en hero-afbeelding. De preview hieronder gebruikt exact dezelfde hero-component als de live homepage.",
      fields: (
        <div style={{ display: "grid", gap: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <FormField label="Titel regel 1" value={hero.line1} onChange={(value) => setHero((prev) => ({ ...prev, line1: value }))} />
            <FormField label="Titel regel 2" value={hero.line2} onChange={(value) => setHero((prev) => ({ ...prev, line2: value }))} />
          </div>
          <FormField label="Subtitel" value={hero.subtitle} onChange={(value) => setHero((prev) => ({ ...prev, subtitle: value }))} multiline rows={4} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <FormField label="CTA tekst (primair)" value={hero.cta} onChange={(value) => setHero((prev) => ({ ...prev, cta: value }))} />
            <FormField label="CTA link (primair)" value={hero.ctaLink} onChange={(value) => setHero((prev) => ({ ...prev, ctaLink: value }))} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <FormField label="CTA tekst (secundair)" value={hero.cta2} onChange={(value) => setHero((prev) => ({ ...prev, cta2: value }))} />
            <FormField label="CTA link (secundair)" value={hero.ctaLink2} onChange={(value) => setHero((prev) => ({ ...prev, ctaLink2: value }))} />
          </div>
          <FormField label="USP's (één per regel)" value={toMultiline(hero.checkItems)} onChange={(value) => setHero((prev) => ({ ...prev, checkItems: parseLines(value) }))} multiline rows={5} />
          <ImageUpload label="Hero afbeelding" value={hero.image || ""} onChange={(value) => setHero((prev) => ({ ...prev, image: value }))} />
          <SaveBar saving={false} message={saved === "hero" ? "Hero opgeslagen." : ""} onSave={() => saveSection("hero", hero)} />
        </div>
      ),
    },
    {
      key: "logos",
      title: "Client Logos",
      preview: <ClientLogosSection />,
      note: "Beheer hier de logo's in de homepage-strip. Laat een afbeelding leeg om het standaardlogo uit het ontwerp te blijven gebruiken.",
      fields: (
        <div style={{ display: "grid", gap: "16px" }}>
          {(clientLogos.items || []).map((item, index) => (
            <Card key={index} style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ display: "grid", gap: "14px" }}>
                <FormField label={`Logo alt tekst ${index + 1}`} value={item.alt} onChange={(value) => setClientLogos((prev) => ({ ...prev, items: prev.items.map((row, rowIndex) => rowIndex === index ? { ...row, alt: value } : row) }))} />
                <ImageUpload label={`Logo afbeelding ${index + 1}`} value={item.image || ""} onChange={(value) => setClientLogos((prev) => ({ ...prev, items: prev.items.map((row, rowIndex) => rowIndex === index ? { ...row, image: value } : row) }))} />
              </div>
            </Card>
          ))}
          <SaveBar saving={false} message={saved === "clientLogos" ? "Logo-sectie opgeslagen." : ""} onSave={() => saveSection("clientLogos", clientLogos)} />
        </div>
      ),
    },
    {
      key: "watFerna",
      title: "Wat FerroWorks Voor Je Doet",
      preview: <WatFernaSection />,
      fields: (
        <div style={{ display: "grid", gap: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <FormField label="Titel regel 1" value={watFerna.title1} onChange={(value) => setWatFerna((prev) => ({ ...prev, title1: value }))} />
            <FormField label="Titel regel 2" value={watFerna.title2} onChange={(value) => setWatFerna((prev) => ({ ...prev, title2: value }))} />
          </div>
          <FormField label="Bullet items (één per regel)" value={toMultiline(watFerna.bulletItems)} onChange={(value) => setWatFerna((prev) => ({ ...prev, bulletItems: parseLines(value) }))} multiline rows={8} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <ImageUpload label="Afbeelding 1" value={watFerna.image1 || ""} onChange={(value) => setWatFerna((prev) => ({ ...prev, image1: value }))} />
            <ImageUpload label="Afbeelding 2" value={watFerna.image2 || ""} onChange={(value) => setWatFerna((prev) => ({ ...prev, image2: value }))} />
          </div>
          <SaveBar saving={false} message={saved === "watFerna" ? "Sectie opgeslagen." : ""} onSave={() => saveSection("watFerna", watFerna)} />
        </div>
      ),
    },
    {
      key: "anders",
      title: "Wat Ons Anders Maakt",
      preview: <WatOnsAndersMaakt />,
      fields: (
        <div style={{ display: "grid", gap: "16px" }}>
          {(anders.items || []).map((item, index) => (
            <Card key={index} style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ display: "grid", gap: "14px" }}>
                <FormField label={`Titel ${index + 1}`} value={item.title} onChange={(value) => setAnders((prev) => ({ ...prev, items: prev.items.map((row, rowIndex) => rowIndex === index ? { ...row, title: value } : row) }))} />
                <FormField label="Omschrijving" value={item.desc} onChange={(value) => setAnders((prev) => ({ ...prev, items: prev.items.map((row, rowIndex) => rowIndex === index ? { ...row, desc: value } : row) }))} multiline rows={3} />
              </div>
            </Card>
          ))}
          <ImageUpload label="Sectie afbeelding" value={anders.image || ""} onChange={(value) => setAnders((prev) => ({ ...prev, image: value }))} />
          <SaveBar saving={false} message={saved === "anders" ? "Sectie opgeslagen." : ""} onSave={() => saveSection("anders", anders)} />
        </div>
      ),
    },
    {
      key: "stats",
      title: "Stats",
      preview: <StatsSection />,
      fields: (
        <div style={{ display: "grid", gap: "16px" }}>
          <FormField label="Één item per regel in formaat: getal | omschrijving" value={statsText} onChange={setStatsText} multiline rows={6} />
          <SaveBar saving={false} message={saved === "stats" ? "Stats opgeslagen." : ""} onSave={() => saveSection("stats", parsedStats)} />
        </div>
      ),
    },
    {
      key: "sectoren",
      title: "Sectoren Highlight",
      preview: <OnzeSectorenSection />,
      fields: (
        <div style={{ display: "grid", gap: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <FormField label="Sectie titel" value={sectorenHighlight.title} onChange={(value) => setSectorenHighlight((prev) => ({ ...prev, title: value }))} />
            <FormField label="Sectie subtitel" value={sectorenHighlight.subtitle} onChange={(value) => setSectorenHighlight((prev) => ({ ...prev, subtitle: value }))} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <FormField label="Card CTA label" value={sectorenHighlight.cardCtaLabel} onChange={(value) => setSectorenHighlight((prev) => ({ ...prev, cardCtaLabel: value }))} />
            <FormField label="Card CTA link" value={sectorenHighlight.cardCtaLink} onChange={(value) => setSectorenHighlight((prev) => ({ ...prev, cardCtaLink: value }))} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <FormField label="Onderste CTA label" value={sectorenHighlight.bottomCtaLabel} onChange={(value) => setSectorenHighlight((prev) => ({ ...prev, bottomCtaLabel: value }))} />
            <FormField label="Onderste CTA link" value={sectorenHighlight.bottomCtaLink} onChange={(value) => setSectorenHighlight((prev) => ({ ...prev, bottomCtaLink: value }))} />
          </div>
          <SaveBar saving={false} message={saved === "sectorenHighlight" ? "Sectoren-highlight opgeslagen." : ""} onSave={() => saveSection("sectorenHighlight", sectorenHighlight)} />
        </div>
      ),
      note: "De inhoud van deze cards komt uit de sectorencollectie. Pas de teksten aan via Collections → Sectoren.",
    },
    {
      key: "projecten",
      title: "Projecten Slider",
      preview: <ProjectenSlider />,
      fields: (
        <div style={{ display: "grid", gap: "16px" }}>
          {projecten.map((project, index) => (
            <Card key={index} style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ display: "grid", gap: "14px" }}>
                <FormField label="Titel" value={project.title} onChange={(value) => setProjecten((prev) => prev.map((row, rowIndex) => rowIndex === index ? { ...row, title: value } : row))} />
                <FormField label="Beschrijving" value={project.desc} onChange={(value) => setProjecten((prev) => prev.map((row, rowIndex) => rowIndex === index ? { ...row, desc: value } : row))} multiline rows={3} />
                <ImageUpload label="Afbeelding" value={project.image || ""} onChange={(value) => setProjecten((prev) => prev.map((row, rowIndex) => rowIndex === index ? { ...row, image: value } : row))} />
              </div>
            </Card>
          ))}
          <SaveBar saving={false} message={saved === "projecten" ? "Projecten opgeslagen." : ""} onSave={() => saveSection("projecten", projecten)} />
        </div>
      ),
    },
    {
      key: "cta",
      title: "Uw Project In Goede Handen",
      preview: <UwProjectSection />,
      fields: (
        <div style={{ display: "grid", gap: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <FormField label="Titel accent" value={uwProject.titleAccent} onChange={(value) => setUwProject((prev) => ({ ...prev, titleAccent: value }))} />
            <FormField label="Titel hoofd" value={uwProject.titleMain} onChange={(value) => setUwProject((prev) => ({ ...prev, titleMain: value }))} />
          </div>
          <FormField label="Tekst 1" value={uwProject.text1} onChange={(value) => setUwProject((prev) => ({ ...prev, text1: value }))} multiline rows={4} />
          <FormField label="Tekst 2" value={uwProject.text2} onChange={(value) => setUwProject((prev) => ({ ...prev, text2: value }))} multiline rows={4} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <FormField label="CTA label" value={uwProject.ctaLabel} onChange={(value) => setUwProject((prev) => ({ ...prev, ctaLabel: value }))} />
            <FormField label="CTA link" value={uwProject.ctaLink} onChange={(value) => setUwProject((prev) => ({ ...prev, ctaLink: value }))} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <ImageUpload label="Afbeelding links" value={uwProject.image1 || ""} onChange={(value) => setUwProject((prev) => ({ ...prev, image1: value }))} />
            <ImageUpload label="Afbeelding boven" value={uwProject.image2 || ""} onChange={(value) => setUwProject((prev) => ({ ...prev, image2: value }))} />
            {/* <ImageUpload label="Afbeelding rechts" value={uwProject.image3 || ""} onChange={(value) => setUwProject((prev) => ({ ...prev, image3: value }))} /> */}
          </div>
          <SaveBar saving={false} message={saved === "uwProject" ? "CTA-sectie opgeslagen." : ""} onSave={() => saveSection("uwProject", uwProject)} />
        </div>
      ),
      note: "Deze CTA-sectie is nu volledig beheerbaar, inclusief headline, teksten, knop en alle drie de afbeeldingen.",
    },
    {
      key: "faq",
      title: "FAQ",
      preview: <FaqSection />,
      fields: (
        <div style={{ display: "grid", gap: "16px" }}>
          {faq.map((item, index) => (
            <Card key={index} style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ display: "grid", gap: "14px" }}>
                <FormField label="Vraag" value={item.q} onChange={(value) => setFaq((prev) => prev.map((row, rowIndex) => rowIndex === index ? { ...row, q: value } : row))} />
                <FormField label="Antwoord" value={item.a} onChange={(value) => setFaq((prev) => prev.map((row, rowIndex) => rowIndex === index ? { ...row, a: value } : row))} multiline rows={4} />
              </div>
            </Card>
          ))}
          <SaveBar saving={false} message={saved === "faq" ? "FAQ opgeslagen." : ""} onSave={() => saveSection("faq", faq)} />
        </div>
      ),
    },
    {
      key: "proofStats",
      title: "Bewezen Resultaat (Stats)",
      preview: <StatsSection />,
      fields: (
        <div style={{ display: "grid", gap: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <FormField label="Eyebrow" value={proofStats.eyebrow} onChange={(value) => setProofStats((prev) => ({ ...prev, eyebrow: value }))} />
            <FormField label="Titel" value={proofStats.title} onChange={(value) => setProofStats((prev) => ({ ...prev, title: value }))} />
          </div>
          <FormField label="Subtitel" value={proofStats.subtitle} onChange={(value) => setProofStats((prev) => ({ ...prev, subtitle: value }))} multiline rows={3} />
          <FormField label="Voetnoot" value={proofStats.note} onChange={(value) => setProofStats((prev) => ({ ...prev, note: value }))} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <FormField label="Case study link-tekst" value={proofStats.caseStudyLabel} onChange={(value) => setProofStats((prev) => ({ ...prev, caseStudyLabel: value }))} />
            <FormField label="Case study URL" value={proofStats.caseStudyLink} onChange={(value) => setProofStats((prev) => ({ ...prev, caseStudyLink: value }))} />
          </div>
          {(proofStats.items || []).map((item, index) => (
            <Card key={index} style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 3fr", gap: "14px" }}>
                <FormField label="Waarde" value={item.val} onChange={(value) => setProofStats((prev) => ({ ...prev, items: prev.items.map((row, i) => i === index ? { ...row, val: value } : row) }))} />
                <FormField label="Label" value={item.label} onChange={(value) => setProofStats((prev) => ({ ...prev, items: prev.items.map((row, i) => i === index ? { ...row, label: value } : row) }))} />
              </div>
            </Card>
          ))}
          <SaveBar saving={false} message={saved === "proofStats" ? "Stats opgeslagen." : ""} onSave={() => saveSection("proofStats", proofStats)} />
        </div>
      ),
    },
    {
      key: "testimonials",
      title: "Testimonials",
      fields: (
        <div style={{ display: "grid", gap: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <FormField label="Eyebrow" value={testimonials.eyebrow} onChange={(value) => setTestimonials((prev) => ({ ...prev, eyebrow: value }))} />
            <FormField label="Titel" value={testimonials.title} onChange={(value) => setTestimonials((prev) => ({ ...prev, title: value }))} />
          </div>
          {(testimonials.items || []).map((item, index) => (
            <Card key={index} style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ display: "grid", gap: "14px" }}>
                <FormField label="Quote" value={item.quote} onChange={(value) => setTestimonials((prev) => ({ ...prev, items: prev.items.map((row, i) => i === index ? { ...row, quote: value } : row) }))} multiline rows={3} />
                <FormField label="Auteur" value={item.author} onChange={(value) => setTestimonials((prev) => ({ ...prev, items: prev.items.map((row, i) => i === index ? { ...row, author: value } : row) }))} />
                <ImageUpload label="Foto auteur (optioneel)" value={item.image || ""} onChange={(value) => setTestimonials((prev) => ({ ...prev, items: prev.items.map((row, i) => i === index ? { ...row, image: value } : row) }))} />
              </div>
            </Card>
          ))}
          <SaveBar saving={false} message={saved === "testimonials" ? "Testimonials opgeslagen." : ""} onSave={() => saveSection("testimonials", testimonials)} />
        </div>
      ),
    },
    {
      key: "teamSection",
      title: "Team Sectie",
      fields: (
        <div style={{ display: "grid", gap: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <FormField label="Eyebrow" value={teamSection.eyebrow} onChange={(value) => setTeamSection((prev) => ({ ...prev, eyebrow: value }))} />
            <FormField label="Titel" value={teamSection.title} onChange={(value) => setTeamSection((prev) => ({ ...prev, title: value }))} />
          </div>
          <SaveBar saving={false} message={saved === "teamSection" ? "Team sectie opgeslagen." : ""} onSave={() => saveSection("teamSection", teamSection)} />
        </div>
      ),
      note: "Teamleden en hun foto's beheer je via Over Ons → Team.",
    },
    {
      key: "featuredCaseStudy",
      title: "Uitgelicht Project (Featured Case Study)",
      fields: (
        <div style={{ display: "grid", gap: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <FormField label="Eyebrow" value={featuredCaseStudy.eyebrow} onChange={(value) => setFeaturedCaseStudy((prev) => ({ ...prev, eyebrow: value }))} />
            <FormField label="Sectortag" value={featuredCaseStudy.sectorTag} onChange={(value) => setFeaturedCaseStudy((prev) => ({ ...prev, sectorTag: value }))} />
          </div>
          <FormField label="Hoofdtitel" value={featuredCaseStudy.title} onChange={(value) => setFeaturedCaseStudy((prev) => ({ ...prev, title: value }))} />
          <FormField label="Projecttitel" value={featuredCaseStudy.itemTitle} onChange={(value) => setFeaturedCaseStudy((prev) => ({ ...prev, itemTitle: value }))} />
          <FormField label="Omschrijving" value={featuredCaseStudy.description} onChange={(value) => setFeaturedCaseStudy((prev) => ({ ...prev, description: value }))} multiline rows={3} />
          <ImageUpload label="Project afbeelding" value={featuredCaseStudy.image || ""} onChange={(value) => setFeaturedCaseStudy((prev) => ({ ...prev, image: value }))} />
          <SaveBar saving={false} message={saved === "featuredCaseStudy" ? "Uitgelicht project opgeslagen." : ""} onSave={() => saveSection("featuredCaseStudy", featuredCaseStudy)} />
        </div>
      ),
    },
    {
      key: "ctaSection",
      title: "Footer CTA",
      fields: (
        <div style={{ display: "grid", gap: "16px" }}>
          <FormField label="Titel" value={ctaSection.title} onChange={(value) => setCtaSection((prev) => ({ ...prev, title: value }))} />
          <FormField label="Subtitel" value={ctaSection.subtitle} onChange={(value) => setCtaSection((prev) => ({ ...prev, subtitle: value }))} multiline rows={3} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <FormField label="Knoptekst" value={ctaSection.ctaLabel} onChange={(value) => setCtaSection((prev) => ({ ...prev, ctaLabel: value }))} />
            <FormField label="Knoplink" value={ctaSection.ctaLink} onChange={(value) => setCtaSection((prev) => ({ ...prev, ctaLink: value }))} />
          </div>
          <FormField label="Tagline (onderaan adres)" value={ctaSection.tagline} onChange={(value) => setCtaSection((prev) => ({ ...prev, tagline: value }))} />
          <SaveBar saving={false} message={saved === "ctaSection" ? "Footer CTA opgeslagen." : ""} onSave={() => saveSection("ctaSection", ctaSection)} />
        </div>
      ),
    },
  ];

  return (
    <div style={{ display: "grid", gap: "24px" }}>
      <SectionHeader
        title="Homepage"
        sub="Bekijk eerst de echte sectie-preview. Klik daarna op edit om alleen dat blok te wijzigen."
        action={<LocaleToggle enabled={localizationSettings.enabled} locale={locale} onChange={setLocale} />}
      />
      {!localizationSettings.enabled ? (
        <Card style={{ padding: "18px", background: "#fffbe6", boxShadow: "none", border: "1px solid #f4e5a7" }}>
          <div style={{ color: "#7c6200", fontSize: "13px", lineHeight: 1.6 }}>
            Meertaligheid staat uit. Je bewerkt nu alleen de Nederlandse basiscontent. Zet dit aan in Settings om ook aparte EN-content te beheren.
          </div>
        </Card>
      ) : null}
      {sections.map((section) => (
        <Card key={section.key} style={{ overflow: "hidden" }}>
          <div style={{ padding: "18px 22px", borderBottom: "1px solid #f0f0f0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
            <div>
              <div style={{ fontFamily: "var(--fw-dashboard-heading-font)", fontWeight: 900, fontSize: "12px", textTransform: "uppercase", color: "#1c1c1c" }}>{section.title}</div>
              {section.note ? <div style={{ color: "#888", fontSize: "12px", marginTop: "4px" }}>{section.note}</div> : null}
            </div>
            {section.fields ? (
              <SecondaryButton type="button" onClick={() => setOpenSection((prev) => prev === section.key ? "" : section.key)}>
                {openSection === section.key ? "Sluit editor" : "Edit section"}
              </SecondaryButton>
            ) : null}
          </div>
          <div style={{ background: "#f5f6f7", padding: "18px" }}>
            <div style={{ background: "#fff", borderRadius: "10px", overflow: "hidden", border: "1px solid #ececec" }}>
              <PreviewCmsProvider cms={previewCms}>
                {section.preview}
              </PreviewCmsProvider>
            </div>
          </div>
          {section.fields && openSection === section.key ? (
            <div style={{ padding: "0 22px 22px" }}>
              {section.fields}
            </div>
          ) : null}
        </Card>
      ))}
    </div>
  );
}

function AboutPage() {
  const { cms, updateCms } = useCms();
  const localizationSettings = getLocalizationSettings(cms.websiteSettings || {});
  const enabledLocales = localizationSettings.enabled ? localizationSettings.locales || ["nl", "en"] : ["nl"];
  const [locale, setLocale] = useState("nl");
  const [overOns, setOverOns] = useState(cms.overOns || {});
  const [saved, setSaved] = useState("");

  useEffect(() => {
    if (!enabledLocales.includes(locale)) {
      setLocale("nl");
    }
  }, [enabledLocales, locale]);

  useEffect(() => {
    setOverOns(getLocalizedSectionValue(cms, locale, "overOns") || {});
  }, [cms, locale]);

  const updateNested = (section, field, value) => {
    setOverOns((prev) => ({ ...prev, [section]: { ...(prev[section] || {}), [field]: value } }));
  };

  const save = async () => {
    const ok = locale === "nl"
      ? await updateCms("overOns", overOns)
      : await updateCms("websiteSettings", buildLocalizedWebsiteSettings(cms.websiteSettings, locale, "overOns", overOns));
    if (ok) {
      setSaved("Over Ons opgeslagen.");
      window.setTimeout(() => setSaved(""), 1600);
    }
  };

  return (
    <div style={{ display: "grid", gap: "24px", maxWidth: "1040px" }}>
      <SectionHeader title="Over Ons" sub="Alle content van de Over Ons-pagina op één dedicated beheerpagina" />

      <Card style={{ padding: "24px" }}>
        <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase", marginBottom: "16px" }}>Ons Verhaal</div>
        <div style={{ display: "grid", gap: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <FormField label="Titel regel 1" value={overOns.verhaal?.title1} onChange={(value) => updateNested("verhaal", "title1", value)} />
            <FormField label="Titel regel 2" value={overOns.verhaal?.title2} onChange={(value) => updateNested("verhaal", "title2", value)} />
          </div>
          <FormField label="Tekst 1" value={overOns.verhaal?.tekst1} onChange={(value) => updateNested("verhaal", "tekst1", value)} multiline rows={4} />
          <FormField label="Tekst 2" value={overOns.verhaal?.tekst2} onChange={(value) => updateNested("verhaal", "tekst2", value)} multiline rows={4} />
          <FormField label="Tekst 3" value={overOns.verhaal?.tekst3} onChange={(value) => updateNested("verhaal", "tekst3", value)} multiline rows={4} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <ImageUpload label="Afbeelding 1" value={overOns.verhaal?.image1 || ""} onChange={(value) => updateNested("verhaal", "image1", value)} />
            <ImageUpload label="Afbeelding 2" value={overOns.verhaal?.image2 || ""} onChange={(value) => updateNested("verhaal", "image2", value)} />
          </div>
        </div>
      </Card>

      <Card style={{ padding: "24px" }}>
        <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase", marginBottom: "16px" }}>Wat We Doen</div>
        <div style={{ display: "grid", gap: "16px" }}>
          <FormField label="Items (één per regel)" value={toMultiline(overOns.watWeDoen?.items)} onChange={(value) => updateNested("watWeDoen", "items", parseLines(value))} multiline rows={8} />
          <ImageUpload label="Afbeelding" value={overOns.watWeDoen?.image || ""} onChange={(value) => updateNested("watWeDoen", "image", value)} />
        </div>
      </Card>

      <Card style={{ padding: "24px" }}>
        <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase", marginBottom: "16px" }}>Anders Maakt</div>
        <div style={{ display: "grid", gap: "16px" }}>
          {(overOns.andersItems || []).map((item, index) => (
            <Card key={index} style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ display: "grid", gap: "14px" }}>
                <FormField label="Titel" value={item.title} onChange={(value) => setOverOns((prev) => ({ ...prev, andersItems: prev.andersItems.map((row, rowIndex) => rowIndex === index ? { ...row, title: value } : row) }))} />
                <FormField label="Omschrijving" value={item.desc} onChange={(value) => setOverOns((prev) => ({ ...prev, andersItems: prev.andersItems.map((row, rowIndex) => rowIndex === index ? { ...row, desc: value } : row) }))} multiline rows={3} />
              </div>
            </Card>
          ))}
        </div>
      </Card>

      <Card style={{ padding: "24px" }}>
        <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase", marginBottom: "16px" }}>Tijdlijn (Geschiedenis)</div>
        <div style={{ display: "grid", gap: "16px" }}>
          {(overOns.timeline || []).map((item, index) => (
            <Card key={index} style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ display: "grid", gap: "14px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "14px" }}>
                  <FormField label="Jaartal / Badge" value={item.badge} onChange={(value) => setOverOns((prev) => ({ ...prev, timeline: (prev.timeline || []).map((row, i) => i === index ? { ...row, badge: value } : row) }))} />
                  <FormField label="Titel" value={item.title} onChange={(value) => setOverOns((prev) => ({ ...prev, timeline: (prev.timeline || []).map((row, i) => i === index ? { ...row, title: value } : row) }))} />
                </div>
                <FormField label="Beschrijving" value={item.text} onChange={(value) => setOverOns((prev) => ({ ...prev, timeline: (prev.timeline || []).map((row, i) => i === index ? { ...row, text: value } : row) }))} multiline rows={2} />
              </div>
            </Card>
          ))}
        </div>
      </Card>

      <Card style={{ padding: "24px" }}>
        <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase", marginBottom: "16px" }}>Teamleden (Wie er aan uw project werkt)</div>
        <div style={{ display: "grid", gap: "16px" }}>
          {(Array.isArray(overOns.team) ? overOns.team : []).map((member, index) => (
            <Card key={index} style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ display: "grid", gap: "14px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                  <FormField label="Naam" value={member.name} onChange={(value) => setOverOns((prev) => ({ ...prev, team: (prev.team || []).map((row, i) => i === index ? { ...row, name: value } : row) }))} />
                  <FormField label="Functie / Rol" value={member.role} onChange={(value) => setOverOns((prev) => ({ ...prev, team: (prev.team || []).map((row, i) => i === index ? { ...row, role: value } : row) }))} />
                </div>
                <FormField label="Bio / Beschrijving" value={member.description || member.bio} onChange={(value) => setOverOns((prev) => ({ ...prev, team: (prev.team || []).map((row, i) => i === index ? { ...row, description: value, bio: value } : row) }))} multiline rows={3} />
                <FormField label="Quote (optioneel)" value={member.quote} onChange={(value) => setOverOns((prev) => ({ ...prev, team: (prev.team || []).map((row, i) => i === index ? { ...row, quote: value } : row) }))} />
                <ImageUpload label="Profielfoto" value={member.image || ""} onChange={(value) => setOverOns((prev) => ({ ...prev, team: (prev.team || []).map((row, i) => i === index ? { ...row, image: value } : row) }))} />
              </div>
            </Card>
          ))}
        </div>
      </Card>

      <Card style={{ padding: "24px" }}>
        <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase", marginBottom: "16px" }}>Kernwaarden (Vier dingen die niet op de offerte staan)</div>
        <div style={{ display: "grid", gap: "16px" }}>
          {(overOns.waarden || []).map((item, index) => (
            <Card key={index} style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ display: "grid", gap: "14px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "80px 1fr", gap: "14px" }}>
                  <FormField label="Nr" value={item.number} onChange={(value) => setOverOns((prev) => ({ ...prev, waarden: (prev.waarden || []).map((row, i) => i === index ? { ...row, number: value } : row) }))} />
                  <FormField label="Titel" value={item.title} onChange={(value) => setOverOns((prev) => ({ ...prev, waarden: (prev.waarden || []).map((row, i) => i === index ? { ...row, title: value } : row) }))} />
                </div>
                <FormField label="Tekst" value={item.text} onChange={(value) => setOverOns((prev) => ({ ...prev, waarden: (prev.waarden || []).map((row, i) => i === index ? { ...row, text: value } : row) }))} multiline rows={2} />
              </div>
            </Card>
          ))}
        </div>
      </Card>

      <Card style={{ padding: "24px" }}>
        <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase", marginBottom: "16px" }}>Regio / Locaties</div>
        <div style={{ display: "grid", gap: "16px" }}>
          <FormField label="Locaties (één per regel of komma-gescheiden)" value={Array.isArray(overOns.locations) ? overOns.locations.join(", ") : overOns.locations || ""} onChange={(value) => setOverOns((prev) => ({ ...prev, locations: value.split(",").map((s) => s.trim()).filter(Boolean) }))} />
        </div>
      </Card>

      <SaveBar saving={false} message={saved} onSave={save} />
    </div>
  );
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
    if (!enabledLocales.includes(locale)) {
      setLocale("nl");
    }
  }, [enabledLocales, locale]);

  useEffect(() => {
    const localizedPages = getLocalizedSectionValue(cms, locale, "pages") || [];
    setPages(localizedPages);
    if (!localizedPages.some((item) => item.key === activeKey)) {
      setActiveKey(localizedPages[0]?.key || "");
    }
  }, [activeKey, cms, locale]);

  const activePage = pages.find((item) => item.key === activeKey) || pages[0];
  const isLegalPage = ["privacy", "terms"].includes(activePage?.key);

  const updatePage = (field, value) => {
    setPages((prev) => prev.map((item) => item.key === activePage.key ? { ...item, [field]: value } : item));
  };

  const save = async () => {
    const ok = locale === "nl"
      ? await updateCms("pages", pages)
      : await updateCms("websiteSettings", buildLocalizedWebsiteSettings(cms.websiteSettings, locale, "pages", pages));
    if (ok) {
      setSaved("Pagina-instellingen opgeslagen.");
      window.setTimeout(() => setSaved(""), 1600);
    }
  };

  if (!activePage) {
    return null;
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "320px minmax(0, 1fr)", gap: "24px" }}>
      <div>
        <SectionHeader title="Pages" sub="SEO, indexatie en statische pagina-inhoud" />
        <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "center", marginBottom: "18px" }}>
          <div style={{ color: "#888", fontSize: "12px", lineHeight: 1.6 }}>
            {localizationSettings.enabled
              ? "Kies of je Nederlandse of Engelse paginacontent wilt bewerken."
              : "Meertaligheid staat uit. Alleen Nederlandse paginacontent is actief."}
          </div>
          <LocaleToggle enabled={localizationSettings.enabled} locale={locale} onChange={setLocale} />
        </div>
        <Card>
          {pages.map((page) => (
            <button
              key={page.key}
              type="button"
              onClick={() => setActiveKey(page.key)}
              style={{ width: "100%", textAlign: "left", padding: "18px 20px", border: "none", borderBottom: "1px solid #f2f2f2", background: page.key === activeKey ? "#f8fbeb" : "#fff", cursor: "pointer" }}
            >
              <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase", color: "#1c1c1c", marginBottom: "4px" }}>{page.name}</div>
              <div style={{ color: "#888", fontSize: "12px" }}>{page.path}</div>
            </button>
          ))}
        </Card>
      </div>
      <div>
        <Card style={{ padding: "28px" }}>
          <div style={{ display: "grid", gap: "18px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 220px", gap: "16px" }}>
              <FormField label="Naam" value={activePage.name} onChange={(value) => updatePage("name", value)} />
              <div>
                <FieldLabel>Path</FieldLabel>
                <div style={{ ...baseInputStyle(), background: "#f7f7f7", color: "#666" }}>{activePage.path}</div>
              </div>
            </div>
            <CheckboxField label="Opnemen in index / sitemap" checked={activePage.isIndexed} onChange={(value) => updatePage("isIndexed", value)} />
            <FormField label="Meta title" value={activePage.metaTitle} onChange={(value) => updatePage("metaTitle", value)} />
            <FormField label="Meta description" value={activePage.metaDescription} onChange={(value) => updatePage("metaDescription", value)} multiline rows={3} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <FormField label="Hero title" value={activePage.heroTitle} onChange={(value) => updatePage("heroTitle", value)} />
              <FormField label="Hero subtitle" value={activePage.heroSubtitle} onChange={(value) => updatePage("heroSubtitle", value)} />
            </div>
            {isLegalPage ? (
              <Card style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
                <div style={{ display: "grid", gap: "16px" }}>
                  <div>
                    <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "12px", textTransform: "uppercase", color: "#1c1c1c", marginBottom: "8px" }}>
                      Juridisch document
                    </div>
                    <div style={{ color: "#666", fontSize: "13px", lineHeight: 1.6 }}>
                      Upload hier het officiële PDF-document voor deze juridische pagina. Op de website tonen we dit als nette documentkaart met duidelijke acties voor bekijken en downloaden.
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <FormField label="PDF knoplabel" value={activePage.pdfLabel || ""} onChange={(value) => updatePage("pdfLabel", value)} placeholder="Bekijk document" />
                    <FormField label="PDF URL" value={activePage.pdfUrl || ""} onChange={(value) => updatePage("pdfUrl", value)} placeholder="/uploads/document.pdf" />
                  </div>
                  {activePage.pdfUrl ? (
                    <div style={{ display: "grid", gap: "8px" }}>
                      <FieldLabel>Bestandsnaam</FieldLabel>
                      <div style={{ ...baseInputStyle(), background: "#f7f7f7", color: "#666" }}>
                        {activePage.pdfUrl.split("/").pop()}
                      </div>
                    </div>
                  ) : null}
                  <FileUpload label="PDF upload" value={activePage.pdfUrl || ""} onChange={(value) => updatePage("pdfUrl", value)} accept=".pdf,application/pdf" helper="PDF bestanden tot 10 MB" />
                  <CheckboxField label="Alleen download tonen, geen ingebedde preview" checked={Boolean(activePage.pdfDownloadOnly)} onChange={(value) => updatePage("pdfDownloadOnly", value)} />
                </div>
              </Card>
            ) : null}
            {["privacy", "terms"].includes(activePage.key) ? <RichTextEditor label="Pagina-inhoud" value={activePage.body || ""} onChange={(value) => updatePage("body", value)} /> : null}
          </div>
          <SaveBar saving={false} message={saved} onSave={save} />
        </Card>
      </div>
    </div>
  );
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
    customPermissions: [],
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

  const selectedRole = useMemo(
    () => roles.find((item) => item.key === form.role) || roles[0] || { key: "editor", permissions: [] },
    [roles, form.role],
  );

  const effectivePermissions = useMemo(() => {
    if ((selectedRole.permissions || []).includes("*")) {
      return ["*"];
    }
    return Array.from(new Set([...(selectedRole.permissions || []), ...(form.customPermissions || [])]));
  }, [selectedRole, form.customPermissions]);

  const selectStaff = (item) => {
    if (!item) {
      setSelectedId("new");
      setForm(blankForm);
      return;
    }

    const basePermissions = (item.role === "owner" ? [] : (roles.find((role) => role.key === item.role)?.permissions || []).filter((permission) => permission !== "*"));
    const customPermissions = (item.permissions || []).filter((permission) => permission !== "*" && !basePermissions.includes(permission));
    setSelectedId(item.id);
    setForm({
      id: item.id,
      name: item.name || "",
      email: item.email || "",
      password: "",
      role: item.role || "editor",
      isActive: item.isActive !== false,
      customPermissions,
    });
  };

  const togglePermission = (permissionKey) => {
    setForm((prev) => ({
      ...prev,
      customPermissions: prev.customPermissions.includes(permissionKey)
        ? prev.customPermissions.filter((item) => item !== permissionKey)
        : [...prev.customPermissions, permissionKey],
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
        customPermissions: form.role === "owner" ? [] : form.customPermissions,
      };
      if (selectedId === "new") {
        await api.createStaff(payload);
      } else {
        await api.updateStaff(selectedId, payload);
      }
      await loadStaff();
      setSaved(selectedId === "new" ? "Staff account aangemaakt." : "Staff account bijgewerkt.");
      window.setTimeout(() => setSaved(""), 1600);
      setForm((prev) => ({ ...prev, password: "" }));
      if (selectedId === "new") {
        setSelectedId("new");
      }
    } catch (error) {
      window.alert(error.message || "Opslaan mislukt.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div style={{ color: "#666" }}>Staff laden...</div>;
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "320px minmax(0, 1fr)", gap: "24px" }}>
      <div>
        <SectionHeader
          title="Staff"
          sub="Beheer teamaccounts, rollen en extra rechten"
          action={<PrimaryButton type="button" onClick={() => selectStaff(null)}>Nieuw account</PrimaryButton>}
        />
        <Card>
          {staff.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectStaff(item)}
              style={{ width: "100%", textAlign: "left", padding: "18px 20px", border: "none", borderBottom: "1px solid #f2f2f2", background: item.id === selectedId ? "#f8fbeb" : "#fff", cursor: "pointer" }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase", color: "#1c1c1c" }}>{item.name}</div>
                <div style={{ fontSize: "10px", color: item.isActive ? "#10b981" : "#999", textTransform: "uppercase", fontFamily: "Arial Black, Arial, sans-serif" }}>
                  {item.isActive ? "Actief" : "Inactief"}
                </div>
              </div>
              <div style={{ color: "#888", fontSize: "12px", marginTop: "4px" }}>{item.email}</div>
              <div style={{ color: "#666", fontSize: "11px", marginTop: "8px", textTransform: "capitalize" }}>{item.role}</div>
            </button>
          ))}
        </Card>
      </div>
      <div>
        <Card style={{ padding: "28px" }}>
          <div style={{ display: "grid", gap: "18px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <FormField label="Naam" value={form.name} onChange={(value) => setForm((prev) => ({ ...prev, name: value }))} />
              <FormField label="E-mail" value={form.email} onChange={(value) => setForm((prev) => ({ ...prev, email: value }))} type="email" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 220px", gap: "16px" }}>
              <FormField label={selectedId === "new" ? "Wachtwoord" : "Nieuw wachtwoord (optioneel)"} value={form.password} onChange={(value) => setForm((prev) => ({ ...prev, password: value }))} type="password" />
              <SelectField
                label="Rol"
                value={form.role}
                onChange={(value) => setForm((prev) => ({ ...prev, role: value, customPermissions: [] }))}
                options={roles.map((role) => ({ value: role.key, label: role.label }))}
              />
            </div>
            <CheckboxField label="Account actief" checked={form.isActive} onChange={(value) => setForm((prev) => ({ ...prev, isActive: value }))} />

            <Card style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase", color: "#1c1c1c", marginBottom: "8px" }}>Rolbeschrijving</div>
              <div style={{ color: "#666", fontSize: "13px", lineHeight: 1.7 }}>{selectedRole.description || "Geen beschrijving beschikbaar."}</div>
            </Card>

            <Card style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase", color: "#1c1c1c", marginBottom: "16px" }}>Extra permissies</div>
              {form.role === "owner" ? (
                <div style={{ color: "#666", fontSize: "13px" }}>Owner heeft altijd volledige toegang.</div>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
                  {permissions.map((permission) => {
                    const inherited = (selectedRole.permissions || []).includes(permission.key);
                    return (
                      <label key={permission.key} style={{ border: "1px solid #e8e8e8", borderRadius: "8px", padding: "12px 14px", background: inherited ? "#f2f7df" : "#fff", cursor: inherited ? "default" : "pointer", opacity: inherited ? 0.9 : 1 }}>
                        <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                          <input type="checkbox" checked={inherited || form.customPermissions.includes(permission.key)} disabled={inherited} onChange={() => togglePermission(permission.key)} />
                          <div>
                            <div style={{ fontSize: "13px", color: "#1c1c1c", fontWeight: 600 }}>{permission.label}</div>
                            <div style={{ fontSize: "11px", color: "#888", marginTop: "4px" }}>{permission.key}{inherited ? " • via rol" : ""}</div>
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              )}
            </Card>

            <Card style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase", color: "#1c1c1c", marginBottom: "10px" }}>Effectieve toegang</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {effectivePermissions.includes("*") ? (
                  <span style={{ padding: "6px 10px", borderRadius: "999px", background: "#1c1c1c", color: "#fff", fontSize: "11px", textTransform: "uppercase", fontFamily: "Arial Black, Arial, sans-serif" }}>Volledige toegang</span>
                ) : effectivePermissions.map((item) => (
                  <span key={item} style={{ padding: "6px 10px", borderRadius: "999px", background: "#fff", color: "#555", fontSize: "11px", border: "1px solid #e6e6e6" }}>{item}</span>
                ))}
              </div>
            </Card>
          </div>
          <SaveBar saving={saving} message={saved} onSave={save} saveLabel={selectedId === "new" ? "Staff aanmaken" : "Wijzigingen opslaan"} />
        </Card>
      </div>
    </div>
  );
}

function SettingsPage() {
  const { cms, updateCms } = useCms();
  const [tab, setTab] = useState("general");
  const [site, setSite] = useState(cms.site || {});
  const [websiteSettings, setWebsiteSettings] = useState(mergeWebsiteSettings(cms.websiteSettings || {}));
  const [emailSettings, setEmailSettings] = useState({ host: "", port: 587, secure: false, user: "", pass: "", hasPassword: false, from: "", replyTo: "", templates: [], mailConfigured: false });
  const [testEmail, setTestEmail] = useState("");
  const [saved, setSaved] = useState("");
  const [emailBusy, setEmailBusy] = useState(false);

  useEffect(() => {
    setSite(cms.site || {});
    setWebsiteSettings(mergeWebsiteSettings(cms.websiteSettings || {}));
  }, [cms]);

  useEffect(() => {
    api.getEmailSettings()
      .then((data) => setEmailSettings(data))
      .catch(() => {});
  }, []);

  const setField = (key) => (value) => setSite((prev) => ({ ...prev, [key]: value }));
  const setEmailField = (key) => (value) => setEmailSettings((prev) => ({ ...prev, [key]: value }));
  const setThemeField = (key) => (value) => setWebsiteSettings((prev) => ({ ...prev, theme: { ...DEFAULT_THEME_SETTINGS, ...(prev.theme || {}), [key]: value } }));

  const saveGeneral = async () => {
    const ok = await updateCms("site", site);
    if (ok) {
      setSaved("Algemene instellingen opgeslagen.");
      window.setTimeout(() => setSaved(""), 1600);
    }
  };

  const saveWebsite = async () => {
    const ok = await updateCms("websiteSettings", websiteSettings);
    if (ok) {
      setSaved("Website-instellingen opgeslagen.");
      window.setTimeout(() => setSaved(""), 1600);
    }
  };

  const resetThemeDefaults = () => {
    setWebsiteSettings((prev) => ({
      ...prev,
      theme: { ...DEFAULT_THEME_SETTINGS },
    }));
    setSaved("Thema hersteld naar standaard. Klik nog op opslaan om dit te bewaren.");
    window.setTimeout(() => setSaved(""), 2200);
  };

  const saveEmail = async () => {
    try {
      setEmailBusy(true);
      const updated = await api.updateEmailSettings(emailSettings);
      setEmailSettings((prev) => ({ ...prev, ...updated, pass: "" }));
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

  const tabs = [
    { id: "general", label: "General" },
    { id: "website", label: "Website" },
    { id: "theme", label: "Theme" },
    { id: "email", label: "Email" },
  ];

  return (
    <div>
      <SectionHeader title="Settings" sub="Website, robots.txt, SMTP en e-mailtemplates" />
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}>
        {tabs.map((item) => (
          <button key={item.id} type="button" onClick={() => setTab(item.id)} style={{ padding: "10px 18px", border: "none", borderRadius: "999px", cursor: "pointer", background: tab === item.id ? "#1c1c1c" : "#fff", color: tab === item.id ? "#fff" : "#666", fontFamily: "Arial Black, Arial, sans-serif", fontSize: "11px", textTransform: "uppercase" }}>
            {item.label}
          </button>
        ))}
      </div>

      <Card style={{ padding: "28px", width: "100%" }}>
        {tab === "general" ? (
          <div style={{ display: "grid", gap: "18px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <FormField label="Bedrijfsnaam" value={site.naam} onChange={setField("naam")} />
              <FormField label="Tagline" value={site.tagline} onChange={setField("tagline")} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <FormField label="Telefoon" value={site.tel} onChange={setField("tel")} />
              <FormField label="E-mail" value={site.email} onChange={setField("email")} />
            </div>
            <FormField label="Adres" value={site.adres} onChange={setField("adres")} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "16px" }}>
              <FormField label="KVK" value={site.kvk} onChange={setField("kvk")} />
              <FormField label="BTW" value={site.btw} onChange={setField("btw")} />
              <FormField label="Website" value={site.website} onChange={setField("website")} />
              <FormField label="LinkedIn" value={site.linkedin} onChange={setField("linkedin")} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <FormField label="Instagram" value={site.instagram} onChange={setField("instagram")} />
              <FormField label="Facebook" value={site.facebook} onChange={setField("facebook")} />
            </div>
            <Card style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ display: "grid", gap: "16px" }}>
                <FormField label="Globale meta title" value={site.metaTitle} onChange={setField("metaTitle")} />
                <FormField label="Globale meta description" value={site.metaDesc} onChange={setField("metaDesc")} multiline rows={4} />
              </div>
            </Card>
            <SaveBar saving={false} message={saved} onSave={saveGeneral} />
          </div>
        ) : null}

        {tab === "website" ? (
          <div style={{ display: "grid", gap: "18px" }}>
            <Card style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ display: "grid", gap: "16px" }}>
                <div style={{ fontFamily: "var(--fw-dashboard-heading-font)", fontWeight: 900, fontSize: "12px", textTransform: "uppercase", color: "#1c1c1c" }}>Branding</div>
                <div style={{ color: "#666", fontSize: "13px", lineHeight: 1.6 }}>
                  Upload hier het hoofdlogo voor de publieke website. Als dit veld leeg blijft, gebruikt de site automatisch het standaard FerroWorks-woordmerk.
                </div>
                <ImageUpload label="Website logo" value={websiteSettings.logoImage || ""} onChange={(value) => setWebsiteSettings((prev) => ({ ...prev, logoImage: value }))} accept="image/*" />
                <div style={{ color: "#666", fontSize: "13px", lineHeight: 1.6, marginTop: "8px" }}>
                  Upload hier het favicon (browser tab-icoon). Aanbevolen formaat: vierkant, minimaal 32x32 pixels. Ondersteunt PNG, SVG en ICO.
                </div>
                <ImageUpload
                  label="Favicon"
                  value={websiteSettings.faviconImage || ""}
                  onChange={(value) => setWebsiteSettings((prev) => ({ ...prev, faviconImage: value }))}
                  accept="image/png,image/svg+xml,image/x-icon,image/vnd.microsoft.icon,.ico"
                  helper="PNG, SVG, ICO"
                />
              </div>
            </Card>
            <FormField label="Default OG image URL" value={websiteSettings.defaultOgImage || ""} onChange={(value) => setWebsiteSettings((prev) => ({ ...prev, defaultOgImage: value }))} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <FormField label="Google Analytics ID" value={websiteSettings.googleAnalyticsId || ""} onChange={(value) => setWebsiteSettings((prev) => ({ ...prev, googleAnalyticsId: value }))} placeholder="G-XXXXXXXXXX" />
              <FormField label="Google Tag Manager ID" value={websiteSettings.googleTagManagerId || ""} onChange={(value) => setWebsiteSettings((prev) => ({ ...prev, googleTagManagerId: value }))} placeholder="GTM-XXXXXXX" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <FormField label="Meta Pixel ID" value={websiteSettings.metaPixelId || ""} onChange={(value) => setWebsiteSettings((prev) => ({ ...prev, metaPixelId: value }))} placeholder="123456789012345" />
              <FormField label="LinkedIn Insight Tag ID" value={websiteSettings.linkedInInsightTagId || ""} onChange={(value) => setWebsiteSettings((prev) => ({ ...prev, linkedInInsightTagId: value }))} placeholder="1234567" />
            </div>
            <Card style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "12px", textTransform: "uppercase", color: "#1c1c1c", marginBottom: "16px" }}>Tracking status</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "12px" }}>
                {[
                  { label: "GA4", active: Boolean(websiteSettings.googleAnalyticsId), value: websiteSettings.googleAnalyticsId || "Niet ingesteld" },
                  { label: "GTM", active: Boolean(websiteSettings.googleTagManagerId), value: websiteSettings.googleTagManagerId || "Niet ingesteld" },
                  { label: "Meta Pixel", active: Boolean(websiteSettings.metaPixelId), value: websiteSettings.metaPixelId || "Niet ingesteld" },
                  { label: "LinkedIn", active: Boolean(websiteSettings.linkedInInsightTagId), value: websiteSettings.linkedInInsightTagId || "Niet ingesteld" },
                ].map((item) => (
                  <div key={item.label} style={{ padding: "14px", background: "#fff", border: "1px solid #eee", borderRadius: "8px" }}>
                    <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "11px", textTransform: "uppercase", color: item.active ? "#10b981" : "#999", marginBottom: "8px" }}>{item.label}</div>
                    <div style={{ fontSize: "12px", color: "#555", wordBreak: "break-word" }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </Card>
            <Card style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ fontFamily: "var(--fw-dashboard-heading-font)", fontWeight: 900, fontSize: "12px", textTransform: "uppercase", color: "#1c1c1c", marginBottom: "12px" }}>Localization & internationalization</div>
              <div style={{ display: "grid", gap: "14px" }}>
                <CheckboxField
                  label="Meertalige website inschakelen (NL + EN)"
                  checked={websiteSettings.localization?.enabled}
                  onChange={(value) => setWebsiteSettings((prev) => ({ ...prev, localization: { ...getLocalizationSettings(prev), enabled: value } }))}
                />
                <div style={{ color: "#666", fontSize: "13px", lineHeight: 1.6 }}>
                  Handig als je deze website verkoopt: laat meertaligheid uit voor enkelvoudige sites, of zet het aan om aparte Nederlandse en Engelse content te beheren in de contentpagina's.
                </div>
                <div style={{ fontSize: "12px", color: "#888" }}>
                  Beschikbare locales: {(websiteSettings.localization?.locales || ["nl", "en"]).map((item) => item.toUpperCase()).join(", ")}
                </div>
              </div>
            </Card>
            <FormField label="robots.txt configuratie" value={websiteSettings.robotsText || ""} onChange={(value) => setWebsiteSettings((prev) => ({ ...prev, robotsText: value }))} multiline rows={8} />
            <FormField label="Extra head HTML" value={websiteSettings.extraHeadHtml || ""} onChange={(value) => setWebsiteSettings((prev) => ({ ...prev, extraHeadHtml: value }))} multiline rows={8} />
            <SaveBar saving={false} message={saved} onSave={saveWebsite} />
          </div>
        ) : null}

        {tab === "theme" ? (
          <div style={{ display: "grid", gap: "18px" }}>
            <Card style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap", marginBottom: "16px" }}>
                <div style={{ fontFamily: "var(--fw-dashboard-heading-font)", fontWeight: 900, fontSize: "12px", textTransform: "uppercase", color: "#1c1c1c" }}>Theme settings</div>
                <SecondaryButton type="button" onClick={resetThemeDefaults} style={{ padding: "9px 14px" }}>Reset to default</SecondaryButton>
              </div>
              <div style={{ color: "#666", fontSize: "13px", lineHeight: 1.6, marginBottom: "16px" }}>
                Kies aparte fonts en kleuren voor het dashboard en de website. Reset zet alleen deze themavelden terug naar het standaard FerroWorks-thema.
              </div>
              <div style={{ display: "grid", gap: "18px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <SelectField
                    label="Dashboard font"
                    value={websiteSettings.theme?.dashboardFont || DEFAULT_THEME_SETTINGS.dashboardFont}
                    onChange={setThemeField("dashboardFont")}
                    options={FONT_OPTIONS.map((font) => ({ value: font.value, label: font.label }))}
                  />
                  <SelectField
                    label="Website font"
                    value={websiteSettings.theme?.websiteFont || DEFAULT_THEME_SETTINGS.websiteFont}
                    onChange={setThemeField("websiteFont")}
                    options={FONT_OPTIONS.map((font) => ({ value: font.value, label: font.label }))}
                  />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "16px" }}>
                  <FormField label="Dashboard primary" value={websiteSettings.theme?.dashboardPrimaryColor || ""} onChange={setThemeField("dashboardPrimaryColor")} type="color" />
                  <FormField label="Dashboard secondary" value={websiteSettings.theme?.dashboardSecondaryColor || ""} onChange={setThemeField("dashboardSecondaryColor")} type="color" />
                  <FormField label="Website primary" value={websiteSettings.theme?.websitePrimaryColor || ""} onChange={setThemeField("websitePrimaryColor")} type="color" />
                  <FormField label="Website secondary" value={websiteSettings.theme?.websiteSecondaryColor || ""} onChange={setThemeField("websiteSecondaryColor")} type="color" />
                </div>
              </div>
            </Card>
            <SaveBar saving={false} message={saved} onSave={saveWebsite} />
          </div>
        ) : null}

        {tab === "email" ? (
          <div style={{ display: "grid", gap: "18px" }}>
            <Card style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
                <div>
                  <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase", color: emailSettings.mailConfigured ? "#10b981" : "#999" }}>
                    {emailSettings.mailConfigured ? "SMTP actief" : "SMTP nog niet actief"}
                  </div>
                  <div style={{ color: "#666", fontSize: "13px", marginTop: "6px" }}>
                    {emailSettings.mailConfigured ? "Configuratie lijkt compleet." : "Sla eerst host, poort, afzender en credentials op."}
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "10px", minWidth: 0, flex: "1 1 360px" }}>
                  <FormField label="Test e-mail naar" value={testEmail} onChange={setTestEmail} type="email" placeholder="naam@bedrijf.nl" />
                  <PrimaryButton type="button" onClick={sendTest} disabled={emailBusy || !testEmail} style={{ alignSelf: "end", opacity: emailBusy || !testEmail ? 0.65 : 1 }}>
                    {emailBusy ? "Bezig..." : "Test mail"}
                  </PrimaryButton>
                </div>
              </div>
            </Card>
            <div style={{ display: "grid", gridTemplateColumns: "1.2fr 120px 120px", gap: "16px" }}>
              <FormField label="SMTP host" value={emailSettings.host || ""} onChange={setEmailField("host")} />
              <FormField label="Port" value={String(emailSettings.port || 587)} onChange={(value) => setEmailField("port")(Number(value))} />
              <CheckboxField label="Secure" checked={emailSettings.secure} onChange={setEmailField("secure")} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <FormField label="SMTP user" value={emailSettings.user || ""} onChange={setEmailField("user")} />
              <FormField label={emailSettings.hasPassword ? "SMTP password (laat leeg om te behouden)" : "SMTP password"} value={emailSettings.pass || ""} onChange={setEmailField("pass")} type="password" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <FormField label="From e-mail" value={emailSettings.from || ""} onChange={setEmailField("from")} />
              <FormField label="Default reply-to" value={emailSettings.replyTo || ""} onChange={setEmailField("replyTo")} />
            </div>
            <Card style={{ padding: "18px", background: "#fafafa", boxShadow: "none" }}>
              <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "12px", textTransform: "uppercase", color: "#1c1c1c", marginBottom: "16px" }}>Templates</div>
              <div style={{ display: "grid", gap: "18px" }}>
                {(emailSettings.templates || []).map((template, index) => (
                  <Card key={template.id || index} style={{ padding: "18px", background: "#fff", boxShadow: "none", border: "1px solid #eee" }}>
                    <div style={{ display: "grid", gap: "14px" }}>
                      <FormField label="Template naam" value={template.name} onChange={(value) => setEmailSettings((prev) => ({ ...prev, templates: prev.templates.map((item, i) => i === index ? { ...item, name: value } : item) }))} />
                      <FormField label="Onderwerp" value={template.subject} onChange={(value) => setEmailSettings((prev) => ({ ...prev, templates: prev.templates.map((item, i) => i === index ? { ...item, subject: value } : item) }))} />
                      <FormField label="Bericht" value={template.body} onChange={(value) => setEmailSettings((prev) => ({ ...prev, templates: prev.templates.map((item, i) => i === index ? { ...item, body: value } : item) }))} multiline rows={6} />
                      <RichTextEditor label="HTML design template" value={template.htmlBody || ""} onChange={(value) => setEmailSettings((prev) => ({ ...prev, templates: prev.templates.map((item, i) => i === index ? { ...item, htmlBody: value } : item) }))} placeholder="Ontwerp hier de HTML-versie van deze e-mail..." />
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
            <SaveBar saving={emailBusy} message={saved} onSave={saveEmail} />
          </div>
        ) : null}
      </Card>
    </div>
  );
}

export default function AdminPage() {
  return (
    <Routes>
      <Route element={<AdminShell />}>
        <Route index element={<DefaultAdminRedirect />} />
        <Route path="dashboard" element={<PermissionRoute permission="dashboard.view"><DashboardPage /></PermissionRoute>} />
        <Route path="projecten" element={<PermissionRoute permission="collections.blog"><BlogListPage type="projects" /></PermissionRoute>} />
        <Route path="projecten/new" element={<PermissionRoute permission="collections.blog"><BlogFormPage type="projects" /></PermissionRoute>} />
        <Route path="projecten/:slug/edit" element={<PermissionRoute permission="collections.blog"><BlogFormPage type="projects" /></PermissionRoute>} />
        <Route path="blog" element={<PermissionRoute permission="collections.blog"><BlogListPage /></PermissionRoute>} />
        <Route path="blog/new" element={<PermissionRoute permission="collections.blog"><BlogFormPage /></PermissionRoute>} />
        <Route path="blog/:slug/edit" element={<PermissionRoute permission="collections.blog"><BlogFormPage /></PermissionRoute>} />
        <Route path="diensten" element={<PermissionRoute permission="collections.services"><ServiceListPage /></PermissionRoute>} />
        <Route path="diensten/new" element={<PermissionRoute permission="collections.services"><ServiceFormPage /></PermissionRoute>} />
        <Route path="diensten/:slug/edit" element={<PermissionRoute permission="collections.services"><ServiceFormPage /></PermissionRoute>} />
        <Route path="sectoren" element={<PermissionRoute permission="collections.sectors"><SectorListPage /></PermissionRoute>} />
        <Route path="sectoren/new" element={<PermissionRoute permission="collections.sectors"><SectorFormPage /></PermissionRoute>} />
        <Route path="sectoren/:slug/edit" element={<PermissionRoute permission="collections.sectors"><SectorFormPage /></PermissionRoute>} />
        <Route path="leads" element={<PermissionRoute permission="leads.view"><LeadsPage /></PermissionRoute>} />
        <Route path="homepage" element={<PermissionRoute permission="content.homepage"><HomepageEditorPage /></PermissionRoute>} />
        <Route path="over-ons" element={<PermissionRoute permission="content.about"><AboutPage /></PermissionRoute>} />
        <Route path="pages" element={<PermissionRoute permission="content.pages"><PagesPage /></PermissionRoute>} />
        <Route path="seo" element={<PermissionRoute permission="settings.manage"><SeoToolsPage /></PermissionRoute>} />
        <Route path="staff" element={<PermissionRoute permission="staff.manage"><StaffPage /></PermissionRoute>} />
        <Route path="instellingen" element={<PermissionRoute permission="settings.manage"><SettingsPage /></PermissionRoute>} />
        <Route path="*" element={<DefaultAdminRedirect />} />
      </Route>
    </Routes>
  );
}
