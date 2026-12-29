import { useEffect, useState } from "react";

type MapCategory = "SEMUA" | "NEGERI" | "SWASTA" | "KEDINASAN" | "LUAR_NEGERI";

interface LegendItem {
  id: MapCategory;
  label: string;
  bg: string;
  text: string;
}

const MAP_LEGEND: LegendItem[] = [
  { id: "SEMUA", label: "SEMUA", bg: "var(--fe-ink)", text: "#f5cb43" },
  { id: "NEGERI", label: "NEGERI", bg: "var(--fe-blue)", text: "#ffffff" },
  { id: "SWASTA", label: "SWASTA", bg: "var(--fe-coral)", text: "#ffffff" },
  {
    id: "KEDINASAN",
    label: "KEDINASAN",
    bg: "var(--fe-yellow)",
    text: "var(--fe-ink)",
  },
  {
    id: "LUAR_NEGERI",
    label: "LUAR NEGERI",
    bg: "var(--fe-green)",
    text: "#ffffff",
  },
];

const VENUE_INFO = {
  name: "Graha Wicaksana Abdi Negara",
  address: "Sumenep, Jawa Timur",
  mapsUrl: "https://maps.app.goo.gl/MjALbjNCvcfLLWzU7",
  embedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3851.675804813877!2d113.86281191045231!3d-7.014461868681378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd9e42ed910334f%3A0x877ebf4921663c31!2sGraha%20Wicaksana%20Abdi%20Negara%20(KORPRI)%20Sumenep!5e1!3m2!1sid!2sid!4v1798167076459!5m2!1sid!2sid",
  denahImage: "/images/denah/denah-hari-h.webp",
};

function getCategoryStyle(category: Exclude<MapCategory, "SEMUA">) {
  const found = MAP_LEGEND.find((item) => item.id === category);
  return {
    backgroundColor: found?.bg ?? "var(--fe-blue)",
    color: found?.text ?? "#ffffff",
  };
}

