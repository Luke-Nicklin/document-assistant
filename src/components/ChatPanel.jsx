import { useState, useRef, useEffect } from 'react'
import { Send } from 'lucide-react'
import { getResponseForQuestion } from '../lib/documentRules'

export default function ChatPanel({ messages, onMessagesChange, onAssistantResponse }) {
  const [input, setInput] = useState('')
  const listRef = useRef(null)

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages])

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return

    const userMsg = { id: Date.now(), role: 'user', text: trimmed }
    onMessagesChange((prev) => [...prev, userMsg])
    setInput('')

    // Simulate API delay; in production this would call your backend with the uploaded PDF + question
    setTimeout(() => {
      const { answer, mermaid } = getResponseForQuestion(trimmed)
      const assistantMsg = {
        id: Date.now(),
        role: 'assistant',
        text: answer,
        mermaidCode: mermaid || undefined,
      }
      onMessagesChange((prev) => [...prev, assistantMsg])
      if (onAssistantResponse) {
        onAssistantResponse({ text: answer, mermaidCode: mermaid })
      }
    }, 500)
  }

  return (
    <div className="flex flex-col h-full bg-[var(--color-govuk-surface)] border border-[var(--color-govuk-border)] rounded-md overflow-hidden">
      <div className="px-4 py-3 border-b border-[var(--color-govuk-border)] bg-[var(--color-govuk-background)]">
        <h2 className="text-base font-semibold text-[var(--color-govuk-text)]">
          Chat
        </h2>
      </div>
      <div
        ref={listRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`
                max-w-[85%] rounded-md px-3 py-2 text-sm
                ${msg.role === 'user'
                  ? 'bg-[var(--color-govuk-brand)] text-white'
                  : 'bg-[var(--color-govuk-background)] text-[var(--color-govuk-text)] border border-[var(--color-govuk-border)]'
                }
              `}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="p-3 border-t border-[var(--color-govuk-border)]">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about the document…"
            className="flex-1 rounded-md border border-[var(--color-govuk-border)] px-3 py-2 text-sm text-[var(--color-govuk-text)] placeholder:text-[var(--color-govuk-text-secondary)] focus:border-[var(--color-govuk-brand)]"
            aria-label="Chat message"
          />
          <button
            type="submit"
            className="shrink-0 rounded-md bg-[var(--color-govuk-brand)] text-white p-2 hover:bg-[var(--color-govuk-brand-hover)] transition-colors"
            aria-label="Send message"
          >
            <Send size={20} />
          </button>
        </div>
      </form>
    </div>
  )
}
