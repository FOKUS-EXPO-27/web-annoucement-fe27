import type { University } from "../types/fe27";

export const universities: University[] = [
  
    
    {
        id: 1,
        name: "Universitas Negeri Surabaya",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Surabaya, Jawa Timur",
        logo: "/images/universities/unesa.webp",
        booth: 4,
        description:
            "Universitas Negeri Surabaya (UNESA) merupakan perguruan tinggi negeri yang menyelenggarakan pendidikan di berbagai bidang, mulai dari teknologi, kesehatan, ekonomi, pendidikan, hingga seni dan sosial.",

        majors: [
            // ==========================================
            // TECH - Technology & Computing
            // ==========================================
            "Kecerdasan Artifisial",
            "Pendidikan Teknik Bangunan",
            "Pendidikan Teknik Elektro",
            "Pendidikan Teknik Mesin",
            "Pendidikan Teknologi Informasi",
            "Pendidikan Vokasional Teknologi Otomotif",
            "Perencanaan Wilayah dan Kota",
            "Sains Data",
            "Sistem Informasi",
            "Teknik Elektro",
            "Teknik Informatika",
            "Teknik Mesin",
            "Teknik Metalurgi",
            "Teknik Pertambangan",
            "Teknik Sipil",
            "Informatika (PSDKU Magetan)",

            // ==========================================
            // HEALTH - Medical & Health
            // ==========================================
            "Fisioterapi",
            "Gizi",
            "Ilmu Keolahragaan",
            "Kebidanan",
            "Kedokteran",
            "Kedokteran Gigi",
            "Keperawatan",
            "Manajemen Olahraga",
            "Masase",
            "Pendidikan Jasmani, Kesehatan, dan Rekreasi",
            "Pendidikan Kepelatihan Olahraga",

            // ==========================================
            // BIZ - Business & Economics
            // ==========================================
            "Akuntansi",
            "Agribisnis Digital",
            "Bisnis Digital",
            "Ekonomi",
            "Ekonomi Islam",
            "Manajemen",
            "Pendidikan Administrasi Perkantoran",
            "Pendidikan Akuntansi",
            "Pendidikan Bisnis",
            "Pendidikan Ekonomi",
            "Pariwisata",

            // ==========================================
            // SOC - Social Sciences
            // ==========================================
            "Bimbingan dan Konseling",
            "Hubungan Internasional",
            "Ilmu Administrasi Negara",
            "Ilmu Hukum",
            "Ilmu Komunikasi",
            "Ilmu Politik",
            "Manajemen Pendidikan",
            "Pendidikan Bahasa dan Sastra Indonesia",
            "Pendidikan Bahasa dan Sastra Jawa",
            "Pendidikan Bahasa Inggris",
            "Pendidikan Bahasa Jepang",
            "Pendidikan Bahasa Jerman",
            "Pendidikan Bahasa Mandarin",
            "Pendidikan Geografi",
            "Pendidikan Guru Pendidikan Anak Usia Dini",
            "Pendidikan Guru Sekolah Dasar",
            "Pendidikan IPS",
            "Pendidikan Luar Biasa",
            "Pendidikan Luar Sekolah",
            "Pendidikan Pancasila dan Kewarganegaraan",
            "Pendidikan Sejarah",
            "Psikologi",
            "Sains Informasi Geografi",
            "Sastra Indonesia",
            "Sastra Inggris",
            "Sastra Jerman",
            "Sosiologi",
            "Teknologi Pendidikan",
            "Pendidikan Bahasa dan Sastra Indonesia (PSDKU Magetan)",
            "Pendidikan Guru Pendidikan Anak Usia Dini (PSDKU Magetan)",
            "Pendidikan Guru Sekolah Dasar (PSDKU Magetan)",

            // ==========================================
            // ART - Arts & Design
            // ==========================================
            "Desain Komunikasi Visual",
            "Film dan Animasi",
            "Musik",
            "Pendidikan Seni Drama, Tari, dan Musik",
            "Pendidikan Seni Rupa",
            "Pendidikan Seni Tari",
            "Pendidikan Tata Boga",
            "Pendidikan Tata Busana",
            "Pendidikan Tata Rias",
            "Seni Rupa Murni",

            // ==========================================
            // SCIENCE - Pure & Natural Sciences
            // ==========================================
            "Biologi",
            "Fisika",
            "Geofisika",
            "Kimia",
            "Matematika",
            "Pendidikan Biologi",
            "Pendidikan Fisika",
            "Pendidikan Ilmu Pengetahuan Alam",
            "Pendidikan Kimia",
            "Pendidikan Matematika",
            "Sains Aktuaria",
            "Akuakultur",
            "Biosains Hewan",
            "Bioteknologi",
            "Teknologi Pangan dan Hasil Pertanian"
        ],

        clusters: [
            "TECH",
            "HEALTH",
            "BIZ",
            "SOC",
            "ART",
            "SCIENCE"
        ],

        website: "https://www.unesa.ac.id"
    },
    
    {
        id: 2,
        name: "Universitas Udayana",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Badung, Bali",
        logo: "/images/universities/unud.webp",
        booth: 2,
        description:
            "Universitas Udayana merupakan perguruan tinggi negeri di Bali yang menyelenggarakan pendidikan dalam berbagai bidang, meliputi teknologi, kesehatan, ekonomi, ilmu sosial, seni, dan sains.",

        majors: [
            // ==========================================
            // TECH - Technology & Computing
            // ==========================================
            "Informatika",
            "Teknologi Informasi",
            "Teknik Elektro",
            "Teknik Industri",
            "Teknik Sipil",
            "Teknik Mesin",
            "Teknik Lingkungan",

            // ==========================================
            // HEALTH - Medical & Health
            // ==========================================
            "Kedokteran",
            "Kedokteran Gigi",
            "Pendidikan Dokter Hewan",
            "Keperawatan",
            "Kesehatan Masyarakat",
            "Fisioterapi",
            "Farmasi",
            "Fisiologi Olahraga",

            // ==========================================
            // BIZ - Business & Economics
            // ==========================================
            "Akuntansi",
            "Ekonomi",
            "Manajemen",
            "Agribisnis",
            "Pariwisata",
            "Industri Perjalanan Wisata",

            // ==========================================
            // SOC - Social Sciences
            // ==========================================
            "Antropologi Budaya",
            "Arkeologi",
            "Ilmu Sejarah",
            "Ilmu Hukum",
            "Administrasi Publik",
            "Hubungan Internasional",
            "Ilmu Komunikasi",
            "Ilmu Politik",
            "Sosiologi",
            "Psikologi",
            "Perpustakaan dan Sains Informasi",

            // ==========================================
            // ART - Arts & Design
            // ==========================================
            "Sastra Bali",
            "Sastra Indonesia",
            "Sastra Inggris",
            "Sastra Jawa Kuno",
            "Sastra Jepang",
            "Arsitektur",

            // ==========================================
            // SCIENCE - Pure & Natural Sciences
            // ==========================================
            "Biologi",
            "Fisika",
            "Kimia",
            "Matematika",
            "Agroekoteknologi",
            "Ilmu Kelautan",
            "Manajemen Sumber Daya Perairan",
            "Akuakultur",
            "Peternakan",
            "Teknologi Pangan",
            "Teknik Pertanian dan Biosistem",
            "Teknologi Industri Pertanian",

            // ==========================================
            // BELUM DIPETAKAN
            // ==========================================
            "Arsitektur Lanskap"
        ],

        clusters: [
            "TECH",
            "HEALTH",
            "BIZ",
            "SOC",
            "ART",
            "SCIENCE"
        ],

        website: "https://www.unud.ac.id"
    },
    {
        id: 3,
        name: "Universitas Padjadjaran",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Jatinangor, Sumedang, Jawa Barat",
        logo: "/images/universities/unpad.webp",
        booth: 3,
        description:
            "Universitas Padjadjaran merupakan perguruan tinggi negeri di Jawa Barat yang menyelenggarakan pendidikan dalam berbagai bidang, meliputi teknologi, kesehatan, ekonomi, ilmu sosial, seni, dan sains.",

        majors: [
            // ==========================================
            // TECH - Technology & Computing
            // ==========================================
            "Teknik Informatika",
            "Teknik Elektro",
            "Teknik Pertanian",
            "Teknik Geologi",

            // ==========================================
            // HEALTH - Medical & Health
            // ==========================================
            "Kedokteran",
            "Kedokteran Hewan",
            "Kedokteran Gigi",
            "Keperawatan",
            "Farmasi",

            // ==========================================
            // BIZ - Business & Economics
            // ==========================================
            "Akuntansi",
            "Manajemen",
            "Ekonomi Islam",
            "Bisnis Digital",
            "Ilmu Ekonomi",
            "Agribisnis",
            "Administrasi Bisnis",
            "Administrasi Bisnis Kampus Pangandaran",

            // ==========================================
            // SOC - Social Sciences
            // ==========================================
            "Hukum",
            "Administrasi Publik",
            "Hubungan Internasional",
            "Kesejahteraan Sosial",
            "Ilmu Pemerintahan",
            "Antropologi",
            "Sosiologi",
            "Ilmu Politik",
            "Psikologi",
            "Perpustakaan dan Sains Informasi",
            "Sejarah",
            "Ilmu Komunikasi",
            "Ilmu Komunikasi Kampus Pangandaran",
            "Hubungan Masyarakat",
            "Manajemen Komunikasi",
            "Jurnalistik",

            // ==========================================
            // ART - Arts & Design
            // ==========================================
            "Sastra Indonesia",
            "Sastra Sunda",
            "Sastra Inggris",
            "Sastra Perancis",
            "Sastra Jepang",
            "Sastra Rusia",
            "Sastra Jerman",
            "Sastra Arab",
            "Televisi dan Film",

            // ==========================================
            // SCIENCE - Pure & Natural Sciences
            // ==========================================
            "Matematika",
            "Kimia",
            "Fisika",
            "Biologi",
            "Statistika",
            "Geofisika",
            "Ilmu Aktuaria",
            "Agroteknologi",
            "Peternakan",
            "Peternakan Kampus Pangandaran",
            "Perikanan",
            "Ilmu Kelautan",
            "Perikanan Laut Tropis",
            "Teknologi Pangan",

            // ==========================================
            // BELUM DIPETAKAN
            // ==========================================
            "Rekayasa Kosmetik",
        ],

        clusters: [
            "TECH",
            "HEALTH",
            "BIZ",
            "SOC",
            "ART",
            "SCIENCE"
        ],

        website: "https://www.unpad.ac.id"
    },
    {
        id: 4,
        name: "Institut Teknologi Sepuluh Nopember",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Sukolilo, Surabaya, Jawa Timur",
        logo: "/images/universities/its.webp",
        booth: 4,
        description:
            "Institut Teknologi Sepuluh Nopember merupakan perguruan tinggi negeri di Surabaya yang berfokus pada pengembangan teknologi, rekayasa, sains, desain, bisnis, dan ilmu sosial.",

        majors: [
            // ==========================================
            // TECH - Technology & Computing
            // ==========================================
            "Teknik Mesin",
            "Rekayasa Keselamatan Proses",
            "Teknik Kimia",
            "Teknik Pangan",
            "Teknik Fisika",
            "Teknik Industri",
            "Teknik Material",
            "Teknik Sipil",
            "Teknik Lingkungan",
            "Teknik Geomatika",
            "Perencanaan Wilayah dan Kota",
            "Teknik Geofisika",
            "Teknik Pertambangan",
            "Teknik Perkapalan",
            "Teknik Sistem Perkapalan",
            "Teknik Kelautan",
            "Teknik Lepas Pantai",
            "Teknik Transportasi Laut",
            "Teknik Elektro",
            "Teknik Informatika",
            "Rekayasa Perangkat Lunak",
            "Rekayasa Kecerdasan Artifisial",
            "Sistem Informasi",
            "Inovasi Digital",
            "Teknik Komputer",
            "Teknologi Informasi",
            "Teknik Telekomunikasi",

            // ==========================================
            // HEALTH - Medical & Health
            // ==========================================
            "Teknik Biomedik",
            "Teknologi Kedokteran",
            "Kedokteran",

            // ==========================================
            // BIZ - Business & Economics
            // ==========================================
            "Manajemen Bisnis",
            "Bisnis Digital",

            // ==========================================
            // SOC - Social Sciences
            // ==========================================
            "Studi Pembangunan",
            "Sains Komunikasi",

            // ==========================================
            // ART - Arts & Design
            // ==========================================
            "Arsitektur",
            "Desain Produk",
            "Desain Interior",
            "Desain Komunikasi Visual",

            // ==========================================
            // SCIENCE - Pure & Natural Sciences
            // ==========================================
            "Fisika",
            "Matematika",
            "Statistika",
            "Sains Data",
            "Kimia",
            "Sains Analitik dan Instrumentasi Kimia",
            "Biologi",
            "Bioteknologi",
            "Sains Aktuaria",

            // ==========================================
            // BELUM DIPETAKAN
            // ==========================================
            // Belum ada prodi yang perlu dipisahkan.
        ],

        clusters: [
            "TECH",
            "HEALTH",
            "BIZ",
            "SOC",
            "ART",
            "SCIENCE"
        ],

        website: "https://www.its.ac.id"
    },
    {
        id: 5,
        name: "Universitas Airlangga",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Surabaya dan Banyuwangi, Jawa Timur",
        logo: "/images/universities/unair.webp",
        booth: 5,
        description:
            "Universitas Airlangga merupakan perguruan tinggi negeri di Jawa Timur yang menyelenggarakan pendidikan dalam berbagai bidang, meliputi kesehatan, teknologi, ekonomi, ilmu sosial, humaniora, dan sains.",

        majors: [
            // ==========================================
            // TECH - Technology & Computing
            // ==========================================
            "Sistem Informasi",
            "Teknik Lingkungan",
            "Teknik Biomedis",
            "Teknik Industri",
            "Teknik Elektro",
            "Rekayasa Nanoteknologi",
            "Teknik Robotika dan Kecerdasan Buatan",
            "Teknologi Sains Data",

            // ==========================================
            // HEALTH - Medical & Health
            // ==========================================
            "Kebidanan",
            "Kedokteran",
            "Kedokteran Gigi",
            "Farmasi",
            "Kedokteran Hewan",
            "Kesehatan Masyarakat",
            "Gizi",
            "Keperawatan",
            "Kedokteran Hewan (FIKKIA Banyuwangi)",
            "Kesehatan Masyarakat (FIKKIA Banyuwangi)",
            "Kedokteran (FIKKIA Banyuwangi)",

            // ==========================================
            // BIZ - Business & Economics
            // ==========================================
            "Akuntansi",
            "Manajemen",
            "Ilmu Ekonomi",
            "Ekonomi Islam",

            // ==========================================
            // SOC - Social Sciences
            // ==========================================
            "Ilmu Hukum",
            "Administrasi Publik",
            "Ilmu Hubungan Internasional",
            "Ilmu Politik",
            "Sosiologi",
            "Ilmu Komunikasi",
            "Ilmu Informasi dan Perpustakaan",
            "Antropologi",
            "Psikologi",

            // ==========================================
            // ART - Arts & Design
            // ==========================================
            "Bahasa dan Sastra Indonesia",
            "Bahasa dan Sastra Inggris",
            "Bahasa dan Sastra Jepang",
            "Ilmu Sejarah",

            // ==========================================
            // SCIENCE - Pure & Natural Sciences
            // ==========================================
            "Matematika",
            "Statistika",
            "Kimia",
            "Biologi",
            "Fisika",
            "Akuakultur",
            "Teknologi Hasil Perikanan",
            "Akuakultur (FIKKIA Banyuwangi)",

            // ==========================================
            // BELUM DIPETAKAN
            // ==========================================
            // Belum ada prodi yang perlu dipisahkan.
        ],

        clusters: [
            "TECH",
            "HEALTH",
            "BIZ",
            "SOC",
            "ART",
            "SCIENCE"
        ],

        website: "https://unair.ac.id"
    },
    {
        id: 6,
        name: "Universitas Islam Negeri Sunan Ampel Surabaya",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Surabaya, Jawa Timur",
        logo: "/images/universities/uinsa.webp",
        booth: 6,
        description:
            "Universitas Islam Negeri Sunan Ampel Surabaya merupakan perguruan tinggi negeri yang mengembangkan pendidikan dalam berbagai bidang, meliputi teknologi, kesehatan, ekonomi, ilmu sosial, humaniora, sains, dan keislaman.",

        majors: [
            // ==========================================
            // TECH - Technology & Computing
            // ==========================================
            "Sistem Informasi",
            "Teknik Sipil",
            "Teknik Lingkungan",

            // ==========================================
            // HEALTH - Medical & Health
            // ==========================================
            "Kedokteran",
            "Gizi",

            // ==========================================
            // BIZ - Business & Economics
            // ==========================================
            "Manajemen",
            "Akuntansi",
            "Ekonomi Syariah",
            "Ilmu Ekonomi",
            "Manajemen Zakat dan Wakaf",

            // ==========================================
            // SOC - Social Sciences
            // ==========================================
            "Ilmu Komunikasi",
            "Komunikasi dan Penyiaran Islam",
            "Pengembangan Masyarakat Islam",
            "Bimbingan dan Konseling Islam",
            "Manajemen Dakwah",
            "Ilmu Politik",
            "Hubungan Internasional",
            "Sosiologi",
            "Psikologi",
            "Ilmu Hukum",
            "Hukum Keluarga Islam",
            "Hukum Ekonomi Syariah",
            "Hukum Tata Negara",
            "Hukum Pidana Islam",
            "Perbandingan Madzhab",

            // ==========================================
            // ART - Arts & Design
            // ==========================================
            "Bahasa dan Sastra Arab",
            "Sastra Inggris",
            "Sastra Indonesia",
            "Sejarah Peradaban Islam",
            "Arsitektur",

            // ==========================================
            // SCIENCE - Pure & Natural Sciences
            // ==========================================
            "Matematika",
            "Pendidikan Matematika",
            "Pendidikan IPA",
            "Biologi",
            "Ilmu Kelautan",

            // ==========================================
            // BELUM DIPETAKAN
            // ==========================================
            "Studi Agama-Agama",
            "Aqidah dan Filsafat Islam",
            "Ilmu Hadis",
            "Ilmu Al-Qur'an dan Tafsir",
            "Pemikiran Politik Islam",
            "Tasawuf dan Psikoterapi",
            "Ilmu Falak",
            "Pendidikan Agama Islam",
            "Pendidikan Bahasa Arab",
            "Pendidikan Bahasa Inggris",
            "Manajemen Pendidikan Islam",
            "Pendidikan Guru Madrasah Ibtidaiyah",
            "Pendidikan Islam Anak Usia Dini",
        ],

        clusters: [
            "TECH",
            "HEALTH",
            "BIZ",
            "SOC",
            "ART",
            "SCIENCE"
        ],

        website: "https://uinsa.ac.id"
    },
    {
        id: 7,
        name: "Politeknik Elektronika Negeri Surabaya",
        category: "NEGERI",
        status: "OFFLINE",
        location: "",
        logo: "",
        booth: 7,
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 8,
        name: "Politeknik Perkapalan Negeri Surabaya",
        category: "NEGERI",
        status: "OFFLINE",
        location: "",
        logo: "",
        booth: 8,
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 9,
        name: "Universitas Brawijaya",
        category: "NEGERI",
        status: "OFFLINE",
        location: "",
        logo: "",
        booth: 9,
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 10,
        name: "Universitas Negeri Malang",
        category: "NEGERI",
        status: "OFFLINE",
        location: "",
        logo: "",
        booth: 10,
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 11,
        name: "Politeknik Negeri Malang",
        category: "NEGERI",
        status: "OFFLINE",
        location: "",
        logo: "",
        booth: 11,
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 12,
        name: "UIN Maulana Malik Ibrahim Malang",
        category: "NEGERI",
        status: "OFFLINE",
        location: "",
        logo: "",
        booth: 12,
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 13,
        name: "Universitas Trunojoyo Madura",
        category: "NEGERI",
        status: "OFFLINE",
        location: "",
        logo: "",
        booth: 13,
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 14,
        name: "Universitas Wiraraja",
        category: "SWASTA",
        status: "OFFLINE",
        location: "",
        logo: "",
        booth: 14,
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 15,
        name: "STKIP PGRI Sumenep",
        category: "SWASTA",
        status: "OFFLINE",
        location: "",
        logo: "",
        booth: 15,
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 16,
        name: "Poltekkes Kemenkes Surabaya",
        category: "NEGERI",
        status: "OFFLINE",
        location: "",
        logo: "",
        booth: 16,
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 17,
        name: "Universitas Muhammadiyah Malang",
        category: "SWASTA",
        status: "OFFLINE",
        location: "",
        logo: "",
        booth: 17,
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 18,
        name: "Institut Seni Indonesia Yogyakarta",
        category: "NEGERI",
        status: "OFFLINE",
        location: "",
        logo: "",
        booth: 18,
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 19,
        name: "RUDN University",
        category: "LUAR NEGERI",
        status: "ONLINE",
        location: "",
        logo: "",
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 20,
        name: "Universitas Nahdlatul Ulama Surabaya",
        category: "SWASTA",
        status: "OFFLINE",
        location: "",
        logo: "",
        booth: 20,
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 21,
        name: "Universitas Surabaya",
        category: "SWASTA",
        status: "OFFLINE",
        location: "",
        logo: "",
        booth: 21,
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 22,
        name: "Institut Pemerintahan Dalam Negeri",
        category: "KEDINASAN",
        status: "OFFLINE",
        location: "",
        logo: "",
        booth: 22,
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
        {
        id: 23,
        name: "IPB University",
        category: "NEGERI",
        status: "ONLINE",
        booth: 23,
        location: "",
        logo: "",
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 24,
        name: "Politeknik Kelautan dan Perikanan",
        category: "KEDINASAN",
        status: "ONLINE",
        booth: 24,
        location: "",
        logo: "",
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 25,
        name: "Institut Pertanian Bogor",
        category: "NEGERI",
        status: "ONLINE",
        booth: 25,
        location: "",
        logo: "",
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 26,
        name: "Universitas Indonesia",
        category: "NEGERI",
        status: "ONLINE",
        booth: 26,
        location: "",
        logo: "",
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 27,
        name: "Poltekkes Kemenkes Malang",
        category: "NEGERI",
        status: "ONLINE",
        booth: 27,
        location: "",
        logo: "",
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 28,
        name: "Lishui University",
        category: "LUAR NEGERI",
        status: "ONLINE",
        booth: 28,
        location: "",
        logo: "",
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 29,
        name: "Universitas Gadjah Mada",
        category: "NEGERI",
        status: "OFFLINE",
        booth: 29,
        location: "",
        logo: "",
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 30,
        name: "Universitas Pembangunan Nasional Veteran Jawa Timur",
        category: "NEGERI",
        status: "OFFLINE",
        booth: 30,
        location: "",
        logo: "",
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 31,
        name: "Universitas Jember",
        category: "NEGERI",
        status: "OFFLINE",
        booth: 31,
        location: "",
        logo: "",
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 32,
        name: "UIN Madura",
        category: "NEGERI",
        status: "OFFLINE",
        booth: 32,
        location: "",
        logo: "",
        description: "",
        majors: [],
        clusters: [],
        website: ""
    },
    {
        id: 33,
        name: "Universitas Negeri Yogyakarta",
        category: "NEGERI",
        status: "OFFLINE",
        booth: 33,
        location: "",
        logo: "",
        description: "",
        majors: [],
        clusters: [],
        website: ""
    }

];