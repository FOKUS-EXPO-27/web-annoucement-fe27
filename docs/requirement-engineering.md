# 01. REQUIREMENT ENGINEERING
## Website Fokus Expo 2027

## 1. Project Overview

### 1.1 Project Description

Website Fokus Expo 2027 merupakan platform informasi digital yang dikembangkan untuk menyediakan informasi mengenai kegiatan Fokus Expo 2027.

Website ini berfungsi sebagai pusat informasi bagi pengunjung untuk mengetahui berbagai hal terkait penyelenggaraan acara, mulai dari informasi umum, universitas partisipan, rundown kegiatan, lokasi dan denah acara, sponsor, hingga merchandise.

Selain menyediakan informasi kepada pengunjung, website ini juga menyediakan Admin Dashboard yang memungkinkan panitia mengelola seluruh konten website melalui operasi CRUD (Create, Read, Update, Delete).

Website dikembangkan menggunakan React.js sebagai frontend dan Node.js dengan Express.js sebagai backend.

### 1.2 Project Objectives

Tujuan pengembangan Website Fokus Expo 2027 adalah:

1. Menyediakan pusat informasi digital mengenai Fokus Expo 2027.
2. Memudahkan pengunjung memperoleh informasi terkait acara.
3. Menyediakan informasi universitas yang berpartisipasi dalam Fokus Expo 2027.
4. Menampilkan rundown, lokasi, dan denah kegiatan hari-H.
5. Menyediakan informasi merchandise beserta mekanisme pemesanannya.
6. Memudahkan panitia dalam mengelola dan memperbarui informasi website.
7. Menyediakan website yang responsif dan mudah diakses melalui berbagai perangkat.

### 1.3 Project Scope

Pengembangan website dibagi menjadi dua bagian utama:

**A. Public Website**

Halaman yang dapat diakses oleh pengunjung tanpa perlu melakukan login.

Fitur yang disediakan:

- Informasi umum Fokus Expo 2027.
- Informasi total tiket terjual.
- Informasi denah kegiatan hari-H.
- Informasi lokasi acara melalui Maps.
- Informasi sponsor.
- Informasi universitas partisipan.
- Informasi rundown hari-H.
- Informasi merchandise.
- Find Your Major (opsional).

**B. Admin Dashboard**

Halaman khusus panitia yang digunakan untuk mengelola informasi website.

Fitur yang disediakan:

- Admin authentication.
- Dashboard.
- CRUD informasi umum.
- CRUD data universitas.
- CRUD rundown.
- CRUD merchandise.
- CRUD sponsor.
- Pengelolaan denah acara.
- Pengelolaan statistik tiket.
- Pengelolaan data jurusan (opsional).

### 1.4 Project Limitations

Batasan sistem pada pengembangan awal:

1. Website berfokus pada penyediaan informasi, bukan platform transaksi elektronik.
2. Pemesanan merchandise dilakukan melalui Google Form atau kontak admin.
3. Website tidak memproses pembayaran merchandise secara langsung.
4. Pengelolaan konten dilakukan melalui Admin Dashboard.
5. Find Your Major merupakan fitur opsional yang dapat dikembangkan setelah fitur utama selesai.
6. Pengelolaan jumlah tiket terjual bergantung pada sumber data yang disepakati oleh panitia.

---

## 2. Stakeholder Identification

Stakeholder merupakan pihak yang memiliki kepentingan terhadap pengembangan dan penggunaan Website Fokus Expo 2027.

| Stakeholder | Peran | Kepentingan |
|---|---|---|
| Panitia Fokus Expo | Pengelola acara dan informasi | Memastikan informasi acara tersampaikan dengan baik |
| Admin Website | Pengelola konten website | Memperbarui dan mengelola informasi |
| Visitor | Pengunjung website | Mendapatkan informasi mengenai Fokus Expo |
| Tim Developer | Pengembang sistem | Merancang, membangun, dan memelihara website |

---

## 3. User Identification

Sistem memiliki dua jenis pengguna utama.

### 3.1 Visitor

Visitor merupakan pengguna yang mengakses website untuk memperoleh informasi mengenai Fokus Expo 2027.

Hak akses:

