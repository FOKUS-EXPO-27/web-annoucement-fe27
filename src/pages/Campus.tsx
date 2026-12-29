import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import CampusCard from "../components/campus/CampusCard";
import CampusFilter from "../components/campus/CampusFilter";
import CampusModal from "../components/campus/CampusModal";
import CampusSearch from "../components/campus/CampusSearch";
import { universities } from "../data/universities";
import { filterCampus } from "../lib/filterCampus";
import type { CampusCategory, CampusStatus, University } from "../types/fe27";

export default function Campus() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CampusCategory | "ALL">("ALL");
  const [selectedMode, setSelectedMode] = useState<CampusStatus | "ALL">("ALL");
  const [activeCampus, setActiveCampus] = useState<University | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredCampuses = useMemo(
    () =>
      filterCampus(universities, {
        keyword: query,
        category: selectedCategory,
        status: selectedMode,
      }),
    [query, selectedCategory, selectedMode],
  );

  const hasActiveFilter =
    query.trim().length > 0 || selectedCategory !== "ALL" || selectedMode !== "ALL";

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("ALL");
    setSelectedMode("ALL");
  };

  return (
    <div className="bg-[var(--fe-sand)] pb-16 text-[var(--fe-ink)] md:pb-24">
      {/* Header Halaman /kampus */}
      <section className="border-b-4 border-[var(--fe-ink)] bg-[var(--fe-indigo)] py-10 text-white md:py-14">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Link to="/" className="inline-flex items-center gap-1.5 font-display text-[10px] text-[var(--fe-yellow)] hover:underline">
            ◀ KEMBALI KE BERANDA
          </Link>
          <p className="font-display mt-4 text-[10px] tracking-wider text-white/80">DIREKTORI KAMPUS</p>
          <h1 className="font-display mt-2 text-2xl leading-snug text-white sm:text-3xl md:text-[34px]">DAFTAR KAMPUS FE27</h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-white/85 md:text-[15px]">
            Cari dan saring kampus partisipan berdasarkan kategori maupun mode kehadiran booth untuk merencanakan rute kunjunganmu di hari-H.
          </p>
        </div>
      </section>

      {/* Kontrol Search & Filter */}
      <section className="mx-auto max-w-6xl px-4 pt-8 md:px-6 md:pt-10">
        <div className="pixel-box space-y-5 bg-white p-4 sm:p-5">
          <CampusSearch value={query} onChange={setQuery} />
          <CampusFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedMode={selectedMode}
            onModeChange={setSelectedMode}
            totalShown={filteredCampuses.length}
            totalAll={universities.length}
            hasActiveFilter={hasActiveFilter}
            onReset={resetFilters}
          />
        </div>

        {/* Grid Kartu Kampus / Empty State */}
        {filteredCampuses.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {filteredCampuses.map((campus) => (
              <CampusCard key={campus.id} campus={campus} onSelect={setActiveCampus} />
            ))}
          </div>
        ) : (
          <div className="pixel-box mt-8 bg-white px-6 py-12 text-center">
            <p className="font-display text-sm text-[var(--fe-ink)]">KAMPUS TIDAK DITEMUKAN</p>
            <p className="mx-auto mt-2.5 max-w-md text-sm text-[var(--fe-muted)]">
              Tidak ada kampus yang cocok dengan kata kunci atau filter yang dipilih. Coba ganti kata kunci atau reset filter.
            </p>
            <button type="button" onClick={resetFilters} className="pixel-btn pixel-btn-yellow mt-6">
              RESET FILTER
            </button>
          </div>
        )}

        {/* Ajakan kecil ke Kuesioner Jurusan */}
        <div className="pixel-box mt-12 flex flex-col items-center justify-between gap-4 bg-[var(--fe-navy)] px-6 py-6 text-center text-white sm:flex-row sm:text-left">
          <div>
            <p className="font-display text-xs text-[var(--fe-yellow)]">BELUM YAKIN MAU KUNJUNGI KAMPUS MANA?</p>
            <p className="mt-1 text-xs text-white/80 sm:text-sm">Coba kuis singkat untuk melihat rekomendasi klaster minat dan prodi yang cocok.</p>
          </div>
          <Link to="/jurusan" className="pixel-btn pixel-btn-yellow w-full shrink-0 sm:w-auto">
            ★ TEMUKAN JURUSAN
          </Link>
        </div>
      </section>

      <CampusModal campus={activeCampus} onClose={() => setActiveCampus(null)} />
    </div>
  );
}
