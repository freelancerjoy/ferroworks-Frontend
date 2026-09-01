import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useCms } from "../cms/CmsContext";

function CtaSection() {
  const { localizePath } = useLanguage();
  const { cms } = useCms();
  const site = cms.site || {};
  const phone = site.tel || "+31 (0)165 205 617";
  const email = site.email || "info@ferroworks.nl";
  const adres = site.adres || "Rijneveld 83a, 2771 XW Boskoop, Netherlands";
  const mapSrc = cms.contact?.mapEmbed || "https://www.google.com/maps?q=Rijneveld+83a,+2771+XW+Boskoop,+Netherlands&z=17&output=embed";

  return (
    <section style={{ background: "#0B131E", padding: "80px 0 60px 0", color: "#FFFFFF" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div style={{ marginBottom: "36px" }}>
          <h2 style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "clamp(18px, 2.5vw, 24px)", textTransform: "uppercase", margin: "0 0 10px 0", letterSpacing: "0.5px" }}>
            {cms.ctaSection?.title || "KLAAR VOOR EEN PROJECT DAT LOOPT ZOALS AFGESPROKEN?"}
          </h2>
          <p style={{ color: "#AAAAAA", fontSize: "13.5px", margin: "0 0 24px 0" }}>
            {cms.ctaSection?.subtitle || "Neem contact op en ontdek hoe FerroWorks uw project van ontwerp tot resultaat begeleidt — zonder dat u zelf voor verrassingen komt te staan."}
          </p>
          <Link
            to={localizePath(cms.ctaSection?.ctaLink || "/contact")}
            style={{
              padding: "14px 32px",
              fontFamily: "Arial Black, Arial, sans-serif",
              fontSize: "11.5px",
              textTransform: "uppercase",
              letterSpacing: "1px",
              borderRadius: "40px",
              background: "#E31B23",
              color: "#FFFFFF",
              textDecoration: "none",
              display: "inline-block",
              boxShadow: "0 4px 14px rgba(227,27,35,0.35)"
            }}
          >
            {cms.ctaSection?.ctaLabel || "NEEM CONTACT OP"}
          </Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: "36px", marginBottom: "36px" }}>
          <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "13px", textTransform: "uppercase", marginBottom: "8px", letterSpacing: "0.5px", color: "#FFFFFF" }}>
            {site.naam || "FERROWORKS"}
          </div>
          <div style={{ color: "#AAAAAA", fontSize: "13px", lineHeight: 1.6 }}>
            {adres.replace("\n", " - ")}<br />
            {cms.ctaSection?.tagline || "Metaalbewerking & Staalconstructies in Zuid-Holland"}<br />
            {phone} · {email}
          </div>
        </div>

        <div
          style={{
            borderRadius: "2px",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.15)",
            height: "220px",
            width: "100%",
            position: "relative"
          }}
        >
          <iframe
            title="FerroWorks werkplaats Boskoop"
            src={mapSrc}
            width="100%"
            height="220"
            style={{ border: 0, display: "block", filter: "grayscale(0.2) contrast(1.05)" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

export default CtaSection;
