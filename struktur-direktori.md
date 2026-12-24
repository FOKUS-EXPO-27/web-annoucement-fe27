expo-fe27/
│
├── public/
│   ├── images/
│   │   ├── sponsors/              # [TEMAN] Aset logo sponsor
│   │   ├── universities/          # [TEMAN] Aset logo kampus
│   │   ├── merchandise/           # [TEMAN] Foto merchandise
│   │   ├── denah/                 # [TEMAN] Aset denah FE
│   │   └── general/               # [TEMAN] Aset gambar umum
│   │
│   ├── sprites/                   # [TEMAN] Sprite pixel transparan
│   └── favicon.ico                # [TEMAN] Icon website
│
├── src/
│   │
│   ├── assets/
│   │   └── fonts/                 # [TEMAN] Font tambahan
│   │
│   ├── types/
│   │   └── fe27.ts                # [KAMU] Interface dan type seluruh data
│   │
│   ├── data/
│   │   ├── sponsors.ts            # [KAMU] Data sponsor
│   │   ├── rundown.ts             # [KAMU] Data rundown hari pertama dan kedua
│   │   ├── merch.ts               # [KAMU] Data merchandise
│   │   ├── universities.ts        # [KAMU] Data 25–30 universitas
│   │   └── quizQuestions.ts       # [KAMU] Data pertanyaan dan bobot kuis
│   │
│   ├── lib/
│   │   ├── filterCampus.ts        # [KAMU] Logika search dan filter kampus
│   │   ├── quizScoring.ts         # [KAMU] Algoritma weighted scoring
│   │   └── utils.ts               # [BERSAMA] Fungsi utilitas umum jika diperlukan
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx         # [TEMAN] Sticky HUD Navbar
│   │   │   └── Footer.tsx         # [TEMAN] Footer
│   │   │
│   │   ├── home/
│   │   │   ├── Hero.tsx           # [TEMAN] Hero section
│   │   │   ├── About.tsx          # [TEMAN] Tentang FE
│   │   │   ├── Sponsors.tsx       # [TEMAN] Tampilan sponsor
│   │   │   ├── EventMap.tsx       # [TEMAN] Denah dan modal zoom
│   │   │   ├── Rundown.tsx        # [TEMAN] Tampilan rundown
│   │   │   ├── Merchandise.tsx   # [TEMAN] Item merchandise
│   │   │   └── BannerCTA.tsx      # [TEMAN] Banner CTA
│   │   │
│   │   ├── campus/
│   │   │   ├── CampusCard.tsx     # [TEMAN] Card universitas
│   │   │   ├── CampusSearch.tsx   # [TEMAN] Search bar
│   │   │   ├── CampusFilter.tsx   # [TEMAN] Filter kategori
│   │   │   └── CampusModal.tsx    # [TEMAN] Modal detail kampus
│   │   │
│   │   └── quiz/
│   │       ├── QuizIntro.tsx      # [TEMAN] Intro kuis
│   │       ├── QuizQuestion.tsx  # [TEMAN] Tampilan pertanyaan
│   │       ├── QuizProgress.tsx  # [TEMAN] Progress bar
│   │       ├── QuizResult.tsx    # [TEMAN] Tampilan hasil
│   │       └── QuizOption.tsx    # [TEMAN] Tombol pilihan jawaban
│   │
│   ├── pages/
│   │   ├── Home.tsx               # [TEMAN] Halaman beranda (/)
│   │   ├── Campus.tsx             # [TEMAN] Halaman direktori (/kampus)
│   │   └── MajorQuiz.tsx          # [TEMAN] Halaman kuis (/jurusan)
│   │
│   ├── styles/
│   │   ├── pixel.css              # [TEMAN] Styling pixel art
│   │   └── animations.css         # [TEMAN] Animasi website
│   │
│   ├── App.tsx                    # [BERSAMA] Routing dan integrasi halaman
│   ├── main.tsx                   # [TEMAN] Entry point React
│   └── index.css                  # [TEMAN] Global CSS dan Tailwind
│
├── .gitignore                     # [KAMU] Konfigurasi file Git
├── .prettierrc                    # [KAMU] Konfigurasi Prettier
├── eslint.config.js               # [KAMU] Konfigurasi ESLint
├── index.html                     # [KAMU] Metadata HTML dan SEO dasar
├── package.json                   # [KAMU] Dependencies dan scripts
├── tsconfig.json                  # [KAMU] Konfigurasi TypeScript
├── vite.config.ts                 # [KAMU] Konfigurasi Vite
├── README.md                      # [BERSAMA] Dokumentasi proyek
└── .env.example                   # [KAMU] Contoh konfigurasi environment