/**
 * Where to send a visitor after sign-in. Only same-site paths are accepted so a
 * crafted link can never bounce someone to another website after signing in.
 */
const KEY = 'auth_return_to';
export const AUTH_RETURN_TTL_MS = 15 * 60 * 1000;

export function safeReturnPath(raw: string | null | undefined): string | null {
  if (!raw || raw.length > 512) return null;
  // Must be a plain path on this site: one leading slash, no scheme-relative or backslash tricks.
  if (!raw.startsWith('/') || raw.startsWith('//') || raw.includes('\\') || /[\u0000-\u001f]/.test(raw)) return null;
  if (raw === '/auth' || raw.startsWith('/auth?') || raw.startsWith('/auth/')) return null;
  return raw;
}

/** Sign-in page link that brings the visitor back to `path` afterwards. */
export function signInUrlFor(path: string): string {
  const safe = safeReturnPath(path);
  return safe ? `/auth?next=${encodeURIComponent(safe)}` : '/auth';
}

/** Kept across the trip to Google/Apple and back, which lands on the homepage. */
export function rememberReturnPath(path: string | null, now: number = Date.now()): void {
  try {
    const safe = safeReturnPath(path);
    if (safe) sessionStorage.setItem(KEY, JSON.stringify({ path: safe, at: now }));
    else sessionStorage.removeItem(KEY);
  } catch { /* storage unavailable: the visitor simply lands on the homepage */ }
}

export function takeReturnPath(now: number = Date.now()): string | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    sessionStorage.removeItem(KEY);
    const { path, at } = JSON.parse(raw);
    if (typeof at !== 'number' || now - at > AUTH_RETURN_TTL_MS) return null;
    return safeReturnPath(path);
  } catch { return null; }
}

/** Sign-in link that returns to the page the visitor is on right now. */
export function signInUrlHere(): string {
  return signInUrlFor(window.location.pathname + window.location.search);
}
