import axios from 'axios'

export interface UserStat {
  label: string
  value: number
}

export interface CallLog {
  id: number
  user: string
  status: 'Connected' | 'Missed'
  duration: string
}

interface UserApiResponse {
  id: number
  name: string
}

interface CommentApiResponse {
  postId: number
  id: number
  name: string
  email: string
  body: string
}

export const fetchUserStats = async (): Promise<UserStat[]> => {
  const res = await axios.get<UserApiResponse[]>(
    'https://jsonplaceholder.typicode.com/users'
  )

  return [
    { label: 'Active Users', value: res.data.length },
    { label: 'Messages', value: 89 },
    { label: 'Calls Made', value: 142 },
    { label: 'Avg Duration', value: 6 },
  ]
}

export const fetchCallLogs = async (): Promise<CallLog[]> => {
  const res = await axios.get<CommentApiResponse[]>(
    'https://jsonplaceholder.typicode.com/comments?_limit=50'
  )

  return res.data.map((item, index) => {
    return {
      id: index + 1,
      user: item.name,
      status: index % 2 === 0 ? 'Connected' : 'Missed',
      duration: `${Math.floor(Math.random() * 10) + 1} min`,
    }
  })
}
