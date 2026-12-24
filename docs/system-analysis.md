# 02. SYSTEM ANALYSIS
## Website Fokus Expo 2027

## 1. Introduction

System Analysis merupakan tahap untuk menganalisis kebutuhan sistem yang telah ditentukan pada tahap Requirement Engineering.

Pada tahap ini dilakukan identifikasi interaksi antara pengguna dengan sistem, proses bisnis, alur penggunaan, serta perilaku sistem berdasarkan kebutuhan yang telah disepakati.

Tujuan tahap ini adalah memperoleh gambaran yang lebih jelas mengenai bagaimana Website Fokus Expo 2027 bekerja dari sisi pengunjung maupun admin.

---

## 2. System Actors

Berdasarkan Requirement Engineering, sistem memiliki dua aktor utama.

### 2.1 Visitor

Visitor merupakan pengunjung yang menggunakan website untuk memperoleh informasi mengenai Fokus Expo 2027.

Interaksi visitor dengan sistem:

- Mengakses halaman utama.
- Melihat informasi umum.
- Melihat statistik tiket.
- Melihat denah dan lokasi acara.
- Melihat sponsor.
- Melihat universitas partisipan.
- Melihat detail universitas.
- Melihat rundown.
- Melihat merchandise.
- Mengakses tautan pemesanan.
- Menggunakan Find Your Major jika tersedia.

### 2.2 Admin

Admin merupakan pihak yang bertanggung jawab mengelola konten website.

Interaksi admin dengan sistem:

- Melakukan login.
- Mengakses dashboard.
- Mengelola informasi umum.
- Mengelola statistik tiket.
- Mengelola denah acara.
- Mengelola data sponsor.
- Mengelola universitas.
- Mengelola rundown.
- Mengelola merchandise.
- Mengelola data jurusan jika fitur opsional tersedia.
- Melakukan logout.

---

## 3. Use Case Identification

Use Case digunakan untuk mengidentifikasi fungsi yang dapat dilakukan oleh setiap aktor.

### 3.1 Visitor Use Cases

| ID | Use Case | Description |
|---|---|---|
| UC-V01 | View Homepage | Melihat halaman utama Fokus Expo 2027. |
| UC-V02 | View General Information | Melihat informasi umum acara. |
| UC-V03 | View Ticket Statistics | Melihat jumlah tiket terjual. |
| UC-V04 | View Event Layout | Melihat denah kegiatan hari-H. |
| UC-V05 | View Event Location | Melihat lokasi acara melalui Maps. |
| UC-V06 | View Sponsors | Melihat daftar sponsor. |
| UC-V07 | View Universities | Melihat daftar universitas partisipan. |
| UC-V08 | View University Detail | Melihat detail universitas tertentu. |
| UC-V09 | View Rundown | Melihat jadwal kegiatan hari-H. |
| UC-V10 | View Merchandise | Melihat informasi merchandise. |
| UC-V11 | Order Merchandise | Mengakses Google Form atau kontak admin. |
| UC-V12 | Find Your Major | Mencari informasi jurusan berdasarkan minat (opsional). |

### 3.2 Admin Use Cases

| ID | Use Case | Description |
|---|---|---|
| UC-A01 | Login | Admin melakukan autentikasi. |
| UC-A02 | Logout | Admin mengakhiri sesi. |
| UC-A03 | View Dashboard | Admin melihat ringkasan informasi website. |
| UC-A04 | Manage General Information | Admin mengelola informasi umum. |
| UC-A05 | Manage Ticket Statistics | Admin mengelola statistik tiket. |
| UC-A06 | Manage Event Layout | Admin mengelola denah acara. |
| UC-A07 | Manage Sponsors | Admin mengelola data sponsor. |
| UC-A08 | Manage Universities | Admin mengelola data universitas. |
| UC-A09 | Manage Rundown | Admin mengelola jadwal kegiatan. |
| UC-A10 | Manage Merchandise | Admin mengelola data merchandise. |
| UC-A11 | Manage Major Information | Admin mengelola data jurusan (opsional). |

