# PRD — Frontend Knowledge Recall CMS

| Metadata | Detail |
| :--- | :--- |
| **Produk** | Modular Recall CMS (Frontend Web App) |
| **Versi Dokumen** | 1.0 |
| **Status** | Draft — Ready for Implementation |
| **Tech Stack Target** | React 18, Vite, React Router v6, CSS Variables (Modular CSS) |
| **Referensi Visual** | Skill `.agents/skills/endfield-ui-style` |

---

## 1. Tujuan Produk & Prinsip UX

Aplikasi ini dirancang sebagai **"second brain / memory trigger"** saat pengguna lupa konsep teknis yang pernah dipelajari (misalnya perbedaan `useMemo` vs `useCallback`, atau urutan cleanup di `useEffect`).

Prinsip utama UX:
1. **Instant Recall First**: Begitu konsep dibuka, tampilkan **TL;DR**, **Kapan Dipakai**, **Code Snippet**, dan **Gotchas** di atas lipatan (*above the fold*).
2. **Frictionless Active Recall**: Mode **Review Flashcard** bisa dioperasikan penuh dengan keyboard (`Space` untuk balik kartu, `1–4` untuk rating `Again / Hard / Good / Easy`).
3. **Fast Filtering & Search**: Filter berdasarkan `Topic`, `Tag`, dan `Mastery Level` tersinkronisasi dengan URL query params agar mudah di-bookmark.
4. **Sharp Editorial Visuals**: Mengadaptasi identitas visual dari skill `endfield-ui-style` — kontras tinggi kanvas putih (`#FFFFFF`/`#FAFAFA`), tinta obsidian (`#191919`), dan aksen kuning neon (`#FFFA00`) untuk menandai kartu *Due Today* dan status aktif.

---

## 2. Identitas Visual & Design Tokens

Mengacu pada `.agents/skills/endfield-ui-style/references/tokens.md`:

- **Canvas & Surface**: `#FFFFFF`, `#FAFAFA`, `#F2F2F2`
- **Ink & Structural Blocks**: `#000000`, `#191919`, `#141414`
- **Signature Accent**: `#FFFA00` (dipakai hemat: highlight *Due Today*, halo item aktif, tombol CTA review, badge `FORGOT` / prioritas tinggi)
- **Border & Hairline**: `#D9D9D9`, `#E6E6E6`
- **Corner Radius**: Tajam `0px–2px` untuk card, badge, panel, dan tombol; `9999px` hanya untuk pill filter/avatar/toggle.
- **Tipografi**:
  - Display & Judul Berkurung (`[ useEffect ]`): `Space Grotesk` / `Chakra Petch`
  - Body & UI: `Inter`
  - Telemetry (`[ REC ]`, `01 / 06`) & Code Snippet: `JetBrains Mono`

---

## 3. Arsitektur Frontend React (Modular & Reusable)

Menggunakan arsitektur **feature-based** yang skalabel — setiap fitur berdiri sendiri dan tidak saling mengimpor internal modul lain secara langsung.

