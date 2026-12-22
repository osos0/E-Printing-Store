import { useMemo, useState } from "react";
import { Heart, Search, ShoppingCart } from "lucide-react";

export default function ProductCatalog({
  title,
  description,
  products,
  showCart = true,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartMessage, setCartMessage] = useState("");

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return products.filter((product) =>
      product.name.toLowerCase().includes(normalizedSearch)
    );
  }, [products, searchTerm]);

  const toggleWishlist = (id) => {
    setWishlist((currentWishlist) =>
      currentWishlist.includes(id)
        ? currentWishlist.filter((item) => item !== id)
        : [...currentWishlist, id]
    );
  };

  const addToCart = (product) => {
    setCart((currentCart) => [...currentCart, product]);
    setCartMessage(`${product.name} added to cart.`);
  };

  return (
    <main className="products-page">
      <header className="products-header">
        <div className="products-header__copy">
          <h1>{title}</h1>
          <p>
            {description} <span aria-hidden="true">♥</span>
          </p>
        </div>

        <div className="products-header__actions">
          <label className="products-search">
            <Search size={19} aria-hidden="true" />
            <span className="visually-hidden">Search products</span>
            <input
              type="search"
              placeholder="Search products"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>

          {showCart && (
            <div
              className="products-cart"
              role="status"
              aria-label={`Shopping cart, ${cart.length} items`}
            >
              <ShoppingCart size={23} aria-hidden="true" />
              <span>{cart.length}</span>
            </div>
          )}
        </div>
      </header>

      {filteredProducts.length > 0 ? (
        <ul className="products-grid" aria-label="Products">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlist.includes(product.id);

            return (
              <li className="product-card" key={product.id}>
                <button
                  type="button"
                  className={`wishlist-btn${isWishlisted ? " selected" : ""}`}
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={
                    isWishlisted
                      ? `Remove ${product.name} from wishlist`
                      : `Add ${product.name} to wishlist`
                  }
                  aria-pressed={isWishlisted}
                >
                  <Heart size={21} fill={isWishlisted ? "currentColor" : "none"} />
                </button>

                <div className="product-image">
                  {product.href ? (
                    <a href={product.href} aria-label={`View ${product.name}`}>
                      <img src={product.image} alt={product.imageAlt} />
                    </a>
                  ) : (
                    <img src={product.image} alt={product.imageAlt} />
                  )}
                </div>

                <div className="product-info">
                  <h2>
                    {product.href ? (
                      <a href={product.href}>{product.name}</a>
                    ) : (
                      product.name
                    )}
                  </h2>
                  <div className="product-bottom">
                    <span className="product-price">
                      ${product.price.toFixed(2)}
                    </span>
                    {showCart && (
                      <button
                        type="button"
                        className="add-btn"
                        onClick={() => addToCart(product)}
                      >
                        Add to cart
                      </button>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="empty-products" role="status">
          No products found.
        </p>
      )}

      {showCart && (
        <p className="visually-hidden" aria-live="polite">
          {cartMessage}
        </p>
      )}
    </main>
  );
}
