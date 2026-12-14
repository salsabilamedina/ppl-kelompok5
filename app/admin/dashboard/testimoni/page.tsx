"use client";

import { useState, useEffect } from "react";
import { Testimoni } from "@/lib/types";
import { useFlashMessage } from "@/hooks/useFlashMessage";
import TestimoniCard from "@/components/admin/TestimoniCard";
import TestimoniModal, {
  type TestimoniFormValues,
} from "@/components/admin/TestimoniModal";
import { Plus, CheckCircle } from "lucide-react";

const INITIAL_MODAL_VALUES: TestimoniFormValues = {
  namaPelanggan: "",
  namaLayanan: "",
  ulasan: "",
  rating: 5,
  isPublished: true,
};

export default function AdminTestimoniPage() {
  const [testimoniList, setTestimoniList] = useState<Testimoni[]>([]);
  const [loading, setLoading] = useState(true);
  const { message: msg, showMessage } = useFlashMessage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formValues, setFormValues] =
    useState<TestimoniFormValues>(INITIAL_MODAL_VALUES);
  const [submitting, setSubmitting] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/testimoni?all=true");
      if (res.ok) {
        const data = await res.json();
        setTestimoniList(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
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
          prev.map((t) =>
            t.id_testimoni === item.id_testimoni
              ? { ...t, is_published: !t.is_published }
              : t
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
        setTestimoniList((prev) => prev.filter((t) => t.id_testimoni !== id));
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
        {loading ? (
          <div className="col-span-full p-12 text-center text-xs text-slate-500 font-semibold">
            Memuat daftar ulasan pelanggan...
          </div>
        ) : testimoniList.length === 0 ? (
          <div className="col-span-full p-12 text-center text-xs text-slate-500">
            Belum ada data ulasan testimoni.
          </div>
        ) : (
          testimoniList.map((item) => (
            <TestimoniCard
              key={item.id_testimoni}
              item={item}
              onTogglePublish={handleTogglePublish}
              onDelete={handleDelete}
            />
          ))
        )}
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