```text
frontend/src/
├── main.jsx
├── App.jsx
├── app/
│   ├── router.jsx             # Definisi semua route aplikasi
│   └── providers.jsx          # Global providers (Auth, Toast, Theme/Query)
├── config/
│   ├── env.js                 # Base URL API & konfigurasi env
│   └── navigation.js          # Metadata menu sidebar (single source of truth)
├── services/
│   └── apiClient.js           # Fetch wrapper terpusat + auth header + error normalization
├── styles/
│   ├── tokens.css             # CSS Variables (warna, spacing, radius, font)
│   ├── global.css             # Reset & utility layout
│   └── patterns.css           # Dot-grid / diagonal track / hairline aksen
├── hooks/
│   ├── useFetch.js            # Data fetching generik (loading, error, refetch)
│   ├── useDebounce.js         # Debounce input pencarian
│   ├── useQueryParams.js      # Sinkronisasi filter ke URL search params
│   └── useKeyboardShortcut.js # Shortcut keyboard untuk mode Review
├── utils/
│   ├── formatDate.js          # Format tanggal relatif ("2 hari lagi", "Due today")
│   └── slugify.js             # Generator slug di sisi client
├── components/
│   ├── ui/                    # Primitive UI reusable (tanpa business logic)
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Badge.jsx
│   │   ├── BracketTitle.jsx   # Render judul bergaya "[ useEffect ]"
│   │   ├── SplitMetaBadge.jsx # Label gelap | Value terang ("Topic | React Hooks")
│   │   ├── SearchInput.jsx
│   │   ├── CodeBlock.jsx      # Syntax block + tombol Copy
│   │   ├── Modal.jsx
│   │   ├── EmptyState.jsx
│   │   └── Toast.jsx
│   └── layout/
│       ├── AdminLayout.jsx    # Shell utama (Sidebar Rail + Topbar + Outlet)
│       ├── Sidebar.jsx        # Desktop left rail & mobile drawer
│       └── Topbar.jsx         # Breadcrumb, quick search trigger, due counter
└── features/                  # Modul fitur (cerminan backend modules)
    ├── dashboard/
    │   ├── api/dashboardApi.js
    │   ├── components/DueQueueCard.jsx
    │   ├── components/MasteryBreakdown.jsx
    │   └── pages/DashboardPage.jsx
    ├── concepts/
    │   ├── api/conceptsApi.js
    │   ├── hooks/useConcepts.js
    │   ├── components/ConceptCard.jsx
    │   ├── components/ConceptFilters.jsx
    │   ├── components/ConceptForm.jsx
    │   └── pages/
    │       ├── ConceptsListPage.jsx
    │       ├── ConceptDetailPage.jsx
    │       └── ConceptEditorPage.jsx
    ├── topics/
    │   ├── api/topicsApi.js
    │   ├── components/TopicFormModal.jsx
    │   └── pages/TopicsPage.jsx
    ├── review/
    │   ├── api/reviewApi.js
    │   ├── hooks/useReviewSession.js
    │   ├── components/FlashcardStage.jsx
    │   ├── components/RatingControls.jsx
    │   └── pages/ReviewSessionPage.jsx
    └── auth/
        ├── api/authApi.js
        ├── context/AuthContext.jsx
        └── pages/LoginPage.jsx
```

### Aturan Dependensi Antar Layer
- `components/ui/*` **tidak boleh** mengimpor dari `features/*`.
- `features/A` **tidak boleh** mengimpor file internal `features/B` kecuali lewat komponen/hook shared yang dipindahkan ke `components/` atau `hooks/`.
- Semua pemanggilan HTTP wajib melewati `services/apiClient.js` melalui `features/*/api/*Api.js`.

---

## 4. Peta Halaman & Alur Pengguna

| Route | Halaman | Fungsi Utama |
| :--- | :--- | :--- |
| `/` | **Dashboard** | Telemetry ringkasan (`Total Konsep`, `Due Today`, `Mastered`, `Streak`), tombol cepat **`Mulai Review`**, dan daftar konsep yang di-pin. |
| `/concepts` | **Library Konsep** | Grid/list kartu konsep dengan Search bar (debounced), filter Topic, Tag, dan Mastery Level (`forgot` / `learning` / `familiar` / `mastered`). |
| `/concepts/:slug` | **Detail Konsep** | Tampilan ala operator showcase: `BracketTitle` `[ useEffect ]`, `SplitMetaBadge` (`Topic \| React Hooks`, `Mastery \| Familiar`), TL;DR, Kapan Dipakai, `CodeBlock` (dengan tombol Copy), Gotchas, Flashcards terkait, Resources, tombol `Edit`. |
| `/concepts/new` & `/concepts/:id/edit` | **Editor Konsep (CMS)** | Form terstruktur untuk menambah/mengedit konsep, tag multi-select, code snippet, dan manajemen flashcard inline. |
| `/topics` | **Topics & Tags** | Kelola kategori utama dan warna aksennya. |
| `/review` | **Mode Active Recall** | Tampilan fokus minim distraksi. Menampilkan 1 kartu Q&A per layar dengan progress bar (`01 / 04`), tombol `Tampilkan Hint`, `Lihat Jawaban (Space)`, lalu rating `Again (1)`, `Hard (2)`, `Good (3)`, `Easy (4)`. |
| `/login` | **Login** | Halaman autentikasi pemilik CMS. |

---

## 5. Kontrak Komponen Reusable Utama

