import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import type { Product } from "../types/Product";

type ProductProps = {
  addToCart: (product: Product) => void;
};

function Home({ addToCart }: ProductProps) {
  return (
    <>
      <Header />
      <div className="w-full flex gap-8 p-10 flex-wrap justify-center items-center">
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
    </>
  );
}

export default Home;
