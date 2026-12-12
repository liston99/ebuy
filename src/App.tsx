import Home from "./pages/Home";
import Cart from "./pages/Cart";
import { BrowserRouter, Routes, Route } from "react-router";
import type { Product } from "./types/Product";
import { useState } from "react";

function App() {
  const [cartLength, setCartLength] = useState(
    () => JSON.parse(localStorage.getItem("CART_ITEM") || "[]").length,
  );

  const addToCart = (product: Product) => {
    const cart: Product[] = JSON.parse(
      localStorage.getItem("CART_ITEM") || "[]",
    );

    const itemExist = cart.find((item) => item.id === product.id);

    if (!itemExist) {
      cart.push(product);
    } else {
      itemExist.quantity += product.quantity;
    }

    console.log(cart);

    localStorage.setItem("CART_ITEM", JSON.stringify(cart));
    setCartLength(cart.length);
    console.log("Item added to cart!");
  };

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<Home addToCart={addToCart} cartLength={cartLength} />}
          />
          <Route
            path="/cart"
            element={<Cart setCartLength={setCartLength} />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
