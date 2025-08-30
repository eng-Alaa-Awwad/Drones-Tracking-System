import { useCallback } from "react";
import type { MapEvent } from "react-map-gl/maplibre";

const imagesToLoad = [
  { name: "drone-icon", url: "/icons/drone-icon.png" },
  { name: "arrow-icon", url: "/icons/arrow-icon.png" },
  { name: "arrow-icon-green-x", url: "/icons/arrow-icon-green-x.png" },
  { name: "arrow-icon-red-x", url: "/icons/arrow-icon-red-x.png" },
];

export const useMapImageLoader = () => {
  return useCallback((event: MapEvent) => {
    const map = event.target;

    imagesToLoad.forEach(({ name, url }) => {
      if (!map.hasImage(name)) {
        map.loadImage(
          url,
          (error: Error | null, image: HTMLImageElement | ImageBitmap | ImageData | null | undefined) => {
            if (error) {
              console.error(`Failed to load ${url}`, error);
              return;
            }
            if (image && !map.hasImage(name)) {
              map.addImage(name, image);
            }
          }
        );
      }
    });
  }, []);
};
