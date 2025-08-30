import type { DroneData } from "../features/drones/dronesSlice";

export function allowedToFly(registrationNumber: string) {
  return registrationNumber[3] === "B";
}

export function numberOfNotAllowedDrones(drones: DroneData[]) {
  return drones.reduce((total, drone) => {
    if (!allowedToFly(drone.properties.registration)) {
      return total + 1;
    } else {
      return total;
    }
  }, 0);
}

export function getElapsedTime(timestamp: number) {
  const now = Date.now();
  let diffInSeconds = Math.floor((now - timestamp) / 1000);

  const hours = Math.floor(diffInSeconds / 3600);
  diffInSeconds %= 3600;

  const minutes = Math.floor(diffInSeconds / 60);
  const seconds = diffInSeconds % 60;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
