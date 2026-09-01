const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");

function apiOrigin() {
  return API_BASE.endsWith("/api") ? API_BASE.slice(0, -4) : API_BASE;
}

export function resolveMediaUrl(value) {
  if (!value || typeof value !== "string") {
    return value || "";
  }

  if (/^https?:\/\//i.test(value) || value.startsWith("data:") || value.startsWith("blob:")) {
    return value;
  }

  if (value.startsWith("/uploads/")) {
    const origin = apiOrigin();
    return origin ? `${origin}${value}` : value;
  }

  return value;
}

export function resolveCmsMedia(value) {
  if (Array.isArray(value)) {
    return value.map(resolveCmsMedia);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, entryValue]) => [key, resolveCmsMedia(entryValue)]),
    );
  }

  if (typeof value === "string" && value.startsWith("/uploads/")) {
    return resolveMediaUrl(value);
  }

  return value;
}
