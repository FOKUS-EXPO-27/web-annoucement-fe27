import { useState } from "react";
import { aboutInfo } from "../../data/about";

function isPlaceholder(value?: string): boolean {
  return !value || value.trim().startsWith("[");
}

export default function About() {
  const [hideSignpostLeft, setHideSignpostLeft] = useState(false);
  const [hideSignpostRight, setHideSignpostRight] = useState(false);

  const visibleTheme = !isPlaceholder(aboutInfo.theme) ? aboutInfo.theme : null;

  const eventRows = [
    { label: "HARI & TANGGAL", value: "Jumat, 15 Januari 2027 (08:30–21:05 WIB)" },
    { label: "VENUE", value: "Graha Wicaksana Abdi Negara, Sumenep, Jawa Timur" },
  ];

  // Tambahkan item non-placeholder lain dari aboutInfo.eventInfo bila bukan duplikat Date/Location
  for (const info of aboutInfo.eventInfo) {
    const key = info.label.trim().toLowerCase();
    if (key === "date" || key === "location" || key === "event") continue;
    if (!isPlaceholder(info.value)) {
      eventRows.push({ label: info.label.toUpperCase(), value: info.value });
    }
  }

  return (
    <section id="tentang" className="bg-[var(--fe-sand)] pt-14 pb-8 text-black md:pt-20 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* Kiri: Deskripsi Utama dari aboutInfo */}
          <div>
            <p className="font-display text-[10px] tracking-wider text-[var(--fe-indigo)]">
              01 / TENTANG FE
            </p>
            <h2 className="font-display mt-2.5 text-xl leading-snug text-black sm:text-2xl md:text-[28px]">
              {aboutInfo.title.toUpperCase()}
            </h2>

            <div className="mt-5 flex items-center gap-2.5">
              <span
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center border-2 border-black bg-[var(--fe-yellow)] font-display text-[10px]"
                aria-hidden="true"
              >
                ★
              </span>
              <h3 className="font-display text-xs tracking-wide text-black">
                {visibleTheme || "MISI: SIAP KULIAH"}
              </h3>
            </div>

            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-black/90 md:text-[15px]">
              {aboutInfo.description}
            </p>

            {/* Highlights singkat bila tersedia */}
            {aboutInfo.highlights.length > 0 && (
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {aboutInfo.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="pixel-box-sm bg-[var(--fe-cream-light)] p-3.5"
                  >
                    <p className="font-display text-[9px] text-[var(--fe-indigo)]">
                      {item.title.toUpperCase()}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-black/80">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Kanan: Detail Acara Final + Rambu Kayu di atas rumput */}
          <div className="flex flex-col items-start lg:items-end lg:pt-2">
            <div className="pixel-box-sm w-full max-w-sm bg-white p-4 sm:p-5">
              <p className="font-display text-[9px] tracking-wider text-[var(--fe-indigo)]">
                DETAIL ACARA
              </p>
              <dl className="mt-3 space-y-3">
                {eventRows.map((row) => (
                  <div key={row.label} className="border-t-2 border-dashed border-black/20 pt-2.5 first:border-t-0 first:pt-0">
                    <dt className="font-display text-[8px] text-[var(--fe-muted)]">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-xs font-bold text-black">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Signposts di atas strip rumput mini */}
            {(!hideSignpostLeft || !hideSignpostRight) && (
              <div className="mt-6 flex items-end gap-8 border-b-[6px] border-[#51283b] bg-[#28c24e]/20 px-6 pt-3 pb-0">
                {!hideSignpostLeft && (
                  <div className="flex flex-col items-center">
                    <span className="mb-1 font-display text-[7px] text-black">DENAH</span>
                    <img
                      src="/sprites/signpost-denah.png"
                      alt=""
                      aria-hidden="true"
                      onError={() => setHideSignpostLeft(true)}
                      className="pixel-sprite h-14 w-auto object-contain"
                    />
                  </div>
                )}
                {!hideSignpostRight && (
                  <div className="flex flex-col items-center">
                    <span className="mb-1 font-display text-[7px] text-black">KAMPUS</span>
                    <img
                      src="/sprites/signpost.png"
                      alt=""
                      aria-hidden="true"
                      onError={() => setHideSignpostRight(true)}
                      className="pixel-sprite h-14 w-auto object-contain"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
