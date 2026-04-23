import { useState, useEffect, useCallback } from 'react'
import { Plus, LogOut, CheckCircle2, Circle, Trash2, Flag, Calendar } from 'lucide-react'
import api from '../api/client'
import type { Task, User } from '../types'

const priorityColor = { low: 'text-green-500', medium: 'text-yellow-500', high: 'text-red-500' }
const priorityLabel = { low: 'Baja', medium: 'Media', high: 'Alta' }

interface Props { user: User; onLogout: () => void }

export default function TaskBoard({ user, onLogout }: Props) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<'all' | 'pending' | 'done'>('all')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', priority: 'medium', due_date: '' })

  const load = useCallback(async () => {
    const params: Record<string, string> = {}
    if (filter === 'pending') params.completed = 'false'
    if (filter === 'done') params.completed = 'true'
    const { data } = await api.get('/tasks/', { params })
    setTasks(data)
  }, [filter])

  useEffect(() => { load() }, [load])

  const toggle = async (task: Task) => {
    await api.patch(`/tasks/${task.id}`, { completed: !task.completed })
    load()
  }

  const remove = async (id: number) => {
    await api.delete(`/tasks/${id}`)
    load()
  }

  const create = async (e: React.FormEvent) => {
    e.preventDefault()
    await api.post('/tasks/', { ...form, due_date: form.due_date || null })
    setForm({ title: '', description: '', priority: 'medium', due_date: '' })
    setShowForm(false)
    load()
  }

  const pending = tasks.filter(t => !t.completed).length

  return (
    <div className="min-h-screen">
      <header className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">TaskFlow</h1>
          <p className="text-sm text-gray-500">Hola, {user.name} · {pending} pendientes</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-medium transition-colors">
            <Plus size={16} /> Nueva tarea
          </button>
          <button onClick={onLogout} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors">
            <LogOut size={18} />
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex gap-2 mb-6">
          {(['all', 'pending', 'done'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${filter === f ? 'bg-blue-500 text-white' : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'}`}>
              {f === 'all' ? 'Todas' : f === 'pending' ? 'Pendientes' : 'Completadas'}
            </button>
          ))}
        </div>

        {showForm && (
          <form onSubmit={create} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 mb-4 space-y-3">
            <input className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm focus:outline-none focus:border-blue-500"
              placeholder="Título de la tarea *" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
            <textarea className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm focus:outline-none focus:border-blue-500 resize-none"
              placeholder="Descripción (opcional)" rows={2} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            <div className="flex gap-3">
              <select className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none"
                value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
                <option value="low">Prioridad baja</option>
                <option value="medium">Prioridad media</option>
                <option value="high">Prioridad alta</option>
              </select>
              <input type="date" className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none"
                value={form.due_date} onChange={e => setForm({ ...form, due_date: e.target.value })} />
            </div>
            <div className="flex gap-2 justify-end">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700">Cancelar</button>
              <button type="submit" className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium">Crear</button>
            </div>
          </form>
        )}

        <div className="space-y-2">
          {tasks.length === 0 && <p className="text-center text-gray-400 py-12">No hay tareas aquí</p>}
          {tasks.map(task => (
            <div key={task.id} className={`bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4 flex items-start gap-3 transition-opacity ${task.completed ? 'opacity-60' : ''}`}>
              <button onClick={() => toggle(task)} className="mt-0.5 flex-shrink-0">
                {task.completed ? <CheckCircle2 size={20} className="text-blue-500" /> : <Circle size={20} className="text-gray-300" />}
              </button>
              <div className="flex-1 min-w-0">
                <p className={`font-medium text-sm ${task.completed ? 'line-through text-gray-400' : 'text-gray-900 dark:text-white'}`}>{task.title}</p>
                {task.description && <p className="text-xs text-gray-400 mt-0.5 truncate">{task.description}</p>}
                <div className="flex items-center gap-3 mt-1.5">
                  <span className={`flex items-center gap-1 text-xs font-medium ${priorityColor[task.priority]}`}>
                    <Flag size={11} />{priorityLabel[task.priority]}
                  </span>
                  {task.due_date && <span className="flex items-center gap-1 text-xs text-gray-400"><Calendar size={11} />{task.due_date}</span>}
                </div>
              </div>
              <button onClick={() => remove(task.id)} className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0 mt-0.5">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
