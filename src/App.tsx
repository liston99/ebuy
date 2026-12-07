import Home from "./pages/Home";
import Cart from "./pages/Cart";
import { BrowserRouter, Routes, Route } from "react-router";
import { useState } from "react";
import type { Product } from "./types/Product"

function App() {
  const [products, setProducts] = useState<Product[]>([]);

  const addToCart = (product:Product) => {
   setProducts(prev => [...prev, product]);

  }

  
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart}/>} />
          <Route path="/cart" element={<Cart products={products} />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
