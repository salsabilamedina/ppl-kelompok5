import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import type { Layanan } from "@/lib/types";

interface CatalogCardProps {
  item: Layanan;
  formattedPrice: string;
  fallbackImageUrl: string;
}

export default function CatalogCard({
  item,
  formattedPrice,
  fallbackImageUrl,
}: CatalogCardProps) {
  const primaryPhoto =
    item.foto && item.foto.length > 0
      ? item.foto.find((photo) => photo.is_primary)?.file_foto ||
        item.foto[0].file_foto
      : fallbackImageUrl;

  return (
    <div className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-sky-200 transition-all duration-300">
      <div className="relative h-56 overflow-hidden bg-slate-100">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url(${primaryPhoto})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/95 backdrop-blur-md text-blue-800 shadow-sm">
            {item.kategori?.nama_kategori}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-xs font-medium text-white/95 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-md">
          <Clock className="w-3.5 h-3.5 text-amber-400" />
          <span>{item.durasi}</span>
        </div>
      </div>

      <div className="flex-1 p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold mb-2">
            <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
            <span className="truncate">{item.tujuan}</span>
          </div>

          <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-2 mb-2.5">
            <Link href={`/katalog/${item.slug}`}>{item.nama_layanan}</Link>
          </h3>

          <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
            {item.deskripsi}
          </p>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-slate-500 block uppercase font-bold tracking-wider">
              Mulai dari
            </span>
            <span className="text-lg font-extrabold text-blue-700">
              {formattedPrice}
            </span>
          </div>

          <Link
            href={`/katalog/${item.slug}`}
            className="inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold bg-sky-50 group-hover:bg-sky-600 text-blue-700 group-hover:text-white transition-all shadow-sm"
          >
            <span>Lihat Detail</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
