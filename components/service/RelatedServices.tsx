import Link from "next/link";
import type { Layanan } from "@/lib/types";

interface RelatedServicesProps {
  relatedLayanan: Layanan[];
  formatPrice: (value: number) => string;
  fallbackImageUrl: string;
}

export default function RelatedServices({
  relatedLayanan,
  formatPrice,
  fallbackImageUrl,
}: RelatedServicesProps) {
  if (relatedLayanan.length === 0) return null;

  return (
    <div className="mt-20 pt-12 border-t border-slate-200">
      <h3 className="text-2xl font-black text-slate-900 mb-8">
        Layanan Lain yang Mungkin Anda Sukai
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {relatedLayanan.map((item) => (
          <Link
            key={item.id_layanan}
            href={`/katalog/${item.slug}`}
            className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-lg transition-all p-4 flex gap-4 items-center"
          >
            <div
              className="w-20 h-20 rounded-xl bg-cover bg-center shrink-0"
              style={{
                backgroundImage: `url(${
                  item.foto?.[0]?.file_foto || fallbackImageUrl
                })`,
              }}
            />
            <div className="overflow-hidden">
              <span className="text-[10px] font-bold text-blue-600 uppercase">
                {item.kategori?.nama_kategori}
              </span>
              <h4 className="text-sm font-bold text-slate-800 group-hover:text-blue-700 truncate">
                {item.nama_layanan}
              </h4>
              <span className="text-xs font-black text-slate-900 block mt-1">
                {formatPrice(item.harga)}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
