export default function Header({ remaining, total }) {
  return (
    <header className="relative overflow-hidden rounded-t-2xl bg-booth-bg2 border border-white/10 border-b-0 px-6 py-7 sm:px-10 sm:py-9">
      {/* marquee bulbs row, evokes a ticket booth sign */}
      <div className="absolute inset-x-0 top-0 flex justify-around pt-2 opacity-40">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="hidden h-1.5 w-1.5 rounded-full bg-stamp-gold sm:block"
          />
        ))}
      </div>

      <p className="font-mono text-xs uppercase tracking-[0.3em] text-stamp-gold">
        Window No. 01 &middot; Now Issuing
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-stub-paper sm:text-4xl">
        Task Stubs
      </h1>
      <p className="mt-1 font-body text-sm text-stub-paper/60">
        Setiap tugas adalah tiket. Selesaikan untuk mencapnya.
      </p>

      <div className="mt-5 flex items-center gap-3">
        <div className="flex items-baseline gap-2 rounded-lg bg-booth-bg px-4 py-2 font-mono">
          <span className="text-2xl font-semibold text-stamp-gold">{remaining}</span>
          <span className="text-xs uppercase tracking-wider text-stub-paper/50">
            belum selesai
          </span>
        </div>
        <div className="text-xs font-mono text-stub-paper/40">
          {total} tiket total
        </div>
      </div>
    </header>
  )
}
