// ================================ Types For Drone Data Come From BackEnd Over WebSokct ==========================
export interface DronePointProperties {
  serial: string;
  registration: string;
  Name: string;
  altitude: number;
  pilot: string;
  organization: string;
  yaw: number;
}

export interface DronePointGeometry {
  coordinates: [number, number];
  type: "Point";
}

export interface DronePointFeature {
  type: "Feature";
  properties: DronePointProperties;
  geometry: DronePointGeometry;
}

export interface WebSocketData {
  type: "FeatureCollection";
  features: DronePointFeature[];
}

// ================================ Types For Drones Data Stored in State ==========================

export interface DroneLineStringProperties {
  serial: string;
  registration: string;
  Name: string;
  altitude: number;
  pilot: string;
  organization: string;
  yaw: number;
  startTime: number;
  color: "#FF0000" | "#00FF00";
}

export interface DroneLineStringGeometry {
  coordinates: [number, number][];
  type: "LineString";
}

export interface DroneLineStringFeature {
  type: "Feature";
  properties: DroneLineStringProperties;
  geometry: DroneLineStringGeometry;
}

export interface DronesMetaData {
  numberOFAllowedDrones: number;
  numberOFNotAllowedDrones: number;
}

export interface DronesState {
  data: Record<string, DroneLineStringFeature>;
  metaData: DronesMetaData;
  selectedDrone: {
    RegistrationNumber: string;
    coordinates: [number, number] | undefined;
  };
}

// ================================ Types For Drones Card in Side Panel ==========================

export interface DroneCardInfo {
  Name: string;
  serial: string;
  registration: string;
  pilot: string;
  organization: string;
  stateColor: string;
}
