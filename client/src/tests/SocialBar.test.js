jest.mock("react-router-dom", () => ({
  Link: ({ children, to, ...props }) =>
    require("react").createElement("a", { href: to, ...props }, children),
}));

import { act, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import FloatingActions from "../components/FloatingActions";
import SocialBar from "../components/SocialBar";
import { addCartItem } from "../store/cartSlice";
import { createAppStore } from "../store/store";

test("shows the four social icons without linking to external pages", () => {
  const { container } = render(<SocialBar />);

  expect(screen.getByRole("navigation", { name: "Social media" })).toBeTruthy();
  ["Facebook", "Instagram", "Messenger", "WhatsApp"].forEach((name) => {
    expect(screen.getByRole("img", { name })).toBeTruthy();
  });
  expect(container.querySelectorAll("a")).toHaveLength(0);
});

test("links the floating cart icon to Your Cart and shows the Redux cart count", async () => {
  const store = createAppStore();
  const { container } = render(
    <Provider store={store}>
      <FloatingActions />
    </Provider>,
  );

  const cartLink = screen.getByRole("link", { name: "Your Cart, 0 items" });
  expect(cartLink.getAttribute("href")).toBe("/cart");
  expect(
    container.querySelector(".floating-actions__cart-count"),
  ).toBeNull();

  act(() => {
    store.dispatch(
      addCartItem({
        productId: 12,
        name: "Mug",
        price: 10,
        quantity: 3,
      }),
    );
  });

  expect(
    await screen.findByRole("link", { name: "Your Cart, 3 items" }),
  ).toBeTruthy();
  expect(
    container.querySelector(".floating-actions__cart-count").textContent,
  ).toBe("3");
  expect(
    screen.getByRole("img", { name: "WhatsApp shortcut, not connected" }),
  ).toBeTruthy();
  expect(container.querySelectorAll("a")).toHaveLength(1);
});
