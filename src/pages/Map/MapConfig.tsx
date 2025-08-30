import type { ReactNode, RefObject } from "react";
import Map, { type MapMouseEvent, type MapRef } from "react-map-gl/mapbox";
import { useMapImageLoader } from "../../hooks/useMapImageLoader ";

const initialViewState = {
  longitude: 35.93131881204147,
  latitude: 31.94878648036645,
  zoom: 10,
};

interface PropTypes {
  children: ReactNode;
  ref: RefObject<MapRef | null>;
  onHover: (e: MapMouseEvent) => void;
  onClick: (e: MapMouseEvent) => void;
}

function MapConfig({ children, ref, onHover, onClick }: PropTypes) {
  const onLoad = useMapImageLoader();
  return (
    <div className="h-full w-full overflow-hidden">
      <Map
        ref={ref}
        reuseMaps
        mapboxAccessToken={import.meta.env.VITE_MAPBOX_TOKEN}
        initialViewState={initialViewState}
        style={{ width: "100%", height: "100%" }}
        mapStyle="mapbox://styles/mapbox/dark-v11"
        interactiveLayerIds={["drone-icon-layer"]}
        onMouseMove={onHover}
        onClick={onClick}
        onLoad={onLoad}
      >
        {children}
      </Map>
    </div>
  );
}

export default MapConfig;
