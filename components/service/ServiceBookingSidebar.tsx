import { Clock, MessageCircle, PhoneCall, ShieldCheck, Sparkles } from "lucide-react";

interface ServiceBookingSidebarProps {
  formattedPrice: string;
  waUrl: string;
  customWaUrl: string;
}

export default function ServiceBookingSidebar({
  formattedPrice,
  waUrl,
  customWaUrl,
}: ServiceBookingSidebarProps) {
  return (
    <div className="lg:col-span-4">
      <div className="sticky top-24 space-y-6">
        <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200/80 shadow-xl shadow-blue-900/5">
          <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block mb-1">
            Tarif Terbaik
          </span>
          <div className="text-3xl font-black text-blue-700 mb-1">
            {formattedPrice}
          </div>
          <span className="text-xs text-slate-400 block mb-6">
            *Tarif dapat dinegosiasikan sesuai jumlah seat &amp; kebutuhan rute
          </span>

          <div className="space-y-2.5 pb-6 mb-6 border-b border-slate-100 text-xs text-slate-600 font-medium">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Armada Resmi &amp; Pengemudi Berpengalaman</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Pemesanan Tanpa Registrasi Akun</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              <span>Respon WhatsApp Cepat 24 Jam</span>
            </div>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm tracking-wide shadow-lg shadow-emerald-600/30 hover:shadow-xl transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-center"
          >
            <MessageCircle className="w-5 h-5 text-white" />
            <span>Pesan via WhatsApp</span>
          </a>
        </div>

        <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white p-6 rounded-2xl shadow-md space-y-3">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <PhoneCall className="w-4 h-4" />
            <span>Konsultasi Khusus</span>
          </div>
          <h4 className="text-base font-bold">Punya Rencana Perjalanan Khusus?</h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            AS.Tour Travel siap merancang rute kustom untuk instansi, sekolah, atau keluarga besar Anda.
          </p>
          <a
            href={customWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 text-xs font-bold text-amber-300 hover:text-white underline underline-offset-4"
          >
            Hubungi Admin Hotline &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
