# Modular CMS (React + Vite + Express.js)

Starter proyek full-stack CMS dengan arsitektur **feature-based / modular** agar mudah dikembangkan dan dirawat oleh tim.

## Struktur Proyek

```text
modular-cms/
├── package.json                # Script helper root
├── backend/                    # REST API Express.js (ESM)
│   └── src/
│       ├── app.js              # Factory Express app & middleware
│       ├── server.js           # Entry point HTTP server
│       ├── config/             # env.js & database.js (adapter)
│       ├── middlewares/        # auth, validate, errorHandler
│       ├── utils/              # ApiError, ApiResponse, asyncHandler
│       └── modules/            # Feature modules (routes/controller/service/repository/validator)
│           ├── index.js        # Registry semua module router
│           ├── health/
│           ├── auth/
│           ├── posts/          # Contoh CRUD lengkap
│           ├── pages/
│           ├── media/
│           └── users/
└── frontend/                   # Admin Dashboard React + Vite
    └── src/
        ├── app/                # providers.jsx & router.jsx
        ├── config/             # env.js & navigation.js
        ├── services/           # apiClient.js (fetch wrapper + token)
        ├── components/         # UI primitives & AdminLayout
        ├── hooks/              # Custom hooks (useFetch)
        ├── styles/             # global.css (CSS variables)
        └── features/           # Feature modules (cerminan backend)
            ├── auth/
            ├── dashboard/
            ├── posts/
            ├── pages/
            ├── media/
            ├── users/
            └── settings/
```

## Cara Menjalankan

1. **Install dependencies**
   ```bash
   npm run install:all
   ```
   *(Di Windows PowerShell jika script npm diblokir, gunakan `npm.cmd`.)*

2. **Setup Database & Seed (Prisma + SQLite)**
   ```bash
   npm --prefix backend run db:migrate
   npm --prefix backend run db:seed
   ```
   *(Opsional: buka GUI database dengan `npm --prefix backend run db:studio`.)*

3. **Jalankan Backend (port 5000)**
   ```bash
   npm run dev:backend
   ```

4. **Jalankan Frontend (port 5173)**
   ```bash
   npm run dev:frontend
   ```

5. **Jalankan Tes Otomatis (Playwright API + E2E)**
   ```bash
   npm run test:e2e
   ```

Frontend sudah dikonfigurasi dengan proxy Vite `/api` -> `http://localhost:5000`.

## Menambah Modul Baru

- **Backend**: buat folder di `backend/src/modules/<nama-modul>/` lalu daftarkan routernya di `backend/src/modules/index.js`.
- **Frontend**: buat folder di `frontend/src/features/<nama-fitur>/`, tambahkan route di `frontend/src/app/router.jsx`, dan tambahkan item menu di `frontend/src/config/navigation.js`.

## Endpoint API (`/api/v1`)

- `GET /health`
- `POST /auth/login` | `GET /auth/me`
- `GET /dashboard/summary`
- `GET /topics` | `POST /topics` | `PUT /topics/:id` | `DELETE /topics/:id`
- `GET /tags`
- `GET /concepts` | `GET /concepts/:idOrSlug` | `POST /concepts` | `PUT /concepts/:id` | `DELETE /concepts/:id`
- `POST /concepts/:id/flashcards` | `DELETE /flashcards/:id`
- `POST /concepts/:id/resources` | `DELETE /resources/:id`
- `GET /reviews/due` | `POST /reviews/:flashcardId` | `GET /reviews/logs`
