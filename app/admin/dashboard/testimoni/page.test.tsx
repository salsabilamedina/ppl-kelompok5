import { render, screen, waitFor, fireEvent, act, cleanup } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import AdminTestimoniPage from "./page";

const initialTestimoni = [
  {
    id_testimoni: 1,
    id_layanan: 1,
    id_admin: 1,
    nama_pelanggan: "Budi Santoso",
    nama_layanan: "Trip Bromo",
    ulasan: "Pelayanan sangat memuaskan!",
    rating: 5,
    is_published: true,
  },
];

describe("AdminTestimoniPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("menampilkan daftar testimoni setelah dimuat", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => initialTestimoni,
      })
    );

    render(<AdminTestimoniPage />);

    expect(await screen.findByText("Budi Santoso")).toBeInTheDocument();
    expect(screen.getByText(/Pelayanan sangat memuaskan!/)).toBeInTheDocument();
    expect(screen.getByText("Tayang")).toBeInTheDocument();
  });

  it("toggle publish memanggil PUT dan pesan hilang setelah 3000ms", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: true, json: async () => initialTestimoni })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ success: true }) });
    vi.stubGlobal("fetch", fetchMock);

    render(<AdminTestimoniPage />);

    const toggleBtn = await screen.findByRole("button", { name: /Tayang/i });
    fireEvent.click(toggleBtn);

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(2);
    });

    const [url, options] = fetchMock.mock.calls[1];
    expect(url).toBe("/api/testimoni");
    expect(options.method).toBe("PUT");
    expect(JSON.parse(options.body)).toEqual({
      id_testimoni: 1,
      is_published: false,
    });

    expect(
      await screen.findByText("Status testimoni Budi Santoso diperbarui.")
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Disembunyikan/i })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(
      screen.queryByText("Status testimoni Budi Santoso diperbarui.")
    ).not.toBeInTheDocument();
  });

  it("hapus memanggil DELETE dan menghilangkan item dari daftar", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.spyOn(window, "confirm").mockReturnValue(true);

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: true, json: async () => initialTestimoni })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ success: true }) });
    vi.stubGlobal("fetch", fetchMock);

    render(<AdminTestimoniPage />);

    const deleteBtn = await screen.findByTitle("Hapus");
    fireEvent.click(deleteBtn);

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(2);
    });

    expect(fetchMock.mock.calls[1][0]).toBe("/api/testimoni?id=1");
    expect(fetchMock.mock.calls[1][1].method).toBe("DELETE");

    expect(
      await screen.findByText("Testimoni dari Budi Santoso berhasil dihapus.")
    ).toBeInTheDocument();
    expect(screen.queryByText("Budi Santoso")).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(
      screen.queryByText("Testimoni dari Budi Santoso berhasil dihapus.")
    ).not.toBeInTheDocument();
  });
});
