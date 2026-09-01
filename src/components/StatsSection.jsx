import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useCms } from "../cms/CmsContext";

const defaultStats = [
  { val: "15%", label: "lagere materiaalkosten door materiaalkeuze" },
  { val: "4 wk", label: "doorlooptijd i.p.v. 6 weken, geen thermisch verzinken nodig" },
  { val: "83%", label: "snellere productie door tab-slot verbindingen (3u -> 0.5u)" },
  { val: "0", label: "verrassingen tijdens montage door vooraf doordacht ontwerp" },
];

function StatsSection() {
  const { localizePath } = useLanguage();
  const { cms } = useCms();
  const ps = cms.proofStats || {};
  const statsList = ps.items && ps.items.length > 0 ? ps.items : defaultStats;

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
            {ps.subtitle || "Bij een recent project voor een klant kozen we RVS 304 in plaats van S235 en tab-slot verbindingen in plaats van traditionele samenstelling. Het resultaat:"}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "24px 32px", borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: "36px", marginBottom: "28px" }}>
          {statsList.map((st, i) => (
            <div key={i}>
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
            Lees de volledige case study &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
