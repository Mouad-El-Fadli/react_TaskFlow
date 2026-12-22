import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

const API_URL = 'http://localhost:3001'
const TaskContext = createContext(null)

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`Erreur API (${response.status})`)
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadTasks = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const data = await request('/tasks')
      setTasks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadTasks()
  }, [loadTasks])

  const addTask = async (task) => {
    const createdTask = await request('/task', {
      method: 'POST',
      body: JSON.stringify(task),
    })
    setTasks((current) => [...current, createdTask])
  }

  const updateTask = async (id, task) => {
    const updatedTask = await request(`/task/${id}`, {
      method: 'PUT',
      body: JSON.stringify(task),
    })
    setTasks((current) =>
      current.map((item) => (item.id === id ? updatedTask : item)),
    )
  }

  const deleteTask = async (id) => {
    await request(`/task/${id}`, { method: 'DELETE' })
    setTasks((current) => current.filter((item) => item.id !== id))
  }

  const value = useMemo(
    () => ({
      tasks,
      loading,
      error,
      loadTasks,
      addTask,
      updateTask,
      deleteTask,
    }),
    [tasks, loading, error, loadTasks],
  )

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}

export function useTasks() {
  const context = useContext(TaskContext)
  if (!context) {
    throw new Error('useTasks doit être utilisé dans TaskProvider')
  }
  return context
}
