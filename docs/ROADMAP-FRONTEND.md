# Roadmap Implementasi — Frontend Knowledge Recall CMS

Referensi utama: [PRD-FRONTEND.md](./PRD-FRONTEND.md)  
Referensi visual: [endfield-ui-style](../.agents/skills/endfield-ui-style/SKILL.md) & [tokens.md](../.agents/skills/endfield-ui-style/references/tokens.md)  
Target arsitektur: `frontend/src/` (React 18, Vite, React Router v6, feature-based modular)

---

## Ringkasan Alur Fase

```mermaid
flowchart LR
    F1["Fase 1: Design System & UI Primitives"] --> F2["Fase 2: Hooks, Layout Shell & Auth"]
    F2 --> F3["Fase 3: Dashboard & Topics"]
    F3 --> F4["Fase 4: Concepts (Library, Detail, Editor)"]
    F4 --> F5["Fase 5: Active Recall Review Session"]
    F5 --> F6["Fase 6: Playwright E2E & Responsive Verification"]
```

---

## Fase 1 — Design System Foundation (`endfield-ui-style`)
**Tujuan:** Membangun fondasi visual *industrial-tactical editorial* (kanvas `#FFFFFF`/`#FAFAFA`, tinta `#191919`/`#000000`, aksen `#FFFA00`, sudut tajam `0–2px`, tipografi `Space Grotesk` + `Inter` + `JetBrains Mono`).

- [x] Muat Google Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`) di `frontend/index.html`.
- [x] Buat `frontend/src/styles/tokens.css` (CSS variables warna, tipografi, spacing, radius).
- [x] Buat `frontend/src/styles/patterns.css` (dot-grid canvas, diagonal-hatch track, chromatic accent bar).
- [x] Perbarui `frontend/src/styles/global.css` untuk layout shell, tabel, form, responsive breakpoints (`1440px` & `390px`).
- [x] Bangun komponen primitif reusable di `frontend/src/components/ui/`:
  - `Button.jsx` (`primary`, `accent`, `secondary`, `danger`)
  - `Card.jsx` & `Badge.jsx` (`forgot`, `learning`, `familiar`, `mastered`, `due`, `published`, `draft`)
  - `BracketTitle.jsx` (judul teknis `[ Title ]` + tag `[ REC ]` + chromatic hairline)
  - `SplitMetaBadge.jsx` (label gelap `#191919` + value terang/kuning)
  - `CodeBlock.jsx` (blok kode monospace + tombol `Copy` dengan feedback)
  - `SearchInput.jsx`, `EmptyState.jsx`, `Modal.jsx`, `Toast.jsx`

**Deliverable:** Seluruh token dan komponen UI primitif siap pakai tanpa business logic.

---

## Fase 2 — Shared Hooks, Utilities, Layout Shell & Auth
**Tujuan:** Menyiapkan infrastruktur shared hooks, navigasi, toast provider, dan autentikasi.

- [x] Buat utilities di `frontend/src/utils/`: `formatDate.js` & `slugify.js`.
- [x] Buat shared hooks di `frontend/src/hooks/`: `useDebounce.js`, `useQueryParams.js`, `useKeyboardShortcut.js`.
- [x] Buat `ToastContext` & pasang ke `frontend/src/app/providers.jsx`.
- [x] Perbarui `frontend/src/config/navigation.js` untuk menu Knowledge Recall CMS (`Dashboard`, `Concepts`, `Review`, `Topics`).
- [x] Perbarui `AdminLayout.jsx`, `Sidebar.jsx`, `Topbar.jsx` bergaya Endfield icon-rail + mobile drawer + tombol cepat `Mulai Review`.
- [x] Perbarui `AuthContext.jsx` agar token tersimpan dan memulihkan sesi `/auth/me` saat reload.

**Deliverable:** Shell aplikasi responsif, toast aktif, dan sesi auth persisten.

---

## Fase 3 — Dashboard & Topics Management
**Tujuan:** Menampilkan ringkasan telemetry belajar dan manajemen topik pengetahuan.

