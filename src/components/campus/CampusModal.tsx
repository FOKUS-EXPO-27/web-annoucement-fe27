import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { University } from "../../types/fe27";
import { CATEGORY_META, formatBooth, getBoothLabel, getCampusInitials } from "./campusHelpers";

interface CampusModalProps {
  campus: University | null;
  onClose: () => void;
}

const MAJOR_CLUSTER_BADGE = [
  { key: "TECH", bg: "#9ab5ff", text: "#000000" },
  { key: "BIZ", bg: "#ffe77a", text: "#000000" },
  { key: "HEALTH", bg: "#28c24e", text: "#000000" },
  { key: "SOC", bg: "#d86c70", text: "#ffffff" },
  { key: "ART", bg: "#f4b48e", text: "#000000" },
];

function inferClusterBadge(major: string, index: number) {
  const m = major.toLowerCase();
  if (m.includes("info") || m.includes("komp") || m.includes("elektr") || m.includes("perangkat") || m.includes("computer")) {
    return MAJOR_CLUSTER_BADGE[0];
  }
  if (m.includes("bisnis") || m.includes("manajemen") || m.includes("akuntan") || m.includes("ekonom") || m.includes("keuangan")) {
    return MAJOR_CLUSTER_BADGE[1];
  }
  if (m.includes("dokter") || m.includes("rawat") || m.includes("biomed") || m.includes("kesehatan")) {
    return MAJOR_CLUSTER_BADGE[2];
  }
  if (m.includes("psiko") || m.includes("hukum") || m.includes("pembangunan") || m.includes("komunikasi") || m.includes("aset")) {
    return MAJOR_CLUSTER_BADGE[3];
  }
  if (m.includes("desain") || m.includes("dkv") || m.includes("arsitek")) {
    return MAJOR_CLUSTER_BADGE[4];
  }
  return MAJOR_CLUSTER_BADGE[index % MAJOR_CLUSTER_BADGE.length];
}

