import { useEffect, useState } from "react";

// Sesuaikan path poster dan tautan resmi panitia di sini
const INFOGRAFIS_INFO = {
  eyebrow: "EVENT / LOMBA FE27",
  title: "LOMBA INFOGRAFIS",
  description: "Ikuti kompetisi infografis resmi FOKUS EXPO 2027. Cek ketentuan lengkap, linimasa, dan tautan pendaftaran pada poster di samping.",
  posterImage: "/images/lomba/poster-infografis.jpeg", // Ganti dengan path poster yang sesuai
  posterAlt: "Poster pendaftaran Lomba Infografis FOKUS EXPO 2027",
  registerUrl: "", // Isi link pendaftaran resmi jika sudah siap
  guidebookUrl: "https://drive.google.com/file/d/1uDfYtW-u8khSQcaJsOwvtMhGWaBcQlY6/view", // Opsional: isi link guidebook / juknis
  highlights: [
    { label: "PENYELENGGARA", value: "FOKUS EXPO 2027" },
    { label: "FORMAT", value: "Kompetisi Desain Infografis" },
  ],
};

export default function InfographicPoster() {
  const [imgError, setImgError] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  const hasRegister = INFOGRAFIS_INFO.registerUrl.trim().length > 0;
  const hasGuidebook = INFOGRAFIS_INFO.guidebookUrl.trim().length > 0;

  useEffect(() => {
    if (!zoomOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [zoomOpen]);

  return (
    <section id="lomba" aria-label="Poster pendaftaran Lomba Infografis FOKUS EXPO 2027" className="bg-[var(--fe-sand)] pt-2 pb-10 text-black md:pb-12">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="border-t-2 border-dashed border-black/30 pt-8 md:pt-10">
          <div className="pixel-box overflow-hidden bg-white">
            {/* Strip aksen kuning atas */}
            <div aria-hidden="true" className="h-2.5 w-full border-b-[3px] border-black bg-[var(--fe-yellow)]" />

            <div className="grid grid-cols-1 items-center gap-8 p-5 sm:p-7 md:grid-cols-[0.82fr_1.18fr] md:p-8 lg:gap-10">
              {/* Kiri: Poster Pendaftaran (klik untuk perbesar) */}
              <div className="mx-auto w-full max-w-[300px] md:max-w-[320px]">
                <button
                  type="button"
                  onClick={() => {
                    if (!imgError) setZoomOpen(true);
                  }}
                  aria-label={imgError ? "Poster lomba infografis segera hadir" : "Perbesar poster Lomba Infografis FOKUS EXPO 2027"}
                  className={`block w-full border-[3px] border-black bg-[var(--fe-cream-light)] p-2 shadow-[4px_4px_0_#000] transition-transform focus:outline-none focus:ring-2 focus:ring-[var(--fe-blue)] ${
                    imgError ? "cursor-default" : "cursor-zoom-in hover:-translate-y-0.5"
                  }`}
                >
                  {imgError ? (
                    <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 border-2 border-dashed border-black/35 bg-[var(--fe-sand)]/60 p-5 text-center">
                      <span className="inline-flex h-12 w-12 items-center justify-center border-2 border-black bg-[var(--fe-yellow)] font-display text-lg text-black shadow-[2px_2px_0_#000]">!</span>
                      <p className="font-display text-[10px] leading-relaxed text-black">POSTER SEGERA HADIR</p>
                      <p className="text-[11px] leading-relaxed text-[var(--fe-muted)]">
                        Taruh file di <code className="font-mono font-semibold text-black">poster-infografis.webp</code>
                      </p>
                    </div>
                  ) : (
                    <img src={INFOGRAFIS_INFO.posterImage} alt={INFOGRAFIS_INFO.posterAlt} loading="lazy" onError={() => setImgError(true)} className="h-auto w-full object-contain" />
                  )}
                </button>
                {!imgError && <p className="mt-2.5 text-center text-[11px] font-semibold text-[var(--fe-muted)]">Klik poster untuk memperbesar</p>}
              </div>

              {/* Kanan: Detail & Tombol Pendaftaran */}
              <div>
                <p className="font-display text-[10px] tracking-wider text-[var(--fe-indigo)]">{INFOGRAFIS_INFO.eyebrow}</p>
                <h2 className="font-display mt-2.5 text-lg leading-snug text-black sm:text-2xl">{INFOGRAFIS_INFO.title}</h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-black/85">{INFOGRAFIS_INFO.description}</p>

                <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {INFOGRAFIS_INFO.highlights.map((item) => (
                    <div key={item.label} className="border-2 border-black bg-[var(--fe-cream-light)] p-3">
                      <dt className="font-display text-[8px] text-[var(--fe-indigo)]">{item.label}</dt>
                      <dd className="mt-1 text-xs font-bold text-black">{item.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  {hasRegister ? (
                    <a href={INFOGRAFIS_INFO.registerUrl} target="_blank" rel="noreferrer" className="pixel-btn pixel-btn-green !px-3 !py-0 !text-[10px]">
                      DAFTAR SEKARANG
                    </a>
                  ) : (
                    <span className="pixel-btn cursor-not-allowed !px-3 !py-0 !text-[10px] text-[var(--fe-muted)]">LINK SEGERA HADIR</span>
                  )}

                  {hasGuidebook && (
                    <a href={INFOGRAFIS_INFO.guidebookUrl} target="_blank" rel="noreferrer" className="pixel-btn pixel-btn-yellow !px-3 !py-0 !text-[10px]">
                      GUIDEBOOK
                    </a>
                  )}

                  {!imgError && (
                    <button type="button" onClick={() => setZoomOpen(true)} className="pixel-btn pixel-btn-blue !px-3 !py-0 !text-[10px]">
                      LIHAT POSTER
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Zoom Poster */}
      {zoomOpen && !imgError && (
        <div role="dialog" aria-modal="true" aria-label="Zoom poster Lomba Infografis FOKUS EXPO 2027" onClick={() => setZoomOpen(false)} className="pixel-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          <div onClick={(e) => e.stopPropagation()} className="pixel-box relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden bg-[var(--fe-sand)]">
            <div className="flex items-center justify-between border-b-[3px] border-black bg-[var(--fe-indigo)] px-4 py-3 text-white sm:px-5">
              <p className="font-display text-[10px] tracking-wider text-[var(--fe-yellow)]">POSTER LOMBA INFOGRAFIS</p>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Tutup poster"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border-[3px] border-black bg-[var(--fe-coral)] font-display text-xs text-black shadow-[0_2px_0_#000] active:translate-y-[1px]"
              >
                X
              </button>
            </div>
            <div className="flex-1 overflow-auto bg-white p-3 sm:p-4">
              <img src={INFOGRAFIS_INFO.posterImage} alt={INFOGRAFIS_INFO.posterAlt} className="mx-auto h-auto max-h-[75vh] w-auto object-contain" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
