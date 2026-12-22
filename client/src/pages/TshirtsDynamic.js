import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Heart, ImagePlus, Smile, Type, X } from "lucide-react";
import TshirtsType from "../dataB/tshirts/TshirtsProudectesCardDB";
import blackShirt from "../imgs/01-tshirts/colors/black-front-removebg-preview.png";
import blueShirt from "../imgs/01-tshirts/colors/blue-front-removebg-preview.png";
import greenShirt from "../imgs/01-tshirts/colors/green-front-removebg-preview.png";
import redShirt from "../imgs/01-tshirts/colors/red-front-removebg-preview.png";
import whiteShirt from "../imgs/01-tshirts/colors/white-front-removebg-preview.png";
import yellowShirt from "../imgs/01-tshirts/colors/yellow-front-removebg-preview.png";
import "./TshirtsDynamic.scss";

const shirtColors = [
  { name: "White", value: "#ffffff", image: whiteShirt },
  { name: "Black", value: "#171717", image: blackShirt },
  { name: "Red", value: "#d52f3d", image: redShirt },
  { name: "Blue", value: "#2274bd", image: blueShirt },
  { name: "Green", value: "#398653", image: greenShirt },
  { name: "Yellow", value: "#f2c744", image: yellowShirt },
];

const stickers = ["⭐", "❤️", "🌼", "⚡", "🌈", "🐾"];

export default function TshirtsDynamic() {
  const { gender, typo, id } = useParams();
  const product = TshirtsType.find(
    (item) =>
      item.gender === gender && item.typo === typo && String(item.id) === id
  );
  const uploadInputRef = useRef(null);
  const textInputRef = useRef(null);
  const [selectedColor, setSelectedColor] = useState(shirtColors[0]);
  const [textDraft, setTextDraft] = useState("");
  const [previewText, setPreviewText] = useState("");
  const [uploadedImage, setUploadedImage] = useState(null);
  const [uploadError, setUploadError] = useState("");
  const [selectedSticker, setSelectedSticker] = useState("");
  const [activeTool, setActiveTool] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (!uploadedImage) {
      return undefined;
    }

    const imageUrl = uploadedImage.url;
    return () => URL.revokeObjectURL(imageUrl);
  }, [uploadedImage]);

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

  const handleUpload = (event) => {
    const file = event.target.files[0];
    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setUploadError("Choose an image file to add to your design.");
      event.target.value = "";
      return;
    }

    setUploadError("");
    setUploadedImage({ name: file.name, url: URL.createObjectURL(file) });
    event.target.value = "";
  };

  const addTextToPreview = () => {
    const text = textDraft.trim();
    if (text) {
      setPreviewText(text);
      setActiveTool("text");
    }
  };

  const openUploadPicker = () => {
    setActiveTool("image");
    uploadInputRef.current?.click();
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
          aria-label={
            isFavorite ? "Remove from wishlist" : "Add to wishlist"
          }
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
                setActiveTool((tool) =>
                  tool === "stickers" ? "" : "stickers"
                )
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
              src={selectedColor.image}
              alt={`${selectedColor.name} T-shirt preview`}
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

          {activeTool === "stickers" && (
            <section className="sticker-panel" aria-label="Choose a sticker">
              <div className="panel-heading">
                <h2>Choose a sticker</h2>
                <button
                  type="button"
                  onClick={() => setActiveTool("")}
                  aria-label="Close stickers"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
              <div className="sticker-list">
                {stickers.map((sticker) => (
                  <button
                    key={sticker}
                    type="button"
                    onClick={() => setSelectedSticker(sticker)}
                    aria-label={`Add ${sticker} sticker`}
                    aria-pressed={selectedSticker === sticker}
                  >
                    {sticker}
                  </button>
                ))}
              </div>
            </section>
          )}
        </section>

        <section className="customize-options" aria-label="Customization options">
          <div className="customize-action-buttons">
            <button
              type="button"
              className="add-text-btn"
              onClick={addTextToPreview}
              disabled={!textDraft.trim()}
            >
              <Type size={18} aria-hidden="true" />
              Add Text
            </button>
            <button
              type="button"
              className="upload-image-btn"
              onClick={openUploadPicker}
            >
              <ImagePlus size={18} aria-hidden="true" />
              Upload Image
            </button>
            <input
              ref={uploadInputRef}
              className="customize-file-input"
              type="file"
              accept="image/*"
              onChange={handleUpload}
              aria-label="Upload an image for your design"
            />
          </div>

          <div className="customize-text-field">
            <label htmlFor="design-text">Text for your design</label>
            <input
              ref={textInputRef}
              id="design-text"
              type="text"
              value={textDraft}
              onChange={(event) => setTextDraft(event.target.value)}
              placeholder="Enter your text"
              maxLength={50}
            />
          </div>

          {uploadError && (
            <p className="customize-error" role="alert">
              {uploadError}
            </p>
          )}

          {uploadedImage && (
            <div className="uploaded-image-info">
              <span>
                <ImagePlus size={16} aria-hidden="true" />
                {uploadedImage.name}
              </span>
              <button
                type="button"
                onClick={() => setUploadedImage(null)}
                aria-label="Remove uploaded image"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          )}

          <div className="shirt-color-section">
            <h2>Choose a shirt color</h2>
            <div className="shirt-colors" aria-label="Shirt colors">
              {shirtColors.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  className={`shirt-color${
                    selectedColor.name === color.name ? " selected" : ""
                  }`}
                  style={{ backgroundColor: color.value }}
                  onClick={() => setSelectedColor(color)}
                  aria-label={`Select ${color.name} shirt color`}
                  aria-pressed={selectedColor.name === color.name}
                />
              ))}
            </div>
          </div>

          <section className="customize-product-details" aria-label="Product details">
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
