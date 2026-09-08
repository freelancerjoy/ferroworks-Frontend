import { useCms } from "../cms/CmsContext";

function Footer() {
  const { cms } = useCms();
  const site = cms.site || {};
  const phone = site.tel || "+31 (6) 20 87 50 37";
  const email = site.email || "info@ferro.works";
  const adres = site.adres || "Rijneveld 83a, 2771 XW Boskoop, Netherlands";
  const mapSrc = cms.contact?.mapEmbed || "https://www.google.com/maps?q=Rijneveld+83a,+2771+XW+Boskoop,+Netherlands&z=17&output=embed";

  return (
    <footer style={{ background: "#0B131E", color: "#FFFFFF" }}>
      {/* Location & Map Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-8" style={{ padding: "60px 0 50px 0" }}>
        <div style={{ marginBottom: "28px" }}>
          <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "14px", textTransform: "uppercase", marginBottom: "8px", letterSpacing: "0.5px", color: "#FFFFFF" }}>
            FERROWORKS METAALCONSTRUCTIES
          </div>
          <div style={{ color: "#AAAAAA", fontSize: "13px", lineHeight: 1.7 }}>
            {adres.replace("\n", " - ")}<br />
            {cms.ctaSection?.tagline || "Metaalbewerking & Staalconstructies in Zuid-Holland"}<br />
            <a href={`tel:${phone.replace(/[\s()]/g, "")}`} style={{ color: "#AAAAAA", textDecoration: "none" }}>{phone}</a> · <a href={`mailto:${email}`} style={{ color: "#AAAAAA", textDecoration: "none" }}>{email}</a>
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

      {/* Bottom bar */}
      <div style={{ background: "#070C13", borderTop: "1px solid rgba(255,255,255,0.08)", padding: "24px 0", color: "#888888", fontSize: "11px", textAlign: "center" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          © FerroWorks · Rijneveld 83A, Boskoop · Staalconstructies Zuid-Holland
        </div>
      </div>
    </footer>
  );
}

export default Footer;
