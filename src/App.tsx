
import { useState } from 'react'
import type { FormEvent } from 'react'

interface Task {
  id: string
  name: string
  completed: boolean
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTask, setNewTask] = useState('')
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editedName, setEditedName] = useState('')

  // Add a task
  const addTask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!newTask.trim()) return

    const task: Task = {
      id: crypto.randomUUID(),
      name: newTask.trim(),
      completed: false,
    }

    setTasks(prev => [...prev, task])
    setNewTask('')
  }

  // Complete or uncomplete a task
  const toggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  // Delete a task
  const deleteTask = (id: string) => {
    setTasks(prev =>
      prev.filter(task => task.id !== id)
    )
  }

  // Start editing
  const startEditing = (task: Task) => {
    setEditingId(task.id)
    setEditedName(task.name)
  }

  // Cancel editing
  const cancelEditing = () => {
    setEditingId(null)
    setEditedName('')
  }

  // Save the new task name
  const saveTask = (id: string) => {
    if (!editedName.trim()) return

    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, name: editedName.trim() }
          : task
      )
    )

    cancelEditing()
  }

  // Filter tasks by name
  const filteredTasks = tasks.filter(task =>
    task.name.toLowerCase().includes(search.trim().toLowerCase())
  )

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-12">

      <div className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-lg">

        <h1 className="mb-6 text-center text-3xl font-bold text-slate-800">
          To-Do List
        </h1>

        {/* Add task */}
        <form
          onSubmit={addTask}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            aria-label="New task"
            placeholder="Enter a task..."
            value={newTask}
            onChange={event => setNewTask(event.target.value)}
            className="min-w-0 flex-1 rounded-lg border border-slate-300 p-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            disabled={!newTask.trim()}
            className="cursor-pointer rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Add Task
          </button>
        </form>

        {/* Search tasks */}
        <input
          type="search"
          aria-label="Search tasks"
          placeholder="Search tasks..."
          value={search}
          onChange={event => setSearch(event.target.value)}
          className="mt-4 w-full rounded-lg border border-slate-300 p-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Task list */}
        <ul className="mt-6 space-y-3">

          {filteredTasks.map(task => (
            <li
              key={task.id}
              className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4"
            >

              <input
                type="checkbox"
                aria-label={`Complete ${task.name}`}
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="h-5 w-5 cursor-pointer accent-blue-600"
              />

              {editingId === task.id ? (
                <>
                  <input
                    type="text"
                    aria-label="Edit task name"
                    value={editedName}
                    onChange={event => setEditedName(event.target.value)}
                    autoFocus
                    className="min-w-0 flex-1 rounded-lg border border-blue-400 p-2 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  <button
                    onClick={() => saveTask(task.id)}
                    disabled={!editedName.trim()}
                    className="cursor-pointer rounded-lg bg-green-600 px-3 py-2 text-sm text-white hover:bg-green-700 disabled:opacity-50"
                  >
                    Save
                  </button>

                  <button
                    onClick={cancelEditing}
                    className="cursor-pointer rounded-lg bg-slate-500 px-3 py-2 text-sm text-white hover:bg-slate-600"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <span
                    className={`min-w-0 flex-1 wrap-break-word ${
                      task.completed
                        ? 'text-slate-400 line-through'
                        : 'text-slate-800'
                    }`}
                  >
                    {task.name}
                  </span>

                  <button
                    onClick={() => startEditing(task)}
                    className="cursor-pointer rounded-lg bg-amber-500 px-3 py-2 text-sm text-white hover:bg-amber-600"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="cursor-pointer rounded-lg bg-red-500 px-3 py-2 text-sm text-white hover:bg-red-600"
                  >
                    Delete
                  </button>
                </>
              )}

            </li>
          ))}

        </ul>

        {/* Empty list message */}
        {filteredTasks.length === 0 && (
          <p className="mt-6 text-center text-slate-500">
            {tasks.length === 0
              ? 'No tasks yet. Add a task!'
              : 'No matching tasks found.'}
          </p>
        )}

      </div>

    </main>
  )
}

export default App
