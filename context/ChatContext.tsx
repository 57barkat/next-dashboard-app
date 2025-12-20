'use client'

import React, { createContext, useContext, useReducer, useEffect } from 'react'

interface Message {
  id: number
  user: string
  text: string
  timestamp: string
}

interface ChatContextType {
  messages: Message[]
  addMessage: (msg: Message) => void
  clearMessages: () => void
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

function messagesReducer(
  state: Message[],
  action: { type: string; payload?: Message | Message[] }
) {
  switch (action.type) {
    case 'ADD':
      return [...state, action.payload as Message]
    case 'CLEAR':
      return []
    case 'SET':
      return Array.isArray(action.payload) ? action.payload : []
    default:
      return state
  }
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [messages, dispatch] = useReducer(messagesReducer, [])

  useEffect(() => {
    const savedMessages = localStorage.getItem('chat_history')
    if (savedMessages) {
      try {
        const parsed: Message[] = JSON.parse(savedMessages)
        dispatch({ type: 'SET', payload: parsed })
      } catch (e) {
        console.error('Failed to parse chat history', e)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('chat_history', JSON.stringify(messages))
  }, [messages])

  const addMessage = (msg: Message) => {
    dispatch({ type: 'ADD', payload: msg })
  }

  const clearMessages = () => {
    dispatch({ type: 'CLEAR' })
    localStorage.removeItem('chat_history')
  }

  return (
    <ChatContext.Provider value={{ messages, addMessage, clearMessages }}>
      {children}
    </ChatContext.Provider>
  )
}

export function useChat() {
  const context = useContext(ChatContext)
  if (!context) throw new Error('useChat must be used within a ChatProvider')
  return context
}
