import { Link } from "react-router-dom";

export default function BannerCTA() {
  return (
    <section
      aria-label="Ajakan temukan jurusan dan jelajah kampus"
      className="bg-[var(--fe-indigo)] py-14 text-black md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="pixel-box relative bg-[var(--fe-sand)] px-6 py-10 sm:px-10 md:py-14">
          {/* Aksen Lucky Block "?" di sudut kanan atas (sesuai Home.png) */}
          <div
            aria-hidden="true"
            className="absolute -top-6 right-6 hidden h-14 w-14 items-center justify-center border-[3px] border-black bg-[var(--fe-yellow)] font-display text-2xl text-black shadow-[4px_4px_0_#000] sm:flex"
          >
            ?
          </div>

          <p className="font-display text-[10px] tracking-wider text-[var(--fe-indigo)]">
            06 / MISI BONUS
          </p>

          <h2 className="font-display mt-3 text-lg leading-relaxed text-black sm:text-2xl md:text-[28px]">
            TEMUKAN JURUSANMU
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-black/85 md:text-[15px]">
            Jawab kuis singkat dan temukan booth kampus yang layak kamu kunjungi.
          </p>

          <div className="mt-8 flex w-full max-w-[260px] flex-col gap-4 sm:max-w-none sm:flex-row sm:items-center">
            <Link
              to="/jurusan"
              className="pixel-btn pixel-btn-yellow w-full sm:w-auto sm:min-w-[210px]"
            >
              MULAI KUIS
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
