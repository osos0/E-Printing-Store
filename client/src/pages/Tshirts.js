import GalleryTshirts from "../components/gallerytshirts";
import ProductCatalog from "../components/ProductCatalog";
import yourDesignImage from "../imgs/01-tshirts/proudecteTypes/you-Design-here.jpg";
import firstTshirtImage from "../imgs/01-tshirts/proudecteTypes/01.png";
import secondTshirtImage from "../imgs/01-tshirts/proudecteTypes/02.png";

const products = [
  {
    id: 1,
    name: "Your Design Here",
    price: 19.99,
    image: yourDesignImage,
    imageAlt: "Your Design Here T-shirt",
  },
  {
    id: 2,
    name: "T-Shirt Design 01",
    price: 19.99,
    image: firstTshirtImage,
    imageAlt: "T-shirt design 01",
  },
  {
    id: 3,
    name: "T-Shirt Design 02",
    price: 21.99,
    image: secondTshirtImage,
    imageAlt: "T-shirt design 02",
  },
];

export default function Tshirts() {
  return (
    <>
      <ProductCatalog
        title="T-Shirts"
        description="Find your favorite custom-printed T-shirt"
        products={products}
      />
      <GalleryTshirts />
    </>
  );
}
