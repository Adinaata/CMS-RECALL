# PRD — Backend Knowledge Recall CMS

| Metadata | Detail |
| :--- | :--- |
| **Produk** | Modular Recall CMS (Backend API) |
| **Versi Dokumen** | 1.0 |
| **Status** | Draft — Ready for Implementation |
| **Tech Stack Target** | Node.js, Express.js (ESM), SQLite / PostgreSQL (rekomendasi ORM: Prisma) |
| **API Prefix** | `/api/v1` |

---

## 1. Latar Belakang & Tujuan

Banyak developer sudah mempelajari banyak konsep (misalnya React Hooks seperti `useEffect`, `useMemo`, `useCallback`, `useRef`, `useReducer`), namun karena jarang dipakai sehari-hari, detail penting dan *gotchas*-nya mudah terlupakan.

Backend **Knowledge Recall CMS** bertugas menyediakan REST API yang modular untuk:
1. Menyimpan catatan konsep yang terstruktur (ringkasan TL;DR, kapan dipakai, contoh kode, dan kesalahan umum).
2. Mengelompokkan pengetahuan berdasarkan **Topic** dan **Tag**.
3. Mendukung **Active Recall** melalui **Flashcards** (pertanyaan–jawaban).
4. Menjadwalkan pengulangan berkala (**Spaced Repetition** sederhana berbasis SM-2) agar konsep yang mulai terlupa muncul kembali di antrean review harian.

---

## 2. Arsitektur Modular Backend

Mengikuti struktur feature-based yang sudah ada di `backend/src/`:

```text
backend/src/
├── app.js                 # Express app factory, middleware, route mounting
├── server.js              # HTTP bootstrap & graceful shutdown
├── config/
│   ├── env.js             # Environment config
│   └── database.js        # Database adapter (swap in-memory -> Prisma)
├── middlewares/
│   ├── auth.js            # JWT verification middleware
│   ├── validate.js        # Request validation middleware
│   └── errorHandler.js    # 404 & centralized error handler
├── utils/
│   ├── ApiError.js
│   ├── ApiResponse.js
│   └── asyncHandler.js
└── modules/
    ├── index.js           # Central router registry
    ├── health/
    ├── auth/
    ├── topics/            # Kategori utama (React Hooks, Express.js, Git)
    ├── concepts/          # Inti catatan konsep (CMS utama)
    ├── tags/              # Label lintas topik
    ├── flashcards/        # Kartu Q&A untuk active recall
    ├── reviews/           # Riwayat & penjadwalan spaced repetition
    ├── resources/         # Tautan referensi eksternal per konsep
    └── dashboard/         # Agregasi statistik & antrean "Due Today"
```

Setiap modul memiliki pemisahan layer:
`*.routes.js` → `*.validator.js` → `*.controller.js` → `*.service.js` → `*.repository.js`.

---

## 3. Desain Database & Relasi (ERD)

```mermaid
erDiagram
    USERS ||--o{ TOPICS : creates
    USERS ||--o{ CONCEPTS : owns
    USERS ||--o{ REVIEW_LOGS : performs
    TOPICS ||--o{ CONCEPTS : categorizes
    CONCEPTS ||--o{ CONCEPT_TAGS : has
    TAGS ||--o{ CONCEPT_TAGS : tags
    CONCEPTS ||--o{ FLASHCARDS : contains
    CONCEPTS ||--o{ RESOURCES : references
    FLASHCARDS ||--o{ REVIEW_LOGS : tracks

    USERS {
        string id PK
        string name
        string email UK
        string password_hash
        string role
        datetime created_at
    }

    TOPICS {
        string id PK
        string user_id FK
        string name
        string slug UK
        string description
        string color_accent
        string icon
        datetime created_at
        datetime updated_at
    }

    CONCEPTS {
        string id PK
        string user_id FK
        string topic_id FK
        string title
        string slug UK
        string summary
        string when_to_use
        string content_md
        string code_snippet
        string code_lang
        string gotchas
        string mastery_level
        string status
        boolean is_pinned
        datetime last_reviewed_at
        datetime next_review_at
        datetime created_at
        datetime updated_at
    }

    TAGS {
        string id PK
        string name UK
        string slug UK
    }

    CONCEPT_TAGS {
        string concept_id PK,FK
        string tag_id PK,FK
    }

    FLASHCARDS {
        string id PK
        string concept_id FK
        string question
        string answer
        string hint
        int ease_factor
        int interval_days
        int repetitions
        datetime next_review_at
        datetime created_at
        datetime updated_at
    }

    REVIEW_LOGS {
        string id PK
        string user_id FK
        string flashcard_id FK
        string rating
        int previous_interval
        int new_interval
        datetime reviewed_at
    }

    RESOURCES {
        string id PK
        string concept_id FK
        string title
        string url
        string resource_type
        datetime created_at
    }
```

