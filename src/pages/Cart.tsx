import { useEffect, useState } from "react";
import type { Product } from "../types/Product";
import CartItem from "../components/CartItem";
import Button from "../components/Button";
import { getCart, clearCart } from "../utils/cartStorage";

type cartProps = {
  setCartLength: React.Dispatch<React.SetStateAction<number>>;
};

const orderSummary = [
  { label: "Subtotal" },
  { label: "Discount" },
  { label: "Shipping" },
  { label: "Tax" },
  { label: "Total" },
];

function Cart({ setCartLength }: cartProps) {
  const [cart, setCart] = useState<Product[]>([]);
  const [isCartEmpty, setIsCartEmpty] = useState<boolean>(true);

  function handleClear() {
    setCart([]);
    setIsCartEmpty(true);
    clearCart();
    setCartLength(0);
  }

  useEffect(() => {
    const getCartItems = getCart();
    setCart(getCartItems);
    if (getCartItems.length > 0) {
      setIsCartEmpty(false);
    } else {
      setIsCartEmpty(true);
    }
  }, []);

  return (
    <>
      <div className="grid grid-cols-[2fr_1fr] gap-2">
        <div className="flex-1 flex flex-col gap-4">
          {!isCartEmpty && <Button onClick={handleClear}>Empty Cart</Button>}
          {isCartEmpty && (
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl text-zinc-400">
              Cart is Empty, Add items to the cart!
            </div>
          )}
          {!isCartEmpty &&
            cart.map((product, index) => (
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
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl text-zinc-400 self-start sticky top-4">
          <h1 className="text-white text-xl mb-3">Order Summary</h1>
          {orderSummary.map((item) => (
            <div className="flex justify-between text-lg leading-loose">
              <span>{item.label}</span>
              <span>$300</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Cart;
