/// <reference types="vite/client" />

// Tell TypeScript which VITE_ variables exist (all are public, never secrets)
interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_GOOGLE_CLIENT_ID: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}