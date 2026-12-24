# WEBSITE FOKUS EXPO 2027
## Dokumen Perencanaan dan Pengembangan Sistem

| Informasi | Keterangan |
|---|---|
| Nama Proyek | Website Fokus Expo 2027 |
| Jenis Sistem | Website Informasi dan Content Management System |
| Frontend | React.js |
| Backend | Node.js + Express.js |
| Database | MySQL / PostgreSQL |
| Status | Draft Perencanaan |
| Versi | 1.0 |

---

# 1. PENDAHULUAN

## 1.1 Latar Belakang

Website Fokus Expo 2027 merupakan platform informasi digital yang dirancang untuk menyediakan berbagai informasi mengenai kegiatan Fokus Expo 2027.

Website ini bertujuan menjadi pusat informasi bagi pengunjung agar dapat memperoleh informasi mengenai acara, universitas partisipan, rundown hari-H, lokasi dan denah acara, sponsor, serta merchandise.

Selain menyediakan informasi bagi pengunjung, website juga dilengkapi dengan Admin Dashboard yang memungkinkan panitia mengelola konten website melalui operasi CRUD (Create, Read, Update, Delete).

Dengan adanya website ini, penyampaian informasi mengenai Fokus Expo 2027 diharapkan menjadi lebih terpusat, mudah diakses, dan terorganisasi.

## 1.2 Tujuan

1. Menyediakan pusat informasi digital untuk kegiatan Fokus Expo 2027.
2. Memudahkan pengunjung mendapatkan informasi mengenai universitas partisipan.
3. Menyediakan informasi rundown dan lokasi kegiatan.
4. Menampilkan informasi merchandise beserta cara pemesanannya.
5. Memudahkan panitia mengelola konten melalui Admin Dashboard.
6. Menyediakan platform informasi yang mudah diakses dan responsif.

## 1.3 Ruang Lingkup

Sistem dibagi menjadi dua bagian utama:

- **Public Website:** Halaman yang dapat diakses oleh seluruh pengunjung tanpa login.
- **Admin Dashboard:** Halaman khusus admin untuk mengelola konten website setelah melakukan autentikasi.

Pada versi awal, website berfokus pada penyampaian informasi. Pembayaran merchandise tidak dilakukan secara langsung melalui website, melainkan diarahkan melalui Google Form atau kontak admin.

---

# 2. TECHNOLOGY STACK

Teknologi yang direncanakan untuk pengembangan website:

| Komponen | Teknologi | Fungsi |
|---|---|---|
| Frontend | React.js | Membangun antarmuka website |
| Backend | Node.js + Express.js | Mengelola API dan business logic |
| Database | MySQL / PostgreSQL | Menyimpan data aplikasi |
| ORM | Prisma (opsional) | Mengelola interaksi database |
| Frontend Routing | React Router | Mengatur navigasi halaman |
| Styling | Tailwind CSS / CSS | Mengatur tampilan website |
| API Testing | Postman | Menguji endpoint API |
| Version Control | Git & GitHub | Mengelola kode dan kolaborasi |
| Image Storage | Cloudinary | Menyimpan gambar dan logo |

---

# 3. IDENTIFIKASI AKTOR

Sistem memiliki dua aktor utama.

| Aktor | Deskripsi | Hak Akses |
|---|---|---|
| Visitor | Pengunjung website Fokus Expo 2027 | Melihat seluruh informasi publik |
| Admin | Panitia pengelola website | Login dan melakukan pengelolaan konten |

---

# 4. KEBUTUHAN FUNGSIONAL

## 4.1 Public Website

| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| PUB-01 | General Information | Menampilkan informasi umum tentang Fokus Expo 2027 | High |
| PUB-02 | Ticket Statistics | Menampilkan total tiket yang terjual | High |
| PUB-03 | Event Layout | Menampilkan denah lokasi kegiatan hari-H | High |
| PUB-04 | Event Location | Menampilkan lokasi acara melalui Maps | High |
| PUB-05 | Sponsors | Menampilkan daftar sponsor | Medium |
| PUB-06 | University Information | Menampilkan daftar universitas partisipan | High |
| PUB-07 | University Detail | Menampilkan detail setiap universitas | High |
| PUB-08 | Event Rundown | Menampilkan jadwal kegiatan hari-H | High |
| PUB-09 | Merchandise | Menampilkan informasi merchandise | Medium |
| PUB-10 | Merchandise Order | Mengarahkan pengunjung ke Google Form atau kontak admin | Medium |
| PUB-11 | Find Your Major | Membantu pengunjung menemukan jurusan | Low / Optional |

