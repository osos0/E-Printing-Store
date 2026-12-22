import ProductDetail from "../components/ProductDetail";
import CapsReadyMade from "../dataB/caps/CapsProudectesCardDB";

export default function CapsDynamic() {
  return (
    <ProductDetail
      products={CapsReadyMade}
      title="Cap"
      backLink="/shop/caps"
    />
  );
}
