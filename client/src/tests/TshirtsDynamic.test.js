jest.mock("react-router-dom", () => ({
  Link: ({ children, to, ...props }) =>
    require("react").createElement("a", { href: to, ...props }, children),
  useParams: jest.fn(() => ({ gender: "MAN", typo: "Standard", id: "1" })),
}));

import { fireEvent, render, screen, within } from "@testing-library/react";
import { Provider } from "react-redux";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import TshirtsDataBase from "../dataB/tshirts/TshirtsDataBase";
import TshirtsType from "../dataB/tshirts/TshirtsProudectesCardDB";
import TshirtsDynamic from "../pages/TshirtsDynamic";
import { createAppStore } from "../store/store";

beforeEach(() => {
  useParams.mockReturnValue({ gender: "MAN", typo: "Standard", id: "1" });
});

const renderWithStore = (ui) => {
  const store = createAppStore();
  return {
    store,
    ...render(<Provider store={store}>{ui}</Provider>),
  };
};

test("customizes the T-shirt preview with text, colors, stickers, and wishlist", () => {
  renderWithStore(<TshirtsDynamic />);

  fireEvent.click(screen.getByRole("button", { name: "Image" }));
  expect(
    screen.getByRole("region", { name: "Choose a design image" }),
  ).toBeTruthy();
  fireEvent.click(
    screen.getByRole("button", { name: "Add Animals 001 design" }),
  );
  expect(
    screen.getByRole("img", { name: "Selected design artwork" }).getAttribute("src"),
  ).toMatch(/001\.png$/);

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

test("rejects non-image uploads and previews accepted images", async () => {
  renderWithStore(<TshirtsDynamic />);

  const uploadInput = screen.getByLabelText("Upload an image for your design");
  fireEvent.change(uploadInput, {
    target: { files: [new File(["text"], "design.txt", { type: "text/plain" })] },
  });
  expect(screen.getByRole("alert").textContent).toMatch(/image file/i);

  fireEvent.change(uploadInput, {
    target: { files: [new File(["image"], "design.png", { type: "image/png" })] },
  });

  const uploadedPreview = await screen.findByRole("img", {
    name: "Selected design artwork",
  });
  expect(uploadedPreview.getAttribute("src")).toMatch(
    /^data:image\/png;base64,/,
  );
  expect(screen.getByText("design.png")).toBeTruthy();

  fireEvent.change(screen.getByLabelText("Image size"), {
    target: { value: "40" },
  });
  expect(
    screen.getByRole("button", { name: "Move design image" }).style.width
  ).toBe("40%");
});

test("styles, resizes, and moves text and sticker designs", () => {
  renderWithStore(<TshirtsDynamic />);

  fireEvent.change(screen.getByRole("textbox", { name: "Text for your design" }), {
    target: { value: "Custom print" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Add Text" }));

  fireEvent.change(screen.getByLabelText("Text color"), {
    target: { value: "#c62838" },
  });
  fireEvent.change(screen.getByLabelText("Font"), {
    target: { value: "Oswald" },
  });
  fireEvent.change(screen.getByLabelText("Text opacity"), {
    target: { value: "0.6" },
  });
  fireEvent.change(screen.getByLabelText("Text size"), {
    target: { value: "200" },
  });

  const textDesign = screen.getByRole("button", { name: "Move text design" });
  expect(textDesign.style.color).toBe("rgb(198, 40, 56)");
  expect(textDesign.style.fontFamily).toContain("Oswald");
  expect(textDesign.style.opacity).toBe("0.6");
  expect(textDesign.style.fontSize).toBe("200%");

  const stage = textDesign.parentElement;
  const stageRect = {
    left: 0,
    top: 0,
    right: 200,
    bottom: 300,
    width: 200,
    height: 300,
  };
  const elementRect = {
    left: 80,
    top: 116,
    right: 120,
    bottom: 136,
    width: 40,
    height: 20,
  };
  jest.spyOn(stage, "getBoundingClientRect").mockReturnValue(stageRect);
  jest.spyOn(textDesign, "getBoundingClientRect").mockReturnValue(elementRect);
  fireEvent.keyDown(textDesign, { key: "ArrowRight" });
  expect(textDesign.style.left).toBe("52%");

  fireEvent.click(screen.getByRole("button", { name: "Stickers" }));
  fireEvent.click(screen.getByRole("button", { name: "Add ⭐ sticker" }));
  fireEvent.change(screen.getByLabelText("Sticker size"), {
    target: { value: "300" },
  });
  const stickerDesign = screen.getByRole("button", {
    name: "Move sticker design",
  });
  expect(
    stickerDesign.style.fontSize
  ).toBe("300%");

  const stickerStage = stickerDesign.parentElement;
  jest.spyOn(stickerStage, "getBoundingClientRect").mockReturnValue({
    left: 0,
    top: 0,
    right: 200,
    bottom: 300,
    width: 200,
    height: 300,
  });
  jest.spyOn(stickerDesign, "getBoundingClientRect").mockReturnValue({
    left: 80,
    top: 140,
    right: 120,
    bottom: 160,
    width: 40,
    height: 20,
  });

  fireEvent.keyDown(stickerDesign, { key: "ArrowLeft" });
  expect(Number.parseFloat(stickerDesign.style.left)).toBeLessThan(50);
  fireEvent.keyDown(stickerDesign, { key: "ArrowUp" });
  expect(Number.parseFloat(stickerDesign.style.top)).toBeLessThan(50);
  fireEvent.keyDown(stickerDesign, { key: "ArrowRight" });
  expect(Number.parseFloat(stickerDesign.style.left)).toBeGreaterThan(48);
  fireEvent.keyDown(stickerDesign, { key: "ArrowDown" });
  expect(Number.parseFloat(stickerDesign.style.top)).toBeGreaterThan(48);
});

test("shows the selected catalog product in the live preview", () => {
  useParams.mockReturnValue({ gender: "MAN", typo: "Standard", id: "2" });

  renderWithStore(<TshirtsDynamic />);

  expect(
    screen.getByRole("img", { name: "Hody T-shirt preview" }).getAttribute("src")
  ).toBe(TshirtsType[1].img);
});

test("selects a database-defined shirt size and updates total order quantity", () => {
  renderWithStore(<TshirtsDynamic />);

  const sizeSelect = screen.getByRole("combobox", { name: "Size" });
  expect(
    within(sizeSelect)
      .getAllByRole("option")
      .map((option) => option.value)
  ).toEqual(TshirtsDataBase.Tshirt[0].sizes);

  fireEvent.change(sizeSelect, { target: { value: "XL" } });
  expect(sizeSelect.value).toBe("XL");

  fireEvent.click(screen.getByRole("button", { name: "Add another T-shirt" }));
  expect(screen.getByLabelText("Total shirts").textContent).toBe("2");
  expect(screen.getByText("Total: $39.98")).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "Remove one T-shirt" }));
  expect(screen.getByLabelText("Total shirts").textContent).toBe("1");
  expect(screen.getByRole("button", { name: "Remove one T-shirt" }).disabled).toBe(
    true
  );
});

test("adds the customized T-shirt to Redux and updates the cart count", () => {
  const { store } = renderWithStore(
    <>
      <TshirtsDynamic />
      <Navbar />
    </>,
  );

  fireEvent.change(screen.getByLabelText("Size"), {
    target: { value: "XL" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Select Red shirt color" }));
  fireEvent.change(screen.getByRole("textbox", { name: "Text for your design" }), {
    target: { value: "Team print" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Add Text" }));
  fireEvent.click(screen.getByRole("button", { name: "Add another T-shirt" }));
  fireEvent.click(screen.getByRole("button", { name: "Add to cart" }));

  const [cartItem] = store.getState().cart.items;
  expect(cartItem).toMatchObject({
    productId: 1,
    name: "T-shirt",
    size: "XL",
    color: "Red",
    quantity: 2,
    customization: { text: { text: "Team print" } },
  });
  expect(screen.getByRole("link", { name: "Cart with 2 items" })).toBeTruthy();
  expect(
    screen.getByText("2 T-shirts added to cart.", { selector: '[role="status"]' }),
  ).toBeTruthy();
});
