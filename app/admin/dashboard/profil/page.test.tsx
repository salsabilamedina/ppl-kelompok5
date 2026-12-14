import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AdminProfilPage from "@/app/admin/dashboard/profil/page";

const mockProfil = {
  id_profil: 1,
  id_admin: 1,
  nama_perusahaan: "AS.TOUR TRAVEL",
  deskripsi_profil: "Biro perjalanan terpercaya",
  alamat: "Jl. Merdeka No. 1",
  kontak_whatsapp: "628123456789",
  email: "info@astour.id",
};

describe("AdminProfilPage", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    global.fetch = vi.fn((url: string | URL | Request, init?: RequestInit) => {
      const target = typeof url === "string" ? url : url.toString();
      if (target === "/api/profil" && (!init || init.method !== "PUT")) {
        return Promise.resolve({
          ok: true,
          json: async () => mockProfil,
        } as Response);
      }
      if (target === "/api/profil" && init?.method === "PUT") {
        return Promise.resolve({
          ok: true,
          json: async () => mockProfil,
        } as Response);
      }
      return Promise.resolve({ ok: false, json: async () => ({}) } as Response);
    }) as typeof fetch;
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("loads profile data, submits update, and clears success message after 4000ms", async () => {
    render(<AdminProfilPage />);

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(screen.getByDisplayValue("AS.TOUR TRAVEL")).toBeInTheDocument();

    const submitButton = screen.getByRole("button", {
      name: /Simpan Profil/i,
    });
    await act(async () => {
      fireEvent.submit(submitButton.closest("form")!);
      await Promise.resolve();
    });

    expect(
      screen.getByText(
        "Informasi profil dan kontak WhatsApp berhasil diperbarui."
      )
    ).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(4000);
    });

    expect(
      screen.queryByText(
        "Informasi profil dan kontak WhatsApp berhasil diperbarui."
      )
    ).not.toBeInTheDocument();
  });
});
