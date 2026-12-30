import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartCount } from "../store/cartSlice";
import {
  Search,
  ShoppingCart,
  UserRound,
  Menu,
  X,
  Home,
  Grid2X2,
  Shirt,
  Tag,
  Info,
  ChevronDown,
} from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = useSelector(selectCartCount);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <a className="navbar__brand" href="/" onClick={closeMenu}>
          <span className="navbar__logo" aria-hidden="true">
            <Shirt size={34} strokeWidth={2.5} />
            <span className="navbar__logo-face">•ᴗ•</span>
          </span>
          <span className="navbar__brand-name">T-Shirty</span>
        </a>

        <span className="navbar__divider" aria-hidden="true" />

        <div className="navbar__links">
          <a className="navbar__link navbar__link--active" href="/">
            <Home size={21} strokeWidth={2.4} />
            <span>Home</span>
          </a>

          <a className="navbar__link" href="/shop">
            <Grid2X2 size={21} strokeWidth={2.2} />
            <span>Shop</span>
            <ChevronDown className="navbar__chevron" size={15} />
          </a>

          <a className="navbar__link" href="/customize">
            <Shirt size={23} strokeWidth={2.1} />
            <span>Customize</span>
          </a>

          <a className="navbar__link" href="/offers">
            <Tag size={22} strokeWidth={2.1} />
            <span>Offers</span>
          </a>

          <a className="navbar__link" href="/about">
            <Info size={22} strokeWidth={2.2} />
            <span>About</span>
          </a>
        </div>

        <div className="navbar__actions">
          <button className="navbar__icon-button" type="button" aria-label="Search">
            <Search size={23} strokeWidth={2.2} />
          </button>

          <Link
            className="navbar__icon-button navbar__cart"
            to="/cart"
            aria-label={`Cart with ${cartCount} items`}
          >
            <ShoppingCart size={23} strokeWidth={2.1} />
            {cartCount > 0 && <span className="navbar__cart-count">{cartCount}</span>}
          </Link>

          <Link className="navbar__icon-button navbar__account" to="/signin" aria-label="My account">
            <UserRound size={23} strokeWidth={2.1} />
          </Link>

          <button
            className="navbar__mobile-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="navbar-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </nav>

      <nav
        className={`navbar__mobile-menu ${menuOpen ? "is-open" : ""}`}
        id="navbar-mobile-menu"
        aria-label="Mobile navigation"
      >
        <a href="/" onClick={closeMenu}><Home size={19} /> Home</a>
        <a href="/shop" onClick={closeMenu}><Grid2X2 size={19} /> Shop</a>
        <a href="/customize" onClick={closeMenu}><Shirt size={19} /> Customize</a>
        <a href="/offers" onClick={closeMenu}><Tag size={19} /> Offers</a>
        <a href="/about" onClick={closeMenu}><Info size={19} /> About</a>
        <Link to="/signin" onClick={closeMenu}><UserRound size={19} /> My Account</Link>
      </nav>
    </header>
  );
}
