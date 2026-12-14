import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CtaBanner from "@/components/home/CtaBanner";
import Hero from "@/components/home/Hero";

describe("Home components owned by A", () => {
  it("renders CtaBanner with WhatsApp and katalog links", () => {
    render(<CtaBanner whatsappNumber="628123456789" />);

    expect(
      screen.getByText("Your Journey, Your Adventure!")
    ).toBeInTheDocument();
    const katalogLink = screen.getByRole("link", {
      name: /Lihat katalog layanan/i,
    });
    expect(katalogLink).toHaveAttribute("href", "/katalog");
  });

  it("renders Hero with main headline and CTA links", () => {
    render(<Hero whatsappNumber="628123456789" />);

    expect(screen.getByText(/Make Every Moment Count/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Jelajahi Paket/i })
    ).toHaveAttribute("href", "#paket");
  });
});
