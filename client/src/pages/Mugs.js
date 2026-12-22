import GalleryMugs from "../components/gallerymugs";
import ProductCatalog from "../components/ProductCatalog";
import MugsReadyMade from "../dataB/mugs/MugsProudectesCardDB";

const products = MugsReadyMade.map((product) => ({
  ...product,
  name: product.desc,
  image: product.img,
  href: `/shop/mugs/${encodeURIComponent(product.gender)}/${encodeURIComponent(
    product.typo
  )}/${product.id}`,
}));

export default function Mugs() {
  return (
    <>
      <ProductCatalog
        title="Mugs"
        description="Make every coffee break yours with our custom-printed mugs."
        products={products}
        showCart={false}
      />
      <GalleryMugs />
    </>
  );
}