| Komponen | Props Utama | Tanggung Jawab |
| :--- | :--- | :--- |
| `<BracketTitle />` | `title`, `tag`, `counter`, `accentRule` | Menampilkan header teknis `[ useEffect ]` + telemetry tag `[ REC ]` opsional. |
| `<SplitMetaBadge />` | `label`, `value`, `tone` | Badge dua bagian tajam: label gelap `#191919`, value `#F2F2F2` atau `#FFFA00`. |
| `<Button />` | `variant` (`primary` \| `accent` \| `secondary` \| `danger`), `size`, `loading` | Tombol standar tinggi kontras radius `2px`. |
| `<Badge />` | `status` (`forgot` \| `learning` \| `familiar` \| `mastered` \| `due`) | Indikator visual status penguasaan / jadwal review. |
| `<CodeBlock />` | `code`, `language`, `title` | Menampilkan potongan kode dengan font monospace & tombol Copy feedback. |
| `<ConceptCard />` | `concept`, `onPin`, `onOpen` | Kartu ringkas berisi judul, summary 2 baris, topic badge, mastery badge, dan jadwal review. |
| `<FlashcardStage />` | `card`, `isFlipped`, `showHint`, `onFlip`, `onToggleHint` | Stage kartu review interaktif dengan animasi transisi halus. |
| `<RatingControls />` | `onRate`, `disabled` | 4 tombol evaluasi SM-2 (`Again`, `Hard`, `Good`, `Easy`) dengan label shortcut keyboard. |
| `<EmptyState />` | `title`, `description`, `action` | Tampilan informatif saat belum ada data / antrean review selesai. |

---

## 6. Strategi State, Filter & Shortcut Keyboard

1. **Server State**: Dikelola lewat hook per fitur (`useConcepts`, `useReviewSession`) menggunakan `useFetch` (mudah di-upgrade ke TanStack Query saat skala membesar).
2. **URL State**: Filter di `/concepts` disimpan di URL (`?topic=react-hooks&mastery=forgot&q=memo`) sehingga tombol *Back* browser dan bookmark bekerja natural.
3. **Global UI State**: `AuthContext` untuk user/token dan `ToastContext` untuk notifikasi sukses/gagal ringan.
4. **Keyboard Shortcuts di `/review`**:
   - `Space` / `Enter`: Flip kartu (lihat jawaban)
   - `H`: Tampilkan/sembunyikan hint
   - `1` = `Again`, `2` = `Hard`, `3` = `Good`, `4` = `Easy`

---

## 7. Responsivitas

- **Desktop (`>= 1024px`)**: Left icon rail tetap di kiri, konten split grid 2–3 kolom, detail konsep memakai layout split (info kiri + panel code/meta kanan).
- **Tablet (`768px–1023px`)**: Grid 2 kolom, sidebar ringkas.
- **Mobile (`< 768px`)**: Topbar ringkas + drawer menu, kartu stack 1 kolom, tombol rating flashcard disusun grid `2×2` ramah jempol.

---

## 8. Strategi Testing (Playwright)

Melanjutkan setup Playwright yang sudah ada di `tests/e2e/`:
1. **Dashboard**: Menampilkan angka statistik & jumlah kartu *Due Today*.
2. **Search & Filter**: Mencari `useMemo` dan memfilter berdasarkan `Topic = React Hooks` memperbarui hasil & URL query.
3. **Concept Detail**: Membuka detail konsep, memastikan `CodeBlock` muncul dan tombol Copy bekerja.
4. **Create/Edit/Delete Concept**: Mengisi form CMS baru dan memastikan data tersimpan & tampil di list.
5. **Review Flow**: Membuka `/review`, menekan `Space` untuk flip, memilih `Good`, memastikan progress bertambah dan jadwal review diperbarui.

---

## 9. Acceptance Criteria & Milestone

1. **M1 — Design System Foundation**: `tokens.css`, `patterns.css`, dan primitive `components/ui/*` siap pakai & konsisten.
2. **M2 — Core Library & Detail**: Halaman `/concepts` (search/filter URL) dan `/concepts/:slug` (TL;DR, CodeBlock, Gotchas) berfungsi mulus.
3. **M3 — CMS Authoring**: Halaman `/concepts/new`, edit, dan `/topics` bisa mengelola data ke API backend.
4. **M4 — Active Recall Experience**: Halaman `/review` berjalan lengkap dengan shortcut keyboard dan feedback toast.
5. **M5 — Responsive & E2E Verified**: Terverifikasi pada desktop (`1440×900`) & mobile (`390×844`) dengan seluruh tes Playwright hijau.
