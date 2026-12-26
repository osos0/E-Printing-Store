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

test("shows the Redux cart count on the floating cart icon without linking", async () => {
  const store = createAppStore();
  const { container } = render(
    <Provider store={store}>
      <FloatingActions />
    </Provider>,
  );

  expect(screen.getByRole("img", { name: "Cart shortcut, 0 items" })).toBeTruthy();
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
    await screen.findByRole("img", { name: "Cart shortcut, 3 items" }),
  ).toBeTruthy();
  expect(
    container.querySelector(".floating-actions__cart-count").textContent,
  ).toBe("3");
  expect(
    screen.getByRole("img", { name: "WhatsApp shortcut, not connected" }),
  ).toBeTruthy();
  expect(container.querySelectorAll("a")).toHaveLength(0);
});