### Rincian Tabel & Constraint

#### 3.1 `users`
| Kolom | Tipe | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `UUID / TEXT` | `PRIMARY KEY` | Identifier unik user |
| `name` | `VARCHAR(100)` | `NOT NULL` | Nama tampilan |
| `email` | `VARCHAR(150)` | `UNIQUE, NOT NULL` | Email login |
| `password_hash` | `TEXT` | `NOT NULL` | Hash bcrypt/argon2 |
| `role` | `VARCHAR(20)` | `DEFAULT 'owner'` | `owner` / `admin` |
| `created_at` | `TIMESTAMP` | `DEFAULT NOW()` | Waktu registrasi |

#### 3.2 `topics`
Kategori pengetahuan tingkat atas (misalnya `React Hooks`, `Express.js`, `SQL`, `Git`).
| Kolom | Tipe | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `UUID / TEXT` | `PRIMARY KEY` | ID topik |
| `user_id` | `UUID / TEXT` | `FK -> users.id (CASCADE)` | Pemilik topik |
| `name` | `VARCHAR(80)` | `NOT NULL` | Nama topik |
| `slug` | `VARCHAR(100)` | `UNIQUE, NOT NULL` | URL-friendly slug |
| `description` | `TEXT` | `NULLABLE` | Deskripsi singkat |
| `color_accent` | `VARCHAR(20)` | `DEFAULT '#FFFA00'` | Warna aksen badge |
| `icon` | `VARCHAR(40)` | `NULLABLE` | Nama icon UI |
| `created_at` | `TIMESTAMP` | `DEFAULT NOW()` | Dibuat |
| `updated_at` | `TIMESTAMP` | `DEFAULT NOW()` | Diubah |

#### 3.3 `concepts`
Tabel inti CMS untuk menyimpan satu konsep pengetahuan secara terstruktur dan mudah di-scan saat lupa.
| Kolom | Tipe | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `UUID / TEXT` | `PRIMARY KEY` | ID konsep |
| `user_id` | `UUID / TEXT` | `FK -> users.id (CASCADE)` | Pemilik |
| `topic_id` | `UUID / TEXT` | `FK -> topics.id (RESTRICT)` | Topik induk |
| `title` | `VARCHAR(120)` | `NOT NULL` | Contoh: `useEffect` |
| `slug` | `VARCHAR(150)` | `UNIQUE, NOT NULL` | Contoh: `react-use-effect` |
| `summary` | `VARCHAR(280)` | `NOT NULL` | TL;DR 1–2 kalimat agar cepat ingat |
| `when_to_use` | `TEXT` | `NULLABLE` | Skenario kapan konsep dipakai |
| `content_md` | `TEXT` | `NOT NULL` | Penjelasan lengkap (Markdown) |
| `code_snippet` | `TEXT` | `NULLABLE` | Contoh kode inti |
| `code_lang` | `VARCHAR(20)` | `DEFAULT 'jsx'` | Bahasa syntax highlight |
| `gotchas` | `TEXT` | `NULLABLE` | Jebakan / kesalahan umum |
| `mastery_level` | `VARCHAR(20)` | `DEFAULT 'learning'` | `forgot` \| `learning` \| `familiar` \| `mastered` |
| `status` | `VARCHAR(20)` | `DEFAULT 'published'` | `draft` \| `published` \| `archived` |
| `is_pinned` | `BOOLEAN` | `DEFAULT false` | Pin di Dashboard |
| `last_reviewed_at` | `TIMESTAMP` | `NULLABLE` | Terakhir di-review |
| `next_review_at` | `TIMESTAMP` | `NULLABLE, INDEX` | Jadwal review berikutnya |
| `created_at` | `TIMESTAMP` | `DEFAULT NOW()` | Dibuat |
| `updated_at` | `TIMESTAMP` | `DEFAULT NOW()` | Diubah |

