import { generateSlug } from "./slug";

export interface FasilitasItem {
  nama_fasilitas: string;
  tipe: "include" | "exclude";
}

export interface LayananFormFields {
  namaLayanan: string;
  slug: string;
  idKategori: string;
  tujuan: string;
  durasi: string;
  harga: string;
  isActive: boolean;
  deskripsi: string;
  itinerary: string;
  fotoUrl: string;
  includesText: string;
  excludesText: string;
}

const FALLBACK_FOTO_URL =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80";

/**
 * Mengubah teks fasilitas per baris menjadi daftar objek fasilitas.
 */
export function parseFasilitasLines(
  text: string,
  tipe: "include" | "exclude"
): FasilitasItem[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((nama_fasilitas) => ({ nama_fasilitas, tipe }));
}

/**
 * Menggabungkan teks fasilitas include dan exclude menjadi satu array.
 */
export function buildFasilitasList(
  includesText: string,
  excludesText: string
): FasilitasItem[] {
  return [
    ...parseFasilitasLines(includesText, "include"),
    ...parseFasilitasLines(excludesText, "exclude"),
  ];
}

/**
 * Memvalidasi input wajib pada mode tambah layanan baru.
 */
export function validateLayananCreateInput(
  harga: string,
  idKategori: string
): string | null {
  const parsedHarga = parseFloat(harga) || 0;
  if (parsedHarga <= 0) {
    return "Harga harus lebih dari 0";
  }
  if (!idKategori) {
    return "Pilih kategori layanan terlebih dahulu";
  }
  return null;
}

/**
 * Membangun payload JSON untuk POST atau PUT /api/layanan.
 */
export function buildLayananPayload(
  fields: LayananFormFields,
  idLayanan?: number
) {
  const parsedHarga = parseFloat(fields.harga) || 0;
  const finalFoto = fields.fotoUrl.trim() || FALLBACK_FOTO_URL;
  const basePayload = {
    nama_layanan: fields.namaLayanan,
    slug:
      idLayanan !== undefined
        ? fields.slug
        : fields.slug || generateSlug(fields.namaLayanan),
    id_kategori: parseInt(fields.idKategori, 10),
    tujuan: fields.tujuan,
    durasi: fields.durasi,
    harga: parsedHarga,
    is_active: fields.isActive,
    deskripsi: fields.deskripsi,
    itinerary: fields.itinerary,
    foto: [{ file_foto: finalFoto, is_primary: true }],
    fasilitas: buildFasilitasList(fields.includesText, fields.excludesText),
  };

  if (idLayanan !== undefined) {
    return { id_layanan: idLayanan, ...basePayload };
  }
  return basePayload;
}
