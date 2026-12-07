import {ShoppingCart} from 'lucide-react/icons';
import { Link } from 'react-router';

function Header() {

  return (
    <header className="flex justify-between border-b border-amber-600 py-3 relative">
      <div className="px-15">
        <h1 className="text-2xl">EBUY</h1>
      </div>
      <nav className="flex text-lg absolute bottom-4 right-15">
        <Link to="/cart">
        <ShoppingCart color="white" size={20} />
        </Link>
      </nav>
    </header>
  );
}

export default Header;
