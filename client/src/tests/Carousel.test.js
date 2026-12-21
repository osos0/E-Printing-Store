import { fireEvent, render, screen } from "@testing-library/react";
import Carousel from "../components/Carousel";

test("carousel controls and indicators select the active slide", () => {
  render(<Carousel />);

  fireEvent.click(screen.getByRole("button", { name: "Previous slide" }));
  expect(
    screen.getByRole("button", { name: "Go to slide 3" }).getAttribute("aria-current")
  ).toBe("true");

  fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
  expect(
    screen.getByRole("button", { name: "Go to slide 1" }).getAttribute("aria-current")
  ).toBe("true");

  fireEvent.click(screen.getByRole("button", { name: "Go to slide 2" }));
  expect(
    screen.getByRole("button", { name: "Go to slide 2" }).getAttribute("aria-current")
  ).toBe("true");
});
