import { useCms } from "../cms/CmsContext";
import { resolveMediaUrl } from "../utils/media";
import michelPhoto from "../assets/michel.jpg";

export const defaultTeam = [
  {
    name: "Michel",
    role: "Tekenaar — Ontwerp & Calculatie",
    bio: "Verantwoordelijk voor ontwerp, calculatie en het eerste contact met opdrachtgevers.",
    image: michelPhoto
  },
  {
    name: "Richard",
    role: "Voorman — Productie & Montage",
    bio: "Bewaakt kwaliteit en planning van werkplaats tot montage op locatie, dagelijks aanspreekpunt tijdens de uitvoering.",
    image: ""
  }
];

function TeamPreviewSection() {
  const { cms } = useCms();
  const ts = cms.teamSection || {};
  const teamList = (Array.isArray(ts.items) && ts.items.length > 0)
    ? ts.items
    : (Array.isArray(cms.overOns?.people) && cms.overOns.people.length > 0
      ? cms.overOns.people
      : Array.isArray(cms.overOns?.team) && cms.overOns.team.length > 0
        ? cms.overOns.team
        : defaultTeam);

  return (
    <section style={{ background: "#FBFBFA", padding: "80px 0", borderTop: "1px solid #F0F0F0" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div style={{ marginBottom: "36px" }}>
          <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", letterSpacing: "1.2px", textTransform: "uppercase", marginBottom: "12px" }}>
            {ts.eyebrow || "Wie zijn wij"}
          </div>
          <h2 style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "clamp(24px, 3.2vw, 36px)", lineHeight: 1.1, color: "#111111", textTransform: "uppercase", margin: 0 }}>
            {ts.title || "PERSOONLIJK CONTACT, GEEN CALL CENTER"}
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
          {teamList.map((m, i) => {
            const rawPhoto = m.image || (m.name && m.name.toLowerCase().includes("michel") ? michelPhoto : null);
            const photoSrc = rawPhoto ? resolveMediaUrl(rawPhoto) : null;

            return (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "16px", background: "#FFFFFF", border: "1px solid #EAEAEA", borderTop: "2.5px solid #E31B23", padding: "28px 24px" }}>
                {photoSrc ? (
                  <img
                    src={photoSrc}
                    alt={m.name}
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      flexShrink: 0
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      background: "#0B131E",
                      color: "#E31B23",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "Arial Black, Arial, sans-serif",
                      fontSize: "12px",
                      fontWeight: 900,
                      flexShrink: 0
                    }}
                  >
                    FW
                  </div>
                )}
                <div>
                  <h3 style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "14px", color: "#111111", margin: "0 0 4px 0" }}>
                    {m.name}
                  </h3>
                  <div style={{ color: "#E31B23", fontSize: "10.5px", fontFamily: "Arial Black, Arial, sans-serif", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "8px" }}>
                    {m.role || m.tag || "VAKMAN"}
                  </div>
                  <p style={{ color: "#666666", fontSize: "13px", lineHeight: 1.55, margin: 0 }}>
                    {m.bio || m.desc || m.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TeamPreviewSection;
