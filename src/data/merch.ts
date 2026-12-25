
import type { Merchandise } from "../types/fe27";

export const merchandise: Merchandise[] = [
    {
        id: 1,
        name: "FE 27 T-Shirt",
        price: 85000,
        image: "/images/merchandise/tshirt.webp",
        description: "Official T-Shirt Expo FE 27.",
        formUrl: "https://forms.gle/example",
        whatsappUrl: "https://wa.me/6281234567890",
        available: true
    },
    {
        id: 2,
        name: "FE 27 Tote Bag",
        price: 45000,
        image: "/images/merchandise/totebag.webp",
        description: "Official Tote Bag Expo FE 27.",
        formUrl: "https://forms.gle/example",
        available: true
    },
    {
        id: 3,
        name: "FE 27 Sticker Pack",
        price: 15000,
        image: "/images/merchandise/sticker.webp",
        description: "Sticker pack official FE 27.",
        available: true
    }
];
