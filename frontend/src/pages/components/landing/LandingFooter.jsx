import { ArrowUp, ShoppingBag } from "lucide-react";
import { Link } from "react-router";

const LandingFooter = () => (
  <footer className="bg-slate-950 px-5 pb-8 text-slate-400 sm:px-8 lg:px-10">
    <div className="mx-auto flex max-w-7xl flex-col gap-8 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <Link to="/" className="inline-flex items-center gap-2.5 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600"><ShoppingBag size={18} /></span>
          <span className="text-lg font-bold tracking-tight">Kasir<span className="text-blue-400">Kita</span></span>
        </Link>
        <p className="mt-3 text-xs">Bantu kelola aktivitas toko dengan lebih praktis.</p>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium">
        <a href="#fitur" className="transition hover:text-white">Fitur</a>
        <a href="#demo" className="transition hover:text-white">Transaksi</a>
        <a href="#tentang" className="transition hover:text-white">Tentang</a>
        <Link to="/login" className="transition hover:text-white">Masuk</Link>
        <a href="#beranda" aria-label="Kembali ke atas" className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 transition hover:border-blue-400 hover:text-white"><ArrowUp size={16} /></a>
      </div>
    </div>
    <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-6 text-center text-[11px] sm:text-left">© {new Date().getFullYear()} KasirKita. All rights reserved.</div>
  </footer>
);

export default LandingFooter;
