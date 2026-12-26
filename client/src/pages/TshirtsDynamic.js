import { useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Heart, ImagePlus, Smile, Type } from "lucide-react";
import TshirtsType from "../dataB/tshirts/TshirtsProudectesCardDB";
import ImageUploadTool from "../components/designTolls/ImageUploadTool";
import StickersTool from "../components/designTolls/StickersTool";
import TextTool from "../components/designTolls/TextTool";
import blackShirt from "../imgs/01-tshirts/colors/black-front-removebg-preview.png";
import blueShirt from "../imgs/01-tshirts/colors/blue-front-removebg-preview.png";
import greenShirt from "../imgs/01-tshirts/colors/green-front-removebg-preview.png";
import redShirt from "../imgs/01-tshirts/colors/red-front-removebg-preview.png";
import whiteShirt from "../imgs/01-tshirts/colors/white-front-removebg-preview.png";
import yellowShirt from "../imgs/01-tshirts/colors/yellow-front-removebg-preview.png";
// import "./TshirtsDynamic.scss";

const shirtColors = [
  { name: "White", value: "#ffffff", image: whiteShirt },
  { name: "Black", value: "#171717", image: blackShirt },
  { name: "Red", value: "#d52f3d", image: redShirt },
  { name: "Blue", value: "#2274bd", image: blueShirt },
  { name: "Green", value: "#398653", image: greenShirt },
  { name: "Yellow", value: "#f2c744", image: yellowShirt },
];

export default function TshirtsDynamic() {
  const { gender, typo, id } = useParams();
  const product = TshirtsType.find(
    (item) =>
      item.gender === gender && item.typo === typo && String(item.id) === id,
  );
  const textInputRef = useRef(null);
  const imageUploadRef = useRef(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [previewText, setPreviewText] = useState("");
  const [uploadedImage, setUploadedImage] = useState(null);
  const [selectedSticker, setSelectedSticker] = useState("");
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

  const openUploadPicker = () => {
    setActiveTool("image");
    imageUploadRef.current?.open();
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
            <button type="button" onClick={openUploadPicker}>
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

          <div className="customize-preview" aria-label="Live preview">
            <img
              className="preview-shirt"
              src={selectedColor ? selectedColor.image : product.img}
              alt={`${
                selectedColor ? selectedColor.name : product.name
              } T-shirt preview`}
            />
            {previewText && <span className="preview-text">{previewText}</span>}
            {uploadedImage && (
              <img
                className="preview-uploaded-image"
                src={uploadedImage.url}
                alt="Uploaded design preview"
              />
            )}
            {selectedSticker && (
              <span className="preview-sticker" aria-hidden="true">
                {selectedSticker}
              </span>
            )}
          </div>

          <StickersTool
            isOpen={activeTool === "stickers"}
            selectedSticker={selectedSticker}
            onSelect={setSelectedSticker}
            onClose={() => setActiveTool("")}
          />
        </section>

        <section
          className="customize-options"
          aria-label="Customization options"
        >
          <div className="customize-tools-grid">
            <TextTool
              ref={textInputRef}
              onAddText={(text) => {
                setPreviewText(text);
                setActiveTool("text");
              }}
            />
            <ImageUploadTool
              ref={imageUploadRef}
              onImageChange={setUploadedImage}
            />
          </div>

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
