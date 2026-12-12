import { Minus, Plus } from "lucide-react/icons";

type counterProps = {
  count: number
  increment: () => void
  decrement: () => void
}


function Counter({count, increment, decrement}:counterProps) {

  
  return (
    <div className="mt-5 flex gap-2">
      <button
        onClick={decrement}
        className="px-1 bg-amber-600 rounded cursor-pointer hover:bg-amber-700"
      >
        <Minus size={18} />
      </button>
      <p className="text-center text-lg font-medium bg-stone-700 rounded-md w-30">
        {count}
      </p>
      <button
        onClick={increment}
        className="px-1 bg-amber-600 rounded cursor-pointer hover:bg-amber-700"
      >
        <Plus size={18} />
      </button>
    </div>
  );
}

export default Counter;
