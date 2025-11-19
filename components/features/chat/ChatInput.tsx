'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'

type Props = { onSend: (message: string) => void }

export function ChatInput({ onSend }: Props) {
  const [message, setMessage] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = message.trim()
    if (!trimmed) return
    onSend(trimmed)
    setMessage('')
  }

  return (
    <form onSubmit={submit} className="border-t border-ocean-700 p-3">
      <div className="flex items-end gap-2">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask me anything or log a meal..."
          className="flex-1 min-h-[44px] max-h-32 resize-none rounded-md bg-ocean-900 text-white placeholder-ocean-400 p-2 border border-ocean-700"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              submit(e)
            }
          }}
        />
        <button
          type="submit"
          disabled={!message.trim()}
          className="shrink-0 inline-flex items-center justify-center h-10 w-10 rounded-md bg-ocean-600 text-white disabled:opacity-50"
          aria-label="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </form>
  )
}

