import Header from "./components/Header";
import ProductCard from "./components/ProductCard"
import { useState } from "react";

function App(){
  const [quantity , setQuantity] = useState<number>(1);

  return(<>
    <Header />
    <ProductCard quantity={quantity} setQuantity={setQuantity}/>
  </>)
}

export default App;