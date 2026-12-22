import GalleryCaps from "../components/gallerycaps";
import ProductCatalog from "../components/ProductCatalog";
import CapsReadyMade from "../dataB/caps/CapsProudectesCardDB";

const products = CapsReadyMade.map((product) => ({
  ...product,
  image: product.img,
  href: `/shop/caps/${encodeURIComponent(product.gender)}/${encodeURIComponent(
    product.typo
  )}/${product.id}`,
}));

export default function Caps() {
  return (
    <>
      <ProductCatalog
        title="Caps"
        description="Discover caps made personal with custom prints and designs."
        products={products}
        showCart={false}
      />
      <GalleryCaps />
    </>
  );
}
