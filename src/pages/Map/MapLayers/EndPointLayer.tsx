import { Layer, Source, type LayerProps } from "react-map-gl/mapbox";
import type { FeatureCollection, Feature, Point } from "geojson";
import type { DroneLineStringFeature } from "../../../features/drones/dronesTypes";

// Circle layer (under the icon)
const droneCircleLayer: LayerProps = {
  id: "drone-circle-layer",
  type: "circle",
  paint: {
    "circle-radius": 20,
    "circle-color": ["get", "color"],
    "circle-opacity": 1,
  },
};

// Icon layer (drone icon)
const droneIconLayer: LayerProps = {
  id: "drone-icon-layer",
  type: "symbol",
  layout: {
    "icon-image": "drone-icon",
    "icon-size": 1,
    "icon-allow-overlap": true,
  },
};
const arrowIconLayer: LayerProps = {
  id: "arrow-icon-layer",
  type: "symbol",
  layout: {
    "icon-image": [
      "case",
      ["==", ["get", "color"], "#FF0000"],
      "arrow-icon-red-x",
      ["==", ["get", "color"], "#00FF00"],
      "arrow-icon-green-x",
      "arrow-icon",
    ],
    "icon-size": 1.5,
    "icon-rotate": ["get", "yaw"],
    "icon-rotation-alignment": "map",
    "icon-allow-overlap": true,
    "icon-offset": [5, 0],
  },
};

function EndPointLayer({ dronesData }: { dronesData: Record<string, DroneLineStringFeature> }) {
  // generate Points Data
  const dronesPoints: FeatureCollection<Point> = {
    type: "FeatureCollection",
    features: Object.values(dronesData).map((drone): Feature<Point> => {
      const coords = drone.geometry.coordinates;
      const lastCoord = coords[coords.length - 1]; // safely get last point

      return {
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: lastCoord,
        },
        properties: {
          ...drone.properties, // copy all properties (serial, name, etc.)
        },
      };
    }),
  };
  return (
    <Source id="droneIcons" type="geojson" data={dronesPoints}>
      <Layer {...droneCircleLayer} />
      <Layer {...droneIconLayer} />
      <Layer {...arrowIconLayer} />
    </Source>
  );
}

export default EndPointLayer;
