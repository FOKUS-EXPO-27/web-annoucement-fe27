import { Link } from "react-router-dom";
import type { Cluster } from "../../types/fe27";
import { CLUSTER_LIST, CLUSTER_META } from "./quizMeta";

interface QuizIntroProps {
  stage1Count: number;
  stage2Count: number;
  onStart: () => void;
}

function ClusterPixelIcon({ cluster }: { cluster: Cluster }) {
  switch (cluster) {
    case "TECH":
      return (
        <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M5 1h6v2H5V1zm-2 2h2v2H3V3zm8 0h2v2h-2V3zM1 5h2v6H1V5zm12 0h2v6h-2V5zM5 5h6v6H5V5zm-2 6h2v2H3v-2zm8 0h2v2h-2v-2zm-6 2h6v2H5v-2z" />
        </svg>
      );
    case "HEALTH":
      return (
        <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M6 2h4v4h4v4h-4v4H6v-4H2V6h4V2z" />
        </svg>
      );
    case "BIZ":
      return (
        <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M2 12h12v2H2v-2zm1-3h2v3H3V9zm4-3h2v6H7V6zm4-4h2v10h-2V2z" />
        </svg>
      );
    case "SOC":
      return (
        <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M4 2h3v3H4V2zm5 1h3v3H9V3zM2 7h7v2H2V7zm0 2h2v4H2V9zm5 0h2v4H7V9zm3-1h4v2h-4V8zm0 2h4v3h-4v-3z" />
        </svg>
      );
    case "ART":
      return (
        <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M10 2h4v4h-2v2h-2v2H8v2H6v2H2v-4h2v-2h2V6h2V4h2V2z" />
        </svg>
      );
  }
}

export default function QuizIntro({ stage1Count, stage2Count, onStart }: QuizIntroProps) {
  return (
    <div className="flex flex-1 flex-col">
      {/* Upper Sky Stage */}
      <section className="relative flex-1 overflow-x-clip bg-[var(--fe-sky)] px-4 pt-10 pb-10 text-black md:px-6 md:pt-14 md:pb-14">
        <img
          src="/sprites/cloud-pixel.png"
          alt=""
          aria-hidden="true"
          className="pixel-sprite pointer-events-none absolute right-2 bottom-4 w-64 opacity-75 md:w-[440px]"
        />

        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-[1.15fr_0.85fr]">
          {/* Copy & CTA */}
          <div className="order-2 text-center md:order-1 md:text-left">
            <p className="font-display text-[9px] tracking-wider text-[var(--fe-indigo)] md:text-[10px]">
              MINI-GAME / CARI ARAH
            </p>
            <h1 className="pixel-title-outline font-display mt-3 text-[28px] leading-[1.3] sm:text-[38px] md:text-[46px]">
              <span className="block">TEMUKAN</span>
              <span className="mt-1 block">JURUSANMU</span>
            </h1>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-black/85 md:mx-0 md:text-[15px]">
              Jawab <strong>{stage1Count} pertanyaan minat cepat</strong> lalu lanjut ke{" "}
              <strong>{stage2Count} pertanyaan penentuan jurusan</strong> untuk melihat Top 3 jurusan yang paling cocok buatmu.
            </p>

            {/* Ringkasan 2 Tahap */}
            <div className="mx-auto mt-4 flex max-w-md flex-wrap justify-center gap-2 md:mx-0 md:justify-start">
              <span className="border-2 border-black bg-[var(--fe-sand)] px-2.5 py-1 font-display text-[8px] text-black">
                TAHAP 1: {stage1Count} SKALA MINAT
              </span>
              <span className="border-2 border-black bg-[var(--fe-yellow)] px-2.5 py-1 font-display text-[8px] text-black">
                TAHAP 2: {stage2Count} PENENTUAN
              </span>
            </div>

            <div className="mt-7 flex flex-col items-center gap-3 md:items-start">
              <button
                type="button"
                onClick={onStart}
                className="pixel-btn pixel-btn-green w-full max-w-[290px] sm:w-auto sm:min-w-[260px]"
              >
                MULAI PETUALANGAN
              </button>
              <Link
                to="/"
                className="mt-1 text-xs font-bold text-black/80 underline-offset-4 hover:underline"
              >
                ← Kembali ke Beranda
              </Link>
            </div>
          </div>

          {/* Right Lucky Block Visual */}
          <div className="order-1 flex items-center justify-center md:order-2">
            <div className="relative flex h-36 w-36 items-center justify-center border-4 border-black bg-[var(--fe-yellow)] shadow-[8px_8px_0_#000] sm:h-48 sm:w-48">
              <span className="font-display text-6xl text-white drop-shadow-[4px_4px_0_#000] sm:text-7xl">
                ?
              </span>
              <span
                aria-hidden="true"
                className="absolute -top-4 -right-4 flex h-10 w-10 items-center justify-center border-[3px] border-black bg-white font-display text-lg text-[var(--fe-yellow)] shadow-[3px_3px_0_#000]"
              >
                ★
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Grass / Dirt Divider */}
      <div aria-hidden="true" className="pixel-ground-strip shrink-0" />

      {/* Lower Indigo Stage: 5 Klaster Minat dengan slot ikon pixel */}
      <section className="bg-[var(--fe-indigo)] px-4 py-8 text-white md:px-6 md:py-10">
        <div className="mx-auto max-w-6xl">
          <p className="font-display text-[9px] tracking-wider text-[var(--fe-yellow)] md:text-[10px]">
            5 KLASTER MINAT
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {CLUSTER_LIST.map((key) => {
              const meta = CLUSTER_META[key];
              return (
                <div
                  key={key}
                  style={{ backgroundColor: meta.color, color: meta.textColor }}
                  className="flex min-h-[68px] flex-col items-center justify-center gap-1.5 border-[3px] border-black px-3 py-2.5 text-center shadow-[3px_3px_0_#000]"
                >
                  <span className="flex h-7 w-7 items-center justify-center border-2 border-black/30 bg-black/10">
                    <ClusterPixelIcon cluster={key} />
                  </span>
                  <span className="font-display text-[10px]">{meta.code}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
