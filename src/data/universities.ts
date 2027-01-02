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
            // TECH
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

            // HEALTH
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

            // BIZ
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

            // SOC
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

            // ART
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

            // SCIENCE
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
            "Teknologi Pangan dan Hasil Pertanian",
        ],

        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "ART", "SCIENCE"],

        website: "https://www.unesa.ac.id"
    },
    
    {
        id: 2,
        name: "Universitas Udayana",
        category: "NEGERI",
        status: "ONLINE",
        location: "Badung, Bali",
        logo: "/images/universities/unud.webp",
        booth: 2,
        description:
            "Universitas Udayana merupakan perguruan tinggi negeri di Bali yang menyelenggarakan pendidikan dalam berbagai bidang, meliputi teknologi, kesehatan, ekonomi, ilmu sosial, seni, dan sains.",

        majors: [
            // TECH
            "Informatika",
            "Teknologi Informasi",
            "Teknik Elektro",
            "Teknik Industri",
            "Teknik Sipil",
            "Teknik Mesin",
            "Teknik Lingkungan",

            // HEALTH
            "Kedokteran",
            "Kedokteran Gigi",
            "Pendidikan Dokter Hewan",
            "Keperawatan",
            "Kesehatan Masyarakat",
            "Fisioterapi",
            "Farmasi",
            "Fisiologi Olahraga",

            // BIZ
            "Akuntansi",
            "Ekonomi",
            "Manajemen",
            "Agribisnis",
            "Pariwisata",
            "Industri Perjalanan Wisata",

            // SOC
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

            // ART
            "Sastra Bali",
            "Sastra Indonesia",
            "Sastra Inggris",
            "Sastra Jawa Kuno",
            "Sastra Jepang",
            "Arsitektur",
            "Arsitektur Lanskap",

            // SCIENCE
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
        ],

        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "ART", "SCIENCE"],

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
            // TECH
            "Teknik Informatika",
            "Teknik Elektro",
            "Teknik Pertanian",
            "Teknik Geologi",

            // HEALTH
            "Kedokteran",
            "Kedokteran Hewan",
            "Kedokteran Gigi",
            "Keperawatan",
            "Farmasi",

            // BIZ
            "Akuntansi",
            "Manajemen",
            "Ekonomi Islam",
            "Bisnis Digital",
            "Ilmu Ekonomi",
            "Agribisnis",
            "Administrasi Bisnis",
            "Administrasi Bisnis Kampus Pangandaran",

            // SOC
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

            // ART
            "Sastra Indonesia",
            "Sastra Sunda",
            "Sastra Inggris",
            "Sastra Perancis",
            "Sastra Jepang",
            "Sastra Rusia",
            "Sastra Jerman",
            "Sastra Arab",
            "Televisi dan Film",

            // SCIENCE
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
            "Rekayasa Kosmetik",
        ],

        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "ART", "SCIENCE"],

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
            // TECH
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

            // HEALTH
            "Teknik Biomedik",
            "Teknologi Kedokteran",
            "Kedokteran",

            // BIZ
            "Manajemen Bisnis",
            "Bisnis Digital",

            // SOC
            "Studi Pembangunan",
            "Sains Komunikasi",

            // ART
            "Arsitektur",
            "Desain Produk",
            "Desain Interior",
            "Desain Komunikasi Visual",

            // SCIENCE
            "Fisika",
            "Matematika",
            "Statistika",
            "Sains Data",
            "Kimia",
            "Sains Analitik dan Instrumentasi Kimia",
            "Biologi",
            "Bioteknologi",
            "Sains Aktuaria",
        ],

        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "ART", "SCIENCE"],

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
            // TECH
            "Sistem Informasi",
            "Teknik Lingkungan",
            "Teknik Biomedis",
            "Teknik Industri",
            "Teknik Elektro",
            "Rekayasa Nanoteknologi",
            "Teknik Robotika dan Kecerdasan Buatan",
            "Teknologi Sains Data",

            // HEALTH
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

            // BIZ
            "Akuntansi",
            "Manajemen",
            "Ilmu Ekonomi",
            "Ekonomi Islam",

            // SOC
            "Ilmu Hukum",
            "Administrasi Publik",
            "Ilmu Hubungan Internasional",
            "Ilmu Politik",
            "Sosiologi",
            "Ilmu Komunikasi",
            "Ilmu Informasi dan Perpustakaan",
            "Antropologi",
            "Psikologi",

            // ART
            "Bahasa dan Sastra Indonesia",
            "Bahasa dan Sastra Inggris",
            "Bahasa dan Sastra Jepang",
            "Ilmu Sejarah",

            // SCIENCE
            "Matematika",
            "Statistika",
            "Kimia",
            "Biologi",
            "Fisika",
            "Akuakultur",
            "Teknologi Hasil Perikanan",
            "Akuakultur (FIKKIA Banyuwangi)",
        ],

        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "ART", "SCIENCE"],

        website: "https://unair.ac.id"
    },
    {
        id: 6,
        name: "Universitas Islam Negeri Sunan Ampel Surabaya",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Surabaya, Jawa Timur",
        logo: "public/images/denah/UIN SUNAN AMPEL SURABAYA.png",
        booth: 6,
        description:
            "Universitas Islam Negeri Sunan Ampel Surabaya merupakan perguruan tinggi negeri yang mengembangkan pendidikan dalam berbagai bidang, meliputi teknologi, kesehatan, ekonomi, ilmu sosial, humaniora, sains, dan keislaman.",

        majors: [
            // TECH
            "Sistem Informasi",
            "Teknik Sipil",
            "Teknik Lingkungan",

            // HEALTH
            "Kedokteran",
            "Gizi",

            // BIZ
            "Manajemen",
            "Akuntansi",
            "Ekonomi Syariah",
            "Ilmu Ekonomi",
            "Manajemen Zakat dan Wakaf",

            // SOC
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
            "Pendidikan Guru Madrasah Ibtidaiyah",
            "Pendidikan Islam Anak Usia Dini",

            // ART
            "Bahasa dan Sastra Arab",
            "Sastra Inggris",
            "Sastra Indonesia",
            "Sejarah Peradaban Islam",
            "Arsitektur",
            "Pendidikan Bahasa Arab",
            "Pendidikan Bahasa Inggris",

            // SCIENCE
            "Matematika",
            "Pendidikan Matematika",
            "Pendidikan IPA",
            "Biologi",
            "Ilmu Kelautan",

            // RELIGION
            "Studi Agama-Agama",
            "Aqidah dan Filsafat Islam",
            "Ilmu Hadis",
            "Ilmu Al-Qur'an dan Tafsir",
            "Pemikiran Politik Islam",
            "Tasawuf dan Psikoterapi",
            "Ilmu Falak",
            "Pendidikan Agama Islam",
            "Manajemen Pendidikan Islam",
        ],

        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "ART", "SCIENCE", "RELIGION"],

        website: "https://uinsa.ac.id"
    },
    {
        id: 7,
        name: "Politeknik Elektronika Negeri Surabaya",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Sukolilo, Surabaya, Jawa Timur",
        logo: "public/images/denah/Politeknik Elektronika Negeri Surabaya.png",
        booth: 7,
        description:
            "Politeknik Elektronika Negeri Surabaya merupakan perguruan tinggi vokasi negeri yang berfokus pada bidang elektronika, telekomunikasi, informatika, komputer, energi, multimedia, dan teknologi rekayasa.",

        majors: [
            // VOCATIONAL
            "Teknik Elektronika (D4)",
            "Teknik Telekomunikasi (D4)",
            "Teknik Elektro Industri (D4)",
            "Teknik Informatika (D4)",
            "Teknik Komputer (D4)",
            "Teknik Mekatronika (D4)",
            "Sistem Pembangkit Energi (D4)",
            "Teknologi Rekayasa Internet (D4)",
            "Teknologi Rekayasa Perancangan Manufaktur (D4)",
            "Teknik Elektronika (D3)",
            "Teknik Telekomunikasi (D3)",
            "Teknik Elektro Industri (D3)",
            "Teknik Informatika (D3)",
            "Teknik Informatika Kampus Lamongan (D3)",
            "Teknik Informatika Kampus Sumenep (D3)",
            "Bisnis Digital (D4)",
            "Teknologi Game (D4)",
            "Teknologi Rekayasa Multimedia (D4)",
            "Teknologi Multimedia dan Broadcasting (D3)",
            "Teknologi Multimedia dan Broadcasting Kampus Lamongan (D3)",
            "Teknologi Multimedia dan Broadcasting Kampus Sumenep (D3)",
            "Sains Data Terapan (D4)",
            "Teknologi Rekayasa Keselamatan K3 (D4)",
        ],

        clusters: ["VOCATIONAL"],

        website: "https://www.pens.ac.id"
    },
    {
        id: 8,
        name: "Politeknik Perkapalan Negeri Surabaya",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Sukolilo, Surabaya, Jawa Timur",
        logo: "public/images/denah/Politeknik Perkapalan Negeri Surabaya.png",
        booth: 8,
        description:
            "Politeknik Perkapalan Negeri Surabaya merupakan perguruan tinggi vokasi negeri yang berfokus pada bidang teknologi perkapalan, manufaktur, pengelasan, keselamatan kerja, energi, dan rekayasa industri.",

        majors: [
            // VOCATIONAL
            "Teknik Desain dan Manufaktur (D4)",
            "Teknik Pengelasan (D4)",
            "Teknik Perpipaan (D4)",
            "Teknik Otomasi (D4)",
            "Teknik Pengolahan Limbah (D4)",
            "Teknik Perancangan dan Konstruksi Kapal (D4)",
            "Teknik Permesinan Kapal (D4)",
            "Teknik Kelistrikan Kapal (D4)",
            "Teknologi Rekayasa Energi Berkelanjutan (D4)",
            "Teknologi Rekayasa Konstruksi Perkapalan (D4)",
            "Teknologi Rekayasa Instrumentasi (D4)",
            "Teknik Kelistrikan Kapal (D3)",
            "Teknik Permesinan Kapal (D3)",
            "Teknik Perancangan dan Konstruksi Kapal (D3)",
            "Teknik Bangunan Kapal (D3)",
            "Manajemen Bisnis (D4)",
            "Teknik Keselamatan dan Kesehatan Kerja (D4)",
        ],

        clusters: ["VOCATIONAL"],

        website: "https://www.ppns.ac.id"
    },
    {
        id: 9,
        name: "Universitas Brawijaya",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Malang, Jawa Timur",
        logo: "public/images/denah/UB_Logo.png",
        booth: 9,
        description: "Universitas Brawijaya merupakan perguruan tinggi negeri yang berlokasi di Malang, Jawa Timur.",
        majors: [
            // TECH
            "Teknik Sipil",
            "Teknik Mesin",
            "Teknik Elektro",
            "Arsitektur",
            "Teknik Pengairan",
            "Perencanaan Wilayah dan Kota",
            "Teknik Industri",
            "Teknik Kimia",
            "Teknik Geofisika",
            "Teknik Lingkungan",
            "Pendidikan Teknologi Informasi",
            "Sistem Informasi",
            "Teknik Informatika",
            "Teknik Komputer",
            "Teknologi Informasi",
            "Teknik Pertanian dan Biosistem",
            "Teknik Industri Pertanian",
            "Teknik Bioproses",
            "Bioinformatika",

            // HEALTH
            "Kedokteran",
            "Kebidanan",
            "Farmasi",
            "Pendidikan Dokter Hewan",
            "Kedokteran Gigi",
            "Ilmu Keperawatan",
            "Ilmu Gizi",

            // BIZ
            "Ekonomi Pembangunan",
            "Manajemen",
            "Akuntansi",
            "Ekonomi Islam",
            "Ekonomi, Keuangan, dan Perbankan",
            "Kewirausahaan",
            "Administrasi Bisnis",
            "Perpajakan",
            "Agribisnis",
            "Pariwisata",
            "Agrobisnis Perikanan",
            "Agribisnis (PSDKU Kediri)",

            // SOC
            "Ilmu Hukum",
            "Administrasi Publik",
            "Ilmu Perpustakaan",
            "Administrasi Pendidikan",
            "Sosiologi",
            "Ilmu Komunikasi",
            "Psikologi",
            "Hubungan Internasional",
            "Ilmu Politik",
            "Ilmu Pemerintahan",
            "Antropologi",

            // ART
            "Sastra Inggris",
            "Sastra Jepang",
            "Bahasa dan Sastra Prancis",
            "Pendidikan Bahasa Inggris",
            "Pendidikan Bahasa Jepang",
            "Pendidikan Bahasa dan Sastra Indonesia",
            "Seni Rupa Murni",
            "Sastra Cina",

            // SCIENCE
            "Agroekoteknologi",
            "Kehutanan",
            "Peternakan",
            "Industri Peternakan Cerdas",
            "Manajemen Sumberdaya Perairan",
            "Budidaya Perairan",
            "Pemanfaatan Sumberdaya Perikanan",
            "Teknologi Hasil Perikanan",
            "Ilmu Kelautan",
            "Biologi",
            "Fisika",
            "Kimia",
            "Matematika",
            "Statistika",
            "Sains Data",
            "Instrumentasi",
            "Ilmu Aktuaria",
            "Teknologi Pangan",
            "Bioteknologi",
            "Akuakultur (PSDKU Kediri)",
            "Sosial Ekonomi Perikanan (PSDKU Kediri)",
            "Peternakan (PSDKU Kediri)",
            "Agroekoteknologi (PSDKU Kediri)",
        ],
        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "ART", "SCIENCE"],
        website: "https://www.ub.ac.id"
    },

    // =====================================================
    // 10. UNIVERSITAS NEGERI MALANG (UM)
    // =====================================================
    {
        id: 10,
        name: "Universitas Negeri Malang",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Malang, Jawa Timur",
        logo: "/images/universities/um.webp",
        booth: 10,
        description: "Universitas Negeri Malang merupakan perguruan tinggi negeri yang menyelenggarakan pendidikan akademik dan vokasi.",
        majors: [
            // TECH
            "Teknologi Pendidikan",
            "Pendidikan Teknik Mesin",
            "Pendidikan Teknik Otomotif",
            "Teknik Mesin",
            "Teknik Industri",
            "Pendidikan Teknik Bangunan",
            "Teknik Sipil",
            "Arsitektur",
            "Teknik Lingkungan",
            "Pendidikan Teknik Informatika",
            "Pendidikan Teknik Elektro",
            "Teknik Informatika",
            "Teknik Elektro",

            // HEALTH
            "Gizi",
            "Kesehatan Masyarakat",
            "Kedokteran",
            "Keperawatan",
            "Kebidanan",
            "Pendidikan Jasmani, Kesehatan dan Rekreasi",
            "Ilmu Keolahragaan",
            "Pendidikan Kepelatihan Olahraga",

            // BIZ
            "Pendidikan Bisnis",
            "Pendidikan Administrasi Perkantoran",
            "Manajemen",
            "Pendidikan Akuntansi",
            "Akuntansi",
            "Pendidikan Ekonomi",
            "Ekonomi Pembangunan",

            // SOC
            "Bimbingan dan Konseling",
            "Manajemen Pendidikan",
            "Pendidikan Non Formal",
            "Pendidikan Guru Sekolah Dasar",
            "Pendidikan Guru Pendidikan Anak Usia Dini",
            "Pendidikan Khusus",
            "Pendidikan Pancasila dan Kewarganegaraan",
            "Hukum",
            "Pendidikan Geografi",
            "Geografi",
            "Pendidikan Sejarah",
            "Sejarah",
            "Pendidikan Ilmu Pengetahuan Sosial",
            "Pendidikan Sosiologi",
            "Ilmu Komunikasi",
            "Pariwisata",
            "Psikologi",
            "Ilmu Perpustakaan",
            "Pengelolaan Arsip dan Rekaman Informasi",

            // ART
            "Pendidikan Bahasa, Sastra Indonesia dan Daerah",
            "Bahasa dan Sastra Indonesia",
            "Pendidikan Bahasa Inggris",
            "Bahasa dan Sastra Inggris",
            "Pendidikan Bahasa Arab",
            "Pendidikan Bahasa Jerman",
            "Pendidikan Bahasa Mandarin",
            "Pendidikan Seni Rupa",
            "Pendidikan Seni Pertunjukan",
            "Desain Komunikasi Visual",
            "Pendidikan Tata Boga",
            "Pendidikan Tata Busana",

            // SCIENCE
            "Pendidikan Matematika",
            "Matematika",
            "Sains Aktuaria",
            "Pendidikan Fisika",
            "Fisika",
            "Pendidikan Kimia",
            "Kimia",
            "Pendidikan Biologi",
            "Biologi",
            "Bioteknologi",
            "Pendidikan Ilmu Pengetahuan Alam",

            // VOCATIONAL
            "Teknologi Rekayasa Otomotif (D4)",
            "Teknologi Rekayasa dan Pemeliharaan Bangunan Sipil (D4)",
            "Teknologi Rekayasa Manufaktur (D4)",
            "Teknologi Rekayasa Pembangkit Energi (D4)",
            "Teknologi Rekayasa Sistem Elektronika (D4)",
            "Manajemen Pemasaran (D4)",
            "Perpustakaan Digital (D4)",
            "Animasi (D4)",
            "Tata Boga (D4)",
            "Desain Mode (D4)",
        ],
        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "ART", "SCIENCE", "VOCATIONAL"],
        website: "https://um.ac.id"
    },

    // =====================================================
    // 11. POLITEKNIK NEGERI MALANG (POLINEMA)
    // =====================================================
    {
        id: 11,
        name: "Politeknik Negeri Malang",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Malang, Jawa Timur",
        logo: "public/images/denah/POLITEKNIK NEGERI MALANG.png",
        booth: 11,
        description: "Politeknik Negeri Malang merupakan perguruan tinggi vokasi negeri yang berfokus pada pendidikan terapan.",
        majors: [
            // TECH
            "Pengembangan Perangkat (Piranti) Lunak Situs (D2)",

            // VOCATIONAL
            "Manajemen Rekayasa Konstruksi (D4)",
            "Teknologi Rekayasa Konstruksi Jalan dan Jembatan (D4)",
            "Teknik Otomotif Elektronik (D4)",
            "Teknik Mesin Produksi dan Perawatan (D4)",
            "Teknik Elektronika (D4)",
            "Sistem Kelistrikan (D4)",
            "Teknik Jaringan Telekomunikasi Digital (D4)",
            "Teknologi Kimia Industri (D4)",
            "Teknik Informatika (D4)",
            "Sistem Informasi Bisnis (D4)",
            "Teknologi Rekayasa Otomotif (D4)",
            "Teknik Sipil (D3)",
            "Teknologi Konstruksi Jalan, Jembatan dan Bangunan Air (D3)",
            "Teknologi Pertambangan (D3)",
            "Teknik Mesin (D3)",
            "Teknik Elektronika (D3)",
            "Teknik Listrik (D3)",
            "Teknik Telekomunikasi (D3)",
            "Teknik Kimia (D3)",
            "Manajemen Informatika (D3)",
            "Teknologi Informasi (D3)",
            "Teknologi Sipil (D3)",
            "Teknik Elektronika (D4) - PSDKU Kediri",
            "Teknik Mesin Produksi dan Perawatan (D4) - PSDKU Kediri",
            "Teknik Mesin (D3) - PSDKU Kediri",
            "Manajemen Informatika (D3) - PSDKU Kediri",
            "Teknologi Informasi (D3) - PSDKU Lumajang",
            "Teknologi Sipil (D3) - PSDKU Lumajang",
            "Teknik Otomotif Elektronik (D4) - PSDKU Pamekasan",
            "Manajemen Informatika (D3) - PSDKU Pamekasan",
            "Akuntansi Manajemen (D4)",
            "Keuangan (D4)",
            "Manajemen Pemasaran (D4)",
            "Bahasa Inggris untuk Industri Pariwisata (D4)",
            "Bahasa Inggris untuk Komunikasi Bisnis dan Profesional (D4)",
            "Usaha Perjalanan Wisata (D4)",
            "Akuntansi (D3)",
            "Administrasi Bisnis (D3)",
            "Keuangan (D4) - PSDKU Kediri",
            "Akuntansi (D3) - PSDKU Kediri",
            "Akuntansi (D3) - PSDKU Lumajang",
            "Akuntansi Manajemen (D4) - PSDKU Pamekasan",
            "Pengelolaan Arsip dan Rekaman Informasi (D4)",
        ],
        clusters: ["TECH", "VOCATIONAL"],
        website: "https://www.polinema.ac.id"
    },

    // =====================================================
    // 12. UIN MAULANA MALIK IBRAHIM MALANG
    // =====================================================
    {
        id: 12,
        name: "UIN Maulana Malik Ibrahim Malang",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Malang, Jawa Timur",
        logo: "public/images/denah/UIN Maulana Malik Ibrahim Malang.png",
        booth: 12,
        description: "UIN Maulana Malik Ibrahim Malang merupakan perguruan tinggi Islam negeri yang menyelenggarakan pendidikan dalam berbagai bidang ilmu.",
        majors: [
            // TECH
            "Teknik Informatika",
            "Teknik Arsitektur",
            "Teknik Sipil",
            "Teknik Elektro",
            "Teknik Mesin",
            "Teknik Lingkungan",

            // HEALTH
            "Pendidikan Dokter",
            "Farmasi",

            // BIZ
            "Manajemen",
            "Akuntansi",
            "Perbankan Syariah",

            // SOC
            "Pendidikan Ilmu Pengetahuan Sosial",
            "Pendidikan Guru Madrasah Ibtidaiyah",
            "Pendidikan Islam Anak Usia Dini",
            "Manajemen Pendidikan Islam",
            "Hukum Keluarga Islam (Ahwal Syakhshiyah)",
            "Hukum Ekonomi Syariah (Mu'amalah)",
            "Hukum Tata Negara",
            "Psikologi",
            "Perpustakaan dan Sains Informasi",

            // ART
            "Bahasa dan Sastra Arab",
            "Sastra Inggris",

            // SCIENCE
            "Matematika",
            "Biologi",
            "Kimia",
            "Fisika",
            "Tadris Matematika",
        ],

        // BELUM DIPETAKAN:
        // Pendidikan Agama Islam
        // Pendidikan Bahasa Arab
        // Tadris Bahasa Inggris
        // Ilmu Al-Qur'an dan Tafsir
        // Ilmu Hadis

        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "ART", "SCIENCE"],
        website: "https://uin-malang.ac.id"
    },

    // =====================================================
    // 13. UNIVERSITAS TRUNOJOYO MADURA (UTM)
    // =====================================================
    {
        id: 13,
        name: "Universitas Trunojoyo Madura",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Bangkalan, Jawa Timur",
        logo: "/images/universities/utm.webp",
        booth: 13,
        description: "Universitas Trunojoyo Madura merupakan perguruan tinggi negeri yang berlokasi di Bangkalan, Madura.",
        majors: [
            // TECH
            "Pendidikan Informatika",
            "Sistem Informasi",
            "Teknik Elektro",
            "Teknik Industri",
            "Teknik Informatika",
            "Teknik Mekatronika",
            "Teknik Mesin",
            "Teknologi Industri Pertanian",

            // BIZ
            "Agribisnis",
            "Akuntansi",
            "Ekonomi Pembangunan",
            "Ekonomi Syariah",
            "Manajemen",

            // SOC
            "Hukum Bisnis Syariah",
            "Ilmu Hukum",
            "Ilmu Komunikasi",
            "Pendidikan Guru Pendidikan Anak Usia Dini",
            "Pendidikan Guru Sekolah Dasar",
            "Psikologi",
            "Sosiologi",

            // ART
            "Pendidikan Bahasa dan Sastra Indonesia",
            "Sastra Inggris",

            // SCIENCE
            "Agroekoteknologi",
            "Ilmu Kelautan",
            "Manajemen Sumberdaya Perairan",
            "Pendidikan Ilmu Pengetahuan Alam",
            "Teknologi Pangan",

            // VOCATIONAL
            "Akuntansi (D3)",
            "Entrepreneurship (D3)",
        ],
        clusters: ["TECH", "BIZ", "SOC", "ART", "SCIENCE", "VOCATIONAL"],
        website: "https://www.trunojoyo.ac.id"
    },

    // =====================================================
    // 14. UNIVERSITAS WIRARAJA
    // =====================================================
    {
        id: 14,
        name: "Universitas Wiraraja",
        category: "SWASTA",
        status: "OFFLINE",
        location: "Sumenep, Jawa Timur",
        logo: "/images/universities/wiraraja.webp",
        booth: 14,
        description: "Universitas Wiraraja merupakan perguruan tinggi swasta yang berlokasi di Kabupaten Sumenep, Madura.",
        majors: [
            // TECH
            "Teknik Sipil",
            "Sistem Informasi",
            "Informatika",

            // HEALTH
            "Keperawatan",
            "Kebidanan",

            // BIZ
            "Teknologi Hasil Pertanian",
            "Bisnis Digital",
            "Akuntansi",
            "Manajemen",
            "Agribisnis",

            // SOC
            "Hukum",
            "Administrasi Publik",
            "Pendidikan Guru Sekolah Dasar",
            "Pendidikan Ilmu Pengetahuan Alam",

            // ART
            "Desain Komunikasi Visual",

            // VOCATIONAL
            "Kebidanan (D3)",
        ],
        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "ART", "VOCATIONAL"],
        website: "https://wiraraja.ac.id"
    },

    // =====================================================
    // 15. UNIVERSITAS PGRI SUMENEP
    // =====================================================
    {
        id: 15,
        name: "Universitas PGRI Sumenep",
        category: "SWASTA",
        status: "OFFLINE",
        location: "Sumenep, Jawa Timur",
        logo: "/images/universities/upi-sumenep.webp",
        booth: 15,
        description: "Universitas PGRI Sumenep merupakan perguruan tinggi swasta yang berlokasi di Kabupaten Sumenep.",
        majors: [
            // TECH
            "Sistem Informasi",
            "Informatika",

            // HEALTH
            "Pendidikan Jasmani, Kesehatan dan Rekreasi",
            "Ilmu Keolahragaan",

            // SOC
            "Pendidikan Pancasila dan Kewarganegaraan",
            "Bimbingan dan Konseling",
            "Pendidikan Guru Sekolah Dasar",
            "Pendidikan Guru Pendidikan Anak Usia Dini",

            // ART
            "Pendidikan Bahasa dan Sastra Indonesia",

            // SCIENCE
            "Pendidikan Matematika",

            // VOCATIONAL
            "Farmasi (D3)",
        ],

        // BELUM DIPETAKAN:
        // (Tidak ada pada daftar ini setelah pengelompokan.)

        clusters: ["TECH", "HEALTH", "SOC", "ART", "SCIENCE", "VOCATIONAL"],
        website: "https://upisumenep.ac.id"
    },

    // =====================================================
    // 16. POLTEKKES KEMENKES SURABAYA
    // =====================================================
    {
        id: 16,
        name: "Poltekkes Kemenkes Surabaya",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Surabaya, Jawa Timur",
        logo: "/images/universities/poltekkes-surabaya.webp",
        booth: 16,
        description: "Poltekkes Kemenkes Surabaya merupakan perguruan tinggi vokasi negeri yang berfokus pada bidang kesehatan.",
        majors: [
            // VOCATIONAL
            "Teknologi Rekayasa Elektromedis (D4)",
            "Teknologi Elektromedis (D3)",
            "Keperawatan (D4)",
            "Kebidanan (D4)",
            "Terapi Gigi (D4)",
            "Teknologi Laboratorium Medis (D4)",
            "Keperawatan Kampus Soetomo (D3)",
            "Keperawatan Kampus Sutopo (D3)",
            "Keperawatan Kampus Sidoarjo (D3)",
            "Keperawatan Kampus Tuban (D3)",
            "Kebidanan Kampus Sutomo (D3)",
            "Kebidanan Kampus Magetan (D3)",
            "Kebidanan Kampus Bangkalan (D3)",
            "Kebidanan Kampus Bojonegoro (D3)",
            "Kesehatan Gigi (D3)",
            "Teknologi Laboratorium Medis (D3)",
            "Gizi (D3)",
            "Sanitasi Lingkungan (D4)",
            "Sanitasi Kampus Magetan (D3)",
            "Sanitasi Surabaya (D3)",
        ],
        clusters: ["VOCATIONAL"],
        website: "https://poltekkes-surabaya.ac.id"
    },

    // =====================================================
    // 17. UNIVERSITAS MUHAMMADIYAH MALANG (UMM)
    // =====================================================
    {
        id: 17,
        name: "Universitas Muhammadiyah Malang",
        category: "SWASTA",
        status: "ONLINE",
        location: "Malang, Jawa Timur",
        logo: "/images/universities/umm.webp",
        booth: 17,
        description: "Universitas Muhammadiyah Malang merupakan perguruan tinggi swasta yang berlokasi di Malang, Jawa Timur.",
        majors: [
            // TECH
            "Teknik Mesin",
            "Teknik Elektro",
            "Teknik Sipil",
            "Teknik Industri",
            "Informatika",

            // HEALTH
            "Ilmu Keperawatan",
            "Farmasi",
            "Fisioterapi",
            "Pendidikan Dokter",

            // BIZ
            "Ekonomi Syariah",
            "Manajemen",
            "Akuntansi",
            "Ekonomi Pembangunan",
            "Agribisnis",

            // SOC
            "Hukum Keluarga Islam",
            "Hukum",
            "Sosiologi",
            "Ilmu Pemerintahan",
            "Kesejahteraan Sosial",
            "Hubungan Internasional",
            "Ilmu Komunikasi",
            "Pendidikan Guru Sekolah Dasar",
            "Pendidikan Pancasila dan Kewarganegaraan",
            "Psikologi",

            // ART
            "Pendidikan Bahasa Arab",
            "Pendidikan Bahasa Inggris",
            "Pendidikan Bahasa Indonesia",

            // SCIENCE
            "Agroteknologi",
            "Kehutanan",
            "Teknologi Pangan",
            "Akuakultur",
            "Peternakan",
            "Pendidikan Biologi",
            "Pendidikan Matematika",

            // VOCATIONAL
            "Teknologi Elektronika (D3)",
            "Keperawatan (D3)",
            "Bisnis Properti (D4)",
            "Perbankan dan Keuangan (D3)",
            "Agribisnis Unggas (D3)",
        ],

        // BELUM DIPETAKAN:
        // Pendidikan Agama Islam

        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "ART", "SCIENCE", "VOCATIONAL"],
        website: "https://umm.ac.id"
    },

    // =====================================================
    // 18. INSTITUT SENI INDONESIA YOGYAKARTA
    // =====================================================
    {
        id: 18,
        name: "Institut Seni Indonesia Yogyakarta",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Yogyakarta, DI Yogyakarta",
        logo: "/images/universities/isi-yogyakarta.webp",
        booth: 18,
        description: "Institut Seni Indonesia Yogyakarta merupakan perguruan tinggi negeri yang berfokus pada pendidikan seni dan desain.",
        majors: [
            // BIZ
            "Tata Kelola Seni",

            // ART
            "Tari",
            "Seni Karawitan",
            "Musik",
            "Penciptaan Musik",
            "Pendidikan Musik",
            "Teater",
            "Etnomusikologi",
            "Seni Pedalangan",
            "Pendidikan Seni Pertunjukan",
            "Seni Murni",
            "Kriya",
            "Desain Interior",
            "Desain Komunikasi Visual",
            "Desain Produk",
            "Konservasi Seni",
            "Fotografi",
            "Film dan Televisi",

            // VOCATIONAL
            "Animasi (D4)",
            "Desain Media (D4)",
            "Produksi Film dan Televisi (D4)",
            "Penyajian Musik (D4)",
            "Teater Musikal (D4)",
            "Desain Mode Kriya Batik (D4)",
        ],
        clusters: ["BIZ", "ART", "VOCATIONAL"],
        website: "https://isi.ac.id"
    },
    // =====================================================
    // ID 19 - RUDN UNIVERSITY
    // =====================================================
    {
        id: 19,
        name: "RUDN University",
        category: "LUAR NEGERI",
        status: "ONLINE",
        location: "Moscow, Russia",
        logo: "",
        description: "Universitas internasional di Rusia dengan program studi bidang teknologi, sains, ekonomi, teknik, dan kesehatan.",
        majors: [
            // TECH
            "Applied Mathematics and Computer Science",
            "Bioengineering and Bioinformatics",
            "Nanoengineering",
            "Design and Engineering Support for Mechanical Engineering",
            "Oil and Gas Engineering",
            "Construction",
            "Engineering Systems Management",
            "Operation of Transport and Technological Machines and Complexes",
            "Power Engineering",

            // HEALTH
            "Veterinary",
            "Veterinary and Sanitary Examination",

            // BIZ
            "Economic Security",
            "Management",
            "Economics",

            // SOC
            "International Regional Studies",

            // ART
            "Architecture",
            "Reconstruction and Restoration",
            "Architectural Environmental Design",

            // SCIENCE
            "Agronomy",
            "Land Management and Cadasters",
            "Land Architecture",
            "Standardization Metrology",
            "Ecology and Nature Management",
            "Energy-and Resource-Saving Processes in Chemical Technology, Petrochemistry and Biotechnology",
            "Applied Geology",
            "Mining",
            "Innovation",
        ],
        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "ART", "SCIENCE"],
        website: "https://www.rudn.ru/education/schools-and-departments"
    },

    // =====================================================
    // ID 20 - UNIVERSITAS NAHDLATUL ULAMA SURABAYA
    // =====================================================
    {
        id: 20,
        name: "Universitas Nahdlatul Ulama Surabaya",
        category: "SWASTA",
        status: "ONLINE",
        location: "Surabaya, Jawa Timur",
        logo: "",
        description: "Universitas swasta yang menyediakan program studi di bidang kesehatan, pendidikan, bisnis, dan teknologi informasi.",
        majors: [
            // TECH
            "Sistem Informasi",

            // HEALTH
            "Gizi",
            "Kebidanan",
            "Keperawatan",
            "Kesehatan Masyarakat",
            "Pendidikan Dokter",

            // BIZ
            "Akuntansi",
            "Bisnis Digital",
            "Manajemen",

            // SOC
            "Pendidikan Bahasa Inggris",
            "Pendidikan Guru PAUD",
            "Pendidikan Guru SD",

            // VOCATIONAL
            "Analis Kesehatan (D4)",
            "Keselamatan dan Kesehatan Kerja (D4)",
            "Kebidanan (D3)",
            "Keperawatan (D3)",
        ],
        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "VOCATIONAL"],
        website: "https://unusa.ac.id/program-studi/"
    },

    // =====================================================
    // ID 21 - UNIVERSITAS SURABAYA (UBAYA)
    // =====================================================
    {
        id: 21,
        name: "Universitas Surabaya",
        category: "SWASTA",
        status: "OFFLINE",
        location: "Surabaya, Jawa Timur",
        logo: "",
        description: "Universitas swasta dengan program studi di bidang bisnis, hukum, farmasi, dan administrasi.",
        majors: [
            // HEALTH
            "Farmasi",

            // BIZ
            "Akuntansi",
            "Bisnis Internasional",
            "Business Networking",
            "Creative Digital Marketing",
            "Digital Business Innovation",
            "Entrepreneurial Marketing",
            "Entrepreneurship & Human Resource Empowerment",
            "Finance, Investment, and Financial Intermediaries",
            "Banking and Financial Services",

            // SOC
            "Hukum",

            // VOCATIONAL
            "Business Administration (D3)",
            "Computerized Accounting (D3)",
            "Digital Business & Marketing (D3)",
            "Digital Business Accounting (D3)",
            "Digital Office Administration (D3)",
            "Digital Taxation (D3)",
            "English for Business & PR (D3)",
            "Professional Digital Taxation (D3)",
        ],
        clusters: ["HEALTH", "BIZ", "SOC", "VOCATIONAL"],
        website: "https://profil.ubaya.ac.id/"
    },

    // =====================================================
    // ID 22 - INSTITUT PEMERINTAHAN DALAM NEGERI
    // =====================================================
    {
        id: 22,
        name: "Institut Pemerintahan Dalam Negeri",
        category: "KEDINASAN",
        status: "ONLINE",
        location: "Sumedang, Jawa Barat",
        logo: "",
        description: "Perguruan tinggi kedinasan yang berfokus pada pendidikan kepamongprajaan dan pemerintahan.",
        majors: [
            // TECH
            "Teknologi Rekayasa Informasi Pemerintahan",

            // BIZ
            "Pembangunan Ekonomi dan Pemberdayaan Masyarakat",

            // SOC
            "Politik Indonesia Terapan",
            "Studi Kebijakan Publik",
            "Administrasi Pemerintahan Daerah",
            "Praktik Perpolisian Tata Pamong",
            "Studi Kependudukan dan Pencatatan Sipil",
            "Manajemen Keamanan dan Keselamatan Publik",
        ],
        clusters: ["TECH", "BIZ", "SOC"],
        website: "https://ipdn.ac.id/"
    },

    // =====================================================
    // ID 23 - IPB UNIVERSITY
    // =====================================================
    {
        id: 23,
        name: "IPB University",
        category: "NEGERI",
        status: "ONLINE",
        location: "Bogor, Jawa Barat",
        logo: "",
        description: "Perguruan tinggi negeri yang berfokus pada pertanian, biosains, teknologi, lingkungan, dan bidang multidisiplin.",
        majors: [
            // TECH
            "Smart Agriculture",
            "Teknik Pertanian dan Biosistem",
            "Teknologi Pangan",
            "Teknik Industri Pertanian",
            "Teknik Sipil dan Lingkungan",
            "Teknik Mesin",
            "Teknik Kimia",
            "Ilmu Komputer",
            "Kecerdasan Buatan",

            // HEALTH
            "Kedokteran",
            "Ilmu Gizi",
            "Kedokteran Hewan",
            "Sains Biomedis",

            // BIZ
            "Ekonomi Pembangunan",
            "Manajemen",
            "Agribisnis",
            "Ilmu Ekonomi Syariah",
            "Bisnis",

            // SOC
            "Ilmu Keluarga dan Konsumen",
            "Komunikasi dan Pengembangan Masyarakat",

            // ART
            "Arsitektur Lanskap",

            // SCIENCE
            "Manajemen Sumberdaya Lahan",
            "Agronomi dan Hortikultura",
            "Proteksi Tanaman",
            "Teknologi dan Manajemen Perikanan Budidaya",
            "Manajemen Sumberdaya Perairan",
            "Teknologi Hasil Perairan",
            "Teknologi dan Manajemen Perikanan Tangkap",
            "Ilmu dan Teknologi Kelautan",
            "Teknologi Produksi Ternak",
            "Nutrisi dan Teknologi Pakan",
            "Teknologi Hasil Ternak",
            "Manajemen Hutan",
            "Teknologi Hasil Hutan",
            "Konservasi Sumberdaya Hutan dan Ekowisata",
            "Silvikultur",
            "Meteorologi Terapan",
            "Biologi",
            "Kimia",
            "Fisika",
            "Biokimia",
            "Bioinformatika",
            "Ekonomi Sumberdaya dan Lingkungan",
            "Statistika dan Sains Data",
            "Matematika",
            "Aktuaria",

            // VOCATIONAL
            "Teknologi Rekayasa Perangkat Lunak (D4)",
            "Teknologi Rekayasa Komputer (D4)",
            "Manajemen Industri Jasa Makanan dan Gizi (D4)",
            "Paramedik Veteriner (D4)",
            "Manajemen Agribisnis (D4)",
            "Manajemen Industri (D4)",
            "Akuntansi (D4)",
            "Komunikasi Digital dan Media (D4)",
            "Ekowisata (D4)",
            "Supervisor Jaminan Mutu Pangan (D4)",
            "Pemuliaan Tanaman dan Teknologi Benih (D4)",
            "Teknologi dan Manajemen Pembenihan Ikan (D4)",
            "Teknologi dan Manajemen Ternak (D4)",
            "Analisis Kimia (D4)",
            "Teknik dan Manajemen Lingkungan (D4)",
            "Teknologi dan Manajemen Produksi Perkebunan (D4)",
            "Teknologi Produksi dan Pengembangan Masyarakat Pertanian (D4)",
        ],
        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "ART", "SCIENCE", "VOCATIONAL"],
        website: "https://www.ipb.ac.id/page/program-studi-sarjana/"
    },

    // =====================================================
    // ID 24 - POLITEKNIK KELAUTAN DAN PERIKANAN SIDOARJO
    // =====================================================
    {
        id: 24,
        name: "Politeknik Kelautan dan Perikanan Sidoarjo",
        category: "NEGERI",
        status: "ONLINE",
        location: "Sidoarjo, Jawa Timur",
        logo: "",
        description: "Perguruan tinggi vokasi yang berfokus pada bidang kelautan, perikanan, pengolahan hasil perikanan, dan budidaya.",
        majors: [
            // TECH
            "Mekanisasi Perikanan",

            // BIZ
            "Agribisnis Perikanan",

            // SCIENCE
            "Teknik Budidaya Perikanan",
            "Teknik Pengolahan Produk Perikanan",
            "Teknik Penanganan Patologi Perikanan",
        ],
        clusters: ["TECH", "BIZ", "SCIENCE"],
        website: "https://poltekkpsidoarjo.kkp.go.id/"
    },

    // =====================================================
    // ID 25 - UNIVERSITAS INDONESIA
    // =====================================================
    {
        id: 25,
        name: "Universitas Indonesia",
        category: "NEGERI",
        status: "ONLINE",
        location: "Depok, Jawa Barat",
        logo: "",
        description: "Perguruan tinggi negeri dengan program akademik dan vokasi di bidang kesehatan, sosial, bisnis, teknologi, dan seni.",
        majors: [
            // VOCATIONAL
            "Fisioterapi (D4)",
            "Terapi Okupasi (D4)",
            "Administrasi Rumah Sakit (D3)",
            "Bisnis Kreatif (D4)",
            "Administrasi Asuransi dan Aktuaria (D3)",
            "Administrasi Keuangan dan Perbankan (D3)",
            "Administrasi Perpajakan (D3)",
            "Akuntansi (D3)",
            "Manajemen Rekod dan Arsip (D4)",
            "Administrasi Perkantoran (D3)",
            "Hubungan Masyarakat (D3)",
            "Produksi Media (D4)",
            "Penyiaran Multimedia (D3)",
            "Periklanan Kreatif (D3)",
        ],
        clusters: ["VOCATIONAL"],
        website: "https://www.ui.ac.id/en/academic/faculty/"
    },

    // =====================================================
    // ID 26 - POLTEKKES KEMENKES MALANG
    // =====================================================
    {
        id: 26,
        name: "Poltekkes Kemenkes Malang",
        category: "NEGERI",
        status: "ONLINE",
        location: "Malang, Jawa Timur",
        logo: "",
        description: "Perguruan tinggi vokasi kesehatan yang menyediakan pendidikan di bidang keperawatan, kebidanan, gizi, dan kesehatan masyarakat.",
        majors: [
            // VOCATIONAL
            "Rekam Medis dan Informasi Kesehatan (D3)",
            "Analisis Farmasi dan Makanan (D3)",
            "Gizi (D3)",
            "Kebidanan Jember (D3)",
            "Kebidanan Kediri (D3)",
            "Kebidanan Malang (D3)",
            "Keperawatan Blitar (D3)",
            "Keperawatan Lawang (D3)",
            "Keperawatan Malang (D3)",
            "Keperawatan Ponorogo (D3)",
            "Keperawatan Trenggalek (D3)",
            "Teknologi Bank Darah (D3)",
            "Gizi dan Dietetika (D4)",
            "Kebidanan Jember (D4)",
            "Kebidanan Kediri (D4)",
            "Kebidanan Malang (D4)",
            "Keperawatan Lawang (D4)",
            "Keperawatan Malang (D4)",
            "Keselamatan dan Kesehatan Kerja (D4)",
            "Promosi Kesehatan (D4)",
            "Asuransi Kesehatan (D3)",
        ],
        clusters: ["VOCATIONAL"],
        website: "https://www.poltekkes-malang.ac.id/"
    },

    // =====================================================
    // ID 27 - LISHUI UNIVERSITY
    // =====================================================
    {
        id: 27,
        name: "Lishui University",
        category: "LUAR NEGERI",
        status: "ONLINE",
        location: "Lishui, Zhejiang, China",
        logo: "",
        description: "Universitas di Tiongkok yang menawarkan program internasional di bidang teknik, kesehatan, ekonomi, dan bahasa.",
        majors: [
            // TECH
            "Civil Engineering",
            "New Energy Materials and Devices",

            // HEALTH
            "Nursing Science",

            // BIZ
            "Tourism Management",
            "International Economics and Trade",

            // SOC
            "English",

            // SCIENCE
            "Horticulture",
        ],
        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "SCIENCE"],
        website: "https://ic.lsu.edu.cn/Admissions/list.htm"
    },

    // =====================================================
    // ID 28 - UNIVERSITAS GADJAH MADA
    // =====================================================
    {
        id: 28,
        name: "Universitas Gadjah Mada",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Sleman, DI Yogyakarta",
        logo: "",
        description: "Universitas negeri yang menyediakan program studi multidisiplin dalam bidang teknologi, kesehatan, bisnis, sosial, seni, dan sains.",
        majors: [
            // TECH
            "Elektronika dan Instrumentasi",
            "Ilmu Komputer",
            "Kartografi dan Penginderaan Jauh",
            "Teknik Biomedis",
            "Teknik Elektro",
            "Teknik Fisika",
            "Teknik Geodesi",
            "Teknik Geologi",
            "Teknik Industri",
            "Teknik Infrastruktur Lingkungan",
            "Teknik Kimia",
            "Teknik Mesin",
            "Teknik Nuklir",
            "Teknik Pertanian",
            "Teknik Sipil",
            "Teknik Sumber Daya Air",
            "Teknologi Informasi",

            // HEALTH
            "Farmasi",
            "Gizi",
            "Higiene Gigi",
            "Ilmu Keperawatan",
            "Kedokteran",
            "Kedokteran Gigi",
            "Kedokteran Hewan",
            "Teknik Biomedis",

            // BIZ
            "Akuntansi",
            "Ekonomi Pertanian dan Agribisnis",
            "Ilmu Aktuaria",
            "Ilmu Ekonomi",
            "Manajemen",
            "Pembangunan Wilayah",
            "Pariwisata",

            // SOC
            "Antropologi Budaya",
            "Ilmu Hubungan Internasional",
            "Ilmu Komunikasi",
            "Manajemen dan Kebijakan Publik",
            "Pembangunan Sosial dan Kesejahteraan",
            "Politik dan Pemerintahan",
            "Psikologi",
            "Sejarah",
            "Sosiologi",

            // ART
            "Arsitektur",
            "Bahasa dan Kebudayaan Jepang",
            "Bahasa dan Kebudayaan Korea",
            "Bahasa dan Sastra Prancis",
            "Bahasa dan Sastra Indonesia",
            "Bahasa, Sastra, dan Budaya Jawa",
            "Filsafat",
            "Sastra Arab",
            "Sastra Inggris",

            // SCIENCE
            "Agronomi",
            "Akuakultur",
            "Biologi",
            "Fisika",
            "Geofisika",
            "Geografi Lingkungan",
            "Ilmu Tanah",
            "Ilmu dan Industri Peternakan",
            "Kimia",
            "Manajemen Sumberdaya Akuatik",
            "Matematika",
            "Mikrobiologi Pertanian",
            "Proteksi Tanaman",
            "Statistika",
            "Teknologi Hasil Perikanan",
            "Kehutanan",

            // VOCATIONAL
            "Sistem Informasi Geografis (D4)",
            "Teknik Pengelolaan dan Pemeliharaan Infrastruktur Sipil (D4)",
            "Teknik Pengelolaan dan Perawatan Alat Berat (D4)",
            "Teknologi Rekayasa Elektro (D4)",
            "Teknologi Rekayasa Instrumentasi dan Kontrol (D4)",
            "Teknologi Rekayasa Internet (D4)",
            "Teknologi Rekayasa Mesin (D4)",
            "Teknologi Rekayasa Pelaksanaan Bangunan Sipil (D4)",
            "Teknologi Rekayasa Perangkat Lunak (D4)",
            "Teknologi Survei dan Pemetaan Dasar (D4)",
            "Manajemen Informasi Kesehatan (D4)",
            "Teknologi Veteriner (D4)",
            "Akuntansi Sektor Publik (D4)",
            "Bisnis Perjalanan Wisata (D4)",
            "Manajemen dan Penilaian Properti (D4)",
            "Perbankan (D4)",
            "Pembangunan Ekonomi Kewilayahan (D4)",
            "Pengelolaan Arsip dan Rekaman Informasi (D4)",
            "Bahasa Inggris (D4)",
            "Bahasa Jepang untuk Komunikasi Bisnis dan Profesional (D4)",
            "Pengelolaan Hutan (D4)",
            "Pengembangan Produk Agroindustri (D4)",
        ],
        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "ART", "SCIENCE", "VOCATIONAL"],
        website: "https://ugm.ac.id/id/pendidikan/"
    },

    // =====================================================
    // ID 29 - UPN VETERAN JAWA TIMUR
    // =====================================================
    {
        id: 29,
        name: "UPN Veteran Jawa Timur",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Surabaya, Jawa Timur",
        logo: "",
        description: "Perguruan tinggi negeri yang menyediakan program studi di bidang teknik, ekonomi, sosial, kesehatan, dan seni.",
        majors: [
            // TECH
            "Teknik Kimia",
            "Teknik Industri",
            "Teknik Lingkungan",
            "Teknik Sipil",
            "Teknik Mesin",
            "Informatika",
            "Sistem Informasi",
            "Sains Data",

            // HEALTH
            "Pendidikan Dokter",

            // BIZ
            "Ekonomi Pembangunan",
            "Manajemen",
            "Akuntansi",
            "Kewirausahaan",
            "Agribisnis",
            "Bisnis Digital",
            "Pariwisata",

            // SOC
            "Administrasi Publik",
            "Administrasi Bisnis",
            "Ilmu Komunikasi",
            "Hubungan Internasional",
            "Linguistik Indonesia",
            "Hukum",

            // ART
            "Arsitektur",
            "Desain Komunikasi Visual",
            "Desain Interior",

            // SCIENCE
            "Agroteknologi",
            "Teknologi Pangan",
            "Fisika",

            // VOCATIONAL
            "Bahasa Inggris untuk Komunikasi Bisnis dan Profesional (D4)",
        ],
        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "ART", "SCIENCE", "VOCATIONAL"],
        website: "https://ppmb.upnjatim.ac.id/program-studi-sarjana/"
    },

    // =====================================================
    // ID 30 - UNIVERSITAS JEMBER
    // =====================================================
    {
        id: 30,
        name: "Universitas Jember",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Jember, Jawa Timur",
        logo: "",
        description: "Universitas negeri yang memiliki program studi dalam bidang pertanian, kesehatan, teknik, pendidikan, ekonomi, dan sosial.",
        majors: [
            // TECH
            "Sistem Informasi",
            "Teknologi Informasi",
            "Informatika",
            "Teknik Mesin",
            "Teknik Perminyakan",
            "Teknik Pertambangan",

            // HEALTH
            "Kesehatan Masyarakat",
            "Gizi",
            "Farmasi",
            "Ilmu Keperawatan",
            "Pendidikan Dokter",

            // BIZ
            "Agribisnis",
            "Ekonomi Syariah",
            "Ilmu Administrasi Bisnis/Niaga",

            // SOC
            "Ilmu Hukum",
            "Hubungan Internasional",
            "Ilmu Administrasi Negara",
            "Ilmu Kesejahteraan Sosial",
            "Sosiologi",
            "Pendidikan Luar Sekolah",
            "Pendidikan Guru Sekolah Dasar",

            // ART
            "Pendidikan Bahasa dan Sastra Indonesia",
            "Sastra Inggris",
            "Sastra Indonesia",
            "Ilmu Sejarah",

            // SCIENCE
            "Agroteknologi/Agroekoteknologi",
            "Proteksi Tanaman",
            "Ilmu Tanah",
            "Agronomi",
            "Pendidikan Matematika",
            "Pendidikan IPA",

            // VOCATIONAL
            "Rekayasa Perancangan Mekanik (D4)",
            "Teknologi Rekayasa Elektronika (D4)",
            "Teknologi Rekayasa Konstruksi Bangunan Gedung (D4)",
            "Akuntansi (D3)",
            "Manajemen Perusahaan (D3)",
            "Administrasi Keuangan (D3)",
            "Perpajakan (D3)",
            "Kesekretariatan (D3)",
            "Usaha Perjalanan Wisata (D3)",
        ],
        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "ART", "SCIENCE", "VOCATIONAL"],
        website: "https://unej.ac.id/penerimaan-mahasiswa-baru/"
    },

    // =====================================================
    // ID 31 - UNIVERSITAS ISLAM NEGERI MADURA
    // =====================================================
    {
        id: 31,
        name: "Universitas Islam Negeri Madura",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Pamekasan, Jawa Timur",
        logo: "",
        description: "Perguruan tinggi Islam negeri dengan program studi dalam bidang pendidikan, syariah, ekonomi Islam, dakwah, dan sosial.",
        majors: [
            // TECH
            "Tadris Matematika",
            "Tadris Ilmu Pengetahuan Alam",

            // BIZ
            "Perbankan Syariah",
            "Ekonomi Syariah",
            "Akuntansi Syariah",
            "Manajemen Bisnis Syariah",

            // SOC
            "Pendidikan Agama Islam",
            "Pendidikan Bahasa Arab",
            "Tadris Bahasa Inggris",
            "Manajemen Pendidikan Islam",
            "Pendidikan Guru Madrasah Ibtidaiyah",
            "Pendidikan Islam Anak Usia Dini",
            "Tadris Bahasa Indonesia",
            "Tadris Ilmu Pengetahuan Sosial",
            "Bimbingan dan Konseling Pendidikan Islam",
            "Hukum Keluarga Islam",
            "Hukum Ekonomi Syariah",
            "Hukum Tata Negara",
            "Ilmu Al-Qur'an dan Tafsir",
            "Komunikasi dan Penyiaran Islam",
            "Ilmu Hadis",
            "Psikologi Islam",
        ],
        clusters: ["TECH", "BIZ", "SOC"],
        website: "https://uinmadura.ac.id/"
    },

    // =====================================================
    // ID 32 - UNIVERSITAS NEGERI YOGYAKARTA
    // =====================================================
    {
        id: 32,
        name: "Universitas Negeri Yogyakarta",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Sleman, DI Yogyakarta",
        logo: "public/images/denah/UNIVERSITAS NEGERI YOGYAKARTA.png",
        description: "Perguruan tinggi negeri yang memiliki program studi pendidikan, teknologi, ekonomi, sosial, kesehatan, dan seni.",
        majors: [
            // TECH
            "Teknik Industri",
            "Teknik Sipil",
            "Teknologi Informasi",

            // HEALTH
            "Kedokteran",
            "Pendidikan Jasmani, Kesehatan, dan Rekreasi",

            // BIZ
            "Manajemen",
            "Pariwisata",

            // SOC
            "Psikologi",
            "Ilmu Komunikasi",
            "Ilmu Hukum",
            "Pendidikan Guru Sekolah Dasar",
            "Administrasi Publik",
            "Bimbingan dan Konseling",

            // VOCATIONAL
            "Teknik Sipil (D4)",
            "Teknik Mesin (D4)",
            "Teknik Elektro (D4)",
            "Promosi Kesehatan (D4)",
            "Akuntansi (D4)",
            "Manajemen Pemasaran (D4)",
            "Administrasi Perkantoran (D4)",
            "Tata Boga (D4)",
            "Tata Rias dan Kecantikan (D4)",
        ],
        clusters: ["TECH", "HEALTH", "BIZ", "SOC", "VOCATIONAL"],
        website: "https://www.uny.ac.id/"
    }
];