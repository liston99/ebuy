import { Minus, Plus } from "lucide-react/icons";

type counterProps = {
  productQuantity: (action: "increase" | "decrease") => void;
  quantity: number
}


function Counter({productQuantity, quantity}:counterProps) {
  
  return (
    <div className="mt-5 flex gap-2">
      <button
        onClick={() => {productQuantity("decrease")}}
        className="px-1 bg-amber-600 rounded cursor-pointer hover:bg-amber-700"
      >
        <Minus size={18} />
      </button>
      <p className="text-center text-lg font-medium bg-stone-700 rounded-md w-full">
        {quantity}
      </p>
      <button
        onClick={() => {productQuantity("increase")}}
        className="px-1 bg-amber-600 rounded cursor-pointer hover:bg-amber-700"
      >
        <Plus size={18} />
      </button>
    </div>
  );
}

export default Counter;
