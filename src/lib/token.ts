// Two tokens, two jobs:
// 1. Session token (Better Auth). Long-lived, saved in localStorage so a page
//    reload keeps you logged in. Only sent to /api/auth/* endpoints.
// 2. JWT (15 minutes). Kept in memory only and sent to our own API.

const SESSION_KEY = 'gb-session-token'

export function getSessionToken(): string | null {
  return localStorage.getItem(SESSION_KEY)
}

export function setSessionToken(token: string) {
  localStorage.setItem(SESSION_KEY, token)
}

export function clearTokens() {
  localStorage.removeItem(SESSION_KEY)
  jwt = null
  jwtExpiresAt = 0
}

let jwt: string | null = null
let jwtExpiresAt = 0

export function getCachedJwt(): string | null {
  // Treat the token as expired 30 seconds early to avoid edge cases.
  return jwt && Date.now() < jwtExpiresAt - 30_000 ? jwt : null
}

export function setCachedJwt(token: string) {
  jwt = token
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))
    jwtExpiresAt = Number(payload.exp) * 1000
  } catch {
    jwtExpiresAt = Date.now() + 60_000
  }
}

export function clearCachedJwt() {
  jwt = null
  jwtExpiresAt = 0
}
