import { useState } from "react";
import type { University } from "../../types/fe27";
import { CATEGORY_META, getBoothLabel, getCampusInitials } from "./campusHelpers";

interface CampusCardProps {
  campus: University;
  onSelect: (campus: University) => void;
}

export default function CampusCard({ campus, onSelect }: CampusCardProps) {
  const [brokenLogoId, setBrokenLogoId] = useState<number | null>(null);
  const logoError = !campus.logo || brokenLogoId === campus.id;
  const categoryMeta = CATEGORY_META[campus.category];
  const initials = getCampusInitials(campus.name);
  const boothLabel = getBoothLabel(campus);
  const visibleMajors = campus.majors.slice(0, 3);
  const extraMajorsCount = Math.max(0, campus.majors.length - 3);
  const locationText = campus.location || "Info lokasi segera hadir";

  return (
    <article className="pixel-box flex h-full flex-col bg-white p-4 text-[var(--fe-ink)] transition-transform hover:-translate-y-0.5 sm:p-5">
      {/* Baris Atas: Logo + Badge Kategori & Mode */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center border-2 border-[var(--fe-ink)] bg-[#fffaf0] p-1.5">
          {logoError ? (
            <span
              className={`font-display text-center leading-tight text-[var(--fe-indigo)] ${
                initials.length > 5 ? "text-[7px]" : "text-[9px]"
              }`}
            >
              {initials}
            </span>
          ) : (
            /* Jangan beri .pixel-sprite agar logo kampus WebP tetap halus */
            <img
              src={campus.logo}
              alt={`Logo ${campus.name}`}
              loading="lazy"
              onError={() => setBrokenLogoId(campus.id)}
              className="max-h-full max-w-full object-contain"
            />
          )}
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <span
            style={{ backgroundColor: categoryMeta.bg, color: categoryMeta.text }}
            className="inline-block border-2 border-[var(--fe-ink)] px-2 py-0.5 font-display text-[8px] whitespace-nowrap"
          >
            {categoryMeta.label}
          </span>
          <span
            className={`inline-block border-2 border-[var(--fe-ink)] px-2 py-0.5 font-display text-[8px] whitespace-nowrap ${
              campus.status === "OFFLINE"
                ? "bg-[var(--fe-sand)] text-[var(--fe-ink)]"
                : "bg-[var(--fe-indigo)] text-white"
            }`}
          >
            {boothLabel}
          </span>
        </div>
      </div>

      {/* Nama & Kota */}
      <div className="mt-4">
        <h3 className="font-display text-xs leading-relaxed text-[var(--fe-ink)] sm:text-[13px]">
          {campus.name}
        </h3>
        <p className="mt-1 text-xs font-medium text-[var(--fe-muted)]">{locationText}</p>
      </div>

      {/* Cuplikan Prodi / Fallback Parsial */}
      <div className="mt-4 flex-1">
        {campus.majors.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {visibleMajors.map((major) => (
              <span
                key={major}
                className="border border-[var(--fe-ink)]/40 bg-[#fffaf0] px-2 py-0.5 text-[11px] font-medium text-[var(--fe-ink)]"
              >
                {major}
              </span>
            ))}
            {extraMajorsCount > 0 && (
              <span className="border border-dashed border-[var(--fe-ink)]/50 px-2 py-0.5 text-[11px] font-semibold text-[var(--fe-muted)]">
                +{extraMajorsCount} lagi
              </span>
            )}
          </div>
        ) : (
          <p className="border-2 border-dashed border-[var(--fe-ink)]/30 bg-[var(--fe-sand)]/50 px-3 py-2 text-xs text-[var(--fe-muted)]">
            Info lengkap segera hadir.
          </p>
        )}
      </div>

      {/* Tombol Detail selalu sejajar rata bawah */}
      <button
        type="button"
        onClick={() => onSelect(campus)}
        className="pixel-btn pixel-btn-blue mt-5 w-full !text-[10px]"
      >
        LIHAT DETAIL
      </button>
    </article>
  );
}
