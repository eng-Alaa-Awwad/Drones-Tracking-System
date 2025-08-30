import DashboardIcon from "../../../assets/icons/dashboard-svgrepo-com-2.svg?react";
import LocationIcon from "../../../assets/icons/location-svgrepo-com-2.svg?react";
import SideLink from "./SideLink";
function SideNavbar() {
  return (
    <aside className="bg-zinc-950 lg:row-start-1 row-start-2 flex gap-3 lg:block px-5 lg:px-0">
      <SideLink to="/" Icon={<DashboardIcon />}>
        dashboard
      </SideLink>
      <SideLink to="map" Icon={<LocationIcon />}>
        map
      </SideLink>
    </aside>
  );
}

export default SideNavbar;
