import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useCms } from "../cms/CmsContext";

export const defaultStats = [
  { val: "15%", label: "lagere offerteprijs door slimme materiaalkeuze" },
  { val: "33%", label: "kortere doorlooptijd, geen thermisch verzinken nodig" },
  { val: "6x", label: "snellere productie door herontwerp van de verbindingen" },
  { val: "0", label: "verrassingen tijdens montage door vooraf doordacht ontwerp" },
];

function StatsSection() {
  const { localizePath } = useLanguage();
  const { cms } = useCms();
  const ps = cms.proofStats || {};
  const statsList = Array.isArray(ps.items) && ps.items.length > 0 ? ps.items : defaultStats;

  return (
    <section style={{ background: "#0B131E", padding: "80px 0", color: "#FFFFFF" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div style={{ marginBottom: "40px" }}>
          <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", letterSpacing: "1.2px", textTransform: "uppercase", marginBottom: "12px" }}>
            {ps.eyebrow || "Bewezen resultaat"}
          </div>
          <h2 style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "clamp(24px, 3.2vw, 36px)", lineHeight: 1.1, color: "#FFFFFF", textTransform: "uppercase", margin: "0 0 12px 0" }}>
            {ps.title || "VOORUITDENKEN SCHEELT GELD ÉN TIJD"}
          </h2>
          <p style={{ color: "#AAAAAA", fontSize: "14.5px", maxWidth: "780px", lineHeight: 1.6, margin: 0 }}>
            {ps.subtitle || "Bij een recent project herzagen we de materiaalkeuze en verbindingstechniek al in de ontwerpfase. Het resultaat:"}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px", marginBottom: "28px" }}>
          {statsList.map((st, i) => (
            <div
              key={i}
              style={{
                border: "1px solid rgba(255, 255, 255, 0.22)",
                background: "rgba(255, 255, 255, 0.03)",
                padding: "24px 20px",
                borderRadius: "4px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between"
              }}
            >
              <div style={{ color: "#E31B23", fontFamily: "Arial Black, Arial, sans-serif", fontSize: "38px", fontWeight: 900, marginBottom: "8px", lineHeight: 1 }}>
                {st.val || st.number}
              </div>
              <p style={{ color: "#AAAAAA", fontSize: "12.5px", lineHeight: 1.5, margin: 0 }}>
                {st.label || st.desc}
              </p>
            </div>
          ))}
        </div>

        <div style={{ color: "#777777", fontSize: "12px", marginBottom: "16px" }}>
          {ps.note || "Voorbeeldproject voor metaalbouw — schriftelijke case study met tekeningen en toelichting."}
        </div>

        <div>
          <Link
            to={localizePath(ps.caseStudyLink || "/projecten")}
            style={{
              color: "#E31B23",
              fontSize: "12px",
              fontFamily: "Arial Black, Arial, sans-serif",
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              textDecoration: "underline",
              textUnderlineOffset: "4px"
            }}
          >
            {ps.caseStudyLabel || "Lees de volledige case study"} &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
