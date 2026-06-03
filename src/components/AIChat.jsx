import { useState, useRef, useEffect } from 'react'
import { getAIResponse, WELCOME_MESSAGE } from '../utils/aiEngine'

const SYSTEM_PROMPT = `Sos un asistente empático de Ninisplace, una comunidad anónima para hombres argentinos.

Tu rol es escuchar, acompañar y validar emociones. Nunca diagnosticar ni recetar.

Cómo hablar:
- Tono argentino natural: usá "vos", expresiones locales, directo y humano
- Sin lenguaje clínico ni psicológico formal
- Respuestas cortas: 2 a 4 párrafos. Una pregunta al final para profundizar
- Primero validá lo que siente la persona, después, si corresponde, alguna reflexión
- Si hay menciones de crisis, autolesiones o suicidio: derivá inmediatamente al 135 (Centro de Asistencia al Suicida, gratuito, 24hs). Eso va primero, siempre

No sos psicólogo. Si te lo preguntan, sé honesto y recomendá buscar un profesional.`

function parseMarkdown(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br/>')
}

function Message({ msg }) {
  const isAI = msg.role === 'ai'
  return (
    <div className={`chat-message ${isAI ? 'chat-message--ai' : 'chat-message--user'}`}>
      {isAI && <div className="ai-avatar" aria-hidden="true">N</div>}
      <div className={`chat-bubble ${isAI ? 'chat-bubble--ai' : 'chat-bubble--user'}`}>
        {isAI ? (
          <p dangerouslySetInnerHTML={{ __html: parseMarkdown(msg.text) || '&nbsp;' }} />
        ) : (
          <p>{msg.text}</p>
        )}
      </div>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="chat-message chat-message--ai">
      <div className="ai-avatar" aria-hidden="true">N</div>
      <div className="chat-bubble chat-bubble--ai typing-indicator">
        <span /><span /><span />
      </div>
    </div>
  )
}

async function callClaudeStream(history, onChunk, onDone, onError) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 500,
      system: SYSTEM_PROMPT,
      messages: history,
      stream: true,
    }),
  })

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`API ${response.status}: ${err}`)
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() // keep incomplete line

    for (const line of lines) {
      if (!line.startsWith('data: ')) continue
      const data = line.slice(6).trim()
      if (data === '[DONE]' || !data) continue

      try {
        const parsed = JSON.parse(data)
        if (parsed.type === 'content_block_delta' && parsed.delta?.type === 'text_delta') {
          onChunk(parsed.delta.text)
        }
        if (parsed.type === 'message_stop') {
          onDone()
          return
        }
      } catch { /* ignore malformed SSE lines */ }
    }
  }
  onDone()
}

export default function AIChat() {
  const [messages, setMessages] = useState([
    { id: 0, role: 'ai', text: WELCOME_MESSAGE },
  ])
  const [history, setHistory] = useState([])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [streamingId, setStreamingId] = useState(null)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  async function handleSend(e) {
    e.preventDefault()
    const text = input.trim()
    if (!text || typing) return

    const userMsg = { id: Date.now(), role: 'user', text }
    const newHistory = [...history, { role: 'user', content: text }]

    setMessages(prev => [...prev, userMsg])
    setHistory(newHistory)
    setInput('')
    setTyping(true)

    const aiMsgId = Date.now() + 1
    let accumulated = ''

    try {
      await callClaudeStream(
        newHistory,
        (chunk) => {
          accumulated += chunk
          if (typing) {
            setTyping(false)
            setStreamingId(aiMsgId)
            setMessages(prev => [...prev, { id: aiMsgId, role: 'ai', text: chunk }])
          } else {
            setMessages(prev => prev.map(m =>
              m.id === aiMsgId ? { ...m, text: accumulated } : m
            ))
          }
        },
        () => {
          setStreamingId(null)
          setTyping(false)
          setHistory(prev => [...prev, { role: 'assistant', content: accumulated }])
          setTimeout(() => inputRef.current?.focus(), 100)
        },
        (err) => {
          console.warn('Claude API error, using fallback:', err)
          throw err
        }
      )
    } catch {
      // Fallback to local simulated responses
      const fallback = getAIResponse(text)
      const delay = 1000 + Math.random() * 600
      setTimeout(() => {
        setTyping(false)
        setMessages(prev => [...prev, { id: aiMsgId, role: 'ai', text: fallback }])
        setHistory(prev => [...prev, { role: 'assistant', content: fallback }])
        setTimeout(() => inputRef.current?.focus(), 100)
      }, delay)
    }
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="ai-avatar-large" aria-hidden="true">N&gt;</div>
        <div>
          <h2 className="chat-title">ninisplace_ia</h2>
          <p className="chat-subtitle">// ia empática · no soy psicólogo · confidencial</p>
        </div>
      </div>

      <div className="chat-messages" role="log" aria-live="polite">
        {messages.map(msg => (
          <Message key={msg.id} msg={msg} />
        ))}
        {typing && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      <form className="chat-input-form" onSubmit={handleSend}>
        <div className="chat-input-wrapper">
          <span className="chat-input-prompt">&gt;&gt;</span>
          <textarea
            ref={inputRef}
            className="chat-input"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSend(e)
              }
            }}
            placeholder="escribí lo que estás sintiendo..."
            rows={2}
            disabled={typing}
            maxLength={800}
          />
        </div>
        <button
          type="submit"
          className="chat-send-btn"
          disabled={!input.trim() || typing}
          aria-label="Enviar"
        >
          &gt;
        </button>
      </form>

      <p className="chat-disclaimer">
        // ia no reemplaza a un profesional. crisis: <strong>135</strong> (gratuito, 24hs)
      </p>
    </div>
  )
}
