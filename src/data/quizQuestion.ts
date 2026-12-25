
import type { QuizQuestion } from "../types/fe27";

export const quizQuestions: QuizQuestion[] = [

    {
        id: 1,
        question:
            "Aktivitas apa yang paling menarik bagimu?",

        options: [
            {
                id: "A",
                text: "Membuat teknologi dan aplikasi baru",
                weights: {
                    TECH: 5,
                    ART: 1
                }
            },
            {
                id: "B",
                text: "Membantu kesehatan orang lain",
                weights: {
                    HEALTH: 5,
                    SOC: 1
                }
            },
            {
                id: "C",
                text: "Mengembangkan bisnis",
                weights: {
                    BIZ: 5,
                    SOC: 1
                }
            },
            {
                id: "D",
                text: "Membuat karya kreatif",
                weights: {
                    ART: 5,
                    TECH: 1
                }
            }
        ]
    },

    {
        id: 2,
        question:
            "Masalah seperti apa yang ingin kamu selesaikan?",

        options: [
            {
                id: "A",
                text: "Masalah teknologi dan sistem",
                weights: {
                    TECH: 5
                }
            },
            {
                id: "B",
                text: "Masalah kesehatan masyarakat",
                weights: {
                    HEALTH: 5
                }
            },
            {
                id: "C",
                text: "Masalah ekonomi dan bisnis",
                weights: {
                    BIZ: 5
                }
            },
            {
                id: "D",
                text: "Masalah sosial dan komunikasi",
                weights: {
                    SOC: 5
                }
            }
        ]
    },

    {
        id: 3,
        question:
            "Lingkungan kerja seperti apa yang kamu sukai?",

        options: [
            {
                id: "A",
                text: "Laboratorium dan teknologi",
                weights: {
                    TECH: 5,
                    HEALTH: 1
                }
            },
            {
                id: "B",
                text: "Rumah sakit dan fasilitas kesehatan",
                weights: {
                    HEALTH: 5
                }
            },
            {
                id: "C",
                text: "Perusahaan dan dunia bisnis",
                weights: {
                    BIZ: 5
                }
            },
            {
                id: "D",
                text: "Studio dan lingkungan kreatif",
                weights: {
                    ART: 5
                }
            }
        ]
    },

    {
        id: 4,
        question:
            "Kemampuan apa yang ingin kamu kembangkan?",

        options: [
            {
                id: "A",
                text: "Programming dan analisis teknologi",
                weights: {
                    TECH: 5
                }
            },
            {
                id: "B",
                text: "Ilmu kesehatan dan penelitian medis",
                weights: {
                    HEALTH: 5
                }
            },
            {
                id: "C",
                text: "Manajemen dan kewirausahaan",
                weights: {
                    BIZ: 5
                }
            },
            {
                id: "D",
                text: "Desain dan kreativitas",
                weights: {
                    ART: 5
                }
            }
        ]
    },

    {
        id: 5,
        question:
            "Kontribusi apa yang ingin kamu berikan?",

        options: [
            {
                id: "A",
                text: "Menciptakan inovasi teknologi",
                weights: {
                    TECH: 5
                }
            },
            {
                id: "B",
                text: "Meningkatkan kualitas kesehatan",
                weights: {
                    HEALTH: 5
                }
            },
            {
                id: "C",
                text: "Membangun bisnis yang bermanfaat",
                weights: {
                    BIZ: 5
                }
            },
            {
                id: "D",
                text: "Menghasilkan karya yang berdampak",
                weights: {
                    ART: 5,
                    SOC: 1
                }
            }
        ]
    }
];