---

## 4. Use Case Diagram

Use Case Diagram menggambarkan hubungan antara aktor dengan fungsi-fungsi yang tersedia dalam sistem.

```mermaid
flowchart LR
    Visitor([Visitor])
    Admin([Admin])

    subgraph System["Website Fokus Expo 2027"]
        UC1([View Homepage])
        UC2([View General Information])
        UC3([View Ticket Statistics])
        UC4([View Event Layout])
        UC5([View Event Location])
        UC6([View Sponsors])
        UC7([View Universities])
        UC8([View University Detail])
        UC9([View Rundown])
        UC10([View Merchandise])
        UC11([Order Merchandise])
        UC12([Find Your Major])

        UC13([Login])
        UC14([Logout])
        UC15([View Dashboard])
        UC16([Manage General Information])
        UC17([Manage Ticket Statistics])
        UC18([Manage Event Layout])
        UC19([Manage Sponsors])
        UC20([Manage Universities])
        UC21([Manage Rundown])
        UC22([Manage Merchandise])
        UC23([Manage Major Information])
    end

    Visitor --> UC1
    Visitor --> UC2
    Visitor --> UC3
    Visitor --> UC4
    Visitor --> UC5
    Visitor --> UC6
    Visitor --> UC7
    Visitor --> UC8
    Visitor --> UC9
    Visitor --> UC10
    Visitor --> UC11
    Visitor --> UC12

    Admin --> UC13
    Admin --> UC14
    Admin --> UC15
    Admin --> UC16
    Admin --> UC17
    Admin --> UC18
    Admin --> UC19
    Admin --> UC20
    Admin --> UC21
    Admin --> UC22
    Admin --> UC23
```

Catatan: Diagram di atas merupakan gambaran hubungan aktor dan use case secara konseptual. Pada tahap dokumentasi UML final, diagram dapat dibuat menggunakan notasi UML Use Case Diagram yang lebih formal.

---

## 5. Use Case Description

Bagian ini menjelaskan beberapa interaksi utama secara lebih detail.

### UC-V01 — View Homepage

| Elemen | Deskripsi |
|---|---|
| Actor | Visitor |
| Goal | Melihat halaman utama website |
| Preconditions | Website dapat diakses |
| Main Flow | Visitor membuka website, sistem mengambil informasi yang diperlukan, kemudian menampilkan halaman utama |
| Alternative Flow | Jika data gagal dimuat, sistem menampilkan pesan error |
| Postconditions | Visitor berhasil melihat halaman utama |

### UC-V07 — View Universities

| Elemen | Deskripsi |
|---|---|
| Actor | Visitor |
| Goal | Melihat daftar universitas partisipan |
| Preconditions | Data universitas tersedia |
| Main Flow | Visitor membuka halaman universitas, sistem mengambil daftar universitas, lalu menampilkan data |
| Alternative Flow | Jika belum ada data, sistem menampilkan informasi bahwa data belum tersedia |
| Postconditions | Daftar universitas ditampilkan |

### UC-V08 — View University Detail

| Elemen | Deskripsi |
|---|---|
| Actor | Visitor |
| Goal | Melihat detail universitas |
| Preconditions | Visitor berada pada halaman daftar universitas |
| Main Flow | Visitor memilih salah satu universitas, sistem mengambil data berdasarkan ID, kemudian menampilkan detail |
| Alternative Flow | Jika universitas tidak ditemukan, sistem menampilkan halaman not found |
| Postconditions | Detail universitas berhasil ditampilkan |

### UC-V09 — View Rundown

