import './globals.css'
import { ReactNode } from 'react'
import { AuthProvider } from '@/context/AuthContext'
import { ChatProvider } from '@/context/ChatContext'
import { CallProvider } from '@/context/CallContext'

export const metadata = {
  title: 'Next Dashboard',
  description: 'Dashboard with Chat and Call Simulation',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <ChatProvider>
            <CallProvider>{children}</CallProvider>
          </ChatProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
