import { useSelector } from "react-redux";
import type { RootState } from "../../store";

function NotAllowedDronesCounter() {
  const dronesMetaData = useSelector((state: RootState) => state.drones.metaData);

  return (
    <div className="w-fit h-10 bg-zinc-100 absolute bottom-4 right-4 rounded-lg flex items-center justify-between px-2 gap-2.5 shadow-xl">
      <div className="bg-zinc-900 w-8 h-8 rounded-full text-white flex items-center justify-center ">
        {dronesMetaData.numberOFNotAllowedDrones}
      </div>
      <div className="text-zinc-800">Drone Flying</div>
    </div>
  );
}

export default NotAllowedDronesCounter;
