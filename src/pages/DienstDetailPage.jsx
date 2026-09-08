import { useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import imgAbout1 from "../assets/about/about-us1.jpeg";
import imgAbout2 from "../assets/about/about-us2.jpeg";
import imgAbout3 from "../assets/about/about-us3.jpeg";
import imgMachine from "../assets/over-ons1.png";
import imgLandscape from "../assets/over-ons2.png";
import { useCms } from "../cms/CmsContext";
import { useLanguage } from "../i18n/LanguageContext";
import CtaSection from "../components/CtaSection";
import RichTextContent, { stripHtml } from "../components/RichTextContent";

const FALLBACK_IMAGES = {
  engineering: imgAbout1,
  productie: imgMachine,
  coating: imgLandscape,
  montage: imgAbout2,
  reparatie: imgAbout3,
};

const SERVICE_DATA = {
  engineering: {
    id: "engineering",
    slug: "engineering",
    nr: "01",
    title: "Engineering & Ontwerp",
    subtitle: "Van eerste schets tot goedgekeurde productietekening",
    image: imgAbout1,
    intro: "Een goed metaalproject begint niet in de werkplaats — het begint op de tekentafel. Bij FerroWorks beschikken we over een eigen engineeringsafdeling die uw idee of specificatie omzet naar een volledig uitgewerkte, maakbare productietekening. We denken actief mee over de beste constructieve oplossing, de juiste materiaalkeuze en eventuele kostenbesparingen.",
    sections: [
      {
        title: "Van schets tot goedgekeurde productietekening",
        text: "Of u nu aankomt met een gedetailleerde constructietekening, een ruwe schets op papier of enkel een idee — wij werken het uit. We stellen gerichte vragen om uw toepassing, belasting, omgeving en eindgebruik goed te begrijpen. Vervolgens werken onze engineers de productietekeningen uit in 2D of 3D, afhankelijk van de complexiteit."
      },
      {
        title: "Wat wij bieden in de ontwerpfase",
        bullets: [
          "2D- en 3D-modellering via moderne CAD/CAM software",
          "Constructieve berekeningen en toetsing conform Eurocode en NEN-EN 1090",
          "Materiaalkeuze en advies: staal (S235/S355), RVS (304/316) of aluminium",
          "Kostenadvies en slimme optimalisatie in het ontwerp",
          "Toetsing op maakbaarheid vóórdat de productie start",
          "Heldere revisierondes en goedkeuringsproces met de opdrachtgever",
          "As-built revisietekeningen na montage op locatie"
        ]
      },
      {
        title: "Heeft u al een bestaande tekening?",
        text: "Geen enkel probleem — we reviewen uw bestaande tekeningen op maakbaarheid, normconformiteit (EN-1090) en eventuele verbeterpunten. We passen tekeningen aan waar nodig en zorgen dat de uiteindelijke productietekening overeenkomt met wat u wilt en wat onze werkplaats exact kan maken."
      },
      {
        quote: "Een uur extra aandacht in het ontwerp bespaart een dag in de productie."
      },
      {
        title: "Directe afstemming met uw architect of constructeur",
        text: "Werkt u met een extern constructiebureau of architect? Dan stemmen wij direct met hen af. We brengen de uitvoerbaarheid in vanuit de fabrikant — zodat wat op papier staat ook daadwerkelijk veilig, duurzaam en efficiënt gebouwd kan worden."
      }
    ],
    checklist: [
      "2D- en 3D-tekeningen (CAD/CAM)",
      "Constructieve berekeningen & toetsing",
      "Materiaalkeuze en kostenadvies",
      "Toetsing op maakbaarheid",
      "Goedkeuringsproces met de opdrachtgever"
    ],
    tags: ["Engineering", "CAD", "Ontwerp", "Tekeningen", "EN-1090"]
  },
  productie: {
    id: "productie",
    slug: "productie",
    nr: "02",
    title: "Productie in eigen beheer",
    subtitle: "Volledig machinepark, gecertificeerde lassers, totale kwaliteitscontrole",
    image: imgMachine,
    intro: "In de werkplaats van FerroWorks in Boskoop ziet u vakmanschap in actie. Onze eigen machinisten, lassers en metaalbewerkers verwerken staal, RVS en aluminium tot constructies die op de millimeter nauwkeurig aansluiten op uw specificaties. Geen tussenpersonen, geen kwaliteitsverlies — volledige controle van begin tot eind.",
    sections: [
      {
        title: "Ons moderne machinepark",
        text: "We beschikken over moderne machines voor het gehele bewerkingstraject: van zaag en lasersnijder tot knipmachine, buigpers en geavanceerde lasapparatuur. Dit stelt ons in staat om zowel enkelstuks als series efficiënt en nauwkeurig te produceren."
      },
      {
        title: "Mogelijkheden & Bewerkingen",
        bullets: [
          "Bandzaag en cirkelzaag voor staal, RVS en aluminium profielen",
          "Lasersnijwerk met hoge nauwkeurigheid en minimale maattoleranties",
          "Knipmachine en afkantpers voor complex plaatwerk",
          "Buigen en walsen van buizen, kokers en profielen",
          "Nauwkeurig boren, soevereinen, tappen en frezen",
          "Prefab-productie en maatwerk in enkele stuks én middelgrote series"
        ]
      },
      {
        title: "Gecertificeerd laswerk conform EN-1090",
        text: "Al onze lassers zijn gecertificeerd en werken conform de Europese norm EN-1090 (executieklasse EXC2). We beheersen MIG/MAG-, TIG- en WIG-lassen voor constructiestaal, roestvast staal en aluminium. Elk laswerk wordt tijdens en na productie visueel en maatvast gecontroleerd."
      },
      {
        quote: "Eigen productie betekent geen verrassingen — wij zijn verantwoordelijk van eerste zaagsnede tot laatste las."
      },
      {
        title: "Materialen & Kwaliteitsborging",
        text: "We verwerken constructiestaal (S235/S355/S420), roestvast staal (AISI 304, AISI 316L, duplex) en aluminium (6060, 6082, 5083). We leveren bij oplevering desgewenst materiaalcertificaten (EN 10204 3.1) en een volledig CE-prestatieverklaring dossier."
      }
    ],
    checklist: [
      "Zaag- en lasersnijwerk",
      "Boren, frezen en knippen",
      "Gecertificeerd lassen (MIG/MAG, TIG)",
      "Buigen en walsen van profielen",
      "Prefab-productie en maatwerk in alle series"
    ],
    tags: ["Productie", "Lassen", "Machinepark", "EN-1090", "Werkplaats"]
  },
  coating: {
    id: "coating",
    slug: "coating",
    nr: "03",
    title: "Coating & Afwerking",
    subtitle: "De juiste bescherming en uitstraling voor uw constructie",
    image: imgLandscape,
    intro: "De coating is het laatste — en een van de belangrijkste — onderdelen van het productieproces. Het beschermt de constructie tegen corrosie, slijtage en weersinvloeden, en bepaalt mede de esthetische uitstraling. FerroWorks adviseert u over de meest geschikte coatingmethode en verzorgt de uitvoering conform ISO 12944.",
    sections: [
      {
        title: "Welke coatingmethode past bij uw project?",
        text: "De keuze voor een coating hangt af van meerdere factoren: de corrosieklasse (C1 t/m C5), de gewenste levensduur, het basismateriaal en het beoogde gebruik. We adviseren u proactief en transparant over de beste behandeling voor uw toepassing."
      },
      {
        title: "Onze behandelingsmethoden",
        bullets: [
          "Stralen tot Sa2,5 voor optimale reinheid en hechting",
          "Zinkrijke of epoxy grondlagen voor maximale corrosiebescherming",
          "Natlakken — ideaal voor zware constructies en maritieme C4/C5 omgevingen",
          "Poedercoating — krasbestendig, egaal en leverbaar in alle RAL-kleuren",
          "Thermisch verzinken (galvaniseren) conform NEN-EN-ISO 1461 voor langdurige buitenbescherming",
          "RVS beitsen en passiveren voor optimale corrosieweerstand en hygiëne"
        ]
      },
      {
        quote: "Een goede coating kost geld eenmalig. Een slechte coating kost u elke paar jaar opnieuw."
      },
      {
        title: "Kwaliteitscontrole conform ISO 12944",
        text: "Alle coatingsystemen worden strikt volgens de geldende normen aangebracht en gedocumenteerd. We voeren laagdikte-metingen en hechtingstests uit om de gegarandeerde levensduur te waarborgen."
      }
    ],
    checklist: [
      "Stralen tot Sa2,5 reinheid",
      "Corrosiewerende grondlagen",
      "Natlak & Poedercoating in RAL-kleuren",
      "Thermisch verzinken volgens NEN-EN-ISO 1461",
      "Coatingrapportage en diktemetingen"
    ],
    tags: ["Coating", "Poedercoating", "Verzinken", "ISO 12944", "Afwerking"]
  },
  montage: {
    id: "montage",
    slug: "montage",
    nr: "04",
    title: "Montage op locatie",
    subtitle: "Eigen montageploeg — van prefab transport tot veilige oplevering",
    image: imgAbout2,
    intro: "Een vakkundige constructie verdient ook een vlekkeloze montage. FerroWorks beschikt over een eigen montageteam dat uw project op locatie monteert — veilig, nauwkeurig en volgens de afgesproken planning. Van trappen en balustrades tot zware staalconstructies: wij regelen het van A tot Z.",
    sections: [
      {
        title: "VCA-gecertificeerd montageteam",
        text: "Onze monteurs zijn VCA-gecertificeerd en hebben ruime ervaring op bouwplaatsen, industrieterreinen en bij particulieren. Ze brengen professioneel gereedschap, hef- en hijsmiddelen mee en zorgen voor een veilige, gecontroleerde werkomgeving."
      },
      {
        title: "Wat onze monteurs voor u verzorgen",
        bullets: [
          "Montage van staal-, RVS- en aluminiumconstructies",
          "Kraanbegeleiding en coördinatie van zwaar hijswerk",
          "Aansluitlassen en pasmaken direct op locatie",
          "Veilig werken op hoogte met goedgekeurd materieel",
          "Afstemming met hoofdaannemers, opzichters en nevenaannemers",
          "Grondige eindinspectie voor definitieve oplevering"
        ]
      },
      {
        quote: "Wij leveren niet aan de poort — wij leveren op locatie, vakkundig gemonteerd en opgeleverd."
      },
      {
        title: "Compleet Opleverdossier",
        text: "Bij oplevering ontvangt u alle benodigde documentatie: as-built tekeningen, materiaalcertificaten (EN 10204 3.1 of 3.2), lasrapporten en de officiële CE-prestatieverklaring conform EN-1090."
      }
    ],
    checklist: [
      "Eigen montageploeg (VCA gecertificeerd)",
      "Montage staal, RVS en aluminium",
      "Kraanwerk & logistieke begeleiding",
      "Veilige verankering en stelwerk",
      "Eindinspectie & CE-opleverdossier"
    ],
    tags: ["Montage", "VCA", "Hijswerk", "Oplevering", "Bouwplaats"]
  },
  reparatie: {
    id: "reparatie",
    slug: "reparatie",
    nr: "05",
    title: "Reparatie & Onderhoud",
    subtitle: "Snel ter plaatse — ook voor spoedreparaties en constructief herstel",
    image: imgAbout3,
    intro: "Staal- en metaalconstructies zijn oersterk, maar door slijtage, schade of corrosie kan er onderhoud nodig zijn. FerroWorks voert reparaties snel en vakkundig uit, zowel in onze werkplaats in Boskoop als direct bij u op locatie.",
    sections: [
      {
        title: "Welke reparaties voeren wij uit?",
        text: "We verzorgen zowel constructieve reparaties (gescheurde lassen, verbogen balken, verzwakte verbindingen) als optisch herstel van coatings en hekwerken."
      },
      {
        title: "Onze hersteldiensten",
        bullets: [
          "Lasreparaties in staal, RVS en aluminium",
          "Herstel van aanrijdschade en constructieve versterkingen",
          "Vervangen van versleten scharnieren, bouten en loopdelen",
          "Corrosiebehandeling en plaatselijk bijwerken van coatings",
          "Spoedservice bij acute veiligheidsrisico's op industriële sites of bouwplaatsen"
        ]
      },
      {
        quote: "Stilstand kost geld. Wij zorgen dat uw constructie weer snel en veilig operationeel is."
      },
      {
        title: "Preventief Onderhoud",
        text: "Voorkomen is beter dan genezen. We bieden ook periodieke inspecties en preventief onderhoud aan om de levensduur van uw constructies aanzienlijk te verlengen en onverwachte uitval te voorkomen."
      }
    ],
    checklist: [
      "Lasreparaties in staal, RVS en aluminium",
      "Structurele versterkingen op maat",
      "Mobiele lassers & snelle responstijd",
      "Herstel van coating en corrosiebescherming",
      "Inspectierapport na herstelwerkzaamheden"
    ],
    tags: ["Reparatie", "Onderhoud", "Spoedservice", "Laswerk", "Herstel"]
  }
};

function normalizeSlug(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getAllServices(cms) {
  const defaults = Object.values(SERVICE_DATA);
  if (!cms?.diensten || cms.diensten.length === 0) {
    return defaults;
  }

  // Map each known default service with its matching CMS item
  const mappedDefaults = defaults.map((def) => {
    const cmsItem = cms.diensten.find((d) => {
      const dSlug = normalizeSlug(d.slug || d.id || d.title);
      return dSlug === def.slug || dSlug.startsWith(def.slug) || def.slug.startsWith(dSlug);
    });

    if (!cmsItem) return def;

    return {
      ...def,
      title: stripHtml(cmsItem.title) || def.title,
      subtitle: stripHtml(cmsItem.subtitle) || def.subtitle,
      intro: stripHtml(cmsItem.excerpt || cmsItem.body || cmsItem.desc || cmsItem.intro) || def.intro,
      body: cmsItem.body || def.body || "",
      image: cmsItem.image || def.image,
      nr: cmsItem.nr || def.nr,
      checklist: (cmsItem.checklist && Array.isArray(cmsItem.checklist) && cmsItem.checklist.length > 0)
        ? cmsItem.checklist.map(stripHtml)
        : (typeof cmsItem.checklist === "string" && cmsItem.checklist.trim()
            ? cmsItem.checklist.split("\n").map(s => s.trim()).filter(Boolean)
            : def.checklist),
    };
  });

  // Append any extra services added via CMS that are not in defaults
  const extraServices = cms.diensten
    .filter((d) => {
      const dSlug = normalizeSlug(d.slug || d.id || d.title);
      return !defaults.some((def) => dSlug === def.slug || dSlug.startsWith(def.slug) || def.slug.startsWith(dSlug));
    })
    .map((cmsItem, idx) => ({
      slug: normalizeSlug(cmsItem.slug || cmsItem.id || cmsItem.title),
      id: normalizeSlug(cmsItem.slug || cmsItem.id || cmsItem.title),
      nr: cmsItem.nr || String(defaults.length + idx + 1).padStart(2, "0"),
      title: stripHtml(cmsItem.title),
      subtitle: stripHtml(cmsItem.subtitle),
      intro: stripHtml(cmsItem.excerpt || cmsItem.body || cmsItem.desc || cmsItem.intro),
      body: cmsItem.body || "",
      image: cmsItem.image,
      checklist: typeof cmsItem.checklist === "string"
        ? cmsItem.checklist.split("\n").map(s => s.trim()).filter(Boolean)
        : (Array.isArray(cmsItem.checklist) ? cmsItem.checklist.map(stripHtml) : []),
      sections: [],
    }));

  return [...mappedDefaults, ...extraServices];
}

function DienstHero({ dienst }) {
  const { localizePath } = useLanguage();
  const image = dienst.image || FALLBACK_IMAGES[dienst.slug || dienst.id] || imgAbout1;

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        minHeight: "380px",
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
          backgroundImage: `url(${image})`,
          backgroundSize: "cover",
          backgroundPosition: "center right",
          backgroundRepeat: "no-repeat"
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(90deg, rgba(11,19,30,0.96) 0%, rgba(11,19,30,0.90) 45%, rgba(11,19,30,0.65) 80%, rgba(11,19,30,0.3) 100%)"
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8">
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px", flexWrap: "wrap", fontSize: "12px", fontFamily: "Arial, sans-serif" }}>
          <Link to={localizePath("/")} style={{ color: "#E31B23", textDecoration: "none", fontWeight: 700, textTransform: "uppercase" }}>
            Home
          </Link>
          <span style={{ color: "#777777" }}>&gt;</span>
          <Link to={localizePath("/diensten")} style={{ color: "#E31B23", textDecoration: "none", fontWeight: 700, textTransform: "uppercase" }}>
            Diensten
          </Link>
          <span style={{ color: "#777777" }}>&gt;</span>
          <span style={{ color: "#CCCCCC", textTransform: "uppercase" }}>{dienst.title}</span>
        </div>

        <div style={{ marginBottom: "14px" }}>
          <span
            style={{
              background: "#E31B23",
              color: "#FFFFFF",
              fontFamily: "Arial Black, Arial, sans-serif",
              fontWeight: 900,
              fontSize: "11px",
              letterSpacing: "1px",
              textTransform: "uppercase",
              padding: "4px 12px",
              display: "inline-block",
              borderRadius: "2px"
            }}
          >
            {dienst.nr || "01"} — DIENST
          </span>
        </div>

        <h1
          style={{
            margin: "0 0 16px 0",
            fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)",
            fontWeight: 900,
            fontSize: "clamp(28px, 4vw, 52px)",
            lineHeight: 1.05,
            letterSpacing: "-0.5px",
            textTransform: "uppercase",
            color: "#FFFFFF",
            maxWidth: "820px"
          }}
        >
          {dienst.title}
        </h1>

        <p
          style={{
            margin: 0,
            color: "#DDDDDD",
            fontSize: "15px",
            lineHeight: 1.6,
            maxWidth: "600px"
          }}
        >
          {dienst.subtitle}
        </p>
      </div>
    </section>
  );
}

