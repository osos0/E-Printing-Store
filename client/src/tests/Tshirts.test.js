import { fireEvent, render, screen, within } from "@testing-library/react";
import Tshirts from "../pages/Tshirts";

test("shows only the three T-shirt designs and filters them by search", () => {
  render(<Tshirts />);

  const products = screen.getByRole("list", { name: "Products" });
  expect(within(products).getAllByRole("listitem")).toHaveLength(3);
  expect(
    within(products).getAllByRole("img").map((image) => image.getAttribute("alt"))
  ).toEqual(["Your Design Here T-shirt", "T-shirt design 01", "T-shirt design 02"]);
  expect(within(products).getByRole("heading", { name: "Your Design Here" })).toBeTruthy();

  fireEvent.change(screen.getByRole("searchbox", { name: "Search products" }), {
    target: { value: "design 01" },
  });
  expect(within(products).getAllByRole("listitem")).toHaveLength(1);
  expect(
    within(products).getByRole("heading", { name: "T-Shirt Design 01" })
  ).toBeTruthy();
  expect(screen.queryByRole("navigation", { name: "Product categories" })).toBeNull();
});

test("repeats the single gallery image in the initial gallery", () => {
  render(<Tshirts />);

  const gallery = screen.getByRole("list", { name: "Product designs" });
  const images = within(gallery).getAllByRole("img");

  expect(images).toHaveLength(4);
  expect(new Set(images.map((image) => image.getAttribute("src"))).size).toBe(1);
  expect(screen.getByRole("button", { name: "See More ↓" })).toBeTruthy();
});

test("updates wishlist and hides cart controls", () => {
  render(<Tshirts />);

  fireEvent.click(
    screen.getByRole("button", { name: "Add Your Design Here to wishlist" })
  );
  expect(
    screen
      .getByRole("button", { name: "Remove Your Design Here from wishlist" })
      .getAttribute("aria-pressed")
  ).toBe("true");

  expect(screen.queryByRole("button", { name: "Add to cart" })).toBeNull();
  expect(
    screen.queryByRole("status", { name: /Shopping cart/ })
  ).toBeNull();
});

test("links each product to its detail route", () => {
  render(<Tshirts />);

  expect(
    screen.getByRole("link", { name: "View Your Design Here" }).getAttribute("href")
  ).toBe("/shop/t-shirts/MAN/Standard/1");
  expect(
    screen.getByRole("link", { name: "View T-Shirt Design 01" }).getAttribute("href")
  ).toBe("/shop/t-shirts/MAN/Standard/2");
  expect(
    screen.getByRole("link", { name: "View T-Shirt Design 02" }).getAttribute("href")
  ).toBe("/shop/t-shirts/MAN/Standard/3");
});
