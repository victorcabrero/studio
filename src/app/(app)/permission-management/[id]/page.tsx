'use client'

import { useParams, notFound, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { permissionEvents, permissions, permissionLogs } from '@/lib/data';
import { Permission, PermissionStatus, PermissionLog } from '@/lib/types';
import {
  Calendar,
  MapPin,
  FileText,
  PlusCircle,
  Clock,
  MessageSquare,
  CheckCircle2,
  XCircle,
  Hourglass,
  Edit,
  MoreHorizontal,
} from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogFooter,
  DialogClose
} from "@/components/ui/dialog";
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';


const statusInfo: Record<PermissionStatus, { icon: React.ReactNode; color: string, variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  Aprobado: { icon: <CheckCircle2 className="h-4 w-4" />, color: 'text-green-600', variant: 'default'},
  Rechazado: { icon: <XCircle className="h-4 w-4" />, color: 'text-red-600', variant: 'destructive'},
  'En Revisión': { icon: <Hourglass className="h-4 w-4" />, color: 'text-amber-600', variant: 'outline'},
  Pendiente: { icon: <Clock className="h-4 w-4" />, color: 'text-slate-600', variant: 'secondary'},
};

export default function PermissionEventDetailPage() {
  const params = useParams();
  const eventId = params.id as string;
  const router = useRouter();
  
  const [logNotes, setLogNotes] = useState('');
  const [selectedPermission, setSelectedPermission] = useState<Permission | null>(null);

  const event = permissionEvents.find((e) => e.id === eventId);
  if (!event) {
    notFound();
  }

  const eventPermissions = permissions.filter((p) => p.eventId === eventId);

  const handleAddLog = () => {
    if(!logNotes || !selectedPermission) return;

    const newLog: PermissionLog = {
        id: `log-${permissionLogs.length + 1}-${Date.now()}`,
        permissionId: selectedPermission.id,
        timestamp: new Date().toISOString(),
        notes: logNotes,
        author: 'Usuario Actual' // This would be dynamic in a real app
    };
    permissionLogs.unshift(newLog);
    setLogNotes('');
    setSelectedPermission(null);
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title={event.name} />
      <main className="flex-1 space-y-4 p-4 md:space-y-8 md:p-8">
        <Card>
            <CardHeader className="flex flex-row items-center">
                <CardTitle>Detalles del Evento</CardTitle>
                <Button asChild variant="outline" size="sm" className="ml-auto gap-1">
                    <Link href={`/permission-management/${eventId}/edit`}>
                        <Edit className="h-4 w-4" />
                        Editar Evento
                    </Link>
                </Button>
            </CardHeader>
             <CardContent className="grid gap-4 md:grid-cols-3">
                <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground mt-1" />
                    <div>
                        <p className="text-sm text-muted-foreground">Fecha</p>
                        <p className="font-medium">{format(new Date(event.date), 'EEEE, d \'de\' MMMM \'de\' yyyy', { locale: es })}</p>
                    </div>
                </div>
                 <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground mt-1" />
                    <div>
                        <p className="text-sm text-muted-foreground">Ubicación</p>
                        <p className="font-medium">{event.location}</p>
                    </div>
                </div>
                 <div className="flex items-start gap-3">
                    <FileText className="h-5 w-5 text-muted-foreground mt-1" />
                    <div>
                        <p className="text-sm text-muted-foreground">Descripción</p>
                        <p className="font-medium">{event.description}</p>
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
                <CardTitle>Permisos Requeridos</CardTitle>
                <CardDescription>
                    Listado de todas las autorizaciones necesarias para este evento.
                </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
                <Link href={`/permission-management/${eventId}/permissions/new`}>
                    <PlusCircle className="h-4 w-4" />
                    Añadir Permiso
                </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-border">
              {eventPermissions.map((permission) => {
                const logs = permissionLogs.filter(l => l.permissionId === permission.id);
                return (
                 <div key={permission.id} className="py-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Permission Details */}
                    <div className="md:col-span-1 space-y-4">
                        <div className="flex justify-between items-start">
                             <h4 className="font-semibold text-base flex-1 pr-2">{permission.name}</h4>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button aria-haspopup="true" size="icon" variant="ghost" className="h-7 w-7">
                                    <MoreHorizontal className="h-4 w-4" />
                                    <span className="sr-only">Alternar menú</span>
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem asChild>
                                    <Link href={`/permission-management/${eventId}/permissions/${permission.id}/edit`}>Editar Permiso</Link>
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>Eliminar Permiso</DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                        </div>
                       
                        <p className="text-sm text-muted-foreground">Solicitado a: <span className="font-medium text-foreground">{permission.authority}</span></p>
                         <Badge variant={statusInfo[permission.status].variant} className="gap-2">
                            {statusInfo[permission.status].icon}
                            {permission.status}
                        </Badge>
                        <div className="text-xs text-muted-foreground space-y-1">
                            <p>Solicitado: {format(new Date(permission.requestDate), 'P', { locale: es })}</p>
                            {permission.resolutionDate && <p>Resuelto: {format(new Date(permission.resolutionDate), 'P', { locale: es })}</p>}
                        </div>
                    </div>
                    {/* Logs */}
                    <div className="md:col-span-2 space-y-4">
                        <div className="flex justify-between items-center">
                           <h5 className="font-medium">Registro de Actividad</h5>
                            <Dialog onOpenChange={(open) => !open && setSelectedPermission(null)}>
                                <DialogTrigger asChild>
                                    <Button variant="outline" size="sm" onClick={() => setSelectedPermission(permission)}>
                                        <PlusCircle className="h-4 w-4 mr-2" />
                                        Añadir Nota
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Añadir nota a: {selectedPermission?.name}</DialogTitle>
                                        <DialogDescription>
                                            Añade una nota o actualización al registro de este permiso.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <Textarea 
                                        placeholder="Escribe tus notas aquí..." 
                                        className="min-h-[120px]"
                                        value={logNotes}
                                        onChange={(e) => setLogNotes(e.target.value)}
                                    />
                                    <DialogFooter>
                                         <DialogClose asChild>
                                            <Button type="button" variant="outline">Cancelar</Button>
                                         </DialogClose>
                                         <DialogClose asChild>
                                            <Button onClick={handleAddLog}>Guardar Nota</Button>
                                         </DialogClose>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </div>
                        <div className="space-y-4 max-h-48 overflow-y-auto pr-2 border-l pl-4">
                         {logs.length > 0 ? logs.map(log => (
                            <div key={log.id} className="flex items-start gap-3 text-sm">
                                <MessageSquare className="h-4 w-4 mt-1 text-muted-foreground flex-shrink-0" />
                                <div className="flex-1">
                                    <p className="text-foreground">{log.notes}</p>
                                    <p className="text-xs text-muted-foreground/70 mt-1">
                                        {log.author} - {formatDistanceToNow(new Date(log.timestamp), { addSuffix: true, locale: es })}
                                    </p>
                                </div>
                            </div>
                         )) : <p className="text-sm text-muted-foreground text-center py-4">Sin actividad registrada.</p>}
                        </div>
                    </div>
                 </div>
                )
            })}
             </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
