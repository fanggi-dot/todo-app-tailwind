import TodoItem from './TodoItem.jsx'

export default function TodoList({ todos, onDelete, onEdit, onToggle }) {
  if (todos.length === 0) {
    return (
      <div className="rounded-b-2xl border-x border-b border-white/10 bg-stub-paper px-6 py-14 text-center sm:px-10">
        <p className="font-stamp text-sm text-ink-soft">
          Loket kosong. Belum ada tiket dicetak.
        </p>
        <p className="mt-1 font-body text-xs text-ink-soft/70">
          Tambahkan tugas pertamamu lewat kolom di atas.
        </p>
      </div>
    )
  }

  return (
    <ul className="rounded-b-2xl border-x border-b border-white/10 bg-booth-bg shadow-2xl shadow-black/40 overflow-hidden">
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          index={index}
          onDelete={onDelete}
          onEdit={onEdit}
          onToggle={onToggle}
        />
      ))}
    </ul>
  )
}
