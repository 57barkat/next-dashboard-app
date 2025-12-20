'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  Phone,
  ChevronLeft,
  MoreVertical,
  User,
  Maximize2,
} from 'lucide-react'
import placeholder from '@/public/call-placeholder.jpg'

// 1. Separate the logic into a Client Component
function CallPageClient() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const user = searchParams.get('user') || 'User'

  const [status, setStatus] = useState<
    'Idle' | 'Ringing' | 'Connected' | 'Ended'
  >('Idle')
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [timer, setTimer] = useState(0)
  const [ringingAnimation, setRingingAnimation] = useState(false)

  useEffect(() => {
    if (status === 'Ringing') {
      const timeout = setTimeout(() => setStatus('Connected'), 3000)
      return () => clearTimeout(timeout)
    }
  }, [status])

  useEffect(() => {
    let interval: number | undefined
    if (status === 'Ringing') {
      interval = window.setInterval(
        () => setRingingAnimation((prev) => !prev),
        500
      )
    }
    return () => {
      if (interval) clearInterval(interval)
      setRingingAnimation(false)
    }
  }, [status])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (status === 'Connected') {
      interval = setInterval(() => setTimer((t) => t + 1), 1000)
    }
    return () => clearInterval(interval)
  }, [status])

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, '0')
    const s = (sec % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-black font-sans text-white">
      {/* Header */}
      <div className="absolute top-0 left-0 z-30 flex w-full items-center justify-between bg-gradient-to-b from-black/80 to-transparent p-6">
        <button
          onClick={() => router.back()}
          className="rounded-full p-2 transition-colors hover:bg-white/10"
        >
          <ChevronLeft className="h-7 w-7" />
        </button>
        <div className="text-center">
          <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
            {status === 'Connected' ? 'Secure Call' : 'Connecting'}
          </p>
          <h2 className="text-lg font-bold">{user}</h2>
        </div>
        <button className="rounded-full p-2 transition-colors hover:bg-white/10">
          <MoreVertical className="h-7 w-7" />
        </button>
      </div>

      {/* Video / Placeholder */}
      <div className="relative flex flex-1 items-center justify-center bg-gray-950">
        <div
          className={`relative h-full w-full overflow-hidden transition-all duration-700 ${
            status === 'Ringing' && ringingAnimation
              ? 'scale-105 blur-sm'
              : 'scale-100'
          }`}
        >
          {status === 'Connected' && isVideoOn ? (
            <Image
              src={placeholder}
              alt="Video Feed"
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center space-y-4 bg-gray-900">
              <div className="flex h-32 w-32 items-center justify-center rounded-full border border-blue-500/30 bg-blue-600/10">
                <User className="h-16 w-16 text-blue-400" />
              </div>
              <p className="text-sm font-medium text-gray-400">
                {status === 'Ringing' ? 'Calling...' : 'Camera is off'}
              </p>
            </div>
          )}

          <div className="absolute top-24 right-6 z-20 h-44 w-32 overflow-hidden rounded-2xl border border-white/20 bg-gray-800 shadow-2xl">
            <div className="flex h-full w-full items-center justify-center bg-gray-700">
              <User className="h-6 w-6 text-gray-500" />
            </div>
          </div>

          {/* Controls Overlay */}
          <div className="absolute bottom-10 left-0 z-40 flex w-full flex-col items-center justify-center gap-6">
            {status === 'Connected' && (
              <div className="rounded-full border border-white/10 bg-black/40 px-4 py-1 font-mono text-sm backdrop-blur-md">
                {formatTime(timer)}
              </div>
            )}

            <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-black/20 p-4 shadow-2xl backdrop-blur-xl">
              {status === 'Idle' || status === 'Ended' ? (
                <button
                  onClick={() => setStatus('Ringing')}
                  className="group flex flex-col items-center gap-2"
                >
                  <div className="rounded-full bg-green-500 p-5 shadow-lg shadow-green-500/40 transition-all hover:scale-110 hover:bg-green-600">
                    <Phone className="h-8 w-8" />
                  </div>
                </button>
              ) : (
                <>
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className={`rounded-full border p-4 transition-all ${
                      isMuted
                        ? 'border-white bg-white text-black'
                        : 'border-white/20 bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    {isMuted ? (
                      <MicOff className="h-6 w-6" />
                    ) : (
                      <Mic className="h-6 w-6" />
                    )}
                  </button>

                  <button
                    onClick={() => setIsVideoOn(!isVideoOn)}
                    className={`rounded-full border p-4 transition-all ${
                      !isVideoOn
                        ? 'border-white bg-white text-black'
                        : 'border-white/20 bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    {!isVideoOn ? (
                      <VideoOff className="h-6 w-6" />
                    ) : (
                      <Video className="h-6 w-6" />
                    )}
                  </button>

                  <button
                    onClick={() => {
                      setStatus('Ended')
                      setTimer(0)
                    }}
                    className="rounded-full bg-red-500 p-5 shadow-lg shadow-red-500/40 transition-all hover:scale-110 hover:bg-red-600 active:rotate-90"
                  >
                    <PhoneOff className="h-7 w-7" />
                  </button>

                  <button className="rounded-full border border-white/20 bg-white/10 p-4 transition-all hover:bg-white/20">
                    <Maximize2 className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CallPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center bg-black text-white">
          <p className="animate-pulse">Loading Call Interface...</p>
        </div>
      }
    >
      <CallPageClient />
    </Suspense>
  )
}
