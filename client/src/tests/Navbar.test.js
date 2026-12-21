import { fireEvent, render, screen, within } from "@testing-library/react";
import Navbar from "../components/Navbar";

test("opens the mobile navigation and closes it after selecting a link", () => {
  render(<Navbar />);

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
