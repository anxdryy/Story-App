# StoryNest — Story App (Dicoding Submission)

Aplikasi web berbagi cerita yang dibangun sebagai submission proyek Dicoding.
Menggunakan **Lit Web Components**, **Bootstrap 5**, **Sass**, dan **Webpack 5**.

---

## 🚀 Cara Menjalankan

```bash
# 1. Clone / extract project
cd story-app

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm start
# Buka http://localhost:8080

# 4. Build production
npm run build
```

---

## 📁 Struktur Project

```
story-app/
├── src/
│   ├── index.html                  ← HTML template utama
│   ├── index.js                    ← Entry point JS
│   │
│   ├── components/                 ← 7 Lit Web Components
│   │   ├── app-root.js             ← (7) App Shell + Router (shadow: OFF)
│   │   ├── app-navbar.js           ← (1) Navbar + Offcanvas (shadow: OFF)
│   │   ├── stories-list.js         ← (3) Dashboard / Daftar Stories (shadow: OFF)
│   │   ├── story-card.js           ← (2) Story Card  ⭐ shadow DOM ON
│   │   ├── story-modal.js          ← (4) Story Detail Modal ⭐ shadow DOM ON
│   │   ├── add-story-form.js       ← (5) Form Tambah Story (shadow: OFF)
│   │   └── about-page.js           ← (6) Halaman About / Profil (shadow: OFF)
│   │
│   ├── styles/                     ← Sass Modules (semua @use, TIDAK @import)
│   │   ├── main.scss               ← Entry point Sass (@use semua modul)
│   │   ├── _variables.scss         ← Variabel Sass (warna, font, spacing, dll)
│   │   ├── _mixins.scss            ← Mixin Sass (responsive, flex, card, dll)
│   │   ├── _base.scss              ← Base/reset styles
│   │   ├── _navbar.scss            ← Navbar & Offcanvas styles
│   │   ├── _cards.scss             ← Story card styles
│   │   ├── _forms.scss             ← Form & photo upload styles
│   │   └── _about.scss             ← About page styles
│   │
│   └── utils/                      ← Utility functions
│       ├── dateFormatter.js        ← Format tanggal ISO 8601 → manusia
│       ├── storiesData.js          ← Fetch DATA.json + addStory()
│       ├── router.js               ← Hash-based SPA router
│       └── i18n.js                 ← Localization (ID + EN)
│
├── package.json
├── webpack.config.js
├── .babelrc
└── README.md
```

---

## ✅ Pemenuhan Kriteria

### Kriteria 1: Story Dummy
- ✅ Fetch data dari `DATA.json` Dicoding via `src/utils/storiesData.js`
- ✅ Caching hasil fetch agar tidak re-fetch berulang

### Kriteria 2: Fungsionalitas
- ✅ **Halaman Dashboard** (`#/`): Navbar + daftar story (nama, foto, deskripsi, tanggal)
- ✅ **Halaman Tambah Story** (`#/add`): Form dengan input `description` dan `photo`

### Kriteria 3: Desain Berbeda dari Money Tracker App
- ✅ Navbar dengan **Offcanvas** di mobile (`data-bs-toggle="offcanvas"`)
- ✅ Data ditampilkan dalam **card** dengan gambar, avatar, dan badge
- ✅ **Halaman baru**: About/Profil Developer (`#/about`)
- ✅ Layout form tambah story berbeda total (photo upload zone, header gradient)

### Kriteria 4: Sass dengan Fitur Lengkap
| Fitur | File | Contoh |
|-------|------|--------|
| **Variable** | `_variables.scss` | `$color-accent: #e94560` |
| **Mixin** | `_mixins.scss` | `@mixin flex-center`, `@mixin card-base` |
| **Nested Selector** | semua `_*.scss` | `.story-card { &__body { ... } }` |
| **Ampersand Operator** | `_forms.scss`, `_cards.scss` | `&:hover`, `&.active`, `&.is-valid` |
| **Modular @use** | `main.scss` | `@use 'variables' as v; @use 'mixins' as m;` |
- ✅ **TIDAK ada @import** pada custom styling (Bootstrap menggunakan @import secara internal — ini pengecualian yang diperbolehkan)

