import { fireEvent, render, screen, within } from "@testing-library/react";
import GalleryTshirts from "../components/gallerytshirts";

const products = Array.from({ length: 5 }, (_, index) => ({
  id: index + 1,
  name: `Design ${index + 1}`,
  image: `design-${index + 1}.png`,
}));

test("shows more than four designs and can collapse the gallery", () => {
  render(<GalleryTshirts products={products} />);

  const gallery = screen.getByRole("list", { name: "Product designs" });
  expect(within(gallery).getAllByRole("listitem")).toHaveLength(4);

  fireEvent.click(screen.getByRole("button", { name: "See More ↓" }));
  expect(within(gallery).getAllByRole("listitem")).toHaveLength(5);
  expect(
    screen
      .getByRole("button", { name: "Show Less ↑" })
      .getAttribute("aria-expanded")
  ).toBe("true");

  fireEvent.click(screen.getByRole("button", { name: "Show Less ↑" }));
  expect(within(gallery).getAllByRole("listitem")).toHaveLength(4);
});

test("renders nothing when there are no gallery products", () => {
  const { container } = render(<GalleryTshirts />);

  expect(container.firstChild).toBeNull();
});
