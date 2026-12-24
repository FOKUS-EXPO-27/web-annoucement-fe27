# Struktur Direktori Project Expo FE 27

Pembagian tanggung jawab: - **\[Eydil\]** --- Data, Logic & Deployment. -
**\[Rama\]** --- UI, Styling & Aset Pixel. - **\[BERSAMA\]** ---
Integrasi dan koordinasi kedua anggota.

## Struktur Direktori

``` text
expo-fe27/
│
├── public/
│   ├── images/
│   │   ├── sponsors/              # [Rama] Aset logo sponsor
│   │   ├── universities/          # [Rama] Aset logo kampus
│   │   ├── merchandise/           # [Rama] Foto merchandise
│   │   ├── denah/                 # [Rama] Aset denah FE
│   │   └── general/               # [Rama] Aset gambar umum
│   │
│   ├── sprites/                   # [Rama] Sprite pixel transparan
│   └── favicon.ico                # [Rama] Icon website
│
├── src/
│   │
│   ├── assets/
│   │   └── fonts/                 # [Rama] Font tambahan
│   │
│   ├── types/
│   │   └── fe27.ts                # [Eydil] Interface dan type seluruh data
│   │
│   ├── data/
│   │   ├── sponsors.ts            # [Eydil] Data sponsor
│   │   ├── rundown.ts             # [Eydil] Data rundown hari pertama dan kedua
│   │   ├── merch.ts               # [Eydil] Data merchandise
│   │   ├── universities.ts        # [Eydil] Data 25–30 universitas
│   │   └── quizQuestions.ts       # [Eydil] Data pertanyaan dan bobot kuis
│   │
│   ├── lib/
│   │   ├── filterCampus.ts        # [Eydil] Logika search dan filter kampus
│   │   ├── quizScoring.ts         # [Eydil] Algoritma weighted scoring
│   │   └── utils.ts               # [BERSAMA] Fungsi utilitas umum jika diperlukan
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx         # [Rama] Sticky HUD Navbar
│   │   │   └── Footer.tsx         # [Rama] Footer
│   │   │
│   │   ├── home/
│   │   │   ├── Hero.tsx           # [Rama] Hero section
│   │   │   ├── About.tsx          # [Rama] Tentang FE
│   │   │   ├── Sponsors.tsx       # [Rama] Tampilan sponsor
│   │   │   ├── EventMap.tsx       # [Rama] Denah dan modal zoom
│   │   │   ├── Rundown.tsx        # [Rama] Tampilan rundown
│   │   │   ├── Merchandise.tsx   # [Rama] Item merchandise
│   │   │   └── BannerCTA.tsx      # [Rama] Banner CTA
│   │   │
│   │   ├── campus/
│   │   │   ├── CampusCard.tsx     # [Rama] Card universitas
│   │   │   ├── CampusSearch.tsx   # [Rama] Search bar
│   │   │   ├── CampusFilter.tsx   # [Rama] Filter kategori
│   │   │   └── CampusModal.tsx    # [Rama] Modal detail kampus
│   │   │
│   │   └── quiz/
│   │       ├── QuizIntro.tsx      # [Rama] Intro kuis
│   │       ├── QuizQuestion.tsx  # [Rama] Tampilan pertanyaan
│   │       ├── QuizProgress.tsx  # [Rama] Progress bar
│   │       ├── QuizResult.tsx    # [Rama] Tampilan hasil
│   │       └── QuizOption.tsx    # [Rama] Tombol pilihan jawaban
│   │
│   ├── pages/
│   │   ├── Home.tsx               # [Rama] Halaman beranda (/)
│   │   ├── Campus.tsx             # [Rama] Halaman direktori (/kampus)
│   │   └── MajorQuiz.tsx          # [Rama] Halaman kuis (/jurusan)
│   │
│   ├── styles/
│   │   ├── pixel.css              # [Rama] Styling pixel art
│   │   └── animations.css         # [Rama] Animasi website
│   │
│   ├── App.tsx                    # [BERSAMA] Routing dan integrasi halaman
│   ├── main.tsx                   # [Rama] Entry point React
│   └── index.css                  # [Rama] Global CSS dan Tailwind
│
├── .gitignore                     # [Eydil] Konfigurasi file Git
├── .prettierrc                    # [Eydil] Konfigurasi Prettier
├── eslint.config.js               # [Eydil] Konfigurasi ESLint
├── index.html                     # [Eydil] Metadata HTML dan SEO dasar
├── package.json                   # [Eydil] Dependencies dan scripts
├── tsconfig.json                  # [Eydil] Konfigurasi TypeScript
├── vite.config.ts                 # [Eydil] Konfigurasi Vite
├── README.md                      # [BERSAMA] Dokumentasi proyek
└── .env.example                   # [Eydil] Contoh konfigurasi environment
```

