import { useCounter } from "../hooks/useCounter";
import Counter from "./Counter";
import { formatPrice } from "../utils/formatPrice";

type cartItemProps = {
  image: string;
  name: string;
  price: number;
  desc: string;
  quantity: number;
};

function CartItem({ image, name, price, desc, quantity }: cartItemProps) {
  const { count, increment, decrement } = useCounter(quantity);
  const finalPrice = price * count;

  return (
    <div className="flex flex-col bg-zinc-900 border border-zinc-800 p-2 rounded-xl">
      <div className="flex gap-2">
        <div className="w-[20%] rounded-xl overflow-hidden">
          <img className="w-full h-full object-cover" src={image} alt={name} />
        </div>
                    <div className="w-[60%] px-2 py-2">
          <p className="text-2xl">{name}</p>
          <p className="text-zinc-400 text-sm line-clamp-2">{desc}</p>
          <Counter count={count} increment={increment} decrement={decrement} />
        </div>
        <div className="w-[20%] flex flex-col items-end px-2 py-2">
          <p className="text-2xl">{formatPrice(finalPrice)}</p>
          <p className="text-xl">
            <span className="text-sm mr-1">QTY.</span>
            {count}
          </p>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
