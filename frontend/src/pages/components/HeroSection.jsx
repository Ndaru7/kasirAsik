import { ArrowRight, CheckCircle2, Play, ShieldCheck } from "lucide-react";
import { Link } from "react-router";
import Animation from "../../assets/animation_1.mp4";
import AnimationPoster from "../../assets/animation-poster.jpg";

const HeroSection = () => {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      <div className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-blue-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-72 w-72 rounded-full bg-sky-50 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 md:pb-24 md:pt-24 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:px-10">
        <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-2 text-xs font-semibold tracking-wide text-blue-700 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            Solusi kasir untuk bisnis yang terus bergerak
          </div>

          <h1 className="text-balance text-4xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.65rem]">
            Kelola penjualan lebih mudah, <span className="text-blue-600">setiap hari.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-base leading-8 text-slate-600 sm:text-lg lg:mx-0">
            KasirKita membantu aktivitas kasir dan pengelolaan toko dalam satu aplikasi. Catat transaksi, atur produk dan stok, lalu pantau laporan dengan lebih praktis.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <Link
              to="/login"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/25 focus:outline-none focus:ring-4 focus:ring-blue-200 sm:w-auto"
            >
              Mulai sekarang <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#fitur"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:w-auto"
            >
              <Play size={15} /> Jelajahi fitur
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs font-medium text-slate-500 sm:text-sm lg:justify-start">
            <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-blue-600" /> Transaksi lebih tertata</span>
            <span className="inline-flex items-center gap-2"><ShieldCheck size={16} className="text-blue-600" /> Pengelolaan terpusat</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-blue-100 via-sky-50 to-indigo-100 blur-xl sm:-inset-6" />
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2 shadow-2xl shadow-slate-900/10 sm:rounded-[1.75rem] sm:p-3">
            <div className="mb-2 flex items-center gap-1.5 px-2 py-1.5 sm:px-3">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
              <span className="ml-2 text-[10px] font-medium tracking-wide text-slate-400 sm:text-xs">KASIRKITA · EVERYDAY MADE SIMPLE</span>
            </div>
            <div className="aspect-video overflow-hidden rounded-xl bg-slate-100 sm:rounded-2xl">
              <video
                className="h-full w-full object-cover"
                src={Animation}
                poster={AnimationPoster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Animasi ilustrasi aktivitas kasir dan pelanggan"
              />
            </div>
          </div>
          <div className="absolute -bottom-5 left-3 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl shadow-slate-900/10 sm:flex md:-left-7">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><CheckCircle2 size={20} /></span>
            <span><span className="block text-xs font-semibold text-slate-900">Operasional lebih rapi</span><span className="mt-0.5 block text-[11px] text-slate-500">Satu alur untuk kebutuhan toko</span></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
