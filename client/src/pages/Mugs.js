import mugImage from "../imgs/02-mugs/proudecteTypes/your-Design-here.jpg";
import mugDesignOne from "../imgs/02-mugs/proudecteTypes/01.png";
import mugDesignTwo from "../imgs/02-mugs/proudecteTypes/02.png";
import mugDesignThree from "../imgs/02-mugs/proudecteTypes/03.jpg";
import GalleryMugs from "../components/gallerymugs";
import ProductCatalog from "../components/ProductCatalog";

const products = [
  {
    id: 1,
    name: "Your Design Here",
    price: 12.99,
    image: mugImage,
    imageAlt: "Your Design Here mug",
  },
  {
    id: 2,
    name: "Mug Design 01",
    price: 12.99,
    image: mugDesignOne,
    imageAlt: "Mug design 01",
  },
  {
    id: 3,
    name: "Mug Design 02",
    price: 12.99,
    image: mugDesignTwo,
    imageAlt: "Mug design 02",
  },
  {
    id: 4,
    name: "Mug Design 03",
    price: 12.99,
    image: mugDesignThree,
    imageAlt: "Mug design 03",
  },
];

export default function Mugs() {
  return (
    <>
      <ProductCatalog
        title="Mugs"
        description="Make every coffee break yours with our custom-printed mugs."
        products={products}
      />
      <GalleryMugs />
    </>
  );
}
