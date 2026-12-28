
import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_URL = 'http://localhost:5000/api/tasks'

function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [dueDate, setDueDate] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Get all tasks
  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL)
      setTasks(response.data)
      setError('')
    } catch (error) {
      console.error(error)
      setError('Could not load tasks.')
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  // Reset form
  const resetForm = () => {
    setEditingId(null)
    setTitle('')
    setDescription('')
    setPriority('Medium')
    setDueDate('')
  }

  // Add or update task
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!title.trim()) {
      setError('Please enter a task title.')
      return
    }

    try {
      setLoading(true)
      setError('')

      const taskData = {
        title: title.trim(),
        description: description.trim(),
        priority,
        dueDate: dueDate || null
      }

      if (editingId) {
        await axios.patch(`${API_URL}/${editingId}`, taskData)
      } else {
        await axios.post(API_URL, {
          ...taskData,
          status: 'Pending'
        })
      }

      resetForm()
      await fetchTasks()
    } catch (error) {
      console.error(error)
      setError('Could not save task.')
    } finally {
      setLoading(false)
    }
  }

  // Edit task
  const handleEdit = (task) => {
    setEditingId(task._id)
    setTitle(task.title)
    setDescription(task.description || '')
    setPriority(task.priority)
    setDueDate(task.dueDate ? task.dueDate.slice(0, 10) : '')

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Delete task
  const handleDeleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`)
      await fetchTasks()
    } catch (error) {
      console.error(error)
      setError('Could not delete task.')
    }
  }

  // Mark completed
  const handleCompleteTask = async (id) => {
    try {
      await axios.patch(`${API_URL}/${id}`, {
        status: 'Completed'
      })
      await fetchTasks()
    } catch (error) {
      console.error(error)
      setError('Could not update task status.')
    }
  }

  return (
    <div>
      <h1>Campus Task Tracker</h1>

      <h2>{editingId ? 'Edit Task' : 'Add New Task'}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Enter task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label>Priority</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <label>Due Date</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : editingId ? 'Update Task' : 'Add Task'}
        </button>

        {editingId && (
          <button type="button" onClick={resetForm}>
            Cancel Edit
          </button>
        )}
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <h2>My Tasks ({tasks.length})</h2>

      {tasks.length === 0 ? (
        <p>No tasks found. Add your first task!</p>
      ) : (
        tasks.map((task) => (
          <div key={task._id}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Priority: {task.priority}</p>
            <p>Status: {task.status}</p>
            <p>
              Due Date: {task.dueDate
                ? new Date(task.dueDate).toLocaleDateString()
                : 'Not set'}
            </p>

            <button onClick={() => handleEdit(task)}>
              Edit
            </button>

            {task.status === 'Pending' && (
              <button onClick={() => handleCompleteTask(task._id)}>
                Mark as Completed
              </button>
            )}

            <button onClick={() => handleDeleteTask(task._id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  )
}

export default App
