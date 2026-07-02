import { useState } from 'react'

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-2 border-x border-white/10 bg-booth-bg2 px-6 py-5 sm:flex-row sm:items-center sm:px-10"
    >
      <label htmlFor="todo-text" className="sr-only">
        Tulis tugas baru
      </label>
      <input
        id="todo-text"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Tulis tiket baru... misal: Kerjakan revisi bab 3"
        className="flex-1 rounded-lg border border-white/10 bg-booth-bg px-4 py-2.5 font-body text-sm text-stub-paper placeholder:text-stub-paper/30 outline-none focus:border-stamp-gold focus:ring-2 focus:ring-stamp-gold/30"
      />
      <button
        type="submit"
        className="rounded-lg bg-stamp-gold px-5 py-2.5 font-display text-sm font-semibold text-booth-bg transition hover:bg-stamp-gold/90 active:scale-[0.98] sm:shrink-0"
      >
        Cetak Tiket
      </button>
    </form>
  )
}
