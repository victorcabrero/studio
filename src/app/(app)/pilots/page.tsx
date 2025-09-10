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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { pilots, flightLogs } from '@/lib/data';
import { PlusCircle, Award, Plane, MoreHorizontal } from 'lucide-react';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';

export default function PilotsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Pilotos" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Equipo de Pilotos</CardTitle>
              <CardDescription>
                Gestiona la información, certificaciones y registros de vuelo de tus pilotos.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/pilots/new">
                <PlusCircle className="h-4 w-4" />
                Añadir Piloto
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Nº de Licencia</TableHead>
                  <TableHead>Vuelos Totales</TableHead>
                  <TableHead>Certificaciones</TableHead>
                  <TableHead><span className="sr-only">Acciones</span></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pilots.map((pilot) => {
                  const pilotFlights = flightLogs.filter(
                    (log) => log.pilotId === pilot.id
                  ).length;
                  return (
                    <TableRow key={pilot.id}>
                      <TableCell>
                        <Link
                          href={`/pilots/${pilot.id}`}
                          className="font-medium text-primary hover:underline"
                        >
                          {pilot.name}
                        </Link>
                      </TableCell>
                      <TableCell className="font-mono text-xs">{pilot.licenseNumber}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Plane className="h-4 w-4 text-muted-foreground" />
                          {pilotFlights}
                        </div>
                      </TableCell>
                      <TableCell className="max-w-md">
                        <div className="flex flex-wrap gap-1">
                          {pilot.certifications.map((cert) => (
                            <Badge key={cert} variant="secondary" className="font-normal">
                               <Award className="mr-1 h-3 w-3" />
                               {cert}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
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
                               <Link href={`/pilots/${pilot.id}/edit`}>Editar</Link>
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
