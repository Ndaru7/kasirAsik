import { ArrowRight, Check, ReceiptText } from "lucide-react";
import { Link } from "react-router";
import TransactionAnimation from "../../../assets/animation_2.mp4";
import TransactionPoster from "../../../assets/animation-2-poster.jpg";

const TransactionShowcase = () => (
  <section id="demo" className="scroll-mt-24 overflow-hidden bg-white py-20 sm:py-24">
    <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.08fr] lg:gap-16 lg:px-10">
      <div className="order-2 lg:order-1">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-2 shadow-2xl shadow-slate-900/10 sm:rounded-[1.75rem] sm:p-3">
          <div className="mb-2 flex items-center justify-between px-2 py-1.5 sm:px-3">
            <div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><ReceiptText size={17} /></span><span className="text-xs font-semibold text-slate-700">Aktivitas transaksi</span></div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">Ilustrasi</span>
          </div>
          <div className="aspect-video overflow-hidden rounded-xl bg-slate-100 sm:rounded-2xl">
            <video
              className="h-full w-full object-cover"
              src={TransactionAnimation}
              poster={TransactionPoster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Animasi ilustrasi kasir melayani pelanggan dan menyelesaikan transaksi"
            />
          </div>
        </div>
      </div>

      <div className="order-1 mx-auto max-w-xl lg:order-2">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Lebih dekat dengan aktivitas toko</span>
        <h2 className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">Transaksi yang tertata, pengalaman belanja yang lebih nyaman.</h2>
        <p className="mt-5 text-base leading-8 text-slate-600">Setiap transaksi adalah bagian penting dari bisnis. KasirKita dirancang untuk membantu proses pencatatan penjualan berjalan lebih teratur, sehingga Anda dapat lebih fokus melayani pelanggan.</p>
        <ul className="mt-7 space-y-3">
          {["Pencatatan transaksi penjualan", "Pengelolaan produk dan persediaan", "Rangkuman aktivitas penjualan"].map((item) => (
            <li key={item} className="flex items-center gap-3 text-sm font-medium text-slate-700"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600"><Check size={14} strokeWidth={2.5} /></span>{item}</li>
          ))}
        </ul>
        <Link to="/login" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:gap-3 hover:text-blue-700">Jelajahi KasirKita <ArrowRight size={17} /></Link>
      </div>
    </div>
  </section>
);

export default TransactionShowcase;
