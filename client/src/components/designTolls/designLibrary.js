import animal001 from "../../imgs/designs/animals/001/001.png";
import animal002 from "../../imgs/designs/animals/002/002.png";
import animal003 from "../../imgs/designs/animals/003/003.png";
import animal004 from "../../imgs/designs/animals/004/004.png";
import animal005 from "../../imgs/designs/animals/005/005.png";
import animal006 from "../../imgs/designs/animals/006/006.png";
import animal007 from "../../imgs/designs/animals/007/007.png";
import animal008 from "../../imgs/designs/animals/008/008.png";
import animal009 from "../../imgs/designs/animals/009/009.png";
import animal010 from "../../imgs/designs/animals/010/010.png";
import babyBoyThinking from "../../imgs/designs/baby/boyThinking.png";
import cartoonBoyThinking from "../../imgs/designs/Carton Images/boyThinking.png";
import loveBoyThinking from "../../imgs/designs/Love/boyThinking.png";
import mug001 from "../../imgs/designs/Mug full Printing/001/001.jpg";
import mug002 from "../../imgs/designs/Mug full Printing/002/002.jpg";
import mugTest from "../../imgs/designs/Mug full Printing/002/test.jpg";
import pregnancy001 from "../../imgs/designs/pregnancy/001/001.png";
import pregnancy002 from "../../imgs/designs/pregnancy/002/002.png";
import pregnancy003 from "../../imgs/designs/pregnancy/003/003.png";
import pregnancy004 from "../../imgs/designs/pregnancy/004/004.png";
import pregnancy005 from "../../imgs/designs/pregnancy/005/005.png";
import pregnancy006 from "../../imgs/designs/pregnancy/006/006.png";
import pregnancy007 from "../../imgs/designs/pregnancy/007/007.png";
import pregnancy008 from "../../imgs/designs/pregnancy/008/008.png";
import pregnancy009 from "../../imgs/designs/pregnancy/009/009.png";
import pregnancy010 from "../../imgs/designs/pregnancy/010/010.png";
import sportsBoyThinking from "../../imgs/designs/Sports/boyThinking.png";

const designs = [
  ...[
    animal001,
    animal002,
    animal003,
    animal004,
    animal005,
    animal006,
    animal007,
    animal008,
    animal009,
    animal010,
  ].map((url, index) => ({
    category: "animals",
    name: `Animals ${String(index + 1).padStart(3, "0")}`,
    url,
  })),
  { category: "baby", name: "Baby Boy Thinking", url: babyBoyThinking },
  {
    category: "Carton Images",
    name: "Carton Images Boy Thinking",
    url: cartoonBoyThinking,
  },
  { category: "Love", name: "Love Boy Thinking", url: loveBoyThinking },
  { category: "Mug full Printing", name: "Mug 001", url: mug001 },
  { category: "Mug full Printing", name: "Mug 002", url: mug002 },
  { category: "Mug full Printing", name: "Mug Test", url: mugTest },
  ...[
    pregnancy001,
    pregnancy002,
    pregnancy003,
    pregnancy004,
    pregnancy005,
    pregnancy006,
    pregnancy007,
    pregnancy008,
    pregnancy009,
    pregnancy010,
  ].map((url, index) => ({
    category: "pregnancy",
    name: `Pregnancy ${String(index + 1).padStart(3, "0")}`,
    url,
  })),
  {
    category: "Sports",
    name: "Sports Boy Thinking",
    url: sportsBoyThinking,
  },
];

export default designs;
