import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { API_URL, authClient } from '@/lib/auth-client'
import { clearCachedJwt, getCachedJwt, getSessionToken, setCachedJwt } from '@/lib/token'

// One axios instance for our own API. It adds "Authorization: Bearer <JWT>"
// automatically when the user is logged in.
export const api = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 20_000,
})

let jwtRequest: Promise<string | null> | null = null

// Gets a fresh JWT from Better Auth using the saved session token.
// Several requests at once share one token request.
export async function getJwt(): Promise<string | null> {
  const cached = getCachedJwt()
  if (cached) return cached
  if (!getSessionToken()) return null

  jwtRequest ??= authClient
    .$fetch<{ token: string }>('/token', { method: 'GET' })
    .then(({ data }) => {
      if (!data?.token) return null
      setCachedJwt(data.token)
      return data.token
    })
    .finally(() => {
      jwtRequest = null
    })

  return jwtRequest
}

api.interceptors.request.use(async (config) => {
  const token = await getJwt()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// If a JWT expired in the middle of a request, get a new one and retry once.
api.interceptors.response.use(undefined, async (error: AxiosError) => {
  const config = error.config as (InternalAxiosRequestConfig & { _retried?: boolean }) | undefined
  if (error.response?.status === 401 && config && !config._retried && getSessionToken()) {
    config._retried = true
    clearCachedJwt()
    const token = await getJwt()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
      return api(config)
    }
  }
  return Promise.reject(error)
})
