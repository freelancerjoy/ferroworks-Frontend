import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useCms } from "../cms/CmsContext";
import { resolveMediaUrl } from "../utils/media";
import heroBg from "../assets/hero-background.jpeg";
import imgAbout1 from "../assets/about/about-us1.jpeg";
import michelPhoto from "../assets/michel.jpg";

function OverOnsPage() {
  const { localizePath } = useLanguage();
  const { cms } = useCms();
  const overOns = cms.overOns || {};
  const mapSrc = cms.contact?.mapEmbed || "https://www.google.com/maps?q=Rijneveld+83a,+2771+XW+Boskoop,+Netherlands&z=17&output=embed";

  const defaultTimeline = [
    {
      badge: "2008",
      title: "Start in het vak",
      text: "Begonnen in loondienst bij een staalproductiebedrijf — de eerste stappen in het vak."
    },
    {
      badge: "2010",
      title: "Start in de luxe superjachtbouw",
      text: "De basis: precisiewerk en hoge kwaliteitseisen in de bouw van luxe jachten."
    },
    {
      badge: "2016",
      title: "Doorgroei naar techniek & werkvoorbereiding",
      text: "Van productie naar technisch tekenwerk en werkvoorbereiding — de vertaalslag maken van ontwerp naar uitvoering."
    },
    {
      badge: "2020",
      title: "Verbreding naar de staalbouw",
      text: "Jarenlange ervaring opgebouwd in calculatie, projectbeheer en aansturing bij diverse toonaangevende staalbouwbedrijven."
    },
    {
      badge: "2025",
      title: "Oprichting FerroWorks",
      text: "Vakmanschap en ervaring gebundeld in een eigen bedrijf, met vast team en eigen werkplaats in Boskoop."
    },
    {
      badge: "Vandaag (2026)",
      title: "Vast team van 4",
      text: "Van voortraject tot montage — eigen werkplaats met een vast team: calculatie en engineering, plus een productie- en montageploeg, allemaal onder één dak."
    }
  ];

  const defaultTeam = [
    {
      name: "Michel",
      role: "Tekenaar — Ontwerp & Calculatie",
      bio: "Verantwoordelijk voor ontwerp, calculatie en het eerste contact met opdrachtgevers.",
      quote: "Een goed ontwerp voorkomt negen van de tien verrassingen op de bouwplaats.",
      image: michelPhoto
    },
    {
      name: "Richard",
      role: "Voorman — Productie & Montage",
      bio: "Bewaakt kwaliteit en planning van werkplaats tot montage op locatie, dagelijks aanspreekpunt tijdens de uitvoering."
    }
  ];

  const defaultValues = [
    {
      num: "01",
      title: "We bellen liever dan mailen",
      text: "Bij twijfel over een detail pakken we de telefoon — dat scheelt dagen wachten op een reactie."
    },
    {
      num: "02",
      title: "Dezelfde persoon van schets tot montage",
      text: "Geen wisselende contactpersonen per fase van het project."
    },
    {
      num: "03",
      title: "We zeggen ook wel eens nee",
      text: "Past een idee niet binnen budget of planning, dan zeggen we dat vooraf — niet achteraf."
    },
    {
      num: "04",
      title: "Vast bezoek aan de werkplaats",
      text: "Grotere projecten kunnen op afspraak de werkplaats in Boskoop bezoeken."
    }
  ];

  const defaultLocations = [
    "Boskoop",
    "Gouda",
    "Alphen aan den Rijn",
    "Waddinxveen",
    "Zoetermeer",
    "Regio Randstad"
  ];

  const timeline = overOns.timeline && overOns.timeline.length > 0 ? overOns.timeline : defaultTimeline;
  const rawTeam = Array.isArray(overOns.people) && overOns.people.length > 0
    ? overOns.people
    : Array.isArray(overOns.team) && overOns.team.length > 0
      ? overOns.team
      : defaultTeam;
  const team = rawTeam.map(m => ({
    name: m.name,
    role: m.role || m.tag || "TEAM LID",
    bio: m.bio || m.desc || m.description,
    quote: m.quote,
    image: m.image || m.img || ""
  }));
  const rawValues = overOns.waarden && overOns.waarden.length > 0 ? overOns.waarden : defaultValues;
  const values = rawValues.map((v, i) => ({
    num: v.num || v.number || `0${i + 1}`,
    title: v.title,
    text: v.text || v.description
  }));
  const locations = overOns.locations && overOns.locations.length > 0 ? overOns.locations : defaultLocations;
  const heroImage = resolveMediaUrl(
    overOns.verhaal?.heroImage ||
    overOns.verhaal?.image1 ||
    overOns.image ||
    imgAbout1 ||
    heroBg
  );

  return (
    <div style={{ background: "#FFFFFF", color: "#111111", minHeight: "100vh" }}>
      {/* Hero with background image & gradient */}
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
            backgroundImage: `url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center right",
            backgroundRepeat: "no-repeat"
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, rgba(20,22,22,0.96) 0%, rgba(20,22,22,0.88) 45%, rgba(20,22,22,0.6) 80%, rgba(20,22,22,0.3) 100%)"
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8">
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "20px", fontSize: "12px", fontFamily: "Arial, sans-serif" }}>
            <Link to={localizePath("/")} style={{ color: "#E31B23", textDecoration: "none", fontWeight: 700, textTransform: "uppercase" }}>
              Home
            </Link>
            <span style={{ color: "#777777" }}>&gt;</span>
            <span style={{ color: "#CCCCCC", textTransform: "uppercase" }}>Over ons</span>
          </div>

          <h1
            style={{
              fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)",
              fontWeight: 900,
              fontSize: "clamp(34px, 5vw, 56px)",
              lineHeight: 1.05,
              color: "#FFFFFF",
              textTransform: "uppercase",
              letterSpacing: "-0.5px",
              margin: "0 0 18px 0"
            }}
          >
            {overOns.verhaal?.title1 || "HET VAKMANSCHAP ACHTER"}<br />
            {overOns.verhaal?.title2 || "FERROWORKS"}
          </h1>

          <p
            style={{
              color: "#DDDDDD",
              fontSize: "15px",
              lineHeight: 1.6,
              maxWidth: "580px",
              margin: 0
            }}
          >
            {overOns.verhaal?.tekst1 || "Vast team in Boskoop, met brede ervaring in staal, RVS en aluminium — de mensen die dagelijks in de werkplaats en achter de tekentafel staan, en die verantwoordelijk zijn voor what er bij u wordt opgeleverd."}
          </p>
        </div>
      </section>

      {/* 1. Ons verhaal - Timeline */}
      <section style={{ padding: "80px 0", background: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div style={{ marginBottom: "40px" }}>
            <div style={{ color: "#E31B23", fontSize: "12px", fontFamily: "Arial, sans-serif", fontWeight: 700, marginBottom: "10px" }}>
              {overOns.timelineEyebrow || "Ons verhaal"}
            </div>
            <h2 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "clamp(24px, 3.2vw, 36px)", lineHeight: 1.1, color: "#111111", textTransform: "uppercase", margin: 0, letterSpacing: "-0.5px" }}>
              {overOns.timelineTitle || "VAKMANSCHAP MET EEN LANGE VOORGESCHIEDENIS"}
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "28px", maxWidth: "780px" }}>
            {timeline.map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                <div style={{ marginTop: "4px", width: "16px", height: "16px", borderRadius: "50%", border: "2px solid #E31B23", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#E31B23" }} />
                </div>
                <div>
                  <div style={{ color: "#E31B23", fontSize: "12px", fontFamily: "Arial, sans-serif", fontWeight: 700, marginBottom: "3px" }}>
                    {item.badge || item.year}
                  </div>
                  <h3 style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: "15px", color: "#111111", margin: "0 0 4px 0" }}>
                    {item.title}
                  </h3>
                  <p style={{ color: "#666666", fontSize: "13.5px", lineHeight: 1.55, margin: 0 }}>
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. De mensen - Team */}
      <section style={{ padding: "80px 0", background: "#FBFBFA", borderTop: "1px solid #F0F0F0" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div style={{ marginBottom: "40px" }}>
            <div style={{ color: "#E31B23", fontSize: "12px", fontFamily: "Arial, sans-serif", fontWeight: 700, marginBottom: "10px" }}>
              {overOns.teamEyebrow || "De mensen"}
            </div>
            <h2 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "clamp(24px, 3.2vw, 36px)", lineHeight: 1.1, color: "#111111", textTransform: "uppercase", margin: 0, letterSpacing: "-0.5px" }}>
              {overOns.teamTitle || "WIE ER AAN UW PROJECT WERKT"}
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "24px" }}>
            {team.map((m, i) => {
              const rawPhoto = m.image || (m.name && m.name.toLowerCase().includes("michel") ? michelPhoto : null);
              const photoSrc = rawPhoto ? resolveMediaUrl(rawPhoto) : null;

              return (
                <div
                  key={i}
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid #EAEAEA",
                    borderTop: "3px solid #E31B23",
                    padding: "36px 32px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between"
                  }}
                >
                  <div>
                    {photoSrc ? (
                      <img
                        src={photoSrc}
                        alt={m.name}
                        style={{
                          width: "48px",
                          height: "48px",
                          borderRadius: "50%",
                          objectFit: "cover",
                          marginBottom: "18px"
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: "48px",
                          height: "48px",
                          borderRadius: "50%",
                          background: "#F0F0F0",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: "Arial, sans-serif",
                          fontWeight: 700,
                          fontSize: "13px",
                          color: "#666666",
                          marginBottom: "18px"
                        }}
                      >
                        FW
                      </div>
                    )}

                  <h3 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "14px", textTransform: "uppercase", margin: "0 0 4px 0", color: "#111111" }}>
                    {m.name}
                  </h3>
                  <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial, sans-serif", fontWeight: 700, letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "14px" }}>
                    {m.role}
                  </div>

                  <p style={{ color: "#666666", fontSize: "13.5px", lineHeight: 1.6, margin: "0 0 20px 0" }}>
                    {m.bio}
                  </p>
                </div>

                {m.quote && (
                  <div style={{ borderLeft: "2.5px solid #E31B23", paddingLeft: "12px", color: "#555555", fontStyle: "italic", fontSize: "13px", lineHeight: 1.5 }}>
                    "{m.quote}"
                  </div>
                )}

              </div>
            );
          })}
        </div>
        </div>
      </section>

      {/* 3. Hoe we werken - 4 Values */}
      <section style={{ padding: "80px 0", background: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div style={{ marginBottom: "40px" }}>
            <div style={{ color: "#E31B23", fontSize: "12px", fontFamily: "Arial, sans-serif", fontWeight: 700, marginBottom: "10px" }}>
              {overOns.waardenEyebrow || "Hoe we werken"}
            </div>
            <h2 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "clamp(24px, 3.2vw, 36px)", lineHeight: 1.1, color: "#111111", textTransform: "uppercase", margin: 0, letterSpacing: "-0.5px" }}>
              {overOns.waardenTitle || "VIER DINGEN DIE NIET OP DE OFFERTE STAAN"}
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}>
            {values.map((v, i) => (
              <div
                key={i}
                style={{
                  background: "#FBFBFA",
                  border: "1px solid #EAEAEA",
                  padding: "32px 24px"
                }}
              >
                <div style={{ color: "#E31B23", fontSize: "20px", fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, marginBottom: "14px" }}>
                  {v.num}
                </div>
                <h3 style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: "14.5px", color: "#111111", margin: "0 0 10px 0", lineHeight: 1.35 }}>
                  {v.title}
                </h3>
                <p style={{ color: "#666666", fontSize: "13px", lineHeight: 1.55, margin: 0 }}>
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Werkgebied - Map */}
      <section style={{ padding: "80px 0", background: "#0B131E", color: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div style={{ marginBottom: "36px" }}>
            <div style={{ color: "#E31B23", fontSize: "12px", fontFamily: "Arial, sans-serif", fontWeight: 700, marginBottom: "10px" }}>
              {overOns.regioEyebrow || "Werkgebied"}
            </div>
            <h2 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "clamp(24px, 3.2vw, 36px)", lineHeight: 1.1, color: "#FFFFFF", textTransform: "uppercase", margin: "0 0 14px 0", letterSpacing: "-0.5px" }}>
              {overOns.regioTitle || "VANUIT BOSKOOP, ACTIEF IN HEEL ZUID-HOLLAND"}
            </h2>
            <p style={{ color: "#AAAAAA", fontSize: "14px", maxWidth: "600px", lineHeight: 1.6, margin: 0 }}>
              {overOns.regioText || "Onze werkplaats staat aan de Rijneveld 83A in Boskoop. Van daaruit rijden we dagelijks uit naar bouwplaatsen en klanten in de regio."}
            </p>
          </div>

          <div
            style={{
              borderRadius: "2px",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.15)",
              height: "240px",
              width: "100%",
              marginBottom: "32px"
            }}
          >
            <iframe
              title="FerroWorks werkplaats Boskoop"
              src={mapSrc}
              width="100%"
              height="240"
              style={{ border: 0, display: "block", filter: "grayscale(0.2) contrast(1.05)" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {locations.map((loc, i) => (
              <span
                key={i}
                style={{
                  background: "#1C1E1E",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "#999999",
                  padding: "6px 16px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontFamily: "Arial, sans-serif"
                }}
              >
                {loc}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Kennismaken? - CTA */}
      <section style={{ padding: "80px 0 90px 0", background: "#FBFBFA", textAlign: "left" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div style={{ color: "#E31B23", fontSize: "12px", fontFamily: "Arial, sans-serif", fontWeight: 700, marginBottom: "10px" }}>
            {overOns.ctaEyebrow || "Kennismaken?"}
          </div>
          <h2 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "clamp(22px, 3vw, 32px)", color: "#111111", textTransform: "uppercase", margin: "0 0 24px 0", letterSpacing: "-0.5px" }}>
            {overOns.ctaTitle || "LOOP EEN KEER BINNEN, OF BEL GEWOON"}
          </h2>
          <Link
            to={localizePath(overOns.ctaLink || "/contact")}
            className="fw-btn fw-btn-primary"
            style={{
              padding: "15px 32px",
              fontFamily: "Arial, sans-serif",
              fontWeight: 700,
              fontSize: "12px",
              textTransform: "uppercase",
              letterSpacing: "1px",
              borderRadius: "40px",
              textDecoration: "none",
              display: "inline-block"
            }}
          >
            {overOns.ctaButton || "NEEM CONTACT OP"}
          </Link>
        </div>
      </section>
    </div>
  );
}

export default OverOnsPage;
