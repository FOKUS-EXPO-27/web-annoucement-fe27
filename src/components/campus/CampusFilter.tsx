import type { CampusCategory, CampusStatus } from "../../types/fe27";
import { CATEGORY_META } from "./campusHelpers";

const CATEGORY_OPTIONS: Array<{ id: CampusCategory | "ALL"; label: string }> = [
  { id: "ALL", label: "SEMUA" },
  { id: "NEGERI", label: "NEGERI" },
  { id: "SWASTA", label: "SWASTA" },
  { id: "KEDINASAN", label: "KEDINASAN" },
  { id: "LUAR NEGERI", label: "LUAR NEGERI" },
];

const MODE_OPTIONS: Array<{ id: CampusStatus | "ALL"; label: string }> = [
  { id: "ALL", label: "SEMUA MODE" },
  { id: "OFFLINE", label: "OFFLINE" },
  { id: "ONLINE", label: "ONLINE" },
];

interface CampusFilterProps {
  selectedCategory: CampusCategory | "ALL";
  onCategoryChange: (category: CampusCategory | "ALL") => void;
  selectedMode: CampusStatus | "ALL";
  onModeChange: (mode: CampusStatus | "ALL") => void;
  totalShown: number;
  totalAll: number;
  hasActiveFilter: boolean;
  onReset: () => void;
}

export default function CampusFilter({
  selectedCategory,
  onCategoryChange,
  selectedMode,
  onModeChange,
  totalShown,
  totalAll,
  hasActiveFilter,
  onReset,
}: CampusFilterProps) {
  return (
    <div className="space-y-4">
      {/* Baris Kategori (wrap rapi agar semua kategori terlihat di mobile) */}
      <div role="group" aria-label="Filter kategori kampus" className="flex flex-wrap items-center gap-2 pb-1">
        {CATEGORY_OPTIONS.map((option) => {
          const isActive = selectedCategory === option.id;
          const meta = option.id === "ALL" ? null : CATEGORY_META[option.id];

          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onCategoryChange(option.id)}
              style={isActive && meta ? { backgroundColor: meta.bg, color: meta.text } : undefined}
              className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 border-2 border-[var(--fe-ink)] px-3.5 py-1.5 font-display text-[9px] whitespace-nowrap transition-transform sm:text-[10px] ${
                isActive
                  ? meta
                    ? "shadow-[0_3px_0_var(--fe-ink)]"
                    : "bg-[var(--fe-navy)] text-white shadow-[0_3px_0_var(--fe-ink)]"
                  : "bg-white text-[var(--fe-ink)] hover:bg-[#fffaf0]"
              }`}
            >
              {!isActive && meta && (
                <span
                  className="inline-block h-2.5 w-2.5 border border-[var(--fe-ink)]"
                  style={{ backgroundColor: meta.bg }}
                  aria-hidden="true"
                />
              )}
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Baris Mode + Jumlah Hasil + Reset */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter kehadiran booth" className="flex flex-wrap items-center gap-2">
          {MODE_OPTIONS.map((mode) => {
            const isActive = selectedMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onModeChange(mode.id)}
                className={`min-h-[44px] cursor-pointer border-2 border-[var(--fe-ink)] px-3 py-1.5 font-display text-[9px] transition-colors ${
                  isActive
                    ? "bg-[var(--fe-ink)] text-white"
                    : "bg-[var(--fe-sand)] text-[var(--fe-ink)] hover:bg-white"
                }`}
              >
                {mode.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <p className="text-xs font-semibold text-[var(--fe-muted)]">
            Menampilkan <span className="font-bold text-[var(--fe-ink)]">{totalShown}</span> dari {totalAll} kampus
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={onReset}
              className="cursor-pointer border-2 border-[var(--fe-ink)] bg-white px-2.5 py-1 font-display text-[8px] text-[var(--fe-coral)] hover:bg-[#fffaf0]"
            >
              RESET
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
