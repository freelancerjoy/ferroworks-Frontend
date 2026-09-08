import { useState } from "react";
import { Link } from "react-router-dom";
import { useCms } from "../cms/CmsContext";
import BrandLogo from "./BrandLogo";
import { useLanguage } from "../i18n/LanguageContext";
import { getActiveLocales, isLocalizationEnabled } from "../i18n/content-localization.js";

const navLinks = [
  { key: "overOns", to: "/over-ons" },
  { key: "diensten", to: "/diensten" },
  { key: "sectoren", to: "/sectoren" },
  { key: "projecten", to: "/projecten" },
  { key: "blog", to: "/blog" },
  { key: "contact", to: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, language, setLanguage, supportedLanguages, localizePath } = useLanguage();
  const { cms } = useCms();
  const phone = cms.site?.tel || "+31 (6) 20 87 50 37";
  const localizationEnabled = isLocalizationEnabled(cms.websiteSettings || {});
  const visibleLanguages = supportedLanguages.filter((item) => getActiveLocales(cms.websiteSettings || {}).includes(item.code));

  return (
    <nav
      style={{
        width: "100%",
        backgroundColor: "#090909",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        position: "sticky",
        top: 0,
        zIndex: 100,
        transition: "all 0.3s ease"
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between" style={{ height: "76px" }}>
        <Link to={localizePath("/")} className="shrink-0 no-underline flex items-center">
          <BrandLogo variant="header" />
        </Link>

        <ul className="hidden lg:flex items-center gap-7 xl:gap-9 list-none flex-1 justify-center m-0 p-0">
          {navLinks.map((item) => (
            <li key={item.key}>
              <Link
                to={localizePath(item.to)}
                className="site-heading text-[15.5px] font-bold tracking-[0.02em] no-underline transition-colors duration-200 whitespace-nowrap"
                style={{ color: "#FFFFFF", textTransform: "uppercase", fontSize: "14.5px" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#E31B23")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#FFFFFF")}
              >
                {t(`nav.${item.key}`, item.key)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-5 xl:gap-6 shrink-0">
          <a
            href={`tel:${phone.replace(/[\s()]/g, "")}`}
            className="text-[14.5px] font-semibold no-underline transition-colors duration-200 whitespace-nowrap"
            style={{ color: "#E0E0E0" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#E31B23")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#E0E0E0")}
          >
            {phone}
          </a>

          {localizationEnabled ? (
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "2px",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                borderRadius: "999px",
                padding: "2px",
                background: "rgba(255, 255, 255, 0.05)",
              }}
              aria-label={t("nav.languageLabel", "Language")}
            >
              {visibleLanguages.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLanguage(item.code)}
                  style={{
                    minWidth: "32px",
                    border: "none",
                    borderRadius: "999px",
                    background: language === item.code ? "#E31B23" : "transparent",
                    color: "#FFFFFF",
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.4px",
                    padding: "4px 8px",
                    cursor: "pointer",
                    textTransform: "uppercase",
                    lineHeight: 1,
                  }}
                >
                  {item.shortLabel || item.code}
                </button>
              ))}
            </div>
          ) : null}

          <Link
            to={localizePath("/contact")}
            className="site-heading no-underline text-white text-[13px] font-bold tracking-wider px-6 py-2.5 rounded-full whitespace-nowrap transition-all duration-200"
            style={{
              background: "#E31B23",
              color: "#FFFFFF",
              boxShadow: "0 4px 14px rgba(227, 27, 35, 0.35)",
              textTransform: "uppercase",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(0.92)")}
            onMouseLeave={(e) => (e.currentTarget.style.filter = "none")}
          >
            {t("nav.cta", "CONTACT US")}
          </Link>
        </div>

        <button
          className="site-menu-button lg:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-10 bg-transparent border-none cursor-pointer p-0"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={t("nav.menuToggle", "Toggle menu")}
        >
          <span className="block w-6 h-0.5 bg-white transition-all duration-300" style={{ transform: menuOpen ? "rotate(45deg) translateY(8px)" : "none" }} />
          <span className="block w-6 h-0.5 bg-white transition-all duration-300" style={{ opacity: menuOpen ? 0 : 1 }} />
          <span className="block w-6 h-0.5 bg-white transition-all duration-300" style={{ transform: menuOpen ? "rotate(-45deg) translateY(-8px)" : "none" }} />
        </button>
      </div>

      {menuOpen && (
        <div
          className="lg:hidden px-6 py-5 flex flex-col gap-4"
          style={{
            backgroundColor: "#090909",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          {navLinks.map((item) => (
            <Link
              key={item.key}
              to={localizePath(item.to)}
              className="text-[16px] font-bold no-underline py-2.5 border-b border-gray-800"
              style={{ color: "#FFFFFF", textTransform: "uppercase" }}
              onClick={() => setMenuOpen(false)}
            >
              {t(`nav.${item.key}`, item.key)}
            </Link>
          ))}
          {localizationEnabled ? (
            <div style={{ display: "flex", gap: "8px", paddingTop: "4px" }}>
              {visibleLanguages.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    setLanguage(item.code);
                    setMenuOpen(false);
                  }}
                  style={{
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    borderRadius: "999px",
                    background: language === item.code ? "#E31B23" : "transparent",
                    color: "#FFFFFF",
                    fontSize: "11px",
                    fontWeight: 800,
                    letterSpacing: "0.6px",
                    padding: "8px 12px",
                    textTransform: "uppercase",
                  }}
                >
                  {item.shortLabel || item.code}
                </button>
              ))}
            </div>
          ) : null}
          <a href={`tel:${phone.replace(/[\s()]/g, "")}`} className="text-[15px] font-medium no-underline py-2" style={{ color: "#CCCCCC" }}>
            {phone}
          </a>
          <Link
            to={localizePath("/contact")}
            className="site-heading no-underline text-[13px] font-bold tracking-wider px-6 py-3 rounded-full text-center"
            style={{ background: "#E31B23", color: "#FFFFFF", textTransform: "uppercase" }}
            onClick={() => setMenuOpen(false)}
          >
            {t("nav.cta", "CONTACT US")}
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
