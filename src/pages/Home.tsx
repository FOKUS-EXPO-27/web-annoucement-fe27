import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import CampusModal from "../components/campus/CampusModal";
import {
  CATEGORY_META,
  getBoothLabel,
  getCampusInitials,
} from "../components/campus/campusHelpers";
import About from "../components/home/About";
import BannerCTA from "../components/home/BannerCTA";
import EventMap from "../components/home/Eventmap";
import Hero from "../components/home/Hero";
import Merchandise from "../components/home/Merchandise";
import Rundown from "../components/home/Rundown";
import Sponsors from "../components/home/Sponsors";
import { universities } from "../data/universities";
import { filterCampus } from "../lib/filterCampus";
import type { CampusCategory, University } from "../types/fe27";

const HOME_FILTER_CATEGORIES: Array<{ id: CampusCategory | "ALL"; label: string }> = [
  { id: "ALL", label: "SEMUA" },
  { id: "NEGERI", label: "NEGERI" },
  { id: "SWASTA", label: "SWASTA" },
  { id: "KEDINASAN", label: "KEDINASAN" },
  { id: "LUAR NEGERI", label: "LUAR NEGERI" },
];

export default function Home() {
  const [activeCampus, setActiveCampus] = useState<University | null>(null);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CampusCategory | "ALL">("ALL");
  const [brokenLogoIds, setBrokenLogoIds] = useState<Record<number, boolean>>({});

  const filteredCampuses = useMemo(
    () =>
      filterCampus(universities, {
        keyword: query,
        category: selectedCategory,
      }),
    [query, selectedCategory],
  );

  return (
    <>
      <Hero />
      <About />
      <Sponsors />
      <EventMap />

      {/* 03 / Inventory Kampus (#kampus) — persis Desktop/Home.png & Mobile/Home.png */}
      <section
        id="kampus"
        className="border-t-2 border-dashed border-black/25 bg-white py-14 text-black md:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <p className="font-display text-[10px] tracking-wider text-[var(--fe-indigo)]">
            03 / INVENTORY KAMPUS
          </p>
          <h2 className="font-display mt-2.5 text-xl leading-snug text-black sm:text-2xl md:text-[28px]">
            KAMPUS PARTISIPAN
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[var(--fe-muted)]">
            Cari nama kampus dan catat kode booth-nya.
          </p>

          {/* Search Bar + Filter Chips + Counter */}
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex w-full max-w-md items-center gap-2.5 border-[3px] border-black bg-[var(--fe-cream-light)] px-3.5 py-2.5 shadow-[3px_3px_0_#000]">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                aria-hidden="true"
                className="shrink-0 text-[var(--fe-indigo)]"
              >
                <circle cx="11" cy="11" r="7" />
                <line x1="20" y1="20" x2="16.2" y2="16.2" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari nama atau jurusan kampus..."
                aria-label="Cari kampus partisipan"
                className="w-full bg-transparent text-xs text-black placeholder:text-[var(--fe-muted)] focus:outline-none sm:text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {HOME_FILTER_CATEGORIES.map((option) => {
                const isActive = selectedCategory === option.id;
                const meta = option.id === "ALL" ? null : CATEGORY_META[option.id];
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(option.id)}
                    style={isActive && meta ? { backgroundColor: meta.bg, color: meta.text } : undefined}
                    className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 border-2 border-black px-3 py-1 font-display text-[8px] whitespace-nowrap transition-transform sm:text-[9px] ${
                      isActive
                        ? meta
                          ? "shadow-[0_2px_0_#000]"
                          : "bg-black text-white shadow-[0_2px_0_#000]"
                        : "bg-white text-black hover:bg-[var(--fe-sand)]"
                    }`}
                  >
                    {!isActive && meta && (
                      <span
                        className="inline-block h-2.5 w-2.5 border border-black"
                        style={{ backgroundColor: meta.bg }}
                        aria-hidden="true"
                      />
                    )}
                    {option.label}
                  </button>
                );
              })}
              <span className="ml-1 font-display text-[8px] text-[var(--fe-muted)]">
                {filteredCampuses.length} KAMPUS
              </span>
            </div>
          </div>

          {/* Daftar Baris Ringkas 2 Kolom Desktop / 1 Kolom Mobile */}
          {filteredCampuses.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-2">
              {filteredCampuses.map((campus) => {
                const isBroken = !campus.logo || Boolean(brokenLogoIds[campus.id]);
                const meta = CATEGORY_META[campus.category];
                const initials = getCampusInitials(campus.name);
                const boothLabel = getBoothLabel(campus);

                return (
                  <div
                    key={campus.id}
                    className="flex items-center justify-between gap-3 border-b-2 border-dashed border-black/30 py-3.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-black bg-[var(--fe-indigo)] p-1 text-white">
                        {isBroken ? (
                          <span
                            className={`font-display text-center leading-tight ${
                              initials.length > 4 ? "text-[6.5px]" : "text-[8px]"
                            }`}
                          >
                            {initials}
                          </span>
                        ) : (
                          <img
                            src={campus.logo}
                            alt={`Logo ${campus.name}`}
                            loading="lazy"
                            onError={() =>
                              setBrokenLogoIds((prev) => ({ ...prev, [campus.id]: true }))
                            }
                            className="max-h-full max-w-full bg-white object-contain p-0.5"
                          />
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-display text-[11px] text-black">
                            {initials}
                          </span>
                          <span
                            className={`border border-black px-1.5 py-0.5 font-display text-[7px] ${
                              campus.status === "OFFLINE"
                                ? "bg-[var(--fe-sand)] text-black"
                                : "bg-[var(--fe-indigo)] text-white"
                            }`}
                          >
                            {boothLabel}
                          </span>
                          <span
                            style={{ backgroundColor: meta.bg, color: meta.text }}
                            className="hidden border border-black px-1.5 py-0.5 font-display text-[7px] sm:inline-block"
                          >
                            {meta.label}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-[var(--fe-muted)]">
                          {campus.name}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveCampus(campus)}
                      className="pixel-btn pixel-btn-yellow !min-h-[40px] shrink-0 !px-3 !py-1.5 !text-[8px] sm:!px-4 sm:!text-[9px]"
                    >
                      <span className="sm:hidden">DETAIL</span>
                      <span className="hidden sm:inline">LIHAT DETAIL</span>
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="pixel-box mt-8 bg-[var(--fe-cream-light)] p-8 text-center">
              <p className="font-display text-xs text-black">KAMPUS TIDAK DITEMUKAN</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("ALL");
                }}
                className="pixel-btn pixel-btn-yellow mt-4 !text-[9px]"
              >
                RESET FILTER
              </button>
            </div>
          )}

          <div className="mt-8 flex justify-center md:justify-end">
            <Link
              to="/kampus"
              className="font-display inline-flex items-center gap-2 text-[10px] text-[var(--fe-indigo)] hover:underline"
            >
              LIHAT DIREKTORI LENGKAP →
            </Link>
          </div>
        </div>
      </section>

      <Rundown />
      <Merchandise />
      <BannerCTA />

      <CampusModal campus={activeCampus} onClose={() => setActiveCampus(null)} />
    </>
  );
}
