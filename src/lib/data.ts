/**
 * @file Este archivo actúa como una base de datos simulada para el desarrollo.
 * Contiene datos de ejemplo para drones, pilotos, registros de vuelo, etc.
 * En una aplicación de producción, estos datos se obtendrían de una base de datos real
 * como Firebase Firestore, PostgreSQL, etc.
 */

import { Pilot, Drone, FlightLog, MaintenanceTask, PermissionEvent, Permission, PermissionLog } from './types';

export const pilots: Pilot[] = [
  { id: 'pilot-1', name: 'Víctor Cabrero', licenseNumber: 'PL-AE-98765', certifications: ['Licencia FAA Parte 107', 'Certificación de Inspección de Torres'] },
  { id: 'pilot-2', name: 'Charles Lindbergh', licenseNumber: 'PL-CL-54321', certifications: ['Licencia FAA Parte 107', 'Certificación de Topografía'] },
  { id: 'pilot-3', name: 'Bessie Coleman', licenseNumber: 'PL-BC-13579', certifications: ['Licencia FAA Parte 107', 'Certificación de Cinematografía Aérea'] },
];

export const drones: Drone[] = [
  {
    id: 'drone-1',
    model: 'DJI Mavic 3 Pro',
    serialNumber: 'SN-DJI-M3P-001',
    manufactureDate: '2023-05-15',
    lastMaintenanceDate: '2024-07-10',
    status: 'Operacional',
    location: 'Base GREA',
    pilotId: 'pilot-1',
    imageId: 'drone-1-main',
  },
  {
    id: 'drone-2',
    model: 'Autel EVO II Pro',
    serialNumber: 'SN-AUE-EVO2-002',
    manufactureDate: '2023-08-20',
    lastMaintenanceDate: '2024-06-25',
    status: 'En Mantenimiento',
    location: 'Base GREA',
    imageId: 'drone-2-main',
  },
  {
    id: 'drone-3',
    model: 'Skydio 2+',
    serialNumber: 'SN-SKY-S2P-003',
    manufactureDate: '2023-01-30',
    lastMaintenanceDate: '2024-07-20',
    status: 'En Vuelo',
    location: 'Base GREA',
    pilotId: 'pilot-2',
    imageId: 'drone-3-main',
  },
  {
    id: 'drone-4',
    model: 'Parrot Anafi USA',
    serialNumber: 'SN-PAR-ANAFI-004',
    manufactureDate: '2022-11-05',
    lastMaintenanceDate: '2024-05-18',
    status: 'Operacional',
    location: 'Base GREA',
    pilotId: 'pilot-3',
    imageId: 'drone-4-main',
  },
  {
    id: 'drone-5',
    model: 'DJI Matrice 300 RTK',
    serialNumber: 'SN-DJI-M300-005',
    manufactureDate: '2023-09-01',
    lastMaintenanceDate: '2024-07-22',
    status: 'Inactivo',
    location: 'Base GREA',
    imageId: 'drone-5-main',
  },
  {
    id: 'drone-6',
    model: 'DJI Agras T40',
    serialNumber: 'SN-DJI-AG40-006',
    manufactureDate: '2024-02-10',
    lastMaintenanceDate: '2024-07-01',
    status: 'Operacional',
    location: 'Base GREA',
    imageId: 'drone-6-main',
  }
];

export const flightLogs: FlightLog[] = [
  {
    id: 'fl-1',
    droneId: 'drone-1',
    pilotId: 'pilot-1',
    flightDate: '2024-07-24T10:00:00Z',
    duration: 25,
    distance: 5.2,
    location: 'Puente Golden Gate, SF',
    weather: 'Soleado, viento 10 mph',
  },
  {
    id: 'fl-2',
    droneId: 'drone-3',
    pilotId: 'pilot-2',
    flightDate: '2024-07-24T14:30:00Z',
    duration: 45,
    distance: 12.8,
    location: 'Anfiteatro Red Rocks, CO',
    weather: 'Parcialmente Nublado, viento 5 mph',
  },
  {
    id: 'fl-3',
    droneId: 'drone-4',
    pilotId: 'pilot-3',
    flightDate: '2024-07-23T09:00:00Z',
    duration: 30,
    distance: 7.5,
    location: 'Parque Zilker, Austin, TX',
    weather: 'Despejado, viento 2 mph',
  },
  {
    id: 'fl-4',
    droneId: 'drone-1',
    pilotId: 'pilot-1',
    flightDate: '2024-07-22T17:00:00Z',
    duration: 22,
    distance: 4.1,
    location: 'Isla de Alcatraz, SF',
    weather: 'Nebuloso, viento 15 mph',
  },
    {
    id: 'fl-5',
    droneId: 'drone-6',
    pilotId: 'pilot-1',
    flightDate: '2024-07-21T08:00:00Z',
    duration: 120,
    distance: 35.6,
    location: 'Bakersfield, CA',
    weather: 'Soleado, viento 8 mph',
  },
];

