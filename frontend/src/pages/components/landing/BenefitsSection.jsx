import { LayoutDashboard, MonitorSmartphone, Workflow } from "lucide-react";

const benefits = [
  { icon: Workflow, title: "Alur kerja terhubung", text: "Transaksi, produk, stok, dan laporan berada dalam satu alur pengelolaan." },
  { icon: LayoutDashboard, title: "Informasi lebih terorganisir", text: "Bantu susun aktivitas operasional agar lebih mudah dipantau." },
  { icon: MonitorSmartphone, title: "Dibangun untuk kebutuhan toko", text: "Antarmuka aplikasi dirancang untuk mendukung aktivitas kasir sehari-hari." },
];

const BenefitsSection = () => (
  <section id="tentang" className="scroll-mt-24 bg-slate-950 py-20 text-white sm:py-24">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">Kenali KasirKita</span>
          <h2 className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Lebih fokus pada bisnis. Lebih sedikit urusan yang tercecer.</h2>
        </div>
        <p className="max-w-2xl text-base leading-8 text-slate-300">KasirKita menggabungkan kebutuhan dasar pengelolaan penjualan ke dalam satu aplikasi. Tujuannya sederhana: membantu aktivitas toko terasa lebih terstruktur dan mudah dijalankan.</p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {benefits.map(({ icon: Icon, title, text }) => (
          <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-blue-400/40 hover:bg-white/[0.07]">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300"><Icon size={21} /></span>
            <h3 className="mt-6 text-lg font-semibold text-white">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>
          </article>
        ))}
      </div>

      <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div><p className="text-sm font-semibold text-white">Teknologi di balik KasirKita</p><p className="mt-1 text-xs text-slate-400">Dibangun menggunakan teknologi web modern.</p></div>
        <div className="flex gap-3"><span className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200">React + Vite</span><span className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200">Django</span></div>
      </div>
    </div>
  </section>
);

export default BenefitsSection;
