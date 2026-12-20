import { API_BASE } from "./base";

function apiUrl(path) {
  if (!API_BASE) return path;
  if (API_BASE.endsWith("/api") && path.startsWith("/api/")) {
    return `${API_BASE}${path.slice(4)}`;
  }
  return `${API_BASE}${path}`;
}

async function request(path, options = {}) {
  const viaCpanel = typeof window !== "undefined"
    && ["ferro.works", "www.ferro.works", "ferroworks.nl", "www.ferroworks.nl"].includes(window.location.hostname)
    && /^\/api\/(auth|admin)\//.test(path);
  const url = viaCpanel ? "/cms-api.php?route=" + encodeURIComponent(path) : apiUrl(path);
  const response = await fetch(url, {
    ...options,
    credentials: "include",
    headers: {
      ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(viaCpanel ? { "X-CMS-Request": "1" } : {}),
      ...(options.headers || {}),
    },
  });

  const payload = await response.json().catch(() => null);
  if (!response.ok || !payload?.ok) {
    if (response.status === 401 && path.startsWith("/api/admin/")) {
      throw new Error("Je sessie is verlopen. Log opnieuw in en probeer het nogmaals.");
    }
    throw new Error(payload?.error?.message || `Request failed (HTTP ${response.status}).`);
  }

  return payload.data;
}

async function prepareImageUpload(file) {
  if (!file?.type?.startsWith("image/") || file.type === "image/svg+xml" || file.size <= 3 * 1024 * 1024 || typeof createImageBitmap !== "function") return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 2200 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/webp", 0.82));
    return blob && blob.size < file.size ? new File([blob], file.name.replace(/\.[^.]+$/, "") + ".webp", { type: "image/webp" }) : file;
  } catch {
    return file;
  }
}

export const api = {
  getCms: (options = {}) => request("/api/public/cms", options),
  getBootstrap: (path) => request(`/api/public/bootstrap?path=${encodeURIComponent(path)}`),
  getMe: () => request("/api/auth/me"),
  login: (email, password) =>
    request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  logout: () =>
    request("/api/auth/logout", {
      method: "POST",
    }),
  updateSection: (key, value) =>
    request(`/api/admin/section/${key}`, {
      method: "PUT",
      body: JSON.stringify({ value }),
    }),
  getAdminLeads: () => request("/api/admin/leads"),
  getStaff: () => request("/api/admin/staff"),
  createStaff: (payload) =>
    request("/api/admin/staff", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateStaff: (id, payload) =>
    request(`/api/admin/staff/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  replyToLead: (id, payload) =>
    request(`/api/admin/leads/${id}/reply`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getEmailSettings: () => request("/api/admin/settings/email"),
  updateEmailSettings: (payload) =>
    request("/api/admin/settings/email", {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  sendTestEmail: (to) =>
    request("/api/admin/settings/email/test", {
      method: "POST",
      body: JSON.stringify({ to }),
    }),
  uploadCmsMedia: async (file) => {
    const prepared = await prepareImageUpload(file);
    if (prepared.size > 4 * 1024 * 1024) throw new Error("Afbeelding is te groot. Kies een bestand kleiner dan 4 MB.");
    const formData = new FormData();
    formData.append("file", prepared);
    return request("/api/admin/upload", {
      method: "POST",
      body: formData,
    });
  },
  submitContact: (formData) =>
    request("/api/contact-submissions", {
      method: "POST",
      body: formData,
    }),
  subscribeNewsletter: (email) =>
    request("/api/newsletter-subscriptions", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),
};
