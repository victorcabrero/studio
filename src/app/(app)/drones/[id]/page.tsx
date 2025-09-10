import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/header';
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
import { Separator } from '@/components/ui/separator';
import { drones, flightLogs, maintenanceTasks, pilots } from '@/lib/data';
import { Drone, DroneStatus } from '@/lib/types';
import {
  CheckCircle2,
  Wrench,
  Plane,
  Ban,
  Calendar,
  Hash,
  MapPin,
  Clock,
  Gauge,
  Cloud,
  User,
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { format, formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

type DroneDetailPageProps = {
  params: {
    id: string;
  };
};

const statusIcons: Record<DroneStatus, React.ReactNode> = {
  Operacional: <CheckCircle2 className="h-5 w-5 text-green-500" />,
  'En Mantenimiento': <Wrench className="h-5 w-5 text-amber-500" />,
  'En Vuelo': <Plane className="h-5 w-5 text-blue-500 animate-pulse" />,
  Inactivo: <Ban className="h-5 w-5 text-slate-500" />,
};

const statusColors: Record<DroneStatus, string> = {
  Operacional: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'En Mantenimiento': 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
  'En Vuelo': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  Inactivo: 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200',
};

const getDronePilot = (drone: Drone) => {
  if (!drone.pilotId) return { name: 'N/A' };
  return pilots.find((p) => p.id === drone.pilotId) || { name: 'Desconocido' };
};

export default function DroneDetailPage({ params }: DroneDetailPageProps) {
  const drone = drones.find((d) => d.id === params.id);
  if (!drone) {
    notFound();
  }

  const droneImage = PlaceHolderImages.find((img) => img.id === drone.imageId);
  const dronePilot = getDronePilot(drone);
  const droneFlights = flightLogs.filter((log) => log.droneId === drone.id);
  const droneMaintenance = maintenanceTasks.filter(
    (task) => task.droneId === drone.id
  );

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title={drone.model} />
      <main className="flex-1 space-y-4 p-4 md:space-y-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardContent className="p-4">
              {droneImage && (
                <div className="aspect-video overflow-hidden rounded-lg">
                  <Image
                    src={droneImage.imageUrl}
                    alt={droneImage.description}
                    width={1200}
                    height={800}
                    className="h-full w-full object-cover"
                    data-ai-hint={droneImage.imageHint}
                  />
                </div>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Especificaciones</CardTitle>
              <CardDescription>Detalles clave sobre {drone.model}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="flex items-start gap-4">
                <div className={`mt-1 flex h-8 w-8 items-center justify-center rounded-lg ${statusColors[drone.status]}`}>
                  {statusIcons[drone.status]}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Estado</p>
                  <p className="font-medium">{drone.status}</p>
                </div>
              </div>
              <Separator />
               <div className="flex items-start gap-4">
                <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Piloto Actual</p>
                  <p className="font-medium">{dronePilot.name}</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-start gap-4">
                 <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                    <Hash className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Número de Serie</p>
                  <p className="font-mono text-sm">{drone.serialNumber}</p>
                </div>
              </div>
               <Separator />
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                    <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Último Mantenimiento</p>
                  <p className="font-medium">
                    {format(new Date(drone.lastMaintenanceDate), 'PPP', { locale: es })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Historial de Vuelos</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Piloto</TableHead>
                    <TableHead>Ubicación</TableHead>
                    <TableHead>Duración</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {droneFlights.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell>
                        {formatDistanceToNow(new Date(log.flightDate), { addSuffix: true, locale: es })}
                      </TableCell>
                       <TableCell>{pilots.find(p => p.id === log.pilotId)?.name}</TableCell>
                      <TableCell>{log.location}</TableCell>
                      <TableCell>{log.duration} min</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Registro de Mantenimiento</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Tarea</TableHead>
                    <TableHead>Estado</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {droneMaintenance.map((task) => (
                    <TableRow key={task.id}>
                      <TableCell>
                        {format(new Date(task.scheduledDate), 'PPP', { locale: es })}
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate">{task.task}</TableCell>
                      <TableCell>
                        <Badge variant={task.status === 'Completado' ? 'default' : 'secondary'}>{task.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
