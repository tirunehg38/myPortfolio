const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
const ADMIN_TOKEN_KEY = "portfolio_admin_token";

export function getAdminToken() {
  try {
    return typeof window !== "undefined"
      ? window.localStorage.getItem(ADMIN_TOKEN_KEY) || ""
      : "";
  } catch {
    return "";
  }
}

export function setAdminToken(token) {
  try {
    if (typeof window === "undefined") return;
    if (token) {
      window.localStorage.setItem(ADMIN_TOKEN_KEY, token);
    } else {
      window.localStorage.removeItem(ADMIN_TOKEN_KEY);
    }
  } catch {
    // Ignore storage errors in restricted browser environments
  }
}

export class ApiError extends Error {
  constructor(status, message, code = "API_ERROR", details = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export async function apiRequest(path, options = {}) {
  const { body, headers = {}, ...rest } = options;
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;

  const requestHeaders = { ...headers };
  if (!isFormData && body !== undefined && !requestHeaders["Content-Type"]) {
    requestHeaders["Content-Type"] = "application/json";
  }

  if (
    !requestHeaders.Authorization &&
    (path.startsWith("/api/admin") || path.startsWith("/api/auth"))
  ) {
    const token = getAdminToken();
    if (token) {
      requestHeaders.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    cache: "no-store",
    headers: requestHeaders,
    body:
      body === undefined
        ? undefined
        : isFormData || typeof body === "string"
          ? body
          : JSON.stringify(body),
    ...rest,
  });

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json().catch(() => null)
    : null;

  if (!response.ok) {
    if (response.status === 401 && path !== "/api/auth/login") {
      setAdminToken("");
    }
    const errPayload = data?.error || {};
    throw new ApiError(
      response.status,
      errPayload.message || `Request failed (${response.status})`,
      errPayload.code || "API_ERROR",
      errPayload.details || null
    );
  }

  return data;
}

export const publicApi = {
  getBootstrap: () => apiRequest("/api/public/bootstrap"),
  getProjects: () => apiRequest("/api/public/projects"),
  getSkills: () => apiRequest("/api/public/skills"),
  getJourney: () => apiRequest("/api/public/journey"),
  getProfile: () => apiRequest("/api/public/profile"),
  getResume: () => apiRequest("/api/public/resume"),
  getSettings: () => apiRequest("/api/public/settings"),
  submitContact: (payload) =>
    apiRequest("/api/public/contact", { method: "POST", body: payload }),
};

export const authApi = {
  login: async (credentials) => {
    const data = await apiRequest("/api/auth/login", {
      method: "POST",
      body: credentials,
    });
    if (data?.token) {
      setAdminToken(data.token);
    }
    return data;
  },
  logout: async () => {
    try {
      return await apiRequest("/api/auth/logout", { method: "POST" });
    } finally {
      setAdminToken("");
    }
  },
  me: () => apiRequest("/api/auth/me"),
};

export const adminApi = {
  getOverview: () => apiRequest("/api/admin/overview"),

  // Projects
  listProjects: ({ search = "", category = "", published = "" } = {}) => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category && category !== "All") params.set("category", category);
    if (published !== "") params.set("published", String(published));
    const qs = params.toString();
    return apiRequest(`/api/admin/projects${qs ? `?${qs}` : ""}`);
  },
  getProject: (id) => apiRequest(`/api/admin/projects/${id}`),
  createProject: (payload) =>
    apiRequest("/api/admin/projects", { method: "POST", body: payload }),
  updateProject: (id, payload) =>
    apiRequest(`/api/admin/projects/${id}`, { method: "PUT", body: payload }),
  deleteProject: (id) =>
    apiRequest(`/api/admin/projects/${id}`, { method: "DELETE" }),
  toggleProjectPublish: (id, published) =>
    apiRequest(`/api/admin/projects/${id}/publish`, {
      method: "PATCH",
      body: { published },
    }),
  toggleProjectFeature: (id, featured) =>
    apiRequest(`/api/admin/projects/${id}/feature`, {
      method: "PATCH",
      body: { featured },
    }),
  reorderProjects: (orderedIds) =>
    apiRequest("/api/admin/projects/reorder", {
      method: "PATCH",
      body: { orderedIds },
    }),
  uploadProjectImage: (projectId, formData) =>
    apiRequest(`/api/admin/projects/${projectId}/images`, {
      method: "POST",
      body: formData,
    }),
  updateProjectImage: (projectId, imageId, payload) =>
    apiRequest(`/api/admin/projects/${projectId}/images/${imageId}`, {
      method: "PATCH",
      body: payload,
    }),
  deleteProjectImage: (projectId, imageId) =>
    apiRequest(`/api/admin/projects/${projectId}/images/${imageId}`, {
      method: "DELETE",
    }),