### A. General Information

Informasi yang ditampilkan:

- Deskripsi mengenai Fokus Expo 2027.
- Tujuan dan informasi umum acara.
- Total tiket yang telah terjual.
- Denah lokasi kegiatan hari-H.
- Lokasi acara melalui Google Maps.
- Daftar sponsor.

### B. University Information

Informasi setiap universitas meliputi:

- Nama universitas.
- Logo universitas.
- Deskripsi singkat.
- Informasi program studi atau informasi lainnya.
- Tautan eksternal jika tersedia.

### C. Event Rundown

Informasi rundown meliputi:

- Nama kegiatan.
- Tanggal kegiatan.
- Waktu mulai.
- Waktu selesai.
- Lokasi kegiatan.
- Deskripsi kegiatan.

### D. Merchandise

Informasi merchandise meliputi:

- Nama merchandise.
- Foto merchandise.
- Deskripsi singkat.
- Harga jika diperlukan.
- Link Google Form atau kontak admin untuk pemesanan.

Website tidak memproses pembayaran secara langsung.

### E. Find Your Major (Opsional)

Fitur ini bertujuan membantu pengunjung menemukan jurusan berdasarkan minat atau bidang yang mereka sukai.

Fitur yang dapat dikembangkan:

- Daftar jurusan.
- Deskripsi setiap jurusan.
- Kategori bidang minat.
- Pencarian jurusan.
- Rekomendasi jurusan berdasarkan minat.

---

## 4.2 Admin Dashboard

Admin Dashboard digunakan untuk mengelola seluruh informasi yang ditampilkan pada Public Website.

| ID | Fitur | Deskripsi |
|---|---|---|
| ADM-01 | Authentication | Admin dapat melakukan login dan logout |
| ADM-02 | Dashboard | Menampilkan ringkasan data website |
| ADM-03 | Manage General Information | CRUD informasi umum Fokus Expo |
| ADM-04 | Manage Ticket Statistics | Memperbarui jumlah tiket terjual |
| ADM-05 | Manage Event Layout | CRUD denah acara |
| ADM-06 | Manage Universities | CRUD universitas partisipan |
| ADM-07 | Manage Rundown | CRUD jadwal kegiatan |
| ADM-08 | Manage Merchandise | CRUD merchandise |
| ADM-09 | Manage Sponsors | CRUD sponsor |
| ADM-10 | Manage Find Your Major | CRUD data jurusan jika fitur opsional diimplementasikan |

Seluruh operasi pengelolaan data harus dilakukan melalui endpoint backend yang dilindungi autentikasi dan otorisasi admin.

---

# 5. KEBUTUHAN NONFUNGSIONAL

| ID | Kebutuhan | Deskripsi |
|---|---|---|
| NFR-01 | Responsive | Website dapat digunakan pada desktop, tablet, dan smartphone |
| NFR-02 | Performance | Website memiliki waktu pemuatan yang efisien |
| NFR-03 | Security | Password disimpan dalam bentuk hash dan endpoint admin dilindungi |
| NFR-04 | Maintainability | Struktur kode modular dan mudah dikembangkan |
| NFR-05 | Usability | Navigasi mudah dipahami pengunjung |
| NFR-06 | Availability | Website dapat diakses selama periode Fokus Expo |
| NFR-07 | Data Integrity | Data yang disimpan harus konsisten dan tervalidasi |
| NFR-08 | Compatibility | Mendukung browser modern |

---

# 6. SYSTEM ANALYSIS

## 6.1 Visitor Flow

1. Pengunjung membuka halaman utama website Fokus Expo 2027.
2. Pengunjung memilih menu informasi yang dibutuhkan.
3. Website mengambil data dari backend melalui REST API.
4. Pengunjung melihat informasi umum, universitas, rundown, denah, lokasi, sponsor, atau merchandise.
5. Jika memilih merchandise, pengunjung diarahkan ke Google Form atau kontak admin.
6. Jika fitur Find Your Major tersedia, pengunjung dapat menggunakannya untuk mencari informasi jurusan.

