import type { ProductCardProps } from "../types/component";
import Counter from "./Counter";
import Button from "./Button";
import { products } from "../data/products"

function ProductCard({ quantity, setQuantity }: ProductCardProps) {
  return (
    <div className="border border-stone-700 w-60 h-80 m-10 rounded-lg flex overflow-hidden flex-col">
      <div className="mb-1 w-full h-40 rounded-b-2xl bg-stone-700 flex justify-center items-center overflow-hidden">
        <img src={products[0].image}/>
      </div>
      <div className="px-3 py-2">
        <div className="flex justify-between mb-1">
          <p className="text-lg font-medium">{products[0].name}</p>
          <p className="text-lg font-medium">${products[0].price}</p>
        </div>
        <p className="text-stone-400 text-sm text-pretty">
          Lorem ipsum dolor sit amet this adipisicing elit. Minus, voluptate!
        </p>
        <Counter quantity={quantity} setQuantity={setQuantity} width="90%" />
        <Button width="100%">Add to cart</Button>
      </div>
    </div>
  );
}

export default ProductCard;
