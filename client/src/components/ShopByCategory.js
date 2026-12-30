import { Link } from "react-router-dom";
import capImage from "../imgs/ShopByCategory/cap.webp";
import mugImage from "../imgs/ShopByCategory/mug.webp";
import girlBag from "../imgs/ShopByCategory/girlBag.webp";
import tshirtImage from "../imgs/ShopByCategory/tshirt.webp";
import collactionsTypes from "../dataB/collaactions/collactionsProudectesCardDB";

const categories = [
  { name: "T-Shirts", href: "/shop/t-shirts", image: tshirtImage },
  { name: "Mugs", href: "/shop/mugs", image: mugImage },
  { name: "Caps", href: "/shop/caps", image: capImage },
  { name: "Girl Bags", href: "/shop/girl-bags", image: girlBag },
  ...collactionsTypes.map(({ name, img }) => ({
    name,
    href: "/shop/collaactions",
    image: img,
  })),
];

export default function ShopByCategory() {
  return (
    <section
      className="category-section"
      aria-labelledby="shop-by-category-title"
    >
      <div className="category-header">
        <h2 id="shop-by-category-title" className="category-title">
          Shop by Category
        </h2>
        <Link className="see-all-btn" to="/shop">
          See All{" "}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>

      <div className="category-grid">
        {categories.map(({ name, href, image }) => (
          <Link className="category-card" key={name} to={href}>
            <span className="category-image-wrapper">
              <img className="category-image" src={image} alt="" />
            </span>
            <span className="category-label">{name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
