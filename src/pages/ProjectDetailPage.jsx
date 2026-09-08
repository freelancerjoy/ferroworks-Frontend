import RichTextContent from "../components/RichTextContent";
﻿import { Link, useParams, Navigate } from "react-router-dom";
import { useCms } from "../cms/CmsContext";
import { useLanguage } from "../i18n/LanguageContext";
import CtaSection from "../components/CtaSection";
import { getProjects, PROJECT_IMAGES } from "./ProjectenPage";

function cleanText(val) {
  return String(val || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const { cms } = useCms();
  const { localizePath } = useLanguage();
  const allProjects = getProjects(cms);
  const project = allProjects.find((item) => item.slug === slug);
  const projectIndex = Math.max(0, allProjects.indexOf(project));
  const image = project?.image || PROJECT_IMAGES[projectIndex % PROJECT_IMAGES.length];

  if (!project) {
    return <Navigate to={localizePath("/projecten")} replace />;
  }

  const related = allProjects.filter((item) => item.slug !== project.slug).slice(0, 3);
  const bodyText = cleanText(project.body || project.excerpt || project.desc);

  return (
    <div style={{ background: "#FFFFFF", color: "#111111", minHeight: "100vh" }}>
      {/* Hero Banner */}
      <section
        style={{
          position: "relative",
          width: "100%",
          minHeight: "420px",
          display: "flex",
          alignItems: "flex-end",
          overflow: "hidden",
          backgroundColor: "#0B131E"
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${image})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(0deg, rgba(20,22,22,0.98) 0%, rgba(20,22,22,0.75) 50%, rgba(20,22,22,0.3) 100%)"
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8" style={{ paddingBottom: "50px", paddingTop: "110px" }}>
          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px", flexWrap: "wrap", fontSize: "12px", fontFamily: "Arial, sans-serif" }}>
            <Link to={localizePath("/")} style={{ color: "#E31B23", textDecoration: "none", fontWeight: 700, textTransform: "uppercase" }}>
              Home
            </Link>
            <span style={{ color: "#777777" }}>&gt;</span>
            <Link to={localizePath("/projecten")} style={{ color: "#E31B23", textDecoration: "none", fontWeight: 700, textTransform: "uppercase" }}>
              Projecten
            </Link>
            <span style={{ color: "#777777" }}>&gt;</span>
            <span style={{ color: "#AAAAAA", textTransform: "uppercase" }}>{project.category}</span>
          </div>

          <div style={{ marginBottom: "14px" }}>
            <span
              style={{
                background: "#E31B23",
                color: "#0B131E",
                fontFamily: "Arial Black, Arial, sans-serif",
                fontWeight: 900,
                fontSize: "11px",
                letterSpacing: "1px",
                textTransform: "uppercase",
                padding: "5px 12px",
                display: "inline-block"
              }}
            >
              {project.category}
            </span>
          </div>

          <h1
            style={{
              margin: "0 0 16px 0",
              fontFamily: "Georgia, serif",
              fontWeight: 700,
              fontSize: "clamp(26px, 3.8vw, 46px)",
              lineHeight: 1.15,
              color: "#FFFFFF",
              maxWidth: "860px"
            }}
          >
            {project.title}
          </h1>

          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", color: "#BBBBBB", fontSize: "13px", marginTop: "16px" }}>
            <div><strong>Locatie:</strong> {project.regio || "Zuid-Holland"}</div>
            <div><strong>Status:</strong> Opgeleverd</div>
            <div><strong>Normering:</strong> EN-1090 / CE</div>
          </div>
        </div>
      </section>

      {/* Main Content & Sidebar */}
      <section style={{ background: "#FBFBFA", padding: "70px 0 90px 0" }}>
        <style>{`
          .project-detail-layout {
            display: grid;
            grid-template-columns: 1fr 340px;
            gap: 56px;
            align-items: start;
          }
          .project-detail-article {
            background: #FFFFFF;
            border: 1px solid #EAEAEA;
            padding: 48px;
            border-radius: 2px;
          }
          @media (max-width: 900px) {
            .project-detail-layout {
              grid-template-columns: 1fr !important;
              gap: 36px !important;
            }
            .project-detail-article {
              padding: 24px 18px !important;
            }
          }
        `}</style>
        <div className="max-w-7xl mx-auto px-6 md:px-8 project-detail-layout">
          {/* Main Article */}
          <article className="project-detail-article">
            {/* Intro Lead */}
            <div
              style={{
                fontSize: "16.5px",
                color: "#333333",
                lineHeight: 1.75,
                borderLeft: "4px solid #E31B23",
                paddingLeft: "20px",
                marginBottom: "36px",
                fontFamily: "Georgia, serif"
              }}
            >
              <RichTextContent content={project.excerpt || bodyText.slice(0, 260) + "..."} />
            </div>

            {/* Section 1: Het Vraagstuk */}
            <h2
              style={{
                fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)",
                fontWeight: 900,
                fontSize: "18px",
                textTransform: "uppercase",
                color: "#111111",
                margin: "36px 0 14px 0"
              }}
            >
              Het Vraagstuk &amp; De Specificaties
            </h2>
            <p style={{ color: "#555555", fontSize: "14.5px", lineHeight: 1.7, margin: "0 0 20px 0" }}>
              Voor dit project in {project.regio || "de regio Zuid-Holland"} werd FerroWorks ingeschakeld voor het ontwerpen, produceren en monteren van een op maat gemaakte constructie. De opdrachtgever zocht een betrouwbare partner die niet alleen het las- en montagewerk kon verzorgen, maar ook constructief kon meedenken over materiaalkeuzes, haalbaarheid en onderhoud op lange termijn.
            </p>
            <RichTextContent content={project.body || project.excerpt || project.desc} style={{ color: "#555555", fontSize: "14.5px", lineHeight: 1.7, margin: "0 0 24px 0" }} as="div" />

            {/* Project Specs Box */}
            <div
              style={{
                background: "#F8F8F6",
                border: "1px solid #E2E2DC",
                padding: "24px",
                margin: "32px 0",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "20px"
              }}
            >
              <div>
                <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase", marginBottom: "4px" }}>
                  Materiaalkeuze
                </div>
                <div style={{ color: "#111111", fontSize: "13.5px", fontWeight: 700 }}>
                  Staal S235 / RVS 304 / Aluminium
                </div>
              </div>
              <div>
                <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase", marginBottom: "4px" }}>
                  Afwerking
                </div>
                <div style={{ color: "#111111", fontSize: "13.5px", fontWeight: 700 }}>
                  Poedercoating / Thermisch verzinkt
                </div>
              </div>
              <div>
                <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase", marginBottom: "4px" }}>
                  Doorlooptijd
                </div>
                <div style={{ color: "#111111", fontSize: "13.5px", fontWeight: 700 }}>
                  Binnen planning gerealiseerd
                </div>
              </div>
              <div>
                <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase", marginBottom: "4px" }}>
                  Certificering
                </div>
                <div style={{ color: "#111111", fontSize: "13.5px", fontWeight: 700 }}>
                  EN-1090 EXC2 / CE-keurmerk
                </div>
              </div>
            </div>

            {/* Section 2: Onze Werkwijze */}
            <h2
              style={{
                fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)",
                fontWeight: 900,
                fontSize: "18px",
                textTransform: "uppercase",
                color: "#111111",
                margin: "36px 0 14px 0"
              }}
            >
              Onze Werkwijze &amp; Oplevering
            </h2>
            <p style={{ color: "#555555", fontSize: "14.5px", lineHeight: 1.7, margin: "0 0 20px 0" }}>
              In onze werkplaats in Boskoop hebben we het project stap voor stap gerealiseerd:
            </p>
            <ul style={{ color: "#555555", fontSize: "14px", lineHeight: 1.8, margin: "0 0 28px 0", paddingLeft: "20px" }}>
              <li><strong>Engineering &amp; 3D-modellering:</strong> Vaste afstemming met de opdrachtgever en controle van alle constructieve maattoleranties.</li>
              <li><strong>Eigen productie:</strong> Zagen, boren, CNC-snijden en gecertificeerd lassen in onze werkplaats zonder tussenpersonen.</li>
              <li><strong>Oppervlaktebehandeling:</strong> Duurzame coating voor optimale corrosiebescherming en lange levensduur.</li>
              <li><strong>Montage op locatie:</strong> Veilige en vakkundige plaatsing door onze eigen montageploeg.</li>
            </ul>

            {/* Back link */}
            <div style={{ borderTop: "1px solid #EAEAEA", paddingTop: "28px", marginTop: "36px" }}>
              <Link
                to={localizePath("/projecten")}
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
                &larr; Terug naar alle projecten
              </Link>
            </div>
          </article>

          {/* Sidebar */}
          <aside style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            {/* CTA Box */}
            <div
              style={{
                background: "#0B131E",
                color: "#FFFFFF",
                padding: "32px 24px",
                borderTop: "3px solid #E31B23"
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)",
                  fontWeight: 900,
                  fontSize: "15px",
                  textTransform: "uppercase",
                  color: "#FFFFFF",
                  margin: "0 0 10px 0"
                }}
              >
                EEN SOORTGELIJK <span style={{ color: "#E31B23" }}>PROJECT?</span>
              </h3>
              <p style={{ color: "#AAAAAA", fontSize: "13px", lineHeight: 1.6, margin: "0 0 20px 0" }}>
                Neem contact op met onze werkplaats in Boskoop. Wij maken vooraf een heldere prijsafspraak en planning.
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
                  textDecoration: "none"
                }}
              >
                NEEM CONTACT OP
              </Link>
            </div>

            {/* Related Projects */}
            <div style={{ background: "#FFFFFF", border: "1px solid #EAEAEA", padding: "28px 24px" }}>
              <h4
                style={{
                  fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)",
                  fontWeight: 900,
                  fontSize: "12px",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  color: "#111111",
                  margin: "0 0 18px 0",
                  paddingBottom: "10px",
                  borderBottom: "2px solid #E31B23"
                }}
              >
                MEER PROJECTEN
              </h4>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {related.map((item, index) => (
                  <Link
                    key={item.slug}
                    to={localizePath(`/projecten/${item.slug}`)}
                    style={{ display: "flex", gap: "12px", textDecoration: "none", alignItems: "flex-start" }}
                  >
                    <img
                      src={item.image || PROJECT_IMAGES[index % PROJECT_IMAGES.length]}
                      alt={item.title}
                      style={{ width: "64px", height: "50px", objectFit: "cover", borderRadius: "2px", flexShrink: 0 }}
                    />
                    <div>
                      <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.5px", color: "#E31B23", textTransform: "uppercase", marginBottom: "2px" }}>
                        {item.category}
                      </div>
                      <div style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: "12.5px", color: "#111111", lineHeight: 1.3 }}>
                        {item.title}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Bottom CTA */}
      <CtaSection />
    </div>
  );
}
