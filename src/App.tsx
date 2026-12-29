import { useEffect } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import Campus from "./pages/Campus";
import Home from "./pages/Home";
import MajorQuiz from "./pages/MajorQuiz";

function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const raf = requestAnimationFrame(() => {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
      return () => cancelAnimationFrame(raf);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

function NotFoundView() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-[var(--fe-sand)] px-4 py-16 text-[var(--fe-ink)]">
      <div className="pixel-box w-full max-w-md bg-white p-8 text-center">
        <p className="font-display text-3xl text-[var(--fe-coral)]">404</p>
        <h1 className="font-display mt-3 text-sm text-[var(--fe-ink)]">HALAMAN TIDAK DITEMUKAN</h1>
        <p className="mt-2.5 text-sm text-[var(--fe-muted)]">Alamat yang kamu buka tidak tersedia. Yuk kembali ke halaman utama FOKUS EXPO 2027.</p>
        <Link to="/" className="pixel-btn pixel-btn-yellow mt-6 w-full sm:w-auto">
          ← KEMBALI KE BERANDA
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/kampus" element={<Campus />} />
            <Route path="/jurusan" element={<MajorQuiz />} />
            <Route path="*" element={<NotFoundView />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
