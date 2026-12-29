import { useState } from "react";
import { merchandise } from "../../data/merch";
import type { Merchandise as MerchItem } from "../../types/fe27";

function formatRupiah(amount: number) {
  return `RP${amount.toLocaleString("id-ID")}`;
}

function PixelCoin() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="shrink-0">
      <rect x="3" y="0" width="8" height="14" fill="#000" />
      <rect x="0" y="3" width="14" height="8" fill="#000" />
      <rect x="1" y="1" width="12" height="12" fill="#000" />
      <rect x="3" y="1" width="8" height="12" fill="#f5cb43" />
      <rect x="1" y="3" width="12" height="8" fill="#f5cb43" />
      <rect x="4" y="3" width="6" height="8" fill="#ffe77a" />
      <rect x="6" y="4" width="2" height="6" fill="#ec6f36" />
    </svg>
  );
}

interface MerchandiseProps {
  items?: MerchItem[];
}

export default function Merchandise({ items = merchandise }: MerchandiseProps) {
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});
  const [hideChest, setHideChest] = useState(false);
  const [hideBackpack, setHideBackpack] = useState(false);

  return (
    <section id="merch" className="relative bg-[var(--fe-sand)] text-black">
      {/* Konten Utama Merch */}
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-16 md:px-6 md:pt-20 md:pb-24">
        {/* Header + Aset Chest & Backpack (dengan fallback rapi jika belum ada) */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-display text-[10px] tracking-wider text-[var(--fe-indigo)]">
              05 / ITEM SHOP
            </p>
            <h2 className="font-display mt-2.5 text-xl leading-snug text-black sm:text-2xl md:text-[28px]">
              MERCHANDISE
            </h2>
            <p className="mt-2 text-sm text-black/85 md:text-[15px]">
              Bawa pulang sedikit kenangan dari expo.
            </p>
          </div>

          {(!hideChest || !hideBackpack) && (
            <div className="flex items-end gap-2.5">
              {!hideChest && (
                <img
                  src="/sprites/chest.png"
                  alt=""
                  aria-hidden="true"
                  onError={() => setHideChest(true)}
                  className="pixel-sprite h-12 w-auto object-contain sm:h-14"
                />
              )}
              {!hideBackpack && (
                <img
                  src="/sprites/backpack.png"
                  alt=""
                  aria-hidden="true"
                  onError={() => setHideBackpack(true)}
                  className="pixel-sprite h-9 w-auto object-contain sm:h-11"
                />
              )}
            </div>
          )}
        </div>

        {/* Grid 3 Kolom Ukuran Sama Rata */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:items-stretch">
          {items.map((item, idx) => {
            const isBroken = !item.image || Boolean(brokenImages[item.id]);
            const code = String(idx + 1).padStart(2, "0");
            const hasForm = Boolean(item.formUrl && item.formUrl.trim());
            const hasWa = Boolean(item.whatsappUrl && item.whatsappUrl.trim());
            const showActions = item.available && (hasForm || hasWa);

            return (
              <article key={item.id} className="flex flex-col">
                {/* 1. Kotak Gambar 3:2 Seragam & Outline Tegas */}
                <div className="relative flex aspect-[3/2] w-full items-center justify-center border-[3px] border-black bg-white p-5">
                  <span className="font-display absolute top-2.5 left-3 text-[9px] text-[var(--fe-muted)]">
                    {code}
                  </span>

                  {!item.available && (
                    <span className="absolute top-2.5 right-3 border-2 border-black bg-[var(--fe-coral)] px-2 py-0.5 font-display text-[8px] text-white shadow-[2px_2px_0_#000]">
                      HABIS
                    </span>
                  )}

                  {isBroken ? (
                    <div className="flex flex-col items-center gap-2 text-center">
                      <div className="flex h-16 w-16 items-center justify-center border-2 border-dashed border-black/40 bg-[var(--fe-sand)] font-display text-[10px] text-[var(--fe-muted)]">
                        IMG
                      </div>
                      <span className="text-[11px] font-medium text-[var(--fe-muted)]">
                        Foto segera hadir
                      </span>
                    </div>
                  ) : (
                    /* Jangan beri .pixel-sprite agar foto merch WebP tetap halus */
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      onError={() =>
                        setBrokenImages((prev) => ({
                          ...prev,
                          [item.id]: true,
                        }))
                      }
                      className={`h-full max-h-40 w-auto object-contain ${!item.available ? "opacity-50 grayscale" : ""}`}
                    />
                  )}
                </div>

                {/* 2. Rak Kayu Terpisah Per Kartu */}
                <div
                  aria-hidden="true"
                  className="h-3 w-full border-x-[3px] border-b-[3px] border-black bg-[var(--fe-wood)] shadow-[0_3px_0_#000]"
                />

                {/* 3. Baris Judul + Badge Harga Kontras Tinggi tanpa terpotong */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xs leading-tight text-black sm:text-[13px]">
                    {item.name}
                  </h3>
                  <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-2 border-black bg-white px-2.5 py-1 font-display text-[10px] text-black shadow-[2px_2px_0_#000]">
                    <PixelCoin />
                    {formatRupiah(item.price)}
                  </span>
                </div>

                {/* 4. Deskripsi — flex-1 memastikan tombol di bawah selalu sejajar */}
                <p className="mt-3 flex-1 text-xs leading-relaxed text-black/85 sm:text-[13px]">
                  {item.description}
                </p>

                {/* 5. Baris Tombol GFORM & ADMIN Sejajar Rata Bawah */}
                <div className="mt-6">
                  {!item.available ? (
                    <span className="pixel-btn w-full cursor-not-allowed border-2 border-black bg-[var(--fe-coral)] !px-2 !text-[10px] text-white opacity-90">
                      HABIS / SEGERA
                    </span>
                  ) : showActions ? (
                    <div className={`grid gap-3.5 ${hasForm && hasWa ? "grid-cols-2" : "grid-cols-1"}`}>
                      {hasForm && (
                        <a
                          href={item.formUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="pixel-btn pixel-btn-green w-full !px-2 !text-[10px]"
                        >
                          GFORM
                        </a>
                      )}
                      {hasWa && (
                        <a
                          href={item.whatsappUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="pixel-btn pixel-btn-coral w-full !px-2 !text-[10px]"
                        >
                          ADMIN
                        </a>
                      )}
                    </div>
                  ) : (
                    <span className="pixel-btn w-full cursor-not-allowed bg-[var(--fe-cream-light)] !px-2 !text-[10px] text-[var(--fe-muted)]">
                      SEGERA
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Transisi tangga pixel bawah: krem (#FFE5B8) -> indigo (#495494) persis Home.png */}
      <div
        aria-hidden="true"
        className="grid h-8 w-full grid-cols-12 items-end bg-[var(--fe-sand)] md:h-12"
      >
        <div className="col-span-2 h-1/3 bg-[var(--fe-indigo)]" />
        <div className="col-span-2 h-2/3 bg-[var(--fe-indigo)]" />
        <div className="col-span-2 h-1/3 bg-[var(--fe-indigo)]" />
        <div className="col-span-2 h-2/3 bg-[var(--fe-indigo)]" />
        <div className="col-span-2 h-5/6 bg-[var(--fe-indigo)]" />
        <div className="col-span-2 h-full bg-[var(--fe-indigo)]" />
      </div>
    </section>
  );
}