  // Skills
  listSkills: (category = "") =>
    apiRequest(
      `/api/admin/skills${category && category !== "All" ? `?category=${encodeURIComponent(category)}` : ""}`
    ),
  createSkill: (payload) =>
    apiRequest("/api/admin/skills", { method: "POST", body: payload }),
  updateSkill: (id, payload) =>
    apiRequest(`/api/admin/skills/${id}`, { method: "PUT", body: payload }),
  deleteSkill: (id) =>
    apiRequest(`/api/admin/skills/${id}`, { method: "DELETE" }),
  reorderSkills: (orderedIds) =>
    apiRequest("/api/admin/skills/reorder", {
      method: "PATCH",
      body: { orderedIds },
    }),

  // Journey
  listJourney: () => apiRequest("/api/admin/journey"),
  createJourney: (payload) =>
    apiRequest("/api/admin/journey", { method: "POST", body: payload }),
  updateJourney: (id, payload) =>
    apiRequest(`/api/admin/journey/${id}`, { method: "PUT", body: payload }),
  deleteJourney: (id) =>
    apiRequest(`/api/admin/journey/${id}`, { method: "DELETE" }),
  reorderJourney: (orderedIds) =>
    apiRequest("/api/admin/journey/reorder", {
      method: "PATCH",
      body: { orderedIds },
    }),

  // Profile & Hero
  getProfile: () => apiRequest("/api/admin/profile"),
  updateProfile: (payload) =>
    apiRequest("/api/admin/profile", { method: "PUT", body: payload }),
  uploadProfilePhoto: (formData) =>
    apiRequest("/api/admin/profile/photo", {
      method: "POST",
      body: formData,
    }),

  // Resume
  getResume: () => apiRequest("/api/admin/resume"),
  updateResume: (payload) =>
    apiRequest("/api/admin/resume", { method: "PUT", body: payload }),
  uploadResume: (formData) =>
    apiRequest("/api/admin/resume/upload", {
      method: "POST",
      body: formData,
    }),
  deleteResumeFile: () =>
    apiRequest("/api/admin/resume/file", { method: "DELETE" }),

  // Contact Messages
  listMessages: ({ status = "all", search = "" } = {}) => {
    const params = new URLSearchParams();
    if (status && status !== "all") params.set("status", status);
    if (search) params.set("search", search);
    const qs = params.toString();
    return apiRequest(`/api/admin/messages${qs ? `?${qs}` : ""}`);
  },
  updateMessageStatus: (id, status) =>
    apiRequest(`/api/admin/messages/${id}/status`, {
      method: "PATCH",
      body: { status },
    }),
  deleteMessage: (id) =>
    apiRequest(`/api/admin/messages/${id}`, { method: "DELETE" }),

  // Site Settings & Social Links
  getSettings: () => apiRequest("/api/admin/settings"),
  updateSettings: (payload) =>
    apiRequest("/api/admin/settings", { method: "PUT", body: payload }),
  createSocialLink: (payload) =>
    apiRequest("/api/admin/social-links", { method: "POST", body: payload }),
  updateSocialLink: (id, payload) =>
    apiRequest(`/api/admin/social-links/${id}`, {
      method: "PUT",
      body: payload,
    }),
  deleteSocialLink: (id) =>
    apiRequest(`/api/admin/social-links/${id}`, { method: "DELETE" }),
};
