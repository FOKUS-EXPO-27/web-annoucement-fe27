import fs from "node:fs";
import path from "node:path";

const KNOWN_TAGS = new Set(["TECH", "HEALTH", "BIZ", "SOC", "ART", "SCIENCE", "RELIGION", "VOCATIONAL"]);

const inputPath = path.resolve("src/data/universities.ts");
const outputPath = path.resolve("src/data/majorTags.ts");
const content = fs.readFileSync(inputPath, "utf8");
const lines = content.split(/\r?\n/);

const result = {};
let currentId = null;
let inMajors = false;
let currentTag = null;
let totalTagged = 0;
const untagged = [];

function parseMajorsLine(text) {
  const trimmed = text.trim();
  if (trimmed.startsWith("//")) {
    const label = trimmed
      .replace(/^\/\/\s*/, "")
      .trim()
      .toUpperCase();
    if (KNOWN_TAGS.has(label)) {
      currentTag = label;
    }
    return false;
  }

  let i = 0;
  while (i < trimmed.length) {
    const ch = trimmed[i];
    if (ch === "/" && trimmed[i + 1] === "/") return false;
    if (ch === "]") return true;

    if (ch === '"' || ch === "'") {
      const quote = ch;
      i++;
      let value = "";
      while (i < trimmed.length && trimmed[i] !== quote) {
        if (trimmed[i] === "\\" && i + 1 < trimmed.length) {
          value += trimmed[i + 1];
          i += 2;
        } else {
          value += trimmed[i];
          i++;
        }
      }
      if (currentId !== null && value.length > 0) {
        if (currentTag) {
          result[currentId] ??= {};
          result[currentId][value] = currentTag;
          totalTagged++;
        } else {
          untagged.push({ id: currentId, major: value });
        }
      }
    }
    i++;
  }
  return false;
}

for (const rawLine of lines) {
  const line = rawLine.trim();

  if (!inMajors) {
    const idMatch = line.match(/^id\s*:\s*(\d+)\s*,?/);
    if (idMatch) {
      currentId = Number(idMatch[1]);
      continue;
    }
    const majorsMatch = line.match(/^majors\s*:\s*\[(.*)$/);
    if (majorsMatch) {
      inMajors = true;
      currentTag = null;
      if (parseMajorsLine(majorsMatch[1])) {
        inMajors = false;
        currentTag = null;
        currentId = null;
      }
    }
    continue;
  }

  if (parseMajorsLine(line)) {
    inMajors = false;
    currentTag = null;
    currentId = null;
  }
}

const json = JSON.stringify(result, null, 2).replace(/^  "(\d+)":/gm, "  $1:");

const output = `// File ini dibuat otomatis dari komentar tag di src/data/universities.ts.
// Jalankan ulang setiap kali daftar jurusan berubah: node scripts/generate-major-tags.mjs

export type MajorTag =
  | "TECH"
  | "HEALTH"
  | "BIZ"
  | "SOC"
  | "ART"
  | "SCIENCE"
  | "RELIGION"
  | "VOCATIONAL";

export const majorTagsByUniversity: Record<number, Record<string, MajorTag>> = ${json};
`;

fs.writeFileSync(outputPath, output, "utf8");
console.log(`Selesai: ${Object.keys(result).length} kampus, ${totalTagged} jurusan terpetakan -> src/data/majorTags.ts`);
if (untagged.length > 0) {
  console.warn(`Perhatian: ${untagged.length} jurusan tanpa komentar tag:`, untagged.slice(0, 10));
}
