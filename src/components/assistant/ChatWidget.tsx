import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { useLocation } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { MessageCircle, RotateCcw, SendHorizontal, Sparkles, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useAssistant } from '@/hooks/useAssistant'
import { CHAT_MESSAGE_MAX } from '@/lib/ai-api'
import { ChatBubble, TypingIndicator } from './ChatBubble'

const QUICK_PROMPTS = [
  'Plan my weekly groceries',
  'What do I need for chicken biryani?',
  'How much is 500 g?',
  'Healthy breakfast ideas',
]

// Floating "Ask Basket Buddy" button + chat panel on public pages
export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const { messages, send, retry, clear, error, isThinking } = useAssistant()
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const { pathname } = useLocation()

  // Close when the page changes (product link, or Login after "Add to Cart")
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(false)
  }

  // Keep the newest message in view
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, isThinking, error, open])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  // Esc closes the panel
  useEffect(() => {
    if (!open) return
    const onKey = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const submit = (value = text) => {
    if (!value.trim() || isThinking) return
    send(value)
    setText('')
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    submit()
  }

  // Enter sends, Shift+Enter makes a new line
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  const tooLong = text.length > CHAT_MESSAGE_MAX
  const lastFailed = messages.at(-1)?.failed

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Basket Buddy shopping assistant"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-3 bottom-20 z-50 flex h-[min(600px,calc(100svh-7rem))] flex-col overflow-hidden rounded-2xl border bg-background shadow-xl sm:inset-x-auto sm:right-6 sm:w-[380px]"
          >
            <header className="flex items-center gap-3 border-b px-4 py-3">
              <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Sparkles className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-semibold">Basket Buddy</h2>
                <p className="text-xs text-muted-foreground">Your AI grocery helper</p>
              </div>
              {messages.length > 0 && (
                <Button variant="ghost" size="icon" className="size-8" onClick={clear} aria-label="Clear chat" title="Clear chat">
                  <Trash2 className="size-4" />
                </Button>
              )}
              <Button variant="ghost" size="icon" className="size-8" onClick={() => setOpen(false)} aria-label="Close assistant">
                <X className="size-4" />
              </Button>
            </header>

            <div ref={listRef} className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 py-4" aria-live="polite">
              {messages.length === 0 && (
                <div className="flex flex-col gap-3">
                  <div className="rounded-2xl rounded-bl-sm bg-muted px-3.5 py-2 text-sm leading-relaxed">
                    Hi! I can plan a weekly list, suggest what to buy for a recipe, or explain units like kg and dozen. What do you need today?
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => submit(prompt)}
                        className="rounded-full border px-3 py-1.5 text-xs transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((message) => (
                <ChatBubble key={message.id} message={message} onNavigate={() => setOpen(false)} />
              ))}

              {isThinking && <TypingIndicator />}

              {error && (
                <div className="flex flex-col items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
                  <p>{error}</p>
                  {lastFailed && (
                    <Button variant="outline" size="sm" className="h-7 text-xs" onClick={retry}>
                      <RotateCcw className="size-3" /> Try again
                    </Button>
                  )}
                </div>
              )}
            </div>

            <form onSubmit={onSubmit} className="border-t p-3">
              <div className="flex items-end gap-2">
                <Textarea
                  ref={inputRef}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="Ask about groceries..."
                  rows={1}
                  aria-label="Message"
                  className="max-h-28 min-h-10 resize-none text-sm"
                />
                <Button type="submit" size="icon" className="size-10 shrink-0" disabled={!text.trim() || tooLong || isThinking} aria-label="Send">
                  <SendHorizontal className="size-4" />
                </Button>
              </div>
              <p className="mt-1.5 flex justify-between text-[11px] text-muted-foreground">
                <span>AI answers can be wrong. Check prices in the cart.</span>
                {text.length > CHAT_MESSAGE_MAX - 100 && (
                  <span className={tooLong ? 'text-destructive' : ''}>
                    {text.length}/{CHAT_MESSAGE_MAX}
                  </span>
                )}
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <Button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close assistant' : 'Ask Basket Buddy'}
        className="fixed right-4 bottom-4 z-50 h-12 gap-2 rounded-full px-4 shadow-lg sm:right-6 sm:bottom-6"
      >
        {open ? <X className="size-5" /> : <MessageCircle className="size-5" />}
        <span className="hidden sm:inline">{open ? 'Close' : 'Ask Basket Buddy'}</span>
      </Button>
    </>
  )
}
