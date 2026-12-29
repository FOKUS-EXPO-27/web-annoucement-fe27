import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const NAV_LINKS = [
  { label: "TENTANG", to: "/#tentang" },
  { label: "KAMPUS", to: "/#kampus" },
  { label: "RUNDOWN", to: "/#rundown" },
  { label: "MERCH", to: "/#merch" },
];

export default function Navbar() {
  const location = useLocation();
  const routeKey = `${location.pathname}${location.hash}`;
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevRouteKey, setPrevRouteKey] = useState(routeKey);
  const [logoError, setLogoError] = useState(false);

  // Tutup menu otomatis saat route berubah (termasuk tombol Back/Forward browser)
  if (prevRouteKey !== routeKey) {
    setPrevRouteKey(routeKey);
    if (menuOpen) {
      setMenuOpen(false);
    }
  }

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b-4 border-black bg-black text-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:h-[72px] md:px-6">
          {/* Brand Logo */}
          <Link to="/" className="flex shrink-0 items-center gap-2.5 focus:outline-none">
            {logoError ? (
              <span className="inline-flex h-8 w-8 items-center justify-center border-2 border-white font-display text-[9px] text-white">FE</span>
            ) : (
              <img src="/sprites/logo-fe27.png" alt="Logo FOKUS EXPO 2027" onError={() => setLogoError(true)} className="pixel-sprite h-8 w-auto object-contain md:h-9" />
            )}
            <span className="font-display text-sm tracking-wider text-white md:text-base">FE27</span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Navigasi utama" className="hidden items-center gap-6 md:flex lg:gap-8">
            {NAV_LINKS.map((item) => (
              <Link key={item.to} to={item.to} className="font-display text-[10px] tracking-wider text-white transition-colors hover:text-[var(--fe-yellow)] lg:text-[11px]">
                {item.label}
              </Link>
            ))}
            <Link to="/jurusan" className="border-2 border-black bg-[var(--fe-yellow)] px-4 py-2 font-display text-[10px] tracking-wider text-black transition-transform hover:-translate-y-0.5 lg:text-[11px]">
              JURUSAN
            </Link>
          </nav>

          {/* Right HUD status badge (Desktop, dekorasi RPG sesuai Figma) */}
          <div className="hidden items-center gap-3 md:flex" aria-hidden="true">
            <div className="flex items-center gap-1.5 border-2 border-[#3b6e67] bg-[#84c9bc] px-2 py-1">
              {/* Home */}
              <svg width="12" height="12" viewBox="0 0 8 8" shapeRendering="crispEdges">
                <path d="M3 1h2v1h1v1h1v1H6v3H2V4H1V3h1V2h1z" fill="#134e4a" />
                <rect x="3" y="5" width="2" height="2" fill="#84c9bc" />
              </svg>
              {/* Tools */}
              <svg width="12" height="12" viewBox="0 0 8 8" shapeRendering="crispEdges">
                <path d="M1 1h2v1h1v2H3v1H2v2H1V5h1V3H1zM5 2h2v1H6v1h1v2H5V4h1V3H5z" fill="#134e4a" />
              </svg>
              {/* People */}
              <svg width="12" height="12" viewBox="0 0 8 8" shapeRendering="crispEdges">
                <rect x="1" y="2" width="2" height="2" fill="#134e4a" />
                <rect x="5" y="2" width="2" height="2" fill="#134e4a" />
                <rect x="0" y="5" width="4" height="2" fill="#134e4a" />
                <rect x="4" y="5" width="4" height="2" fill="#134e4a" />
              </svg>
              {/* Star */}
              <svg width="12" height="12" viewBox="0 0 8 8" shapeRendering="crispEdges">
                <path d="M3 1h2v2h2v2H5v2H3V5H1V3h2z" fill="#134e4a" />
              </svg>
            </div>

            <div className="relative flex items-center pl-3">
              <svg width="20" height="18" viewBox="0 0 10 9" shapeRendering="crispEdges" className="absolute left-0 top-1/2 -translate-y-1/2">
                <path d="M2 0h2v1h2V0h2v1h1v3H8v2H6v2H4V6H2V4H1V1h1z" fill="#000" />
                <path d="M2 1h2v1h2V1h2v3H7v2H5v1H4V6H3V4H2z" fill="#d97679" />
                <rect x="2" y="2" width="1" height="1" fill="#ffd4d6" />
              </svg>
              <span className="border-2 border-[#000] bg-[#e0b8b9] px-3 py-0.5 pl-4 font-display text-[9px] text-black">5</span>
            </div>
          </div>

          {/* Mobile Controls — hamburger bersih tanpa teks kecil "MENU" */}
          <div className="flex items-center gap-2.5 md:hidden">
            <Link to="/jurusan" className="border-2 border-white/20 bg-[var(--fe-yellow)] px-3 py-2 font-display text-[9px] text-black active:translate-y-[1px]">
              JURUSAN
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={menuOpen}
              className="flex h-11 w-11 items-center justify-center border-[3px] border-black bg-[var(--fe-blue)] text-white shadow-[0_3px_0_#000] active:translate-y-[2px] active:shadow-[0_1px_0_#000]"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="3" y="5" width="18" height="3" />
                <rect x="3" y="10.5" width="18" height="3" />
                <rect x="3" y="16" width="18" height="3" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Pause Menu Overlay */}
      {menuOpen && (
        <div role="dialog" aria-modal="true" aria-label="Menu navigasi mobile" className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--fe-indigo)] text-white md:hidden">
          <div className="flex flex-1 flex-col px-5 pt-5 pb-4">
            <div className="flex items-center justify-between border-b-2 border-white/20 pb-4">
              <Link to="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-2.5">
                {!logoError && <img src="/sprites/logo-fe27.png" alt="Logo FOKUS EXPO 2027" className="pixel-sprite h-8 w-auto object-contain" />}
                <span className="font-display text-sm text-[var(--fe-yellow)]">FE27</span>
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Tutup menu navigasi"
                className="flex h-11 w-11 items-center justify-center border-[3px] border-black bg-[var(--fe-coral)] text-black shadow-[0_3px_0_#000] active:translate-y-[2px]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M5 3h3v3h3v3h2V6h3V3h3v3h-3v3h-3v2h3v3h3v3h-3v-3h-3v-3h-2v3H8v3H5v-3h3v-3h3v-2H8V6H5V3z" />
                </svg>
              </button>
            </div>

            <div className="mt-6">
              <h2 className="font-display text-2xl tracking-wider text-[var(--fe-yellow)]">PAUSE MENU</h2>
              <p className="mt-2 text-xs text-white/85">Pilih tujuan di dunia FE27.</p>
            </div>

            <nav className="mt-6 flex flex-col gap-3">
              {NAV_LINKS.map((item, idx) => (
                <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)} className="pixel-box flex min-h-[54px] items-center justify-between bg-[var(--fe-sand)] px-4 text-black active:translate-y-[2px]">
                  <div className="flex items-center gap-3.5">
                    <span className="font-display text-[10px] text-[var(--fe-indigo)]">0{idx + 1}</span>
                    <span className="font-display text-xs tracking-wider">{item.label}</span>
                  </div>
                  <span className="font-display text-xs text-black" aria-hidden="true">
                    →
                  </span>
                </Link>
              ))}
              <Link to="/jurusan" onClick={() => setMenuOpen(false)} className="pixel-box flex min-h-[54px] items-center justify-between bg-[var(--fe-yellow)] px-4 text-black active:translate-y-[2px]">
                <div className="flex items-center gap-3.5">
                  <span className="font-display text-[10px] text-[var(--fe-indigo)]">05</span>
                  <span className="font-display text-xs tracking-wider">JURUSAN</span>
                </div>
                <span className="font-display text-xs text-black" aria-hidden="true">
                  →
                </span>
              </Link>
            </nav>

            <div className="mt-auto flex items-end justify-start pt-6 pl-4" aria-hidden="true">
              <img src="/sprites/signpost.png" alt="" className="pixel-sprite h-14 w-auto object-contain" />
            </div>
          </div>

          <div aria-hidden="true" className="pixel-ground-strip shrink-0" />
        </div>
      )}
    </>
  );
}
