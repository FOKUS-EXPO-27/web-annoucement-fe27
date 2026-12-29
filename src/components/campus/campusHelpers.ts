import type { CampusCategory, University } from "../../types/fe27";

export const CATEGORY_META: Record<
  CampusCategory,
  { label: string; bg: string; text: string }
> = {
  NEGERI: { label: "NEGERI", bg: "var(--fe-blue)", text: "#ffffff" },
  SWASTA: { label: "SWASTA", bg: "var(--fe-coral)", text: "#ffffff" },
  KEDINASAN: { label: "KEDINASAN", bg: "var(--fe-yellow)", text: "#000000" },
  "LUAR NEGERI": { label: "LUAR NEGERI", bg: "var(--fe-green)", text: "#ffffff" },
};

const KNOWN_INITIALS: Record<string, string> = {
  "universitas negeri surabaya": "UNESA",
  "universitas udayana": "UNUD",
  "universitas padjadjaran": "UNPAD",
  "institut teknologi sepuluh nopember": "ITS",
  "universitas airlangga": "UNAIR",
  "uin sunan ampel surabaya": "UINSA",
  "politeknik elektronika negeri surabaya": "PENS",
  "politeknik perkapalan negeri surabaya": "PPNS",
  "universitas brawijaya": "UB",
  "universitas negeri malang": "UM",
  "politeknik negeri malang": "PLNM",
  "uin maulana malik ibrahim malang": "UINM",
  "universitas trunojoyo madura": "UTM",
  "universitas wiraraja": "UNIJA",
  "stkip pgri sumenep": "STKIP",
  "poltekkes kemenkes surabaya": "PLK",
  "universitas muhammadiyah malang": "UMM",
  "institut seni indonesia yogyakarta": "ISI",
  "rudn university": "RUDN",
  "universitas nahdlatul ulama surabaya": "UNUSA",
  "universitas surabaya": "UBAYA",
  "institut pemerintahan dalam negeri": "IPDN",
  "telkom university": "Tel-U",
  "politeknik keuangan negara stan": "PKN STAN",
};

const STOP_WORDS = new Set(["dan", "di", "ke", "dari", "yang", "of", "the", "&"]);

/** Membuat inisial singkat otomatis dari nama kampus agar kotak inisial tidak terpotong. */
export function getCampusInitials(name: string): string {
  const key = name.trim().toLowerCase();
  if (KNOWN_INITIALS[key]) return KNOWN_INITIALS[key];

  const words = name
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0 && !STOP_WORDS.has(w.toLowerCase()));

  if (words.length === 0) return "FE";
  if (words.length === 1) return words[0].slice(0, 5).toUpperCase();

  return words
    .map((w) => w[0])
    .join("")
    .slice(0, 5)
    .toUpperCase();
}

/** Format nomor booth angka (mis. 1 -> "BOOTH 01"). */
export function formatBooth(booth?: number): string {
  if (typeof booth !== "number" || Number.isNaN(booth)) return "";
  return `BOOTH ${String(booth).padStart(2, "0")}`;
}

/** Label status booth: ONLINE tanpa nomor booth, OFFLINE pakai BOOTH XX bila ada. */
export function getBoothLabel(campus: University): string {
  if (campus.status === "ONLINE") return "ONLINE";
  return formatBooth(campus.booth) || "OFFLINE";
}
