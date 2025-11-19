'use client'

import { useEffect, useRef, useState } from 'react'
import { useSendMessageMutation, useGetChatHistoryQuery } from '@/store/api/chatApi'
import type { ChatMessage as ChatMessageType } from '@/types/models'
import { toast } from 'sonner'
import { ChatInput } from '@/components/features/chat/ChatInput'

function ChatBubble({ message }: { message: ChatMessageType }) {
  const isUser = message.role === 'user'
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[80%] rounded-xl px-4 py-2 text-sm ${isUser ? 'bg-ocean-600 text-white' : 'bg-ocean-800 text-ocean-100'}`}>
        {message.content}
      </div>
    </div>
  )
}

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessageType[]>([])
  const [conversationId, setConversationId] = useState<string | undefined>(undefined)
  const [sendMessage, { isLoading }] = useSendMessageMutation()
  const { data: history } = useGetChatHistoryQuery({ limit: 50 })
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (history && history.length) {
      setMessages(history)
      setConversationId(history[0]?.conversation_id)
    }
  }, [history])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const handleSend = async (text: string) => {
    const local: ChatMessageType = {
      id: `${Date.now()}`,
      conversation_id: conversationId || '',
      role: 'user',
      content: text,
      created_at: new Date().toISOString(),
    }
    setMessages((prev) => [...prev, local])

    try {
      const res = await sendMessage({ message: text, conversation_id: conversationId }).unwrap()
      // assistant reply
      const reply: ChatMessageType = {
        id: `${Date.now()}-a`,
        conversation_id: res.conversation_id,
        role: 'assistant',
        content: res.reply,
        created_at: new Date().toISOString(),
      }
      setConversationId(res.conversation_id)
      setMessages((prev) => [...prev, reply])
      if (res.actions?.length) {
        res.actions.forEach((a) => toast.success(a.message))
      }
    } catch (e) {
      toast.error('Failed to send message')
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-3">
        {messages.map((m) => (
          <ChatBubble key={m.id} message={m} />
        ))}
        {isLoading && (
          <div className="text-ocean-300 text-sm">Assistant is typing…</div>
        )}
        <div ref={endRef} />
      </div>
      <ChatInput onSend={handleSend} />
    </div>
  )
}

