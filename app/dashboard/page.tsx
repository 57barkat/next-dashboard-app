import Header from '@/components/Header'
import StatCard from '@/components/StatCard'
import CallLogsTable from '@/components/CallLogsTable'
import { fetchUserStats, fetchCallLogs } from '@/lib/api'

export default async function DashboardPage() {
  const [userStats, callLogs] = await Promise.all([
    fetchUserStats(),
    fetchCallLogs(),
  ])

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <Header />

      <main className="space-y-6 p-4 md:p-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {userStats.map((stat) => (
            <StatCard key={stat.label} label={stat.label} value={stat.value} />
          ))}
        </div>

        <div className="mt-6">
          <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
            Recent Call Logs
          </h2>

          <CallLogsTable data={callLogs} />
        </div>
      </main>
    </div>
  )
}
