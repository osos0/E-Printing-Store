import ProductGallery from "./ProductGallery";
import galleryImage from "../imgs/04-girl-bags/gallery/02.jpg";

const products = Array.from({ length: 8 }, (_, index) => ({
  id: index + 1,
  name: `Bag Gallery Design ${index + 1}`,
  image: galleryImage,
  imageAlt: "Bag gallery design",
}));

export default function GalleryGirlBags() {
  return <ProductGallery products={products} />;
}
