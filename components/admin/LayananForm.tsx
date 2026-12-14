"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Save } from "lucide-react";
import type { Kategori } from "@/lib/types";
import type { LayananFormFields } from "@/lib/layanan/payload";
import { generateSlug } from "@/lib/layanan/slug";

export interface LayananFormProps {
  mode: "create" | "edit";
  initialValues: LayananFormFields;
  kategoriList: Kategori[];
  onSubmit: (fields: LayananFormFields) => Promise<void>;
  submitLabel: string;
  submittingLabel?: string;
  submitting: boolean;
  errorMsg: string;
  title: string;
  subtitle: string;
}

const PHOTO_PRESETS = [
  {
    label: "Bromo",
    url: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Jogja",
    url: "https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Ziarah",
    url: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Offroad / Bus",
    url: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80",
  },
];

function FotoField({
  fotoUrl,
  onChange,
  mode,
}: {
  fotoUrl: string;
  onChange: (val: string) => void;
  mode: "create" | "edit";
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
          URL Foto Utama (Opsional)
        </label>
        <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
          <span>Preset cepat:</span>
          {PHOTO_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => onChange(preset.url)}
              className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <input
          type="text"
          value={fotoUrl}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            mode === "create"
              ? "https://images.unsplash.com/... (atau kosongkan untuk gambar default)"
              : "https://images.unsplash.com/..."
          }
          className="flex-1 w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        {fotoUrl.trim() && (
          <div
            className="w-16 h-10 rounded-lg bg-cover bg-center border border-slate-200 shrink-0"
            style={{ backgroundImage: `url(${fotoUrl.trim()})` }}
            title="Pratinjau Foto"
          />
        )}
      </div>
      <p className="text-[11px] text-slate-400 mt-1">
        Bisa menggunakan URL gambar dari Unsplash, Cloudinary, Imgur, atau link foto publik lainnya.
      </p>
    </div>
  );
}