## 6.2 Admin Flow

1. Admin membuka halaman login.
2. Admin memasukkan username dan password.
3. Backend melakukan validasi kredensial.
4. Jika valid, admin diarahkan ke dashboard.
5. Admin memilih modul yang ingin dikelola.
6. Admin melakukan Create, Read, Update, atau Delete.
7. Backend memproses permintaan dan memperbarui database.
8. Frontend menampilkan hasil perubahan kepada admin.

## 6.3 Data Flow

1. React mengirim HTTP request ke Express API.
2. Express menerima request melalui route.
3. Middleware memeriksa autentikasi dan validasi.
4. Controller memproses request.
5. Backend berinteraksi dengan database.
6. Express mengirim response dalam format JSON.
7. React menampilkan data berdasarkan response.

---

# 7. SYSTEM ARCHITECTURE

Sistem menggunakan pendekatan **Client-Server Architecture**.

```text
FOKUS EXPO 2027
|
|-- FRONTEND (React.js)
|   |
|   |-- Public Website
|   |-- Admin Dashboard
|   |-- Components
|   |-- Pages
|   |-- API Services
|   |-- Routes
|
|       HTTP Request / Response
|
|-- BACKEND (Node.js + Express.js)
|   |
|   |-- Routes
|   |-- Controllers
|   |-- Services
|   |-- Middlewares
|   |-- Validators
|   |-- Database Access
|
|       SQL / ORM
|
|-- DATABASE (MySQL / PostgreSQL)
    |
    |-- admins
    |-- expo_info
    |-- ticket_statistics
    |-- universities
    |-- rundown
    |-- merchandise
    |-- sponsors
    |-- event_layouts
    |-- majors (optional)
```

### Tanggung Jawab Setiap Komponen

**Frontend (React.js)**
- Menampilkan UI website.
- Mengatur navigasi halaman.
- Mengambil data dari API.
- Mengelola state antarmuka.
- Menampilkan data kepada pengunjung dan admin.

**Backend (Express.js)**
- Menyediakan REST API.
- Memproses request dari frontend.
- Melakukan validasi data.
- Menjalankan business logic.
- Mengatur autentikasi dan otorisasi.
- Berkomunikasi dengan database.

**Database**
- Menyimpan informasi Fokus Expo.
- Menyimpan data universitas.
- Menyimpan rundown.
- Menyimpan merchandise.
- Menyimpan sponsor.
- Menyimpan akun admin.

---

# 8. DATABASE DESIGN

Rancangan awal tabel database:

| Tabel | Fungsi |
|---|---|
| admins | Menyimpan akun admin |
| expo_info | Menyimpan informasi umum Fokus Expo |
| ticket_statistics | Menyimpan statistik tiket |
| universities | Menyimpan data universitas |
| rundown | Menyimpan jadwal kegiatan |
| merchandise | Menyimpan informasi merchandise |
| sponsors | Menyimpan data sponsor |
| event_layouts | Menyimpan denah acara |
| majors | Menyimpan data jurusan (opsional) |

## 8.1 Contoh Atribut Tabel

**admins**
- id
- username
- password_hash
- created_at
- updated_at

**expo_info**
- id
- title
- description
- location
- maps_url
- created_at
- updated_at

**ticket_statistics**
- id
- ticket_type
- tickets_sold
- updated_at

**universities**
- id
- name
- logo_url
- description
- website_url
- created_at
- updated_at

**rundown**
- id
- title
- description
- start_time
- end_time
- location
- created_at
- updated_at

**merchandise**
- id
- name
- description
- image_url
- price
- order_url
- created_at
- updated_at

**sponsors**
- id
- name
- logo_url
- website_url
- created_at
- updated_at

**event_layouts**
- id
- title
- image_url
- description
- created_at
- updated_at

**majors (opsional)**
- id
- name
- description
- interest_category
- created_at
- updated_at

