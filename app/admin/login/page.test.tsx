import React from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import AdminLoginPage from "./page";
import { mockPush, mockRefresh } from "../../../vitest.setup";

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    width,
    height,
    className,
  }: {
    src: string;
    alt: string;
    width: number;
    height: number;
    className?: string;
  }) =>
    React.createElement("img", {
      src,
      alt,
      width,
      height,
      className,
    }),
}));

describe("AdminLoginPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("merender form login admin dan elemen brand dengan benar", () => {
    render(<AdminLoginPage />);

    expect(screen.getByText("Admin Portal")).toBeInTheDocument();
    expect(screen.getByAltText("AS.TOUR TRAVEL Logo")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Masukkan username admin")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Masukkan password admin")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Masuk ke Dashboard/i })).toBeInTheDocument();
    expect(screen.getByText(/Sesi Terenkripsi/i)).toBeInTheDocument();
  });

  it("dapat toggle visibilitas password", () => {
    render(<AdminLoginPage />);

    const passwordInput = screen.getByPlaceholderText("Masukkan password admin");
    expect(passwordInput).toHaveAttribute("type", "password");

    const buttons = screen.getAllByRole("button");
    const toggleButton = buttons[0];
    fireEvent.click(toggleButton);

    expect(passwordInput).toHaveAttribute("type", "text");
  });

  it("mengirim kredensial ke /api/auth/login dan redirect ke dashboard saat sukses", async () => {
    const fetchMock = vi.mocked(fetch);
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ user: { id: 1, username: "admin" } }),
    } as Response);

    render(<AdminLoginPage />);

    fireEvent.change(screen.getByPlaceholderText("Masukkan username admin"), {
      target: { value: "admin" },
    });
    fireEvent.change(screen.getByPlaceholderText("Masukkan password admin"), {
      target: { value: "rahasia" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Masuk ke Dashboard/i }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: "admin", password: "rahasia" }),
      });
    });

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/admin/dashboard");
      expect(mockRefresh).toHaveBeenCalled();
    });
  });

  it("menampilkan pesan error dari API saat kredensial salah", async () => {
    const fetchMock = vi.mocked(fetch);
    fetchMock.mockResolvedValueOnce({
      ok: false,
      json: async () => ({ error: "Username atau password salah" }),
    } as Response);

    render(<AdminLoginPage />);

    fireEvent.change(screen.getByPlaceholderText("Masukkan username admin"), {
      target: { value: "admin" },
    });
    fireEvent.change(screen.getByPlaceholderText("Masukkan password admin"), {
      target: { value: "salah" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Masuk ke Dashboard/i }));

    expect(await screen.findByText("Username atau password salah")).toBeInTheDocument();
    expect(mockPush).not.toHaveBeenCalled();
  });

  it("menampilkan pesan fallback saat fetch gagal dengan non-Error", async () => {
    const fetchMock = vi.mocked(fetch);
    fetchMock.mockRejectedValueOnce("network down");

    render(<AdminLoginPage />);

    fireEvent.change(screen.getByPlaceholderText("Masukkan username admin"), {
      target: { value: "admin" },
    });
    fireEvent.change(screen.getByPlaceholderText("Masukkan password admin"), {
      target: { value: "rahasia" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Masuk ke Dashboard/i }));

    expect(await screen.findByText("Terjadi kesalahan saat login")).toBeInTheDocument();
  });

  it("menampilkan status loading saat submit berlangsung", async () => {
    let resolveFetch: (value: Response) => void = () => {};
    const pendingPromise = new Promise<Response>((resolve) => {
      resolveFetch = resolve;
    });
    vi.mocked(fetch).mockReturnValueOnce(pendingPromise);

    render(<AdminLoginPage />);

    fireEvent.change(screen.getByPlaceholderText("Masukkan username admin"), {
      target: { value: "admin" },
    });
    fireEvent.change(screen.getByPlaceholderText("Masukkan password admin"), {
      target: { value: "rahasia" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Masuk ke Dashboard/i }));

    expect(await screen.findByText("Memvalidasi kredensial...")).toBeInTheDocument();
    const submitButton = screen.getByRole("button", { name: /Memvalidasi kredensial/i });
    expect(submitButton).toBeDisabled();

    resolveFetch({
      ok: true,
      json: async () => ({}),
    } as Response);

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/admin/dashboard");
    });
  });
});
