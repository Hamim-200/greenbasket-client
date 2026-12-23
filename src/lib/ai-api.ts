import { api } from '@/lib/api'
import type { ApiResponse } from '@/types'
import type { ChatMessage, ChatReply } from '@/types/ai'

export const CHAT_HISTORY_LIMIT = 10 // the server accepts the last 10 messages
export const CHAT_MESSAGE_MAX = 500

// Sends the recent conversation; the server adds live products and asks Gemini
export async function sendChat(messages: ChatMessage[]) {
  const payload = messages
    .filter((m) => !m.failed)
    .slice(-CHAT_HISTORY_LIMIT)
    .map(({ role, text }) => ({ role, text }))
  const { data } = await api.post<ApiResponse<ChatReply>>('/ai/chat', { messages: payload })
  return data.data
}
