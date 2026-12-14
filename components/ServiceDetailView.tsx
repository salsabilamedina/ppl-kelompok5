"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, ChevronRight, Clock, MapPin, Share2 } from "lucide-react";
import type { Layanan, ProfilPerusahaan } from "@/lib/types";
import ServiceGallery from "@/components/service/ServiceGallery";
import ServiceFacilities from "@/components/service/ServiceFacilities";
import ServiceBookingSidebar from "@/components/service/ServiceBookingSidebar";
import RelatedServices from "@/components/service/RelatedServices";

interface ServiceDetailViewProps {
  layanan: Layanan;
  profil: ProfilPerusahaan;
  relatedLayanan: Layanan[];
}

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function ServiceDetailView({
  layanan,
  profil,
  relatedLayanan,
}: ServiceDetailViewProps) {
  const photos =
    layanan.foto && layanan.foto.length > 0
      ? layanan.foto
      : [
          {
            id_foto: 1,
            id_layanan: layanan.id_layanan,
            file_foto:
              "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
            is_primary: true,
          },
        ];

  const [activePhoto, setActivePhoto] = useState(
    photos.find((photo) => photo.is_primary)?.file_foto || photos[0].file_foto
  );

  const waUrl = `https://wa.me/${profil.kontak_whatsapp}?text=${encodeURIComponent(
    `Halo AS.Tour, saya tertarik dengan paket ${layanan.nama_layanan}`
  )}`;
  const customWaUrl = `https://wa.me/${profil.kontak_whatsapp}?text=${encodeURIComponent(
    `Halo Admin AS.Tour, saya ingin berkonsultasi custom trip untuk ${layanan.nama_layanan}`
  )}`;

  const includes =
    layanan.fasilitas?.filter((facility) => facility.tipe === "include") || [];
  const excludes =
    layanan.fasilitas?.filter((facility) => facility.tipe === "exclude") || [];

  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      navigator
        .share({
          title: layanan.nama_layanan,
          text: `Lihat penawaran ${layanan.nama_layanan} di AS.TOUR TRAVEL`,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Tautan berhasil disalin ke clipboard!");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6 overflow-x-auto">
        <Link href="/" className="hover:text-blue-700">
          Beranda
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/katalog" className="hover:text-blue-700">
          Katalog
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-800 truncate">{layanan.nama_layanan}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
              {layanan.kategori?.nama_kategori}
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              {layanan.nama_layanan}
            </h1>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-3 text-xs sm:text-sm text-slate-600 font-semibold">
              <span className="flex items-center gap-1.5 text-rose-600">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{layanan.tujuan}</span>
              </span>
              <span className="flex items-center gap-1.5 text-blue-600">
                <Clock className="w-4 h-4 shrink-0" />
                <span>Durasi: {layanan.durasi}</span>
              </span>
              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 transition-colors ml-auto"
              >
                <Share2 className="w-4 h-4" />
                <span>Bagikan</span>
              </button>
            </div>
          </div>

          <ServiceGallery
            photos={photos}
            activePhoto={activePhoto}
            onSelectPhoto={setActivePhoto}
          />

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
              Deskripsi Layanan
            </h2>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {layanan.deskripsi}
            </p>
          </div>

          {layanan.itinerary && (
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Calendar className="w-5 h-5 text-amber-600" />
                <h2 className="text-xl font-bold text-slate-900">
                  Rencana Perjalanan (Itinerary)
                </h2>
              </div>
              <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 text-slate-700 text-xs sm:text-sm font-mono whitespace-pre-line leading-relaxed">
                {layanan.itinerary}
              </div>
            </div>
          )}

          <ServiceFacilities includes={includes} excludes={excludes} />
        </div>

        <ServiceBookingSidebar
          formattedPrice={formatRupiah(layanan.harga)}
          waUrl={waUrl}
          customWaUrl={customWaUrl}
        />
      </div>

      <RelatedServices
        relatedLayanan={relatedLayanan}
        formatPrice={formatRupiah}
        fallbackImageUrl="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80"
      />
    </div>
  );
}
