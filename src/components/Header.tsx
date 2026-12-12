import { ShoppingCart } from "lucide-react/icons";
import { Link } from "react-router";

type headerProps = {
  cartLength: number;
};

function Header({ cartLength }: headerProps) {
  return (
    <header className="flex justify-between border-b border-amber-600 py-3 relative">
      <div className="px-15">
        <h1 className="text-2xl">EBUY</h1>
      </div>
      <nav className="flex text-lg absolute bottom-4 right-15">
        <div className="bg-red-600 h-4 min-w-4 px-1 rounded-full flex items-center justify-center absolute -right-3 -top-2">
          <p className="text-[12px] text-white">
            {cartLength > 10 ? "10+" : cartLength}
          </p>
        </div>
        <Link to="/cart">
          <ShoppingCart color="white" size={20} />
        </Link>
      </nav>
    </header>
  );
}

export default Header;
