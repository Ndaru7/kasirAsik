import { useState } from "react";
import { Link } from "react-router";
import { Menu, ShoppingBag, X } from "lucide-react";

const navItems = [
  { label: "Fitur", href: "#fitur" },
  { label: "Transaksi", href: "#demo" },
  { label: "Tentang", href: "#tentang" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100/90 bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10" aria-label="Navigasi utama">
        <a href="#beranda" className="inline-flex items-center gap-2.5" aria-label="KasirKita, kembali ke beranda" onClick={() => setMenuOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/20"><ShoppingBag size={21} strokeWidth={2.2} /></span>
          <span className="text-xl font-bold tracking-tight text-slate-900">Kasir<span className="text-blue-600">Kita</span></span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-slate-600 transition hover:text-blue-600">{item.label}</a>
          ))}
        </div>

        <div className="hidden md:block">
          <Link to="/login" className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100">Masuk</Link>
        </div>

        <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 md:hidden" aria-label={menuOpen ? "Tutup menu" : "Buka menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-4 shadow-lg md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700">{item.label}</a>
            ))}
            <Link to="/login" onClick={() => setMenuOpen(false)} className="mt-2 rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white">Masuk</Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
