import type { Likert, Major, Stage1Item, Stage2Item } from "../../lib/FindMyMajor";
import QuizOption from "./QuizOption";
import QuizProgress from "./QuizProgress";

interface LikertOption {
  value: number;
  label: string;
}

const LIKERT_BADGE_COLORS = ["#d86c70", "#f4b48e", "#ffe77a", "#9ab5ff", "#28c24e"];

interface QuizQuestionProps {
  mode: "stage1" | "stage2" | "tiebreaker";
  questionIndex: number;
  totalQuestions: number;
  stage1Item?: Stage1Item;
  likertOptions?: LikertOption[];
  selectedLikert?: Likert;
  onSelectLikert?: (value: Likert) => void;
  stage2Item?: Stage2Item;
  selectedPicks?: string[];
  onTogglePick?: (majorId: string) => void;
  tieMajors?: Major[];
  selectedTieMajorId?: string;
  onSelectTie?: (majorId: string) => void;
  onPrev: () => void;
  onNext: () => void;
  onRestart: () => void;
  isLast: boolean;
  canProceed: boolean;
}

export default function QuizQuestion({
  mode,
  questionIndex,
  totalQuestions,
  stage1Item,
  likertOptions = [],
  selectedLikert,
  onSelectLikert,
  stage2Item,
  selectedPicks = [],
  onTogglePick,
  tieMajors = [],
  selectedTieMajorId,
  onSelectTie,
  onPrev,
  onNext,
  onRestart,
  isLast,
  canProceed,
}: QuizQuestionProps) {
  const stageLabel = mode === "stage1" ? "TAHAP 1 / MINAT CEPAT" : mode === "stage2" ? "TAHAP 2 / PENENTUAN JURUSAN" : "PERTANYAAN PENENTU (SERI)";

  const questionTitle = mode === "stage1" ? stage1Item?.text : mode === "stage2" ? stage2Item?.text : "Beberapa jurusan memiliki skor yang sama kuat. Pilih 1 jurusan yang paling menarik perhatianmu!";

  const nextLabel = mode === "tiebreaker" ? "LIHAT HASIL AKHIR ▶" : isLast ? (mode === "stage1" ? "KE TAHAP 2 ▶" : "LIHAT HASIL ▶") : "LANJUT ▶";

  return (
    <div className="flex flex-1 flex-col">
      {/* Upper Sky Stage */}
      <section className="relative flex-1 overflow-x-clip bg-[var(--fe-sky)] px-4 pt-8 pb-10 text-black md:px-6 md:pt-10 md:pb-12">
        <img src="/sprites/cloud-pixel.png" alt="" aria-hidden="true" className="pixel-sprite pointer-events-none absolute right-2 bottom-2 w-60 opacity-65 md:w-[400px]" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <QuizProgress current={mode === "tiebreaker" ? 1 : questionIndex + 1} total={mode === "tiebreaker" ? 1 : totalQuestions} stageLabel={stageLabel} />
            <button
              type="button"
              onClick={onPrev}
              className="pixel-box-sm inline-flex min-h-[44px] cursor-pointer items-center gap-2 bg-[var(--fe-sand)] px-4 py-2 font-display text-[9px] text-black transition-transform hover:-translate-y-0.5 active:translate-y-[1px]"
            >
              ← SOAL SEBELUMNYA
            </button>
          </div>

          {/* Kartu soal krem berstrip kuning */}
          <div className="pixel-box mt-6 overflow-hidden bg-[var(--fe-sand)] text-black">
            <div aria-hidden="true" className="h-2.5 w-full border-b-[3px] border-black bg-[var(--fe-yellow)]" />
            <div className="p-5 sm:p-7 md:p-8">
              <p className="font-display text-[9px] tracking-wider text-[var(--fe-indigo)]">{stageLabel}</p>
              <h2 className="mt-3 text-base font-bold leading-relaxed text-black sm:text-lg md:text-xl">{questionTitle}</h2>
              {mode === "stage2" && (
                <p className="mt-2.5 text-xs font-medium text-[var(--fe-muted)]">
                  Pilih <strong>1 pilihan utama (wajib)</strong> dan opsional <strong>1 pilihan kedua (cadangan)</strong>. Klik ulang untuk membatalkan.
                </p>
              )}
            </div>
          </div>

          {/* Stage 1: Likert 0–4 ramah sentuh */}
          {mode === "stage1" && (
            <div role="group" aria-label={`Skala minat soal ${questionIndex + 1}`} className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-5 sm:gap-3">
              {likertOptions.map((opt, idx) => {
                const isSelected = selectedLikert === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectLikert?.(opt.value as Likert)}
                    className={`flex min-h-[52px] cursor-pointer items-center gap-3 border-[3px] border-black px-3.5 py-3 text-left transition-transform sm:min-h-[96px] sm:flex-col sm:justify-center sm:text-center ${
                      isSelected ? "-translate-y-0.5 bg-[var(--fe-sand)] text-black shadow-[4px_4px_0_#000]" : "bg-white text-black shadow-[3px_3px_0_#000] hover:bg-[var(--fe-cream-light)] active:translate-y-[1px]"
                    }`}
                  >
                    <span style={{ backgroundColor: LIKERT_BADGE_COLORS[idx] ?? "#ffe77a" }} className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-black font-display text-xs text-black">
                      {opt.value}
                    </span>
                    <span className="text-xs font-bold leading-snug text-black">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Stage 2: Pilih 1 utama + opsional 1 cadangan (tanpa duplikat majorId) */}
          {mode === "stage2" && stage2Item && (
            <div role="group" aria-label={`Pilihan penentuan jurusan soal ${questionIndex + 1}`} className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-4">
              {stage2Item.options.map((opt, idx) => {
                const pickIndex = selectedPicks.indexOf(opt.majorId);
                const rank = pickIndex === 0 ? 1 : pickIndex === 1 ? 2 : undefined;
                return (
                  <QuizOption
                    key={opt.majorId}
                    label={opt.text}
                    badgeText={rank ? String(rank) : String.fromCharCode(65 + idx)}
                    badgeBg={rank === 1 ? "#28c24e" : rank === 2 ? "#f5cb43" : "#9ab5ff"}
                    badgeColor={rank === 1 ? "#ffffff" : "#000000"}
                    selected={rank !== undefined}
                    rank={rank}
                    onSelect={() => onTogglePick?.(opt.majorId)}
                  />
                );
              })}
            </div>
          )}

          {/* Tie-breaker: Pilih 1 dari jurusan yang seri */}
          {mode === "tiebreaker" && (
            <div role="group" aria-label="Pilihan penentu jurusan seri" className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-4">
              {tieMajors.map((major, idx) => (
                <QuizOption key={major.id} label={`${major.name} — ${major.reason}`} badgeText={String.fromCharCode(65 + idx)} badgeBg="#ffe77a" selected={selectedTieMajorId === major.id} onSelect={() => onSelectTie?.(major.id)} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Grass / Dirt Divider */}
      <div aria-hidden="true" className="pixel-ground-strip shrink-0" />

      {/* Lower Indigo Action Bar */}
      <section className="bg-[var(--fe-indigo)] px-4 py-6 text-white md:px-6 md:py-7">
        <div className="mx-auto flex max-w-4xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={onPrev} className="pixel-btn !min-h-[44px] bg-[var(--fe-sand)] !px-4 !text-[9px] text-black">
              ← SOAL SEBELUMNYA
            </button>
            <button type="button" onClick={onRestart} className="cursor-pointer text-xs text-white/80 underline underline-offset-4 hover:text-white">
              Reset Kuis
            </button>
          </div>

          <button type="button" onClick={onNext} disabled={!canProceed} className={`pixel-btn w-full sm:w-auto sm:min-w-[210px] ${isLast || mode === "tiebreaker" ? "pixel-btn-green" : "pixel-btn-yellow"}`}>
            {nextLabel}
          </button>
        </div>
      </section>
    </div>
  );
}
