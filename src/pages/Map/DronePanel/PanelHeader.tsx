import CloseIcon from "../../../assets/icons/close.svg?react";

function PanelHeader({ handleToggle, isOpen }: { handleToggle: () => void; isOpen: boolean }) {
  return (
    <div className="px-4 flex items-center justify-between">
      <h2 className="uppercase font-bold">drone flying</h2>
      <div className={`cursor-pointer ${!isOpen ? "rotate-[135deg]" : ""} duration-300`} onClick={handleToggle}>
        <CloseIcon />
      </div>
    </div>
  );
}

export default PanelHeader;
