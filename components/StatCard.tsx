import { ArrowUpRight, Users, MessageCircle, PhoneCall, Clock } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  label: string
  value: number
}

const iconMap: Record<string, LucideIcon> = {
  'Active Users': Users,
  'Messages': MessageCircle,
  'Calls Made': PhoneCall,
  'Avg Duration': Clock,
}

export default function StatCard({ label, value }: StatCardProps) {
  const Icon = iconMap[label] || MessageCircle

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-800">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
          <h3 className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">{value.toLocaleString()}</h3>
        </div>
        <div className="rounded-xl bg-blue-50 p-3 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-900/30">
          <Icon size={24} />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-1 text-xs font-medium text-green-600">
        <ArrowUpRight size={14} />
        <span>+12.5% from last week</span>
      </div>
    </div>
  )
}