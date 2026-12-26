import Carousel from "../components/Carousel";
import GalleryMugs from "../components/gallerymugs";
import GalleryTshirts from "../components/gallerytshirts";
import ShopByCategory from "../components/ShopByCategory";

export default function Home() {
  return (
    <div>
      <Carousel />
      <ShopByCategory />
      <GalleryTshirts />
      <GalleryMugs />
    </div>
  );
}
