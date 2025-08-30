import { useEffect } from "react";
import DroneMap from "./DroneMap";
import DronePanel from "./DronePanel/DronePanel";
import NotAllowedDronesCounter from "./NotAllowedDronesCounter";
import { closeSocket, initSocket } from "../../services/socket";

function MapPage() {
  useEffect(() => {
    initSocket();
    return () => closeSocket();
  }, []);
  return (
    <div className="bg-zinc-600 h-full overflow-auto relative">
      <DronePanel />
      <DroneMap />
      <NotAllowedDronesCounter />
    </div>
  );
}

export default MapPage;