export const maintenanceTasks: MaintenanceTask[] = [
  {
    id: 'mt-1',
    droneId: 'drone-2',
    task: 'Reemplazo de aspas de rotor y revisión de motor.',
    scheduledDate: '2024-06-25',
    completedDate: '2024-06-26',
    status: 'Completado',
  },
  {
    id: 'mt-2',
    droneId: 'drone-5',
    task: 'Actualización de firmware y calibración de sensores.',
    scheduledDate: '2024-07-22',
    completedDate: '2024-07-22',
    status: 'Completado',
  },
  {
    id: 'mt-3',
    droneId: 'drone-3',
    task: 'Revisión y reemplazo de batería.',
    scheduledDate: '2024-08-01',
    status: 'Programado',
  },
  {
    id: 'mt-4',
    droneId: 'drone-1',
    task: 'Inspección general trimestral.',
    scheduledDate: '2024-08-05',
    status: 'Programado',
  },
    {
    id: 'mt-5',
    droneId: 'drone-2',
    task: 'Limpieza de gimbal y cámara.',
    scheduledDate: '2024-07-20',
    status: 'En Progreso',
  },
];


export const permissionEvents: PermissionEvent[] = [
  {
    id: 'event-1',
    name: 'Operación Fotogramétrica en Centro Histórico',
    description: 'Vuelo para levantamiento 3D del ayuntamiento y la catedral para el plan de urbanismo.',
    date: '2024-09-15',
    location: 'Plaza Mayor, Ciudad Capital',
    status: 'Planificación'
  },
  {
    id: 'event-2',
    name: 'Inspección de Línea Eléctrica de Alta Tensión',
    description: 'Revisión de 50km de línea eléctrica entre Subestación Norte y Subestación Sur.',
    date: '2024-08-20',
    location: 'Zona Rural, Provincia Norte',
    status: 'Completado'
  }
];

export const permissions: Permission[] = [
  {
    id: 'perm-1',
    eventId: 'event-1',
    name: 'Permiso de Vuelo en Espacio Aéreo Controlado (CTR)',
    authority: 'AESA',
    status: 'Aprobado',
    requestDate: '2024-07-10',
    resolutionDate: '2024-07-25'
  },
  {
    id: 'perm-2',
    eventId: 'event-1',
    name: 'Autorización de Operaciones en Entorno Urbano',
    authority: 'Ayuntamiento de Ciudad Capital',
    status: 'En Revisión',
    requestDate: '2024-07-12',
  },
  {
    id: 'perm-3',
    eventId: 'event-1',
    name: 'Coordinación con Policía Local',
    authority: 'Policía Local',
    status: 'Pendiente',
    requestDate: '2024-08-01',
  },
  {
    id: 'perm-4',
    eventId: 'event-2',
    name: 'Permiso de Vuelo BVLOS',
    authority: 'AESA',
    status: 'Aprobado',
    requestDate: '2024-07-01',
    resolutionDate: '2024-07-15'
  }
];

export const permissionLogs: PermissionLog[] = [
    {
        id: 'log-1',
        permissionId: 'perm-1',
        timestamp: '2024-07-25T11:00:00Z',
        notes: 'Permiso aprobado con la condición de mantener una altura máxima de 100m AGL.',
        author: 'Ana García (AESA)'
    },
    {
        id: 'log-2',
        permissionId: 'perm-2',
        timestamp: '2024-07-28T09:30:00Z',
        notes: 'Se solicita plan de vuelo detallado y análisis de riesgos específico para la zona.',
        author: 'Carlos Ruiz (Ayuntamiento)'
    }
];
