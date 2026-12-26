jest.mock("react-router-dom", () => ({
  Link: ({ children }) => children,
  useParams: jest.fn(() => ({ gender: "MAN", typo: "Standard", id: "1" })),
}));

import { fireEvent, render, screen, within } from "@testing-library/react";
import { useParams } from "react-router-dom";
import TshirtsType from "../dataB/tshirts/TshirtsProudectesCardDB";
import TshirtsDynamic from "../pages/TshirtsDynamic";

beforeEach(() => {
  useParams.mockReturnValue({ gender: "MAN", typo: "Standard", id: "1" });
});

test("customizes the T-shirt preview with text, colors, stickers, and wishlist", () => {
  render(<TshirtsDynamic />);

  const uploadInput = screen.getByLabelText("Upload an image for your design");
  const openPicker = jest.spyOn(uploadInput, "click").mockImplementation(() => {});
  fireEvent.click(screen.getByRole("button", { name: "Image" }));
  expect(openPicker).toHaveBeenCalledTimes(1);

  expect(
    screen.getByRole("heading", { name: "Customize T-shirt" })
  ).toBeTruthy();

  fireEvent.change(screen.getByRole("textbox", { name: "Text for your design" }), {
    target: { value: "My shirt" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Add Text" }));
  expect(screen.getByText("My shirt")).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "Select Red shirt color" }));
  expect(
    screen.getByRole("img", { name: "Red T-shirt preview" })
  ).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "Add to wishlist" }));
  expect(
    screen
      .getByRole("button", { name: "Remove from wishlist" })
      .getAttribute("aria-pressed")
  ).toBe("true");

  fireEvent.click(screen.getByRole("button", { name: "Stickers" }));
  fireEvent.click(screen.getByRole("button", { name: "Add ⭐ sticker" }));
  expect(
    within(screen.getByLabelText("Live preview")).getByText("⭐")
  ).toBeTruthy();
});

test("rejects non-image uploads and previews accepted images", () => {
  render(<TshirtsDynamic />);

  const uploadInput = screen.getByLabelText("Upload an image for your design");
  fireEvent.change(uploadInput, {
    target: { files: [new File(["text"], "design.txt", { type: "text/plain" })] },
  });
  expect(screen.getByRole("alert").textContent).toMatch(/image file/i);

  URL.createObjectURL = jest.fn(() => "blob:shirt-design");
  URL.revokeObjectURL = jest.fn();
  fireEvent.change(uploadInput, {
    target: { files: [new File(["image"], "design.png", { type: "image/png" })] },
  });

  expect(
    screen.getByRole("img", { name: "Uploaded design preview" }).getAttribute("src")
  ).toBe("blob:shirt-design");
  expect(screen.getByText("design.png")).toBeTruthy();
});

test("shows the selected catalog product in the live preview", () => {
  useParams.mockReturnValue({ gender: "MAN", typo: "Standard", id: "2" });

  render(<TshirtsDynamic />);

  expect(
    screen.getByRole("img", { name: "Hody T-shirt preview" }).getAttribute("src")
  ).toBe(TshirtsType[1].img);
});
