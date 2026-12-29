import CustomizableProduct from "../components/CustomizableProduct";
import collactionsTypes from "../dataB/collaactions/collactionsProudectesCardDB";
import clockWhite from "../imgs/5-collactions/colors/clock/white.png";
import flashWhite from "../imgs/5-collactions/colors/flash/white.png";
import madWhite from "../imgs/5-collactions/colors/mad/white.png";
import mobCoverWhite from "../imgs/5-collactions/colors/mobCover/white.png";
import notebookWhite from "../imgs/5-collactions/colors/notbook/white.png";
import penWhite from "../imgs/5-collactions/colors/pen/white.png";

const colorsByType = {
  clock: [{ name: "White", value: "#ffffff", image: clockWhite }],
  flash: [{ name: "White", value: "#ffffff", image: flashWhite }],
  mad: [{ name: "White", value: "#ffffff", image: madWhite }],
  mobCover: [{ name: "White", value: "#ffffff", image: mobCoverWhite }],
  notbook: [{ name: "White", value: "#ffffff", image: notebookWhite }],
  pen: [{ name: "White", value: "#ffffff", image: penWhite }],
};

export default function CollactionsDynamic() {
  return (
    <CustomizableProduct
      products={collactionsTypes}
      title="Collactions"
      productType="Product"
      backLink="/shop/collaactions"
      colorsByType={colorsByType}
    />
  );
}
