"use client";

import { useState, useMemo } from "react";
import { Compass } from "lucide-react";
import type { Kategori, Layanan } from "@/lib/types";
import { DEFAULT_UNSPLASH_PHOTO_ID, unsplashUrl } from "@/lib/constants";
import CatalogFilterBar from "@/components/catalog/CatalogFilterBar";
import CatalogCard from "@/components/catalog/CatalogCard";

interface CatalogViewProps {
  initialLayanan: Layanan[];
  kategoriList: Kategori[];
  initialCategory?: string;
  initialSearch?: string;
}

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);

function matchesDurationFilter(durasi: string, selectedDuration: string): boolean {
  if (selectedDuration === "semua") return true;
  const lower = durasi.toLowerCase();
  const isOneDay = lower.includes("1 hari") || lower.includes("harian");
  if (selectedDuration === "1-hari") return isOneDay;
  if (selectedDuration === "multi-hari") return !isOneDay;
  return true;
}

function matchesSearchQuery(item: Layanan, query: string): boolean {
  if (query.trim() === "") return true;
  const keyword = query.toLowerCase().trim();
  return (
    item.nama_layanan.toLowerCase().includes(keyword) ||
    item.tujuan.toLowerCase().includes(keyword) ||
    item.deskripsi.toLowerCase().includes(keyword)
  );
}

function sortLayanan(list: Layanan[], sortBy: string): Layanan[] {
  return [...list].sort((first, second) => {
    if (sortBy === "price-low") return first.harga - second.harga;
    if (sortBy === "price-high") return second.harga - first.harga;
    if (sortBy === "name-asc")
      return first.nama_layanan.localeCompare(second.nama_layanan);
    return 0;
  });
}

export default function CatalogView({
  initialLayanan,
  kategoriList,
  initialCategory = "semua",
  initialSearch = "",
}: CatalogViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [selectedDuration, setSelectedDuration] = useState<string>("semua");
  const [sortBy, setSortBy] = useState<string>("default");

  const filteredList = useMemo(() => {
    const matched = initialLayanan.filter((item) => {
      if (
        selectedCategory !== "semua" &&
        item.kategori?.slug !== selectedCategory
      ) {
        return false;
      }
      if (!matchesSearchQuery(item, searchQuery)) return false;
      return matchesDurationFilter(item.durasi, selectedDuration);
    });
    return sortLayanan(matched, sortBy);
  }, [initialLayanan, selectedCategory, searchQuery, selectedDuration, sortBy]);

  const resetFilters = () => {
    setSelectedCategory("semua");
    setSearchQuery("");
    setSelectedDuration("semua");
    setSortBy("default");
  };

  return (
    <div className="space-y-8">
      <CatalogFilterBar
        searchQuery={searchQuery}
        selectedDuration={selectedDuration}
        sortBy={sortBy}
        selectedCategory={selectedCategory}
        kategoriList={kategoriList}
        allLayanan={initialLayanan}
        onSearchChange={setSearchQuery}
        onDurationChange={setSelectedDuration}
        onSortChange={setSortBy}
        onCategoryChange={setSelectedCategory}
        onReset={resetFilters}
      />

      <div className="flex items-center justify-between text-xs text-slate-500 font-semibold px-1">
        <span>
          Menampilkan {filteredList.length} dari total {initialLayanan.length} layanan
        </span>
        {(selectedCategory !== "semua" ||
          searchQuery ||
          selectedDuration !== "semua") && (
          <button
            onClick={resetFilters}
            className="text-blue-700 hover:underline flex items-center gap-1"
          >
            <span>Hapus Semua Filter</span>
          </button>
        )}
      </div>

      {filteredList.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 p-8">
          <Compass className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-800">
            Tidak Ada Layanan yang Ditemukan
          </h3>
          <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
            Coba ubah kata kunci pencarian atau reset filter untuk melihat katalog layanan lainnya.
          </p>
          <button
            onClick={resetFilters}
            className="mt-5 px-5 py-2.5 bg-sky-700 text-white text-xs font-bold rounded-xl shadow-md"
          >
            Tampilkan Semua Layanan
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredList.map((item) => (
            <CatalogCard
              key={item.id_layanan}
              item={item}
              formattedPrice={formatRupiah(item.harga)}
              fallbackImageUrl={unsplashUrl(DEFAULT_UNSPLASH_PHOTO_ID, 800)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
