import { useSelector } from "react-redux";
import { motion } from "motion/react";
import DroneCard from "./DroneCard";
import type { RootState } from "../../../store";

function DroneList() {
  const drones = useSelector((state: RootState) => state.drones.data);
  const dronesArray = Object.values(drones);

  return (
    <motion.div className="flex-1  overflow-y-auto overflow-x-clip">
      {dronesArray.map((drone) => (
        <DroneCard
          key={drone.properties.registration}
          Name={drone.properties.Name}
          serial={drone.properties.serial}
          registration={drone.properties.registration}
          pilot={drone.properties.pilot}
          organization={drone.properties.organization}
          stateColor={drone.properties.color}
        />
      ))}
    </motion.div>
  );
}

export default DroneList;