function DienstBody({ dienst, allServices = [] }) {
  const { localizePath } = useLanguage();
  const hasCustomBody = Boolean(dienst.body && dienst.body.trim().length > 0);
  const sections = dienst.sections || [];

  return (
    <section style={{ background: "#FBFBFA", padding: "70px 0 90px 0" }}>
      <style>{`
        .dienst-detail-layout {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 56px;
          align-items: start;
        }
        .dienst-detail-article {
          background: #FFFFFF;
          border: 1px solid #EAEAEA;
          padding: 48px;
          border-radius: 2px;
        }
        .dienst-detail-article h2 {
          font-family: var(--fw-website-heading-font, 'Arial Black', sans-serif);
          font-weight: 900;
          font-size: clamp(17px, 2vw, 22px);
          text-transform: uppercase;
          letter-spacing: -0.2px;
          color: #111111;
          margin: 32px 0 14px 0;
          line-height: 1.25;
        }
        .dienst-detail-article p {
          color: #555555;
          font-size: 15px;
          line-height: 1.75;
          margin: 0 0 16px 0;
        }
        .dienst-detail-article ul {
          margin: 12px 0 20px 0;
          padding-left: 20px;
          color: #555555;
          font-size: 14.5px;
          line-height: 1.6;
        }
        .dienst-detail-article li {
          margin-bottom: 8px;
        }
        .dienst-detail-article blockquote {
          background: #0B131E;
          border-left: 4px solid #E31B23;
          margin: 28px 0;
          padding: 24px 28px;
          font-family: var(--fw-website-heading-font, 'Arial Black', sans-serif);
          font-weight: 900;
          font-size: clamp(14px, 1.5vw, 17px);
          color: #FFFFFF;
          line-height: 1.45;
          font-style: italic;
          text-transform: uppercase;
        }
        @media (max-width: 900px) {
          .dienst-detail-layout {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
          .dienst-detail-article {
            padding: 24px 18px !important;
          }
        }
      `}</style>
      <div className="max-w-7xl mx-auto px-6 md:px-8 dienst-detail-layout">
        {/* Main article */}
        <article className="dienst-detail-article">
          {/* Intro lead */}
          {dienst.intro && (
            <div
              style={{
                fontSize: "16.5px",
                color: "#333333",
                borderLeft: "4px solid #E31B23",
                paddingLeft: "20px",
                marginBottom: "36px",
                lineHeight: 1.75,
                fontFamily: "Georgia, serif"
              }}
            >
              {dienst.intro}
            </div>
          )}

          {/* Dynamic Rich Text Body from CMS */}
          {hasCustomBody ? (
            <RichTextContent content={dienst.body} />
          ) : (
            sections.map((sec, i) => (
              <div key={i} style={{ marginBottom: "28px" }}>
                {sec.title && (
                  <h2>{sec.title}</h2>
                )}

                {sec.text && (
                  <p>{stripHtml(sec.text)}</p>
                )}

                {sec.bullets && (
                  <ul style={{ margin: "12px 0 20px 0", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
                    {sec.bullets.map((b, j) => (
                      <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: "10px", color: "#555555", fontSize: "14.5px", lineHeight: 1.6 }}>
                        <span style={{ color: "#E31B23", fontWeight: 900, fontSize: "14px", lineHeight: 1.4, flexShrink: 0 }}>✓</span>
                        <span>{stripHtml(b)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.quote && (
                  <blockquote>"{sec.quote}"</blockquote>
                )}
              </div>
            ))
          )}

          {/* Tags */}
          {dienst.tags && (
            <div style={{ marginTop: "36px", paddingTop: "24px", borderTop: "1px solid #EAEAEA" }}>
              <span style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", color: "#888888", marginRight: "12px" }}>
                Tags:
              </span>
              {dienst.tags.map((tag, i) => (
                <span
                  key={i}
                  style={{
                    display: "inline-block",
                    background: "#F4F4F4",
                    color: "#444444",
                    fontSize: "11.5px",
                    fontWeight: 700,
                    padding: "4px 10px",
                    marginRight: "6px",
                    marginBottom: "6px",
                    borderRadius: "2px"
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Back link */}
          <div style={{ marginTop: "28px", paddingTop: "20px", borderTop: "1px solid #EAEAEA" }}>
            <Link
              to={localizePath("/diensten")}
              style={{
                color: "#111111",
                fontFamily: "Arial Black, Arial, sans-serif",
                fontSize: "12px",
                textTransform: "uppercase",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px"
              }}
            >
              &larr; Terug naar overzicht diensten
            </Link>
          </div>
        </article>

        {/* Sidebar */}
        <Sidebar dienst={dienst} allServices={allServices} />
      </div>
    </section>
  );
}

function Sidebar({ dienst, allServices = [] }) {
  const { localizePath } = useLanguage();
  const others = allServices.filter((d) => (d.slug || d.id) !== (dienst.slug || dienst.id));
  const checklist = dienst.checklist || [];

  return (
    <aside style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      {/* Checklist card */}
      {checklist.length > 0 && (
        <div style={{ background: "#0B131E", padding: "28px 24px", color: "#FFFFFF", borderTop: "3px solid #E31B23" }}>
          <h3
            style={{
              fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)",
              fontWeight: 900,
              fontSize: "13px",
              textTransform: "uppercase",
              letterSpacing: "1px",
              color: "#FFFFFF",
              margin: "0 0 16px 0"
            }}
          >
            WAT WIJ <span style={{ color: "#E31B23" }}>LEVEREN</span>
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {checklist.map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                <span style={{ color: "#E31B23", fontWeight: 900, fontSize: "14px", lineHeight: 1 }}>✓</span>
                <span style={{ color: "#DDDDDD", fontSize: "13px", lineHeight: 1.5 }}>{stripHtml(item)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CTA card */}
      <div style={{ background: "#FFFFFF", padding: "28px 24px", border: "1px solid #EAEAEA" }}>
        <h4
          style={{
            fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)",
            fontWeight: 900,
            fontSize: "13px",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            color: "#111111",
            margin: "0 0 10px 0"
          }}
        >
          OFFERTE AANVRAGEN
        </h4>
        <p style={{ color: "#666666", fontSize: "13px", lineHeight: 1.6, margin: "0 0 20px 0" }}>
          Interesse in {dienst.title.toLowerCase()}? Neem direct contact met ons op — we reageren binnen 24 uur.
        </p>
        <Link
          to={localizePath("/contact")}
          className="fw-btn fw-btn-primary"
          style={{
            display: "block",
            textAlign: "center",
            fontFamily: "Arial, sans-serif",
            fontWeight: 700,
            fontSize: "12px",
            textTransform: "uppercase",
            letterSpacing: "1px",
            padding: "14px 20px",
            borderRadius: "40px",
            textDecoration: "none",
            marginBottom: "12px"
          }}
        >
          NEEM CONTACT OP
        </Link>
        <a
          href="tel:+31620875037"
          style={{
            display: "block",
            textAlign: "center",
            fontFamily: "Arial, sans-serif",
            fontWeight: 700,
            fontSize: "12.5px",
            color: "#777777",
            textDecoration: "none"
          }}
        >
          +31 (6) 20 87 50 37
        </a>
      </div>

      {/* Other services */}
      <div style={{ background: "#FFFFFF", border: "1px solid #EAEAEA", padding: "24px" }}>
        <h4
          style={{
            fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)",
            fontWeight: 900,
            fontSize: "12px",
            textTransform: "uppercase",
            letterSpacing: "1px",
            color: "#111111",
            margin: "0 0 16px 0",
            paddingBottom: "10px",
            borderBottom: "2px solid #E31B23"
          }}
        >
          ANDERE DIENSTEN
        </h4>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {others.map((d, i) => (
            <Link
              key={d.slug || d.id || i}
              to={localizePath(`/diensten/${d.slug || d.id}`)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px 0",
                borderBottom: "1px solid #F2F2F2",
                textDecoration: "none",
                color: "#111111"
              }}
            >
              <span
                style={{
                  background: "#0B131E",
                  color: "#E31B23",
                  fontFamily: "Arial Black, Arial, sans-serif",
                  fontWeight: 900,
                  fontSize: "10px",
                  padding: "3px 6px"
                }}
              >
                {d.nr || String(i + 1).padStart(2, "0")}
              </span>
              <span style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: "13px", lineHeight: 1.3 }}>
                {d.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}

function MeerDiensten({ currentSlug, allServices = [] }) {
  const { localizePath } = useLanguage();
  const related = allServices.filter((d) => (d.slug || d.id) !== currentSlug).slice(0, 3);

  return (
    <section style={{ background: "#0B131E", padding: "70px 0", color: "#FFFFFF" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "36px", flexWrap: "wrap", gap: "16px" }}>
          <h2 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "clamp(18px, 2vw, 24px)", textTransform: "uppercase", margin: 0 }}>
            ANDERE <span style={{ color: "#E31B23" }}>DIENSTEN</span>
          </h2>
          <Link
            to={localizePath("/diensten")}
            style={{
              fontFamily: "Arial Black, Arial, sans-serif",
              fontWeight: 900,
              fontSize: "11.5px",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              color: "#E31B23",
              textDecoration: "none"
            }}
          >
            ALLE DIENSTEN &rarr;
          </Link>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
          {related.map((d, idx) => (
            <Link
              key={d.slug || d.id || idx}
              to={localizePath(`/diensten/${d.slug || d.id}`)}
              style={{
                textDecoration: "none",
                background: "#111C2A",
                border: "1px solid rgba(255,255,255,0.08)",
                display: "block"
              }}
            >
              <div style={{ overflow: "hidden", height: "170px" }}>
                <img
                  src={d.image || FALLBACK_IMAGES[d.slug || d.id] || imgAbout1}
                  alt={d.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
              <div style={{ padding: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                  <span style={{ background: "#E31B23", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "9px", letterSpacing: "1px", textTransform: "uppercase", color: "#FFFFFF", padding: "3px 8px", borderRadius: "2px" }}>
                    {d.nr || "01"}
                  </span>
                </div>
                <h3 style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: "15px", color: "#FFFFFF", margin: "0 0 8px 0" }}>
                  {d.title}
                </h3>
                <p style={{ color: "#888888", fontSize: "12.5px", lineHeight: 1.55, margin: "0 0 12px 0" }}>
                  {(d.subtitle || d.intro || "").substring(0, 85)}...
                </p>
                <span style={{ color: "#E31B23", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "11px", textTransform: "uppercase" }}>
                  MEER INFORMATIE &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function DienstDetailPage() {
  const { slug } = useParams();
  const { cms } = useCms();
  const navigate = useNavigate();
  const { localizePath } = useLanguage();

  const normalized = normalizeSlug(slug);
  const allServices = getAllServices(cms);

  const dienst = allServices.find(
    (d) => normalizeSlug(d.slug || d.id) === normalized || normalizeSlug(d.title).includes(normalized) || normalized.includes(normalizeSlug(d.slug || d.id))
  ) || allServices[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  if (!dienst) return null;

  return (
    <>
      <DienstHero dienst={dienst} />
      <DienstBody dienst={dienst} allServices={allServices} />
      <MeerDiensten currentSlug={dienst.slug || dienst.id} allServices={allServices} />
      <CtaSection />
    </>
  );
}
