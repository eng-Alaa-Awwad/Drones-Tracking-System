import CaptureIcon from "../../../assets/icons/capture-svgrepo-com.svg?react";
import LanguageIcon from "../../../assets/icons/language-svgrepo-com.svg?react";
import BellIcon from "../../../assets/icons/bell.svg?react";
function NavbarActions() {
  return (
    <div className="flex items-center justify-between gap-3.5">
      <CaptureIcon />
      <LanguageIcon />
      <BellIcon />
    </div>
  );
}

export default NavbarActions;
