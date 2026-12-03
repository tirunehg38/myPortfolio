/**
 * Normalizes and validates external HTTP/HTTPS URLs entered in CMS forms or rendered on cards.
 */
export function normalizeExternalUrl(rawValue) {
  const trimmed = String(rawValue ?? "").trim();
  if (!trimmed) return "";

  const hasScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
  const candidate = hasScheme ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    if (!parsed.hostname || !parsed.hostname.includes(".")) {
      // Allow localhost with optional port for local demo testing
      if (parsed.hostname !== "localhost") {
        return null;
      }
    }
    return candidate;
  } catch {
    return null;
  }
}

export function isValidExternalUrl(rawValue) {
  const trimmed = String(rawValue ?? "").trim();
  if (!trimmed) return true;
  return normalizeExternalUrl(trimmed) !== null;
}

export function safeExternalHref(rawValue) {
  const normalized = normalizeExternalUrl(rawValue);
  return normalized || "";
}
