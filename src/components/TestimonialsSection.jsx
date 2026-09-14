import { useCms } from "../cms/CmsContext";
import { resolveMediaUrl } from "../utils/media";

export const defaultTestimonials = [
  {
    stars: 5,
    quote: "FerroWorks denkt actief mee voor een goedkoper en snellere oplossing — precies wat je wilt van een staalconstructeur.",
    author: "Aannemer, projectleider bij BAM",
    image: ""
  },
  {
    stars: 5,
    quote: "Korte lijnen, duidelijke planning en geen verrassingen achteraf.",
    author: "Klantnaam, Directie Scope",
    image: ""
  }
];

function TestimonialsSection() {
  const { cms } = useCms();
  const t = cms.testimonials || {};
  const list = (Array.isArray(t.items) && t.items.length > 0)
    ? t.items
    : (Array.isArray(t) && t.length > 0)
      ? t
      : defaultTestimonials;

  return (
    <section style={{ background: "#FFFFFF", padding: "80px 0" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div style={{ marginBottom: "36px" }}>
          <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", letterSpacing: "1.2px", textTransform: "uppercase", marginBottom: "12px" }}>
            {t.eyebrow || "Klanten aan het woord"}
          </div>
          <h2 style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "clamp(24px, 3.2vw, 36px)", lineHeight: 1.1, color: "#111111", textTransform: "uppercase", margin: 0 }}>
            {t.title || "WAT OPDRACHTGEVERS ZEGGEN"}
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
          {list.map((item, i) => {
            const photoSrc = item.image ? resolveMediaUrl(item.image) : null;

            return (
              <div key={i} style={{ background: "#FBFBFA", border: "1px solid #EAEAEA", padding: "28px 24px" }}>
                <div style={{ color: "#E31B23", fontSize: "14px", letterSpacing: "2px", marginBottom: "12px" }}>
                  {"★".repeat(item.stars || 5)}
                </div>
                <p style={{ color: "#444444", fontSize: "13.5px", lineHeight: 1.6, fontStyle: "italic", margin: "0 0 16px 0" }}>
                  "{item.quote}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  {photoSrc ? (
                    <img
                      src={photoSrc}
                      alt={item.author}
                      style={{ width: "36px", height: "36px", borderRadius: "50%", objectFit: "cover", flexShrink: 0 }}
                    />
                  ) : null}
                  <div style={{ color: "#888888", fontSize: "12px", fontFamily: "Arial Black, Arial, sans-serif" }}>
                    — {item.author}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