Catatan:
- Setiap tabel harus memiliki primary key.
- Password admin wajib disimpan menggunakan hash.
- File gambar disimpan di layanan penyimpanan gambar, sedangkan database menyimpan URL-nya.
- Relasi dan constraint database akan ditentukan lebih lanjut pada tahap ERD final.
- Pertimbangkan kolom status publikasi agar admin dapat menyiapkan konten sebelum ditampilkan.

---

# 9. REST API DESIGN

Prefix API yang digunakan adalah `/api`.

## 9.1 Public API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | /api/expo | Mengambil informasi Fokus Expo |
| GET | /api/ticket-statistics | Mengambil statistik tiket |
| GET | /api/event-layouts | Mengambil denah acara |
| GET | /api/universities | Mengambil daftar universitas |
| GET | /api/universities/:id | Mengambil detail universitas |
| GET | /api/rundown | Mengambil rundown |
| GET | /api/merchandise | Mengambil merchandise |
| GET | /api/sponsors | Mengambil sponsor |
| GET | /api/majors | Mengambil data jurusan (opsional) |

## 9.2 Authentication API

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | /api/auth/login | Login admin |
| POST | /api/auth/logout | Logout admin |
| GET | /api/auth/me | Memeriksa identitas admin aktif |

## 9.3 Admin API

Contoh endpoint CRUD universitas:

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | /api/admin/universities | Menambahkan universitas |
| PUT | /api/admin/universities/:id | Memperbarui universitas |
| DELETE | /api/admin/universities/:id | Menghapus universitas |

Pola yang sama diterapkan untuk modul lainnya:

- Expo Information.
- Ticket Statistics.
- Event Layout.
- Rundown.
- Merchandise.
- Sponsors.
- Majors (opsional).

### Ketentuan API

- Menggunakan format response JSON.
- Memiliki validasi input di backend.
- Menggunakan HTTP status code yang sesuai.
- Memiliki error handling terpusat.
- Endpoint admin dilindungi middleware autentikasi.
- Menggunakan pagination jika data semakin banyak.

---

# 10. UI/UX DESIGN

Desain website akan dibuat menggunakan Figma sebelum implementasi.

## 10.1 Public Website

Halaman yang direncanakan:

| Halaman | Konten |
|---|---|
| Home | Hero section, informasi Fokus Expo, statistik tiket, highlight universitas, sponsor |
| About Expo | Informasi mengenai Fokus Expo 2027 |
| Universities | Daftar universitas partisipan |
| University Detail | Detail universitas |
| Rundown | Jadwal kegiatan hari-H |
| Event Location | Peta lokasi acara |
| Event Layout | Denah kegiatan |
| Merchandise | Daftar merchandise dan tautan pemesanan |
| Find Your Major | Pencarian jurusan (opsional) |

## 10.2 Admin Dashboard

Komponen utama:

- Sidebar navigation.
- Header dan informasi akun admin.
- Dashboard summary.
- Data table.
- Search dan filter.
- Form tambah data.
- Form edit data.
- Delete confirmation.
- Image upload.
- Notifikasi keberhasilan atau kegagalan.

## 10.3 Prinsip UI/UX

1. Menggunakan identitas visual Fokus Expo 2027.
2. Memiliki navigasi yang jelas.
3. Mengutamakan tampilan mobile-friendly.
4. Mengoptimalkan ukuran gambar.
5. Menyediakan loading, empty, dan error state.
6. Memberikan feedback setelah admin melakukan perubahan data.

---

# 11. PROJECT STRUCTURE

Struktur folder yang direncanakan:

```text
fokus-expo-2027/
|
|-- client/
|   |
|   |-- public/
|   |-- src/
|       |
|       |-- assets/
|       |-- components/
|       |-- layouts/
|       |-- pages/
|       |   |-- public/
|       |   |-- admin/
|       |
|       |-- services/
|       |-- hooks/
|       |-- contexts/
|       |-- routes/
|       |-- utils/
|       |-- App.jsx
|       |-- main.jsx
|
|-- server/
|   |
|   |-- prisma/
|   |   |-- schema.prisma
|   |
|   |-- src/
|       |
|       |-- config/
|       |-- controllers/
|       |-- middlewares/
|       |-- routes/
|       |-- services/
|       |-- validators/
|       |-- utils/
|       |-- app.js
|       |-- server.js
|
|-- .gitignore
|-- README.md
```