#### 3.4 `tags` & `concept_tags` (Relasi N:M)
| Tabel | Kolom | Constraint |
| :--- | :--- | :--- |
| `tags` | `id`, `name (UNIQUE)`, `slug (UNIQUE)` | `PRIMARY KEY (id)` |
| `concept_tags` | `concept_id`, `tag_id` | `PRIMARY KEY (concept_id, tag_id)`, `FK -> CASCADE` |

#### 3.5 `flashcards`
Setiap konsep bisa memiliki 1 atau lebih kartu tanya-jawab untuk *active recall*.
| Kolom | Tipe | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `UUID / TEXT` | `PRIMARY KEY` | ID flashcard |
| `concept_id` | `UUID / TEXT` | `FK -> concepts.id (CASCADE)` | Konsep terkait |
| `question` | `TEXT` | `NOT NULL` | Pertanyaan pemicu memori |
| `answer` | `TEXT` | `NOT NULL` | Jawaban ringkas |
| `hint` | `TEXT` | `NULLABLE` | Petunjuk opsional |
| `ease_factor` | `DECIMAL(4,2)` | `DEFAULT 2.50` | Faktor kemudahan (SM-2) |
| `interval_days` | `INT` | `DEFAULT 0` | Jarak hari ke review berikut |
| `repetitions` | `INT` | `DEFAULT 0` | Jumlah review sukses berturut |
| `next_review_at` | `TIMESTAMP` | `NOT NULL, INDEX` | Jadwal review kartu |
| `created_at` | `TIMESTAMP` | `DEFAULT NOW()` | Dibuat |
| `updated_at` | `TIMESTAMP` | `DEFAULT NOW()` | Diubah |

#### 3.6 `review_logs`
Menyimpan riwayat evaluasi review untuk analitik streak & retensi.
| Kolom | Tipe | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `UUID / TEXT` | `PRIMARY KEY` | ID log |
| `user_id` | `UUID / TEXT` | `FK -> users.id (CASCADE)` | Reviewer |
| `flashcard_id` | `UUID / TEXT` | `FK -> flashcards.id (CASCADE)` | Kartu yang di-review |
| `rating` | `VARCHAR(10)` | `NOT NULL` | `again` \| `hard` \| `good` \| `easy` |
| `previous_interval` | `INT` | `NOT NULL` | Interval sebelumnya (hari) |
| `new_interval` | `INT` | `NOT NULL` | Interval baru (hari) |
| `reviewed_at` | `TIMESTAMP` | `DEFAULT NOW(), INDEX` | Waktu review |

#### 3.7 `resources`
Referensi dokumentasi resmi, artikel, atau video terkait konsep.
| Kolom | Tipe | Constraint | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `UUID / TEXT` | `PRIMARY KEY` | ID resource |
| `concept_id` | `UUID / TEXT` | `FK -> concepts.id (CASCADE)` | Konsep terkait |
| `title` | `VARCHAR(150)` | `NOT NULL` | Judul referensi |
| `url` | `TEXT` | `NOT NULL` | URL eksternal |
| `resource_type` | `VARCHAR(20)` | `DEFAULT 'docs'` | `docs` \| `article` \| `video` \| `repo` |
| `created_at` | `TIMESTAMP` | `DEFAULT NOW()` | Dibuat |

