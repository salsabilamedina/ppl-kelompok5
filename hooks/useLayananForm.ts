import { useState } from "react";
import type { Kategori } from "@/lib/types";
import type { LayananFormFields } from "@/lib/layanan/payload";
import { generateSlug } from "@/lib/layanan/slug";

/**
 * Mengelola state field form layanan dan sinkronisasi slug otomatis pada mode create.
 */
export function useLayananForm(
  initialValues: LayananFormFields,
  kategoriList: Kategori[],
  mode: "create" | "edit"
) {
  const [fields, setFields] = useState<LayananFormFields>(initialValues);

  const effectiveKategori =
    fields.idKategori ||
    (kategoriList[0] ? String(kategoriList[0].id_kategori) : "");

  const updateField = <K extends keyof LayananFormFields>(
    key: K,
    value: LayananFormFields[K]
  ) => {
    setFields((prev) => ({ ...prev, [key]: value }));
  };

  const handleNameChange = (value: string) => {
    setFields((prev) => ({
      ...prev,
      namaLayanan: value,
      slug: mode === "create" ? generateSlug(value) : prev.slug,
    }));
  };

  return {
    fields: { ...fields, idKategori: effectiveKategori },
    updateField,
    handleNameChange,
  };
}
