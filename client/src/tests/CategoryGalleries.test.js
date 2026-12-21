import { render, screen, within } from "@testing-library/react";
import Caps from "../pages/Caps";
import GirlBags from "../pages/GirlBags";
import Mugs from "../pages/Mugs";

const categoryPages = [
  ["Mugs", Mugs, 4, "Mug Design 03", "Mug Gallery Design 1"],
  ["Caps", Caps, 3, "Cap Design 02", "Cap Gallery Design 1"],
  ["Girl Bags", GirlBags, 3, "Bag Design 02", "Bag Gallery Design 1"],
];

test.each(categoryPages)(
  "%s page shows its products and repeats its gallery image",
  (category, Page, productCount, lastProductName, firstGalleryName) => {
    render(<Page />);

    const products = screen.getByRole("list", { name: "Products" });
    expect(within(products).getAllByRole("listitem")).toHaveLength(productCount);
    expect(
      within(products).getByRole("heading", { name: lastProductName })
    ).toBeTruthy();

    const gallery = screen.getByRole("list", { name: "Product designs" });
    const images = within(gallery).getAllByRole("img");
    expect(images).toHaveLength(4);
    expect(
      within(gallery).getByRole("heading", { name: firstGalleryName, level: 3 })
    ).toBeTruthy();
    expect(screen.getByRole("heading", { name: category })).toBeTruthy();
    expect(screen.getByRole("button", { name: "See More ↓" })).toBeTruthy();
  }
);
