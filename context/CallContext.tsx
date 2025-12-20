'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useRef,
} from 'react'

export type CallStatus = 'Idle' | 'Ringing' | 'Connected' | 'Ended'

interface CallContextType {
  status: CallStatus
  isMuted: boolean
  isVideoOn: boolean
  timer: number
  startCall: () => void
  endCall: () => void
  toggleMute: () => void
  toggleVideo: () => void
}

const CallContext = createContext<CallContextType | undefined>(undefined)

export const CallProvider = ({ children }: { children: ReactNode }) => {
  const [status, setStatus] = useState<CallStatus>('Idle')
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [timer, setTimer] = useState(0)
  const intervalRef = useRef<number | null>(null)
  const ringingTimeoutRef = useRef<number | null>(null)

  const startCall = () => {
    setStatus('Ringing')
    setTimer(0)

    ringingTimeoutRef.current = window.setTimeout(() => {
      setStatus('Connected')
    }, 2000)
  }

  const endCall = () => {
    setStatus('Ended')
    setTimer(0)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    if (ringingTimeoutRef.current) {
      clearTimeout(ringingTimeoutRef.current)
      ringingTimeoutRef.current = null
    }
  }

  useEffect(() => {
    let interval: number | undefined

    if (status === 'Connected') {
      interval = window.setInterval(() => {
        setTimer((prev) => prev + 1)
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [status])

  const toggleMute = () => setIsMuted((prev) => !prev)
  const toggleVideo = () => setIsVideoOn((prev) => !prev)

  return (
    <CallContext.Provider
      value={{
        status,
        isMuted,
        isVideoOn,
        timer,
        startCall,
        endCall,
        toggleMute,
        toggleVideo,
      }}
    >
      {children}
    </CallContext.Provider>
  )
}

export const useCall = (): CallContextType => {
  const context = useContext(CallContext)
  if (!context) throw new Error('useCall must be used within CallProvider')
  return context
}