### Kriteria 5: Bootstrap Components
| Komponen | Digunakan di |
|----------|-------------|
| **Navbar** | `app-navbar.js` |
| **Offcanvas** | `app-navbar.js` (mobile menu) |
| **Card** | `stories-list.js`, `about-page.js` |
| **Modal** | Bootstrap Modal ID `storyDetailModal` |
| **Badge** | `stories-list.js`, `about-page.js` |
| **Alert** | `stories-list.js` (error state) |
| **Toast** | `add-story-form.js` (success/error notif) |
| **Accordion** | `about-page.js` (FAQ) |
| **List Group** | `about-page.js` (fitur list) |
| **Spinner** | `add-story-form.js` (loading state) |
- ✅ **Bootstrap Form Validation** di halaman tambah story (`needs-validation`, `was-validated`)
- ✅ **Bootstrap Grid System** di semua halaman (`col-12 col-sm-6 col-lg-4 col-xl-3`)

### Kriteria 6: Minimal 5 Lit Components
| No | Component | Shadow DOM | Keterangan |
|----|-----------|-----------|------------|
| 1 | `app-root` | ❌ OFF | App Shell + SPA Router |
| 2 | `app-navbar` | ❌ OFF | Navbar + Offcanvas + Language Toggle |
| 3 | `stories-list` | ❌ OFF | Dashboard: fetch & render stories |
| 4 | `story-card` | ✅ **ON** | Card individual story |
| 5 | `story-modal` | ✅ **ON** | Modal detail story |
| 6 | `add-story-form` | ❌ OFF | Form tambah cerita + validation |
| 7 | `about-page` | ❌ OFF | Halaman about + developer profile |

---

## ⭐ Pemenuhan Saran

### Saran 1: Kustomisasi Bootstrap
- ✅ Dikustomisasi di `main.scss`: **Navbar, Card, Button, Badge, Alert, Modal, Form Control** (7 komponen)

### Saran 2: Minimal 2 Lit dengan Shadow DOM ON
- ✅ `story-card.js` — Shadow DOM aktif dengan scoped CSS
- ✅ `story-modal.js` — Shadow DOM aktif dengan scoped CSS

### Saran 3: Lit Localization
- ✅ Implementasi custom localization di `src/utils/i18n.js`
- ✅ Dua bahasa: **Bahasa Indonesia (id)** dan **English (en)**
- ✅ Toggle bahasa di navbar (desktop & mobile offcanvas)
- ✅ Locale disimpan di localStorage agar persist antar sesi

### Saran 4: Format Tanggal yang Mudah Dibaca
- ✅ `src/utils/dateFormatter.js` mengubah ISO 8601 → format manusia
- ✅ `formatDate()` → "Sabtu, 8 Januari 2022"
- ✅ `formatShortDate()` → "8 Jan 2022" (untuk card)
- ✅ `formatRelativeDate()` → "3 tahun yang lalu" (menggunakan `Intl.RelativeTimeFormat`)
- ✅ Perubahan dilakukan via JavaScript, bukan edit DATA.json

### Saran 5: GitHub Repository
- Unggah ke private GitHub repository
- Lampirkan screenshot di folder `screenshots/`

---

## 🛠 Tech Stack

- **Lit 3** — Web Components
- **Bootstrap 5.3** — CSS Framework
- **Sass 1.63** — CSS Preprocessor
- **Webpack 5** — Module Bundler
- **Babel** — ES6+ transpiler

---

## 📝 Catatan Penting

> Bootstrap menggunakan `@import` secara internal pada dependencies-nya.
> Ini adalah pengecualian yang diperbolehkan sesuai instruksi kriteria.
> **Semua custom Sass** menggunakan `@use`, bukan `@import`.
