interface QuizProgressProps {
  current: number;
  total: number;
  stageLabel?: string;
}

export default function QuizProgress({ current, total, stageLabel }: QuizProgressProps) {
  const safeTotal = Math.max(1, total);
  const clampedCurrent = Math.min(Math.max(1, current), safeTotal);
  const percent = Math.round((clampedCurrent / safeTotal) * 100);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-lg text-[#d97679] drop-shadow-[2px_2px_0_#000]" aria-hidden="true">
        ♥
      </span>
      <div className="flex flex-col gap-0.5">
        {stageLabel && (
          <span className="font-display text-[7px] tracking-wider text-[var(--fe-indigo)]">
            {stageLabel}
          </span>
        )}
        <span className="font-display text-[11px] tracking-wider text-black sm:text-xs">
          SOAL {clampedCurrent} / {safeTotal}
        </span>
      </div>

      {/* Bar progres blok untuk 20 soal atau segmen kotak untuk <=10 soal */}
      {safeTotal <= 10 ? (
        <div
          role="progressbar"
          aria-label="Progres kuesioner jurusan"
          aria-valuenow={clampedCurrent}
          aria-valuemin={1}
          aria-valuemax={safeTotal}
          className="flex items-center gap-1"
        >
          {Array.from({ length: safeTotal }).map((_, idx) => (
            <div
              key={idx}
              className={`h-3.5 w-4 border-2 border-black transition-colors sm:w-5 ${
                idx < clampedCurrent ? "bg-[var(--fe-yellow)]" : "bg-white"
              }`}
            />
          ))}
        </div>
      ) : (
        <div
          role="progressbar"
          aria-label="Progres kuesioner jurusan"
          aria-valuenow={clampedCurrent}
          aria-valuemin={1}
          aria-valuemax={safeTotal}
          className="h-4 w-36 border-2 border-black bg-white p-0.5 sm:w-44"
        >
          <div
            style={{ width: `${percent}%` }}
            className="h-full bg-[var(--fe-yellow)] transition-[width] duration-200"
          />
        </div>
      )}
    </div>
  );
}
