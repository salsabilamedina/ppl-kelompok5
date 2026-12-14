import { CheckCircle2, XCircle } from "lucide-react";
import type { Fasilitas } from "@/lib/types";

interface ServiceFacilitiesProps {
  includes: Fasilitas[];
  excludes: Fasilitas[];
}

export default function ServiceFacilities({
  includes,
  excludes,
}: ServiceFacilitiesProps) {
  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-sm space-y-6">
      <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
        Rincian Fasilitas Perjalanan
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-emerald-50/60 p-5 rounded-xl border border-emerald-100">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm mb-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Fasilitas Termasuk (Include):</span>
          </div>
          {includes.length > 0 ? (
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {includes.map((item) => (
                <li key={item.id_fasilitas} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item.nama_fasilitas}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-slate-500 italic">
              Termasuk fasilitas standar armada &amp; pemandu.
            </p>
          )}
        </div>

        <div className="bg-rose-50/60 p-5 rounded-xl border border-rose-100">
          <div className="flex items-center gap-2 text-rose-800 font-bold text-sm mb-3">
            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>Tidak Termasuk (Exclude):</span>
          </div>
          {excludes.length > 0 ? (
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {excludes.map((item) => (
                <li key={item.id_fasilitas} className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{item.nama_fasilitas}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-slate-500 italic">
              Tidak termasuk pengeluaran pribadi di luar program.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
