import {ShoppingCart} from 'lucide-react/icons';

function Header() {

  return (
    <header className="flex justify-between border-b border-amber-600 px-8 py-6">
      <div className="">
        <h1 className="text-2xl">EBUY</h1>
      </div>
      <nav className="flex text-lg gap-10">
        <a href="#Cart"><ShoppingCart color="white" size={28} /></a>
      </nav>
    </header>
  );
}

export default Header;
