import { stripHtml } from "./RichTextContent";
import RichTextContent from "./RichTextContent";
import { useState } from "react";
import { useCms } from "../cms/CmsContext";

export const defaultFaqs = [
  {
    q: "Wat kost een staalconstructie op maat?",
    a: "De kosten hangen af van materiaal (staal, RVS of aluminium), afmetingen, complexiteit van de verbindingen en of montage op locatie nodig is. Een indicatieve richtprijs geven we na een korte intake; bij FerroWorks krijg je vooraf een vaste prijsafspraak, geen verrassingen achteraf.",
    details: [
      "Materiaalkeuze: Staal S235 is kostenefficiënt; RVS 304/316 heeft hogere materiaalkosten maar vereist geen nabehandeling.",
      "Engineering & 3D-tekenwerk: Complexe constructies worden vooraf digitaal getoetst op maakbaarheid.",
      "Conservering & Afwerking: Poedercoating, natlak of thermisch verzinken conform ISO 12944 normen.",
      "Montage op locatie: Eigen montageteam met kraanbegeleiding en VCA-certificering.",
      "Vaste prijsgarantie: Geen onverwacht meerwerk dankzij onze gedetailleerde voorbereiding."
    ]
  },
  {
    q: "Kan ik mijn bestaande balkon laten vergroten of uitbreiden?",
    a: "Ja, we beoordelen eerst de bestaande constructie en het draagvermogen, en ontwerpen een uitbreiding die daarop aansluit — inclusief benodigde omkadering.",
    details: [
      "Constructieve inspectie: We beoordelen de gevelverankering en draagkracht ter plaatse.",
      "Aansluitend ontwerp: Het nieuwe stalen frame sluit naadloos aan op de bestaande architectuur.",
      "Veiligheid & Normering: Volledig berekend conform de geldende bouwbesluit- en veiligheidseisen.",
      "Afwerking op maat: Keuze uit bijpassende balustrades, spijlenhekwerken of glazen panelen."
    ]
  },
  {
    q: "Maken jullie complete stalen balkonconstructies op maat?",
    a: "Ja, van ontwerp en engineering tot productie en montage op locatie, volledig op maat en EN-1090 gecertificeerd.",
    details: [
      "Zowel vrijhangende balkons als constructies op standaards/kolommen.",
      "Inclusief vloerkeuze: roostervloeren, composiet dekdelen of hardhouten afwerking.",
      "Geleverd met CE-markering conform EN-1090-2 (executieklasse EXC2).",
      "Volledige ontzorging: van vergunningstekening tot uiteindelijke oplevering."
    ]
  },
  {
    q: "Is FerroWorks, als relatief jong bedrijf, betrouwbaar genoeg voor mijn project?",
    a: "FerroWorks is opgericht in 2025, maar het team heeft samen ruim 15 jaar ervaring in de staal- en jachtbouw. Wij werken met vaste certificeringen (VCA, EN-1090, CE) en tonen resultaten met concrete cijfers uit eigen projecten, in plaats van beloftes over bedrijfsleeftijd.",
    details: []
  },
  {
    q: "Wat gebeurt er als de planning onder druk komt te staan?",
    a: "Wij houden u tussentijds op de hoogte tijdens het traject, zodat u niet pas bij de deadline verrast wordt. Waar nodig schalen wij capaciteit op via ons netwerk van vakmensen, zodat een deadline die voor u telt ook wordt gehaald.",
    details: []
  }
];

function FaqSection() {
  const { cms } = useCms();
  const [openIndexes, setOpenIndexes] = useState({});

  const toggleFaq = (index) => {
    setOpenIndexes((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const rawFaqs = cms.faq && cms.faq.length > 0 ? cms.faq : defaultFaqs;
  const faqs = rawFaqs.map((f, idx) => ({
    q: f.q || f.question || f.title,
    a: f.a || f.answer || f.body || f.text,
    details: f.details || defaultFaqs[idx]?.details || []
  }));

  return (
    <section style={{ background: "#FFFFFF", padding: "0 0 90px 0" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div style={{ marginBottom: "32px" }}>
          <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", letterSpacing: "1.2px", textTransform: "uppercase", marginBottom: "12px" }}>
            {cms.faqSection?.eyebrow || "Veelgestelde vragen"}
          </div>
          <h2 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "clamp(24px, 3.2vw, 36px)", lineHeight: 1.1, color: "#111111", textTransform: "uppercase", margin: "0 0 12px 0" }}>
            {cms.faqSection?.title || "WAT KLANTEN ONS VAAK VRAGEN"}
          </h2>
          <p style={{ color: "#777777", fontSize: "14px", margin: 0 }}>
            {cms.faqSection?.subtitle || "Directe, volledige antwoorden — zichtbaar voor bezoekers én leesbaar voor zoekmachines en AI-assistenten."}
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "28px", borderTop: "2px solid #EAEAEA", paddingTop: "32px" }}>
          {faqs.map((faq, i) => {
            const isOpen = !!openIndexes[i];

            return (
              <div
                key={i}
                style={{
                  borderBottom: i !== faqs.length - 1 ? "1px solid #F0F0F0" : "none",
                  paddingBottom: "24px"
                }}
              >
                <div
                  onClick={() => toggleFaq(i)}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    cursor: "pointer",
                    gap: "16px"
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)",
                      fontWeight: 900,
                      fontSize: "15px",
                      color: "#111111",
                      margin: "0 0 8px 0",
                      lineHeight: 1.3
                    }}
                  >
                    {faq.q}
                  </h3>
                  <span
                    style={{
                      fontSize: "18px",
                      color: "#E31B23",
                      fontWeight: 700,
                      lineHeight: 1,
                      transform: isOpen ? "rotate(45deg)" : "none",
                      transition: "transform 0.2s ease"
                    }}
                  >
                    +
                  </span>
                </div>

                <p style={{ color: "#666666", fontSize: "13.5px", lineHeight: 1.6, margin: "0 0 14px 0", maxWidth: "880px" }}>
                  {stripHtml(faq.a)}
                </p>

                {isOpen && faq.details && faq.details.length > 0 && (
                  <div
                    style={{
                      background: "#F8F8F6",
                      borderLeft: "3px solid #E31B23",
                      padding: "16px 20px",
                      margin: "12px 0 16px 0",
                      maxWidth: "880px"
                    }}
                  >
                    <div style={{ fontFamily: "Arial Black, Arial, sans-serif", fontSize: "11px", textTransform: "uppercase", color: "#111111", marginBottom: "8px", letterSpacing: "0.5px" }}>
                      Belangrijke details &amp; specificaties:
                    </div>
                    <ul style={{ margin: 0, paddingLeft: "18px", color: "#555555", fontSize: "13px", lineHeight: 1.7 }}>
                      {faq.details.map((item, dIdx) => (
                        <li key={dIdx} style={{ marginBottom: "4px" }}>
                          {stripHtml(item)}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => toggleFaq(i)}
                  style={{
                    color: "#FFFFFF",
                    background: "#E31B23",
                    border: "none",
                    padding: "6px 14px",
                    fontSize: "11px",
                    fontFamily: "Arial Black, Arial, sans-serif",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    letterSpacing: "0.4px",
                    cursor: "pointer",
                    borderRadius: "2px",
                    transition: "opacity 0.2s ease"
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  {isOpen ? "− Sluit antwoord" : "+ Volledige antwoord"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
