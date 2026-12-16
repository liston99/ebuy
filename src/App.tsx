import Home from "./pages/Home";
import Cart from "./pages/Cart";
import { BrowserRouter, Routes, Route } from "react-router";
import type { Product } from "./types/Product";
import { useState } from "react";
import { getCart, addItemToCart } from "./utils/cartStorage";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

function App() {
  const [cartLength, setCartLength] = useState(() => getCart().length);

  const addToCart = (product: Product) => {
    const cart = addItemToCart(product);
    setCartLength(cart.length);
    console.log("Item added to cart!");
  };

  return (
    <>
      <Header />
      <BrowserRouter>
        <div className="p-2 m-10 flex gap-2 items-start">
          <Sidebar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home addToCart={addToCart} />} />
              <Route
                path="/cart"
                element={<Cart setCartLength={setCartLength} />}
              />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </>
  );
}

export default App;
