import { Link } from "react-router-dom";
import heroBg from "../assets/hero-background.jpeg";
import { useCms } from "../cms/CmsContext";
import { useLanguage } from "../i18n/LanguageContext";

function HeroBanner() {
  const { cms } = useCms();
  const { localizePath } = useLanguage();
  const hero = cms.hero || {};

  return (
    <section
      className="home-hero"
      style={{
        position: "relative",
        width: "100%",
        minHeight: "88vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        backgroundColor: "#0B131E",
      }}
    >
      <div
        className="hero-bg"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${hero.image || heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center right",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div
        className="absolute inset-0 md:hidden"
        style={{ background: "rgba(11,19,30,0.88)" }}
      />
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(11,19,30,0.96) 0%, rgba(11,19,30,0.90) 35%, rgba(11,19,30,0.65) 65%, rgba(11,19,30,0.2) 85%, rgba(11,19,30,0.0) 100%)",
        }}
      />

      <div
        className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8"
        style={{ paddingTop: "90px", paddingBottom: "90px" }}
      >
        <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", letterSpacing: "1.2px", textTransform: "uppercase", marginBottom: "20px" }}>
          STAALBOUW & METAALMAATWERK | BOSKOOP, ZUID-HOLLAND
        </div>

        <h1
          style={{
            margin: "0 0 24px 0",
            padding: 0,
            color: "#FFFFFF",
            fontFamily: "var(--fw-website-heading-font)",
            fontSize: "clamp(36px, 5.5vw, 68px)",
            lineHeight: 1.05,
            letterSpacing: "-0.5px",
            textTransform: "uppercase",
            fontWeight: 900,
            maxWidth: "750px"
          }}
        >
          {(() => {
            const highlightMontage = (text) => {
              if (!text) return null;
              if (typeof text !== "string") return text;
              const parts = text.split(/(MONTAGE\.?)/gi);
              return parts.map((part, i) =>
                /MONTAGE\.?/i.test(part) ? (
                  <span key={i} style={{ color: "#E31B23" }}>
                    {part}
                  </span>
                ) : (
                  part
                )
              );
            };

            if (hero.line1) {
              return (
                <>
                  {highlightMontage(hero.line1)}
                  {hero.line2 && (
                    <>
                      <br />
                      {highlightMontage(hero.line2)}
                    </>
                  )}
                </>
              );
            }

            return (
              <>
                VORMGEVERS IN METAAL.<br />
                VAN ONTWERP TOT <span style={{ color: "#E31B23" }}>MONTAGE.</span>
              </>
            );
          })()}
        </h1>

        <p
          style={{
            margin: "0 0 40px 0",
            color: "#CCCCCC",
            fontSize: "clamp(15px, 1.4vw, 17px)",
            lineHeight: 1.6,
            maxWidth: "580px",
          }}
        >
          {hero.subtitle || "FerroWorks is de staalpartner voor aannemers en ontwikkelaars in Zuid-Holland. Wij ontwerpen, produceren en monteren maatwerk in staal, RVS en aluminium — voor utiliteit en woningbouw. Alles onder één dak in Boskoop."}
        </p>

        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
          <Link
            to={localizePath(hero.ctaLink || "/contact")}
            style={{
              padding: "16px 36px",
              fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)",
              fontWeight: 900,
              fontSize: "12.5px",
              textTransform: "uppercase",
              letterSpacing: "1px",
              borderRadius: "40px",
              background: "#E31B23",
              color: "#FFFFFF",
              textDecoration: "none",
              display: "inline-block",
              boxShadow: "0 4px 14px rgba(227,27,35,0.35)",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(0.92)")}
            onMouseLeave={(e) => (e.currentTarget.style.filter = "none")}
          >
            {hero.cta || "VRAAG EEN OFFERTE AAN"}
          </Link>
          <Link
            to={localizePath(hero.ctaLink2 || "/contact")}
            style={{
              padding: "15px 32px",
              fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)",
              fontWeight: 900,
              fontSize: "12px",
              textTransform: "uppercase",
              letterSpacing: "1px",
              borderRadius: "40px",
              background: "transparent",
              color: "#FFFFFF",
              border: "1.5px solid rgba(255,255,255,0.4)",
              textDecoration: "none",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#E31B23")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)")}
          >
            {hero.cta2 || "NEEM CONTACT OP"}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;
