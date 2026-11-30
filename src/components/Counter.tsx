import { Minus, Plus } from "lucide-react/icons";
import type { CounterProps } from "../types/component";

function Counter({ quantity, setQuantity, width }: CounterProps) {
  return (
      <div className="mt-5 flex gap-2">
        <button onClick={()=> setQuantity((prev)=> prev <= 1 ? 1 : prev - 1)} className="px-1 bg-stone-400 rounded cursor-pointer">
          <Minus size={18} />
        </button>
        <p style={{width: width}} className="text-center text-lg font-medium bg-stone-700 rounded-md">{quantity}</p>
        <button onClick={()=>setQuantity(quantity + 1)} className="px-1 bg-stone-400 rounded cursor-pointer">
          <Plus size={18} />
        </button>
      </div>
  );
}

export default Counter;
