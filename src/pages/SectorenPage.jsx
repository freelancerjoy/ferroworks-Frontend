import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useCms } from "../cms/CmsContext";
import heroBg from "../assets/hero-background.jpeg";
import imgAbout1 from "../assets/about/about-us1.jpeg";
import imgAbout2 from "../assets/about/about-us2.jpeg";
import imgAbout3 from "../assets/about/about-us3.jpeg";
import imgOver1 from "../assets/over-ons1.png";
import imgOver2 from "../assets/over-ons2.png";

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
          paddingBottom: "70px"
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${imgOver2 || heroBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center right",
            backgroundRepeat: "no-repeat"
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, rgba(11,19,30,0.96) 0%, rgba(11,19,30,0.90) 45%, rgba(11,19,30,0.65) 80%, rgba(11,19,30,0.3) 100%)"
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8">
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px", color: "#888", fontSize: "12px", fontFamily: "Arial, sans-serif", textTransform: "uppercase" }}>
            <Link to={localizePath("/")} style={{ color: "#E31B23", textDecoration: "none", fontWeight: 700 }}>Home</Link>
            <span style={{ color: "#777" }}>&gt;</span>
            <span style={{ color: "#CCC" }}>Sectoren</span>
          </div>
          <h1 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "clamp(30px, 4.5vw, 54px)", lineHeight: 1.05, color: "#fff", textTransform: "uppercase", margin: "0 0 16px 0", letterSpacing: "-0.5px" }}>
            STAAL, RVS &amp; ALU IN ELKE SECTOR
          </h1>
          <p style={{ color: "#ddd", fontSize: "15px", maxWidth: "620px", lineHeight: 1.6, margin: 0 }}>
            FerroWorks levert maatwerk metaaloplossingen voor bouw, industrie, architectuur en maritieme toepassingen in Boskoop en de wijde regio. Altijd vakkundig, altijd op maat.
          </p>
        </div>
      </section>

      {/* Nav Pills */}
      <div style={{ background: "#FFFFFF", borderBottom: "1px solid #EEEEEE", padding: "16px 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8" style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap", fontSize: "12.5px", fontFamily: "Arial Black, Arial, sans-serif" }}>
          {rawSectoren.map((s, i) => (
            <a
              key={i}
              href={`#sector-${sectorSlug(s, i)}`}
              style={{
                border: "1px solid #EAEAEA",
                padding: "8px 18px",
                borderRadius: "30px",
                textDecoration: "none",
                color: "#111111",
                background: "#F5F5F5",
                transition: "all 0.2s ease"
              }}
            >
              {s.naam || s.title}
            </a>
          ))}
        </div>
      </div>

      {/* Sectoren List */}
      <section style={{ padding: "70px 0", background: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8" style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
          {rawSectoren.map((sec, idx) => {
            const bullets = splitBullets(sec.items || sec.bullets);
            const slug = sectorSlug(sec, idx);
            const imageSrc = sec.image || FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];
            const title = sec.naam || sec.title;

            return (
              <div
                key={idx}
                id={`sector-${slug}`}
                className="sectoren-item-grid"
              >
                {/* Visual */}
                <div className="sectoren-img-box">
                  <img
                    src={imageSrc}
                    alt={title}
                  />
                </div>

                {/* Content */}
                <div>
                  <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "8px" }}>
                    SECTOR
                  </div>
                  <h2 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "clamp(20px, 2.5vw, 30px)", color: "#111111", textTransform: "uppercase", margin: "0 0 8px 0", lineHeight: 1.2 }}>
                    {title}
                  </h2>
                  {sec.tagline && (
                    <div style={{ color: "#888888", fontStyle: "italic", fontSize: "14px", marginBottom: "14px" }}>
                      {sec.tagline}
                    </div>
                  )}
                  <p style={{ color: "#555555", fontSize: "14.5px", lineHeight: 1.65, marginBottom: "20px" }}>
                    {sec.intro || sec.description || sec.desc}
                  </p>

                  {bullets.length > 0 && (
                    <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px 0", color: "#555555", fontSize: "14px", display: "flex", flexDirection: "column", gap: "8px" }}>
                      {bullets.map((b, i) => (
                        <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                          <span style={{ color: "#E31B23", fontWeight: 900, fontSize: "14px", lineHeight: 1.3 }}>✓</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.proof && (
                    <div style={{ background: "#F8F8F6", padding: "14px 18px", borderLeft: "3.5px solid #E31B23", marginBottom: "24px", fontSize: "13.5px", color: "#444444", lineHeight: 1.5 }}>
                      <strong style={{ color: "#111111" }}>Uit de praktijk:</strong> {sec.proof}
                    </div>
                  )}

                  <div className="sectoren-links" style={{ display: "flex", gap: "20px", alignItems: "center", fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase" }}>
                    <Link
                      to={localizePath("/projecten")}
                      style={{ color: "#E31B23", textDecoration: "none", borderBottom: "2px solid #E31B23", paddingBottom: "2px" }}
                    >
                      Bekijk {title.toLowerCase()} projecten &rarr;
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
    </div>
  );
}

export default SectorenPage;
