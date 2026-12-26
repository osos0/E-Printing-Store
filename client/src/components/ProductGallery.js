import { useId, useState } from "react";

export default function ProductGallery({
  products = [],
  title = "Explore Our Designs",
  description = "Find the perfect style that matches your vibe ♥",
}) {
  const [showAll, setShowAll] = useState(false);
  const titleId = useId();
  const visibleProducts = showAll ? products : products.slice(0, 4);

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="gallery-section" aria-labelledby={titleId}>
      <header className="gallery-header">
        <div>
          <h2 id={titleId}>{title}</h2>
          <p>{description}</p>
        </div>
      </header>

      <ul className="gallery-grid" aria-label="Product designs">
        {visibleProducts.map((product) => (
          <li className="gallery-card" key={product.id}>
            <div className="gallery-image">
              <img
                src={product.image}
                alt={product.imageAlt || product.name}
                loading="lazy"
              />
            </div>
            <div className="gallery-info">
              <h3>{product.name}</h3>
            </div>
          </li>
        ))}
      </ul>

      {products.length > 4 && (
        <div className="gallery-footer">
          <button
            type="button"
            className="gallery-more-btn"
            onClick={() => setShowAll((previous) => !previous)}
            aria-expanded={showAll}
          >
            {showAll ? "Show Less ↑" : "See More ↓"}
          </button>
        </div>
      )}
    </section>
  );
}