export default function CampusModal({ campus, onClose }: CampusModalProps) {
  const [brokenLogoId, setBrokenLogoId] = useState<number | null>(null);

  useEffect(() => {
    if (!campus) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [campus, onClose]);

  if (!campus) return null;

  const logoError = !campus.logo || brokenLogoId === campus.id;
  const categoryMeta = CATEGORY_META[campus.category];
  const initials = getCampusInitials(campus.name);
  const boothFormatted = formatBooth(campus.booth);
  const boothLabel = getBoothLabel(campus);
  const isIncomplete = !campus.description || campus.majors.length === 0;
  const websiteUrl = campus.website || "";

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="campus-modal-title" onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1117]/75 p-3 sm:p-5">
      <div onClick={(e) => e.stopPropagation()} className="pixel-box flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden bg-[var(--fe-sand)] text-black">
        <div aria-hidden="true" className="h-2 w-full shrink-0 border-b-2 border-black bg-[var(--fe-periwinkle)]" />
        {/* Header Indigo — badge kuning BOOTH overlap di perbatasan bawah-kanan header–body */}
        <div className="relative flex items-start justify-between gap-4 border-b-[3px] border-black bg-[var(--fe-indigo)] px-4 pt-4 pb-6 text-white sm:px-6 sm:pt-5 sm:pb-7">
          <div className="flex items-start gap-3.5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center border-[3px] border-black bg-white p-1.5 sm:h-16 sm:w-16">
              {logoError ? (
                <span className={`font-display text-center leading-tight text-[var(--fe-indigo)] ${initials.length > 5 ? "text-[7px]" : "text-[9px]"}`}>{initials}</span>
              ) : (
                <img src={campus.logo} alt={`Logo ${campus.name}`} onError={() => setBrokenLogoId(campus.id)} className="max-h-full max-w-full object-contain" />
              )}
            </div>

            <div>
              <p className="font-display text-[8px] tracking-wider text-[var(--fe-yellow)]">GUILD PROFIL / {initials}</p>
              <h2 id="campus-modal-title" className="font-display mt-1.5 text-xs leading-relaxed text-white sm:text-sm">
                {campus.name}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span style={{ backgroundColor: categoryMeta.bg, color: categoryMeta.text }} className="inline-block border-2 border-black px-2 py-0.5 font-display text-[8px]">
                  {categoryMeta.label}
                </span>
                {campus.status === "ONLINE" && <span className="inline-block border-2 border-black bg-white px-2 py-0.5 font-display text-[8px] text-[var(--fe-indigo)]">ONLINE</span>}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail kampus"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border-[3px] border-black bg-[var(--fe-coral)] font-display text-sm text-black shadow-[0_3px_0_#000] active:translate-y-[2px]"
          >
            X
          </button>

          {/* Badge kuning BOOTH overlap di perbatasan bawah-kanan header–body */}
          <span
            className={`absolute right-4 -bottom-3.5 z-10 inline-flex items-center gap-1.5 border-[3px] border-black px-3 py-1 font-display text-[9px] shadow-[2px_2px_0_#000] sm:right-6 ${
              campus.status === "OFFLINE" ? "bg-[var(--fe-yellow)] text-black" : "bg-white text-[var(--fe-indigo)]"
            }`}
          >
            {campus.status === "OFFLINE" && (
              <svg width="10" height="12" viewBox="0 0 7 9" shapeRendering="crispEdges" aria-hidden="true">
                <rect x="2" y="0" width="3" height="1" fill="#000" />
                <rect x="1" y="1" width="5" height="1" fill="#000" />
                <rect x="0" y="2" width="7" height="3" fill="#000" />
                <rect x="1" y="5" width="5" height="1" fill="#000" />
                <rect x="2" y="6" width="3" height="1" fill="#000" />
                <rect x="3" y="7" width="1" height="2" fill="#000" />
                <rect x="2" y="1" width="3" height="5" fill="#d97679" />
                <rect x="1" y="2" width="5" height="3" fill="#d97679" />
                <rect x="3" y="6" width="1" height="1" fill="#d97679" />
                <rect x="2" y="2" width="1" height="1" fill="#ffe77a" />
                <rect x="3" y="3" width="1" height="1" fill="#a54a49" />
              </svg>
            )}
            {boothLabel}
          </span>
        </div>

        {/* Body 2 Kolom Desktop (Kiri Peach/Salmon, Kanan Krem) tanpa garis vertikal hitam pemisah */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-[0.82fr_1.18fr]">
          {/* Kolom Kiri: Ringkasan Cepat */}
          <div className="space-y-4 bg-[#f2bfa0] px-4 pt-7 pb-5 sm:px-6">
            <h3 className="font-display text-[10px] tracking-wider text-black">RINGKASAN CEPAT</h3>

            <div>
              <p className="font-display text-[8px] text-[var(--fe-indigo)]">LOKASI KAMPUS</p>
              <p className="mt-1 text-xs font-semibold text-black">{campus.location || "Segera diperbarui"}</p>
            </div>

            {campus.status === "OFFLINE" ? (
              <div>
                <p className="font-display text-[8px] text-[var(--fe-indigo)]">BOOTH HARI-H</p>
                <p className="mt-1 text-xs font-bold text-black">{boothFormatted ? `${boothFormatted} · Graha Wicaksana Abdi Negara` : "Nomor booth menyusul"}</p>
              </div>
            ) : (
              <div>
                <p className="font-display text-[8px] text-[var(--fe-indigo)]">PARTISIPAN ONLINE</p>
                <p className="mt-1 text-xs leading-relaxed text-black/85">Tidak memiliki booth fisik di venue. Info lengkap dapat diakses melalui tautan resmi.</p>
              </div>
            )}

            <div className="pt-1 text-[11px] leading-relaxed text-black/80">
              <p className="font-display mb-1 text-[8px] text-[var(--fe-indigo)]">CATATAN</p>
              {isIncomplete ? "Info lengkap kampus ini segera hadir dan diperbarui menjelang hari-H." : "Kuota tiap prodi bisa berubah. Cek info terbaru di laman resmi kampus."}
            </div>
          </div>

          {/* Kolom Kanan: Program Studi di Booth */}
          <div className="bg-[var(--fe-sand)] px-4 pt-7 pb-5 sm:px-6">
            <h3 className="font-display text-[10px] tracking-wider text-black">PROGRAM STUDI DI BOOTH</h3>
            <p className="mt-1 text-xs text-[var(--fe-muted)]">{campus.description || "Informasi deskripsi dan prodi kampus segera diperbarui."}</p>

            {campus.majors.length > 0 ? (
              <ul className="mt-4 divide-y-2 divide-dashed divide-black/25 border-t-2 border-dashed border-black/25">
                {campus.majors.map((major, idx) => {
                  const badge = inferClusterBadge(major, idx);
                  return (
                    <li key={major} className="flex items-center justify-between gap-3 py-2.5 text-xs font-semibold text-black sm:text-sm">
                      <span>{major}</span>
                      <span style={{ backgroundColor: badge.bg, color: badge.text }} className="shrink-0 border border-black px-2 py-0.5 font-display text-[7px]">
                        {badge.key}
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-4 border-2 border-dashed border-black/30 bg-white/60 px-4 py-3 text-xs text-[var(--fe-muted)]">Daftar program studi segera hadir.</p>
            )}
          </div>
        </div>

        {/* Footer Aksi */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t-[3px] border-black bg-[var(--fe-sand)] px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            {campus.status === "OFFLINE" && (
              <Link to="/#denah" onClick={onClose} className="pixel-btn pixel-btn-green !min-h-[42px] !px-4 !text-[9px]">
                LIHAT DI DENAH
              </Link>
            )}
            {websiteUrl && (
              <a href={websiteUrl} target="_blank" rel="noreferrer" className="pixel-btn pixel-btn-yellow !min-h-[42px] !px-4 !text-[9px]">
                WEBSITE RESMI
              </a>
            )}
          </div>

          <span className="hidden font-display text-[8px] text-[var(--fe-indigo)] sm:inline">
            {campus.status === "ONLINE" ? "INFO ONLINE" : boothFormatted ? `${boothFormatted} / GRAHA WICAKSANA ABDI NEGARA` : "GRAHA WICAKSANA ABDI NEGARA"}
          </span>
        </div>
      </div>
    </div>
  );
}
