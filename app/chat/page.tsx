'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useChat } from '@/context/ChatContext'
import {
  Send,
  Trash2,
  Moon,
  Sun,
  User,
  Bot,
  MoreHorizontal,
} from 'lucide-react'

export default function ChatPage() {
  const { messages, addMessage, clearMessages } = useChat()
  const [input, setInput] = useState('')
  const [darkMode, setDarkMode] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () =>
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })

  useEffect(() => scrollToBottom(), [messages])

  const sendMessage = () => {
    if (!input.trim()) return

    const newMsg = {
      id: Date.now(),
      user: 'You',
      text: input,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    }
    addMessage(newMsg)
    setInput('')

    setTimeout(() => {
      addMessage({
        id: Date.now() + 1,
        user: 'Bot',
        text: `I'm a simulation! You said: "${input}"`,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      })
    }, 1000)
  }

  return (
    <div
      className={`flex h-screen flex-col transition-colors duration-300 ${
        darkMode ? 'bg-[#0B141A] text-white' : 'bg-[#F0F2F5] text-gray-900'
      }`}
    >
      <header
        className={`fixed top-0 left-0 z-20 flex w-full items-center justify-between px-6 py-4 shadow-sm ${
          darkMode
            ? 'border-b border-gray-700 bg-[#202C33]'
            : 'border-b border-gray-200 bg-white'
        }`}
      >
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white">
              <Bot size={24} />
            </div>
            <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-white bg-green-500"></span>
          </div>
          <div>
            <h1 className="text-lg font-bold">Support Bot</h1>
            <p className="text-xs font-medium text-green-500">Online</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`rounded-full p-2 transition-colors ${
              darkMode
                ? 'text-yellow-400 hover:bg-gray-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            onClick={clearMessages}
            className="rounded-full p-2 text-red-500 transition-colors hover:bg-red-50"
            title="Clear Chat"
          >
            <Trash2 size={20} />
          </button>
          <button className="rounded-full p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">
            <MoreHorizontal size={20} />
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pt-20 pb-24">
        <div className="mx-auto flex max-w-4xl flex-col space-y-4 px-4 md:px-0">
          <AnimatePresence initial={false}>
            {messages.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center pt-20 text-center"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                  <User className="text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold">No messages yet</h3>
                <p className="max-w-xs text-sm text-gray-500 dark:text-gray-400">
                  Send a message to start a real-time conversation.
                </p>
              </motion.div>
            ) : (
              messages.map((msg) => {
                const isYou = msg.user === 'You'
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, scale: 0.9, x: isYou ? 20 : -20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    className={`flex ${isYou ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`group relative max-w-[80%] rounded-2xl px-4 py-2.5 shadow-sm md:max-w-md ${
                        isYou
                          ? 'rounded-tr-none bg-blue-600 text-white'
                          : darkMode
                            ? 'rounded-tl-none bg-[#202C33] text-white'
                            : 'rounded-tl-none border border-gray-100 bg-white text-gray-800'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                      <div
                        className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${
                          isYou ? 'text-blue-100' : 'text-gray-400'
                        }`}
                      >
                        {msg.timestamp}
                        {isYou && <span className="text-xs">✓✓</span>}
                      </div>
                    </div>
                  </motion.div>
                )
              })
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer
        className={`fixed bottom-0 left-0 z-20 w-full p-4 ${
          darkMode ? 'bg-[#202C33]' : 'border-t border-gray-200 bg-white'
        }`}
      >
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 md:px-0">
          <div
            className={`flex flex-1 items-center rounded-xl px-4 py-1 transition-all focus-within:ring-2 focus-within:ring-blue-500/50 ${
              darkMode ? 'bg-[#2A3942]' : 'bg-gray-100'
            }`}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type a message..."
              className="w-full bg-transparent py-3 text-sm placeholder-gray-500 focus:outline-none"
            />
          </div>
          <button
            onClick={sendMessage}
            disabled={!input.trim()}
            className="rounded-xl bg-blue-600 p-3 text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 active:scale-95 disabled:opacity-50 disabled:hover:bg-blue-600"
          >
            <Send size={20} />
          </button>
        </div>
      </footer>
    </div>
  )
}
