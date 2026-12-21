import { act, fireEvent, render, screen } from "@testing-library/react";
import Carousel from "../components/Carousel";

afterEach(() => {
  jest.useRealTimers();
});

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

test("automatically advances every five seconds and pauses while hovered", () => {
  jest.useFakeTimers();
  render(<Carousel />);

  act(() => {
    jest.advanceTimersByTime(4999);
  });
  expect(
    screen.getByRole("button", { name: "Go to slide 1" }).getAttribute("aria-current")
  ).toBe("true");

  fireEvent.mouseEnter(screen.getByRole("region", { name: "Featured products" }));
  act(() => {
    jest.advanceTimersByTime(5000);
  });
  expect(
    screen.getByRole("button", { name: "Go to slide 1" }).getAttribute("aria-current")
  ).toBe("true");

  fireEvent.mouseLeave(screen.getByRole("region", { name: "Featured products" }));
  act(() => {
    jest.advanceTimersByTime(5000);
  });
  expect(
    screen.getByRole("button", { name: "Go to slide 2" }).getAttribute("aria-current")
  ).toBe("true");
});

test("allows automatic rotation to be paused and resumed", () => {
  jest.useFakeTimers();
  render(<Carousel />);

  fireEvent.click(
    screen.getByRole("button", { name: "Pause automatic slide rotation" })
  );
  act(() => {
    jest.advanceTimersByTime(5000);
  });
  expect(
    screen.getByRole("button", { name: "Go to slide 1" }).getAttribute("aria-current")
  ).toBe("true");

  fireEvent.click(
    screen.getByRole("button", { name: "Start automatic slide rotation" })
  );
  act(() => {
    jest.advanceTimersByTime(5000);
  });
  expect(
    screen.getByRole("button", { name: "Go to slide 2" }).getAttribute("aria-current")
  ).toBe("true");
});
