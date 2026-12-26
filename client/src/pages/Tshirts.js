import GalleryTshirts from "../components/gallerytshirts";
import ProductCatalog from "../components/ProductCatalog";
import TshirtsType from "../dataB/tshirts/TshirtsProudectesCardDB";

const products = TshirtsType.map((product) => ({
  ...product,
  image: product.img,
  href: `/shop/t-shirts/${encodeURIComponent(product.gender)}/${encodeURIComponent(
    product.typo
  )}/${product.id}`,
}));

export default function Tshirts() {
  return (
    <>
      <div className="tshirts-catalog">
        <ProductCatalog
          title="T-Shirts"
          description="Find your favorite custom-printed T-shirt"
          products={products}
          showCart={false}
        />
      </div>
      <GalleryTshirts />
    </>
  );
}
