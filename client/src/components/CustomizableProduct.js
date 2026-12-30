import { useId, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  ArrowLeft,
  Heart,
  ImagePlus,
  ShoppingCart,
  Smile,
  Type,
} from "lucide-react";
import { addCartItem } from "../store/cartSlice";
import DesignPreview from "./designTolls/DesignPreview";
import DesignLibraryTool from "./designTolls/DesignLibraryTool";
import ImageUploadTool from "./designTolls/ImageUploadTool";
import StickersTool from "./designTolls/StickersTool";
import TextTool from "./designTolls/TextTool";

export default function CustomizableProduct({
  products,
  title,
  productType,
  backLink,
  colors = [],
  colorsByType = {},
}) {
  const dispatch = useDispatch();
  const { gender, typo, id } = useParams();
  const product = products.find(
    (item) =>
      item.gender === gender && item.typo === typo && String(item.id) === id,
  );
  const currentProductType = product?.productType || productType;
  const textInputRef = useRef(null);
  const sizeInputId = useId();
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [cartNotice, setCartNotice] = useState("");
  const [textDesign, setTextDesign] = useState({
    text: "",
    color: "#171329",
    fontFamily: "Poppins",
    opacity: 0.8,
    size: 150,
    x: 50,
    y: 42,
  });
  const [uploadedImage, setUploadedImage] = useState(null);
  const [imageDesign, setImageDesign] = useState({ size: 25, x: 50, y: 58 });
  const [selectedSticker, setSelectedSticker] = useState("");
  const [stickerDesign, setStickerDesign] = useState({
    size: 220,
    x: 75,
    y: 25,
  });
  const [activeTool, setActiveTool] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);

  if (!product) {
    return (
      <main className="customize-page">
        <Link className="customize-back-link" to={backLink}>
          <ArrowLeft size={18} aria-hidden="true" />
          Back to {title}
        </Link>
        <h1>{currentProductType} not found</h1>
      </main>
    );
  }

  const productColors = colorsByType[product.typo] || colors;
  const availableColors = productColors.filter(
    (color) =>
      !product.colores || product.colores.includes(color.name.toLowerCase()),
  );
  const availableSizes = product.sizes?.length ? product.sizes : ["One size"];
  const defaultColor = availableColors[0];
  const previewImage = selectedColor?.image || defaultColor?.image || product.img;
  const previewColor = selectedColor?.name || defaultColor?.name || "Default";

  const handleAddToCart = () => {
    const size = availableSizes.includes(selectedSize)
      ? selectedSize
      : availableSizes[0];

    dispatch(
      addCartItem({
        productId: product.id,
        productType: currentProductType,
        name: product.name || product.desc,
        image: previewImage,
        price: product.price,
        size,
        color: selectedColor?.name || defaultColor?.name || "Default",
        quantity,
        customization: {
          text: textDesign,
          image: uploadedImage,
          sticker: selectedSticker,
          imagePosition: imageDesign,
          stickerPosition: stickerDesign,
        },
      }),
    );
    setCartNotice(
      `${quantity} ${quantity === 1 ? currentProductType : `${currentProductType}s`} added to cart.`,
    );
  };

  return (
    <main className="customize-page">
      <header className="customize-header">
        <Link
          className="customize-back-link"
          to={backLink}
          aria-label={`Back to ${title}`}
        >
          <ArrowLeft size={20} aria-hidden="true" />
        </Link>
        <h1>Customize {product.name || product.desc}</h1>
        <button
          type="button"
          className={`customize-favorite${isFavorite ? " selected" : ""}`}
          onClick={() => setIsFavorite((favorite) => !favorite)}
          aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={isFavorite}
        >
          <Heart size={22} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </header>

      <div className="customize-content">
        <section
          className="customize-design-area"
          aria-label={`${currentProductType} design`}
        >
          <div className="customize-toolbar" aria-label="Design tools">
            <button
              type="button"
              className={activeTool === "text" ? "active" : ""}
              onClick={() => {
                setActiveTool("text");
                textInputRef.current?.focus();
              }}
              aria-pressed={activeTool === "text"}
            >
              <Type size={20} aria-hidden="true" />
              <span>Text</span>
            </button>
            <button
              type="button"
              className={activeTool === "image" ? "active" : ""}
              onClick={() =>
                setActiveTool((tool) => (tool === "image" ? "" : "image"))
              }
              aria-pressed={activeTool === "image"}
            >
              <ImagePlus size={20} aria-hidden="true" />
              <span>Image</span>
            </button>
            <button
              type="button"
              className={activeTool === "stickers" ? "active" : ""}
              onClick={() =>
                setActiveTool((tool) => (tool === "stickers" ? "" : "stickers"))
              }
              aria-pressed={activeTool === "stickers"}
            >
              <Smile size={20} aria-hidden="true" />
              <span>Stickers</span>
            </button>
          </div>

          <DesignPreview
            shirtSrc={previewImage}
            shirtAlt={`${previewColor} ${currentProductType} preview`}
            productLabel={currentProductType}
            textDesign={textDesign}
            onTextPositionChange={(position) =>
              setTextDesign((current) => ({ ...current, ...position }))
            }
            uploadedImage={uploadedImage}
            imageDesign={imageDesign}
            onImagePositionChange={(position) =>
              setImageDesign((current) => ({ ...current, ...position }))
            }
            selectedSticker={selectedSticker}
            stickerDesign={stickerDesign}
            onStickerPositionChange={(position) =>
              setStickerDesign((current) => ({ ...current, ...position }))
            }
          />

          <StickersTool
            isOpen={activeTool === "stickers"}
            selectedSticker={selectedSticker}
            onSelect={(sticker) => {
              setSelectedSticker(sticker);
              setStickerDesign((current) => ({ ...current, x: 50, y: 50 }));
            }}
            onClose={() => setActiveTool("")}
            stickerSize={stickerDesign.size}
            onStickerSizeChange={(size) =>
              setStickerDesign((current) => ({ ...current, size }))
            }
          />
          <DesignLibraryTool
            isOpen={activeTool === "image"}
            onSelect={(image) => {
              setUploadedImage(image);
              setActiveTool("");
            }}
            onClose={() => setActiveTool("")}
          />
        </section>

        <section
          className="customize-options"
          aria-label="Customization options"
        >
          {availableColors.length > 0 && (
            <div className="shirt-color-section">
              <h2>Choose a {currentProductType.toLowerCase()} color</h2>
              <div
                className="shirt-colors"
                aria-label={`${currentProductType} colors`}
              >
                {availableColors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    className={`shirt-color${
                      (selectedColor?.name || defaultColor.name) === color.name
                        ? " selected"
                        : ""
                    }`}
                    style={{ backgroundColor: color.value }}
                    onClick={() => setSelectedColor(color)}
                    aria-label={`Select ${color.name} ${currentProductType.toLowerCase()} color`}
                    aria-pressed={
                      (selectedColor?.name || defaultColor.name) === color.name
                    }
                  />
                ))}
              </div>
            </div>
          )}

          <div className="customize-tools-grid">
            <TextTool
              ref={textInputRef}
              design={textDesign}
              onDesignChange={(changes) =>
                setTextDesign((current) => ({ ...current, ...changes }))
              }
              onAddText={(text) => {
                setTextDesign((current) => ({ ...current, text }));
                setActiveTool("text");
              }}
            />
            <ImageUploadTool
              image={uploadedImage}
              onImageChange={setUploadedImage}
              imageSize={imageDesign.size}
              onImageSizeChange={(size) =>
                setImageDesign((current) => ({ ...current, size }))
              }
            />
          </div>

          <section className="shirt-order-section" aria-label="Order details">
            <h2>Order details</h2>
            <label htmlFor={sizeInputId}>Size</label>
            <select
              id={sizeInputId}
              value={
                availableSizes.includes(selectedSize)
                  ? selectedSize
                  : availableSizes[0]
              }
              onChange={(event) => setSelectedSize(event.target.value)}
            >
              {availableSizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>

            <div className="shirt-quantity-control">
              <span>Quantity</span>
              <div>
                <button
                  type="button"
                  onClick={() => setQuantity((count) => Math.max(1, count - 1))}
                  aria-label={`Remove one ${currentProductType}`}
                  disabled={quantity <= 1}
                >
                  −
                </button>
                <output aria-label={`Total ${currentProductType}s`}>{quantity}</output>
                <button
                  type="button"
                  onClick={() => setQuantity((count) => count + 1)}
                  aria-label={`Add another ${currentProductType}`}
                >
                  +
                </button>
              </div>
            </div>
            <p className="shirt-order-total" aria-live="polite">
              Total: ${(product.price * quantity).toFixed(2)}
            </p>
            <button
              type="button"
              className="add-to-cart-btn"
              onClick={handleAddToCart}
            >
              <ShoppingCart size={18} aria-hidden="true" />
              Add to cart
            </button>
            {cartNotice && (
              <p className="cart-notice" role="status">
                {cartNotice}
              </p>
            )}
          </section>

          <section
            className="customize-product-details"
            aria-label="Product details"
          >
            <div>
              <h2>{product.name || product.desc}</h2>
              <p>{product.desc}</p>
            </div>
            <strong>${product.price.toFixed(2)}</strong>
          </section>
        </section>
      </div>
    </main>
  );
}
