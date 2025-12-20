'use client'

import { useEffect, useState } from 'react'
import Header from '@/components/Header'
import StatCard from '@/components/StatCard'
import CallLogsTable, { CallLog } from '@/components/CallLogsTable'
import { fetchUserStats, fetchCallLogs } from '@/lib/api'

interface UserStat {
  label: string
  value: number
}

export default function DashboardPage() {
  const [userStats, setUserStats] = useState<UserStat[]>([])
  const [callLogs, setCallLogs] = useState<CallLog[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const stats = await fetchUserStats()
        const logs = await fetchCallLogs()
        setUserStats(stats)
        setCallLogs(logs)
      } catch (err) {
        console.error('Error fetching dashboard data:', err)
        setError('Failed to load dashboard data.')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <Header />

      <main className="space-y-6 p-4 md:p-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center space-y-4">
            <p className="text-lg text-gray-700 dark:text-gray-300">
              Loading dashboard...
            </p>
            <div className="flex space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-20 w-32 animate-pulse rounded bg-gray-200 dark:bg-gray-700"
                ></div>
              ))}
            </div>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center">
            <p className="text-lg text-red-600">{error}</p>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Dashboard
            </h1>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {userStats.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>

            <div className="mt-6">
              <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                Recent Call Logs
              </h2>
              <CallLogsTable data={callLogs} />
            </div>
          </>
        )}
      </main>
    </div>
  )
}
