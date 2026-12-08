import type { Product } from "../types/Product";
import CartItem from "../components/CartItem";

type cartProps = {
  products: Product[];
};

function Cart({ products }: cartProps) {
  return (
    <>
    <div className="bg-zinc-800 w-[55%] m-30 rounded flex flex-col gap-2 p-2">
      {products.map((product, index) => (
        <CartItem key={index} image={product.image ?? "Image"} name={product.name} price={product.price} desc={product.desc} quantity={product.quantity} />
      ))}
    </div>
    </>
  );
}

export default Cart;
