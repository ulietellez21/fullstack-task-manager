import { useState, useEffect } from 'react'
import AuthForm from './components/AuthForm'
import TaskBoard from './components/TaskBoard'
import type { User } from './types'
import './index.css'

export default function App() {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'))
  const [user, setUser] = useState<User | null>(() => {
    const u = localStorage.getItem('user')
    return u ? JSON.parse(u) : null
  })

  useEffect(() => {
    document.documentElement.classList.add('dark')
  }, [])

  const handleAuth = (t: string, u: User) => {
    localStorage.setItem('token', t)
    localStorage.setItem('user', JSON.stringify(u))
    setToken(t)
    setUser(u)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken(null)
    setUser(null)
  }

  if (!token || !user) return <AuthForm onAuth={handleAuth} />
  return <TaskBoard user={user} onLogout={handleLogout} />
}
