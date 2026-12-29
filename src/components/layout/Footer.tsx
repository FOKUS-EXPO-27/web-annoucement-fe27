import { useState } from "react";
import { Link } from "react-router-dom";

// Ganti dengan akun & kontak resmi panitia FE27
const FOOTER_CONTACT = {
  organizer: "FOKUS ITS / SUMENEP, JAWA TIMUR",
  eventDate: "Jumat, 15 Januari 2027 · Graha Wicaksana Abdi Negara, Sumenep",
  whatsappLabel: "WhatsApp Panitia",
  whatsappUrl: "https://wa.me/",
  instagramLabel: "@fokusexpo",
  instagramUrl: "https://instagram.com/",
};

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="border-t-4 border-black bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand Info */}
          <div className="space-y-3">
            <Link to="/" className="inline-flex items-center gap-3">
              {!logoError && (
                <img
                  src="/sprites/logo-fe27.png"
                  alt="Logo FOKUS EXPO 2027"
                  onError={() => setLogoError(true)}
                  className="pixel-sprite h-9 w-auto object-contain"
                />
              )}
              <span className="font-display text-sm tracking-wider text-white md:text-base">
                FOKUS EXPO 2027
              </span>
            </Link>
            <p className="font-pixel-body text-[11px] tracking-wider text-white/75">
              {FOOTER_CONTACT.organizer}
            </p>
          </div>

          {/* Kontak & Sosial */}
          <div className="flex flex-col gap-6 sm:flex-row sm:gap-12">
            <div>
              <h3 className="font-display mb-3 text-[10px] tracking-wider text-[var(--fe-yellow)]">
                KONTAK PANITIA
              </h3>
              <ul className="space-y-2 text-xs text-white/85">
                <li>
                  <a
                    href={FOOTER_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[var(--fe-yellow)]"
                  >
                    <span
                      className="inline-block h-2.5 w-2.5 border border-black bg-[var(--fe-green-hi)]"
                      aria-hidden="true"
                    />
                    {FOOTER_CONTACT.whatsappLabel}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display mb-3 text-[10px] tracking-wider text-[var(--fe-yellow)]">
                MEDIA SOSIAL FE27
              </h3>
              <ul className="space-y-2 text-xs text-white/85">
                <li>
                  <a
                    href={FOOTER_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[var(--fe-yellow)]"
                  >
                    <span
                      className="inline-block h-2.5 w-2.5 border border-black bg-[var(--fe-coral)]"
                      aria-hidden="true"
                    />
                    {FOOTER_CONTACT.instagramLabel}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="my-8 border-0 border-t-2 border-dashed border-white/20" />

        <div className="flex flex-col gap-2 text-[11px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2027 FOKUS ITS / INFORMASI ACARA DAN MITRA DAPAT BERUBAH</p>
          <p>{FOOTER_CONTACT.eventDate}</p>
        </div>
      </div>
    </footer>
  );
}
