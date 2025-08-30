import { NavLink } from "react-router";

type Props = {
  Icon: React.ReactNode;
  children: React.ReactNode;
  to: string;
};

function SideLink({ children, Icon, to }: Props) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => {
        return `flex flex-col items-center justify-center gap-2 uppercase ${isActive ? "bg-zinc-800 text-white" : "text-zinc-400"} p-2 lg:p-5  hover:text-white transition-colors duration-300 cursor-pointer`;
      }}
    >
      {Icon}
      <span className="hidden lg:block">{children}</span>
    </NavLink>
  );
}

export default SideLink;
