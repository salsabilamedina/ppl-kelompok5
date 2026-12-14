"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Kategori } from "@/lib/types";
import LayananForm from "@/components/admin/LayananForm";
import {
  buildLayananPayload,
  validateLayananCreateInput,
  type LayananFormFields,
} from "@/lib/layanan/payload";

const INITIAL_CREATE_VALUES: LayananFormFields = {
  namaLayanan: "",
  slug: "",
  idKategori: "",
  tujuan: "",
  durasi: "",
  harga: "",
  isActive: true,
  deskripsi: "",
  itinerary: "",
  fotoUrl: "",
  includesText: "",
  excludesText: "",
};

export default function AdminTambahLayananPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [kategoriList, setKategoriList] = useState<Kategori[]>([]);

  useEffect(() => {
    fetch("/api/kategori")
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((list: Kategori[]) => setKategoriList(list))
      .catch(() => setErrorMsg("Gagal memuat daftar kategori dari database"));
  }, []);

  const handleSubmit = async (fields: LayananFormFields) => {
    setLoading(true);
    setErrorMsg("");

    try {
      const validationError = validateLayananCreateInput(
        fields.harga,
        fields.idKategori
      );
      if (validationError) {
        throw new Error(validationError);
      }

      const payload = buildLayananPayload(fields);
      const res = await fetch("/api/layanan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Gagal menyimpan layanan");
      }

      router.push("/admin/dashboard/layanan");
      router.refresh();
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Terjadi kesalahan sistem");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LayananForm
      mode="create"
      initialValues={INITIAL_CREATE_VALUES}
      kategoriList={kategoriList}
      onSubmit={handleSubmit}
      submitLabel="Simpan Layanan"
      submittingLabel="Menyimpan..."
      submitting={loading}
      errorMsg={errorMsg}
      title="Tambah Layanan & Paket Baru"
      subtitle="Isi formulir lengkap untuk menambahkan armada atau paket wisata ke katalog publik."
    />
  );
}
