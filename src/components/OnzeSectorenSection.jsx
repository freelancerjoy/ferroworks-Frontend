import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useCms } from "../cms/CmsContext";
import { stripHtml } from "./RichTextContent";

export const defaultSectors = [
  {
    title: "BOUW & UTILITEIT",
    desc: "Staalconstructies, hekwerken en prefab balkons voor bouw- en utiliteitsprojecten in de regio Zuid-Holland.",
    to: "/sectoren"
  },
  {
    title: "INDUSTRIE",
    desc: "Machinebouw, maatwerk staalconstructies en bewerkingsonderdelen op locatie.",
    to: "/sectoren"
  },
  {
    title: "ARCHITECTUUR & DESIGN",
    desc: "Design trappen en interieur- en exterieurmaatwerk voor architectenbureaus.",
    to: "/sectoren"
  },
  {
    title: "MARITIEM",
    desc: "Maatwerk staal en aluminium constructies voor jachtbouw en maritieme toepassingen.",
    to: "/sectoren"
  }
];

function OnzeSectorenSection() {
  const { localizePath } = useLanguage();
  const { cms } = useCms();
  const rawSectors = (Array.isArray(cms.sectorenHighlight?.items) && cms.sectorenHighlight.items.length > 0)
    ? cms.sectorenHighlight.items
    : (Array.isArray(cms.sectoren) && cms.sectoren.length > 0 ? cms.sectoren : defaultSectors);
  const sectors = rawSectors.map(s => ({
    title: stripHtml(s.title || s.name || s.naam),
    desc: stripHtml(s.desc || s.excerpt || s.description || s.subtitle || s.intro),
    to: s.to || "/sectoren"
  }));

  return (
    <section style={{ background: "#FFFFFF", padding: "80px 0", borderTop: "1px solid #EFEFEF" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div style={{ marginBottom: "36px" }}>
          <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", letterSpacing: "1.2px", textTransform: "uppercase", marginBottom: "12px" }}>
            {stripHtml(cms.sectorenHighlight?.eyebrow || "Sectoren")}
          </div>
          <h2 style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "clamp(24px, 3.2vw, 36px)", lineHeight: 1.1, color: "#111111", textTransform: "uppercase", margin: 0 }}>
            {stripHtml(cms.sectorenHighlight?.title || "ONZE SECTOREN")}
          </h2>
          <p style={{ color: "#666666", fontSize: "14.5px", lineHeight: 1.6, margin: "12px 0 0 0", maxWidth: "780px" }}>
            {stripHtml(cms.sectorenHighlight?.subtitle || "Vier sectoren, één manier van werken: vooraf doordacht, zodat het resultaat overeenkomt met wat is afgesproken.")}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}>
          {sectors.map((sec, i) => (
            <div
              key={i}
              style={{
                background: "#FFFFFF",
                border: "1px solid #EAEAEA",
                borderTop: "3px solid #E31B23",
                boxShadow: "0 16px 36px rgba(11, 19, 30, 0.06)",
                padding: "28px 24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "210px"
              }}
            >
              <div>
                <h3 style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "13.5px", textTransform: "uppercase", color: "#111111", margin: "0 0 12px 0", letterSpacing: "-0.2px" }}>
                  {sec.title}
                </h3>
                <p style={{ color: "#666666", fontSize: "13px", lineHeight: 1.6, margin: 0 }}>
                  {sec.desc}
                </p>
              </div>

              <div style={{ marginTop: "24px" }}>
                <Link
                  to={localizePath(sec.to)}
                  style={{
                    color: "#E31B23",
                    fontSize: "11px",
                    fontFamily: "Arial Black, Arial, sans-serif",
                    letterSpacing: "0.5px",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px"
                  }}
                >
                  {stripHtml(cms.sectorenHighlight?.cardCtaLabel || "Lees meer")} &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OnzeSectorenSection;
