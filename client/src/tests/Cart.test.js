jest.mock("react-router-dom", () => ({
  Link: ({ children, to, ...props }) =>
    require("react").createElement("a", { href: to, ...props }, children),
}));

import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import Cart from "../pages/Cart";
import Navbar from "../components/Navbar";
import { addCartItem } from "../store/cartSlice";
import { createAppStore } from "../store/store";

function renderCart(itemOverrides = {}) {
  const store = createAppStore();
  store.dispatch(
    addCartItem({
      productId: 1,
      name: "T-shirt",
      image: "shirt.png",
      price: 19.99,
      color: "Red",
      size: "XL",
      quantity: 2,
      customization: {
        text: { text: "Team print" },
        image: { name: "logo.png", url: "data:image/png;base64,logo" },
        sticker: "⭐",
      },
      ...itemOverrides,
    }),
  );

  render(
    <Provider store={store}>
      <Navbar />
      <Cart />
    </Provider>,
  );
  return store;
}

test("shows customized cart items, totals, and checkout action", () => {
  const store = renderCart();

  expect(
    screen.getByRole("link", { name: "Cart with 2 items" }).getAttribute("href"),
  ).toBe("/cart");
  expect(screen.getByRole("heading", { name: "Your Cart" })).toBeTruthy();
  expect(screen.getByText(/Color: Red.*Size: XL/)).toBeTruthy();
  expect(screen.getByText("Text design: Team print")).toBeTruthy();
  expect(screen.getByText("Uploaded design: logo.png")).toBeTruthy();
  expect(screen.getByText("Sticker: ⭐")).toBeTruthy();
  expect(screen.getAllByText("$39.98")).toHaveLength(2);
  expect(store.getState().cart.items).toHaveLength(1);

  fireEvent.click(screen.getByRole("button", { name: "Preview T-shirt design" }));
  const previewDialog = screen.getByRole("dialog", {
    name: "T-shirt design preview",
  });
  expect(
    previewDialog.querySelector(".cart-design-text").textContent,
  ).toBe("Team print");
  expect(
    previewDialog.querySelector(".cart-design-sticker").textContent,
  ).toBe("⭐");
  expect(
    previewDialog.querySelector(".cart-design-upload").getAttribute("src"),
  ).toBe("data:image/png;base64,logo");
  fireEvent.click(
    screen.getByRole("button", { name: "Close image preview" }),
  );
  expect(screen.queryByRole("dialog")).toBeNull();

  fireEvent.click(screen.getByRole("button", { name: "Remove one T-shirt" }));
  expect(screen.getAllByText("$19.99")).toHaveLength(2);
  expect(screen.getByText("1", { selector: "output" })).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "Proceed to checkout" }));
  expect(
    screen.getByText("Checkout is not available yet.", {
      selector: ".checkout-notice",
    }),
  ).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "Remove T-shirt from cart" }));
  expect(screen.getByRole("heading", { name: "Your cart is empty" })).toBeTruthy();
});

test("uses the item category in cart image and quantity labels", () => {
  renderCart({
    productType: "Mug",
    name: "Classic Mug",
  });

  expect(
    screen.getByRole("img", {
      name: "Classic Mug Mug with custom design",
    }),
  ).toBeTruthy();
  expect(screen.getByRole("button", { name: "Add one Mug" })).toBeTruthy();
});

test("keeps the cart image preview at the image's natural aspect ratio", () => {
  renderCart();
  const shirtImage = screen.getByRole("img", {
    name: "T-shirt T-shirt with custom design",
  });
  Object.defineProperties(shirtImage, {
    naturalWidth: { configurable: true, value: 1 },
    naturalHeight: { configurable: true, value: 2 },
  });

  fireEvent.load(shirtImage);

  const stage = shirtImage.parentElement;
  expect(stage.style.width).toBe("50%");
  expect(stage.style.aspectRatio).toBe("0.5");
});
