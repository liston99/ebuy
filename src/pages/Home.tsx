import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import type { Product } from "../types/Product";

type ProductProps = {
  addToCart: (product: Product) => void;
  cartLength: number;
};

function Home({ addToCart, cartLength }: ProductProps) {
  return (
    <>
      <Header cartLength={cartLength} />
      <div className="grid sm:grid-cols-12 gap-2 m-10">
        <div className="bg-zinc-800 sm:col-span-2 rounded-sm grid gap-2 p-2 self-start">
          <div className="bg-zinc-700 h-[50px] px-5 font-semibold text-lg rounded-sm flex justify-left items-center cursor-pointer">
            <p>Home</p>
          </div>
        </div>
        <div className="bg-zinc-800  sm:col-span-10 rounded-sm p-2 grid gap-2">
          {products.map((item, index) => {
            return (
              <ProductCard
                key={index}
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
