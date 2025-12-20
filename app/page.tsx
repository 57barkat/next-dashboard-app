'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/dashboard')
    }, 3500)

    return () => clearTimeout(timer)
  }, [router])

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gray-950">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px]"
      />

      <div className="z-10 flex flex-col items-center">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-2xl shadow-blue-500/40"
        >
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: 360 }}
            transition={{
              delay: 0.5,
              type: 'spring',
              stiffness: 260,
              damping: 20,
            }}
            className="text-4xl"
          >
            🚀
          </motion.span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-5xl font-extrabold text-transparent"
        >
          NextConnect
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-4 text-xs font-semibold tracking-[0.3em] text-gray-500 uppercase"
        >
          Initializing Experience...
        </motion.p>

        <div className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-gray-800">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ delay: 1.2, duration: 2, ease: 'easeInOut' }}
            className="h-full w-full bg-gradient-to-r from-blue-500 to-indigo-500"
          />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1] }}
        transition={{ delay: 3.2, duration: 0.3 }}
        className="pointer-events-none absolute inset-0 z-50 bg-white"
      />
    </main>
  )
}
