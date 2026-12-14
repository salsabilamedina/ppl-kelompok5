import { Clock, Filter, Search, SlidersHorizontal, X } from "lucide-react";
import type { Kategori, Layanan } from "@/lib/types";

interface CatalogFilterBarProps {
  searchQuery: string;
  selectedDuration: string;
  sortBy: string;
  selectedCategory: string;
  kategoriList: Kategori[];
  allLayanan: Layanan[];
  onSearchChange: (value: string) => void;
  onDurationChange: (value: string) => void;
  onSortChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onReset: () => void;
}

export default function CatalogFilterBar({
  searchQuery,
  selectedDuration,
  sortBy,
  selectedCategory,
  kategoriList,
  allLayanan,
  onSearchChange,
  onDurationChange,
  onSortChange,
  onCategoryChange,
  onReset,
}: CatalogFilterBarProps) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama layanan atau destinasi..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-sky-600 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="md:col-span-3">
          <div className="relative">
            <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={selectedDuration}
              onChange={(e) => onDurationChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-sky-600 cursor-pointer"
            >
              <option value="semua">Semua Durasi</option>
              <option value="1-hari">1 Hari / Harian</option>
              <option value="multi-hari">2 Hari ke Atas (Inap)</option>
            </select>
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="relative">
            <SlidersHorizontal className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-sky-600 cursor-pointer"
            >
              <option value="default">Urutkan Rekomendasi</option>
              <option value="price-low">Harga: Rendah ke Tinggi</option>
              <option value="price-high">Harga: Tinggi ke Rendah</option>
              <option value="name-asc">Nama: A - Z</option>
            </select>
          </div>
        </div>

        <div className="md:col-span-1 flex justify-end">
          <button
            onClick={onReset}
            title="Reset Filter"
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-500 transition-colors"
          >
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pt-5 mt-4 border-t border-slate-100 scrollbar-none">
        <button
          onClick={() => onCategoryChange("semua")}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
            selectedCategory === "semua"
              ? "bg-sky-700 text-white shadow-md shadow-sky-700/20"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          Semua Layanan ({allLayanan.length})
        </button>
        {kategoriList.map((kat) => {
          const count = allLayanan.filter(
            (layanan) => layanan.kategori?.slug === kat.slug
          ).length;
          const isSelected = selectedCategory === kat.slug;
          return (
            <button
              key={kat.id_kategori}
              onClick={() => onCategoryChange(kat.slug)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                isSelected
                  ? "bg-sky-700 text-white shadow-md shadow-sky-700/20"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {kat.nama_kategori} ({count})
            </button>
          );
        })}
      </div>
    </div>
  );
}