function DenahSchematic({ activeCategory, compact = false }: { activeCategory: MapCategory; compact?: boolean }) {
  const rowA = [
    { code: "A01 ITS", category: "NEGERI" as const },
    { code: "A02 UNAIR", category: "NEGERI" as const },
    { code: "A03 UB", category: "NEGERI" as const },
  ];
  const rowB = [
    { code: "B01 UM", category: "NEGERI" as const },
    { code: "B02 UNESA", category: "NEGERI" as const },
    { code: "B03 UTM", category: "NEGERI" as const },
  ];
  const sideSlots: Array<{ label: string; sub: string; category: Exclude<MapCategory, "SEMUA"> }> = [
    { label: "SWASTA", sub: "Slot contoh · belum final", category: "SWASTA" },
    { label: "KEDINASAN", sub: "Slot contoh · belum final", category: "KEDINASAN" },
    { label: "LUAR NEGERI", sub: "Slot contoh · belum final", category: "LUAR_NEGERI" },
  ];

  return (
    <div className={`w-full border-2 border-black bg-white ${compact ? "p-3 sm:p-4" : "min-w-[620px] p-5 sm:p-6"}`}>
      <div className="mb-3 flex items-center justify-between text-[9px] font-bold tracking-wider text-[var(--fe-indigo)]">
        <span>GRAHA WICAKSANA ABDI NEGARA / SUMENEP</span>
        <span className="hidden sm:inline">DENAH SKEMATIK · CONTOH ZONASI</span>
      </div>

      {/* Main Stage */}
      <div className="mx-auto mb-5 flex max-w-sm items-center justify-center border-[3px] border-black bg-[var(--fe-yellow)] px-4 py-2.5 text-center font-display text-[10px] text-black sm:text-xs">
        MAIN STAGE
      </div>

      <div className={`grid gap-4 ${compact ? "grid-cols-1" : "grid-cols-[1.6fr_0.9fr]"}`}>
        {/* Booth Baris A & B */}
        <div className="space-y-3">
          <div>
            <p className="mb-1.5 font-display text-[8px] text-[var(--fe-indigo)]">A / BARIS DEPAN</p>
            <div className="grid grid-cols-3 gap-2">
              {rowA.map((b) => {
                const isMatch = activeCategory === "SEMUA" || activeCategory === b.category;
                const colors = getCategoryStyle(b.category);
                return (
                  <div
                    key={b.code}
                    style={colors}
                    className={`border-2 border-black px-2 py-3 text-center transition-opacity ${isMatch ? "opacity-100" : "opacity-20"}`}
                  >
                    <p className="font-display text-[8px] sm:text-[9px]">{b.code}</p>
                    <p className="mt-1 text-[8px] font-semibold opacity-90">NEGERI</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-1.5 font-display text-[8px] text-[var(--fe-indigo)]">B / BARIS BELAKANG</p>
            <div className="grid grid-cols-3 gap-2">
              {rowB.map((b) => {
                const isMatch = activeCategory === "SEMUA" || activeCategory === b.category;
                const colors = getCategoryStyle(b.category);
                return (
                  <div
                    key={b.code}
                    style={colors}
                    className={`border-2 border-black px-2 py-3 text-center transition-opacity ${isMatch ? "opacity-100" : "opacity-20"}`}
                  >
                    <p className="font-display text-[8px] sm:text-[9px]">{b.code}</p>
                    <p className="mt-1 text-[8px] font-semibold opacity-90">NEGERI</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Side slots: SWASTA, KEDINASAN, LUAR NEGERI */}
        {!compact && (
          <div className="flex flex-col justify-between gap-2.5">
            {sideSlots.map((slot) => {
              const isMatch = activeCategory === "SEMUA" || activeCategory === slot.category;
              const colors = getCategoryStyle(slot.category);
              return (
                <div
                  key={slot.label}
                  style={colors}
                  className={`flex-1 border-2 border-black px-3 py-2.5 transition-opacity ${isMatch ? "opacity-100" : "opacity-20"}`}
                >
                  <p className="font-display text-[9px]">{slot.label}</p>
                  <p className="mt-1 text-[10px] opacity-90">{slot.sub}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Area Bawah: Registrasi, Pintu Masuk & F&B */}
      <div className="mt-5 grid grid-cols-3 items-center gap-3 border-t-2 border-dashed border-black/30 pt-4">
        <div className="border-2 border-black bg-[#f2bfa0] px-2.5 py-2 text-center font-display text-[8px] text-black sm:text-[9px]">
          REGISTRASI
        </div>
        <p className="text-center font-display text-[8px] text-[var(--fe-indigo)] sm:text-[9px]">
          ▲ PINTU MASUK
        </p>
        <div className="border-2 border-black bg-[var(--fe-sand)] px-2.5 py-2 text-center font-display text-[8px] text-black sm:text-[9px]">
          F&amp;B
        </div>
      </div>

      <p className="mt-3 text-center text-[10px] text-[var(--fe-muted)]">
        Skema sementara — otomatis berganti setelah <code className="font-mono font-semibold">denah-hari-h.webp</code> dimasukkan.
      </p>
    </div>
  );
}

export default function EventMap() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<MapCategory>("SEMUA");
  const [zoom, setZoom] = useState(1);
  const [imgError, setImgError] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => {
    setModalOpen(false);
    setZoom(1);
  };

  useEffect(() => {
    if (!modalOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  const zoomOut = () => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
  const zoomIn = () => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))));

  return (
    <section id="denah" className="relative bg-[var(--fe-sand)] pt-8 pb-16 text-[var(--fe-ink)] md:pt-10 md:pb-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <p className="font-display text-[10px] tracking-wider text-[var(--fe-indigo)]">02 / PETA &amp; VENUE</p>
        <h2 className="font-display mt-2.5 text-xl leading-snug text-[var(--fe-ink)] sm:text-2xl md:text-[28px]">DENAH &amp; LOKASI</h2>
        <p className="mt-2 text-sm text-[var(--fe-ink)]/85 md:text-[15px]">Kenali posisi booth kampus sebelum masuk ke arena expo.</p>

        {/* Grid 2 Kolom Desktop, Tumpuk Vertikal Mobile */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          {/* Kiri: Frame Denah Hari-H (lurus 0°, sprite overlap) */}
          <div className="relative pt-4">
            {/* Ikon Map Scroll overlap sudut kiri atas */}
            <div aria-hidden="true" className="pointer-events-none absolute -top-2 -left-2 z-20 flex h-10 w-10 items-center justify-center border-2 border-[var(--fe-ink)] bg-[var(--fe-yellow)] shadow-[2px_2px_0_var(--fe-ink)]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-[var(--fe-ink)]">
                <path d="M4 4h6v2H6v12h12v-4h2v6H4V4zm9 0h7v7h-2V7.41l-6.29 6.3-1.42-1.42L16.59 6H13V4z" />
              </svg>
            </div>

            {/* Tombol ZOOM + Pin overlap sudut kanan atas */}
            <button
              type="button"
              onClick={openModal}
              aria-label="Perbesar denah Hari-H"
              className="absolute -top-2 right-3 z-20 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border-[3px] border-[var(--fe-ink)] bg-[var(--fe-yellow)] px-3.5 py-2 font-display text-[10px] text-[var(--fe-ink)] shadow-[0_3px_0_var(--fe-ink)] transition-transform hover:-translate-y-0.5 active:translate-y-[2px]"
            >
              <span className="inline-block h-2.5 w-2.5 rounded-none border border-[var(--fe-ink)] bg-[var(--fe-coral)]" aria-hidden="true" />
              ZOOM
            </button>

            <div className="pixel-box bg-white p-4 pt-7 sm:p-5 sm:pt-8">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="font-display text-xs text-[var(--fe-ink)] sm:text-sm">DENAH HARI-H</h3>
                <span className="text-[11px] font-semibold text-[var(--fe-muted)]">Klik peta untuk perbesar</span>
              </div>

              <button type="button" onClick={openModal} className="block w-full cursor-zoom-in border-2 border-[var(--fe-ink)] bg-[#fffaf0] text-left focus:outline-none focus:ring-2 focus:ring-[var(--fe-blue)]">
                {imgError ? (
                  <DenahSchematic activeCategory="SEMUA" compact />
                ) : (
                  <img src={VENUE_INFO.denahImage} alt="Denah booth FOKUS EXPO 2027" loading="lazy" onError={() => setImgError(true)} className="h-auto max-h-[380px] w-full object-contain" />
                )}
              </button>

              {/* Legenda ringkas */}
              <div className="mt-4 flex flex-wrap items-center gap-2 pb-1">
                {MAP_LEGEND.slice(1).map((item) => (
                  <span key={item.id} className="inline-flex shrink-0 items-center gap-1.5 border border-[var(--fe-ink)] bg-white px-2.5 py-1 font-display text-[8px] text-[var(--fe-ink)]">
                    <span className="inline-block h-2.5 w-2.5 border border-[var(--fe-ink)]" style={{ backgroundColor: item.bg }} aria-hidden="true" />
                    {item.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Kanan: Kartu Lokasi Venue */}
          <div className="pixel-box bg-white p-4 sm:p-5 lg:mt-4">
            <h3 className="font-display flex items-center gap-2 text-xs text-[var(--fe-ink)]">
              <span className="inline-block h-3 w-3 border-2 border-[var(--fe-ink)] bg-[var(--fe-coral)]" aria-hidden="true" />
              LOKASI VENUE
            </h3>

            <div className="mt-3 overflow-hidden border-2 border-[var(--fe-ink)] bg-[#e5e7eb]">
              <iframe title="Peta lokasi Graha Wicaksana Abdi Negara Sumenep" src={VENUE_INFO.embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-52 w-full border-0" />
            </div>

            <div className="mt-4">
              <p className="font-display text-xs text-[var(--fe-ink)]">{VENUE_INFO.name}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--fe-muted)]">{VENUE_INFO.address}</p>
            </div>

            <a href={VENUE_INFO.mapsUrl} target="_blank" rel="noreferrer" className="pixel-btn pixel-btn-green mt-5 w-full">
              BUKA MAPS
            </a>
          </div>
        </div>
      </div>

      {/* Modal Overlay Zoom Denah — persis Desktop/Modal/Zoom Denah.png & Mobile/Modal/Zoom Denah.png */}
      {modalOpen && (
        <div role="dialog" aria-modal="true" aria-label="Zoom Denah Hari-H" onClick={closeModal} className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1117]/75 p-2 sm:p-5">
          <div onClick={(e) => e.stopPropagation()} className="pixel-box relative flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden bg-[var(--fe-sand)] text-[var(--fe-ink)]">
            {/* Strip aksen kuning di atas frame krem */}
            <div aria-hidden="true" className="h-2.5 w-full shrink-0 border-b-[3px] border-black bg-[var(--fe-yellow)]" />

            {/* Header Modal */}
            <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-3 sm:px-6">
              <div>
                <p className="font-display text-[8px] text-[var(--fe-indigo)]">FE27 / PETA ACARA</p>
                <h3 className="font-display mt-1 text-sm text-[var(--fe-ink)] sm:text-lg">DENAH HARI-H</h3>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Tutup modal denah"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border-[3px] border-black bg-[var(--fe-coral)] font-display text-sm text-black shadow-[0_3px_0_#000] active:translate-y-[2px]"
              >
                X
              </button>
            </div>

            {/* Kontrol Zoom */}
            <div className="flex items-center justify-between gap-2 px-4 pb-3 sm:px-6">
              <span className="text-xs font-semibold text-[var(--fe-muted)]">Zoom: {Math.round(zoom * 100)}%</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={zoomOut}
                  disabled={zoom <= 1}
                  aria-label="Perkecil denah"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-black bg-white font-display text-sm shadow-[0_2px_0_#000] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={zoomIn}
                  disabled={zoom >= 2.5}
                  aria-label="Perbesar denah"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-black bg-[var(--fe-yellow)] font-display text-sm shadow-[0_2px_0_#000] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  +
                </button>
                <button type="button" onClick={() => setZoom(1)} className="min-h-[44px] cursor-pointer border-2 border-black bg-white px-3 font-display text-[9px] shadow-[0_2px_0_#000]">
                  RESET
                </button>
              </div>
            </div>

            {/* Area Viewport Peta Scrollable */}
            <div className="mx-4 flex-1 overflow-auto border-[3px] border-black bg-white p-3 sm:mx-6 sm:p-4">
              <div style={{ width: `${zoom * 100}%` }} className="min-w-full transition-[width] duration-150">
                {imgError ? (
                  <DenahSchematic activeCategory={activeCategory} />
                ) : (
                  <img src={VENUE_INFO.denahImage} alt="Denah booth FOKUS EXPO 2027 diperbesar" onError={() => setImgError(true)} className="h-auto w-full object-contain" />
                )}
              </div>
            </div>

            {/* Filter Legenda Kategori Bawah — 5 tombol warna solid penuh */}
            <div className="bg-[var(--fe-sand)] px-4 py-4 sm:px-6">
              <div className="flex flex-wrap items-center gap-2.5 pb-0.5">
                {MAP_LEGEND.map((item) => {
                  const isActive = activeCategory === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveCategory(item.id)}
                      style={{ backgroundColor: item.bg, color: item.text }}
                      className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 border-[3px] border-black px-3.5 py-1.5 font-display text-[9px] transition-transform ${
                        isActive
                          ? "-translate-y-0.5 shadow-[0_4px_0_#000] ring-2 ring-black ring-offset-2 ring-offset-[var(--fe-sand)]"
                          : "opacity-85 shadow-[0_2px_0_#000] hover:opacity-100"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
