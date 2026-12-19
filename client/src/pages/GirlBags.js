import girlBagImage from "../imgs/ShopByCategory/girlBag.webp";
import CategoryPage from "./CategoryPage";

export default function GirlBags() {
  return (
    <CategoryPage
      title="Girl Bags"
      description="Find a bag that stands out with our custom-printed designs."
      image={girlBagImage}
      variant="girlbags"
    />
  );
}
