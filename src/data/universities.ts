
import type { University } from "../types/fe27";

export const universities: University[] = [
    {
        id: 1,
        name: "Institut Teknologi Sepuluh Nopember",
        category: "NEGERI",
        status: "OFFLINE",
        location: "Surabaya, Jawa Timur",
        logo: "/images/universities/its.webp",
        booth: 12,
        description:
            "Perguruan tinggi negeri berbasis teknologi dan sains.",
        majors: [
            "Teknik Informatika",
            "Sistem Informasi",
            "Teknik Elektro",
            "Teknik Industri"
        ],
        clusters: [
            "TECH"
        ],
        website: "https://www.its.ac.id"
    },

    {
        id: 2,
        name: "Universitas Contoh Swasta",
        category: "SWASTA",
        status: "ONLINE",
        location: "Jakarta",
        logo: "/images/universities/universitas-contoh.webp",
        description:
            "Universitas peserta Expo FE 27 secara online.",
        majors: [
            "Manajemen",
            "Akuntansi",
            "Informatika"
        ],
        clusters: [
            "BIZ",
            "TECH"
        ]
    },

    {
        id: 3,
        name: "Universitas Contoh Kedinasan",
        category: "KEDINASAN",
        status: "OFFLINE",
        location: "Malang",
        logo: "/images/universities/kedinasan.webp",
        booth: 14,
        description:
            "Perguruan tinggi kedinasan peserta Expo.",
        majors: [
            "Administrasi Publik",
            "Manajemen"
        ],
        clusters: [
            "SOC",
            "BIZ"
        ]
    },

    {
        id: 4,
        name: "International University Example",
        category: "LUAR NEGERI",
        status: "ONLINE",
        location: "Singapore",
        logo: "/images/universities/international.webp",
        description:
            "Universitas luar negeri peserta Expo.",
        majors: [
            "Computer Science",
            "Business",
            "Design"
        ],
        clusters: [
            "TECH",
            "BIZ",
            "ART"
        ]
    }
];
    