- [x] **Fitur `dashboard/`**:
  - `dashboardApi.js` (`GET /dashboard/summary`)
  - `DueQueueCard.jsx` (sorot jumlah kartu *Due Today* dengan aksen `#FFFA00` + CTA `Mulai Review`)
  - `MasteryBreakdown.jsx` (distribusi `forgot`, `learning`, `familiar`, `mastered`)
  - `DashboardPage.jsx` (telemetry cards, mastery breakdown, dan daftar `pinnedConcepts`)
- [x] **Fitur `topics/`**:
  - `topicsApi.js` (`GET`, `POST`, `PUT`, `DELETE`)
  - `TopicFormModal.jsx` (tambah/edit topik + pilih warna aksen)
  - `TopicsPage.jsx` (grid topik + jumlah konsep)

**Deliverable:** Dashboard menampilkan data real-time dari backend dan topik dapat dikelola lewat UI.

---

## Fase 4 — Concepts Module (Library, Detail, Editor CMS)
**Tujuan:** Inti CMS untuk mencari, membaca ulang (*instant recall*), dan menulis/mengedit konsep teknis.

- [x] `conceptsApi.js` & `useConcepts.js` (terhubung ke `/concepts` & `/tags`).
- [x] **Library (`/concepts`)**:
  - `ConceptFilters.jsx` (debounced search + filter Topic, Tag, Mastery tersinkron ke URL query params)
  - `ConceptCard.jsx` (summary 2 baris, topic badge, mastery badge, tombol Pin)
  - `ConceptsListPage.jsx`
- [x] **Detail Konsep (`/concepts/:slug`)**:
  - `ConceptDetailPage.jsx` bergaya *operator showcase*: `BracketTitle`, `SplitMetaBadge`, TL;DR, Kapan Dipakai, `CodeBlock`, Gotchas, daftar Flashcard, Resources, tombol `Edit` & `Hapus`.
- [x] **Editor CMS (`/concepts/new` & `/concepts/:id/edit`)**:
  - `ConceptForm.jsx` & `ConceptEditorPage.jsx` (form konsep, tags, code snippet, tambah/hapus flashcard & resource).

**Deliverable:** Alur CRUD konsep, pencarian, filter URL, dan tampilan detail cepat-ingat berjalan penuh.

---

## Fase 5 — Active Recall Review Session (`/review`)
**Tujuan:** Pengalaman latihan ingatan berbasis flashcard SM-2 dengan kontrol keyboard.

- [x] `reviewApi.js` (`GET /reviews/due`, `POST /reviews/:flashcardId`, `GET /reviews/logs`).
- [x] `useReviewSession.js` (mengelola antrean kartu, state `isFlipped`, `showHint`, progress `01 / 04`).
- [x] `FlashcardStage.jsx` (kartu Q&A tajam dengan tombol `Hint` & `Lihat Jawaban`).
- [x] `RatingControls.jsx` (4 tombol `Again [1]`, `Hard [2]`, `Good [3]`, `Easy [4]`).
- [x] `ReviewSessionPage.jsx` lengkap dengan shortcut keyboard (`Space`/`Enter`, `H`, `1–4`) dan `EmptyState` saat antrean selesai.

**Deliverable:** Loop active recall berjalan penuh dari UI ke SM-2 backend.

---

## Fase 6 — Verifikasi Build & Playwright E2E (Desktop + Mobile)
**Tujuan:** Memastikan aplikasi bebas error build dan seluruh alur utama lulus pengujian otomatis.

- [x] Perbarui `frontend/src/app/router.jsx` untuk semua route baru (termasuk fallback/redirect aman).
- [x] Jalankan `npm run build` di `frontend/` dan pastikan bundle sukses.
- [x] Perbarui & tambahkan tes Playwright E2E di `tests/e2e/recall-cms.spec.mjs`:
  - Dashboard telemetry & tombol `Mulai Review`
  - Library search (`useMemo`) & URL filter (`?topic=react-hooks`)
  - Detail konsep (`CodeBlock` + Copy)
  - Create & Delete konsep baru (via login owner)
  - Review flow (`Space` flip + klik `Good` / `Easy`)
  - Responsive check desktop (`1440×900`) & mobile (`390×844`)
- [x] Jalankan `npm.cmd run test:e2e` dan pastikan semua tes lulus.
