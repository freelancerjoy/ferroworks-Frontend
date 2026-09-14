import RichTextContent, { stripHtml } from "../components/RichTextContent";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useCms } from "../cms/CmsContext";
import { resolveMediaUrl } from "../utils/media";
import heroBg from "../assets/hero-background.jpeg";
import imgAbout1 from "../assets/about/about-us1.jpeg";
import imgAbout2 from "../assets/about/about-us2.jpeg";
import imgAbout3 from "../assets/about/about-us3.jpeg";
import imgOver1 from "../assets/over-ons1.png";

const FALLBACK_IMAGES = [imgAbout1, imgAbout2, imgAbout3, imgOver1];

function splitBullets(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return String(value)
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function sectorSlug(sector, index = 0) {
  return String(sector.id || sector.slug || sector.naam || sector.title || `sector-${index + 1}`)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function SectorenPage() {
  const { localizePath } = useLanguage();
  const { cms } = useCms();
  const rawSectoren = cms.sectoren && cms.sectoren.length > 0 ? cms.sectoren : [];

  const sectorPage = (cms.pages || []).find((p) => p.key === "sectors" || p.path === "/sectoren") || {};
  const heroImage = resolveMediaUrl(
    sectorPage.heroImage ||
    cms.sectorenHeroImage ||
    heroBg
  );
  const heroTitle = sectorPage.heroTitle || "STAAL, RVS & ALU IN ELKE SECTOR";
  const heroSubtitle = sectorPage.heroSubtitle || "FerroWorks levert maatwerk metaaloplossingen voor bouw, industrie, architectuur en maritieme toepassingen. Altijd vakkundig, altijd op maat.";

  return (
    <div style={{ background: "#FFFFFF", minHeight: "100vh" }}>
      <style>{`
        .sectoren-item-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 48px;
          align-items: start;
          padding-bottom: 56px;
          border-bottom: 1px solid #EEEEEE;
        }
        .sectoren-item-grid:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        .sectoren-img-box {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 280px;
          background: #0B131E;
          border-radius: 4px;
          overflow: hidden;
        }
        .sectoren-img-box img {
          width: 100%;
          height: 100%;
          min-height: 280px;
          object-fit: cover;
          display: block;
        }
        @media (max-width: 860px) {
          .sectoren-item-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
            padding-bottom: 44px !important;
          }
          .sectoren-img-box {
            height: 220px !important;
            min-height: 220px !important;
          }
          .sectoren-img-box img {
            height: 220px !important;
            min-height: 220px !important;
          }
          .sectoren-links {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 12px !important;
          }
        }
      `}</style>

      {/* Hero */}
      <section
        style={{
          position: "relative",
          width: "100%",
          minHeight: "360px",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          backgroundColor: "#0B131E",
          paddingTop: "90px",
          paddingBottom: "70px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center right",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, rgba(11,19,30,0.96) 0%, rgba(11,19,30,0.90) 45%, rgba(11,19,30,0.65) 80%, rgba(11,19,30,0.3) 100%)",
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8">
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px", color: "#888", fontSize: "12px", fontFamily: "Arial, sans-serif", textTransform: "uppercase" }}>
            <Link to={localizePath("/")} style={{ color: "#E31B23", textDecoration: "none", fontWeight: 700 }}>Home</Link>
            <span style={{ color: "#777" }}>&gt;</span>
            <span style={{ color: "#CCC" }}>Sectoren</span>
          </div>
          <h1 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "clamp(30px, 4.5vw, 54px)", lineHeight: 1.05, color: "#fff", textTransform: "uppercase", margin: "0 0 16px 0", letterSpacing: "-0.5px" }}>
            {sectorPage.heroTitle ? heroTitle : <>STAAL, RVS &amp; ALU <span style={{ color: "#E31B23" }}>IN ELKE SECTOR</span></>}
          </h1>
          <p style={{ color: "#ddd", fontSize: "15px", maxWidth: "620px", lineHeight: 1.6, margin: 0 }}>
            {heroSubtitle}
          </p>
        </div>
      </section>

      {/* Main Sectors List */}
      <section style={{ padding: "80px 0 90px 0", background: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8" style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
          {rawSectoren.map((sector, idx) => {
            const slug = sectorSlug(sector, idx);
            const bullets = splitBullets(sector.items);
            const imageSrc = sector.image || FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];

            return (
              <div key={slug} className="sectoren-item-grid">
                {/* Visual */}
                <div className="sectoren-img-box">
                  <img
                    src={imageSrc}
                    alt={sector.naam || sector.title}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "14px",
                      left: "14px",
                      background: "#E31B23",
                      color: "#FFFFFF",
                      fontFamily: "Arial Black, Arial, sans-serif",
                      padding: "4px 8px",
                      fontSize: "11px",
                      borderRadius: "2px",
                      fontWeight: 900,
                    }}
                  >
                    {sector.nr || `0${idx + 1}`}
                  </div>
                </div>

                {/* Content */}
                <div>
                  <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "8px" }}>
                    Sector {sector.nr || `0${idx + 1}`}
                  </div>
                  <h2 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "clamp(20px, 2.5vw, 28px)", color: "#111111", textTransform: "uppercase", margin: "0 0 10px 0", letterSpacing: "-0.5px" }}>
                    {sector.naam || sector.title}
                  </h2>
                  <p style={{ color: "#555555", fontSize: "14px", lineHeight: 1.6, marginBottom: "20px" }}>
                    {sector.tagline || sector.desc || stripHtml(sector.omschrijving)}
                  </p>

                  {bullets.length > 0 && (
                    <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px 0", display: "flex", flexDirection: "column", gap: "8px" }}>
                      {bullets.map((b, bIdx) => (
                        <li key={bIdx} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "#444444" }}>
                          <span style={{ color: "#E31B23", fontWeight: "bold" }}>✓</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="sectoren-links" style={{ display: "flex", gap: "20px", alignItems: "center", fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase" }}>
                    <Link
                      to={localizePath("/contact")}
                      style={{ color: "#E31B23", textDecoration: "none", borderBottom: "2px solid #E31B23", paddingBottom: "2px" }}
                    >
                      Bespreek project &rarr;
                    </Link>
                    <Link
                      to={localizePath("/diensten")}
                      style={{ color: "#888888", textDecoration: "none" }}
                    >
                      Alle diensten
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cross-link CTA Banner */}
      <section style={{ background: "#0B131E", padding: "70px 0", color: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8 text-center">
          <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "12px" }}>
            Klaar om te starten?
          </div>
          <h2 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "clamp(22px, 3vw, 34px)", textTransform: "uppercase", margin: "0 0 24px 0" }}>
            VRAAG VRIJBLIJVEND EEN OFFERTE AAN
          </h2>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              to={localizePath("/contact")}
              style={{ padding: "14px 32px", fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px", borderRadius: "40px", background: "#E31B23", color: "#FFFFFF", textDecoration: "none", display: "inline-block" }}
            >
              NEEM CONTACT OP
            </Link>
            <a
              href="tel:+31620875037"
              style={{ padding: "14px 28px", fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px", borderRadius: "40px", background: "transparent", color: "#FFFFFF", border: "1.5px solid rgba(255,255,255,0.4)", textDecoration: "none", display: "inline-block" }}
            >
              BEL ONS DIRECT
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SectorenPage;
