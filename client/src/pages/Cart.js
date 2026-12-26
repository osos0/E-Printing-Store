import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeCartItem,
  selectCartItems,
  selectCartTotal,
  updateCartItemQuantity,
} from "../store/cartSlice";

function CartDesignPreview({ item, size = "thumbnail" }) {
  const [shirtAspectRatio, setShirtAspectRatio] = useState(1);
  const textDesign = item.customization?.text;
  const imageDesign = item.customization?.imagePosition || {
    size: 25,
    x: 50,
    y: 58,
  };
  const stickerDesign = item.customization?.stickerPosition || {
    size: 220,
    x: 75,
    y: 25,
  };

  return (
    <div className={`cart-design-preview cart-design-preview--${size}`}>
      <div
        className="cart-design-stage"
        style={{
          width: `${Math.min(100, shirtAspectRatio * 100)}%`,
          height: `${Math.min(100, 100 / shirtAspectRatio)}%`,
          aspectRatio: shirtAspectRatio,
        }}
      >
        <img
          className="cart-design-shirt"
          src={item.image}
          alt={`${item.name} ${item.productType || "T-shirt"} with custom design`}
          onLoad={(event) => {
            const { naturalWidth, naturalHeight } = event.currentTarget;
            if (naturalWidth && naturalHeight) {
              setShirtAspectRatio(naturalWidth / naturalHeight);
            }
          }}
        />
        <div
          className="cart-design-layer"
          aria-label="Customized shirt preview"
          style={{
            maskImage: `url("${item.image}")`,
            WebkitMaskImage: `url("${item.image}")`,
          }}
        >
          {textDesign?.text && (
            <span
              className="cart-design-text"
              style={{
                color: textDesign.color,
                fontFamily: `"${textDesign.fontFamily}", sans-serif`,
                fontSize: `${(Number(textDesign.size) || 150) * 0.03125}cqw`,
                opacity: textDesign.opacity,
                left: `${textDesign.x}%`,
                top: `${textDesign.y}%`,
              }}
            >
              {textDesign.text}
            </span>
          )}
          {item.customization?.image?.url && (
            <img
              className="cart-design-upload"
              src={item.customization.image.url}
              alt="Uploaded design on shirt"
              style={{
                width: `${imageDesign.size}%`,
                left: `${imageDesign.x}%`,
                top: `${imageDesign.y}%`,
              }}
            />
          )}
          {item.customization?.sticker && (
            <span
              className="cart-design-sticker"
              aria-label={`Sticker ${item.customization.sticker}`}
              style={{
                fontSize: `${(Number(stickerDesign.size) || 220) * 0.03125}cqw`,
                left: `${stickerDesign.x}%`,
                top: `${stickerDesign.y}%`,
              }}
            >
              {item.customization.sticker}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const [checkoutNotice, setCheckoutNotice] = useState("");
  const [previewItem, setPreviewItem] = useState(null);
  const closePreviewButtonRef = useRef(null);
  const previewTriggerRef = useRef(null);

  useEffect(() => {
    if (previewItem) {
      closePreviewButtonRef.current?.focus();
      return;
    }

    previewTriggerRef.current?.focus();
    previewTriggerRef.current = null;
  }, [previewItem]);

  return (
    <main className="cart-page">
      <header className="cart-header">
        <div>
          <h1>Your Cart</h1>
          <p>
            {items.length === 0
              ? "Your cart is currently empty."
              : `${items.length} ${items.length === 1 ? "item" : "items"} in your cart`}
          </p>
        </div>
        <Link className="cart-continue-link" to="/shop/t-shirts">
          <ArrowLeft size={18} aria-hidden="true" />
          Continue shopping
        </Link>
      </header>

      {items.length === 0 ? (
        <section className="cart-empty" aria-label="Empty cart">
          <ShoppingCart size={40} aria-hidden="true" />
          <h2>Your cart is empty</h2>
          <p>Choose a product and customize it to get started.</p>
          <Link to="/shop/t-shirts">Continue shopping</Link>
        </section>
      ) : (
        <>
          <ul className="cart-items" aria-label="Cart items">
            {items.map((item) => {
              const productType = item.productType || "T-shirt";
              return (
                <li className="cart-item" key={item.id}>
                  <div className="cart-item-preview">
                    <CartDesignPreview item={item} />
                    <button
                      type="button"
                      className="cart-preview-button"
                      aria-label={`Preview ${item.name} design`}
                      onClick={(event) => {
                        previewTriggerRef.current = event.currentTarget;
                        setPreviewItem(item);
                      }}
                    >
                      Preview image
                    </button>
                  </div>
                  <div className="cart-item-details">
                    <h2>{item.name}</h2>
                    <p>
                      Color: {item.color} <span aria-hidden="true">·</span> Size:{" "}
                      {item.size}
                    </p>
                    {item.customization?.text?.text && (
                      <p>Text design: {item.customization.text.text}</p>
                    )}
                    {item.customization?.sticker && (
                      <p>Sticker: {item.customization.sticker}</p>
                    )}
                    {item.customization?.image?.name && (
                      <p>Uploaded design: {item.customization.image.name}</p>
                    )}
                  </div>
                  <div className="cart-item-actions">
                    <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                    <div className="cart-quantity-control">
                      <button
                        type="button"
                        aria-label={`Remove one ${productType}`}
                        disabled={item.quantity <= 1}
                        onClick={() =>
                          dispatch(
                            updateCartItemQuantity({
                              id: item.id,
                              quantity: item.quantity - 1,
                            }),
                          )
                        }
                      >
                        <Minus size={16} aria-hidden="true" />
                      </button>
                      <output aria-label={`${item.name} quantity`}>
                        {item.quantity}
                      </output>
                      <button
                        type="button"
                        aria-label={`Add one ${productType}`}
                        onClick={() =>
                          dispatch(
                            updateCartItemQuantity({
                              id: item.id,
                              quantity: item.quantity + 1,
                            }),
                          )
                        }
                      >
                        <Plus size={16} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        className="cart-remove-button"
                        aria-label={`Remove ${item.name} from cart`}
                        onClick={() => dispatch(removeCartItem(item.id))}
                      >
                        <Trash2 size={17} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <section className="cart-summary" aria-label="Order summary">
            <p>
              <span>Total</span>
              <strong>${total.toFixed(2)}</strong>
            </p>
            <button
              type="button"
              className="checkout-button"
              onClick={() =>
                setCheckoutNotice("Checkout is not available yet.")
              }
            >
              Proceed to checkout
            </button>
            {checkoutNotice && (
              <p className="checkout-notice" role="status">
                {checkoutNotice}
              </p>
            )}
          </section>
        </>
      )}

      {previewItem && (
        <div
          className="cart-preview-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setPreviewItem(null);
            }
          }}
        >
          <section
            className="cart-preview-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-preview-title"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setPreviewItem(null);
              }
            }}
          >
            <header>
              <h2 id="cart-preview-title">
                {previewItem.name} design preview
              </h2>
              <button
                ref={closePreviewButtonRef}
                type="button"
                aria-label="Close image preview"
                onClick={() => setPreviewItem(null)}
              >
                ×
              </button>
            </header>
            <CartDesignPreview item={previewItem} size="large" />
          </section>
        </div>
      )}
    </main>
  );
}
