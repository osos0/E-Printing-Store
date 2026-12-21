import girlBagImage from "../imgs/04-girl-bags/proudecteTypes/your-design-here.jpg";
import bagDesignOne from "../imgs/04-girl-bags/proudecteTypes/01.jpg";
import bagDesignTwo from "../imgs/04-girl-bags/proudecteTypes/02.jpg";
import girlBagGalleryImage from "../imgs/04-girl-bags/gallery/02.jpg";
import GalleryTshirts from "../components/gallerytshirts";
import ProductCatalog from "../components/ProductCatalog";

const products = [
  {
    id: 1,
    name: "Your Design Here",
    price: 19.99,
    image: girlBagImage,
    imageAlt: "Your Design Here bag",
  },
  {
    id: 2,
    name: "Bag Design 01",
    price: 19.99,
    image: bagDesignOne,
    imageAlt: "Bag design 01",
  },
  {
    id: 3,
    name: "Bag Design 02",
    price: 19.99,
    image: bagDesignTwo,
    imageAlt: "Bag design 02",
  },
];

const galleryProducts = Array.from({ length: 8 }, (_, index) => ({
  id: index + 1,
  name: `Bag Gallery Design ${index + 1}`,
  image: girlBagGalleryImage,
  imageAlt: "Bag gallery design",
}));

export default function GirlBags() {
  return (
    <>
      <ProductCatalog
        title="Girl Bags"
        description="Find a bag that stands out with our custom-printed designs."
        products={products}
      />
      <GalleryTshirts products={galleryProducts} />
    </>
  );
}