function FasilitasFields({
  includesText,
  excludesText,
  onIncludesChange,
  onExcludesChange,
}: {
  includesText: string;
  excludesText: string;
  onIncludesChange: (val: string) => void;
  onExcludesChange: (val: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div>
        <label className="block text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2">
          Fasilitas Include (1 baris per item)
        </label>
        <textarea
          rows={5}
          value={includesText}
          onChange={(e) => onIncludesChange(e.target.value)}
          className="w-full bg-emerald-50/50 border border-emerald-200 rounded-xl p-3 text-xs font-medium focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-rose-800 uppercase tracking-wider mb-2">
          Fasilitas Exclude (1 baris per item)
        </label>
        <textarea
          rows={5}
          value={excludesText}
          onChange={(e) => onExcludesChange(e.target.value)}
          className="w-full bg-rose-50/50 border border-rose-200 rounded-xl p-3 text-xs font-medium focus:bg-white focus:outline-none focus:ring-1 focus:ring-rose-500"
        />
      </div>
    </div>
  );
}

export default function LayananForm({
  mode,
  initialValues,
  kategoriList,
  onSubmit,
  submitLabel,
  submittingLabel = "Menyimpan...",
  submitting,
  errorMsg,
  title,
  subtitle,
}: LayananFormProps) {
  const [namaLayanan, setNamaLayanan] = useState(initialValues.namaLayanan);
  const [slug, setSlug] = useState(initialValues.slug);
  const [idKategori, setIdKategori] = useState(initialValues.idKategori);
  const [tujuan, setTujuan] = useState(initialValues.tujuan);
  const [durasi, setDurasi] = useState(initialValues.durasi);
  const [harga, setHarga] = useState(initialValues.harga);
  const [isActive, setIsActive] = useState(initialValues.isActive);
  const [deskripsi, setDeskripsi] = useState(initialValues.deskripsi);
  const [itinerary, setItinerary] = useState(initialValues.itinerary);
  const [fotoUrl, setFotoUrl] = useState(initialValues.fotoUrl);
  const [includesText, setIncludesText] = useState(initialValues.includesText);
  const [excludesText, setExcludesText] = useState(initialValues.excludesText);

  const effectiveKategori =
    idKategori || (kategoriList[0] ? String(kategoriList[0].id_kategori) : "");

  const handleNameChange = (val: string) => {
    setNamaLayanan(val);
    if (mode === "create") {
      setSlug(generateSlug(val));
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
      namaLayanan,
      slug,
      idKategori: effectiveKategori,
      tujuan,
      durasi,
      harga,
      isActive,
      deskripsi,
      itinerary,
      fotoUrl,
      includesText,
      excludesText,
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/admin/dashboard/layanan"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Layanan</span>
        </Link>

        {mode === "edit" && slug && (
          <Link
            href={`/katalog/${slug}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Lihat Tampilan Publik</span>
          </Link>
        )}
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <div className="border-b border-slate-100 pb-5 mb-6">
          <h2 className="text-xl font-black text-slate-900 tracking-tight">{title}</h2>
          <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleFormSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Nama Layanan *
              </label>
              <input
                type="text"
                required
                value={namaLayanan}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder={
                  mode === "create"
                    ? "Contoh: Paket Wisata Bromo Sunrise Eksklusif"
                    : undefined
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {mode === "create" ? "Slug URL (Otomatis) *" : "Slug URL *"}
              </label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder={
                  mode === "create" ? "paket-wisata-bromo-sunrise-eksklusif" : undefined
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-mono text-slate-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Kategori Layanan *
              </label>
              <select
                value={effectiveKategori}
                onChange={(e) => setIdKategori(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
              >
                {kategoriList.map((k) => (
                  <option key={k.id_kategori} value={k.id_kategori}>
                    {k.nama_kategori}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Tujuan / Destinasi *
              </label>
              <input
                type="text"
                required
                value={tujuan}
                onChange={(e) => setTujuan(e.target.value)}
                placeholder={mode === "create" ? "Contoh: Malang - Batu - Bromo" : undefined}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Durasi Perjalanan *
              </label>
              <input
                type="text"
                required
                value={durasi}
                onChange={(e) => setDurasi(e.target.value)}
                placeholder={
                  mode === "create" ? "Contoh: 3 Hari 2 Malam / Harian" : undefined
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Harga Mulai Dari (Rupiah) *
              </label>
              <input
                type="number"
                required
                min="0"
                value={harga}
                onChange={(e) => setHarga(e.target.value)}
                placeholder={mode === "create" ? "Contoh: 350000" : undefined}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center gap-3 pt-6">
              <input
                type="checkbox"
                id="is_active_toggle"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <label
                htmlFor="is_active_toggle"
                className="text-xs font-bold text-slate-800 cursor-pointer"
              >
                Tayangkan langsung di katalog publik website
              </label>
            </div>
          </div>

          <FotoField fotoUrl={fotoUrl} onChange={setFotoUrl} mode={mode} />

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Deskripsi Lengkap Layanan *
            </label>
            <textarea
              required
              rows={4}
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              placeholder={
                mode === "create"
                  ? "Jelaskan detail fasilitas armada, daya tarik destinasi, dan pengalaman berwisata yang ditawarkan..."
                  : undefined
              }
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs font-medium focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Rencana Perjalanan (Itinerary) - Opsional
            </label>
            <textarea
              rows={4}
              value={itinerary}
              onChange={(e) => setItinerary(e.target.value)}
              placeholder={
                mode === "create"
                  ? "Hari 1: Penjemputan di bandara/stasiun, menuju hotel...\nHari 2: Eksplorasi objek wisata..."
                  : undefined
              }
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs font-mono focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <FasilitasFields
            includesText={includesText}
            excludesText={excludesText}
            onIncludesChange={setIncludesText}
            onExcludesChange={setExcludesText}
          />

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <Link
              href="/admin/dashboard/layanan"
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              Batal
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-blue-600/20 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{submitting ? submittingLabel : submitLabel}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
