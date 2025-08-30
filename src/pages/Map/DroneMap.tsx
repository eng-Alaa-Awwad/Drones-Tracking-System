import { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectDrone } from "../../features/drones/dronesSlice";

import LineLayer from "./MapLayers/LineLayer";
import EndPointLayer from "./MapLayers/EndPointLayer";
import MapConfig from "./MapConfig";
import DroneInfoPopUp from "./DroneInfoPopUp";

import type { RootState } from "../../store";
import type { MapMouseEvent } from "mapbox-gl";
import type { MapRef } from "react-map-gl/mapbox";
import type { GeoJsonProperties } from "geojson";

export type HoverInfo = {
  lngLat: [number, number];
  properties: GeoJsonProperties;
};
function DroneMap() {
  const dronesData = useSelector((state: RootState) => state.drones.data);
  const selectedDrone = useSelector((state: RootState) => state.drones.selectedDrone);
  const dispatch = useDispatch();

  const mapRef = useRef<MapRef>(null);
  const [hoverInfo, setHoverInfo] = useState<HoverInfo | null>(null);

  useEffect(() => {
    if (selectedDrone.RegistrationNumber !== "") {
      mapRef.current?.flyTo({
        center: selectedDrone.coordinates,
        zoom: 16,
      });
    }
  }, [selectedDrone]);

  // ===================== handler functions ===================
  // handle over drone
  const onHover = useCallback((event: MapMouseEvent) => {
    const feature = event.features?.[0]; // first feature under mouse
    if (!feature) {
      setHoverInfo(null); // nothing under mouse → clear state
      return;
    }

    setHoverInfo({
      lngLat: event.lngLat.toArray(), // [lng, lat]
      properties: feature.properties, // all properties of that feature
    });
  }, []);
  // handle select drone
  const onClick = useCallback(
    (event: MapMouseEvent) => {
      const feature = event.features?.[0];
      const selectedDrone = feature?.properties?.registration ?? "";
      dispatch(selectDrone(selectedDrone));
    },
    [dispatch]
  );

  return (
    <MapConfig onClick={onClick} onHover={onHover} ref={mapRef}>
      <LineLayer dronesData={dronesData} />
      <EndPointLayer dronesData={dronesData} />
      {hoverInfo && <DroneInfoPopUp info={hoverInfo} />}
    </MapConfig>
  );
}

export default DroneMap;
