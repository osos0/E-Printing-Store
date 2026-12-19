import mugImage from "../imgs/ShopByCategory/mug.webp";
import CategoryPage from "./CategoryPage";

export default function Mugs() {
  return (
    <CategoryPage
      title="Mugs"
      description="Make every coffee break yours with our custom-printed mugs."
      image={mugImage}
      variant="mugs"
    />
  );
}
