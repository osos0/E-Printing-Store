import ProductGallery from "./ProductGallery";
import galleryImage from "../imgs/02-mugs/gallery/02.jpg";

const products = Array.from({ length: 8 }, (_, index) => ({
  id: index + 1,
  name: `Mug Gallery Design ${index + 1}`,
  image: galleryImage,
  imageAlt: "Mug gallery design",
}));

export default function GalleryMugs() {
  return (
    <ProductGallery
      products={products}
      title="Mug Designs"
      description="Explore designs for your custom mug"
    />
  );
}
