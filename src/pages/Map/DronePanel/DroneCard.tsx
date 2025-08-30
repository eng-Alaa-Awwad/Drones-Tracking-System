import { motion } from "motion/react";
import { useDispatch, useSelector } from "react-redux";
import { selectDrone } from "../../../features/drones/dronesSlice";
import type { RootState } from "../../../store";
import type { DroneCardInfo } from "../../../features/drones/dronesTypes";

function DroneCard({ Name, serial, registration, pilot, organization, stateColor }: DroneCardInfo) {
  const dispatch = useDispatch();
  const selectedDrone = useSelector((state: RootState) => state.drones.selectedDrone);

  return (
    <motion.div
      initial={{ opacity: 0, x: -300 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.1, type: "spring" }}
      onClick={() => dispatch(selectDrone(registration))}
      className={`px-4 text-sm hover:bg-zinc-800 duration-500 cursor-pointer py-2 grid grid-cols-[108px_108px_25px] grid-rows-[auto_1fr_1fr] gap-2 w-72 ${selectedDrone.RegistrationNumber === registration ? "bg-zinc-800" : ""}`}
    >
      <h4 className="text-white text-base font-semibold col-span-2">{Name}</h4>
      <div className="w-full h-full flex items-center justify-center row-span-3">
        <div className={`w-5 h-5 rounded-full `} style={{ backgroundColor: stateColor }}></div>
      </div>
      <div title={serial} className="flex flex-col gap-0.5">
        <span>serial#</span>
        <span className="truncate">{serial}</span>
      </div>
      <div title={registration} className="flex flex-col gap-0.5">
        <span>registration#</span>
        <span className="truncate">{registration}</span>
      </div>
      <div title={pilot} className="flex flex-col gap-0.5">
        <span>pilot</span>
        <span className="truncate">{pilot}</span>
      </div>
      <div title={organization} className="flex flex-col gap-0.5">
        <span>organization</span>
        <span className="truncate">{organization}</span>
      </div>
    </motion.div>
  );
}

export default DroneCard;