Struktur ini dapat disesuaikan dengan kebutuhan dan kompleksitas project.

---

# 12. DEVELOPMENT ROADMAP

Pengembangan dilakukan melalui beberapa fase.

| Fase | Aktivitas | Output |
|---|---|---|
| Phase 1 | Requirement Engineering | Dokumen kebutuhan sistem |
| Phase 2 | System Analysis | Use Case dan User Flow |
| Phase 3 | System Design | ERD, API Design, Architecture, Wireframe |
| Phase 4 | Development Planning | Struktur folder dan pembagian tugas |
| Phase 5 | Environment Setup | Project React, Express, dan database |
| Phase 6 | Backend Development | REST API dan CRUD |
| Phase 7 | Frontend Development | Public Website dan Admin Dashboard |
| Phase 8 | Integration | Frontend dan backend terhubung |
| Phase 9 | Testing | Test report |
| Phase 10 | Deployment | Website online |
| Phase 11 | Maintenance | Perbaikan dan pengembangan lanjutan |

## 12.1 Urutan Implementasi

1. Membuat repository GitHub.
2. Setup project React.
3. Setup project Express.
4. Setup database.
5. Membuat database schema dan migration.
6. Mengembangkan autentikasi admin.
7. Mengembangkan API CRUD.
8. Menguji API menggunakan Postman.
9. Membuat komponen dan layout React.
10. Mengembangkan halaman public.
11. Mengembangkan halaman admin.
12. Mengintegrasikan frontend dengan backend.
13. Melakukan testing.
14. Melakukan deployment.

---

# 13. TESTING PLAN

Pengujian dilakukan untuk memastikan seluruh fitur berjalan sesuai kebutuhan.

| Jenis Testing | Fokus | Contoh |
|---|---|---|
| Unit Testing | Menguji fungsi tertentu | Validasi input |
| Integration Testing | Menguji integrasi antarbagian | Controller dan database |
| API Testing | Menguji endpoint | GET, POST, PUT, DELETE |
| Functional Testing | Menguji fungsi aplikasi | CRUD berjalan |
| UI Testing | Menguji tampilan | Form dan navigasi |
| Security Testing | Menguji keamanan | Proteksi endpoint admin |
| Responsive Testing | Menguji berbagai ukuran layar | Desktop dan mobile |

## 13.1 Skenario Pengujian Minimum

- Visitor dapat mengakses halaman publik.
- Informasi Fokus Expo tampil dengan benar.
- Daftar universitas tampil sesuai database.
- Detail universitas dapat dibuka.
- Rundown tampil berdasarkan waktu.
- Lokasi Google Maps dapat dibuka.
- Merchandise menampilkan informasi yang benar.
- Link pemesanan merchandise berfungsi.
- Admin dapat login menggunakan kredensial valid.
- Admin dapat melakukan CRUD.
- Visitor tidak dapat mengakses endpoint admin.
- Backend menolak input yang tidak valid.
- Website menampilkan pesan error ketika API gagal.

---

# 14. DEPLOYMENT PLAN

Komponen deployment yang direncanakan:

| Komponen | Alternatif |
|---|---|
| Frontend | Vercel / Netlify |
| Backend | Render / Railway / VPS |
| Database | Managed MySQL / PostgreSQL |
| Image Storage | Cloudinary |
| Domain | Domain resmi Fokus Expo 2027 |

## 14.1 Deployment Checklist

- [ ] Environment variable production disiapkan.
- [ ] Database production dibuat.
- [ ] Migration dijalankan.
- [ ] Akun admin awal dibuat dengan aman.
- [ ] CORS dikonfigurasi.
- [ ] HTTPS diaktifkan.
- [ ] Image upload berfungsi.
- [ ] Endpoint admin terlindungi.
- [ ] Database backup direncanakan.
- [ ] Website diuji setelah deployment.

---

# 15. PRIORITAS FITUR

## 15.1 Minimum Viable Product (MVP)

Fitur yang menjadi prioritas utama:

