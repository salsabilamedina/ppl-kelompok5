import { CheckCircle, Star, Trash2, XCircle } from "lucide-react";
import type { Testimoni } from "@/lib/types";

interface TestimoniCardProps {
  item: Testimoni;
  onTogglePublish: (item: Testimoni) => void;
  onDelete: (id: number, name: string) => void;
}

const MAX_STARS = 5;
const STAR_INDICES = Array.from({ length: MAX_STARS }, (_, index) => index);

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {STAR_INDICES.map((starIndex) => (
        <Star
          key={starIndex}
          className={`w-4 h-4 ${
            starIndex < rating
              ? "text-amber-400 fill-amber-400"
              : "text-slate-200"
          }`}
        />
      ))}
    </div>
  );
}

export default function TestimoniCard({
  item,
  onTogglePublish,
  onDelete,
}: TestimoniCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all">
      <div>
        <div className="flex items-center justify-between mb-3">
          <StarRating rating={item.rating} />

          <button
            onClick={() => onTogglePublish(item)}
            className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 transition-colors ${
              item.is_published
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            {item.is_published ? (
              <>
                <CheckCircle className="w-3 h-3 text-emerald-600" />
                <span>Tayang</span>
              </>
            ) : (
              <>
                <XCircle className="w-3 h-3 text-slate-400" />
                <span>Disembunyikan</span>
              </>
            )}
          </button>
        </div>

        <p className="text-xs text-slate-700 italic leading-relaxed mb-4">
          &ldquo;{item.ulasan}&rdquo;
        </p>
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
        <div>
          <h4 className="text-xs font-bold text-slate-900">{item.nama_pelanggan}</h4>
          {item.nama_layanan && (
            <span className="text-[10px] text-blue-600 block">
              {item.nama_layanan}
            </span>
          )}
        </div>

        <button
          onClick={() => onDelete(item.id_testimoni, item.nama_pelanggan)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
          title="Hapus"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
