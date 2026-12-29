jest.mock("react-router-dom", () => ({
  Link: ({ children, to, ...props }) =>
    require("react").createElement("a", { href: to, ...props }, children),
  useParams: jest.fn(),
}));

import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { useParams } from "react-router-dom";
import CapsDynamic from "../pages/CapsDynamic";
import GirlBagsDynamic from "../pages/GirlBagsDynamic";
import CapsReadyMade from "../dataB/caps/CapsProudectesCardDB";
import GirlBagsReadyMade from "../dataB/girlbags/GirlBagsProudectesCardDB";
import { createAppStore } from "../store/store";

const categories = [
  {
    Dynamic: CapsDynamic,
    product: CapsReadyMade[0],
    productType: "Cap",
    colorImage: require("../imgs/03-caps/colores/white.jpg"),
  },
  {
    Dynamic: GirlBagsDynamic,
    product: GirlBagsReadyMade[0],
    productType: "Girl Bag",
    colorImage: require("../imgs/04-girl-bags/colores/white.jpg"),
  },
];

test.each(categories)(
  "$productType supports printable text and sticker designs in the cart",
  ({ Dynamic, product, productType, colorImage }) => {
    useParams.mockReturnValue({
      gender: product.gender,
      typo: product.typo,
      id: String(product.id),
    });
    const store = createAppStore();
    render(
      <Provider store={store}>
        <Dynamic />
      </Provider>,
    );

    expect(
      screen.getByRole("img", { name: `White ${productType} preview` }).getAttribute("src"),
    ).toBe(colorImage);
    fireEvent.change(
      screen.getByRole("textbox", { name: "Text for your design" }),
      { target: { value: "Made for you" } },
    );
    fireEvent.click(screen.getByRole("button", { name: "Add Text" }));
    fireEvent.click(screen.getByRole("button", { name: "Stickers" }));
    fireEvent.click(screen.getByRole("button", { name: "Add ⭐ sticker" }));
    fireEvent.click(
      screen.getByRole("button", { name: `Add another ${productType}` }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Add to cart" }));

    expect(store.getState().cart.items[0]).toMatchObject({
      productType,
      name: product.name,
      image: colorImage,
      color: "White",
      size: "One size",
      quantity: 2,
      customization: {
        text: { text: "Made for you" },
        sticker: "⭐",
      },
    });
    expect(
      screen.getByText(`2 ${productType}s added to cart.`, {
        selector: '[role="status"]',
      }),
    ).toBeTruthy();
  },
);
