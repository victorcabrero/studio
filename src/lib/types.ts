export type DroneStatus = 'Operacional' | 'En Mantenimiento' | 'En Vuelo' | 'Inactivo';

export type Drone = {
  id: string;
  model: string;
  serialNumber: string;
  manufactureDate: string;
  lastMaintenanceDate: string;
  status: DroneStatus;
  location: string;
  pilotId?: string;
  imageId: string;
};

export type Pilot = {
  id: string;
  name: string;
  licenseNumber: string;
  certifications: string[];
};

export type FlightLog = {
  id: string;
  droneId: string;
  pilotId: string;
  flightDate: string;
  duration: number; // in minutes
  distance: number; // in kilometers
  location: string;
  weather: string;
};

export type MaintenanceTask = {
  id: string;
  droneId: string;
  task: string;
  scheduledDate: string;
  completedDate?: string;
  status: 'Programado' | 'En Progreso' | 'Completado' | 'Atrasado';
};