1. General Information.
2. Ticket Statistics.
3. University Information.
4. Event Rundown.
5. Event Location.
6. Event Layout.
7. Sponsors.
8. Merchandise.
9. Admin Authentication.
10. Admin CRUD.

## 15.2 Future Development

Fitur yang dapat dikembangkan setelah MVP:

1. Find Your Major.
2. Dashboard Analytics.
3. Integrasi statistik tiket otomatis.
4. Search dan Filter lanjutan.
5. Multiple Admin Roles.
6. Scheduled Content Publishing.

---

# 16. RISK MANAGEMENT

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Konten dari panitia terlambat | Informasi website tidak lengkap | Menentukan PIC dan deadline |
| Perubahan informasi acara | Informasi publik tidak akurat | Menyediakan dashboard pengelolaan |
| Data tiket tidak sinkron | Statistik tidak akurat | Menentukan sumber data |
| Gambar berukuran besar | Website lambat | Optimasi gambar |
| Akses admin tidak aman | Data dapat diubah pihak lain | Hash password dan middleware |
| Integrasi frontend-backend terlambat | Pengembangan terhambat | Menentukan API contract sejak awal |
| Fitur opsional terlalu kompleks | MVP terlambat selesai | Mengutamakan fitur inti |

---

# 17. PLANNING CHECKLIST

## Requirement Engineering
- [ ] Menentukan tujuan dan ruang lingkup sistem.
- [ ] Menentukan aktor sistem.
- [ ] Menyusun kebutuhan fungsional.
- [ ] Menyusun kebutuhan nonfungsional.
- [ ] Menentukan prioritas fitur.

## System Analysis
- [ ] Membuat Use Case Diagram.
- [ ] Membuat Visitor Flow.
- [ ] Membuat Admin Flow.
- [ ] Menentukan business rules.

## System Design
- [ ] Menentukan arsitektur sistem.
- [ ] Membuat ERD.
- [ ] Menentukan atribut dan tipe data.
- [ ] Membuat API Specification.
- [ ] Membuat Wireframe.
- [ ] Membuat Prototype UI/UX.

## Development Planning
- [ ] Menentukan struktur folder.
- [ ] Menentukan standar penulisan kode.
- [ ] Menentukan pembagian tugas.
- [ ] Menentukan timeline.
- [ ] Menentukan strategi Git dan Branch.

## Implementation Preparation
- [ ] Membuat repository GitHub.
- [ ] Setup React.
- [ ] Setup Express.
- [ ] Setup database.
- [ ] Menyiapkan environment variable.
- [ ] Menyepakati API contract.

---

# 18. KEPUTUSAN YANG PERLU DIKONFIRMASI

Sebelum masuk tahap implementasi, terdapat beberapa hal yang perlu disepakati oleh tim:

1. **Database:** MySQL atau PostgreSQL?
2. **ORM:** Prisma atau SQL langsung?
3. **Authentication:** JWT atau session/cookie?
4. **Admin:** Apakah hanya satu jenis admin atau memiliki beberapa role?
5. **Ticket Statistics:** Apakah data tiket diperbarui manual atau otomatis?
6. **Merchandise:** Apakah harga ditampilkan dan apakah setiap produk memiliki Google Form berbeda?
7. **Event Layout:** Apakah hanya satu gambar denah atau beberapa denah berdasarkan area?
8. **Rundown:** Apakah Fokus Expo berlangsung satu hari atau beberapa hari?
9. **University Information:** Informasi apa saja yang wajib ditampilkan?
10. **Find Your Major:** Apakah fitur ini masuk target MVP atau ditunda?

---

# 19. PENUTUP

Dokumen ini menjadi acuan awal perencanaan dan pengembangan Website Fokus Expo 2027 menggunakan React.js dan Express.js.

Pengembangan dilakukan secara bertahap, dimulai dari requirement engineering, system analysis, system design, implementation, testing, hingga deployment.

Seluruh perubahan kebutuhan selama pengembangan perlu dicatat dan disepakati oleh tim agar implementasi frontend, backend, dan database tetap konsisten.

**Prinsip utama pengembangan:** prioritaskan fitur inti terlebih dahulu, pastikan sistem informasi dan pengelolaan konten berjalan dengan baik, kemudian lanjutkan ke fitur tambahan seperti Find Your Major.