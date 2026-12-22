import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Index from "@/pages/Index";

const items = () => document.querySelectorAll(".gallery-item");
const lightbox = () => document.querySelector(".lightbox");
const lightboxTitle = () => document.querySelector(".lightbox-title")?.textContent;

describe("Image gallery", () => {
  it("shows every image and filters by category", () => {
    render(<Index />);
    expect(items()).toHaveLength(8);
    fireEvent.click(screen.getByRole("button", { name: "Nature" }));
    expect(items()).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(items()).toHaveLength(8);
  });

  it("opens the lightbox and navigates with the arrow keys", () => {
    render(<Index />);
    fireEvent.click(items()[0]);
    expect(lightbox()).toHaveClass("active");
    expect(lightboxTitle()).toBe("Yosemite Sunrise");
    fireEvent.keyDown(document, { key: "ArrowRight" });
    expect(lightboxTitle()).toBe("Manhattan Blue Hour");
    fireEvent.keyDown(document, { key: "ArrowLeft" });
    expect(lightboxTitle()).toBe("Yosemite Sunrise");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(lightbox()).toHaveClass("closing");
  });

  it("opens an image from the keyboard", () => {
    render(<Index />);
    fireEvent.keyDown(items()[2], { key: "Enter" });
    expect(lightboxTitle()).toBe("African Giant");
  });
});
