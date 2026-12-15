import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import type { Product } from "../types/Product";
import Sidebar from "../components/Sidebar";

type ProductProps = {
  addToCart: (product: Product) => void;
  cartLength: number;
};

function Home({ addToCart, cartLength }: ProductProps) {
  return (
    <>
      <Header cartLength={cartLength} />
      <div className="p-2 m-10 flex gap-2 items-start">
        <Sidebar />
        <div className="flex-1 grid grid-cols-1 gap-4">
          {products.map((item, index) => {
            return (
              <ProductCard
                key={item.id}
                id={item.id}
                image={item.image}
                name={item.name}
                price={item.price}
                desc={item.desc}
                addToCart={addToCart}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Home;
