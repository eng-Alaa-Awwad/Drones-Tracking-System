import { Outlet } from "react-router";
import HeaderNavbar from "./HeaderNavbar/HeaderNavbar";
import SideNavbar from "./SideNavbar/SideNavbar";

function Layout() {
  return (
    <div className="h-screen flex flex-col">
      <HeaderNavbar />

      <div className="grid grid-cols-1 grid-rows-[1fr_50px] lg:grid-rows-1 lg:grid-cols-[110px_1fr] flex-1 overflow-hidden">
        <SideNavbar />
        <main className="h-full overflow-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
