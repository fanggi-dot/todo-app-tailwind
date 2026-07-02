import { useState } from 'react'

export default function TodoItem({ todo, index, onDelete, onEdit, onToggle }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)

  function saveEdit() {
    const trimmed = draft.trim()
    if (!trimmed) {
      setDraft(todo.text)
      setIsEditing(false)
      return
    }
    onEdit(todo.id, trimmed)
    setIsEditing(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') saveEdit()
    if (e.key === 'Escape') {
      setDraft(todo.text)
      setIsEditing(false)
    }
  }

  return (
    <li className="relative flex items-stretch">
      {/* left perforation strip, torn ticket-stub look */}
      <div className="flex w-6 shrink-0 flex-col items-center justify-center gap-2 bg-booth-bg py-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full bg-stub-paper/10" />
        ))}
      </div>

      <div className="relative flex flex-1 items-center gap-4 border-b border-dashed border-ink/15 bg-stub-paper px-5 py-4 last:border-b-0">
        {/* ticket number */}
        <span className="font-mono text-xs text-ink-soft w-8 shrink-0 tabular-nums">
          #{String(index + 1).padStart(2, '0')}
        </span>

        {/* checkbox */}
        <button
          type="button"
          onClick={() => onToggle(todo.id)}
          aria-pressed={todo.done}
          aria-label={todo.done ? 'Tandai belum selesai' : 'Tandai selesai'}
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
            todo.done
              ? 'border-stamp-red bg-stamp-red text-stub-paper'
              : 'border-ink/30 text-transparent hover:border-stamp-red/60'
          }`}
        >
          <svg viewBox="0 0 12 10" className="h-3 w-3 fill-none stroke-current stroke-[2]">
            <path d="M1 5l3.5 3.5L11 1.5" />
          </svg>
        </button>

        {/* text / edit field */}
        <div className="min-w-0 flex-1">
          {isEditing ? (
            <input
              autoFocus
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={saveEdit}
              onKeyDown={handleKeyDown}
              className="w-full rounded border border-ink/20 bg-white px-2 py-1 font-body text-sm text-ink outline-none focus:border-stamp-gold"
            />
          ) : (
            <p
              className={`truncate font-body text-sm text-ink sm:whitespace-normal ${
                todo.done ? 'text-ink-soft line-through decoration-stamp-red/70 decoration-2' : ''
              }`}
            >
              {todo.text}
            </p>
          )}
        </div>

        {/* action buttons */}
        {!isEditing && (
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              aria-label="Edit tiket"
              className="rounded-md p-2 text-ink-soft transition hover:bg-ink/5 hover:text-ink"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4 fill-none stroke-current stroke-[1.5]">
                <path d="M11 2l3 3-7.5 7.5L3 13l.5-3.5L11 2z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => onDelete(todo.id)}
              aria-label="Hapus tiket"
              className="rounded-md p-2 text-ink-soft transition hover:bg-stamp-red/10 hover:text-stamp-red"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4 fill-none stroke-current stroke-[1.5]">
                <path d="M3 4h10M6.5 4V2.5h3V4M4.5 4l.5 9.5h6l.5-9.5" />
              </svg>
            </button>
          </div>
        )}

        {/* diagonal "SELESAI" stamp when done */}
        {todo.done && (
          <span className="animate-stamp pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 -rotate-12 select-none rounded border-2 border-stamp-red px-2 py-0.5 font-stamp text-[10px] uppercase tracking-widest text-stamp-red opacity-80">
            Selesai
          </span>
        )}
      </div>
    </li>
  )
}
