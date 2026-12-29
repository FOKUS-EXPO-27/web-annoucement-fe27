import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { universities } from "../../data/universities";
import type { Category } from "../../lib/FindMyMajor";
import { generateShareText, recommendUniversities } from "../../lib/quizResult";
import type { University } from "../../types/fe27";
import { CATEGORY_META, getBoothLabel } from "../campus/campusHelpers";
import { getClusterMeta } from "./quizMeta";

export interface TopMajorItem {
  major: { id: string; name: string; nameEn: string; reason: string };
  category: Category;
  match: number;
}

export interface RankedCategoryItem {
  category: Category;
  score: number;
}

interface QuizResultProps {
  top3: TopMajorItem[];
  categories: RankedCategoryItem[];
  lowConfidence: boolean;
  onRestart: () => void;
  onSelectCampus: (campus: University) => void;
}

export default function QuizResult({
  top3,
  categories,
  lowConfidence,
  onRestart,
  onSelectCampus,
}: QuizResultProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const recommendations = useMemo(
    () => recommendUniversities(universities, top3),
    [top3],
  );

  const primary = top3[0];
  const primaryMeta = primary ? getClusterMeta(primary.category.legacyCluster) : getClusterMeta("TECH");

  const handleCopyResult = async () => {
    const summaryText = generateShareText(top3, recommendations);

    try {
      await navigator.clipboard.writeText(summaryText);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = summaryText;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="flex flex-1 flex-col">
      {/* Upper Sky Header */}
      <section className="relative overflow-x-clip bg-[var(--fe-sky)] px-4 pt-8 pb-10 text-black md:px-6 md:pt-12 md:pb-16">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-display text-[9px] tracking-wider text-[var(--fe-indigo)] md:text-[10px]">
              QUEST SELESAI!
            </p>
            <h1 className="pixel-title-outline font-display mt-2 text-xl leading-snug sm:text-3xl md:text-4xl">
              {primary ? primary.major.name.toUpperCase() : "HASIL KUIS"}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {primary && (
                <span
                  style={{ backgroundColor: primaryMeta.color, color: primaryMeta.textColor }}
                  className="border-2 border-black px-2.5 py-1 font-display text-[8px]"
                >
                  {primaryMeta.code} · {primary.match}% COCOK
                </span>
              )}
              {lowConfidence && (
                <span className="border-2 border-black bg-[var(--fe-yellow)] px-2.5 py-1 font-display text-[8px] text-black">
                  MINAT SEIMBANG · COBA EKSPLORASI
                </span>
              )}
            </div>
          </div>

          <span
            aria-hidden="true"
            className="hidden h-16 w-16 shrink-0 items-center justify-center border-[3px] border-black bg-[var(--fe-yellow)] font-display text-3xl text-white shadow-[4px_4px_0_#000] sm:flex"
          >
            ★
          </span>
        </div>
      </section>

      {/* Grass / Dirt Divider */}
      <div aria-hidden="true" className="pixel-ground-strip shrink-0" />

      {/* Lower Indigo Stage: Stat Kategori + Kartu Rekomendasi overlap di desktop */}
      <section className="flex-1 bg-[var(--fe-indigo)] px-4 py-10 text-white md:px-6 md:py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Kiri: STAT KATEGORI (dipetakan ke warna legacyCluster) */}
          <div className="space-y-5">
            <h2 className="font-display text-xs tracking-wider text-[var(--fe-yellow)]">
              STAT KATEGORI MINAT
            </h2>

            <div className="space-y-3">
              {categories.slice(0, 6).map(({ category, score }) => {
                const meta = getClusterMeta(category.legacyCluster);
                const percent = Math.round(score * 100);
                return (
                  <div key={category.id} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="truncate font-semibold text-white">{category.name}</span>
                      <span className="shrink-0 font-display text-[8px] text-[var(--fe-yellow)]">
                        {meta.code} · {percent}%
                      </span>
                    </div>
                    <div className="h-3.5 border-2 border-black bg-black p-0.5">
                      <div
                        style={{
                          width: `${Math.max(percent, score > 0 ? 6 : 0)}%`,
                          backgroundColor: meta.color,
                        }}
                        className="h-full transition-[width] duration-300"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {lowConfidence && (
              <p className="border-2 border-dashed border-[var(--fe-yellow)]/70 bg-black/20 p-3 text-xs leading-relaxed text-white/90">
                Jawabanmu cukup merata di berbagai bidang. Kamu bisa eksplorasi beberapa booth jurusan berbeda di hari-H untuk membandingkan langsung.
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={onRestart}
                className="pixel-btn pixel-btn-yellow !min-h-[44px] !px-5 !text-[9px]"
              >
                ULANGI TES
              </button>
              <button
                type="button"
                onClick={handleCopyResult}
                className="pixel-btn pixel-btn-blue !min-h-[44px] !px-5 !text-[9px]"
              >
                {copied ? "TERSALIN!" : "SALIN HASIL"}
              </button>
            </div>
          </div>

          {/* Kanan: Panel Krem Rekomendasi Top 3 Jurusan & Kampus (overlap pita tanah–rumput di desktop) */}
          <div className="pixel-box relative z-20 bg-[var(--fe-sand)] p-5 text-black sm:p-6 lg:-mt-28">
            <h2 className="font-display text-xs tracking-wider text-black sm:text-sm">
              TOP 3 REKOMENDASI JURUSAN
            </h2>
            <p className="mt-1 text-xs text-[var(--fe-muted)]">
              Berdasarkan kombinasi minat dan pilihan penentuanmu.
            </p>

            <ul className="mt-4 space-y-3">
              {top3.map((item, idx) => {
                const meta = getClusterMeta(item.category.legacyCluster);
                return (
                  <li
                    key={item.major.id}
                    className="border-2 border-black bg-[var(--fe-cream-light)] p-3.5 shadow-[2px_2px_0_#000]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 items-center justify-center border-2 border-black bg-[var(--fe-yellow)] font-display text-[9px] text-black">
                          {idx + 1}
                        </span>
                        <h3 className="text-sm font-bold text-black">{item.major.name}</h3>
                      </div>
                      <span
                        style={{ backgroundColor: meta.color, color: meta.textColor }}
                        className="border border-black px-2 py-0.5 font-display text-[8px]"
                      >
                        {item.match}% COCOK
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--fe-muted)]">
                      Cocok buat kamu yang suka {item.major.reason}.
                    </p>
                  </li>
                );
              })}
            </ul>

            <hr className="pixel-divider my-5" />

            <h3 className="font-display text-[11px] tracking-wider text-black">
              REKOMENDASI KAMPUS FE27
            </h3>

            {recommendations.length > 0 ? (
              <ul className="mt-3 divide-y-2 divide-dashed divide-black/25">
                {recommendations.slice(0, 4).map(({ campus, matchedMajors }) => {
                  const meta = CATEGORY_META[campus.category];
                  return (
                    <li
                      key={campus.id}
                      className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-sm font-bold text-black">{campus.name}</p>
                        <div className="mt-1 flex flex-wrap items-center gap-2">
                          <span
                            style={{ backgroundColor: meta.bg, color: meta.text }}
                            className="border border-black px-1.5 py-0.5 font-display text-[7px]"
                          >
                            {meta.label}
                          </span>
                          <span className="font-display text-[8px] text-[var(--fe-indigo)]">
                            {getBoothLabel(campus)}
                          </span>
                          <span className="text-[11px] text-[var(--fe-muted)]">
                            {matchedMajors.join(", ")}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectCampus(campus)}
                        className="pixel-btn pixel-btn-green !min-h-[40px] shrink-0 !px-4 !text-[9px]"
                      >
                        LIHAT DETAIL
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="mt-3 border-2 border-dashed border-black/35 bg-white/70 p-4 text-center">
                <p className="text-xs leading-relaxed text-[var(--fe-muted)]">
                  Daftar program studi tiap booth kampus sedang diperbarui oleh panitia. Kamu tetap bisa jelajahi seluruh kampus partisipan di direktori.
                </p>
                <Link
                  to="/kampus"
                  className="pixel-btn pixel-btn-green mt-4 !min-h-[42px] !px-4 !text-[9px]"
                >
                  JELAJAHI KAMPUS FE27
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-white/25 pt-6">
          <p className="font-display text-[9px] text-[var(--fe-yellow)]">
            LANJUTKAN MISI DI HARI-H
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/#denah"
              className="pixel-btn pixel-btn-green !min-h-[44px] !px-5 !text-[9px]"
            >
              LIHAT DENAH LENGKAP
            </Link>
            <Link
              to="/"
              className="pixel-btn pixel-btn-yellow !min-h-[44px] !px-5 !text-[9px]"
            >
              KEMBALI KE BERANDA
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
