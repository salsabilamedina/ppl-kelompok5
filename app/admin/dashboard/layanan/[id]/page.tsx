"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import type { Kategori, Layanan } from "@/lib/types";
import LayananForm from "@/components/admin/LayananForm";
import { buildLayananPayload, type LayananFormFields } from "@/lib/layanan/payload";

function layananToFormFields(item: Layanan): LayananFormFields {
  const formatFacilities = (tipe: "include" | "exclude") =>
    item.fasilitas
      ?.filter((facility) => facility.tipe === tipe)
      .map((facility) => facility.nama_fasilitas)
      .join("\n") || "";

  return {
    namaLayanan: item.nama_layanan,
    slug: item.slug,
    idKategori: String(item.id_kategori),
    tujuan: item.tujuan,
    durasi: item.durasi,
    harga: item.harga.toString(),
    isActive: item.is_active,
    deskripsi: item.deskripsi,
    itinerary: item.itinerary || "",
    fotoUrl: item.foto?.[0]?.file_foto || "",
    includesText: formatFacilities("include"),
    excludesText: formatFacilities("exclude"),
  };
}

export default function AdminEditLayananPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id ? parseInt(params.id as string, 10) : 0;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [kategoriList, setKategoriList] = useState<Kategori[]>([]);
  const [initialValues, setInitialValues] = useState<LayananFormFields | null>(null);

  useEffect(() => {
    if (!id) return;
    Promise.all([
      fetch("/api/layanan?all=true").then((res) => res.json()),
      fetch("/api/kategori").then((res) => res.json()),
    ])
      .then(([list, kategori]: [Layanan[], Kategori[]]) => {
        setKategoriList(kategori);
        const item = list.find((layanan) => layanan.id_layanan === id);
        if (item) {
          setInitialValues(layananToFormFields(item));
        } else {
          setErrorMsg("Layanan tidak ditemukan");
        }
      })
      .catch(() => setErrorMsg("Gagal memuat data layanan"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (fields: LayananFormFields) => {
    setSaving(true);
    setErrorMsg("");

    try {
      const payload = buildLayananPayload(fields, id);
      const res = await fetch("/api/layanan", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Gagal memperbarui layanan");
      }

      router.push("/admin/dashboard/layanan");
      router.refresh();
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Gagal memperbarui layanan");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-xs text-slate-500 font-semibold">
        Memuat formulir layanan...
      </div>
    );
  }

  if (!initialValues) {
    return (
      <div className="p-12 text-center text-xs text-rose-600 font-semibold">
        {errorMsg || "Layanan tidak ditemukan"}
      </div>
    );
  }

  return (
    <LayananForm
      mode="edit"
      initialValues={initialValues}
      kategoriList={kategoriList}
      onSubmit={handleSubmit}
      submitLabel="Perbarui Layanan"
      submittingLabel="Menyimpan Perubahan..."
      submitting={saving}
      errorMsg={errorMsg}
      title="Perbarui Layanan Perjalanan"
      subtitle="Ubah informasi paket, harga, foto utama, dan fasilitas."
    />
  );
}
