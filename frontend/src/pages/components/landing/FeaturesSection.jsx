import { ArrowUpRight, BarChart3, Boxes, ClipboardList, Package } from "lucide-react";

const features = [
  {
    number: "01",
    title: "Transaksi penjualan",
    description: "Catat transaksi pelanggan melalui alur kasir yang praktis dan lebih terorganisir.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Manajemen produk",
    description: "Kelola daftar produk agar informasi barang lebih mudah ditemukan dan diperbarui.",
    icon: Package,
  },
  {
    number: "03",
    title: "Kontrol stok",
    description: "Pantau persediaan produk dan bantu jaga pencatatan stok tetap tertata.",
    icon: Boxes,
  },
  {
    number: "04",
    title: "Laporan penjualan",
    description: "Lihat rangkuman penjualan untuk membantu memahami aktivitas bisnis.",
    icon: BarChart3,
  },
];

const FeaturesSection = () => (
  <section id="fitur" className="scroll-mt-24 bg-slate-50 py-20 sm:py-24">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Fitur utama</span>
        <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Hal penting untuk operasional toko, dalam satu tempat.</h2>
        <p className="mt-4 text-base leading-7 text-slate-600">Dari transaksi hingga laporan, KasirKita menyatukan kebutuhan pengelolaan toko sehari-hari.</p>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {features.map(({ number, title, description, icon: Icon }) => (
          <article key={number} className="group rounded-2xl border border-slate-200/80 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5">
            <div className="flex items-start justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white"><Icon size={22} strokeWidth={1.9} /></span>
              <span className="text-xs font-semibold tracking-widest text-slate-300">{number}</span>
            </div>
            <h3 className="mt-7 text-lg font-bold text-slate-900">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
            <div className="mt-6 flex items-center gap-1 text-xs font-semibold text-blue-600 opacity-0 transition group-hover:opacity-100">Bagian dari KasirKita <ArrowUpRight size={14} /></div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
