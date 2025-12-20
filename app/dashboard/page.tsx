'use client'

import { useEffect, useState } from 'react'
import StatCard from '@/components/StatCard'
import CallLogsTable from '@/components/CallLogsTable'
import { fetchUserStats, fetchCallLogs } from '@/lib/api'

interface UserStat {
  label: string
  value: number
}

interface CallLog {
  id: number
  user: string
  status: 'Connected' | 'Missed'
  duration: string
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-700">Loading dashboard...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-lg text-red-600">{error}</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {userStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Call Logs Table */}
      <CallLogsTable data={callLogs} />
    </div>
  )
}
