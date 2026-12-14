import { Save, Star, X } from "lucide-react";

export interface TestimoniFormValues {
  namaPelanggan: string;
  namaLayanan: string;
  ulasan: string;
  rating: number;
  isPublished: boolean;
}

interface TestimoniModalProps {
  values: TestimoniFormValues;
  submitting: boolean;
  onChange: <K extends keyof TestimoniFormValues>(
    key: K,
    value: TestimoniFormValues[K]
  ) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

const MAX_STARS = 5;
const RATING_STARS = Array.from({ length: MAX_STARS }, (_, index) => index + 1);

function RatingSelector({
  rating,
  onSelect,
}: {
  rating: number;
  onSelect: (val: number) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
        Rating Bintang (1 - 5)
      </label>
      <div className="flex items-center gap-2">
        {RATING_STARS.map((starVal) => (
          <button
            key={starVal}
            type="button"
            onClick={() => onSelect(starVal)}
            className="p-1 text-slate-300 hover:text-amber-400"
          >
            <Star
              className={`w-6 h-6 ${
                starVal <= rating ? "text-amber-400 fill-amber-400" : "text-slate-300"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function TestimoniModal({
  values,
  submitting,
  onChange,
  onClose,
  onSubmit,
}: TestimoniModalProps) {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
          <h3 className="text-lg font-black text-slate-900">
            Tambah Ulasan Testimoni Baru
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Nama Pelanggan *
            </label>
            <input
              type="text"
              required
              value={values.namaPelanggan}
              onChange={(e) => onChange("namaPelanggan", e.target.value)}
              placeholder="Contoh: Bpk. H. Ahmad Dahlan"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Nama Layanan / Paket Terkait
            </label>
            <input
              type="text"
              value={values.namaLayanan}
              onChange={(e) => onChange("namaLayanan", e.target.value)}
              placeholder="Contoh: Paket Wisata Bromo Sunrise"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <RatingSelector
            rating={values.rating}
            onSelect={(val) => onChange("rating", val)}
          />

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Isi Ulasan / Testimoni *
            </label>
            <textarea
              required
              rows={4}
              value={values.ulasan}
              onChange={(e) => onChange("ulasan", e.target.value)}
              placeholder="Ceritakan pengalaman kepuasan berwisata bersama armada dan crew AS.Tour..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-medium focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="pub_check"
              checked={values.isPublished}
              onChange={(e) => onChange("isPublished", e.target.checked)}
              className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="pub_check" className="text-xs font-bold text-slate-700">
              Langsung publikasikan ke halaman Beranda
            </label>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>{submitting ? "Menyimpan..." : "Simpan Ulasan"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