| Elemen | Deskripsi |
|---|---|
| Actor | Visitor |
| Goal | Melihat jadwal kegiatan |
| Preconditions | Data rundown tersedia |
| Main Flow | Visitor membuka halaman rundown, sistem mengambil jadwal, kemudian menampilkannya berdasarkan waktu |
| Alternative Flow | Jika rundown belum tersedia, sistem menampilkan informasi bahwa jadwal belum dipublikasikan |
| Postconditions | Visitor memperoleh informasi jadwal kegiatan |

### UC-V11 — Order Merchandise

| Elemen | Deskripsi |
|---|---|
| Actor | Visitor |
| Goal | Melakukan pemesanan merchandise |
| Preconditions | Informasi merchandise dan tautan pemesanan tersedia |
| Main Flow | Visitor membuka halaman merchandise, memilih produk, kemudian menekan tautan pemesanan |
| Alternative Flow | Jika tautan tidak tersedia, sistem menampilkan informasi kontak admin |
| Postconditions | Visitor diarahkan ke media pemesanan eksternal |

### UC-A01 — Admin Login

| Elemen | Deskripsi |
|---|---|
| Actor | Admin |
| Goal | Mendapatkan akses ke Admin Dashboard |
| Preconditions | Admin memiliki akun terdaftar |
| Main Flow | Admin memasukkan username dan password, backend memvalidasi kredensial, kemudian memberikan akses jika valid |
| Alternative Flow | Jika kredensial salah, sistem menampilkan pesan kesalahan |
| Postconditions | Admin berhasil masuk ke dashboard |

### UC-A08 — Manage Universities

| Elemen | Deskripsi |
|---|---|
| Actor | Admin |
| Goal | Mengelola data universitas |
| Preconditions | Admin sudah login |
| Main Flow | Admin membuka modul universitas, sistem menampilkan data, admin memilih operasi CRUD, backend memvalidasi dan menyimpan perubahan |
| Alternative Flow | Jika input tidak valid, sistem menampilkan pesan validasi |
| Postconditions | Data universitas berhasil dikelola |

### UC-A09 — Manage Rundown

| Elemen | Deskripsi |
|---|---|
| Actor | Admin |
| Goal | Mengelola jadwal kegiatan |
| Preconditions | Admin sudah login |
| Main Flow | Admin membuka modul rundown, sistem menampilkan data, admin melakukan operasi CRUD, backend memvalidasi dan menyimpan perubahan |
| Alternative Flow | Jika waktu atau data kegiatan tidak valid, sistem menolak perubahan |
| Postconditions | Data rundown diperbarui |

---

## 6. Visitor User Flow

Visitor User Flow menggambarkan alur pengunjung dalam menggunakan Public Website.

### 6.1 Main Visitor Flow

```mermaid
flowchart TD
    A([Start]) --> B[Open Website]
    B --> C[Homepage]
    C --> D{Choose Information}

    D --> E[General Information]
    D --> F[University Information]
    D --> G[Event Rundown]
    D --> H[Merchandise]
    D --> I[Event Location]
    D --> J[Event Layout]
    D --> K[Sponsors]
    D --> L[Find Your Major]

    F --> M[Select University]
    M --> N[View University Detail]

    H --> O[Select Merchandise]
    O --> P[Open Google Form / Contact Admin]

    E --> Q([End])
    N --> Q
    G --> Q
    P --> Q
    I --> Q
    J --> Q
    K --> Q
    L --> Q
```

### 6.2 Penjelasan

1. Visitor membuka website.
2. Sistem menampilkan homepage.
3. Visitor memilih informasi yang dibutuhkan.
4. Sistem mengambil data melalui API.
5. Sistem menampilkan informasi sesuai pilihan visitor.
6. Visitor dapat berpindah ke halaman informasi lainnya.

---

## 7. Admin User Flow

Admin User Flow menggambarkan proses admin dalam mengelola informasi website.

### 7.1 Admin Authentication Flow