- Melihat informasi umum.
- Melihat statistik tiket.
- Melihat denah dan lokasi acara.
- Melihat daftar sponsor.
- Melihat informasi universitas.
- Melihat rundown.
- Melihat merchandise.
- Mengakses tautan pemesanan merchandise.
- Menggunakan Find Your Major jika tersedia.

Visitor tidak memerlukan akun untuk mengakses informasi publik.

### 3.2 Admin

Admin merupakan pengguna yang memiliki akses untuk mengelola konten website.

Hak akses:

- Melakukan login dan logout.
- Melihat dashboard.
- Menambahkan informasi baru.
- Melihat data yang tersimpan.
- Memperbarui informasi.
- Menghapus informasi.
- Mengelola seluruh modul konten sesuai kewenangannya.

Admin harus melakukan autentikasi sebelum mengakses fitur pengelolaan website.

---

## 4. Functional Requirements

Functional Requirements menjelaskan fungsi dan kemampuan yang harus dimiliki oleh sistem.

### 4.1 Public Website Requirements

| ID | Functional Requirement | Description | Priority |
|---|---|---|---|
| FR-PUB-01 | General Information | Sistem dapat menampilkan informasi umum Fokus Expo 2027. | High |
| FR-PUB-02 | Ticket Statistics | Sistem dapat menampilkan jumlah tiket yang telah terjual. | High |
| FR-PUB-03 | Event Layout | Sistem dapat menampilkan denah kegiatan hari-H. | High |
| FR-PUB-04 | Event Location | Sistem dapat menampilkan lokasi acara melalui Maps. | High |
| FR-PUB-05 | Sponsor Information | Sistem dapat menampilkan informasi sponsor. | Medium |
| FR-PUB-06 | University List | Sistem dapat menampilkan daftar universitas partisipan. | High |
| FR-PUB-07 | University Detail | Sistem dapat menampilkan informasi detail universitas yang dipilih. | High |
| FR-PUB-08 | Event Rundown | Sistem dapat menampilkan jadwal kegiatan hari-H. | High |
| FR-PUB-09 | Merchandise Information | Sistem dapat menampilkan informasi dan deskripsi merchandise. | Medium |
| FR-PUB-10 | Merchandise Ordering | Sistem dapat mengarahkan pengunjung ke Google Form atau kontak admin untuk pemesanan merchandise. | Medium |
| FR-PUB-11 | Find Your Major | Sistem dapat membantu pengunjung menemukan jurusan berdasarkan minat atau kriteria tertentu. | Low / Optional |

### 4.2 Admin Dashboard Requirements

| ID | Functional Requirement | Description | Priority |
|---|---|---|---|
| FR-ADM-01 | Admin Login | Admin dapat melakukan login menggunakan akun yang terdaftar. | High |
| FR-ADM-02 | Admin Logout | Admin dapat mengakhiri sesi autentikasi. | High |
| FR-ADM-03 | Dashboard | Sistem dapat menampilkan ringkasan informasi dan data website kepada admin. | Medium |
| FR-ADM-04 | Manage General Information | Admin dapat menambahkan, melihat, memperbarui, dan menghapus informasi umum Fokus Expo. | High |
| FR-ADM-05 | Manage Ticket Statistics | Admin dapat memperbarui jumlah tiket yang telah terjual. | High |
| FR-ADM-06 | Manage Event Layout | Admin dapat mengelola denah kegiatan hari-H. | High |
| FR-ADM-07 | Manage Sponsors | Admin dapat melakukan CRUD data sponsor. | Medium |
| FR-ADM-08 | Manage Universities | Admin dapat melakukan CRUD data universitas partisipan. | High |
| FR-ADM-09 | Manage Rundown | Admin dapat melakukan CRUD jadwal kegiatan. | High |
| FR-ADM-10 | Manage Merchandise | Admin dapat melakukan CRUD informasi merchandise. | Medium |
| FR-ADM-11 | Manage Major Information | Admin dapat mengelola data jurusan jika Find Your Major diimplementasikan. | Low / Optional |

---

## 5. Non-Functional Requirements

Non-Functional Requirements menjelaskan standar kualitas dan batasan operasional sistem.

