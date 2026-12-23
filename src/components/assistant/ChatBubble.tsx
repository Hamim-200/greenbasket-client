import { cn } from '@/lib/utils'
import type { ChatMessage } from '@/types/ai'
import { ChatProductCard } from './ChatProductCard'

// One message. Assistant text keeps its line breaks ("-" lists stay readable).
export function ChatBubble({ message, onNavigate }: { message: ChatMessage; onNavigate: () => void }) {
  const mine = message.role === 'user'
  return (
    <div className={cn('flex flex-col gap-2', mine ? 'items-end' : 'items-start')}>
      <div
        className={cn(
          'max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2 text-sm leading-relaxed',
          mine ? 'rounded-br-sm bg-primary text-primary-foreground' : 'rounded-bl-sm bg-muted text-foreground',
          message.failed && 'opacity-60',
        )}
      >
        {message.text}
      </div>
      {!!message.products?.length && (
        <div className="flex w-full flex-col gap-2">
          {message.products.map((product) => (
            <ChatProductCard key={product._id} product={product} onOpen={onNavigate} />
          ))}
        </div>
      )}
    </div>
  )
}

export function TypingIndicator() {
  return (
    <div className="flex w-fit items-center gap-1 rounded-2xl rounded-bl-sm bg-muted px-3.5 py-3" aria-label="Assistant is typing">
      {[0, 150, 300].map((delay) => (
        <span key={delay} className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60" style={{ animationDelay: `${delay}ms` }} />
      ))}
    </div>
  )
}
