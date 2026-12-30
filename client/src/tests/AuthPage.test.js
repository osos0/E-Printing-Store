jest.mock("react-router-dom", () => ({
  Link: ({ children, to, ...props }) =>
    require("react").createElement("a", { href: to, ...props }, children),
}));

import { fireEvent, render, screen } from "@testing-library/react";
import AuthPage from "../pages/AuthPage";

test("shows a sign-in form with a link to create an account", () => {
  render(<AuthPage mode="signin" />);

  expect(
    screen.getByRole("heading", { name: "Sign in", level: 1 })
  ).toBeTruthy();
  expect(
    screen.getByRole("link", { name: "Create an account" }).getAttribute("href")
  ).toBe("/signup");
});

test("shows account creation fields and a preview-only submission notice", () => {
  render(<AuthPage mode="signup" />);

  fireEvent.change(screen.getByLabelText("Full name"), {
    target: { value: "Alex Example" },
  });
  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: "alex@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "password123" },
  });
  fireEvent.change(screen.getByLabelText("Confirm password"), {
    target: { value: "password123" },
  });
  fireEvent.submit(screen.getByRole("form", { name: "Create account" }));

  expect(screen.getByRole("status").textContent).toContain(
    "Authentication is not connected yet."
  );
  expect(
    screen.getByRole("link", { name: "Sign in" }).getAttribute("href")
  ).toBe("/signin");
});
