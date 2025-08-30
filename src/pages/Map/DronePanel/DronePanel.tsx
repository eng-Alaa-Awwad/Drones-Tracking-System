import PanelHeader from "./PanelHeader";
import PanelTabs from "./PanelTabs";
import DroneList from "./DroneList";
import { useSearchParams } from "react-router";
import FlightsHistoryPanel from "./FlightsHistoryList";

function DronePanel() {
  const [searchParams, setSearchParams] = useSearchParams();
  const panel = searchParams.get("panel");
  const openTab = searchParams.get("tab") ?? "drone";
  const isPanelOpen = panel === null || panel === "open";

  const handleTogglePanel = () => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("panel", isPanelOpen ? "closed" : "open");
    setSearchParams(newParams);
  };
  const handleOpenTab = (tab: string) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("tab", tab);
    setSearchParams(newParams);
  };
  return (
    <div
      className={`${isPanelOpen ? "h-[calc(100%-32px)]" : "h-14"} duration-500 rounded-lg w-72 bg-zinc-950 absolute z-50 top-4 left-4 overflow-hidden py-5 text-zinc-200 flex flex-col`}
    >
      <PanelHeader handleToggle={handleTogglePanel} isOpen={isPanelOpen} />
      <PanelTabs openTab={openTab} onSelectTab={handleOpenTab} />
      {openTab === "drone" && <DroneList />}
      {openTab === "flights-history" && <FlightsHistoryPanel />}
    </div>
  );
}

export default DronePanel;
