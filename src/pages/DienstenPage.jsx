import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useCms } from "../cms/CmsContext";
import heroBg from "../assets/hero-background.jpeg";
import imgAbout1 from "../assets/about/about-us1.jpeg";
import imgAbout2 from "../assets/about/about-us2.jpeg";
import imgAbout3 from "../assets/about/about-us3.jpeg";
import imgOver1 from "../assets/over-ons1.png";
import imgOver2 from "../assets/over-ons2.png";
import imgOver3 from "../assets/over-ons3.png";

const FALLBACK_IMAGES = [imgAbout1, imgOver1, imgAbout2, imgOver2, imgAbout3, imgOver3];

function splitBullets(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return String(value)
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function serviceSlug(service, index = 0) {
  return String(service.id || service.slug || service.title || `dienst-${index + 1}`)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function DienstenPage() {
  const { localizePath } = useLanguage();
  const { cms } = useCms();
  const rawServices = cms.diensten && cms.diensten.length > 0 ? cms.diensten : [];
  const rawSectors = cms.sectoren && cms.sectoren.length > 0 ? cms.sectoren : [];

  return (
    <div style={{ background: "#FFFFFF", minHeight: "100vh" }}>
      <style>{`
        .diensten-item-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 48px;
          align-items: start;
          padding-bottom: 56px;
          border-bottom: 1px solid #EEEEEE;
        }
        .diensten-item-grid:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        .diensten-img-box {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 280px;
          background: #0B131E;
          border-radius: 4px;
          overflow: hidden;
        }
        .diensten-img-box img {
          width: 100%;
          height: 100%;
          min-height: 280px;
          object-fit: cover;
          display: block;
        }
        @media (max-width: 860px) {
          .diensten-item-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
            padding-bottom: 44px !important;
          }
          .diensten-img-box {
            height: 220px !important;
            min-height: 220px !important;
          }
          .diensten-img-box img {
            height: 220px !important;
            min-height: 220px !important;
          }
          .diensten-links {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 12px !important;
          }
        }
      `}</style>

      {/* Hero Header */}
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
            backgroundImage: `url(${imgAbout3 || heroBg})`,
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
            <span style={{ color: "#CCC" }}>Diensten</span>
          </div>
          <h1 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "clamp(30px, 4.5vw, 54px)", lineHeight: 1.05, color: "#fff", textTransform: "uppercase", margin: "0 0 16px 0", letterSpacing: "-0.5px" }}>
            ONZE DIENSTEN
          </h1>
          <p style={{ color: "#ddd", fontSize: "15px", maxWidth: "620px", lineHeight: 1.6, margin: 0 }}>
            Van ontwerp en engineering tot productie, coating en montage — FerroWorks ontzorgt volledig in metaalmaatwerk, vanuit onze werkplaats in Boskoop.
          </p>
        </div>
      </section>

      {/* Nav Pills */}
      <div style={{ background: "#FFFFFF", borderBottom: "1px solid #EEEEEE", padding: "16px 0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8" style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap", fontSize: "12.5px", fontFamily: "Arial Black, Arial, sans-serif" }}>
          {rawServices.map((s, i) => (
            <a
              key={i}
              href={`#service-${serviceSlug(s, i)}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                textDecoration: "none",
                color: "#111111",
                background: "#F5F5F5",
                padding: "8px 16px",
                borderRadius: "30px",
                transition: "all 0.2s ease"
              }}
            >
              <span style={{ width: "20px", height: "20px", borderRadius: "50%", background: "#E31B23", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: 900 }}>
                {i + 1}
              </span>
              <span>{s.title ? s.title.split("&")[0].trim() : `Dienst ${i+1}`}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Services List */}
      <section style={{ padding: "70px 0", background: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8" style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
          {rawServices.map((svc, idx) => {
            const bullets = splitBullets(svc.checklist || svc.items || svc.bullets);
            const slug = serviceSlug(svc, idx);
            const imageSrc = svc.image || FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];
            const nrStr = svc.nr || String(idx + 1).padStart(2, "0");

            return (
              <div
                key={idx}
                id={`service-${slug}`}
                className="diensten-item-grid"
              >
                {/* Visual */}
                <div className="diensten-img-box">
                  <img
                    src={imageSrc}
                    alt={svc.title}
                  />
                  <div style={{ position: "absolute", top: "14px", left: "14px", background: "#E31B23", color: "#FFFFFF", fontFamily: "Arial Black, Arial, sans-serif", padding: "6px 12px", fontSize: "12px", fontWeight: 900, borderRadius: "2px" }}>
                    {nrStr}
                  </div>
                </div>

                {/* Content */}
                <div>
                  <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "8px" }}>
                    DIENSTEN
                  </div>
                  <h2 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "clamp(20px, 2.5vw, 30px)", color: "#111111", textTransform: "uppercase", margin: "0 0 8px 0", lineHeight: 1.2 }}>
                    {svc.title}
                  </h2>
                  {svc.subtitle && (
                    <div style={{ color: "#888888", fontStyle: "italic", fontSize: "14px", marginBottom: "14px" }}>
                      {svc.subtitle}
                    </div>
                  )}
                  <p style={{ color: "#555555", fontSize: "14.5px", lineHeight: 1.65, marginBottom: "20px" }}>
                    {svc.excerpt || svc.body}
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

                  {svc.proof && (
                    <div style={{ background: "#F8F8F6", padding: "14px 18px", borderLeft: "3.5px solid #E31B23", marginBottom: "24px", fontSize: "13.5px", color: "#444444", lineHeight: 1.5 }}>
                      <strong style={{ color: "#111111" }}>Bewezen resultaat:</strong> {svc.proof}
                    </div>
                  )}

                  <div className="diensten-links" style={{ display: "flex", gap: "20px", alignItems: "center", fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase" }}>
                    <Link
                      to={localizePath(`/diensten/${slug}`)}
                      style={{ color: "#E31B23", textDecoration: "none", borderBottom: "2px solid #E31B23", paddingBottom: "2px" }}
                    >
                      Bekijk dienst details &rarr;
                    </Link>
                    <Link
                      to={localizePath("/contact")}
                      style={{ color: "#888888", textDecoration: "none" }}
                    >
                      Vraag advies aan
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cross-link Sectors */}
      <section style={{ background: "#0B131E", padding: "70px 0", color: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8 text-center">
          <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "12px" }}>
            Toegepast per sector
          </div>
          <h2 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "clamp(22px, 3vw, 34px)", textTransform: "uppercase", margin: "0 0 28px 0" }}>
            ZIE DEZE DIENSTEN IN DE PRAKTIJK
          </h2>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center", fontSize: "12.5px" }}>
            {rawSectors.map((s, i) => (
              <Link
                key={i}
                to={localizePath("/sectoren")}
                style={{ border: "1px solid rgba(255,255,255,0.2)", color: "#EEEEEE", padding: "10px 20px", borderRadius: "30px", textDecoration: "none" }}
              >
                {s.naam || s.title} &rarr;
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default DienstenPage;
