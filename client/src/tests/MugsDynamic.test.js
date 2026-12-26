jest.mock("react-router-dom", () => ({
  Link: ({ children, to, ...props }) =>
    require("react").createElement("a", { href: to, ...props }, children),
  useParams: jest.fn(() => ({ gender: "Mugs", typo: "Standard", id: "1000" })),
}));

import { fireEvent, render, screen, within } from "@testing-library/react";
import { Provider } from "react-redux";
import { useParams } from "react-router-dom";
import Mugs from "../pages/Mugs";
import MugsDynamic from "../pages/MugsDynamic";
import MugsDataBase from "../dataB/mugs/MugsDataBase";
import { createAppStore } from "../store/store";

const renderWithStore = (ui) => {
  const store = createAppStore();
  return {
    store,
    ...render(<Provider store={store}>{ui}</Provider>),
  };
};

beforeEach(() => {
  useParams.mockReturnValue({ gender: "Mugs", typo: "Standard", id: "1000" });
});

test("builds the mugs catalog from the available mug, bottle, and cup database", () => {
  render(<Mugs />);

  const products = screen.getByRole("list", { name: "Products" });
  expect(within(products).getAllByRole("listitem")).toHaveLength(
    Object.values(MugsDataBase).reduce((count, productsByType) => count + productsByType.length, 0),
  );
  expect(
    within(products)
      .getByRole("link", { name: "View Classic Mug" })
      .getAttribute("href"),
  ).toBe("/shop/mugs/Mugs/Standard/1000");
  expect(
    within(products).getByRole("link", { name: "View Classic Bottle" }),
  ).toBeTruthy();
  expect(
    within(products).getByRole("link", { name: "View Classic Cup" }),
  ).toBeTruthy();
});

test("customizes a database mug and adds color, size, quantity, and design to Redux", () => {
  const { store } = renderWithStore(<MugsDynamic />);

  expect(
    screen.getByRole("img", { name: "White Mug preview" }).getAttribute("src"),
  ).toBe(MugsDataBase.Mugs[0].img);
  expect(
    within(screen.getByLabelText("Mug colors")).getAllByRole("button"),
  ).toHaveLength(MugsDataBase.Mugs[0].colores.length);

  fireEvent.change(screen.getByRole("textbox", { name: "Text for your design" }), {
    target: { value: "Best coffee" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Add Text" }));
  fireEvent.click(screen.getByRole("button", { name: "Select Red mug color" }));
  fireEvent.click(screen.getByRole("button", { name: "Add another Mug" }));
  fireEvent.click(screen.getByRole("button", { name: "Add to cart" }));

  expect(store.getState().cart.items[0]).toMatchObject({
    productId: MugsDataBase.Mugs[0].id,
    productType: "Mug",
    name: MugsDataBase.Mugs[0].desc,
    size: MugsDataBase.Mugs[0].sizes[0],
    color: "Red",
    quantity: 2,
    customization: { text: { text: "Best coffee" } },
  });
  expect(
    screen.getByText("2 Mugs added to cart.", { selector: '[role="status"]' }),
  ).toBeTruthy();
});

test.each([
  ["Bottle", "Triangle Cap", "2000", MugsDataBase.Bottle[0], "White Bottle preview"],
  ["Cup", "Standard", "3000", MugsDataBase.Cup[0], "White Cup preview"],
])(
  "loads %s type and size from the mugs database",
  (gender, typo, id, databaseProduct, imageLabel) => {
    useParams.mockReturnValue({ gender, typo, id });

    renderWithStore(<MugsDynamic />);

    expect(
      screen.getByRole("img", { name: imageLabel }).getAttribute("src"),
    ).toBe(databaseProduct.img);
    expect(
      within(screen.getByLabelText(`${gender === "Bottle" ? "Bottle" : "Cup"} colors`))
        .getAllByRole("button"),
    ).toHaveLength(databaseProduct.colores.length);
    expect(
      within(screen.getByLabelText("Size")).getAllByRole("option"),
    ).toHaveLength(databaseProduct.sizes.length);
  },
);

test("shows a not-found page for an unknown mug database item", () => {
  useParams.mockReturnValue({
    gender: "Mugs",
    typo: "Standard",
    id: "missing",
  });

  renderWithStore(<MugsDynamic />);

  expect(screen.getByRole("heading", { name: "Mug not found" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "Back to Mugs" })).toBeTruthy();
});
