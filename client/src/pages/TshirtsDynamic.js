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
import TshirtsDataBase from "../dataB/tshirts/TshirtsDataBase";
import TshirtsType from "../dataB/tshirts/TshirtsProudectesCardDB";
import { addCartItem } from "../store/cartSlice";
import DesignPreview from "../components/designTolls/DesignPreview";
import DesignLibraryTool from "../components/designTolls/DesignLibraryTool";
import ImageUploadTool from "../components/designTolls/ImageUploadTool";
import StickersTool from "../components/designTolls/StickersTool";
import TextTool from "../components/designTolls/TextTool";
import whiteShirt from "../imgs/01-tshirts/colors/tshirt-Basic/white-front-removebg-preview.png";
import blackShirt from "../imgs/01-tshirts/colors/tshirt-Basic/black-front-removebg-preview.png";
import blueShirt from "../imgs/01-tshirts/colors/tshirt-Basic/blue-front-removebg-preview.png";
import greenShirt from "../imgs/01-tshirts/colors/tshirt-Basic/green-front-removebg-preview.png";
import redShirt from "../imgs/01-tshirts/colors/tshirt-Basic/red-front-removebg-preview.png";
import yellowShirt from "../imgs/01-tshirts/colors/tshirt-Basic/yellow-front-removebg-preview.png";
// import "./TshirtsDynamic.scss";

const shirtColors = [
  { name: "White", value: "#ffffff", image: whiteShirt },
  { name: "Black", value: "#171717", image: blackShirt },
  { name: "Red", value: "#d52f3d", image: redShirt },
  { name: "Blue", value: "#2274bd", image: blueShirt },
  { name: "Green", value: "#398653", image: greenShirt },
  { name: "Yellow", value: "#f2c744", image: yellowShirt },
];

const databaseTypeByProductName = {
  "T-shirt": "Tshirt",
  Hody: "hody",
  Polo: "polo",
};

export default function TshirtsDynamic() {
  const dispatch = useDispatch();
  const { gender, typo, id } = useParams();
  const product = TshirtsType.find(
    (item) =>
      item.gender === gender && item.typo === typo && String(item.id) === id,
  );
  const productType = product
    ? databaseTypeByProductName[product.name]
    : null;
  const availableSizes = productType
    ? TshirtsDataBase[productType]?.[0]?.sizes || []
    : [];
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
        <Link className="customize-back-link" to="/shop/t-shirts">
          <ArrowLeft size={18} aria-hidden="true" />
          Back to T-shirts
        </Link>
        <h1>T-shirt not found</h1>
      </main>
    );
  }

  const handleAddToCart = () => {
    const size = availableSizes.includes(selectedSize)
      ? selectedSize
      : availableSizes[0];
    if (!size) {
      setCartNotice("Choose a size before adding this T-shirt to your cart.");
      return;
    }

    dispatch(
      addCartItem({
        productId: product.id,
        name: product.name,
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
      `${quantity} ${quantity === 1 ? "T-shirt" : "T-shirts"} added to cart.`,
    );
  };

  return (
    <main className="customize-page">
      <header className="customize-header">
        <Link
          className="customize-back-link"
          to="/shop/t-shirts"
          aria-label="Back to T-shirts"
        >
          <ArrowLeft size={20} aria-hidden="true" />
        </Link>
        <h1>Customize {product.name}</h1>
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
        <section className="customize-design-area" aria-label="T-shirt design">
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
            shirtAlt={`${
              selectedColor ? selectedColor.name : product.name
            } T-shirt preview`}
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
            <h2>Choose a shirt color</h2>
            <div className="shirt-colors" aria-label="Shirt colors">
              {shirtColors.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  className={`shirt-color${
                    selectedColor?.name === color.name ? " selected" : ""
                  }`}
                  style={{ backgroundColor: color.value }}
                  onClick={() => setSelectedColor(color)}
                  aria-label={`Select ${color.name} shirt color`}
                  aria-pressed={selectedColor?.name === color.name}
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
            <label htmlFor="shirt-size">Size</label>
            <select
              id="shirt-size"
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
              <span>Number of shirts</span>
              <div>
                <button
                  type="button"
                  onClick={() => setQuantity((count) => Math.max(1, count - 1))}
                  aria-label="Remove one T-shirt"
                  disabled={quantity <= 1}
                >
                  −
                </button>
                <output aria-label="Total shirts">{quantity}</output>
                <button
                  type="button"
                  onClick={() => setQuantity((count) => count + 1)}
                  aria-label="Add another T-shirt"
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
              <h2>{product.name}</h2>
              <p>{product.desc}</p>
            </div>
            <strong>${product.price.toFixed(2)}</strong>
          </section>
        </section>
      </div>
    </main>
  );
}
