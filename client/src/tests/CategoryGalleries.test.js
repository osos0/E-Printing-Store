import { render, screen, within } from "@testing-library/react";
import Caps from "../pages/Caps";
import GirlBags from "../pages/GirlBags";
import Mugs from "../pages/Mugs";

const categoryPages = [
  [
    "Mugs",
    Mugs,
    8,
    "Stainless Steel Mug",
    "Mug Gallery Design 1",
    "View Custom Mug",
    "/shop/mugs/Mugs/Standard/1000",
  ],
  [
    "Caps",
    Caps,
    3,
    "Cap Design 02",
    "Cap Gallery Design 1",
    "View Your Design Here",
    "/shop/caps/Caps/Standard/1",
  ],
  [
    "Girl Bags",
    GirlBags,
    3,
    "Bag Design 02",
    "Bag Gallery Design 1",
    "View Your Design Here",
    "/shop/girl-bags/GirlBags/Standard/1",
  ],
];

test.each(categoryPages)(
  "%s page shows its products and repeats its gallery image",
  (
    category,
    Page,
    productCount,
    lastProductName,
    firstGalleryName,
    firstProductLinkName,
    firstProductHref
  ) => {
    render(<Page />);

    const products = screen.getByRole("list", { name: "Products" });
    expect(within(products).getAllByRole("listitem")).toHaveLength(productCount);
    expect(
      within(products).getByRole("heading", { name: lastProductName })
    ).toBeTruthy();
    expect(
      within(products).queryByRole("button", { name: "Add to cart" })
    ).toBeNull();
    expect(
      within(products)
        .getByRole("link", { name: firstProductLinkName })
        .getAttribute("href")
    ).toBe(firstProductHref);
    expect(
      screen.queryByRole("status", { name: /Shopping cart/ })
    ).toBeNull();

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
