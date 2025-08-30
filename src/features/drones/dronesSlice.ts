import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { allowedToFly } from "../../utils/helper";
import type { DronePointFeature, DronesState } from "./dronesTypes";

const initialState: DronesState = {
  data: {},
  metaData: {
    numberOFAllowedDrones: 0,
    numberOFNotAllowedDrones: 0,
  },
  selectedDrone: {
    RegistrationNumber: "",
    coordinates: undefined,
  },
};

const dronesSlice = createSlice({
  name: "drones",
  initialState,
  reducers: {
    addOrUpdateDrone: (state, action: PayloadAction<DronePointFeature>) => {
      const dronePointFeature = action.payload;
      const registration = dronePointFeature.properties.registration;

      // Add OR Update Drone Informations
      if (!state.data[registration]) {
        // Case(1) => New drone

        // step-1: Create New Recored in State
        state.data[registration] = {
          type: "Feature",
          properties: {
            ...dronePointFeature.properties,
            startTime: Date.now(),
            color: allowedToFly(dronePointFeature.properties.registration) ? "#00FF00" : "#FF0000",
          },
          geometry: {
            type: "LineString",
            coordinates: [dronePointFeature.geometry.coordinates],
          },
        };

        // Step-2 update meta data
        if (allowedToFly(registration)) {
          state.metaData.numberOFAllowedDrones++;
        } else {
          state.metaData.numberOFNotAllowedDrones++;
        }
      } else {
        // Case(2) => Existing → update path
        state.data[registration].geometry.coordinates.push(dronePointFeature.geometry.coordinates);
        state.data[registration].properties.yaw = dronePointFeature.properties.yaw;
      }

      // Update Coordinates For Selected Drone (To Move Map With Drone Move)
      if (state.selectedDrone.RegistrationNumber !== "") {
        state.selectedDrone.coordinates =
          state.data[state.selectedDrone.RegistrationNumber].geometry.coordinates.at(-1);
      }
    },

    selectDrone: (state, action: PayloadAction<string>) => {
      state.selectedDrone.RegistrationNumber = action.payload;
      if (action.payload !== "") {
        state.selectedDrone.coordinates = state.data[action.payload].geometry.coordinates.at(-1);
      } else {
        state.selectedDrone.coordinates = undefined;
      }
    },
  },
});

export const { addOrUpdateDrone, selectDrone } = dronesSlice.actions;
export default dronesSlice.reducer;
