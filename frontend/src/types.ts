export interface User { id: number; name: string; email: string; created_at: string }
export interface Task {
  id: number; title: string; description: string; completed: boolean
  priority: 'low' | 'medium' | 'high'; due_date: string | null; created_at: string; updated_at: string
}
export interface AuthState { user: User | null; token: string | null }
