import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useCms } from "../cms/CmsContext";
import { stripHtml } from "./RichTextContent";

function formatCtaTitle(title) {
  if (!title) {
    return (
      <>
        KLAAR VOOR EEN PROJECT <span style={{ color: "#E31B23" }}>DAT LOOPT ZOALS AFGESPROKEN?</span>
      </>
    );
  }

  const clean = stripHtml(title);

  // If title contains "DAT LOOPT ZOALS AFGESPROKEN"
  if (/DAT LOOPT ZOALS AFGESPROKEN/i.test(clean)) {
    const parts = clean.split(/(DAT LOOPT ZOALS AFGESPROKEN\??)/i);
    return parts.map((p, i) =>
      /DAT LOOPT ZOALS AFGESPROKEN/i.test(p) ? (
        <span key={i} style={{ color: "#E31B23" }}>
          {p}
        </span>
      ) : (
        p
      )
    );
  }

  // If title contains "EEN PROJECT"
  if (/EEN PROJECT/i.test(clean)) {
    const parts = clean.split(/(EEN PROJECT\??)/i);
    return parts.map((p, i) =>
      /EEN PROJECT/i.test(p) ? (
        <span key={i} style={{ color: "#E31B23" }}>
          {p}
        </span>
      ) : (
        p
      )
    );
  }

  // Fallback: highlight the last 2-3 words in red
  const words = clean.split(" ");
  if (words.length > 3) {
    const splitIndex = Math.max(2, words.length - 4);
    const firstPart = words.slice(0, splitIndex).join(" ");
    const lastPart = words.slice(splitIndex).join(" ");
    return (
      <>
        {firstPart} <span style={{ color: "#E31B23" }}>{lastPart}</span>
      </>
    );
  }

  return clean;
}

function CtaSection({
  eyebrow: propEyebrow,
  title: propTitle,
  subtitle: propSubtitle,
  ctaLabel: propCtaLabel,
  ctaLink: propCtaLink,
  secondaryLabel: propSecondaryLabel,
  secondaryLink: propSecondaryLink,
} = {}) {
  const { localizePath } = useLanguage();
  const { cms } = useCms();
  const cta = cms.ctaSection || {};

  const eyebrow = propEyebrow || cta.eyebrow || "KLAAR OM TE STARTEN?";
  const title = propTitle || cta.title || "KLAAR VOOR EEN PROJECT DAT LOOPT ZOALS AFGESPROKEN?";
  const subtitle =
    propSubtitle ||
    cta.subtitle ||
    cta.text ||
    "Neem contact op en ontdek hoe FerroWorks uw project van ontwerp tot resultaat begeleidt — zonder dat u zelf voor verrassingen komt te staan.";
  const ctaLabel = propCtaLabel || cta.ctaLabel || "NEEM CONTACT OP";
  const ctaLink = propCtaLink || cta.ctaLink || "/contact";
  const secondaryLabel = propSecondaryLabel || cta.secondaryLabel || "ONZE DIENSTEN";
  const secondaryLink = propSecondaryLink || cta.secondaryLink || "/diensten";

  return (
    <section
      style={{
        background: "#090909",
        padding: "100px 0 110px 0",
        color: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      {/* Background subtle radial gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, rgba(227, 27, 35, 0.06) 0%, rgba(9, 9, 9, 0) 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10">
        {/* Eyebrow */}
        <div
          style={{
            color: "#E31B23",
            fontSize: "11px",
            fontFamily: "Arial Black, Arial, sans-serif",
            fontWeight: 900,
            letterSpacing: "2.5px",
            textTransform: "uppercase",
            marginBottom: "16px",
          }}
        >
          {stripHtml(eyebrow)}
        </div>

        {/* Big Headline */}
        <h2
          style={{
            fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)",
            fontWeight: 900,
            fontSize: "clamp(26px, 4vw, 44px)",
            lineHeight: 1.15,
            textTransform: "uppercase",
            color: "#FFFFFF",
            letterSpacing: "-0.5px",
            margin: "0 auto 20px auto",
            maxWidth: "780px",
          }}
        >
          {formatCtaTitle(title)}
        </h2>

        {/* Subtitle */}
        <p
          style={{
            color: "#999999",
            fontSize: "clamp(14px, 1.3vw, 16px)",
            lineHeight: 1.65,
            margin: "0 auto 38px auto",
            maxWidth: "620px",
          }}
        >
          {stripHtml(subtitle)}
        </p>

        {/* Buttons */}
        <div
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          {/* Primary Red Button */}
          <Link
            to={localizePath(ctaLink)}
            style={{
              padding: "16px 38px",
              fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)",
              fontWeight: 900,
              fontSize: "12px",
              textTransform: "uppercase",
              letterSpacing: "0.8px",
              borderRadius: "50px",
              background: "#E31B23",
              color: "#FFFFFF",
              textDecoration: "none",
              display: "inline-block",
              boxShadow: "0 4px 18px rgba(227, 27, 35, 0.4)",
              transition: "all 0.25s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.filter = "brightness(0.92)";
              e.currentTarget.style.boxShadow = "0 6px 22px rgba(227, 27, 35, 0.55)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.filter = "none";
              e.currentTarget.style.boxShadow = "0 4px 18px rgba(227, 27, 35, 0.4)";
            }}
          >
            {stripHtml(ctaLabel)}
          </Link>

          {/* Secondary Outlined Button */}
          <Link
            to={localizePath(secondaryLink)}
            style={{
              padding: "15px 36px",
              fontFamily: "var(--fw-website-heading-font, 'Arial Black', sans-serif)",
              fontWeight: 900,
              fontSize: "12px",
              textTransform: "uppercase",
              letterSpacing: "0.8px",
              borderRadius: "50px",
              background: "transparent",
              color: "#CCCCCC",
              border: "1.5px solid rgba(255, 255, 255, 0.3)",
              textDecoration: "none",
              display: "inline-block",
              transition: "all 0.25s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.borderColor = "#E31B23";
              e.currentTarget.style.color = "#E31B23";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.3)";
              e.currentTarget.style.color = "#CCCCCC";
            }}
          >
            {stripHtml(secondaryLabel)}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CtaSection;
