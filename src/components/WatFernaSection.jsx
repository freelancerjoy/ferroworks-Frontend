import { stripHtml } from "./RichTextContent";
import RichTextContent from "./RichTextContent";
import { useCms } from "../cms/CmsContext";

const defaultItems = [
  {
    title: "Heldere afspraken, geen gesprek dat u niet wilde voeren",
    desc: "Vooraf een vaste prijsafspraak en planning. Zo hoeft u zelf nooit aan uw opdrachtgever te hoeven uitleggen waarom het meerwerk werd of uitliep."
  },
  {
    title: "Eén aanspreekpunt van ontwerp tot montage",
    desc: "Geen versnipperde partijen waar u zelf de coördinatie en het risico van draagt. Engineering, productie en montage lopen bij ons als één traject."
  },
  {
    title: "Vooraf doordacht, niet halverwege ontdekt",
    desc: "Wij denken mee over materiaalkeuze en verbindingstechniek vóórdat er geproduceerd wordt. Dat bespaart tijd en geld — en voorkomt dat een keuze pas tijdens productie aan het licht komt."
  },
  {
    title: "Ook na oplevering bereikbaar",
    desc: "Voor onderhoud en herstel aan bestaande staalconstructies blijven wij aanspreekpunt. Geen project dat na de laatste factuur ophoudt te bestaan voor ons."
  }
];

function WatFernaSection() {
  const { cms } = useCms();
  const wf = cms.watFerna || {};
  const items = wf.items && wf.items.length > 0 ? wf.items : defaultItems;

  return (
    <section style={{ background: "#FFFFFF", padding: "90px 0" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div style={{ marginBottom: "44px" }}>
          <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", letterSpacing: "1.2px", textTransform: "uppercase", marginBottom: "12px" }}>
            {wf.eyebrow || "Werkwijze"}
          </div>
          <h2 style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "clamp(24px, 3.2vw, 36px)", lineHeight: 1.1, color: "#111111", textTransform: "uppercase", margin: "0 0 14px 0", letterSpacing: "-0.5px" }}>
            {wf.title || "WAT FERROWORKS VOOR JE DOET"}
          </h2>
          <p style={{ color: "#666666", fontSize: "14.5px", maxWidth: "680px", lineHeight: 1.6, margin: 0 }}>
            {wf.subtitle || "Geen losse deelopdrachten, maar één partij die het hele traject overziet — van eerste schets tot montage op locatie."}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "36px 48px" }}>
          {items.map((item, i) => (
            <div key={i} style={{ borderLeft: "2.5px solid #E31B23", paddingLeft: "18px" }}>
              <h3 style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: "16px", color: "#111111", margin: "0 0 8px 0", lineHeight: 1.35 }}>
                {item.title}
              </h3>
              <p style={{ color: "#666666", fontSize: "13.5px", lineHeight: 1.6, margin: 0 }}>
                {stripHtml(item.desc || item.text)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WatFernaSection;
