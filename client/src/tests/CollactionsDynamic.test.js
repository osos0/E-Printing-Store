jest.mock("react-router-dom", () => ({
  Link: ({ children, to, ...props }) =>
    require("react").createElement("a", { href: to, ...props }, children),
  useParams: jest.fn(),
}));

import { fireEvent, render, screen, within } from "@testing-library/react";
import { Provider } from "react-redux";
import { useParams } from "react-router-dom";
import Collactions from "../pages/collactions";
import CollactionsDynamic from "../pages/collactionsDynamic";
import products from "../dataB/collaactions/collactionsProudectesCardDB";
import { createAppStore } from "../store/store";

const colorImages = {
  clock: require("../imgs/5-collactions/colors/clock/white.png"),
  flash: require("../imgs/5-collactions/colors/flash/white.png"),
  mad: require("../imgs/5-collactions/colors/mad/white.png"),
  mobCover: require("../imgs/5-collactions/colors/mobCover/white.png"),
  notbook: require("../imgs/5-collactions/colors/notbook/white.png"),
  pen: require("../imgs/5-collactions/colors/pen/white.png"),
};

test("shows all collection products with links to their dynamic customizers", () => {
  render(<Collactions />);

  const productList = screen.getByRole("list", { name: "Products" });
  expect(within(productList).getAllByRole("listitem")).toHaveLength(
    products.length,
  );

  products.forEach((product) => {
    expect(
      within(productList)
        .getByRole("link", { name: `View ${product.name}` })
        .getAttribute("href"),
    ).toBe(
      `/shop/collaactions/${product.gender}/${product.typo}/${product.id}`,
    );
  });
});

test.each(products)(
  "customizes $name and adds its design to the cart",
  (product) => {
    useParams.mockReturnValue({
      gender: product.gender,
      typo: product.typo,
      id: String(product.id),
    });
    const store = createAppStore();
    render(
      <Provider store={store}>
        <CollactionsDynamic />
      </Provider>,
    );

    expect(
      screen
        .getByRole("img", { name: `White ${product.productType} preview` })
        .getAttribute("src"),
    ).toBe(colorImages[product.typo]);

    fireEvent.change(
      screen.getByRole("textbox", { name: "Text for your design" }),
      { target: { value: "Made for you" } },
    );
    fireEvent.click(screen.getByRole("button", { name: "Add Text" }));
    fireEvent.click(screen.getByRole("button", { name: "Stickers" }));
    fireEvent.click(screen.getByRole("button", { name: "Add ⭐ sticker" }));
    fireEvent.click(
      screen.getByRole("button", {
        name: `Add another ${product.productType}`,
      }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Add to cart" }));

    expect(store.getState().cart.items[0]).toMatchObject({
      productType: product.productType,
      name: product.name,
      image: colorImages[product.typo],
      color: "White",
      size: "One size",
      quantity: 2,
      customization: {
        text: { text: "Made for you" },
        sticker: "⭐",
      },
    });
  },
);
