import capImage from "../imgs/ShopByCategory/cap.webp";
import CategoryPage from "./CategoryPage";

export default function Caps() {
  return (
    <CategoryPage
      title="Caps"
      description="Discover caps made personal with custom prints and designs."
      image={capImage}
      variant="caps"
    />
  );
}