## Catatan Pembagian Tugas

### 1. Eydil --- Data, Logic & Deployment

  File/folder               Tanggung jawab
  ------------------------- -------------------------------------------
  `types/fe27.ts`           Membuat interface dan type data
  `data/sponsors.ts`        Mengelola data sponsor
  `data/rundown.ts`         Mengelola data rundown
  `data/merch.ts`           Mengelola data merchandise
  `data/universities.ts`    Mengelola data 25--30 universitas
  `data/quizQuestions.ts`   Mengelola soal dan bobot kuis
  `lib/filterCampus.ts`     Membuat fungsi search dan filter
  `lib/quizScoring.ts`      Membuat algoritma scoring dan rekomendasi
  `package.json`            Mengelola dependencies dan scripts
  `tsconfig.json`           Mengatur konfigurasi TypeScript
  `vite.config.ts`          Mengatur Vite
  `eslint.config.js`        Mengatur ESLint
  `.prettierrc`             Mengatur format kode
  `.gitignore`              Mengatur file yang tidak masuk Git
  `index.html`              SEO dan metadata dasar
  `public/images/`          Optimasi ukuran aset gambar
  Deployment                Build dan publikasi website

### 2. Rama --- UI, Styling & Aset Pixel

  File/folder               Tanggung jawab
  ------------------------- -----------------------------
  `components/layout/`      Navbar dan Footer
  `components/home/`        Seluruh komponen beranda
  `components/campus/`      Card, Search, Filter, Modal
  `components/quiz/`        Komponen kuis
  `pages/Home.tsx`          Halaman beranda
  `pages/Campus.tsx`        Halaman direktori kampus
  `pages/MajorQuiz.tsx`     Halaman kuis
  `styles/pixel.css`        Styling pixel art
  `styles/animations.css`   Animasi
  `index.css`               Global styling
  `main.tsx`                Inisialisasi React
  `public/sprites/`         Sprite pixel art
  `public/images/`          Aset visual website

### 3. Pekerjaan Bersama

  -----------------------------------------------------------------------
  File/folder                         Tanggung jawab
  ----------------------------------- -----------------------------------
  `App.tsx`                           Integrasi halaman dan routing

  `lib/utils.ts`                      Utility yang digunakan bersama

  `README.md`                         Dokumentasi proyek

  Integrasi UI dan Data               Memastikan komponen menggunakan
                                      data dan fungsi dengan benar

  Testing                             Menguji fitur dan memperbaiki bug
  -----------------------------------------------------------------------

## Catatan Koordinasi

1.  **`fe27.ts` disepakati lebih awal.** Rama yang mengerjakan UI perlu
    mengetahui struktur data agar komponen menggunakan nama properti
    yang sama.
2.  **`App.tsx` dikerjakan bersama.** Routing dan integrasi halaman
    perlu disepakati sebelum implementasi.
3.  **Styling menjadi tanggung jawab Rama.** Perubahan pada `index.css`
    dan folder `styles/` perlu dikoordinasikan.
4.  **Deployment menjadi tanggung jawab Eydil.** Rama membantu memeriksa
    tampilan setelah website dipublikasikan.
5.  **Aset gambar dikerjakan bersama.** Rama menyiapkan aset visual,
    sedangkan Eydil membantu memastikan ukuran dan formatnya optimal.

> Catatan: Struktur ini merupakan rekomendasi, bukan struktur wajib dari
> Vite. File seperti `utils.ts` dan `.env.example` dibuat jika memang
> diperlukan.
