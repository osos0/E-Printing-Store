import ProductDetail from "../components/ProductDetail";
import GirlBagsReadyMade from "../dataB/girlbags/GirlBagsProudectesCardDB";

export default function GirlBagsDynamic() {
  return (
    <ProductDetail
      products={GirlBagsReadyMade}
      title="Girl Bag"
      backLink="/shop/girl-bags"
    />
  );
}
