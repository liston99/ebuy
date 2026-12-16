import Button from "./Button";
import type { Product } from "../types/Product";
import { useCounter } from "../hooks/useCounter";
import { Star } from "lucide-react";
import { formatPrice } from "../utils/formatPrice";

type productCardProps = {
  id: number;
  image?: string;
  name: string;
  price: number;
  discountPrice: number;
  desc: string;
  rating: number
  reviews: number
  addToCart: (product: Product) => void;
};

function ProductCard({
  id,
  image,
  name,
  price,
  discountPrice,
  desc,
  rating,
  reviews,
  addToCart,
}: productCardProps) {
  const { count } = useCounter();

  return (
      <div className="flex gap-2 bg-zinc-900 border border-zinc-800 p-2 rounded-xl">
        <div className="min-w-0 rounded-xl overflow-hidden">
          <img
            className="w-60 h-full object-cover"
            src={image}
            alt={name}
          />
        </div>
        <div className="min-w-0 flex-2 px-2 py-2">
          <h1 className="text-2xl">{name}</h1>
          <p className="text-sm text-zinc-400 mb-1">{desc}</p>
          <p className="text-sm text-zinc-500 flex items-center gap-1">
            <Star size={16} fill="currentColor" className="text-yellow-400" />{" "}
            <span>{rating} stars ({reviews})</span>
          </p>
          <p className="text-2xl flex items-baseline gap-2 leading-loose">
            {formatPrice(discountPrice)}
            <span className="text-lg line-through decoration-1 decoration-red-500">
              {formatPrice(price)}
            </span>
          </p>
          <div className="flex gap-2 items-baseline mt-3">
            <Button>Buy Now</Button>
            <Button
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