| ID | Requirement | Description |
|---|---|---|
| NFR-01 | Responsive Design | Website dapat digunakan melalui desktop, tablet, dan smartphone. |
| NFR-02 | Performance | Website harus memiliki waktu respons yang efisien. |
| NFR-03 | Security | Sistem harus melindungi akses admin dan menyimpan password dalam bentuk hash. |
| NFR-04 | Maintainability | Kode program harus modular dan mudah dipelihara. |
| NFR-05 | Usability | Website harus memiliki navigasi yang mudah dipahami. |
| NFR-06 | Availability | Website harus dapat diakses selama periode penyelenggaraan Fokus Expo. |
| NFR-07 | Data Integrity | Data yang disimpan harus konsisten dan tervalidasi. |
| NFR-08 | Compatibility | Website harus mendukung browser modern. |
| NFR-09 | Reliability | Sistem harus menangani kesalahan request dan kegagalan layanan dengan baik. |

---

## 6. Business Rules

Business Rules merupakan aturan yang harus dipatuhi oleh sistem.

| ID | Business Rule |
|---|---|
| BR-01 | Visitor dapat mengakses halaman publik tanpa melakukan login. |
| BR-02 | Hanya admin yang terautentikasi dan memiliki kewenangan yang dapat mengelola konten website. |
| BR-03 | Setiap data yang ditambahkan harus memenuhi validasi yang ditentukan. |
| BR-04 | Informasi universitas yang ditampilkan harus berasal dari data yang telah dimasukkan oleh admin. |
| BR-05 | Rundown harus menampilkan informasi waktu kegiatan secara jelas. |
| BR-06 | Informasi merchandise harus memiliki deskripsi yang dapat dipahami pengunjung. |
| BR-07 | Pemesanan merchandise dilakukan melalui tautan eksternal atau kontak admin. |
| BR-08 | Statistik tiket yang ditampilkan harus berdasarkan data yang diperbarui oleh sumber yang telah disepakati. |
| BR-09 | Konten yang belum dipublikasikan tidak boleh ditampilkan pada public website. |
| BR-10 | Data yang dihapus oleh admin tidak lagi ditampilkan pada halaman publik. |

---

## 7. Feature Prioritization

Fitur dikelompokkan berdasarkan prioritas implementasi.

### 7.1 Must Have

Fitur utama yang harus tersedia pada versi awal website:

- General Information.
- Ticket Statistics.
- University Information.
- Event Rundown.
- Event Layout.
- Event Location.
- Admin Authentication.
- Admin CRUD.

### 7.2 Should Have

Fitur yang penting untuk melengkapi pengalaman pengunjung:

- Sponsor Information.
- Merchandise Information.
- Merchandise Ordering.

### 7.3 Could Have

Fitur tambahan yang dapat dikembangkan setelah fitur utama:

- Find Your Major.
- Dashboard Analytics.
- Advanced Search and Filtering.
- Multiple Admin Roles.

---

## 8. Requirement Validation

Sebelum masuk ke tahap System Design, kebutuhan sistem harus diverifikasi bersama stakeholder dan tim pengembang.

Hal yang perlu dipastikan:

1. Apakah seluruh fitur public website sudah sesuai kebutuhan acara?
2. Apakah seluruh modul CRUD admin sudah teridentifikasi?
3. Apakah informasi yang ditampilkan untuk setiap universitas sudah ditentukan?
4. Apakah sumber data tiket terjual sudah jelas?
5. Apakah merchandise menggunakan satu Google Form atau beberapa tautan pemesanan?
6. Apakah denah acara berupa satu gambar atau beberapa gambar berdasarkan area?
7. Apakah rundown hanya berlaku untuk satu hari?
8. Apakah Find Your Major masuk dalam target rilis awal atau menjadi fitur tambahan?

---

## 9. Requirement Engineering Output

Hasil yang diharapkan dari tahap Requirement Engineering:

- Project Overview.
- Project Objectives.
- Project Scope.
- Stakeholder Identification.
- User Identification.
- Functional Requirements.
- Non-Functional Requirements.
- Business Rules.
- Feature Prioritization.
- Requirement Validation.

Dokumen ini menjadi dasar untuk melakukan System Analysis pada tahap berikutnya.