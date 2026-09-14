import RichTextContent, { stripHtml } from "../components/RichTextContent";
import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useCms } from "../cms/CmsContext";
import { resolveMediaUrl } from "../utils/media";
import CtaSection from "../components/CtaSection";
import heroBg from "../assets/hero-background.jpeg";
import imgWork1 from "../assets/past work/kwaliteitscontrole-lassen-featured-300x225.webp";
import imgWork2 from "../assets/past work/Offshore-constructie-300x190.webp";
import imgWork3 from "../assets/past work/Afwerking-staalconstructie-met-natlak-300x225.webp";
import imgWork4 from "../assets/past work/lascertificaat-verplicht-featured-300x158.webp";
import imgWork5 from "../assets/about/about-us1.jpeg";
import imgWork6 from "../assets/about/about-us2.jpeg";

export const PROJECT_IMAGES = [imgWork1, imgWork2, imgWork3, imgWork4, imgWork5, imgWork6];

export function projectSlug(project, index = 0) {
  return String(project.slug || project.id || project.title || `project-${index + 1}`)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getProjects(cms) {
  if (!cms || !Array.isArray(cms.projecten)) return [];
  return cms.projecten.map((project, index) => ({
    ...project,
    id: project.id || `proj-${index + 1}`,
    slug: projectSlug(project, index),
    category: project.category || project.type || "Maatwerk",
    regio: project.regio || project.region || (index % 3 === 0 ? "Amsterdam" : index % 3 === 1 ? "Den Haag" : "Boskoop e.o."),
    excerpt: project.desc || project.description || project.excerpt || "",
    body: project.body || project.desc || project.description || "",
    featured: Boolean(project.featured || index === 0),
  }));
}

function cleanText(val) {
  return String(val || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function ProjectenPage() {
  const { localizePath } = useLanguage();
  const { cms } = useCms();
  const [activeType, setActiveType] = useState("Alle");
  const [activeRegio, setActiveRegio] = useState("Alle plaatsen");

  const projectsPage = (cms.pages || []).find((p) => p.key === "projects") || {};
  const heroImage = resolveMediaUrl(
    projectsPage.heroImage ||
    cms.projectenHeroImage ||
    imgWork3 ||
    heroBg
  );
  const heroTitle = projectsPage.heroTitle || "PROJECTEN";
  const heroSubtitle = projectsPage.heroSubtitle || "Gerealiseerde metaalprojecten, constructies en maatwerk uit de werkplaats van FerroWorks in Boskoop — geleverd door heel Zuid-Holland en de Randstad.";

  const allProjects = useMemo(() => getProjects(cms), [cms]);

  const availableCategories = useMemo(() => {
    const set = new Set(allProjects.map((p) => p.category).filter(Boolean));
    return ["Alle", ...Array.from(set)];
  }, [allProjects]);

  const availableRegions = useMemo(() => {
    const set = new Set(allProjects.map((p) => p.regio).filter(Boolean));
    return ["Alle plaatsen", ...Array.from(set)];
  }, [allProjects]);

  const filtered = useMemo(() => {
    return allProjects.filter((p) => {
      const typeMatch = activeType === "Alle" || p.category === activeType;
      const regioMatch = activeRegio === "Alle plaatsen" || p.regio === activeRegio;
      return typeMatch && regioMatch;
    });
  }, [allProjects, activeType, activeRegio]);

  return (
    <div style={{ background: "#FFFFFF", minHeight: "100vh" }}>
      <style>{`
        .projecten-item-grid {
          display: grid;
          grid-template-columns: 1fr 1.6fr;
          gap: 48px;
          align-items: start;
          border-bottom: 1px solid #EEEEEE;
          padding-bottom: 48px;
        }
        .projecten-item-grid:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        .projecten-img-box {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 250px;
          background: #0B131E;
          border-radius: 4px;
          overflow: hidden;
        }
        .projecten-img-box img {
          width: 100%;
          height: 100%;
          min-height: 250px;
          object-fit: cover;
          display: block;
        }
        @media (max-width: 860px) {
          .projecten-item-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
            padding-bottom: 40px !important;
          }
          .projecten-img-box {
            height: 210px !important;
            min-height: 210px !important;
          }
          .projecten-img-box img {
            height: 210px !important;
            min-height: 210px !important;
          }
          .projecten-links {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 12px !important;
          }
        }
      `}</style>

      {/* Hero */}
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
            background: "linear-gradient(90deg, rgba(11,19,30,0.96) 0%, rgba(11,19,30,0.90) 45%, rgba(11,19,30,0.65) 80%, rgba(11,19,30,0.3) 100%)"
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8">
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px", color: "#888", fontSize: "12px", fontFamily: "Arial, sans-serif", textTransform: "uppercase" }}>
            <Link to={localizePath("/")} style={{ color: "#E31B23", textDecoration: "none", fontWeight: 700 }}>Home</Link>
            <span style={{ color: "#777" }}>&gt;</span>
            <span style={{ color: "#CCC" }}>Projecten</span>
          </div>
          <h1 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "clamp(30px, 4.5vw, 54px)", lineHeight: 1.05, color: "#fff", textTransform: "uppercase", margin: "0 0 16px 0", letterSpacing: "-0.5px" }}>
            {heroTitle}
          </h1>
          <p style={{ color: "#ddd", fontSize: "15px", maxWidth: "620px", lineHeight: 1.6, margin: 0 }}>
            {heroSubtitle}
          </p>
        </div>
      </section>

      {/* Filters */}
      <div style={{ borderBottom: "1px solid #EEEEEE", padding: "20px 0", background: "#FAFAFA" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div style={{ marginBottom: "14px" }}>
            <div style={{ fontSize: "10.5px", color: "#888888", marginBottom: "8px", fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Type / Categorie
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {availableCategories.map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveType(t)}
                  style={{
                    background: activeType === t ? "#E31B23" : "#FFFFFF",
                    border: "1px solid",
                    borderColor: activeType === t ? "#E31B23" : "#DDDDDD",
                    color: activeType === t ? "#FFFFFF" : "#111111",
                    borderRadius: "30px",
                    padding: "6px 14px",
                    fontSize: "12px",
                    fontFamily: "Arial Black, Arial, sans-serif",
                    cursor: "pointer",
                    transition: "all 0.15s ease"
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: "10.5px", color: "#888888", marginBottom: "8px", fontFamily: "Arial Black, Arial, sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Regio
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {availableRegions.map((r) => (
                <button
                  key={r}
                  onClick={() => setActiveRegio(r)}
                  style={{
                    background: activeRegio === r ? "#E31B23" : "#FFFFFF",
                    border: "1px solid",
                    borderColor: activeRegio === r ? "#E31B23" : "#DDDDDD",
                    color: activeRegio === r ? "#FFFFFF" : "#111111",
                    borderRadius: "30px",
                    padding: "6px 14px",
                    fontSize: "12px",
                    fontFamily: "Arial Black, Arial, sans-serif",
                    cursor: "pointer",
                    transition: "all 0.15s ease"
                  }}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Projects List */}
      <section style={{ padding: "70px 0", background: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
          {filtered.map((proj, idx) => {
            const imgSrc = proj.image || PROJECT_IMAGES[idx % PROJECT_IMAGES.length];
            const desc = stripHtml(proj.excerpt || proj.body || proj.desc);

            return (
              <div
                key={proj.id || idx}
                className="projecten-item-grid"
              >
                {/* Visual */}
                <div className="projecten-img-box">
                  <img
                    src={imgSrc}
                    alt={proj.title}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "14px",
                      left: "14px",
                      background: proj.featured ? "#0B131E" : "#E31B23",
                      color: "#FFFFFF",
                      fontFamily: "Arial Black, Arial, sans-serif",
                      padding: "5px 10px",
                      fontSize: "10px",
                      textTransform: "uppercase",
                      borderRadius: "2px",
                      fontWeight: 900
                    }}
                  >
                    {proj.featured ? "Uitgelicht" : proj.category}
                  </div>
                </div>

                {/* Content */}
                <div>
                  <div style={{ color: "#888888", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "8px" }}>
                    &#x2197; {proj.regio} - {proj.category}
                  </div>
                  <h2 style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: "clamp(18px, 2.2vw, 26px)", color: "#111111", margin: "0 0 12px 0", lineHeight: 1.3 }}>
                    {proj.title}
                  </h2>
                  <p style={{ color: "#555555", fontSize: "14px", lineHeight: 1.6, marginBottom: "20px" }}>
                    {desc}
                  </p>

                  <div className="projecten-links" style={{ display: "flex", gap: "20px", alignItems: "center", fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase" }}>
                    <Link
                      to={localizePath(`/projecten/${proj.slug}`)}
                      style={{ color: "#E31B23", textDecoration: "none", borderBottom: "2px solid #E31B23", paddingBottom: "2px" }}
                    >
                      Bekijk project details &rarr;
                    </Link>
                    <Link
                      to={localizePath("/diensten")}
                      style={{ color: "#888888", textDecoration: "none" }}
                    >
                      Zie ook: Diensten
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "48px", color: "#888888", fontSize: "14px" }}>
              Geen projecten gevonden voor deze filters.
            </div>
          )}
        </div>
      </section>

      {/* Footer CTA - same as homepage */}
      <CtaSection />
    </div>
  );
}

export default ProjectenPage;
