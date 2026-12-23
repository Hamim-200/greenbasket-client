import { useCallback, useEffect, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { sendChat } from '@/lib/ai-api'
import { getErrorMessage } from '@/lib/errors'
import type { ChatMessage } from '@/types/ai'

const STORAGE_KEY = 'gb-assistant'
const newId = () => Math.random().toString(36).slice(2, 10)

function loadMessages(): ChatMessage[] {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '[]') as ChatMessage[]
  } catch {
    return []
  }
}

// Chat state for the assistant. Kept in sessionStorage so it survives page changes
// and refreshes, and disappears when the tab is closed.
export function useAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>(loadMessages)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
  }, [messages])

  const mutation = useMutation({
    mutationFn: sendChat,
    onSuccess: (data) => {
      setError(null)
      setMessages((list) => [...list, { id: newId(), role: 'model', text: data.reply, products: data.products }])
    },
    onError: (err) => {
      setError(getErrorMessage(err, 'The assistant could not answer right now. Please try again.'))
      // Mark the question so it is not sent again as history
      setMessages((list) => list.map((m, i) => (i === list.length - 1 ? { ...m, failed: true } : m)))
    },
  })

  const send = useCallback(
    (text: string) => {
      const clean = text.trim()
      if (!clean || mutation.isPending) return
      const next = [...messages.filter((m) => !m.failed), { id: newId(), role: 'user' as const, text: clean }]
      setError(null)
      setMessages(next)
      mutation.mutate(next)
    },
    [messages, mutation],
  )

  const retry = useCallback(() => {
    const last = messages.at(-1)
    if (last?.role === 'user' && last.failed) send(last.text)
  }, [messages, send])

  const clear = useCallback(() => {
    setMessages([])
    setError(null)
    mutation.reset()
  }, [mutation])

  return { messages, send, retry, clear, error, isThinking: mutation.isPending }
}