### Indexing yang Disarankan
- `concepts(topic_id, status)` untuk filter library cepat.
- `concepts(next_review_at)` & `flashcards(next_review_at)` untuk query *Due Today*.
- `concepts(slug)` dan `topics(slug)` untuk lookup detail via URL.
- `review_logs(user_id, reviewed_at)` untuk statistik mingguan & streak.

---

## 4. Seed Data Awal (Contoh Realistis)

File seed (`backend/src/database/seed.js`) harus bersifat **idempotent** (`upsert` / cek sebelum insert) agar aman dijalankan berulang kali.

### 4.1 User
```json
[
  {
    "id": "usr-owner-1",
    "name": "Owner",
    "email": "owner@recallcms.local",
    "role": "owner"
  }
]
```

### 4.2 Topics
```json
[
  {
    "id": "top-react-hooks",
    "user_id": "usr-owner-1",
    "name": "React Hooks",
    "slug": "react-hooks",
    "description": "Kumpulan hook bawaan React untuk state, lifecycle, memoization, dan ref.",
    "color_accent": "#FFFA00",
    "icon": "layers"
  },
  {
    "id": "top-express",
    "user_id": "usr-owner-1",
    "name": "Express.js",
    "slug": "express-js",
    "description": "Pola middleware, routing modular, validasi, dan error handling.",
    "color_accent": "#191919",
    "icon": "server"
  },
  {
    "id": "top-sql",
    "user_id": "usr-owner-1",
    "name": "SQL & Database",
    "slug": "sql-database",
    "description": "Relasi, indexing, normalisasi, dan query analitik.",
    "color_accent": "#2563EB",
    "icon": "database"
  }
]
```

### 4.3 Tags
```json
[
  { "id": "tag-performance", "name": "Performance", "slug": "performance" },
  { "id": "tag-state", "name": "State", "slug": "state" },
  { "id": "tag-lifecycle", "name": "Lifecycle", "slug": "lifecycle" },
  { "id": "tag-gotcha", "name": "Gotcha", "slug": "gotcha" },
  { "id": "tag-middleware", "name": "Middleware", "slug": "middleware" },
  { "id": "tag-indexing", "name": "Indexing", "slug": "indexing" }
]
```

