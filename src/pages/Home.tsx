import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import type { Product } from "../types/Product";
import Sidebar from "../components/Sidebar";

type ProductProps = {
  addToCart: (product: Product) => void;
};

function Home({ addToCart }: ProductProps) {
  return (
    <div className="grid grid-cols-1 gap-4">
      {products.map((item) => {
        return (
          <ProductCard
            key={item.id}
            id={item.id}
            image={item.image}
            name={item.name}
            price={item.price}
            discountPrice={item.discountPrice}
            desc={item.desc}
            rating={item.rating}
            reviews={item.reviews}
            addToCart={addToCart}
          />
        );
      })}
    </div>
  );
}

export default Home;
