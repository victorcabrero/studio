'use client';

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
import { permissionEvents, permissions } from '@/lib/data';
import { PermissionEvent } from '@/lib/types';
import { PlusCircle, Calendar, MapPin, CheckCircle, AlertTriangle, Clock, Hourglass, MoreHorizontal } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const statusBadgeVariant: Record<PermissionEvent['status'], 'default' | 'secondary' | 'destructive' | 'outline'> = {
    'Planificación': 'secondary',
    'En Progreso': 'outline',
    'Completado': 'default',
    'Cancelado': 'destructive'
};

const getPermissionStats = (eventId: string) => {
    const eventPermissions = permissions.filter(p => p.eventId === eventId);
    const total = eventPermissions.length;
    const approved = eventPermissions.filter(p => p.status === 'Aprobado').length;
    const pending = eventPermissions.filter(p => p.status === 'Pendiente' || p.status === 'En Revisión').length;
    return { total, approved, pending };
};

export default function PermissionManagementPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Gestión de Permisos" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Eventos Registrados</CardTitle>
              <CardDescription>
                Gestiona eventos que requieren permisos especiales para operar.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/permission-management/new">
                <PlusCircle className="h-4 w-4" />
                Registrar Evento
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Evento</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Ubicación</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Permisos</TableHead>
                  <TableHead><span className="sr-only">Acciones</span></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {permissionEvents.map((event) => {
                  const stats = getPermissionStats(event.id);
                  return (
                    <TableRow key={event.id}>
                      <TableCell>
                        <Link
                          href={`/permission-management/${event.id}`}
                          className="font-medium text-primary hover:underline"
                        >
                          {event.name}
                        </Link>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                           <Calendar className="h-4 w-4 text-muted-foreground" />
                           {format(new Date(event.date), 'd MMM, yyyy', { locale: es })}
                        </div>
                      </TableCell>
                      <TableCell>
                         <div className="flex items-center gap-2">
                           <MapPin className="h-4 w-4 text-muted-foreground" />
                           {event.location}
                        </div>
                      </TableCell>
                       <TableCell>
                        <Badge variant={statusBadgeVariant[event.status]}>{event.status}</Badge>
                      </TableCell>
                       <TableCell>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1 text-green-600" title="Aprobados">
                                <CheckCircle className="h-4 w-4" />
                                <span>{stats.approved}</span>
                            </div>
                             <div className="flex items-center gap-1 text-amber-600" title="Pendientes o en Revisión">
                                <Hourglass className="h-4 w-4" />
                                <span>{stats.pending}</span>
                            </div>
                             <div className="flex items-center gap-1 text-muted-foreground" title="Total">
                                <span>de {stats.total}</span>
                            </div>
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
                                <Link href={`/permission-management/${event.id}/edit`}>Editar Evento</Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem>Eliminar Evento</DropdownMenuItem>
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
