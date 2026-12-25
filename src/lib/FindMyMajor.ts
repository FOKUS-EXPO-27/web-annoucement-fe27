// Mesin skoring Find My Major. Fungsi murni, tanpa dependensi.
export type Likert = 0 | 1 | 2 | 3 | 4;
export interface Major { id: string; name: string; nameEn: string; reason: string }
export interface Category { id: string; name: string; legacyCluster: string; majors: Major[] }
export interface Stage1Item { id: string; categoryId: string; type: string; text: string }
export interface Stage2Item {
  id: string; type: string; weight: number; text: string;
  options: { majorId: string; text: string }[];
}
export interface Bank {
  categories: Category[];
  stage1: Stage1Item[];
  stage2: Record<string, Stage2Item[]>;
}
export type Stage1Answers = Record<string, Likert>;
/** [pilihan pertama, pilihan kedua (opsional)] berisi majorId */
export type Stage2Answers = Record<string, string[]>;

// Pemecah seri terakhir: acak tapi konsisten untuk jawaban yang sama,
// sehingga tidak ada kategori yang selalu menang karena urutan daftar.
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
const seedOf = (a: Stage1Answers) =>
  Object.keys(a).sort().map((k) => `${k}:${a[k]}`).join('|');

export function rankCategories(bank: Bank, answers: Stage1Answers) {
  const seed = seedOf(answers);
  return bank.categories
    .map((category) => {
      let total = 0, interest = 0;
      const items = bank.stage1.filter((q) => q.categoryId === category.id);
      for (const q of items) {
        const v = answers[q.id];
        if (v === undefined) throw new Error(`Belum dijawab: ${q.id}`);
        total += v;
        if (q.type === 'minat') interest += v;
      }
      return { category, score: total / (items.length * 4), interest };
    })
    .sort((a, b) =>
      b.score - a.score || b.interest - a.interest ||
      hash(seed + a.category.id) - hash(seed + b.category.id));
}

/** Panggil setelah tahap 1 untuk tahu 9 soal tahap 2 yang harus ditampilkan. */
export function stage2Questions(bank: Bank, answers: Stage1Answers): Stage2Item[] {
  return rankCategories(bank, answers).slice(0, 3)
    .flatMap((c) => bank.stage2[c.category.id]);
}

export function getResult(
  bank: Bank, s1: Stage1Answers, s2: Stage2Answers, tieChoice?: string,
) {
  const seed = seedOf(s1);
  const ranked = rankCategories(bank, s1);

  const majors = ranked.slice(0, 3).flatMap(({ category, score }) =>
    category.majors.map((major) => {
      let points = 0, max = 0, interest = 0, firsts = 0;
      for (const q of bank.stage2[category.id]) {
        const picks = s2[q.id];
        if (!picks?.length || picks.length > 2 || new Set(picks).size !== picks.length)
          throw new Error(`Jawaban tidak valid: ${q.id}`);
        const pos = picks.indexOf(major.id);
        const p = pos === 0 ? 2 : pos === 1 ? 1 : 0;
        points += p * q.weight;
        max += 2 * q.weight;
        if (q.type === 'minat') interest += p;
        if (pos === 0) firsts++;
      }
      // Separuh dari kecocokan bidang, separuh dari pilihan spesifik.
      const match = Math.round(50 * score + 50 * (points / max));
      return { major, category, match, interest, categoryScore: score, firsts };
    }));

  type Row = (typeof majors)[number];
  const compare = (a: Row, b: Row) =>
    b.match - a.match || b.interest - a.interest ||
    b.categoryScore - a.categoryScore || b.firsts - a.firsts;

  majors.sort((a, b) =>
    compare(a, b) ||
    Number(b.major.id === tieChoice) - Number(a.major.id === tieChoice) ||
    hash(seed + a.major.id) - hash(seed + b.major.id));

  // Jika diisi, tampilkan soal ke-30 berisi jurusan-jurusan ini.
  const tied = majors.filter((m) => compare(m, majors[0]) === 0);
  const tieBreaker = !tieChoice && tied.length > 1 ? tied.map((m) => m.major) : null;

  const values = Object.values(s1);
  return {
    tieBreaker,
    lowConfidence: Math.max(...values) - Math.min(...values) <= 1,
    top3: majors.slice(0, 3),
    categories: ranked,
  };
}