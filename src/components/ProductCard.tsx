import Counter from "./Counter";
import Button from "./Button";
import type { Product } from "../types/Product";
import { useCounter } from "../hooks/useCounter";

type productCardProps = {
  id: number;
  image?: string;
  name: string;
  price: number;
  desc: string;
  addToCart: (product: Product) => void;
};

function ProductCard({
  id,
  image,
  name,
  price,
  desc,
  addToCart,
}: productCardProps) {
  const {count } = useCounter();

  return (
    <div className="min-h-[250px] rounded-sm grid sm:grid-cols-12 gap-2">
      <div className="sm:col-span-4 bg-zinc-600 overflow-hidden rounded-sm">
        <img className="h-full w-full object-cover" src={image} alt="" />
      </div>
      <div className="sm:col-span-8 bg-zinc-600 p-2 overflow-wrap">
        <h1 className="font-bold text-3xl">{name}</h1>
        <p className="leading-tight">{desc}</p>
        <p className="text-3xl font-bold">
          {price}{" "}
          <span className="text-xl line-through decoration-red-500 decoration-2">
            $299
          </span>
        </p>
        <div className="flex gap-2">
          <Button width="50%">Buy Now</Button>
          <Button
            width="50%"
            onClick={() => {
              addToCart({ id, image, name, price, desc, quantity: count });
            }}
          >
            Add to cart
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
