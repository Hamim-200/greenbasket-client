import axios from 'axios'

// Turns any error (axios, Better Auth, plain Error) into a message for a toast.
export function getErrorMessage(error: unknown, fallback = 'Something went wrong. Please try again.'): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) return 'Cannot reach the server. Check your connection and try again.'
    const data = error.response.data as { message?: string } | undefined
    return data?.message || fallback
  }
  if (error instanceof Error && error.message) return error.message
  if (typeof error === 'object' && error && 'message' in error && typeof error.message === 'string') {
    return error.message
  }
  return fallback
}
