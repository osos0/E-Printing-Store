import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartCount } from "../store/cartSlice";
import BrandIcon from "./BrandIcon";

export default function FloatingActions() {
  const cartCount = useSelector(selectCartCount);

  return (
    <aside className="floating-actions" aria-label="Quick actions">
      <Link
        className="floating-actions__button floating-actions__button--cart"
        to="/cart"
        aria-label={`Your Cart, ${cartCount} items`}
        title="Cart"
      >
        <ShoppingCart size={24} aria-hidden="true" />
        {cartCount > 0 && (
          <span className="floating-actions__cart-count" aria-hidden="true">
            {cartCount}
          </span>
        )}
      </Link>

      <div
        className="floating-actions__button floating-actions__button--whatsapp"
        role="img"
        aria-label="WhatsApp shortcut, not connected"
        title="WhatsApp"
      >
        <BrandIcon name="whatsapp" />
      </div>
    </aside>
  );
}