```mermaid
flowchart TD
    A([Start]) --> B[Open Admin Login]
    B --> C[Enter Username and Password]
    C --> D[Submit Login]
    D --> E{Credentials Valid?}

    E -->|No| F[Show Error Message]
    F --> C

    E -->|Yes| G[Open Admin Dashboard]
    G --> H[Select Management Module]
    H --> I[Manage Website Content]
    I --> J[Logout]
    J --> K([End])
```

### 7.2 Admin CRUD Flow

```mermaid
flowchart TD
    A([Start]) --> B[Open Management Module]
    B --> C[Display Data]
    C --> D{Choose Operation}

    D -->|Create| E[Fill New Data Form]
    D -->|Read| F[View Data Detail]
    D -->|Update| G[Edit Existing Data]
    D -->|Delete| H[Confirm Deletion]

    E --> I[Validate Data]
    G --> I

    I --> J{Data Valid?}
    J -->|No| K[Show Validation Error]
    K --> E

    J -->|Yes| L[Save Changes to Database]
    H --> L

    F --> M[Return to Data List]
    L --> N[Show Success Message]
    N --> M
    M --> O([End])
```

---

## 8. Business Process Analysis

Bagian ini menjelaskan proses bisnis utama dalam sistem.

### 8.1 Public Information Management

1. Admin melakukan login.
2. Admin membuka modul informasi.
3. Admin menambahkan atau memperbarui informasi.
4. Backend melakukan validasi.
5. Data disimpan ke database.
6. Informasi yang telah dipublikasikan dapat diakses visitor.

### 8.2 University Management

1. Admin membuka modul universitas.
2. Sistem menampilkan daftar universitas.
3. Admin dapat menambahkan universitas baru.
4. Admin dapat memperbarui informasi universitas.
5. Admin dapat menghapus data universitas.
6. Visitor dapat melihat universitas yang telah dipublikasikan.

### 8.3 Rundown Management

1. Admin membuka modul rundown.
2. Admin menambahkan informasi kegiatan.
3. Admin mengisi nama kegiatan, tanggal, waktu, lokasi, dan deskripsi.
4. Sistem memvalidasi data kegiatan.
5. Data disimpan ke database.
6. Visitor dapat melihat jadwal kegiatan yang telah dipublikasikan.

### 8.4 Merchandise Management

1. Admin membuka modul merchandise.
2. Admin menambahkan informasi merchandise.
3. Admin mengunggah gambar dan mengisi deskripsi.
4. Admin memasukkan harga dan tautan pemesanan jika tersedia.
5. Sistem menyimpan data.
6. Visitor melihat informasi merchandise.
7. Visitor diarahkan ke Google Form atau kontak admin untuk pemesanan.

---

## 9. System Behavior Analysis

Bagian ini menjelaskan bagaimana sistem harus merespons kondisi tertentu.

| Kondisi | Expected System Behavior |
|---|---|
| Data berhasil dimuat | Sistem menampilkan data |
| Data tidak tersedia | Sistem menampilkan empty state |
| API gagal diakses | Sistem menampilkan pesan error |
| Admin memasukkan kredensial salah | Sistem menolak login |
| Visitor mengakses endpoint admin | Sistem menolak akses |
| Admin mengirim data tidak valid | Sistem menampilkan pesan validasi |
| Data berhasil ditambahkan | Sistem menampilkan notifikasi sukses |
| Data berhasil diperbarui | Sistem menampilkan informasi terbaru |
| Data berhasil dihapus | Sistem memperbarui daftar data |
| Halaman detail tidak ditemukan | Sistem menampilkan not found |

---

## 10. System Analysis Output

Hasil yang diharapkan dari tahap System Analysis:

- Identifikasi aktor.
- Identifikasi use case.
- Use Case Diagram.
- Use Case Description.
- Visitor User Flow.
- Admin User Flow.
- Business Process Analysis.
- System Behavior Analysis.

Hasil analisis ini akan digunakan sebagai dasar untuk menyusun System Design, yang mencakup arsitektur sistem, ERD, REST API Specification, dan UI/UX Design.