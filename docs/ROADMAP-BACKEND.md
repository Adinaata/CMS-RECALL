# Roadmap Implementasi — Backend Knowledge Recall CMS

Referensi utama: [PRD-BACKEND.md](./PRD-BACKEND.md)  
Target arsitektur: `backend/src/` (Express.js ESM, feature-based modular) + database relasional (SQLite untuk dev lokal / PostgreSQL untuk produksi via Prisma) + verifikasi otomatis via Playwright API tests.

---

## Ringkasan Alur Fase

```mermaid
flowchart LR
    F0["Fase 0: Persiapan DB & ORM"] --> F1["Fase 1: Schema & Migration"]
    F1 --> F2["Fase 2: Idempotent Seed"]
    F2 --> F3["Fase 3: Auth & Middleware"]
    F3 --> F4["Fase 4: Core CMS Modules"]
    F4 --> F5["Fase 5: Recall Engine (SM-2)"]
    F5 --> F6["Fase 6: Dashboard & Search"]
    F6 --> F7["Fase 7: Playwright API Testing & Hardening"]
```

---

## Fase 0 — Persiapan Database & Fondasi
**Tujuan:** Menyiapkan koneksi database nyata menggantikan in-memory adapter di `backend/src/config/database.js`.

- [x] Pilih database awal: **SQLite** (cepat untuk lokal tanpa setup server) atau **PostgreSQL**.
- [x] Install ORM (`prisma`, `@prisma/client`) dan inisialisasi `backend/prisma/schema.prisma`.
- [x] Tambahkan `DATABASE_URL` dan `JWT_SECRET` ke `backend/.env` dan `backend/.env.example`.
- [x] Update `backend/src/config/env.js` untuk membaca & memvalidasi `databaseUrl` dan `jwtSecret`.
- [x] Update `backend/src/config/database.js` untuk mengekspor instance `prisma` dan graceful disconnect saat `SIGINT`/`SIGTERM`.

**Deliverable:** Server terhubung ke database tanpa error.

---

## Fase 1 — Schema Relasional & Migration
**Tujuan:** Menerjemahkan 8 tabel dari PRD ke schema Prisma/SQL lengkap dengan relasi dan index.

- [x] Definisi model:
  - `User` (`id`, `name`, `email`, `password_hash`, `role`, `created_at`)
  - `Topic` (`id`, `user_id`, `name`, `slug`, `description`, `color_accent`, `icon`, timestamps)
  - `Concept` (`id`, `user_id`, `topic_id`, `title`, `slug`, `summary`, `when_to_use`, `content_md`, `code_snippet`, `code_lang`, `gotchas`, `mastery_level`, `status`, `is_pinned`, `last_reviewed_at`, `next_review_at`, timestamps)
  - `Tag` & `ConceptTag` (relasi N:M)
  - `Flashcard` (`concept_id`, `question`, `answer`, `hint`, `ease_factor`, `interval_days`, `repetitions`, `next_review_at`, timestamps)
  - `ReviewLog` (`user_id`, `flashcard_id`, `rating`, `previous_interval`, `new_interval`, `reviewed_at`)
  - `Resource` (`concept_id`, `title`, `url`, `resource_type`, `created_at`)
- [x] Tambahkan constraint `UNIQUE`, cascade rules (`onDelete: Cascade` / `Restrict`), dan index:
  - `concepts(topic_id, status)`
  - `concepts(next_review_at)`
  - `flashcards(next_review_at)`
  - `review_logs(user_id, reviewed_at)`
- [x] Jalankan migration pertama (`npx prisma migrate dev --name init`).

**Deliverable:** Semua tabel, foreign key, dan index terbentuk di database.

---

## Fase 2 — Idempotent Seed Data
**Tujuan:** Menyediakan data awal yang realistis agar aplikasi langsung bisa dicoba & diuji.

- [x] Buat `backend/prisma/seed.js` menggunakan `upsert` agar aman dijalankan berulang kali.
- [x] Seed minimal sesuai PRD:
  - `1` User (`owner@recallcms.local` dengan password ter-hash)
  - `3` Topics (`React Hooks`, `Express.js`, `SQL & Database`)
  - `6` Tags (`Performance`, `State`, `Lifecycle`, `Gotcha`, `Middleware`, `Indexing`)
  - `6` Concepts (`useEffect`, `useMemo`, `useCallback`, `useRef`, `useReducer`, `Error Handling Middleware`)
  - `4+` Flashcards untuk *active recall*
  - `2–3` Resources link dokumentasi resmi
- [x] Tambahkan script `"db:seed": "node prisma/seed.js"` di `backend/package.json`.
- [x] Uji idempotency: jalankan seed **2x berturut-turut**, pastikan jumlah record tidak berlipat ganda.

**Deliverable:** Database berisi seed data bersih & konsisten.

---

## Fase 3 — Autentikasi & Guard
**Tujuan:** Mengamankan endpoint mutasi data agar hanya pemilik sah yang bisa mengelola pengetahuan.

- [x] Ganti logika dummy di `modules/auth/` dengan hash password (`bcryptjs`) dan token JWT (`jsonwebtoken`).
- [x] Implementasi endpoint:
  - `POST /api/v1/auth/login`
  - `GET /api/v1/auth/me`
