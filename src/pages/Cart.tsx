import { useEffect, useState } from "react";
import type { Product } from "../types/Product";
import CartItem from "../components/CartItem";

function Cart() {
  const [cart, setCart] = useState<Product[]>([]);
  const [isCartEmpty, setIsCartEmpty] = useState<boolean>(true);
  
  useEffect(() => {
    const getCartItems = JSON.parse(localStorage.getItem("CART_ITEM") || "[]");
    setCart(getCartItems);
    if (localStorage.getItem("CART_ITEM") !== null) {
      setIsCartEmpty(false)
    } else {
      setIsCartEmpty(true)
    }
  }, []);

  return (
    <>
      <div className="bg-zinc-800 w-[55%] m-30 rounded flex flex-col gap-2 p-2">
        {isCartEmpty && <div>Cart is Empty, Add items to the cart!</div>}  
        {!isCartEmpty && cart.map((product, index) => (
          <CartItem
            key={index}
            image={product.image ?? "Image"}
            name={product.name}
            price={product.price}
            desc={product.desc}
            quantity={product.quantity}
          />
        ))}
      </div>
    </>
  );
}

export default Cart;
