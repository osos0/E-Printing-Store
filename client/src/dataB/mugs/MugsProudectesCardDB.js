import MugsDataBase from "./MugsDataBase";

const MugsReadyMade = Object.values(MugsDataBase)
  .flat()
  .map((product) => ({
    ...product,
    imageAlt: product.desc,
  }));

export default MugsReadyMade;
