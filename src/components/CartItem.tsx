import { useCounter } from "../hooks/useCounter";
import Counter from "./Counter";


type cartItemProps = {
    image: string
    name:string 
    price: number
    desc: string
    quantity: number
}

function CartItem({image, name, price, desc, quantity}:cartItemProps){
    const {count, increment, decrement} = useCounter(quantity)
    const formatPrice = new Intl.NumberFormat('en-US',{
        style: 'currency',
        currency: 'USD'
    })
    const finalPrice = price * count;

    return(
        <div className="flex flex-col bg-zinc-900 rounded p-4">
        <div className="flex gap-2">
            <div className="w-[20%] h-[10%] bg-zinc-500 rounded overflow-hidden">
                <img src={image} alt={name} />
            </div>
            <div className="w-[60%]">
                <p className="text-2xl">{name}</p>
                <p className="text-zinc-400 text-sm line-clamp-2">{desc}</p>
            <Counter count={count} increment={increment} decrement={decrement} />
            </div>
            <div className="w-[20%] flex flex-col items-end">
                <p className="text-2xl">{formatPrice.format(finalPrice)}</p>
                <p className="text-xl"><span className="text-sm mr-1">QTY.</span>{count}</p>
            </div>
        </div>
        </div>
    );
}

export default CartItem;