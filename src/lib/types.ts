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

export type PermissionStatus = 'Pendiente' | 'Aprobado' | 'Rechazado' | 'En Revisión';

export type Permission = {
  id: string;
  eventId: string;
  name: string;
  status: PermissionStatus;
  authority: string; // e.g., AESA, Ayuntamiento
  requestDate: string;
  resolutionDate?: string;
};

export type PermissionEvent = {
  id: string;
  name: string;
  description: string;
  date: string;
  location: string;
  status: 'Planificación' | 'En Progreso' | 'Completado' | 'Cancelado';
};

export type PermissionLog = {
    id: string;
    permissionId: string;
    timestamp: string;
    notes: string;
    author: string;
};
