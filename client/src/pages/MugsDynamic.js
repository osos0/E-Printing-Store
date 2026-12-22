import ProductDetail from "../components/ProductDetail";
import MugsReadyMade from "../dataB/mugs/MugsProudectesCardDB";

export default function MugsDynamic() {
  return (
    <ProductDetail
      products={MugsReadyMade}
      title="Mug"
      backLink="/shop/mugs"
    />
  );
}