### 4.4 Concepts
```json
[
  {
    "id": "con-use-effect",
    "topic_id": "top-react-hooks",
    "title": "useEffect",
    "slug": "react-use-effect",
    "summary": "Sinkronisasi komponen dengan sistem eksternal (fetch, timer, event listener, DOM).",
    "when_to_use": "Saat perlu menjalankan side effect setelah render atau membersihkan listener saat unmount.",
    "code_lang": "jsx",
    "code_snippet": "useEffect(() => {\n  const controller = new AbortController();\n  fetch(url, { signal: controller.signal })\n    .then(r => r.json())\n    .then(setData);\n  return () => controller.abort();\n}, [url]);",
    "gotchas": "Jangan lupa dependency array & cleanup function. Hindari derived state di dalam useEffect.",
    "mastery_level": "familiar",
    "status": "published",
    "is_pinned": true,
    "tags": ["tag-lifecycle", "tag-gotcha"]
  },
  {
    "id": "con-use-memo",
    "topic_id": "top-react-hooks",
    "title": "useMemo",
    "slug": "react-use-memo",
    "summary": "Menyimpan hasil komputasi mahal agar tidak dihitung ulang setiap render.",
    "when_to_use": "Saat ada transformasi array besar atau menjaga referensi objek untuk child memo.",
    "code_lang": "jsx",
    "code_snippet": "const filtered = useMemo(() => {\n  return items.filter(item => item.title.includes(query));\n}, [items, query]);",
    "gotchas": "Jangan mem-memo semua hal; overhead perbandingan dependency bisa lebih mahal dari hitung ulang.",
    "mastery_level": "learning",
    "status": "published",
    "is_pinned": true,
    "tags": ["tag-performance", "tag-gotcha"]
  },
  {
    "id": "con-use-callback",
    "topic_id": "top-react-hooks",
    "title": "useCallback",
    "slug": "react-use-callback",
    "summary": "Menjaga referensi fungsi tetap sama antar render selama dependency tidak berubah.",
    "when_to_use": "Saat mengirim callback ke komponen anak yang dibungkus React.memo atau sebagai dependency useEffect.",
    "code_lang": "jsx",
    "code_snippet": "const handleSelect = useCallback((id) => {\n  setSelectedId(id);\n}, []);",
    "gotchas": "Tanpa React.memo di child atau dependency hook lain, useCallback jarang memberi manfaat performa.",
    "mastery_level": "forgot",
    "status": "published",
    "is_pinned": false,
    "tags": ["tag-performance"]
  },
  {
    "id": "con-use-ref",
    "topic_id": "top-react-hooks",
    "title": "useRef",
    "slug": "react-use-ref",
    "summary": "Menyimpan nilai mutable atau referensi elemen DOM tanpa memicu re-render.",
    "when_to_use": "Fokus input, menyimpan timer ID, menyimpan nilai render sebelumnya.",
    "code_lang": "jsx",
    "code_snippet": "const inputRef = useRef(null);\nconst focusInput = () => inputRef.current?.focus();",
    "gotchas": "Jangan membaca/menulis ref.current langsung saat fase render untuk logika UI.",
    "mastery_level": "familiar",
    "status": "published",
    "is_pinned": false,
    "tags": ["tag-state", "tag-gotcha"]
  },
  {
    "id": "con-use-reducer",
    "topic_id": "top-react-hooks",
    "title": "useReducer",
    "slug": "react-use-reducer",
    "summary": "Alternatif useState untuk transisi state kompleks yang saling bergantung.",
    "when_to_use": "State berbentuk objek bertingkat, wizard multi-step, atau banyak action yang terstruktur.",
    "code_lang": "jsx",
    "code_snippet": "function reducer(state, action) {\n  switch (action.type) {\n    case 'next': return { ...state, index: state.index + 1 };\n    default: return state;\n  }\n}\nconst [state, dispatch] = useReducer(reducer, { index: 0 });",
    "gotchas": "Fungsi reducer harus pure function dan tidak memutasi state secara langsung.",
    "mastery_level": "forgot",
    "status": "published",
    "is_pinned": false,
    "tags": ["tag-state"]
  },
  {
    "id": "con-express-error-mw",
    "topic_id": "top-express",
    "title": "Error Handling Middleware",
    "slug": "express-error-middleware",
    "summary": "Middleware dengan tepat 4 parameter (err, req, res, next) untuk menangkap semua error secara terpusat.",
    "when_to_use": "Diletakkan paling akhir setelah semua route dan notFoundHandler.",
    "code_lang": "js",
    "code_snippet": "export function errorHandler(err, _req, res, _next) {\n  res.status(err.statusCode || 500).json({\n    success: false,\n    message: err.message || 'Internal Server Error'\n  });\n}",
    "gotchas": "Jika parameter ke-4 (_next) dihapus, Express tidak akan mengenalinya sebagai error handler.",
    "mastery_level": "mastered",
    "status": "published",
    "is_pinned": false,
    "tags": ["tag-middleware", "tag-gotcha"]
  }
]
```

### 4.5 Flashcards (Contoh Seed)
```json
[
  {
    "id": "fc-1",
    "concept_id": "con-use-effect",
    "question": "Kenapa kita perlu mengembalikan cleanup function di dalam useEffect?",
    "answer": "Untuk membatalkan side effect sebelumnya (abort fetch, clearInterval, removeEventListener) sebelum efek jalan ulang atau saat komponen unmount.",
    "hint": "Pikirkan memory leak & race condition."
  },
  {
    "id": "fc-2",
    "concept_id": "con-use-memo",
    "question": "Apa perbedaan inti antara useMemo dan useCallback?",
    "answer": "useMemo menyimpan hasil eksekusi fungsi (value), sedangkan useCallback menyimpan referensi fungsinya itu sendiri.",
    "hint": "Value vs Function."
  },
  {
    "id": "fc-3",
    "concept_id": "con-use-ref",
    "question": "Apakah mengubah ref.current akan memicu re-render komponen?",
    "answer": "Tidak. useRef menyimpan nilai mutable yang bertahan antar render tanpa memicu re-render.",
    "hint": "Berbeda dengan setter dari useState."
  },
  {
    "id": "fc-4",
    "concept_id": "con-express-error-mw",
    "question": "Berapa jumlah parameter wajib pada Express error middleware?",
    "answer": "4 parameter: (err, req, res, next). Jika kurang, Express menganggapnya middleware biasa.",
    "hint": "Urutan dimulai dari err."
  }
]
```

