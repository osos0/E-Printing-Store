jest.mock("react-router-dom", () => ({
  Link: ({ to, ...props }) =>
    require("react").createElement("a", { href: to, ...props }),
}));

import { render, screen } from "@testing-library/react";
import Home from "../pages/Home";

test("shows T-shirt and mug galleries below Shop by Category", () => {
  const { container } = render(<Home />);

  const categorySection = screen.getByRole("heading", {
    name: "Shop by Category",
  }).parentElement.parentElement;
  const tshirtGallery = screen.getByRole("heading", {
    name: "T-Shirt Designs",
  }).closest("section");
  const mugGallery = screen.getByRole("heading", {
    name: "Mug Designs",
  }).closest("section");

  expect(categorySection.compareDocumentPosition(tshirtGallery)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING
  );
  expect(tshirtGallery.compareDocumentPosition(mugGallery)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING
  );
  expect(container.querySelectorAll(".gallery-section")).toHaveLength(2);
  expect(
    screen.getAllByRole("list", { name: "Product designs" })
  ).toHaveLength(2);
});

test("links every collection type in Shop by Category to the collections page", () => {
  render(<Home />);

  ["Clock", "Flash Drive", "Mad", "Mobile Cover", "Notebook", "Pen"].forEach(
    (name) => {
      expect(
        screen.getByRole("link", { name, exact: false }).getAttribute("href")
      ).toBe("/shop/collaactions");
    }
  );
});
