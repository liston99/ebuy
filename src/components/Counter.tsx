import { Minus, Plus } from "lucide-react/icons";

type counterProps = {
  quantity: number
  setQuantity:  React.Dispatch<React.SetStateAction<number>>
}


function Counter({quantity, setQuantity}:counterProps) {
  
  return (
    <div className="mt-5 flex gap-2">
      <button
        onClick={() => {
          setQuantity((prev) => {
            if (prev <= 1) return 1;
            return prev - 1;
          });
        }}
        className="px-1 bg-amber-600 rounded cursor-pointer hover:bg-amber-700"
      >
        <Minus size={18} />
      </button>
      <p className="text-center text-lg font-medium bg-stone-700 rounded-md w-full">
        {quantity}
      </p>
      <button
        onClick={() => {
          setQuantity((prev) => prev + 1);
        }}
        className="px-1 bg-amber-600 rounded cursor-pointer hover:bg-amber-700"
      >
        <Plus size={18} />
      </button>
    </div>
  );
}

export default Counter;
