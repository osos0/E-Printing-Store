import GalleryGirlBags from "../components/gallerygirlbags";
import ProductCatalog from "../components/ProductCatalog";
import GirlBagsReadyMade from "../dataB/girlbags/GirlBagsProudectesCardDB";

const products = GirlBagsReadyMade.map((product) => ({
  ...product,
  image: product.img,
  href: `/shop/girl-bags/${encodeURIComponent(
    product.gender
  )}/${encodeURIComponent(product.typo)}/${product.id}`,
}));

export default function GirlBags() {
  return (
    <>
      <ProductCatalog
        title="Girl Bags"
        description="Find a bag that stands out with our custom-printed designs."
        products={products}
        showCart={false}
      />
      <GalleryGirlBags />
    </>
  );
}
