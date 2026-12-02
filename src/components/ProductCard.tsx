import Counter from "./Counter";
import Button from "./Button";

type productCardProps = {
  image?: string
  name: string
  price: number
  desc: string
}

function ProductCard({image,name, price, desc}:productCardProps) {
  return (
    <div className="border border-stone-700 w-50 max-h-70 rounded-lg flex overflow-hidden flex-col">
      <div className="mb-1 w-full h-40 rounded-b-2xl bg-stone-700 flex justify-center items-center overflow-hidden">
        <img src={image} />
      </div>
      <div className="px-3 py-2">
        <div className="flex justify-between mb-1">
          <p className="text-md font-medium line-clamp-1">{name}</p>
          <p className="text-md font-medium">${price}</p>
        </div>
        <p className="text-stone-400 text-sm text-pretty line-clamp-1">
          {desc}
        </p>
        <Counter />
        <Button width="100%">Add to cart</Button>
      </div>
    </div>
  );
}

export default ProductCard;
