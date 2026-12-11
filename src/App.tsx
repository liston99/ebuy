import Home from "./pages/Home";
import Cart from "./pages/Cart";
import { BrowserRouter, Routes, Route } from "react-router";
import type { Product } from "./types/Product";

function App() {

  const addToCart = (product: Product) => {
    const cart: Product[] = JSON.parse(
      localStorage.getItem("CART_ITEM") || "[]",
    );

    const itemExist = cart.find((item)=>item.id === product.id)

    if(!itemExist){
      cart.push(product);
    }else{
      itemExist.quantity += product.quantity;
    }

    console.log(cart);

    localStorage.setItem("CART_ITEM", JSON.stringify(cart));
    console.log("Item added to cart!");
  };

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
