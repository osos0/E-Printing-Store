import CustomizableProduct from "../components/CustomizableProduct";
import CapsReadyMade from "../dataB/caps/CapsProudectesCardDB";
import whiteCap from "../imgs/03-caps/colores/white.jpg";

const capColors = [{ name: "White", value: "#ffffff", image: whiteCap }];

export default function CapsDynamic() {
  return (
    <CustomizableProduct
      products={CapsReadyMade}
      title="Caps"
      productType="Cap"
      backLink="/shop/caps"
      colors={capColors}
    />
  );
}
