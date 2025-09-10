import Link from 'next/link';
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
import { Button } from '@/components/ui/button';
import { drones, flightLogs, pilots } from '@/lib/data';
import { PlusCircle, Plane, Gauge, Clock, Cloud, MapPin, MoreHorizontal } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export default function FlightsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Registro de Vuelos" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Todos los Vuelos</CardTitle>
              <CardDescription>
                Un registro completo de todas las operaciones de vuelo.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/flights/new">
                <PlusCircle className="h-4 w-4" />
                Registrar Vuelo
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    <div className="flex items-center gap-2"><Plane className="h-4 w-4" />Drone</div>
                  </TableHead>
                  <TableHead>Piloto</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead><div className="flex items-center gap-2"><MapPin className="h-4 w-4" />Ubicación</div></TableHead>
                  <TableHead><div className="flex items-center gap-2"><Clock className="h-4 w-4" />Duración</div></TableHead>
                  <TableHead><div className="flex items-center gap-2"><Gauge className="h-4 w-4" />Distancia</div></TableHead>
                  <TableHead><div className="flex items-center gap-2"><Cloud className="h-4 w-4" />Clima</div></TableHead>
                  <TableHead><span className="sr-only">Acciones</span></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {flightLogs.map((log) => {
                  const drone = drones.find((d) => d.id === log.droneId);
                  const pilot = pilots.find((p) => p.id === log.pilotId);
                  return (
                    <TableRow key={log.id}>
                      <TableCell>
                        <Link
                          href={`/drones/${drone?.id}`}
                          className="font-medium text-primary hover:underline"
                        >
                          {drone?.model || 'Drone Desconocido'}
                        </Link>
                      </TableCell>
                      <TableCell>{pilot?.name || 'Piloto Desconocido'}</TableCell>
                      <TableCell>
                        {format(new Date(log.flightDate), 'PPP p', { locale: es })}
                      </TableCell>
                      <TableCell>{log.location}</TableCell>
                      <TableCell>{log.duration} mins</TableCell>
                      <TableCell>{log.distance} km</TableCell>
                      <TableCell>{log.weather}</TableCell>
                      <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Alternar menú</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                             <Link href={`/flights/${log.id}/edit`}>Editar</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>Eliminar</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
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
