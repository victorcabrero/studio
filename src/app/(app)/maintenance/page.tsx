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
import { drones, maintenanceTasks } from '@/lib/data';
import { MaintenanceTask } from '@/lib/types';
import { PlusCircle, MoreHorizontal } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';


const statusBadgeVariant: Record<MaintenanceTask['status'], 'default' | 'secondary' | 'destructive' | 'outline'> = {
    'Programado': 'secondary',
    'En Progreso': 'outline',
    'Completado': 'default',
    'Atrasado': 'destructive'
};

export default function MaintenancePage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Mantenimiento" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Programa de Mantenimiento</CardTitle>
              <CardDescription>
                Rastrea y programa el mantenimiento de tu flota de drones.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/maintenance/new">
                <PlusCircle className="h-4 w-4" />
                Programar Tarea
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Drone</TableHead>
                  <TableHead>Tarea</TableHead>
                  <TableHead>Fecha Programada</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Completado el</TableHead>
                  <TableHead><span className="sr-only">Acciones</span></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {maintenanceTasks.map((task) => {
                  const drone = drones.find((d) => d.id === task.droneId);
                  return (
                    <TableRow key={task.id}>
                      <TableCell>
                        <Link
                          href={`/drones/${drone?.id}`}
                          className="font-medium text-primary hover:underline"
                        >
                          {drone?.model || 'Drone Desconocido'}
                        </Link>
                      </TableCell>
                      <TableCell className="max-w-[300px] truncate">{task.task}</TableCell>
                      <TableCell>
                        {format(new Date(task.scheduledDate), 'PPP', { locale: es })}
                      </TableCell>
                      <TableCell>
                        <Badge variant={statusBadgeVariant[task.status]}>{task.status}</Badge>
                      </TableCell>
                      <TableCell>
                        {task.completedDate
                          ? format(new Date(task.completedDate), 'PPP', { locale: es })
                          : 'N/A'}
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
                                <Link href={`/maintenance/${task.id}/edit`}>Editar</Link>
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
