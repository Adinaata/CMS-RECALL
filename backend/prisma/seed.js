import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = bcrypt.hashSync('owner123', 10);

  const owner = await prisma.user.upsert({
    where: { email: 'owner@recallcms.local' },
    update: { name: 'Owner', role: 'owner' },
    create: {
      id: 'usr-owner-1',
      name: 'Owner',
      email: 'owner@recallcms.local',
      passwordHash,
      role: 'owner',
    },
  });

  const topicsData = [
    {
      id: 'top-react-hooks',
      userId: owner.id,
      name: 'React Hooks',
      slug: 'react-hooks',
      description: 'Kumpulan hook bawaan React untuk state, lifecycle, memoization, dan ref.',
      colorAccent: '#FFFA00',
      icon: 'layers',
    },
    {
      id: 'top-express',
      userId: owner.id,
      name: 'Express.js',
      slug: 'express-js',
      description: 'Pola middleware, routing modular, validasi, dan error handling.',
      colorAccent: '#191919',
      icon: 'server',
    },
    {
      id: 'top-sql',
      userId: owner.id,
      name: 'SQL & Database',
      slug: 'sql-database',
      description: 'Relasi, indexing, normalisasi, dan query analitik.',
      colorAccent: '#2563EB',
      icon: 'database',
    },
  ];

  const topicsBySlug = {};
  for (const t of topicsData) {
    topicsBySlug[t.slug] = await prisma.topic.upsert({
      where: { slug: t.slug },
      update: {
        name: t.name,
        description: t.description,
        colorAccent: t.colorAccent,
        icon: t.icon,
      },
      create: t,
    });
  }

  const tagsData = [
    { id: 'tag-performance', name: 'Performance', slug: 'performance' },
    { id: 'tag-state', name: 'State', slug: 'state' },
    { id: 'tag-lifecycle', name: 'Lifecycle', slug: 'lifecycle' },
    { id: 'tag-gotcha', name: 'Gotcha', slug: 'gotcha' },
    { id: 'tag-middleware', name: 'Middleware', slug: 'middleware' },
    { id: 'tag-indexing', name: 'Indexing', slug: 'indexing' },
  ];

  const tagsBySlug = {};
  for (const tag of tagsData) {
    tagsBySlug[tag.slug] = await prisma.tag.upsert({
      where: { slug: tag.slug },
      update: { name: tag.name },
      create: tag,
    });
  }

  const conceptsData = [
    {
      id: 'con-use-effect',
      topicSlug: 'react-hooks',
      title: 'useEffect',
      slug: 'react-use-effect',
      summary: 'Sinkronisasi komponen dengan sistem eksternal (fetch, timer, event listener, DOM) setelah render.',
      whenToUse: 'Saat perlu menjalankan side effect setelah render atau membersihkan listener saat unmount.',
      contentMd: `> [!LEARN] Yang Akan Anda Ingat
> - Apa bedanya **Effect** dengan **Event Handler**
> - 3 langkah menulis Effect yang aman (Declare → Dependencies → Cleanup)
> - Kapan Anda **tidak** membutuhkan useEffect

## Efek vs Event Handler

Sebelum menulis \`useEffect\`, bedakan dua jenis logika di komponen React:
1. **Event Handler** (misalnya \`onClick\`, \`onSubmit\`): berjalan karena **aksi spesifik user**.
2. **Effect** (\`useEffect\`): berjalan karena **proses render / sinkronisasi** dengan sistem di luar React (API, WebSocket, timer, DOM non-React).

## 3 Langkah Menulis Effect

### Step 1: Deklarasikan Effect
\`useEffect\` selalu berjalan **setelah** React memperbarui DOM, bukan saat render berlangsung.

\`\`\`jsx
useEffect(() => {
  const connection = createConnection(roomId);
  connection.connect();
  return () => connection.disconnect(); // Step 3: Cleanup
}, [roomId]); // Step 2: Dependencies
\`\`\`

### Step 2: Tentukan Dependency Array
- \`[]\` (kosong): jalan sekali saat komponen **mount**, cleanup saat **unmount**.
- \`[roomId]\`: jalan saat mount dan setiap kali \`roomId\` berubah.
- **Tanpa array**: jalan di **setiap render** (jarang dibutuhkan).

> [!PITFALL] Jangan Bohongi Dependency Array
> Jika Effect memakai state/props \`roomId\`, wajib masukkan ke \`[roomId]\`. Menghapus dependency secara paksa menyebabkan bug *stale closure* (data basi).

### Step 3: Tambahkan Cleanup Function
Selalu kembalikan fungsi cleanup jika Effect membuat koneksi, interval, atau \`fetch\` agar tidak terjadi *memory leak* dan *race condition* (di React StrictMode development, Effect sengaja dijalankan 2x untuk menguji cleanup Anda).

> [!DEEPDIVE] Kapan Anda TIDAK Butuh useEffect?
> - **Menghitung data dari props/state** (misal \`fullName = first + last\`): hitung langsung saat render, jangan simpan di \`useState\` + \`useEffect\`.
> - **Menangani klik tombol / submit form**: taruh langsung di Event Handler.

> [!RECAP]
> - Gunakan \`useEffect\` hanya untuk **sinkronisasi ke luar React**.
> - Masukkan semua nilai reaktif yang dipakai ke **dependency array**.
> - Kembalikan **cleanup** untuk membatalkan fetch/timer/listener lama.`,
      codeLang: 'jsx',
      codeSnippet: `useEffect(() => {
  const controller = new AbortController();
  fetch(url, { signal: controller.signal })
    .then((r) => r.json())
    .then(setData);
  return () => controller.abort();
}, [url]);`,
      gotchas: 'Jangan lupa dependency array & cleanup function. Hindari derived state di dalam useEffect.',
      masteryLevel: 'familiar',
      status: 'published',
      isPinned: true,
      tagSlugs: ['lifecycle', 'gotcha'],
    },
    {
      id: 'con-use-memo',
      topicSlug: 'react-hooks',
      title: 'useMemo',
      slug: 'react-use-memo',
      summary: 'Menyimpan (cache) hasil komputasi mahal di antara re-render selama dependency tidak berubah.',
      whenToUse: 'Saat ada transformasi array besar atau menjaga referensi objek untuk child yang dibungkus React.memo.',
      contentMd: `> [!LEARN] Yang Akan Anda Ingat
> - Cara kerja caching nilai dengan \`useMemo\`
> - Perbedaan **useMemo** vs **useCallback**
> - Kapan \`useMemo\` benar-benar berguna vs berlebihan

## Cara Kerja useMemo

Setiap komponen re-render, semua kode di dalam fungsi komponen dijalankan ulang. Jika ada filter/sort ribuan data, proses itu ikut terulang meski datanya tidak berubah.

\`\`\`jsx
const visibleTodos = useMemo(() => {
  return filterTodos(todos, tab);
}, [todos, tab]);
\`\`\`

React akan menjalankan ulang fungsi di dalam \`useMemo\` **hanya jika** \`todos\` atau \`tab\` berubah.

## useMemo vs useCallback

- **\`useMemo(() => fn(), deps)\`**: men-cache **nilai hasil** eksekusi fungsi.
- **\`useCallback(fn, deps)\`**: men-cache **referensi fungsinya** sendiri (tanpa memanggilnya).

> [!PITFALL] Premature Optimization
> Jangan membungkus perhitungan sederhana (seperti \`a + b\` atau array kecil) dengan \`useMemo\`. Biaya membandingkan dependency bisa lebih besar daripada menghitung ulang.

> [!DEEPDIVE] Menjaga Referensi Objek untuk Child Component
> Jika Anda mengirim objek \`options = { page }\` ke child yang dibungkus \`React.memo\`, objek baru selalu dibuat tiap render. Bungkus \`options\` dengan \`useMemo\` agar child tidak re-render sia-sia.

> [!RECAP]
> - \`useMemo\` = cache **value** hasil komputasi.
> - Dependency array menentukan kapan cache dihitung ulang.
> - Pakai untuk operasi berat atau stabilisasi referensi objek.`,
      codeLang: 'jsx',
      codeSnippet: `const filtered = useMemo(() => {
  return items.filter((item) => item.title.includes(query));
}, [items, query]);`,
      gotchas: 'Jangan mem-memo semua hal; overhead perbandingan dependency bisa lebih mahal dari hitung ulang.',
      masteryLevel: 'learning',
      status: 'published',
      isPinned: true,
      tagSlugs: ['performance', 'gotcha'],
    },
    {
      id: 'con-use-callback',
      topicSlug: 'react-hooks',
      title: 'useCallback',
      slug: 'react-use-callback',
      summary: 'Menjaga referensi fungsi tetap sama antar render selama dependency tidak berubah.',
      whenToUse: 'Saat mengirim callback ke komponen anak yang dibungkus React.memo atau sebagai dependency useEffect.',
      contentMd: `> [!LEARN] Yang Akan Anda Ingat
> - Kenapa fungsi biasa selalu dianggap "baru" di setiap render
> - Kapan \`useCallback\` efektif dipakai

## Masalah Referensi Fungsi di JavaScript

Di JavaScript, \`() => {}\` yang dibuat di dalam komponen selalu menghasilkan **referensi memori baru** di setiap render (\`fn1 !== fn2\`). Jika fungsi itu dikirim ke child yang di-memo atau masuk ke dependency \`useEffect\`, child/effect akan mengira ada perubahan.

\`\`\`jsx
const handleSubmit = useCallback((orderDetails) => {
  post('/product/' + productId + '/buy', { orderDetails });
}, [productId]);
\`\`\`

> [!PITFALL] useCallback Tanpa React.memo
> Jika komponen anak **tidak** dibungkus \`React.memo\`, membungkus handler dengan \`useCallback\` tidak mencegah re-render sama sekali.

> [!RECAP]
> - \`useCallback(fn, deps)\` ekuivalen dengan \`useMemo(() => fn, deps)\`.
> - Berguna untuk prop handler ke \`React.memo\` child atau dependency \`useEffect\`.`,
      codeLang: 'jsx',
      codeSnippet: `const handleSelect = useCallback((id) => {
  setSelectedId(id);
}, []);`,
      gotchas: 'Tanpa React.memo di child atau dependency hook lain, useCallback jarang memberi manfaat performa.',
      masteryLevel: 'forgot',
      status: 'published',
      isPinned: false,
      tagSlugs: ['performance'],
    },
    {
      id: 'con-use-ref',
      topicSlug: 'react-hooks',
      title: 'useRef',
      slug: 'react-use-ref',
      summary: 'Menyimpan nilai mutable atau referensi elemen DOM antar render tanpa memicu re-render.',
      whenToUse: 'Fokus input, menyimpan timer ID, menyimpan nilai render sebelumnya.',
      contentMd: `> [!LEARN] Yang Akan Anda Ingat
> - Perbedaan mendasar \`useRef\` vs \`useState\`
> - 2 kegunaan utama \`useRef\`: Nilai Persisten & Akses DOM

## useRef vs useState

- **\`useState\`**: mengubah nilai → **memicu re-render** UI.
- **\`useRef\`**: mengubah \`ref.current\` → **tidak memicu re-render**, tetapi nilainya tetap bertahan antar render.

\`\`\`jsx
const timerRef = useRef(null);

function handleStart() {
  timerRef.current = setInterval(() => {
    console.log('tick');
  }, 1000);
}
\`\`\`

> [!PITFALL] Jangan Baca/Tulis ref.current Saat Render
> Mengakses \`ref.current\` di dalam badan render membuat komponen tidak murni (*impure*). Baca atau ubah \`ref.current\` hanya di **Event Handler** atau **useEffect**.

> [!RECAP]
> - Pakai \`useRef\` untuk data yang UI-nya **tidak perlu ikut berubah** saat nilainya berubah.
> - Pakai \`ref={myRef}\` pada elemen JSX untuk mengakses DOM (misal \`.focus()\`, \`.scrollIntoView()\`).`,
      codeLang: 'jsx',
      codeSnippet: `const inputRef = useRef(null);
const focusInput = () => inputRef.current?.focus();`,
      gotchas: 'Jangan membaca/menulis ref.current langsung saat fase render untuk logika UI.',
      masteryLevel: 'familiar',
      status: 'published',
      isPinned: false,
      tagSlugs: ['state', 'gotcha'],
    },
    {
      id: 'con-use-reducer',
      topicSlug: 'react-hooks',
      title: 'useReducer',
      slug: 'react-use-reducer',
      summary: 'Alternatif useState untuk memusatkan transisi state yang kompleks ke satu fungsi reducer.',
      whenToUse: 'State berbentuk objek bertingkat, wizard multi-step, atau banyak action yang saling terkait.',
      contentMd: `> [!LEARN] Yang Akan Anda Ingat
> - Anatomi \`dispatch(action)\` dan \`reducer(state, action)\`
> - Kapan berpindah dari \`useState\` ke \`useReducer\`

## Memisahkan "Apa yang Terjadi" dari "Cara State Berubah"

Dengan \`useReducer\`, event handler hanya mengirim niat (\`dispatch({ type: 'added', text })\`), sementara seluruh aturan perubahan state berkumpul rapi di satu fungsi \`reducer\`.

\`\`\`jsx
function tasksReducer(tasks, action) {
  switch (action.type) {
    case 'added':
      return [...tasks, { id: action.id, text: action.text, done: false }];
    case 'deleted':
      return tasks.filter((t) => t.id !== action.id);
    default:
      throw Error('Unknown action: ' + action.type);
  }
}
\`\`\`

> [!PITFALL] Reducer Harus Pure Function
> Jangan pernah memutasi \`state.push(...)\` langsung di dalam reducer. Selalu kembalikan objek/array baru agar React mendeteksi perubahan.

> [!RECAP]
> - \`useReducer\` membuat logika state kompleks mudah dibaca, di-debug, dan di-unit-test tanpa UI.`,
      codeLang: 'jsx',
      codeSnippet: `function reducer(state, action) {
  switch (action.type) {
    case 'next': return { ...state, index: state.index + 1 };
    default: return state;
  }
}
const [state, dispatch] = useReducer(reducer, { index: 0 });`,
      gotchas: 'Fungsi reducer harus pure function dan tidak memutasi state secara langsung.',
      masteryLevel: 'forgot',
      status: 'published',
      isPinned: false,
      tagSlugs: ['state'],
    },
    {
      id: 'con-express-error-mw',
      topicSlug: 'express-js',
      title: 'Error Handling Middleware',
      slug: 'express-error-middleware',
      summary: 'Middleware dengan tepat 4 parameter (err, req, res, next) untuk menangkap semua error secara terpusat.',
      whenToUse: 'Diletakkan paling akhir setelah semua route dan notFoundHandler.',
      contentMd: `> [!LEARN] Yang Akan Anda Ingat
> - Aturan wajib 4 parameter pada Express error middleware
> - Urutan pemasangan di \`app.js\`

## Mengapa Harus 4 Parameter?

Express membedakan middleware biasa \`(req, res, next)\` dengan error handler berdasarkan **jumlah parameter fungsi (\`fn.length === 4\`)**. Jika Anda menghapus \`next\`, Express tidak akan meneruskan error dari \`next(err)\` ke fungsi ini.

\`\`\`js
app.use('/api/v1', registerModules());
app.use(notFoundHandler);
app.use(errorHandler); // Wajib paling akhir!
\`\`\`

> [!PITFALL] Async Error di Express 4
> Pada Express 4, error di dalam fungsi \`async\` tidak otomatis tertangkap tanpa \`try/catch\` atau wrapper \`asyncHandler\`.

> [!RECAP]
> - Selalu tulis \`(err, req, res, next)\` lengkap dan pasang paling bawah setelah semua route.`,
      codeLang: 'js',
      codeSnippet: `export function errorHandler(err, _req, res, _next) {
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
}`,
      gotchas: 'Jika parameter ke-4 (_next) dihapus, Express tidak akan mengenalinya sebagai error handler.',
      masteryLevel: 'mastered',
      status: 'published',
      isPinned: false,
      tagSlugs: ['middleware', 'gotcha'],
    },
  ];

  const conceptsBySlug = {};
  for (const c of conceptsData) {
    const { topicSlug, tagSlugs, ...fields } = c;
    const topic = topicsBySlug[topicSlug];

    const concept = await prisma.concept.upsert({
      where: { slug: fields.slug },
      update: {
        title: fields.title,
        summary: fields.summary,
        whenToUse: fields.whenToUse,
        contentMd: fields.contentMd,
        codeSnippet: fields.codeSnippet,
        codeLang: fields.codeLang,
        gotchas: fields.gotchas,
        masteryLevel: fields.masteryLevel,
        status: fields.status,
        isPinned: fields.isPinned,
        topicId: topic.id,
      },
      create: {
        ...fields,
        userId: owner.id,
        topicId: topic.id,
        nextReviewAt: new Date(),
      },
    });

    conceptsBySlug[concept.slug] = concept;

    for (const tagSlug of tagSlugs) {
      const tag = tagsBySlug[tagSlug];
      await prisma.conceptTag.upsert({
        where: {
          conceptId_tagId: {
            conceptId: concept.id,
            tagId: tag.id,
          },
        },
        update: {},
        create: {
          conceptId: concept.id,
          tagId: tag.id,
        },
      });
    }
  }

  const flashcardsData = [
    {
      id: 'fc-1',
      conceptSlug: 'react-use-effect',
      question: 'Kenapa kita perlu mengembalikan cleanup function di dalam useEffect?',
      answer:
        'Untuk membatalkan side effect sebelumnya (abort fetch, clearInterval, removeEventListener) sebelum efek jalan ulang atau saat komponen unmount.',
      hint: 'Pikirkan memory leak & race condition.',
    },
    {
      id: 'fc-2',
      conceptSlug: 'react-use-memo',
      question: 'Apa perbedaan inti antara useMemo dan useCallback?',
      answer:
        'useMemo menyimpan hasil eksekusi fungsi (value), sedangkan useCallback menyimpan referensi fungsinya itu sendiri.',
      hint: 'Value vs Function.',
    },
    {
      id: 'fc-3',
      conceptSlug: 'react-use-ref',
      question: 'Apakah mengubah ref.current akan memicu re-render komponen?',
      answer: 'Tidak. useRef menyimpan nilai mutable yang bertahan antar render tanpa memicu re-render.',
      hint: 'Berbeda dengan setter dari useState.',
    },
    {
      id: 'fc-4',
      conceptSlug: 'express-error-middleware',
      question: 'Berapa jumlah parameter wajib pada Express error middleware?',
      answer: '4 parameter: (err, req, res, next). Jika kurang, Express menganggapnya middleware biasa.',
      hint: 'Urutan dimulai dari err.',
    },
  ];

  for (const fc of flashcardsData) {
    const { conceptSlug, ...fields } = fc;
    const concept = conceptsBySlug[conceptSlug];
    await prisma.flashcard.upsert({
      where: { id: fields.id },
      update: {
        question: fields.question,
        answer: fields.answer,
        hint: fields.hint,
      },
      create: {
        ...fields,
        conceptId: concept.id,
      },
    });
  }

  const resourcesData = [
    {
      id: 'res-1',
      conceptSlug: 'react-use-effect',
      title: 'React Docs — Synchronizing with Effects',
      url: 'https://react.dev/learn/synchronizing-with-effects',
      resourceType: 'docs',
    },
    {
      id: 'res-2',
      conceptSlug: 'react-use-memo',
      title: 'React Docs — useMemo Reference',
      url: 'https://react.dev/reference/react/useMemo',
      resourceType: 'docs',
    },
    {
      id: 'res-3',
      conceptSlug: 'express-error-middleware',
      title: 'Express Docs — Error Handling',
      url: 'https://expressjs.com/en/guide/error-handling.html',
      resourceType: 'docs',
    },
  ];

  for (const resItem of resourcesData) {
    const { conceptSlug, ...fields } = resItem;
    const concept = conceptsBySlug[conceptSlug];
    await prisma.resource.upsert({
      where: { id: fields.id },
      update: {
        title: fields.title,
        url: fields.url,
        resourceType: fields.resourceType,
      },
      create: {
        ...fields,
        conceptId: concept.id,
      },
    });
  }

  const summary = {
    users: await prisma.user.count(),
    topics: await prisma.topic.count(),
    tags: await prisma.tag.count(),
    concepts: await prisma.concept.count(),
    flashcards: await prisma.flashcard.count(),
    resources: await prisma.resource.count(),
  };

  console.log('[CMS Seed] Completed:', summary);
}

main()
  .catch((error) => {
    console.error('[CMS Seed] Failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
