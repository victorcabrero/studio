'use client';

import { useRouter, useParams } from 'next/navigation';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { pilots, drones } from '@/lib/data';
import { DroneStatus } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { notFound } from 'next/navigation';
import { useEffect } from 'react';

const formSchema = z.object({
  model: z.string().min(3, 'El modelo debe tener al menos 3 caracteres.'),
  serialNumber: z.string().min(5, 'El número de serie debe tener al menos 5 caracteres.'),
  manufactureDate: z.date({ required_error: 'La fecha de fabricación es requerida.' }),
  status: z.enum(['Operacional', 'En Mantenimiento', 'En Vuelo', 'Inactivo']),
  location: z.string().min(2, 'La ubicación es requerida.'),
  pilotId: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function EditDronePage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const droneId = params.id as string;

  const droneIndex = drones.findIndex(d => d.id === droneId);
  const drone = drones[droneIndex];

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      model: '',
      serialNumber: '',
      status: 'Inactivo',
      location: '',
      pilotId: 'none',
    },
  });
  
  useEffect(() => {
    if (drone) {
      form.reset({
        ...drone,
        manufactureDate: new Date(drone.manufactureDate),
        pilotId: drone.pilotId || "none",
      });
    }
  }, [drone, form]);
  
  if (!drone) {
    notFound();
  }


  function onSubmit(values: FormValues) {
    if (droneIndex === -1) return;

    drones[droneIndex] = {
      ...drones[droneIndex],
      ...values,
      manufactureDate: format(values.manufactureDate, 'yyyy-MM-dd'),
      pilotId: values.pilotId === 'none' ? undefined : values.pilotId,
    };

    toast({
      title: 'Drone Actualizado',
      description: `El drone ${values.model} ha sido actualizado exitosamente.`,
    });
    router.push('/drones');
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title={`Editar ${drone?.model || 'Drone'}`} />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card className="mx-auto max-w-2xl">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardHeader>
                <CardTitle>Detalles del Drone</CardTitle>
                <CardDescription>
                  Actualiza la información del drone.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <FormField
                  control={form.control}
                  name="model"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Modelo</FormLabel>
                      <FormControl>
                        <Input placeholder="ej., DJI Mavic 3 Pro" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="serialNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Número de Serie</FormLabel>
                      <FormControl>
                        <Input placeholder="ej., SN-DJI-M3P-001" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="manufactureDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Fecha de Fabricación</FormLabel>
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
                            disabled={(date) =>
                              date > new Date() || date < new Date('1900-01-01')
                            }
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
                          {(['Operacional', 'En Mantenimiento', 'En Vuelo', 'Inactivo'] as DroneStatus[]).map(status => (
                            <SelectItem key={status} value={status}>{status}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ubicación</FormLabel>
                      <FormControl>
                        <Input placeholder="ej., Almacén A" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="pilotId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Asignar Piloto (Opcional)</FormLabel>
                       <Select 
                          onValueChange={field.onChange} 
                          value={field.value || 'none'}
                        >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecciona un piloto" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                           <SelectItem value="none">Sin Asignar</SelectItem>
                          {pilots.map(pilot => (
                            <SelectItem key={pilot.id} value={pilot.id}>{pilot.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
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
