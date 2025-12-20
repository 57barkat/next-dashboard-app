'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type Message = {
  id: number
  user: string
  text: string
  timestamp: string
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, user: 'Alice', text: 'Hello!', timestamp: '10:00 AM' },
    { id: 2, user: 'Bob', text: 'Hi there!', timestamp: '10:01 AM' },
  ])
  const [input, setInput] = useState('')
  const [darkMode, setDarkMode] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = () => {
    if (!input.trim()) return
    const newMsg: Message = {
      id: messages.length + 1,
      user: 'You',
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages((prev) => [...prev, newMsg])
    setInput('')

    // Mock "other user" response after 1 second
    setTimeout(() => {
      const reply: Message = {
        id: messages.length + 2,
        user: 'Bot',
        text: `You said: "${input}"`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
      setMessages((prev) => [...prev, reply])
    }, 1000)
  }

  return (
    <div className={`${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'} min-h-screen flex flex-col`}>
      {/* Header */}
      <div className="p-4 flex justify-between items-center border-b border-gray-300 dark:border-gray-700">
        <h1 className="text-xl font-bold">Chat Room</h1>
        <div className="flex items-center gap-2">
          <button onClick={() => setDarkMode(!darkMode)} className="px-2 py-1 rounded border">
            {darkMode ? 'Light' : 'Dark'}
          </button>
          <button onClick={() => setMessages([])} className="px-2 py-1 rounded border text-red-600">
            Clear
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className={`p-2 rounded max-w-xs break-words ${
                msg.user === 'You'
                  ? 'bg-blue-500 text-white self-end'
                  : 'bg-gray-300 dark:bg-gray-700 text-black self-start'
              }`}
            >
              <div className="text-sm font-medium">{msg.user}</div>
              <div>{msg.text}</div>
              <div className="text-xs text-gray-500 mt-1">{msg.timestamp}</div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-300 dark:border-gray-700 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Type a message..."
          className="flex-1 rounded border px-3 py-2 focus:outline-none"
        />
        <button onClick={sendMessage} className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">
          Send
        </button>
      </div>
    </div>
  )
}
