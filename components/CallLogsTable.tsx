'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Phone } from 'lucide-react'

export type CallLog = {
  id: number
  user: string
  status: 'Connected' | 'Missed'
  duration: string
}

type StatusFilter = 'All' | 'Connected' | 'Missed'

type Props = {
  data: CallLog[]
}

const ITEMS_PER_PAGE = 10

export default function CallLogsTable({ data }: Props) {
  const router = useRouter()
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All')
  const [currentPage, setCurrentPage] = useState(1)

  const filteredData =
    statusFilter === 'All'
      ? data
      : data.filter((item) => item.status === statusFilter)

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE)

  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  return (
    <div className="rounded-2xl border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-800">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-gray-800">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
          Call History
        </h2>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as StatusFilter)
            setCurrentPage(1)
          }}
          className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 sm:w-auto dark:border-gray-700 dark:bg-gray-900 dark:text-white"
        >
          <option value="All">All Statuses</option>
          <option value="Connected">Connected</option>
          <option value="Missed">Missed</option>
        </select>
      </div>

      {/* Table Wrapper */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-50 text-xs text-gray-500 uppercase dark:bg-gray-900/50 dark:text-gray-400">
            <tr>
              <th className="px-4 py-3 sm:px-6">User</th>
              <th className="px-4 py-3 sm:px-6">Status</th>
              <th className="px-4 py-3 sm:px-6">Duration</th>
              <th className="px-4 py-3 text-right sm:px-6">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {paginatedData.map((log) => (
              <tr
                key={log.id}
                className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-700/30"
              >
                <td className="px-4 py-3 font-medium text-gray-900 sm:px-6 dark:text-white">
                  {log.user}
                </td>

                <td className="px-4 py-3 sm:px-6">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      log.status === 'Connected'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                        : 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        log.status === 'Connected'
                          ? 'bg-emerald-500'
                          : 'bg-rose-500'
                      }`}
                    />
                    {log.status}
                  </span>
                </td>

                <td className="px-4 py-3 text-gray-600 sm:px-6 dark:text-gray-400">
                  {log.duration}
                </td>

                {/* ACTION BUTTON */}
                <td className="px-4 py-3 text-right sm:px-6">
                  <button
                    onClick={() => router.push(`/call?user=${log.user}`)}
                    aria-label={`Call back ${log.user}`}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95 sm:px-4"
                  >
                    <Phone size={14} />
                    <span className="hidden sm:inline">Call Back</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex flex-col gap-4 border-t border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-gray-800">
        <p className="text-sm text-gray-500">
          Showing page {currentPage} of {totalPages}
        </p>

        <div className="flex gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium hover:bg-gray-50 disabled:opacity-50 dark:border-gray-700 dark:hover:bg-gray-800"
          >
            Previous
          </button>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium hover:bg-gray-50 disabled:opacity-50 dark:border-gray-700 dark:hover:bg-gray-800"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
