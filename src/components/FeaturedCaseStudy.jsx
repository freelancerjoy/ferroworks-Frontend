import RichTextContent, { stripHtml } from "./RichTextContent";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCms } from "../cms/CmsContext";
import { useLanguage } from "../i18n/LanguageContext";
import { getProjects, PROJECT_IMAGES } from "../pages/ProjectenPage";
import { resolveMediaUrl } from "../utils/media";

function cleanText(val) {
  return String(val || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export const fallbackProjects = [
  {
    title: "Maatwerk meetbuizen voor een vloeistoftank",
    category: "INDUSTRIE",
    slug: "meetbuizen-vloeistoftank",
    excerpt: "Voor deze klant produceerden we maatwerk meetbuizen op basis van de specifieke eisen van de tankinstallatie — inclusief materiaalkeuze en toleranties."
  },
  {
    title: "Hekwerk Amsterdam De Pijp — RVS balustrade",
    category: "HEKWERKEN",
    slug: "hekwerk-amsterdam",
    excerpt: "Voor dit project in Amsterdam De Pijp realiseerde FerroWorks een RVS hekwerk op maat. Duurzaam, stijlvol en volledig onderhoudsarm."
  },
  {
    title: "Stalen balkonconstructie Zoeterwoude-Dorp",
    category: "BALKONS",
    slug: "balkon-zoeterwoude",
    excerpt: "Prefab stalen balkonconstructie met tab-slot verbindingen, volledig verzorgd van 3D-engineering tot montage op locatie."
  },
  {
    title: "Stalen buitentrap Schiedam met houten treden",
    category: "TRAPPEN",
    slug: "trap-schiedam",
    excerpt: "Robuuste stalen buitentrap uitgevoerd met FSC-gecertificeerde houten treden voor een moderne tuinrenovatie. Voor de klant betekende dit: geen verrassingen tijdens montage, en een trap die precies op tijd klaar was voor de volgende bouwfase."
  }
];

function FeaturedCaseStudy() {
  const { cms } = useCms();
  const { localizePath } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const allProjects = getProjects(cms);
  const featuredItems = cms.featuredCaseStudy?.items;
  const projects = (Array.isArray(featuredItems) && featuredItems.length > 0)
    ? featuredItems
    : (allProjects && allProjects.length > 0 ? allProjects : fallbackProjects);
  const total = projects.length;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, total]);

  const currentProject = projects[currentIndex] || projects[0] || {};
  const rawImage = currentProject.image || PROJECT_IMAGES[currentIndex % PROJECT_IMAGES.length];
  const currentImage = resolveMediaUrl(rawImage);
  const desc = stripHtml(currentProject.excerpt || currentProject.body || currentProject.desc);

  return (
    <section
      style={{ background: "#FFFFFF", padding: "0 0 70px 0" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <style>{`
        .case-grid {
          display: grid;
          grid-template-columns: 46% 54%;
          height: 220px;
          border: 1px solid #EAEAEA;
          border-radius: 4px;
          overflow: hidden;
          background: #FFFFFF;
          box-shadow: 0 4px 18px rgba(0,0,0,0.04);
        }
        .case-img-wrap {
          position: relative;
          width: 100%;
          height: 100%;
          background: #0B131E;
          overflow: hidden;
        }
        .case-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }
        .case-content {
          padding: 24px 28px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        @media (max-width: 860px) {
          .case-grid {
            grid-template-columns: 1fr !important;
            height: auto !important;
          }
          .case-img-wrap {
            height: 190px !important;
            aspect-ratio: 16 / 9;
          }
          .case-content {
            padding: 20px 18px !important;
          }
          .case-header-controls {
            width: 100%;
            justify-content: space-between;
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "18px", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ color: "#E31B23", fontSize: "11px", fontFamily: "Arial Black, Arial, sans-serif", letterSpacing: "1.2px", textTransform: "uppercase", marginBottom: "6px" }}>
              {stripHtml(cms.featuredCaseStudy?.eyebrow || "Uitgelicht project")}
            </div>
            <h2 style={{ fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)", fontWeight: 900, fontSize: "clamp(19px, 2.2vw, 28px)", lineHeight: 1.15, color: "#111111", textTransform: "uppercase", margin: 0 }}>
              {cms.featuredCaseStudy?.title ? stripHtml(cms.featuredCaseStudy.title) : (currentProject.title ? currentProject.title.toUpperCase() : "MEETBUIZEN T.B.V. VLOEISTOFTANK")}
            </h2>
          </div>

          <div className="case-header-controls" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontSize: "12px", fontFamily: "Arial Black, Arial, sans-serif", color: "#888888", letterSpacing: "1px" }}>
              {String(currentIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button
              onClick={prevSlide}
              aria-label="Vorige project"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: "#F4F4F4",
                border: "1px solid #E0E0E0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                fontSize: "14px",
                color: "#111111",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#E31B23";
                e.currentTarget.style.color = "#FFFFFF";
                e.currentTarget.style.borderColor = "#E31B23";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#F4F4F4";
                e.currentTarget.style.color = "#111111";
                e.currentTarget.style.borderColor = "#E0E0E0";
              }}
            >
              &#8592;
            </button>

            <button
              onClick={nextSlide}
              aria-label="Volgende project"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: "#F4F4F4",
                border: "1px solid #E0E0E0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                fontSize: "14px",
                color: "#111111",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#E31B23";
                e.currentTarget.style.color = "#FFFFFF";
                e.currentTarget.style.borderColor = "#E31B23";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#F4F4F4";
                e.currentTarget.style.color = "#111111";
                e.currentTarget.style.borderColor = "#E0E0E0";
              }}
            >
              &#8594;
            </button>
          </div>
        </div>

        <div className="case-grid">
          <div className="case-img-wrap">
            <img
              key={currentProject.slug || currentIndex}
              src={currentImage}
              alt={currentProject.title || "Project"}
            />
            <div
              style={{
                position: "absolute",
                top: "12px",
                left: "12px",
                background: "#E31B23",
                color: "#FFFFFF",
                fontFamily: "Arial Black, Arial, sans-serif",
                fontSize: "9.5px",
                letterSpacing: "0.8px",
                textTransform: "uppercase",
                padding: "3px 8px",
                fontWeight: 900,
                borderRadius: "2px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.3)"
              }}
            >
              {currentProject.category || "INDUSTRIE"}
            </div>
          </div>

          <div className="case-content">
            <div style={{ color: "#E31B23", fontSize: "10px", fontFamily: "Arial Black, Arial, sans-serif", letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: "6px" }}>
              {currentProject.category || "INDUSTRIE"}
            </div>

            <h3 style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: "clamp(15px, 1.5vw, 18px)", color: "#111111", margin: "0 0 8px 0", lineHeight: 1.3 }}>
              {currentProject.title}
            </h3>

            <p style={{ color: "#666666", fontSize: "13px", lineHeight: 1.55, margin: "0 0 14px 0" }}>
              {desc}
            </p>

            <div>
              <Link
                to={localizePath(currentProject.slug ? (/^\//.test(currentProject.slug) ? currentProject.slug : `/projecten/${currentProject.slug}`) : "/projecten")}
                style={{
                  color: "#E31B23",
                  fontSize: "11px",
                  fontFamily: "Arial Black, Arial, sans-serif",
                  letterSpacing: "0.5px",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px"
                }}
              >
                Bekijk project details &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "16px" }}>
          {projects.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Ga naar slide ${idx + 1}`}
              style={{
                width: currentIndex === idx ? "24px" : "8px",
                height: "8px",
                borderRadius: "4px",
                background: currentIndex === idx ? "#E31B23" : "#E0E0E0",
                border: "none",
                cursor: "pointer",
                padding: 0,
                transition: "all 0.25s ease"
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedCaseStudy;
