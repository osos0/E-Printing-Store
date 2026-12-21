import ProductGallery from "./ProductGallery";
import galleryImage from "../imgs/03-caps/gallery/02.jpg";

const products = Array.from({ length: 8 }, (_, index) => ({
  id: index + 1,
  name: `Cap Gallery Design ${index + 1}`,
  image: galleryImage,
  imageAlt: "Cap gallery design",
}));

export default function GalleryCaps() {
  return <ProductGallery products={products} />;
}