---

## 5. Algoritma Spaced Repetition (SM-2 Ringan)

Saat user mengirim review dengan `rating`:
- **`again`** (Lupa total): `repetitions = 0`, `interval_days = 1`, `ease_factor = max(1.3, ease_factor - 0.2)`.
- **`hard`** (Ingat tapi sulit): `interval_days = max(1, round(interval_days * 1.2))`, `ease_factor = max(1.3, ease_factor - 0.15)`.
- **`good`** (Ingat normal):
  - `repetitions === 0` → `1` hari
  - `repetitions === 1` → `6` hari
  - `repetitions >= 2` → `round(interval_days * ease_factor)`
  - `repetitions += 1`
- **`easy`** (Sangat hafal): `interval_days = round(max(4, interval_days * ease_factor * 1.3))`, `repetitions += 1`, `ease_factor += 0.15`.

`next_review_at = NOW() + interval_days`.

---

## 6. Spesifikasi Endpoint REST API (`/api/v1`)

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/dashboard/summary` | Total topik, total konsep, distribusi mastery, jumlah kartu *due today*, streak |
| `GET` | `/topics` | List semua topik beserta jumlah konsep |
| `POST` / `PUT` / `DELETE` | `/topics`, `/topics/:id` | CRUD topik |
| `GET` | `/concepts` | Query params: `?q=&topic=&tag=&mastery=&status=&pinned=&page=&limit=` |
| `GET` | `/concepts/:idOrSlug` | Detail lengkap konsep + tags + flashcards + resources |
| `POST` / `PUT` / `DELETE` | `/concepts`, `/concepts/:id` | CRUD konsep |
| `GET` | `/tags` | List semua tag + count |
| `POST` | `/concepts/:id/flashcards` | Tambah flashcard ke konsep |
| `DELETE` | `/flashcards/:id` | Hapus flashcard |
| `GET` | `/reviews/due` | Ambil antrean flashcard yang `next_review_at <= NOW()` |
| `POST` | `/reviews/:flashcardId` | Submit rating (`again`/`hard`/`good`/`easy`) & update jadwal |
| `GET` | `/reviews/logs` | Riwayat review terbaru |

Format response standar mengikuti `ApiResponse.js`:
```json
{
  "success": true,
  "message": "Concepts fetched",
  "data": [],
  "meta": { "total": 6, "page": 1, "limit": 20 }
}
```

---

## 7. Acceptance Criteria & Milestone

1. **M1 — Schema & Migration**: Semua 8 tabel terdefinisi (Prisma schema atau SQL migration) dengan foreign key & index aktif.
2. **M2 — Idempotent Seeding**: Script seed mengisi minimal 3 topik, 6 konsep, 6 tag, 4 flashcard, dan aman dijalankan ulang tanpa duplikasi.
3. **M3 — Core CRUD**: Endpoint `/topics`, `/concepts` (lengkap dengan search & multi-filter), `/tags`, dan `/flashcards` teruji.
4. **M4 — Recall Engine**: Endpoint `/reviews/due` dan `POST /reviews/:flashcardId` menghitung `next_review_at` dengan benar dan mencatat `review_logs`.
5. **M5 — Automated Verification**: Seluruh skenario CRUD dan alur review ter-cover oleh tes API Playwright (`tests/api/`).