- [x] Perbarui `middlewares/auth.js` untuk verifikasi JWT dan attach `req.user`.
- [x] Tambahkan validasi input login dengan `middlewares/validate.js`.

**Deliverable:** Auth flow aman dengan JWT dan middleware `requireAuth` berfungsi.

---

## Fase 4 — Core CMS Modules (CRUD)
**Tujuan:** Membangun modul utama mengikuti pola `routes → validator → controller → service → repository`.

- [x] **Modul `topics/`**: `GET`, `POST`, `PUT /:id`, `DELETE /:id` (sertakan `conceptCount`).
- [x] **Modul `tags/`**: `GET /tags` (sertakan `conceptCount`) & helper find-or-create tag.
- [x] **Modul `concepts/`**:
  - `GET /concepts` dengan pagination & filter (`?q=&topic=&tag=&mastery=&status=&pinned=&page=&limit=`)
  - `GET /concepts/:idOrSlug` (include `topic`, `tags`, `flashcards`, `resources`)
  - `POST /concepts`, `PUT /concepts/:id`, `DELETE /concepts/:id`
  - Auto-generate `slug` unik saat create/update judul.
- [x] **Modul `resources/`**: tambah & hapus referensi per konsep.
- [x] **Modul `flashcards/`**: `POST /concepts/:id/flashcards` & `DELETE /flashcards/:id`.
- [x] Daftarkan seluruh router baru di `backend/src/modules/index.js`.

**Deliverable:** Seluruh CRUD CMS berjalan penuh lewat `/api/v1`.

---

## Fase 5 — Recall Engine (Spaced Repetition SM-2)
**Tujuan:** Inti fitur pengingat pengetahuan — menjadwalkan ulang konsep & flashcard yang mulai terlupa.

- [x] Buat helper murni (mudah di-unit-test) `backend/src/modules/reviews/sm2.js`:
  - Input: `rating` (`again` | `hard` | `good` | `easy`), `easeFactor`, `intervalDays`, `repetitions`
  - Output: `easeFactor`, `intervalDays`, `repetitions`, `nextReviewAt`
- [x] **Modul `reviews/`**:
  - `GET /api/v1/reviews/due` — ambil flashcard dengan `next_review_at <= NOW()` (urutkan yang paling telat).
  - `POST /api/v1/reviews/:flashcardId` — jalankan kalkulasi SM-2, update `flashcards`, catat `review_logs`, dan sinkronkan `last_reviewed_at` & `next_review_at` pada `concepts` induk (gunakan database transaction).
  - `GET /api/v1/reviews/logs` — riwayat review terbaru.

**Deliverable:** Loop active recall & penjadwalan otomatis berjalan dalam satu transaksi DB.

---

## Fase 6 — Dashboard & Agregasi
**Tujuan:** Memberi endpoint tunggal yang cepat untuk halaman Dashboard frontend.

- [x] **Modul `dashboard/`**:
  - `GET /api/v1/dashboard/summary`
  - Return: `totalTopics`, `totalConcepts`, `dueCount`, `masteryBreakdown` (`forgot`, `learning`, `familiar`, `mastered`), `streakDays`, `pinnedConcepts`.
- [x] Optimalkan query dengan `Promise.all` dan `groupBy`.

**Deliverable:** Endpoint ringkasan siap dipakai oleh frontend Dashboard.

---

## Fase 7 — Testing (Playwright API) & Hardening
**Tujuan:** Memastikan seluruh kontrak API stabil, aman, dan bebas regresi.

- [x] Lengkapi `tests/api/` dengan skenario:
  - Auth login & akses endpoint terproteksi (401 tanpa token)
  - CRUD `topics`, `concepts` (termasuk search `?q=useMemo` & filter `?topic=react-hooks`)
  - Validasi error `400` untuk payload tidak valid & `404` untuk ID tidak ditemukan
  - Flow review: `GET /reviews/due` → `POST /reviews/:id` (`again` vs `easy`) → verifikasi perubahan `interval_days` & masuk ke `review_logs`
  - `GET /dashboard/summary` mengembalikan angka konsisten
- [x] Pastikan CORS, Helmet, body size limit, dan `errorHandler` tidak membocorkan stack trace di mode produksi.
- [x] Update `README.md` dengan instruksi setup DB, migrate, seed, dan menjalankan tes.

**Deliverable:** Seluruh tes API Playwright lulus (`npm run test:e2e`) dan backend siap diintegrasikan dengan frontend.

---

## Rekomendasi Urutan Eksekusi Tercepat (MVP)

Jika ingin cepat dipakai dalam waktu singkat, fokus selesaikan secara berurutan:
1. **Fase 0–2** (DB + Schema + Seed) → pondasi data siap.
2. **Fase 4** (`topics`, `concepts`, `flashcards`) → CMS sudah bisa menyimpan & mencari catatan React Hooks.
3. **Fase 5–6** (`reviews` SM-2 + `dashboard`) → fitur pengingat aktif.
4. **Fase 3 & 7** (JWT penuh + test suite Playwright lengkap) → hardening siap pakai jangka panjang.
