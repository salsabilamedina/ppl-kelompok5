"use client";

import { useState, useEffect } from "react";
import { Plus, CheckCircle } from "lucide-react";
import type { Testimoni } from "@/lib/types";
import { useFlashMessage } from "@/hooks/useFlashMessage";
import TestimoniCard from "@/components/admin/TestimoniCard";
import TestimoniModal, {
  type TestimoniFormValues,
} from "@/components/admin/TestimoniModal";

const INITIAL_MODAL_VALUES: TestimoniFormValues = {
  namaPelanggan: "",
  namaLayanan: "",
  ulasan: "",
  rating: 5,
  isPublished: true,
};

function TestimoniGrid({
  loading,
  testimoniList,
  onTogglePublish,
  onDelete,
}: {
  loading: boolean;
  testimoniList: Testimoni[];
  onTogglePublish: (item: Testimoni) => void;
  onDelete: (id: number, name: string) => void;
}) {
  if (loading) {
    return (
      <div className="col-span-full p-12 text-center text-xs text-slate-500 font-semibold">
        Memuat daftar ulasan pelanggan...
      </div>
    );
  }
  if (testimoniList.length === 0) {
    return (
      <div className="col-span-full p-12 text-center text-xs text-slate-500">
        Belum ada data ulasan testimoni.
      </div>
    );
  }
  return (
    <>
      {testimoniList.map((item) => (
        <TestimoniCard
          key={item.id_testimoni}
          item={item}
          onTogglePublish={onTogglePublish}
          onDelete={onDelete}
        />
      ))}
    </>
  );
}

export default function AdminTestimoniPage() {
  const [testimoniList, setTestimoniList] = useState<Testimoni[]>([]);
  const [loading, setLoading] = useState(true);
  const { message: msg, showMessage } = useFlashMessage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formValues, setFormValues] =
    useState<TestimoniFormValues>(INITIAL_MODAL_VALUES);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/testimoni?all=true")
      .then((res) => (res.ok ? res.json() : []))
      .then((data: Testimoni[]) => {
        if (active) setTestimoniList(data);
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleTogglePublish = async (item: Testimoni) => {
    try {
      const res = await fetch("/api/testimoni", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id_testimoni: item.id_testimoni,
          is_published: !item.is_published,
        }),
      });
      if (res.ok) {
        setTestimoniList((prev) =>
          prev.map((row) =>
            row.id_testimoni === item.id_testimoni
              ? { ...row, is_published: !row.is_published }
              : row
          )
        );
        showMessage(`Status testimoni ${item.nama_pelanggan} diperbarui.`);
      }
    } catch {
      alert("Gagal memperbarui status publikasi");
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus testimoni dari "${name}"?`)) {
      return;
    }
    try {
      const res = await fetch(`/api/testimoni?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setTestimoniList((prev) =>
          prev.filter((row) => row.id_testimoni !== id)
        );
        showMessage(`Testimoni dari ${name} berhasil dihapus.`);
      }
    } catch {
      alert("Gagal menghapus testimoni");
    }
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/testimoni", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama_pelanggan: formValues.namaPelanggan,
          nama_layanan: formValues.namaLayanan || undefined,
          ulasan: formValues.ulasan,
          rating: formValues.rating,
          is_published: formValues.isPublished,
        }),
      });
      if (res.ok) {
        const created = await res.json();
        setTestimoniList((prev) => [created, ...prev]);
        setIsModalOpen(false);
        setFormValues(INITIAL_MODAL_VALUES);
        showMessage("Testimoni baru berhasil ditambahkan!");
      }
    } catch {
      alert("Gagal menambahkan testimoni");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Manajemen Ulasan &amp; Testimoni
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Kelola ulasan tamu yang tampil di carousel beranda publik AS.TOUR TRAVEL.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs tracking-wide shadow-md shadow-blue-600/20 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Testimoni</span>
        </button>
      </div>

      {msg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{msg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <TestimoniGrid
          loading={loading}
          testimoniList={testimoniList}
          onTogglePublish={handleTogglePublish}
          onDelete={handleDelete}
        />
      </div>

      {isModalOpen && (
        <TestimoniModal
          values={formValues}
          submitting={submitting}
          onChange={(key, value) =>
            setFormValues((prev) => ({ ...prev, [key]: value }))
          }
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleAddSubmit}
        />
      )}
    </div>
  );
}
