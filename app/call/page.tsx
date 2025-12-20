'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import placeholder from '@/public/call-placeholder.jpg'

export default function CallPage() {
  const [callStatus, setCallStatus] = useState<'Idle' | 'Ringing' | 'Connected' | 'Ended'>('Idle')
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [timer, setTimer] = useState(0)
  const intervalRef = useRef<number | null>(null)

  // Start Call
  const startCall = () => {
    setCallStatus('Ringing')
    setTimer(0)

    setTimeout(() => {
      setCallStatus('Connected')
    }, 2000)
  }

  // End Call
  const endCall = () => {
    setCallStatus('Ended')
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  // Timer effect
  useEffect(() => {
    if (callStatus === 'Connected') {
      intervalRef.current = window.setInterval(() => {
        setTimer((t) => t + 1)
      }, 1000)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [callStatus])

  // Auto-reset after call ended
  useEffect(() => {
    if (callStatus === 'Ended') {
      const resetTimeout = setTimeout(() => {
        setCallStatus('Idle')
        setTimer(0)
      }, 3000)

      return () => clearTimeout(resetTimeout)
    }
  }, [callStatus])

  // Format timer
  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0')
    const s = (sec % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4 space-y-6">
      <h1 className="text-2xl font-bold">Call Simulation</h1>

      {/* Call Screen */}
      <div className="relative w-full max-w-md bg-black rounded-xl overflow-hidden shadow-lg transition-all duration-500">
        {/* Video / Placeholder */}
        <div className="relative w-full h-64">
          {callStatus === 'Connected' && isVideoOn ? (
            <Image
              src={placeholder}
              alt="Video Feed"
              className="object-cover w-full h-full animate-pulse"
              fill
              priority
            />
          ) : (
            <div className="w-full h-64 flex items-center justify-center bg-gray-800 text-white text-lg">
              {callStatus === 'Ringing' ? 'Ringing...' : 'Video Off'}
            </div>
          )}
        </div>

        {/* Call Status */}
        <div className="absolute top-2 left-2 bg-black/60 text-white px-3 py-1 rounded-lg text-sm transition-all duration-300">
          {callStatus}
        </div>

        {/* Timer */}
        {callStatus === 'Connected' && (
          <div className="absolute top-2 right-2 bg-black/60 text-white px-3 py-1 rounded-lg text-sm transition-all duration-300">
            {formatTime(timer)}
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 justify-center">
        <button
          onClick={startCall}
          disabled={callStatus === 'Connected' || callStatus === 'Ringing'}
          className="px-4 py-2 rounded bg-green-600 text-white disabled:opacity-50 hover:bg-green-700 transition-colors"
        >
          Start Call
        </button>

        <button
          onClick={() => setIsMuted((m) => !m)}
          disabled={callStatus !== 'Connected'}
          className="px-4 py-2 rounded bg-yellow-500 text-white disabled:opacity-50 hover:bg-yellow-600 transition-colors"
        >
          {isMuted ? 'Unmute' : 'Mute'}
        </button>

        <button
          onClick={() => setIsVideoOn((v) => !v)}
          disabled={callStatus !== 'Connected'}
          className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-50 hover:bg-blue-700 transition-colors"
        >
          {isVideoOn ? 'Video Off' : 'Video On'}
        </button>

        <button
          onClick={endCall}
          disabled={callStatus === 'Idle' || callStatus === 'Ended'}
          className="px-4 py-2 rounded bg-red-600 text-white disabled:opacity-50 hover:bg-red-700 transition-colors"
        >
          End Call
        </button>
      </div>
    </div>
  )
}
