import ProductCatalog from "../components/ProductCatalog";
import collactionsTypes from "../dataB/collaactions/collactionsProudectesCardDB";

const products = collactionsTypes.map((product) => ({
  ...product,
  image: product.img,
  href: `/shop/collaactions/${encodeURIComponent(
    product.gender,
  )}/${encodeURIComponent(product.typo)}/${product.id}`,
}));

export default function Collactions() {
  return (
    <ProductCatalog
      title="Collactions"
      description="Personalize everyday accessories with your own printable designs."
      products={products}
      showCart={false}
    />
  );
}
