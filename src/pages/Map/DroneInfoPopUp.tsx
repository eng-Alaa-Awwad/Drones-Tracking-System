import { Popup } from "react-map-gl/mapbox";
import { getElapsedTime } from "../../utils/helper";
import type { HoverInfo } from "./DroneMap";

function DroneInfoPopUp({ info }: { info: HoverInfo }) {
  return (
    <Popup
      longitude={info.lngLat[0]}
      latitude={info.lngLat[1]}
      closeButton={false}
      closeOnClick={false}
      anchor="bottom"
      className="[&_.mapboxgl-popup-content]:bg-zinc-950!  [&_.mapboxgl-popup-tip]:border-t-zinc-950!
            [&_.mapboxgl-popup-content]:rounded-lg!"
    >
      <div className="text-white px-5 rounded-full">
        <h3 className="text-base mb-2">{info.properties?.Name}</h3>
        <div className="grid grid-cols-2">
          <div>
            <p className="text-xs text-zinc-500">Altitude</p>
            <p className="text-zinc-300">{info.properties?.altitude}m</p>
          </div>
          <div>
            <p className="text-xs text-zinc-500">Flight Time</p>
            <p className="text-zinc-300">{getElapsedTime(info.properties?.startTime)}</p>
          </div>
        </div>
      </div>
    </Popup>
  );
}

export default DroneInfoPopUp;
