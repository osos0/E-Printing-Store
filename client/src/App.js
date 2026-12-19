import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/main.scss";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Tshirts from "./pages/Tshirts";
import Mugs from "./pages/Mugs";
import Caps from "./pages/Caps";
import GirlBags from "./pages/GirlBags";

function App() {
  return (
    <BrowserRouter className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop/t-shirts" element={<Tshirts />} />
        <Route path="/shop/mugs" element={<Mugs />} />
        <Route path="/shop/caps" element={<Caps />} />
        <Route path="/shop/accessories" element={<Caps />} />
        <Route path="/shop/girl-bags" element={<GirlBags />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
