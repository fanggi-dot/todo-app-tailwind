# Task Stubs — To‑Do List App

Tugas Praktikum Pemrograman Web — React + Tailwind CSS.

Setiap tugas ditampilkan sebagai **tiket** di sebuah "loket". Tiket yang
selesai dicap "SELESAI" dan teksnya dicoret, meniru tiket yang sudah
dirobek/ditukar.

## Fitur

- Tambah tiket (todo) baru lewat form input
- Edit teks tiket langsung di tempat (inline edit)
- Hapus tiket
- Tandai tiket selesai / belum selesai (checkbox bulat), dengan
  strikethrough + stempel "SELESAI"
- Counter jumlah tiket yang belum selesai, ditampilkan di header dan di
  judul tab browser (`document.title`)

## Struktur Komponen

```
src/
├── App.jsx                 # state utama (todos), handler add/edit/delete/toggle
├── components/
│   ├── Header.jsx           # judul + counter tiket belum selesai (props)
│   ├── TodoInput.jsx        # form tambah tiket, punya state lokal (useState)
│   ├── TodoList.jsx         # render daftar TodoItem / empty state
│   └── TodoItem.jsx         # satu tiket: checkbox, edit, delete, stempel
└── index.css                # Tailwind directives + animasi stempel
```

Data todo (`text`, `done`, `id`) dikirim dari `App.jsx` ke `TodoList` lalu
ke `TodoItem` melalui **props**. State disimpan dengan `useState` di
`App.jsx` (daftar todo) dan di `TodoInput.jsx` / `TodoItem.jsx` (status
input & mode edit). `useEffect` di `App.jsx` memperbarui `document.title`
setiap kali jumlah todo yang belum selesai berubah.

## Menjalankan secara lokal

Butuh [Node.js](https://nodejs.org/) versi 18 ke atas.

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

Build untuk produksi:

```bash
npm run build
npm run preview
```

## Tech Stack

- React 18 (Vite)
- Tailwind CSS 3
