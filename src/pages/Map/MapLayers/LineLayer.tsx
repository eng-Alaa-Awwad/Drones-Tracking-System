import { Layer, Source, type LayerProps } from "react-map-gl/mapbox";

import type { FeatureCollection } from "geojson";
import type { DroneLineStringFeature } from "../../../features/drones/dronesTypes";

const lineLayerStyle: LayerProps = {
  id: "drone-paths-layer",
  type: "line",
  paint: {
    "line-width": 4,
    "line-color": ["get", "color"],
  },
};
function LineLayer({ dronesData }: { dronesData: Record<string, DroneLineStringFeature> }) {
  const dronesGeoJson: FeatureCollection = {
    type: "FeatureCollection",
    features: Object.values(dronesData),
  };
  return (
    <Source id="dronePaths" type="geojson" data={dronesGeoJson}>
      <Layer {...lineLayerStyle} />
    </Source>
  );
}

export default LineLayer;
