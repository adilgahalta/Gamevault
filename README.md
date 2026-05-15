## Quick Start##

### Requirement

- **Node.js** 18.17 atau lebih baru
- **pnpm** (package manager), npm, atau yarn

### Instalasi

1. **Clone atau extract project**

```bash
cd gamevault
```

2. **Install dependencies**

```bash
npm install
# atau pnpm install / yarn install
```

3. **Jalankan development server**

```bash
npm run dev
# atau pnpm run dev / yarn dev
```

4. **Buka browser**

```
http://localhost:3000
```

### Build untuk Production

```bash
npm build
npm start
```

---

### Tech Stack & Alasan Pemilihan

- Next.js (App Router): Dipilih karena fitur Server-Side Rendering (SSR) yang unggul untuk SEO dan performa, serta sistem routing berbasis file yang sangat efisien.

- TypeScript: Memberikan keamanan tipe data (type-safety) untuk meminimalisir bug selama pengembangan.

- Tailwind CSS: Mempercepat proses styling, fleksibel dan ringan.

- Shadcn/UI: Digunakan untuk komponen dasar (seperti button, card) agar UI tetap konsisten.

- Lucide React: Koleksi ikon yang ringan dan konsisten secara visual.

## 📁 Project Structure

├── app/ # Routing & Halaman (App Router)
│ ├── games/ # Route: /games (Daftar Game)
│ │ ├── [slug]/ # Dynamic Route: Detail Game
│ │ │ ├── not-found.tsx # Error 404 khusus halaman game
│ │ │ └── page.tsx # Tampilan detail game
│ │ └── page.tsx # Tampilan daftar game
│ ├── wishlist/ # Route: /wishlist
│ ├── layout.tsx # Layout
│ ├── not-found.tsx # Global 404 Page
│ └── page.tsx # Homepage
├── components/ # UI Components
│ ├── ui/ # Base UI (Shadcn)
│ └── header.tsx explore games,wishlish,button dark
├── data/ # Data Storage
│ └── games.json # Sumber data lokal game
├── hooks/ # Custom React Hooks
│ ├── use-mobile.ts # Usehook untuk mendeteksi perangkat mobile atau pc
│ ├── use-toast.ts # notifikasi toast
│ └── use-wishlist.ts # Management state wishlist
├── lib/ # Utilities & Core Logic
│ ├── types.ts # Definisi interface TypeScript
│ └── utils.ts # Helper functions
├── public/ # Static Assets (Logo & Icons)
└── styles/ # Styling
└── globals.css # Tailwind & Global CSS

## Fitur yang Sudah Selesai

### Core Features

- [x] **Homepage** - Featured banner carousel + new releases grid
- [x] **Games Catalog** - Grid view dengan 30+ games
- [x] **Search** - Search real-time berdasarkan nama game
- [x] **Filter** - By genre dan platform (multi-select)
- [x] **Game Detail Page** - Info lengkap + screenshot gallery dengan lightbox
- [x] **Wishlist** - Add/remove games, persistent storage, total price calculation

### UI/UX Features

- [x] **Responsive Design** - optimal di semua ukuran layar
- [x] **Dark Mode** - Darkmode
- [x] **Loading States** - Skeleton loaders untuk semua pages
- [x] **Empty States** - UI khusus untuk search kosong, wishlist kosong, 404
- [x] **Toast Notifications** - Feedback saat add/remove wishlist
- [x] **Image Optimization** - Next.js Image component dengan lazy loading
- [x] **Animations** - Smooth transitions & hover effects

## ⚠️ Trade-Offs & Kendala yang Ditemui

- TypeScript Type Mismatch
  Masalah: Data dari games.json kadang punya field yang kosong atau formatnya beda, sehingga TypeScript sering kasih garis merah (error) saat kita mencoba akses properti seperti game.rating.

Solusi: Membuat interface yang solid di lib/types.ts dan melakukan validasi data (misal memberikan nilai default 0 jika rating tidak ada).
