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
import { pilots, drones, flightLogs } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';

const formSchema = z.object({
  droneId: z.string().min(1, 'Se requiere un drone.'),
  pilotId: z.string().min(1, 'Se requiere un piloto.'),
  flightDate: z.date({ required_error: 'La fecha de vuelo es requerida.' }),
  location: z.string().min(3, 'La ubicación debe tener al menos 3 caracteres.'),
  duration: z.coerce.number().min(1, 'La duración debe ser de al menos 1 minuto.'),
  distance: z.coerce.number().min(0, 'La distancia no puede ser negativa.'),
  weather: z.string().min(3, 'Las condiciones climáticas son requeridas.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function EditFlightPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const flightId = params.id as string;
  
  const flightIndex = flightLogs.findIndex(f => f.id === flightId);
  const flightLog = flightLogs[flightIndex];

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    if (flightLog) {
      form.reset({
        ...flightLog,
        flightDate: new Date(flightLog.flightDate),
      });
    }
  }, [flightLog, form]);

  if (!flightLog) {
    notFound();
  }

  function onSubmit(values: FormValues) {
    if (flightIndex === -1) return;

    flightLogs[flightIndex] = {
      ...flightLogs[flightIndex],
      ...values,
      flightDate: values.flightDate.toISOString(),
    };
    
    toast({
      title: 'Vuelo Actualizado',
      description: 'El registro de vuelo ha sido actualizado exitosamente.',
    });
    router.push('/flights');
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Editar Registro de Vuelo" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card className="mx-auto max-w-2xl">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardHeader>
                <CardTitle>Detalles del Vuelo</CardTitle>
                <CardDescription>
                  Actualiza la información del registro de vuelo.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField
                    control={form.control}
                    name="droneId"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Drone</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecciona un drone" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            {drones.map(drone => (
                                <SelectItem key={drone.id} value={drone.id}>{drone.model}</SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="pilotId"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Piloto</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecciona un piloto" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            {pilots.map(pilot => (
                                <SelectItem key={pilot.id} value={pilot.id}>{pilot.name}</SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                 <FormField
                  control={form.control}
                  name="flightDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Fecha y Hora del Vuelo</FormLabel>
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
                                format(field.value, 'PPP p', { locale: es })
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
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ubicación</FormLabel>
                      <FormControl>
                        <Input placeholder="ej., Parque Central" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField
                    control={form.control}
                    name="duration"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Duración (minutos)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="ej., 30" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="distance"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Distancia (km)</FormLabel>
                        <FormControl>
                            <Input type="number" step="0.1" placeholder="ej., 5.2" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                 <FormField
                  control={form.control}
                  name="weather"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Condiciones Climáticas</FormLabel>
                      <FormControl>
                        <Input placeholder="ej., Soleado, viento 10 mph" {...field} />
                      </FormControl>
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
