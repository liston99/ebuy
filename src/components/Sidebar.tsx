import { HomeIcon, ShoppingCart } from "lucide-react";
import { Link } from "react-router";

function Sidebar() {
  return (
    <aside className="bg-zinc-900 min-w-60 p-2 rounded-xl flex flex-col gap-1 border border-zinc-800 sticky top-4">
      <Link to="/">
        <div className="py-2 px-5 rounded-xl cursor-pointer hover:bg-zinc-800 text-base flex gap-3 items-center">
          <HomeIcon size={18} />
          <span>Home</span>
        </div>
      </Link>
      <Link to="/cart">
        <div className="py-2 px-5 rounded-xl cursor-pointer hover:bg-zinc-800 text-base flex gap-3 items-center">
          <ShoppingCart size={18} />
          <span>Cart</span>
        </div>
      </Link>
    </aside>
  );
}

export default Sidebar;
