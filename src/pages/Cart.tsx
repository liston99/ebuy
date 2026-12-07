import type { Product } from "../types/Product";

type cartProps = {
  products: Product[];
};

function Cart({ products }: cartProps) {
  return (
    <>
      {products.map((product, index) => (
        <div>
            <h2 key={index}>{product.name}</h2>
            <p>{product.price}</p>
            <p>{product.quantity}</p>
        </div>
      ))}
    </>
  );
}

export default Cart;
