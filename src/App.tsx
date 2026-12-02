import Header from "./components/Header";
import ProductCard from "./components/ProductCard"
import { products } from "./data/products";

function App(){

  return(<>
    <Header />
    <div className="w-full flex gap-8 p-10 flex-wrap justify-center items-center">
    {products.map((item, index)=>{
      return <ProductCard key={index} image={item.image} name={item.name} price={item.price} desc={item.desc} />
    })}
    </div>
      
  </>)
}

export default App;