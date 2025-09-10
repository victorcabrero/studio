
'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/layout/header';
import { drones, flightLogs, pilots } from '@/lib/data';
import { Drone, DroneStatus } from '@/lib/types';
import {
  CheckCircle2,
  Wrench,
  Plane,
  Ban,
  Users,
  ArrowUpRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import { useEffect, useState } from 'react';

const statusIcons: Record<DroneStatus, React.ReactNode> = {
  Operacional: <CheckCircle2 className="text-green-500" />,
  'En Mantenimiento': <Wrench className="text-amber-500" />,
  'En Vuelo': <Plane className="text-blue-500 animate-pulse" />,
  Inactivo: <Ban className="text-slate-500" />,
};

const statusColors: Record<DroneStatus, string> = {
  Operacional: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'En Mantenimiento': 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
  'En Vuelo': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  Inactivo: 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200',
};

const getDronePilot = (drone: Drone) => {
  if (!drone.pilotId) return 'N/A';
  return pilots.find((p) => p.id === drone.pilotId)?.name || 'Desconocido';
};

export default function DashboardPage() {
  // We use state to make the component reactive
  const [dashboardData, setDashboardData] = useState({
    drones: drones,
    flightLogs: flightLogs,
    pilots: pilots,
  });

  useEffect(() => {
    // This effect will re-run if the user navigates, causing a re-fetch of data.
    // This is a simple way to ensure data is fresh on this page.
    setDashboardData({
      drones: drones,
      flightLogs: flightLogs,
      pilots: pilots,
    });
  }, []);

  const operationalDrones = dashboardData.drones.filter((d) => d.status === 'Operacional').length;
  const inFlightDrones = dashboardData.drones.filter((d) => d.status === 'En Vuelo').length;
  const underMaintenanceDrones = dashboardData.drones.filter((d) => d.status === 'En Mantenimiento').length;
  const recentFlights = [...dashboardData.flightLogs].sort((a, b) => new Date(b.flightDate).getTime() - new Date(a.flightDate).getTime()).slice(0, 5);


  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Panel" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <Link href="/drones">
            <Card className="hover:bg-muted/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Drones Totales
                </CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{dashboardData.drones.length}</div>
                <p className="text-xs text-muted-foreground">
                  Tamaño de la flota
                </p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/drones">
            <Card className="hover:bg-muted/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Operacional
                </CardTitle>
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{operationalDrones}</div>
                <p className="text-xs text-muted-foreground">
                  Listos para despliegue
                </p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/flights">
            <Card className="hover:bg-muted/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">En Vuelo</CardTitle>
                <Plane className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{inFlightDrones}</div>
                <p className="text-xs text-muted-foreground">
                  Misiones activas actualmente
                </p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/maintenance">
            <Card className="hover:bg-muted/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  En Mantenimiento
                </CardTitle>
                <Wrench className="h-4 w-4 text-amber-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{underMaintenanceDrones}</div>
                 <p className="text-xs text-muted-foreground">
                  Actualmente en servicio
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>

        <div className="grid gap-4 md:gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Estado de la Flota</CardTitle>
              <CardDescription>
                Un resumen de todos los drones en tu flota.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Modelo</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Ubicación</TableHead>
                    <TableHead>Piloto</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dashboardData.drones.slice(0,5).map((drone) => (
                    <TableRow key={drone.id}>
                      <TableCell>
                        <Link href={`/drones/${drone.id}`} className="font-medium hover:underline">
                          {drone.model}
                        </Link>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={`flex items-center gap-2 ${statusColors[drone.status]}`}
                        >
                          {statusIcons[drone.status]}
                          {drone.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{drone.location}</TableCell>
                      <TableCell>{getDronePilot(drone)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center">
              <div className="grid gap-2">
                <CardTitle>Vuelos Recientes</CardTitle>
                <CardDescription>
                  Últimas operaciones de vuelo registradas.
                </CardDescription>
              </div>
              <Button asChild size="sm" className="ml-auto gap-1">
                <Link href="/flights">
                  Ver Todos
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
               <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Drone</TableHead>
                    <TableHead>Ubicación</TableHead>
                    <TableHead>Hora</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentFlights.map((log) => {
                    const drone = dashboardData.drones.find(d => d.id === log.droneId);
                    return (
                      <TableRow key={log.id}>
                        <TableCell>
                         <Link href={`/drones/${drone?.id}`} className="font-medium hover:underline">
                            {drone?.model || 'Drone Desconocido'}
                          </Link>
                        </TableCell>
                        <TableCell>{log.location}</TableCell>
                        <TableCell>
                          {formatDistanceToNow(new Date(log.flightDate), { addSuffix: true, locale: es })}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
