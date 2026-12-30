import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/main.scss";
import FloatingActions from "./components/FloatingActions";
import SocialBar from "./components/SocialBar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Tshirts from "./pages/Tshirts";
import TshirtsDynamic from "./pages/TshirtsDynamic";
import Mugs from "./pages/Mugs";
import MugsDynamic from "./pages/MugsDynamic";
import Caps from "./pages/Caps";
import CapsDynamic from "./pages/CapsDynamic";
import GirlBags from "./pages/GirlBags";
import GirlBagsDynamic from "./pages/GirlBagsDynamic";
import Collactions from "./pages/collactions";
import CollactionsDynamic from "./pages/collactionsDynamic";
import Cart from "./pages/Cart";
import AuthPage from "./pages/AuthPage";

function App() {
  return (
    <BrowserRouter className="App">
      <SocialBar />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop/t-shirts" element={<Tshirts />} />
        <Route
          path="/shop/t-shirts/:gender/:typo/:id"
          element={<TshirtsDynamic />}
        />
        <Route path="/shop/mugs" element={<Mugs />} />
        <Route
          path="/shop/mugs/:gender/:typo/:id"
          element={<MugsDynamic />}
        />
        <Route path="/shop/caps" element={<Caps />} />
        <Route
          path="/shop/caps/:gender/:typo/:id"
          element={<CapsDynamic />}
        />
        <Route path="/shop/girl-bags" element={<GirlBags />} />
        <Route
          path="/shop/girl-bags/:gender/:typo/:id"
          element={<GirlBagsDynamic />}
        />
        <Route path="/shop/collaactions" element={<Collactions />} />
        <Route
          path="/shop/collaactions/:gender/:typo/:id"
          element={<CollactionsDynamic />}
        />
        <Route path="/cart" element={<Cart />} />
        <Route path="/signin" element={<AuthPage mode="signin" />} />
        <Route path="/signup" element={<AuthPage mode="signup" />} />
      </Routes>
      <Footer />
      <FloatingActions />
    </BrowserRouter>
  );
}

export default App;
