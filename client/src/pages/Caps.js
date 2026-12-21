import capImage from "../imgs/03-caps/proudecteTypes/your-Design-here.jpg";
import capDesignOne from "../imgs/03-caps/proudecteTypes/01.jpg";
import capDesignTwo from "../imgs/03-caps/proudecteTypes/02.jpg";
import GalleryCaps from "../components/gallerycaps";
import ProductCatalog from "../components/ProductCatalog";

const products = [
  {
    id: 1,
    name: "Your Design Here",
    price: 15.99,
    image: capImage,
    imageAlt: "Your Design Here cap",
  },
  {
    id: 2,
    name: "Cap Design 01",
    price: 15.99,
    image: capDesignOne,
    imageAlt: "Cap design 01",
  },
  {
    id: 3,
    name: "Cap Design 02",
    price: 15.99,
    image: capDesignTwo,
    imageAlt: "Cap design 02",
  },
];

export default function Caps() {
  return (
    <>
      <ProductCatalog
        title="Caps"
        description="Discover caps made personal with custom prints and designs."
        products={products}
      />
      <GalleryCaps />
    </>
  );
}
