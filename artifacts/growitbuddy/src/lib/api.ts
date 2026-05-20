const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

const normalizedConfiguredApiUrl = configuredApiUrl
  ? configuredApiUrl.replace(/\/$/, "")
  : "";

export const API_BASE = normalizedConfiguredApiUrl
  ? normalizedConfiguredApiUrl.endsWith("/api")
    ? normalizedConfiguredApiUrl
    : `${normalizedConfiguredApiUrl}/api`
  : `${basePath}/api`;

export const API_ORIGIN = API_BASE.replace(/\/api$/, "");

export function apiUrl(path: string): string {
  const suffix = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE}${suffix}`;
}

export function apiAssetUrl(url: string): string {
  if (!url || /^(https?:|data:|blob:)/i.test(url)) return url;
  if (!API_ORIGIN) return url;
  return url.startsWith("/") ? `${API_ORIGIN}${url}` : `${API_ORIGIN}/${url}`;
}
