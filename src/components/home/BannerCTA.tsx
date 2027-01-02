import { Link } from "react-router-dom";

const CLUSTER_PILLS = [
  { label: "TECH", bg: "var(--fe-cluster-tech)", color: "#000000" },
  { label: "HEALTH", bg: "var(--fe-cluster-health)", color: "#000000" },
  { label: "BIZ", bg: "var(--fe-cluster-biz)", color: "#000000" },
  { label: "SOC", bg: "var(--fe-cluster-soc)", color: "#ffffff" },
  { label: "ART", bg: "var(--fe-cluster-art)", color: "#000000" },
];

export default function BannerCTA() {
  return (
    <section aria-label="Ajakan temukan jurusan dan jelajah kampus" className="bg-[var(--fe-indigo)] py-14 text-black md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="pixel-box relative bg-[var(--fe-sand)] px-6 py-10 sm:px-10 md:py-12">
          {/* Aksen Lucky Block "?" di sudut kanan atas */}
          <div aria-hidden="true" className="absolute -top-6 right-6 hidden h-14 w-14 items-center justify-center border-[3px] border-black bg-[var(--fe-yellow)] font-display text-2xl text-black shadow-[4px_4px_0_#000] sm:flex">
            ?
          </div>

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1.2fr_0.8fr] md:gap-10">
            {/* Kiri: Teks & Tombol CTA */}
            <div>
              <p className="font-display text-[10px] tracking-wider text-[var(--fe-indigo)]">06 / MISI BONUS</p>

              <h2 className="font-display mt-3 text-lg leading-relaxed text-black sm:text-2xl md:text-[28px]">TEMUKAN JURUSANMU</h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-black/85 md:text-[15px]">Jawab kuis singkat dan temukan booth kampus yang layak kamu kunjungi.</p>

              <div className="mt-8 flex w-full max-w-[260px] flex-col gap-4 sm:max-w-none sm:flex-row sm:items-center">
                <Link to="/jurusan" className="pixel-btn pixel-btn-yellow w-full sm:w-auto sm:min-w-[210px]">
                  MULAI KUIS
                </Link>
              </div>
            </div>

            {/* Kanan: Ornamen Quest Card Pixel (Desktop/Tablet) */}
            <div aria-hidden="true" className="relative hidden items-center justify-center md:flex">
              {/* Sparkle pixel kiri atas */}
              <svg width="20" height="20" viewBox="0 0 9 9" shapeRendering="crispEdges" className="anim-float absolute -top-2 left-4 lg:left-8">
                <rect x="4" y="0" width="1" height="9" fill="#000" />
                <rect x="0" y="4" width="9" height="1" fill="#000" />
                <rect x="3" y="2" width="3" height="5" fill="#000" />
                <rect x="2" y="3" width="5" height="3" fill="#000" />
                <rect x="4" y="1" width="1" height="7" fill="#f5cb43" />
                <rect x="1" y="4" width="7" height="1" fill="#f5cb43" />
                <rect x="3" y="3" width="3" height="3" fill="#ffe77a" />
              </svg>

              {/* Sparkle pixel kecil kanan bawah */}
              <svg width="16" height="16" viewBox="0 0 9 9" shapeRendering="crispEdges" className="absolute right-3 -bottom-3 lg:right-7">
                <rect x="4" y="0" width="1" height="9" fill="#000" />
                <rect x="0" y="4" width="9" height="1" fill="#000" />
                <rect x="3" y="2" width="3" height="5" fill="#000" />
                <rect x="2" y="3" width="5" height="3" fill="#000" />
                <rect x="4" y="1" width="1" height="7" fill="#28c24e" />
                <rect x="1" y="4" width="7" height="1" fill="#28c24e" />
                <rect x="3" y="3" width="3" height="3" fill="#ffe77a" />
              </svg>

              {/* Mini Quest Panel */}
              <div className="pixel-box-sm w-full max-w-[270px] overflow-hidden bg-white">
                <div className="flex items-center justify-between border-b-2 border-black bg-[var(--fe-indigo)] px-3 py-2 text-white">
                  <span className="font-display text-[8px] tracking-wider text-[var(--fe-yellow)]">QUEST CARD</span>
                  <span className="font-display text-[8px] text-white/90">2 TAHAP</span>
                </div>

                <div className="p-3.5">
                  <div className="flex items-center gap-3">
                    {/* Ikon Kaca Pembesar Pixel */}
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-black bg-[var(--fe-yellow-hi)] shadow-[2px_2px_0_#000]">
                      <svg width="28" height="28" viewBox="0 0 16 16" shapeRendering="crispEdges">
                        <rect x="4" y="1" width="6" height="2" fill="#000" />
                        <rect x="2" y="3" width="2" height="2" fill="#000" />
                        <rect x="10" y="3" width="2" height="2" fill="#000" />
                        <rect x="1" y="5" width="2" height="4" fill="#000" />
                        <rect x="11" y="5" width="2" height="4" fill="#000" />
                        <rect x="2" y="9" width="2" height="2" fill="#000" />
                        <rect x="10" y="9" width="2" height="2" fill="#000" />
                        <rect x="4" y="11" width="6" height="2" fill="#000" />
                        <rect x="4" y="3" width="6" height="8" fill="#68b4f0" />
                        <rect x="3" y="5" width="8" height="4" fill="#68b4f0" />
                        <rect x="4" y="4" width="2" height="2" fill="#ffffff" />
                        <rect x="10" y="10" width="3" height="1" fill="#000" />
                        <rect x="10" y="11" width="1" height="1" fill="#000" />
                        <rect x="11" y="11" width="1" height="1" fill="#c46a47" />
                        <rect x="12" y="11" width="2" height="1" fill="#000" />
                        <rect x="10" y="12" width="2" height="1" fill="#000" />
                        <rect x="12" y="12" width="1" height="1" fill="#c46a47" />
                        <rect x="13" y="12" width="2" height="1" fill="#000" />
                        <rect x="11" y="13" width="2" height="1" fill="#000" />
                        <rect x="13" y="13" width="1" height="1" fill="#c46a47" />
                        <rect x="14" y="13" width="2" height="1" fill="#000" />
                        <rect x="12" y="14" width="2" height="1" fill="#000" />
                        <rect x="14" y="14" width="1" height="1" fill="#c46a47" />
                        <rect x="15" y="14" width="1" height="1" fill="#000" />
                        <rect x="13" y="15" width="3" height="1" fill="#000" />
                      </svg>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-display text-[9px] text-black">TOP 3 JURUSAN</p>
                      <div className="mt-2 flex items-center gap-1">
                        <span className="h-2.5 flex-1 border border-black bg-[var(--fe-green-hi)]" />
                        <span className="h-2.5 flex-1 border border-black bg-[var(--fe-green-hi)]" />
                        <span className="h-2.5 flex-1 border border-black bg-[var(--fe-yellow)]" />
                        <span className="h-2.5 flex-1 border border-black bg-[var(--fe-yellow)]" />
                        <span className="h-2.5 flex-1 border border-black bg-white" />
                      </div>
                      <p className="mt-1 font-display text-[7px] text-[var(--fe-muted)]">REWARD: REKOMENDASI BOOTH</p>
                    </div>
                  </div>

                  {/* 5 Badge Klaster Minat */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5 border-t-2 border-dashed border-black/25 pt-3">
                    {CLUSTER_PILLS.map((pill) => (
                      <span key={pill.label} style={{ backgroundColor: pill.bg, color: pill.color }} className="border border-black px-2 py-0.5 font-display text-[7px]">
                        {pill.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
