import io, { Socket } from "socket.io-client";
import { store } from "../store";
import { addOrUpdateDrone } from "../features/drones/dronesSlice";
import type { WebSocketData } from "../features/drones/dronesTypes";

let socket: typeof Socket | null = null;

export const initSocket = () => {
  if (!socket) {
    socket = io("http://localhost:9013");

    socket.on("message", (data: WebSocketData) => {
      const drone = data.features[0];
      store.dispatch(addOrUpdateDrone(drone));
    });

    socket.on("connect", () => console.log("Socket connected"));
    socket.on("disconnect", () => console.log("Socket disconnected"));
  }
};

export const closeSocket = () => {
  socket?.disconnect();
  socket = null;
};
