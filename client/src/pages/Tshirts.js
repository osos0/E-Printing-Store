import tshirtImage from "../imgs/ShopByCategory/tshirt.webp";
import CategoryPage from "./CategoryPage";

export default function Tshirts() {
  return (
    <CategoryPage
      title="T-Shirts"
      description="Explore our custom-printed T-shirts and find a style that fits you."
      image={tshirtImage}
      variant="tshirts"
    />
  );
}
