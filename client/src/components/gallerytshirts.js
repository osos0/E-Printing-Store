import ProductGallery from "./ProductGallery";

import galleryImage from "../imgs/01-tshirts/gallery/02.jpg";

const products = Array.from({ length: 8 }, (_, index) => ({
  id: index + 1,
  name: `T-Shirt Gallery Design ${index + 1}`,
  image: galleryImage,
  imageAlt: "T-shirt gallery design",
}));

export default function GalleryTshirts() {
  return (
    <ProductGallery
      products={products}
      title="T-Shirt Designs"
      description="Explore designs for your custom T-shirt"
    />
  );
}
