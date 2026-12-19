import { createAuthClient } from 'better-auth/react'
import { inferAdditionalFields, jwtClient } from 'better-auth/client/plugins'
import { getSessionToken, setSessionToken } from '@/lib/token'

export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '')

// Better Auth client. It talks to the server at <API_URL>/api/auth.
// We use bearer tokens (not cookies) because the client and the API live on
// different domains in production.
export const authClient = createAuthClient({
  baseURL: API_URL,
  basePath: '/api/auth',
  plugins: [
    inferAdditionalFields({
      user: {
        role: { type: 'string', required: false },
        status: { type: 'string', required: false, input: false },
        phone: { type: 'string', required: false },
        storeName: { type: 'string', required: false },
        storeAddress: { type: 'string', required: false },
      },
    }),
    jwtClient(),
  ],
  fetchOptions: {
    auth: {
      type: 'Bearer',
      token: () => getSessionToken() ?? '',
    },
    // After sign up / sign in, the server sends the session token in a header.
    onSuccess: (ctx) => {
      const token = ctx.response.headers.get('set-auth-token')
      if (token) setSessionToken(token)
    },
  },
})
