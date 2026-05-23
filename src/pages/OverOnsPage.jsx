import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import heroBg from "../assets/hero-background.jpeg";
import imgLandscape from "../assets/over-ons2.png";
import imgPortrait from "../assets/over-ons3.png";
import imgMachine from "../assets/over-ons1.png";
import imgAbout1 from "../assets/about/about-us1.jpeg";
import imgAbout2 from "../assets/about/about-us2.jpeg";
import imgAbout3 from "../assets/about/about-us3.jpeg";
import { useCms } from "../cms/CmsContext";
import { useLanguage } from "../i18n/LanguageContext";
import CtaSection from "../components/CtaSection";
import UwProjectSection from "../components/UwProjectSection";

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, vis];
}

function CheckIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" style={{ flexShrink: 0, marginTop: "3px" }}>
      <polyline points="3,11 9,17 20,5" stroke="var(--fw-website-primary)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* 1. HERO */
function PageHero() {
  const { t, localizePath } = useLanguage();
  const { cms } = useCms();
  const cmsPage = (cms.pages || []).find(p => p.key === "about") || {};
  const cmsTitle = cmsPage.heroTitle || "";
  const cmsText = cmsPage.heroSubtitle || "";
  return (
    <section style={{ position: "relative", width: "100%", minHeight: "380px", display: "flex", alignItems: "center", overflow: "hidden", background: "#141616" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${cms.hero?.image || heroBg})`, backgroundSize: "cover", backgroundPosition: "center right" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(20,22,22,0.93) 0%, rgba(20,22,22,0.75) 55%, rgba(20,22,22,0.4) 100%)" }} />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8" style={{ paddingTop: "64px", paddingBottom: "64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "24px" }}>
          <Link to={localizePath("/")} style={{ color: "var(--fw-website-primary)", fontSize: "13px", textDecoration: "none", fontWeight: 700, letterSpacing: "0.5px", textTransform: "uppercase" }}>{t("common.home", "Home")}</Link>
          <span style={{ color: "#666", fontSize: "13px" }}>{">"}</span>
          <span style={{ color: "#aaa", fontSize: "13px", fontWeight: 700, letterSpacing: "0.5px", textTransform: "uppercase" }}>{t("aboutPage.breadcrumb", "About")}</span>
        </div>

        <h1 style={{ margin: "0 0 16px 0", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "clamp(28px, 4vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.5px", textTransform: "uppercase" }}>
          {cmsTitle
            ? <span style={{ color: "var(--fw-website-primary)" }}>{cmsTitle}</span>
            : <><span style={{ color: "var(--fw-website-primary)" }}>{t("aboutPage.heroTitle", "METAL ")}</span><span style={{ color: "#fff" }}>{t("aboutPage.heroAccent", "MAKERS")}</span></>}
        </h1>
        <p style={{ margin: 0, color: "#bbb", fontSize: "clamp(14px, 1.6vw, 17px)", lineHeight: 1.6, maxWidth: "520px" }}>
          {cmsText || t("aboutPage.heroText", "FerroWorks guides metal projects from design and engineering to production and installation. Specialists in custom Steel, Stainless Steel and Aluminium.")}
        </p>
        <div style={{ width: "56px", height: "4px", background: "var(--fw-website-primary)", marginTop: "28px", borderRadius: "2px" }} />
      </div>
    </section>
  );
}

/* 2. ONS VERHAAL */
function OnsVerhaal() {
  const [ref, vis] = useInView();
  const { cms } = useCms();
  const { t } = useLanguage();
  const v = (cms.overOns && cms.overOns.verhaal) || {};
  return (
    <section style={{ background: "#f4f4f4", padding: "80px 0" }}>
      <style>{`
        .ov-left { opacity:0; transform:translateX(-36px); transition: opacity .65s ease, transform .65s ease; }
        .ov-img1 { opacity:0; transform:translateY(-24px); transition: opacity .65s .2s ease, transform .65s .2s ease; }
        .ov-img2 { opacity:0; transform:translateY(24px);  transition: opacity .65s .4s ease, transform .65s .4s ease; }
        .ov-sq   { opacity:0; transform:scale(0.4);        transition: opacity .5s .55s ease, transform .5s .55s ease; }
        .ov-on .ov-left, .ov-on .ov-img1, .ov-on .ov-img2, .ov-on .ov-sq { opacity:1; transform:none; }
        @media (max-width: 768px) { .ov-grid { grid-template-columns: 1fr !important; } .ov-photos { height: 300px !important; } }
      `}</style>

      <div ref={ref} className={"max-w-7xl mx-auto px-6 md:px-8 ov-grid " + (vis ? "ov-on" : "")}
        style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: "72px", alignItems: "start" }}>

        <div className="ov-left">
          <p style={{ margin: "0 0 12px 0", color: "var(--fw-website-primary)", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase" }}>{t("aboutPage.storyEyebrow", "OUR STORY")}</p>
          <h2 style={{ margin: "0 0 24px 0", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "clamp(20px, 2.4vw, 30px)", lineHeight: 1.1, textTransform: "uppercase", letterSpacing: "-0.3px" }}>
            <span style={{ color: "var(--fw-website-primary)" }}>{v.title1 || "GEBOUWD OP"}</span><br />
            <span style={{ color: "#1c1c1c" }}>{v.title2 || "VAKMANSCHAP"}</span>
          </h2>
          <p style={{ color: "#555", fontSize: "15px", lineHeight: 1.75, margin: "0 0 18px 0" }}>
            {v.tekst1 || "FerroWorks is een familiebedrijf met meer dan 15 jaar ervaring in metaalmaatwerk. We begeleiden projecten van A tot Z â€” van ontwerp en engineering tot productie, coating en montage op locatie."}
          </p>
          <p style={{ color: "#555", fontSize: "15px", lineHeight: 1.75, margin: "0 0 18px 0" }}>
            {v.tekst2 || "Specialist in maatwerk staal, RVS en aluminium voor industrie, bouw & utiliteit, architectuur & design en maritieme toepassingen."}
          </p>
          <p style={{ color: "#555", fontSize: "15px", lineHeight: 1.75, margin: 0 }}>
            {v.tekst3 || "Heldere afspraken, transparante kosten en Ã©Ã©n aanspreekpunt van begin tot eind. Dat is hoe wij werken."}
          </p>
        </div>

        <div className="ov-photos" style={{ position: "relative", height: "380px" }}>
          {/* delete request: top-right accent square */}
          {/* <div className="ov-sq" style={{ position: "absolute", top: 0, right: 0, width: "80px", height: "80px", background: "var(--fw-website-primary)", zIndex: 1 }} /> */}
          <div className="ov-img1" style={{ position: "absolute", top: 0, left: 0, width: "42%", height: "75%", overflow: "hidden", zIndex: 2, boxShadow: "0 4px 18px rgba(0,0,0,0.13)" }}>
            <img src={v.image1 || imgLandscape} alt="FerroWorks productie" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }} />
          </div>
          <div className="ov-img2" style={{ position: "absolute", bottom: 0, right: 0, width: "56%", height: "62%", overflow: "hidden", zIndex: 3, boxShadow: "0 4px 20px rgba(0,0,0,0.15)" }}>
            <img src={v.image2 || imgPortrait} alt="FerroWorks medewerker" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* 3. STATS */
function StatsRow() {
  const [ref, vis] = useInView(0.15);
  const { cms } = useCms();
  const stats = cms.stats || [];
  return (
    <section style={{ background: "#1c1c1c", padding: "60px 0" }}>
      <style>{`
        .st2-item { opacity:0; transform:translateY(20px); transition: opacity .5s ease, transform .5s ease; }
        .st2-on .st2-item:nth-child(1) { opacity:1; transform:none; transition-delay:.0s; }
        .st2-on .st2-item:nth-child(2) { opacity:1; transform:none; transition-delay:.12s; }
        .st2-on .st2-item:nth-child(3) { opacity:1; transform:none; transition-delay:.24s; }
        .st2-on .st2-item:nth-child(4) { opacity:1; transform:none; transition-delay:.36s; }
      `}</style>
      <div ref={ref} className={"max-w-7xl mx-auto px-6 md:px-8 st2-grid " + (vis ? "st2-on" : "")}
        style={{ display: "grid", gridTemplateColumns: `repeat(${stats.length || 4}, 1fr)`, gap: "32px" }}>
        {stats.map((s, i) => (
          <div key={i} className="st2-item" style={{ borderLeft: "3px solid var(--fw-website-primary)", paddingLeft: "20px" }}>
            <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "clamp(28px, 3vw, 40px)", color: "var(--fw-website-primary)", lineHeight: 1, letterSpacing: "-0.5px" }}>{s.number}</div>
            <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "13px", color: "#fff", textTransform: "uppercase", letterSpacing: "0.3px", marginTop: "6px" }}>{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* 4. WAT FERROWORKS VOOR JE DOET */
const FALLBACK_SERVICES = [
  "Heldere afspraken, zonder verrassingen.",
  "Totaal ontzorgen van ontwerp tot montage.",
  "Reparatie en onderhoud op locatie.",
  "Advies en ondersteuning bij ontwerp en uitvoerbaarheid.",
  "Ã‰Ã©n partner voor het volledige traject.",
  "Maakbaar, praktisch en doordacht.",
  "Transparant in kosten en planning.",
];

function WatWeDoen() {
  const [ref, vis] = useInView();
  const { cms } = useCms();
  const { t } = useLanguage();
  const wwd = (cms.overOns && cms.overOns.watWeDoen) || {};
  const services = wwd.items
    ? (typeof wwd.items === "string" ? wwd.items.split("\n").filter(Boolean) : wwd.items)
    : FALLBACK_SERVICES;
  return (
    <section style={{ background: "#fff", padding: "80px 0" }}>
      <style>{`
        .wwd-left  { opacity:0; transform:translateX(-32px); transition: opacity .6s ease, transform .6s ease; }
        .wwd-right { opacity:0; transform:translateX(32px);  transition: opacity .6s .2s ease, transform .6s .2s ease; }
        .wwd-on .wwd-left, .wwd-on .wwd-right { opacity:1; transform:none; }
        @media (max-width: 768px) { .wwd-grid { grid-template-columns: 1fr !important; } }
      `}</style>

      <div ref={ref} className={"max-w-7xl mx-auto px-6 md:px-8 wwd-grid " + (vis ? "wwd-on" : "")}
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>

        <div className="wwd-left">
          <p style={{ margin: "0 0 12px 0", color: "var(--fw-website-primary)", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase" }}>{t("aboutPage.servicesEyebrow", "OUR SERVICES")}</p>
          <h2 style={{ margin: "0 0 32px 0", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "clamp(22px, 2.6vw, 34px)", textTransform: "uppercase", lineHeight: 1.1, letterSpacing: "-0.3px" }}>
            <span style={{ color: "var(--fw-website-primary)" }}>{t("aboutPage.servicesTitle", "WHAT FERROWORKS")}</span><br />
            <span style={{ color: "#1c1c1c" }}>{t("aboutPage.servicesAccent", "DOES FOR YOU")}</span>
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {services.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                <CheckIcon />
                <span style={{ color: "#555", fontSize: "15px", lineHeight: 1.6 }}>{s}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="wwd-right" style={{ position: "relative" }}>
          {/* delete request: bottom-right accent square */}
          {/* <div className="wwd-accent" style={{ position: "absolute", bottom: "-16px", right: "-16px", width: "64px", height: "64px", background: "var(--fw-website-primary)", zIndex: 0 }} /> */}
          <div style={{ position: "relative", zIndex: 1, overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>
            <img className="wwd-image" src={wwd.image || imgMachine} alt="FerroWorks productie" style={{ width: "100%", height: "340px", objectFit: "cover", objectPosition: "center", display: "block" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* 5. WAT ONS ANDERS MAAKT */
const FALLBACK_DIFFERENTIATORS = [
  { title: "GROOT GENOEG OM REGIE TE VOEREN", desc: "Wij hebben de slagkracht en expertise om technische metaalprojecten volledig te realiseren." },
  { title: "KLEIN GENOEG OM DIRECT TE SCHAKELEN", desc: "Direct contact, snel schakelen en meebewegen met jouw planning." },
  { title: "PERSOONLIJK GENOEG OM VOORUIT TE DENKEN", desc: "We adviseren, optimaliseren en zorgen dat jouw project van begin tot eind klopt." },
];

function WatOnsAnders() {
  const [ref, vis] = useInView();
  const { cms } = useCms();
  const { t } = useLanguage();
  const differentiators = (cms.overOns && cms.overOns.andersItems && cms.overOns.andersItems.length)
    ? cms.overOns.andersItems
    : FALLBACK_DIFFERENTIATORS;
  return (
    <section style={{ background: "#f4f4f4", padding: "80px 0" }}>
      <style>{`
        .woa2-head { opacity:0; transform:translateY(-20px); transition: opacity .55s ease, transform .55s ease; }
        .woa2-card { opacity:0; transform:translateY(28px); transition: opacity .55s ease, transform .55s ease; }
        .woa2-on .woa2-head { opacity:1; transform:none; }
        .woa2-on .woa2-card:nth-child(1) { opacity:1; transform:none; transition-delay:.1s; }
        .woa2-on .woa2-card:nth-child(2) { opacity:1; transform:none; transition-delay:.22s; }
        .woa2-on .woa2-card:nth-child(3) { opacity:1; transform:none; transition-delay:.34s; }
      `}</style>

      <div ref={ref} className={"max-w-7xl mx-auto px-6 md:px-8 " + (vis ? "woa2-on" : "")}>
        <div className="woa2-head" style={{ marginBottom: "48px" }}>
          <p style={{ margin: "0 0 10px 0", color: "var(--fw-website-primary)", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase" }}>{t("aboutPage.whyEyebrow", "WHY FERROWORKS")}</p>
          <h2 style={{ margin: 0, fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "clamp(22px, 2.6vw, 34px)", textTransform: "uppercase", lineHeight: 1.1, letterSpacing: "-0.3px" }}>
            <span style={{ color: "#1c1c1c" }}>{t("aboutPage.whyTitle", "WHAT MAKES US ")}</span><span style={{ color: "var(--fw-website-primary)" }}>{t("aboutPage.whyAccent", "DIFFERENT")}</span>
          </h2>
        </div>

        <div className="fw-three-col-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "32px" }}>
          {differentiators.map((d, i) => (
            <div key={i} className="woa2-card" style={{ background: "#fff", padding: "36px 28px", borderBottom: "4px solid var(--fw-website-primary)" }}>
              {/* delete request: card icon square */}
              {/* <div style={{ width: "40px", height: "40px", background: "var(--fw-website-primary)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                <CheckIcon />
              </div> */}
              <h3 style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "14px", textTransform: "uppercase", letterSpacing: "0.2px", color: "#1c1c1c", margin: "0 0 12px 0", lineHeight: 1.25 }}>{d.title}</h3>
              <p style={{ fontSize: "14px", color: "#666", lineHeight: 1.7, margin: 0 }}>{d.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 7. SECTOREN */
const sectoren = [
  { naam: "Bouw & Utiliteit",    diensten: ["Staalconstructies", "Standaard hekwerken", "Prefab balkons"] },
  { naam: "Industrie",           diensten: ["Machinebouw", "Maatwerk staalconstructies", "IndustriÃ«le installaties", "Laswerkzaamheden op locatie"] },
  { naam: "Architectuur & Design", diensten: ["Design trappen", "Interieur- en exterieur maatwerk"] },
  { naam: "Maritiem",            diensten: ["Jachtbouw"] },
];

function SectorenOverzicht() {
  const [ref, vis] = useInView();
  const { t } = useLanguage();
  const sectoren = [
    ...(t("aboutPage.sectors.0.naam") ? [{ naam: t("aboutPage.sectors.0.naam"), diensten: [t("aboutPage.sectors.0.diensten.0"), t("aboutPage.sectors.0.diensten.1"), t("aboutPage.sectors.0.diensten.2")] }] : []),
    ...(t("aboutPage.sectors.1.naam") ? [{ naam: t("aboutPage.sectors.1.naam"), diensten: [t("aboutPage.sectors.1.diensten.0"), t("aboutPage.sectors.1.diensten.1"), t("aboutPage.sectors.1.diensten.2"), t("aboutPage.sectors.1.diensten.3")] }] : []),
    ...(t("aboutPage.sectors.2.naam") ? [{ naam: t("aboutPage.sectors.2.naam"), diensten: [t("aboutPage.sectors.2.diensten.0"), t("aboutPage.sectors.2.diensten.1")] }] : []),
    ...(t("aboutPage.sectors.3.naam") ? [{ naam: t("aboutPage.sectors.3.naam"), diensten: [t("aboutPage.sectors.3.diensten.0")] }] : []),
  ];
  return (
    <section style={{ background: "#1c1c1c", padding: "80px 0" }}>
      <style>{`
        .so-head { opacity:0; transform:translateY(-20px); transition: opacity .5s ease, transform .5s ease; }
        .so-card { opacity:0; transform:translateY(24px); transition: opacity .5s ease, transform .5s ease; }
        .so-on .so-head { opacity:1; transform:none; }
        .so-on .so-card:nth-child(1) { opacity:1; transform:none; transition-delay:.08s; }
        .so-on .so-card:nth-child(2) { opacity:1; transform:none; transition-delay:.18s; }
        .so-on .so-card:nth-child(3) { opacity:1; transform:none; transition-delay:.28s; }
        .so-on .so-card:nth-child(4) { opacity:1; transform:none; transition-delay:.38s; }
      `}</style>

      <div ref={ref} className={"max-w-7xl mx-auto px-6 md:px-8 " + (vis ? "so-on" : "")}>
        <div className="so-head" style={{ marginBottom: "48px" }}>
          <p style={{ margin: "0 0 10px 0", color: "var(--fw-website-primary)", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase" }}>{t("aboutPage.sectorsEyebrow", "WHAT WE BUILD")}</p>
          <h2 style={{ margin: 0, fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "clamp(22px, 2.6vw, 34px)", textTransform: "uppercase", lineHeight: 1.1, letterSpacing: "-0.3px", color: "#fff" }}>
            {t("aboutPage.sectorsTitle", "OUR ")}<span style={{ color: "var(--fw-website-primary)" }}>{t("aboutPage.sectorsAccent", "SECTORS")}</span>
          </h2>
        </div>

        <div className="fw-four-col-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px" }}>
          {sectoren.map((s, i) => (
            <div key={i} className="so-card" style={{ background: "#2a2a2a", padding: "32px 24px", borderTop: "4px solid var(--fw-website-primary)" }}>
              <h3 style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "16px", textTransform: "uppercase", color: "#fff", margin: "0 0 20px 0", letterSpacing: "-0.2px", lineHeight: 1.2 }}>{s.naam}</h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                {s.diensten.map((d, j) => (
                  <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                    <div style={{ width: "6px", height: "6px", background: "var(--fw-website-primary)", flexShrink: 0, marginTop: "6px" }} />
                    <span style={{ color: "#bbb", fontSize: "13px", lineHeight: 1.5 }}>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 8. CERTIFICERINGEN */
const certs = [
  { code: "VCA",     label: "Veiligheid, gezondheid & milieu" },
  { code: "EN-1090", label: "Staalconstructies" },
  { code: "CE",      label: "Conformiteit & veiligheidsstandaard" },
];

function Certificeringen() {
  const [ref, vis] = useInView();
  const { t } = useLanguage();
  const certs = [
    { code: t("aboutPage.certs.0.code", "VCA"), label: t("aboutPage.certs.0.label", "Safety, health and environment") },
    { code: t("aboutPage.certs.1.code", "EN-1090"), label: t("aboutPage.certs.1.label", "Steel and aluminium structures") },
    { code: t("aboutPage.certs.2.code", "CE"), label: t("aboutPage.certs.2.label", "Conformity and safety standard") },
  ];
  return (
    <section style={{ background: "#fff", padding: "72px 0" }}>
      <style>{`
        .ce2-head { opacity:0; transform:translateY(-18px); transition: opacity .5s ease, transform .5s ease; }
        .ce2-card { opacity:0; transform:translateY(24px); transition: opacity .5s ease, transform .5s ease; }
        .ce2-on .ce2-head { opacity:1; transform:none; }
        .ce2-on .ce2-card:nth-child(1) { opacity:1; transform:none; transition-delay:.08s; }
        .ce2-on .ce2-card:nth-child(2) { opacity:1; transform:none; transition-delay:.2s; }
        .ce2-on .ce2-card:nth-child(3) { opacity:1; transform:none; transition-delay:.32s; }
      `}</style>

      <div ref={ref} className={"max-w-7xl mx-auto px-6 md:px-8 " + (vis ? "ce2-on" : "")}>
        <div className="ce2-head" style={{ marginBottom: "48px" }}>
          <p style={{ margin: "0 0 10px 0", color: "var(--fw-website-primary)", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase" }}>{t("aboutPage.certEyebrow", "OUR CERTIFICATIONS")}</p>
          <h2 style={{ margin: 0, fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "clamp(22px, 2.6vw, 34px)", textTransform: "uppercase", lineHeight: 1.1, letterSpacing: "-0.3px" }}>
            <span style={{ color: "#1c1c1c" }}>{t("aboutPage.certTitle", "CERTIFIED ")}</span><span style={{ color: "var(--fw-website-primary)" }}>{t("aboutPage.certAccent", "VCA, EN-1090 & CE")}</span>
          </h2>
        </div>

        <div className="fw-three-col-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
          {certs.map((c, i) => (
            <div key={i} className="ce2-card" style={{ border: "1.5px solid #e0e0e0", padding: "36px 28px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "10px", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, width: "4px", height: "100%", background: "var(--fw-website-primary)" }} />
              <span style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "26px", color: "#1c1c1c", letterSpacing: "-0.3px" }}>{c.code}</span>
              <span style={{ fontSize: "13px", color: "#777", lineHeight: 1.4 }}>{c.label}</span>
              <div style={{ width: "32px", height: "3px", background: "var(--fw-website-primary)", marginTop: "4px" }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function OverOnsPage() {
  return (
    <>
      <PageHero />
      <OnsVerhaal />
      {/* delete request: stats section */}
      {/* <StatsRow /> */}
      <WatWeDoen />
      <WatOnsAnders />
      <UwProjectSection />
      {/* delete request: sectors section */}
      {/* <SectorenOverzicht /> */}
      <Certificeringen />
      <CtaSection />
    </>
  );
}

