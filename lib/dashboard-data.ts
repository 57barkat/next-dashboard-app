import { CallLog } from '@/components/CallLogsTable'

export const userStats = [
  { label: 'Active Users', value: 120 },
  { label: 'Total Calls', value: 340 },
  { label: 'Missed Calls', value: 18 },
  { label: 'Messages', value: 890 },
]


export const callLogs: CallLog[] = Array.from({ length: 42 }, (_, i) => ({
  id: i + 1,
  user: `User ${i + 1}`,
  status: (i % 2 === 0 ? 'Connected' : 'Missed') as 'Connected' | 'Missed',
  duration: `${Math.floor(Math.random() * 10) + 1} min`,
}))
