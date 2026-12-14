import { NextResponse } from "next/server";
import { getProfilPerusahaan, updateProfilPerusahaan } from "@/lib/dataService";
import { requireAdmin } from "@/lib/apiHelpers";

export async function GET() {
  const profil = await getProfilPerusahaan();
  return NextResponse.json(profil);
}

export async function PUT(request: Request) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const updated = await updateProfilPerusahaan(body);
    return NextResponse.json(updated);
  } catch (error) {
    console.error("Error updating profil:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui profil" },
      { status: 500 }
    );
  }
}
