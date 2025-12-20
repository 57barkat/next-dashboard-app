import axios from 'axios'
export interface Comment {
  postId: number
  id: number
  name: string
  email: string
  body: string
}

 export interface CallLog {
  id: number
  user: string
  status: 'Connected' | 'Missed'
  duration: string
}

// Fetch user stats
export const fetchUserStats = async () => {
  const res = await axios.get('https://jsonplaceholder.typicode.com/users')
  const users: { id: number; name: string }[] = res.data

  return [
    { label: 'Total Users', value: users.length },
    { label: 'Total Posts', value: 100 }, // Mock
    { label: 'Active Users', value: 42 }, // Mock
    { label: 'Messages', value: 89 }, // Mock
  ]
}

// Fetch call logs
export const fetchCallLogs = async (): Promise<CallLog[]> => {
  const res = await axios.get('https://jsonplaceholder.typicode.com/comments?_limit=50')
  const comments: Comment[] = res.data

  return comments.map((item, i) => ({
    id: i + 1,
    user: item.name,
    status: i % 2 === 0 ? 'Connected' : 'Missed',
    duration: `${Math.floor(Math.random() * 10) + 1} min`,
  }))
}
