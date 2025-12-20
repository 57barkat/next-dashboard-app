'use client'

import { useState } from 'react'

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
    <div className="rounded-xl bg-white p-4 shadow">
      {/* Filter */}
      <div className="mb-4 flex items-center gap-2">
        <label className="text-sm font-medium">Filter:</label>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as StatusFilter)
            setCurrentPage(1)
          }}
          className="rounded border px-2 py-1 text-sm"
        >
          <option value="All">All</option>
          <option value="Connected">Connected</option>
          <option value="Missed">Missed</option>
        </select>
      </div>

      {/* Table */}
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b text-left text-sm text-gray-500">
            <th className="py-2">User</th>
            <th>Status</th>
            <th>Duration</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((log) => (
            <tr
              key={log.id}
              className="border-b text-sm transition hover:bg-gray-50"
            >
              <td className="py-2">{log.user}</td>
              <td>
                <span
                  className={`rounded-full px-2 py-1 text-xs ${
                    log.status === 'Connected'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {log.status}
                </span>
              </td>
              <td>{log.duration}</td>
              <td>
                <button
                  title="View details"
                  className="text-blue-600 hover:underline"
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="mt-4 flex justify-between text-sm">
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <div className="space-x-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className="rounded border px-2 py-1 disabled:opacity-50"
          >
            Prev
          </button>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className="rounded border px-2 py-1 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
