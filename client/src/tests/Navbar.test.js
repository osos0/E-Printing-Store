jest.mock("react-router-dom", () => ({
  Link: ({ children, to, ...props }) =>
    require("react").createElement("a", { href: to, ...props }, children),
}));

import { fireEvent, render, screen, within } from "@testing-library/react";
import { Provider } from "react-redux";
import Navbar from "../components/Navbar";
import { createAppStore } from "../store/store";

test("opens the mobile navigation and closes it after selecting a link", () => {
  render(
    <Provider store={createAppStore()}>
      <Navbar />
    </Provider>,
  );

  fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
  expect(
    screen.getByRole("button", { name: "Close menu" }).getAttribute("aria-expanded")
  ).toBe("true");

  fireEvent.click(
    within(screen.getByRole("navigation", { name: "Mobile navigation" })).getByRole(
      "link",
      { name: "Shop" }
    )
  );

  expect(
    screen.getByRole("button", { name: "Open menu" }).getAttribute("aria-expanded")
  ).toBe("false");
});

test("links the account icon to the sign-in page", () => {
  render(
    <Provider store={createAppStore()}>
      <Navbar />
    </Provider>
  );

  expect(
    screen.getByRole("link", { name: "My account" }).getAttribute("href")
  ).toBe("/signin");
});
