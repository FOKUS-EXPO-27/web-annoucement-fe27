import { useState } from "react";
import { Link } from "react-router-dom";
import { aboutInfo } from "../../data/about";

export default function Hero() {
  const [cloudError, setCloudError] = useState(false);
  const [mascotError, setMascotError] = useState(false);

  return (
    <section className="relative overflow-x-clip bg-[var(--fe-sky)] pt-8 md:pt-12 lg:pt-14">
      {/* Awan pixel — posisi terkunci tinggi/samping agar tidak menutupi teks di 390px maupun 1440px */}
      {!cloudError && (
        <>
          <img
            src="/sprites/cloud-pixel.png"
            alt=""
            aria-hidden="true"
            onError={() => setCloudError(true)}
            className="pixel-sprite anim-cloud-slow pointer-events-none absolute top-2 left-0 w-44 opacity-60 md:top-5 md:w-80 md:opacity-75"
          />
          <img
            src="/sprites/cloud-pixel.png"
            alt=""
            aria-hidden="true"
            className="pixel-sprite pointer-events-none absolute right-2 bottom-16 hidden w-[460px] opacity-85 lg:block"
          />
        </>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-8 md:px-6 lg:pb-10">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:grid-rows-[auto_auto] lg:gap-x-10 lg:gap-y-5">
          {/* 1. Eyebrow & Judul */}
          <div className="order-1 text-center lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left">
            <span className="inline-block border-2 border-black bg-black px-3 py-1.5 font-display text-[8px] tracking-wider text-white sm:text-[9px]">
              LEVEL 00 / PAMERAN PENDIDIKAN SUMENEP
            </span>

            <h1 className="pixel-title-outline font-display mt-5 text-[28px] leading-[1.3] tracking-tight sm:text-[40px] lg:text-[50px] xl:text-[56px]">
              <span className="block">FOKUS EXPO</span>
              <span className="mt-1 block">2027</span>
            </h1>
          </div>

          {/* 2. Maskot FE — tengah di mobile (Game Title Screen), kanan penuh di desktop */}
          <div className="order-2 flex justify-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-end">
            {mascotError ? (
              <div className="pixel-box flex h-44 w-44 items-center justify-center bg-[var(--fe-indigo)] font-display text-2xl text-[var(--fe-yellow)] sm:h-56 sm:w-56">
                FE27
              </div>
            ) : (
              <img
                src="/sprites/mascot-fe.png"
                alt="Maskot FOKUS EXPO 2027"
                onError={() => setMascotError(true)}
                className="anim-float h-40 w-auto object-contain drop-shadow-[0_6px_0_rgba(0,0,0,0.22)] sm:h-56 lg:h-[320px]"
              />
            )}
          </div>

          {/* 3. Tagline, Jadwal & Tombol CTA stepped pixel pill */}
          <div className="order-3 flex flex-col items-center text-center lg:col-start-1 lg:row-start-2 lg:items-start lg:self-start lg:text-left">
            <p className="text-base font-bold text-black sm:text-lg">
              {aboutInfo.subtitle || "Mulai petualangan kuliahmu!"}
            </p>
            <p className="mt-1.5 font-pixel-body text-[11px] font-bold tracking-wide text-black/85 sm:text-xs">
              JUMAT, 15 JANUARI 2027 / GRAHA WICAKSANA ABDI NEGARA, SUMENEP
            </p>

            {/* Mobile: terkunci max-w-[260px] rata tengah biar proporsional */}
            <div className="mt-6 flex w-full max-w-[260px] flex-col gap-4 lg:max-w-none lg:flex-row lg:items-center lg:gap-5">
              <Link to="/#denah" className="pixel-btn pixel-btn-green w-full lg:w-auto lg:min-w-[190px]">
                LIHAT DENAH
              </Link>
              <Link to="/jurusan" className="pixel-btn pixel-btn-yellow w-full lg:w-auto lg:min-w-[225px]">
                TEMUKAN JURUSANMU
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Ground strip pixel tanah-rumput kontinu (tanpa memakai layer gabungan mentah) */}
      <div aria-hidden="true" className="pixel-ground-strip" />
    </section>
  );
}
