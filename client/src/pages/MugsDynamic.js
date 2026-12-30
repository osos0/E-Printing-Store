import { useRef, useState } from "react";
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
import MugsReadyMade from "../dataB/mugs/MugsProudectesCardDB";
import { addCartItem } from "../store/cartSlice";
import DesignPreview from "../components/designTolls/DesignPreview";
import DesignLibraryTool from "../components/designTolls/DesignLibraryTool";
import ImageUploadTool from "../components/designTolls/ImageUploadTool";
import StickersTool from "../components/designTolls/StickersTool";
import TextTool from "../components/designTolls/TextTool";
import whiteMug from "../imgs/02-mugs/colors/mug-basic/whitet-mug.png";
import redMug from "../imgs/02-mugs/colors/mug-basic/red-mug.png";
import whiteBottle from "../imgs/02-mugs/colors/bottle/white-bottle.png";
import redBottle from "../imgs/02-mugs/colors/bottle/red-bottle.png";
import whiteCup from "../imgs/02-mugs/colors/cups/white-cup.png";
import redCup from "../imgs/02-mugs/colors/cups/red-cup.png";

const colorOptionsByType = {
  Mugs: [
    { name: "White", value: "#ffffff", image: whiteMug },
    { name: "Red", value: "#d52f3d", image: redMug },
  ],
  Bottle: [
    { name: "White", value: "#ffffff", image: whiteBottle },
    { name: "Red", value: "#d52f3d", image: redBottle },
  ],
  Cup: [
    { name: "White", value: "#ffffff", image: whiteCup },
    { name: "Red", value: "#d52f3d", image: redCup },
  ],
};

const capitalize = (value) =>
  value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();

export default function MugsDynamic() {
  const dispatch = useDispatch();
  const { gender, typo, id } = useParams();
  const product = MugsReadyMade.find(
    (item) =>
      item.gender === gender && item.typo === typo && String(item.id) === id,
  );
  const textInputRef = useRef(null);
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
        <Link className="customize-back-link" to="/shop/mugs">
          <ArrowLeft size={18} aria-hidden="true" />
          Back to Mugs
        </Link>
        <h1>Mug not found</h1>
      </main>
    );
  }

  const availableColors = (colorOptionsByType[product.gender] || []).filter(
    (color) => product.colores.includes(color.name.toLowerCase()),
  );
  const availableSizes = product.sizes || [];
  const productType = product.gender === "Mugs" ? "Mug" : product.gender;

  const handleAddToCart = () => {
    const size = availableSizes.includes(selectedSize)
      ? selectedSize
      : availableSizes[0];
    if (!size) {
      setCartNotice("Choose a size before adding this item to your cart.");
      return;
    }

    dispatch(
      addCartItem({
        productId: product.id,
        productType,
        name: product.desc,
        image: selectedColor?.image || product.img,
        price: product.price,
        size,
        color: selectedColor?.name || "White",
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
      `${quantity} ${quantity === 1 ? productType : `${productType}s`} added to cart.`,
    );
  };

  return (
    <main className="customize-page">
      <header className="customize-header">
        <Link
          className="customize-back-link"
          to="/shop/mugs"
          aria-label="Back to Mugs"
        >
          <ArrowLeft size={20} aria-hidden="true" />
        </Link>
        <h1>Customize {product.desc}</h1>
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
        <section className="customize-design-area" aria-label={`${productType} design`}>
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
            shirtSrc={selectedColor ? selectedColor.image : product.img}
            shirtAlt={`${selectedColor?.name || "White"} ${productType} preview`}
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
          <div className="shirt-color-section">
            <h2>Choose a {productType.toLowerCase()} color</h2>
            <div className="shirt-colors" aria-label={`${productType} colors`}>
              {availableColors.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  className={`shirt-color${
                    (selectedColor?.name || "White") === color.name
                      ? " selected"
                      : ""
                  }`}
                  style={{ backgroundColor: color.value }}
                  onClick={() => setSelectedColor(color)}
                  aria-label={`Select ${color.name} ${productType.toLowerCase()} color`}
                  aria-pressed={(selectedColor?.name || "White") === color.name}
                />
              ))}
            </div>
          </div>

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
            <label htmlFor="mug-size">Size</label>
            <select
              id="mug-size"
              value={
                availableSizes.includes(selectedSize)
                  ? selectedSize
                  : availableSizes[0] || ""
              }
              onChange={(event) => setSelectedSize(event.target.value)}
              disabled={availableSizes.length === 0}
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
                  aria-label={`Remove one ${productType}`}
                  disabled={quantity <= 1}
                >
                  −
                </button>
                <output aria-label={`Total ${productType}s`}>{quantity}</output>
                <button
                  type="button"
                  onClick={() => setQuantity((count) => count + 1)}
                  aria-label={`Add another ${productType}`}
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
              disabled={availableSizes.length === 0}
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
              <h2>{product.desc}</h2>
              <p>{productType} · {capitalize(product.typo)}</p>
            </div>
            <strong>${product.price.toFixed(2)}</strong>
          </section>
        </section>
      </div>
    </main>
  );
}
