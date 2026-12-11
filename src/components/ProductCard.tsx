import Counter from "./Counter";
import Button from "./Button";
import { useState } from "react";
import type { Product } from "../types/Product";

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
  const [quantity, setQuantity] = useState<number>(1);

  const productQuantity = (action: "increase" | "decrease") => {
    if (action === "decrease") {
      setQuantity((prev) => {
        if (prev <= 1) return 1;
        return prev - 1;
      });
    } else {
      setQuantity((prev) => prev + 1);
    }
  };

  return (
    <div className="border border-stone-700 w-50 max-h-70 rounded-lg flex overflow-hidden flex-col">
      <div className="mb-1 w-full h-40 rounded-b-2xl bg-stone-700 flex justify-center items-center overflow-hidden">
        <img className="w-full h-full object-cover" src={image} />
      </div>
      <div className="px-3 py-2">
        <div className="flex justify-between mb-1">
          <p className="text-md font-medium line-clamp-1">{name}</p>
          <p className="text-md font-medium">${price}</p>
        </div>
        <p className="text-stone-400 text-sm text-pretty line-clamp-1">
          {desc}
        </p>
        <Counter productQuantity={productQuantity} quantity={quantity} />
        <Button
          width="100%"
          onClick={() => {
            addToCart({ id, image, name, price, desc, quantity });
          }}
        >
          Add to cart
        </Button>
      </div>
    </div>
  );
}

export default ProductCard;
