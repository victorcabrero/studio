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
import { pilots, flightLogs, drones } from '@/lib/data';
import { Award, Hash, Star, Plane, Calendar } from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

type PilotDetailPageProps = {
  params: {
    id: string;
  };
};

export default function PilotDetailPage({ params }: PilotDetailPageProps) {
  const pilot = pilots.find((p) => p.id === params.id);
  if (!pilot) {
    notFound();
  }

  const pilotFlights = flightLogs.filter((log) => log.pilotId === pilot.id);
  const totalFlights = pilotFlights.length;
  const totalFlightHours = pilotFlights.reduce((acc, log) => acc + log.duration, 0) / 60;


  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title={pilot.name} />
      <main className="flex-1 space-y-4 p-4 md:space-y-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle>Información del Piloto</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
               <div className="flex items-start gap-4">
                 <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                    <Hash className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Número de Licencia</p>
                  <p className="font-mono text-sm">{pilot.licenseNumber}</p>
                </div>
              </div>
              <Separator />
               <div className="flex items-start gap-4">
                 <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                    <Plane className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Vuelos Totales</p>
                  <p className="font-medium">{totalFlights}</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-start gap-4">
                 <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                    <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Horas de Vuelo Totales</p>
                  <p className="font-medium">{totalFlightHours.toFixed(1)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
           <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Certificaciones</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
                {pilot.certifications.map((cert) => (
                    <Badge key={cert} variant="secondary" className="text-base font-medium p-2">
                        <Award className="mr-2 h-4 w-4" />
                        {cert}
                    </Badge>
                ))}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Historial de Vuelos</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Drone</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Ubicación</TableHead>
                  <TableHead>Duración</TableHead>
                  <TableHead>Distancia</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pilotFlights.map((log) => {
                  const drone = drones.find((d) => d.id === log.droneId);
                  return (
                    <TableRow key={log.id}>
                        <TableCell>
                         <Link href={`/drones/${drone?.id}`} className="font-medium hover:underline text-primary">
                            {drone?.model || 'Drone Desconocido'}
                          </Link>
                        </TableCell>
                        <TableCell>
                            {formatDistanceToNow(new Date(log.flightDate), { addSuffix: true, locale: es })}
                        </TableCell>
                        <TableCell>{log.location}</TableCell>
                        <TableCell>{log.duration} min</TableCell>
                        <TableCell>{log.distance} km</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
