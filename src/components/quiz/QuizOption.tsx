interface QuizOptionProps {
  label: string;
  badgeText?: string;
  badgeBg?: string;
  badgeColor?: string;
  selected: boolean;
  rank?: 1 | 2;
  onSelect: () => void;
}

export default function QuizOption({
  label,
  badgeText,
  badgeBg = "#9ab5ff",
  badgeColor = "#000000",
  selected,
  rank,
  onSelect,
}: QuizOptionProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`flex min-h-[56px] w-full cursor-pointer items-center gap-3.5 border-[3px] border-black px-4 py-3 text-left transition-transform ${
        selected
          ? "-translate-y-0.5 bg-[var(--fe-sand)] text-black shadow-[4px_4px_0_#000]"
          : "bg-white text-black shadow-[3px_3px_0_#000] hover:bg-[var(--fe-cream-light)] active:translate-y-[1px]"
      }`}
    >
      {badgeText && (
        <span
          aria-hidden="true"
          style={{ backgroundColor: badgeBg, color: badgeColor }}
          className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-black font-display text-xs"
        >
          {badgeText}
        </span>
      )}

      <span className="flex-1 text-xs font-semibold leading-relaxed sm:text-sm">
        {label}
      </span>

      {rank === 1 && (
        <span className="shrink-0 border-2 border-black bg-[var(--fe-green)] px-2 py-0.5 font-display text-[8px] text-white">
          1 · UTAMA
        </span>
      )}
      {rank === 2 && (
        <span className="shrink-0 border-2 border-black bg-[var(--fe-yellow)] px-2 py-0.5 font-display text-[8px] text-black">
          2 · CADANGAN
        </span>
      )}
      {!rank && selected && (
        <span aria-hidden="true" className="font-display shrink-0 text-[10px] text-black">
          ◄
        </span>
      )}
    </button>
  );
}
