import { LOGO_PATH } from "../constants";

function Header() {
  return (
    <header className="flex justify-between border-b border-amber-600 py-3 relative">
      <div className="px-15">
        <img width="125" src={LOGO_PATH} alt="EBUY" className="select-none" />
      </div>
    </header>
  );
}

export default Header;
