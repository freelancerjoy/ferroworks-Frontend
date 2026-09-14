import { Link } from "react-router-dom";
import heroBg from "../assets/hero-background.jpeg";
import imgPost1 from "../assets/past work/kwaliteitscontrole-lassen-featured-300x225.webp";
import imgPost2 from "../assets/past work/Offshore-constructie-300x190.webp";
import imgPost3 from "../assets/past work/Afwerking-staalconstructie-met-natlak-300x225.webp";
import imgPost4 from "../assets/past work/lascertificaat-verplicht-featured-300x158.webp";
import imgPost5 from "../assets/over-ons1.png";
import imgPost6 from "../assets/over-ons2.png";
import { useCms } from "../cms/CmsContext";
import { useLanguage } from "../i18n/LanguageContext";
import { resolveMediaUrl } from "../utils/media";
import CtaSection from "../components/CtaSection";

const BLOG_FALLBACK_IMAGES = [imgPost1, imgPost2, imgPost3, imgPost4, imgPost5, imgPost6];

function BlogHero() {
  const { t, localizePath } = useLanguage();
  const { cms } = useCms();
  const page = (cms.pages || []).find((item) => item.key === "blog") || {};
  const heroImage = resolveMediaUrl(page.heroImage || cms.hero?.image || heroBg);

  return (
    <section style={{ position: "relative", minHeight: "340px", display: "flex", alignItems: "center", overflow: "hidden", background: "#0B131E" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${heroImage})`, backgroundSize: "cover", backgroundPosition: "center right" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(20,22,22,0.94), rgba(20,22,22,0.70))" }} />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8" style={{ paddingTop: "64px", paddingBottom: "64px" }}>
        <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "22px" }}>
          <Link to={localizePath("/")} style={{ color: "#E31B23", fontSize: "13px", textDecoration: "none", fontWeight: 700, textTransform: "uppercase" }}>{t("common.home", "Home")}</Link>
          <span style={{ color: "#666" }}>{">"}</span>
          <span style={{ color: "#aaa", fontSize: "13px", fontWeight: 700, textTransform: "uppercase" }}>{t("nav.blog", "Blog")}</span>
        </div>
        <h1 style={{ margin: "0 0 16px 0", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: "clamp(30px, 4vw, 56px)", lineHeight: 1.05, textTransform: "uppercase" }}>
          <span style={{ color: "#E31B23" }}>{page.heroTitle || t("blogPage.heroTitle", "KENNIS & ")}</span>
          {!page.heroTitle ? <span style={{ color: "#fff" }}>{t("blogPage.heroAccent", "INZICHTEN")}</span> : null}
        </h1>
        <p style={{ margin: 0, maxWidth: "620px", color: "#bbb", fontSize: "16px", lineHeight: 1.65 }}>
          {page.heroSubtitle || t("blogPage.heroText", "Vakartikelen, projectverhalen en technische inzichten vanuit de dagelijkse praktijk van FerroWorks.")}
        </p>
        <div style={{ width: "56px", height: "4px", background: "#E31B23", marginTop: "28px" }} />
      </div>
    </section>
  );
}

function BlogCard({ post, image, index }) {
  const { t, localizePath } = useLanguage();
  const slug = post.slug || post.id;

  return (
    <Link
      to={localizePath(`/blog/${slug}`)}
      className="blog-card"
      style={{ display: "block", background: "#fff", color: "inherit", textDecoration: "none", boxShadow: "0 2px 16px rgba(0,0,0,0.06)", transition: "transform .2s ease, box-shadow .2s ease" }}
      onMouseEnter={(event) => {
        event.currentTarget.style.transform = "translateY(-4px)";
        event.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,0.11)";
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.transform = "none";
        event.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.06)";
      }}
    >
      <div style={{ height: index === 0 ? "330px" : "210px", overflow: "hidden", position: "relative" }}>
        <img src={image} alt={post.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        {post.category ? (
          <span style={{ position: "absolute", left: "16px", top: "16px", background: "#E31B23", color: "#0B131E", padding: "5px 11px", fontFamily: "Arial Black, Arial, sans-serif", fontSize: "10px", textTransform: "uppercase" }}>
            {post.category}
          </span>
        ) : null}
      </div>
      <div style={{ padding: index === 0 ? "34px" : "26px 24px" }}>
        <h2 style={{ margin: "0 0 14px 0", fontFamily: "Arial Black, Arial, sans-serif", fontSize: index === 0 ? "clamp(22px, 2.5vw, 34px)" : "17px", lineHeight: 1.18, color: "#0B131E", textTransform: "uppercase" }}>{post.title}</h2>
        <p style={{ margin: "0 0 22px 0", color: "#666", fontSize: "14px", lineHeight: 1.75 }}>{post.excerpt}</p>
        <span style={{ display: "inline-flex", gap: "8px", alignItems: "center", color: "#E31B23", fontFamily: "Arial Black, Arial, sans-serif", fontSize: "12px", textTransform: "uppercase" }}>
          {t("common.readArticle", "LEES ARTIKEL")} <span aria-hidden="true">{"->"}</span>
        </span>
      </div>
    </Link>
  );
}

export default function BlogPage() {
  const { cms } = useCms();
  const posts = ((cms.blogPosts && cms.blogPosts.length) ? cms.blogPosts : [])
    .filter((post) => post.status !== "Concept");

  return (
    <>
      <BlogHero />
      <section style={{ background: "#f4f4f4", padding: "72px 0" }}>
        <style>{`
          @media (max-width: 900px) { .blog-list-grid { grid-template-columns: 1fr !important; } }
          @media (max-width: 900px) { .blog-card:first-child { grid-column: auto !important; } }
        `}</style>
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="blog-list-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "28px" }}>
            {posts.map((post, index) => (
              <div key={post.slug || post.id || post.title} style={{ gridColumn: index === 0 ? "span 2" : "auto" }}>
                <BlogCard post={post} image={post.image || BLOG_FALLBACK_IMAGES[index % BLOG_FALLBACK_IMAGES.length]} index={index} />
              </div>
            ))}
            {!posts.length ? (
              <div style={{ gridColumn: "1 / -1", background: "#fff", padding: "32px", color: "#777" }}>
                Nog geen blogposts gepubliceerd.
              </div>
            ) : null}
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
