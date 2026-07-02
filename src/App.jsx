import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import TodoInput from './components/TodoInput.jsx'
import TodoList from './components/TodoList.jsx'

const initialTodos = [
  { id: 1, text: 'Baca modul Tailwind CSS', done: true },
  { id: 2, text: 'Buat komponen TodoItem', done: false },
  { id: 3, text: 'Push ke GitHub sebelum deadline', done: false },
]

export default function App() {
  const [todos, setTodos] = useState(initialTodos)
  const [nextId, setNextId] = useState(4)

  const remaining = todos.filter((t) => !t.done).length

  // useEffect: keep the browser tab title in sync with unfinished ticket count
  useEffect(() => {
    document.title =
      remaining > 0 ? `(${remaining}) Task Stubs - belum selesai` : 'Task Stubs - semua beres!'
  }, [remaining])

  function addTodo(text) {
    setTodos((prev) => [...prev, { id: nextId, text, done: false }])
    setNextId((id) => id + 1)
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  function editTodo(id, newText) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text: newText } : t)))
  }

  function toggleTodo(id) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  return (
    <div className="min-h-screen bg-booth-bg px-4 py-10 font-body sm:px-6 sm:py-16">
      <div className="mx-auto max-w-xl">
        <Header remaining={remaining} total={todos.length} />
        <TodoInput onAdd={addTodo} />
        <TodoList todos={todos} onDelete={deleteTodo} onEdit={editTodo} onToggle={toggleTodo} />

        <p className="mt-6 text-center font-mono text-[11px] uppercase tracking-widest text-stub-paper/25">
          Simpan tiketmu &middot; React + Tailwind CSS
        </p>
      </div>
    </div>
  )
}
