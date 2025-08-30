import SagerIcon from "../../../assets/icons/sager-logo.svg?react";
import NavbarActions from "./NavbarActions";
import NavbarUser from "./NavbarUser";

function Navbar() {
  return (
    <nav className="w-full h-16 bg-zinc-950 text-white flex items-center justify-between p-5">
      <SagerIcon width="120" />
      <div className="flex items-center justify-between gap-1.5">
        <NavbarActions />
        <NavbarUser />
      </div>
    </nav>
  );
}

export default Navbar;
