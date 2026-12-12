import { useEffect, useState } from "react";
import type { Product } from "../types/Product";
import CartItem from "../components/CartItem";
import Button from "../components/Button";

type cartProps = {
  setCartLength: React.Dispatch<React.SetStateAction<number>>;
};

function Cart({ setCartLength }: cartProps) {
  const [cart, setCart] = useState<Product[]>([]);
  const [isCartEmpty, setIsCartEmpty] = useState<boolean>(true);

  function handleClear() {
    setCart([]);
    setIsCartEmpty(true);
    localStorage.removeItem("CART_ITEM");
    setCartLength(0);
  }

  useEffect(() => {
    const getCartItems = JSON.parse(localStorage.getItem("CART_ITEM") || "[]");
    setCart(getCartItems);
    if (localStorage.getItem("CART_ITEM") !== null) {
      setIsCartEmpty(false);
    } else {
      setIsCartEmpty(true);
    }
  }, []);

  return (
    <>
      <div className="bg-zinc-800 w-[55%] m-30 rounded flex flex-col gap-2 p-2">
        {!isCartEmpty && (
          <Button width="25%" onClick={handleClear}>
            Empty Cart
          </Button>
        )}
        {isCartEmpty && <div>Cart is Empty, Add items to the cart!</div>}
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
    </>
  );
}

export default Cart;
