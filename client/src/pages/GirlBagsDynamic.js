import CustomizableProduct from "../components/CustomizableProduct";
import GirlBagsReadyMade from "../dataB/girlbags/GirlBagsProudectesCardDB";
import whiteGirlBag from "../imgs/04-girl-bags/colores/white.jpg";

const girlBagColors = [
  { name: "White", value: "#ffffff", image: whiteGirlBag },
];

export default function GirlBagsDynamic() {
  return (
    <CustomizableProduct
      products={GirlBagsReadyMade}
      title="Girl Bags"
      productType="Girl Bag"
      backLink="/shop/girl-bags"
      colors={girlBagColors}
    />
  );
}
