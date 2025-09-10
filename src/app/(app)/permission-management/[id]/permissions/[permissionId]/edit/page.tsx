'use client';

import { useRouter, useParams, notFound } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { permissions } from '@/lib/data';
import { useEffect } from 'react';
import { PermissionStatus } from '@/lib/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
  name: z.string().min(5, 'El nombre debe tener al menos 5 caracteres.'),
  authority: z.string().min(3, 'La autoridad es requerida.'),
  requestDate: z.date({ required_error: 'La fecha de solicitud es requerida.' }),
  resolutionDate: z.date().optional(),
  status: z.enum(['Pendiente', 'En Revisión', 'Aprobado', 'Rechazado']),
});

type FormValues = z.infer<typeof formSchema>;

export default function EditPermissionPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const eventId = params.id as string;
  const permissionId = params.permissionId as string;

  const permissionIndex = permissions.findIndex((p) => p.id === permissionId);
  const permission = permissions[permissionIndex];

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });
  
  useEffect(() => {
    if (permission) {
      form.reset({
        ...permission,
        requestDate: new Date(permission.requestDate),
        resolutionDate: permission.resolutionDate ? new Date(permission.resolutionDate) : undefined,
      });
    }
  }, [permission, form]);


  if (!permission || permission.eventId !== eventId) {
    notFound();
  }

  function onSubmit(values: FormValues) {
    if (permissionIndex === -1) return;

    permissions[permissionIndex] = {
      ...permissions[permissionIndex],
      ...values,
      requestDate: format(values.requestDate, 'yyyy-MM-dd'),
      resolutionDate: values.resolutionDate ? format(values.resolutionDate, 'yyyy-MM-dd') : undefined,
    };

    toast({
      title: 'Permiso Actualizado',
      description: `El permiso "${values.name}" ha sido actualizado.`,
    });
    router.push(`/permission-management/${eventId}`);
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Editar Permiso" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card className="mx-auto max-w-2xl">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardHeader>
                <CardTitle>Detalles del Permiso</CardTitle>
                <CardDescription>
                  Actualiza la información del permiso.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre del Permiso</FormLabel>
                      <FormControl>
                        <Input placeholder="ej., Permiso de Vuelo BVLOS" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="authority"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Autoridad Emisora</FormLabel>
                      <FormControl>
                        <Input placeholder="ej., AESA" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Estado</FormLabel>
                       <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecciona un estado" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {(['Pendiente', 'En Revisión', 'Aprobado', 'Rechazado'] as PermissionStatus[]).map(status => (
                            <SelectItem key={status} value={status}>{status}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField
                    control={form.control}
                    name="requestDate"
                    render={({ field }) => (
                        <FormItem className="flex flex-col">
                        <FormLabel>Fecha de Solicitud</FormLabel>
                        <Popover>
                            <PopoverTrigger asChild>
                            <FormControl>
                                <Button
                                variant={'outline'}
                                className={cn(
                                    'pl-3 text-left font-normal',
                                    !field.value && 'text-muted-foreground'
                                )}
                                >
                                {field.value ? (
                                    format(field.value, 'PPP', { locale: es })
                                ) : (
                                    <span>Elige una fecha</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                            </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                initialFocus
                            />
                            </PopoverContent>
                        </Popover>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="resolutionDate"
                    render={({ field }) => (
                        <FormItem className="flex flex-col">
                        <FormLabel>Fecha de Resolución (Opcional)</FormLabel>
                        <Popover>
                            <PopoverTrigger asChild>
                            <FormControl>
                                <Button
                                variant={'outline'}
                                className={cn(
                                    'pl-3 text-left font-normal',
                                    !field.value && 'text-muted-foreground'
                                )}
                                >
                                {field.value ? (
                                    format(field.value, 'PPP', { locale: es })
                                ) : (
                                    <span>Elige una fecha</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                            </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                initialFocus
                            />
                            </PopoverContent>
                        </Popover>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
              </CardContent>
              <CardFooter className="flex justify-end gap-2">
                 <Button type="button" variant="outline" onClick={() => router.back()}>
                  Cancelar
                </Button>
                <Button type="submit">Guardar Cambios</Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
      </main>
    </div>
  );
}