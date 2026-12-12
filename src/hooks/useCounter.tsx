import { useState } from "react"

export const useCounter = (quantity: number = 1) =>{
    const [count, setCount] = useState<number>(quantity);

    const increment = ()=>{setCount((prev) => prev + 1)}
    const decrement = ()=>{setCount((prev)=>{if (prev <= 1) return 1
        return prev - 1;
    })}


    return {count, increment, decrement}

}