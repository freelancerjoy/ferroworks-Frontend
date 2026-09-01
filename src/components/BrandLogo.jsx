import { useState } from "react";
import { useCms } from "../cms/CmsContext";
import { resolveMediaUrl } from "../utils/media";
import logoImg from "../assets/ferroworks-logo.png";

function LogoSkeleton({ width = "140px", height = "40px" }) {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: "6px",
        background: "linear-gradient(90deg, #181818 25%, #282828 50%, #181818 75%)",
        backgroundSize: "200% 100%",
        animation: "fwPulse 1.5s infinite ease-in-out",
        display: "inline-block",
      }}
    >
      <style>{`
        @keyframes fwPulse {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  );
}

function BrandLogo({ variant = "header" }) {
  const { cms, loading } = useCms();
  const [imageLoaded, setImageLoaded] = useState(false);
  const websiteSettings = cms?.websiteSettings || {};
  const customLogo = resolveMediaUrl(websiteSettings.logoImage || "");
  const currentLogo = customLogo || logoImg;

  const isFooter = variant === "footer";
  const logoHeight = isFooter ? "36px" : "42px";
  const skeletonWidth = isFooter ? "130px" : "145px";

  if (loading && !currentLogo) {
    return <LogoSkeleton width={skeletonWidth} height={logoHeight} />;
  }

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        height: isFooter ? "40px" : "46px",
        position: "relative",
      }}
    >
      {!imageLoaded && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center" }}>
          <LogoSkeleton width={skeletonWidth} height={logoHeight} />
        </div>
      )}
      <img
        src={currentLogo}
        alt="FerroWorks"
        onLoad={() => setImageLoaded(true)}
        style={{
          height: logoHeight,
          width: "auto",
          maxWidth: "200px",
          objectFit: "contain",
          display: "block",
          opacity: imageLoaded ? 1 : 0,
          transition: "opacity 0.25s ease-in-out",
        }}
      />
    </div>
  );
}

export default BrandLogo;
