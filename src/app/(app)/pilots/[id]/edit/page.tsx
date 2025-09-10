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
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { pilots } from '@/lib/data';
import { useEffect } from 'react';

const formSchema = z.object({
  name: z.string().min(3, 'El nombre debe tener al menos 3 caracteres.'),
  licenseNumber: z.string().min(5, 'El número de licencia debe tener al menos 5 caracteres.'),
  certifications: z.string().min(3, 'Añade al menos una certificación.').describe('Separadas por comas'),
});

type FormValues = z.infer<typeof formSchema>;

export default function EditPilotPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const pilotId = params.id as string;
  
  const pilotIndex = pilots.findIndex(p => p.id === pilotId);
  const pilot = pilots[pilotIndex];

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        name: '',
        licenseNumber: '',
        certifications: '',
    }
  });

  useEffect(() => {
    if (pilot) {
      form.reset({
        ...pilot,
        certifications: pilot.certifications.join(', '),
      });
    }
  }, [pilot, form]);

  if (!pilot) {
    notFound();
  }

  function onSubmit(values: FormValues) {
    if (pilotIndex === -1) return;
    
    pilots[pilotIndex] = {
      ...pilots[pilotIndex],
      ...values,
      certifications: values.certifications.split(',').map(c => c.trim()),
    };

    toast({
      title: 'Piloto Actualizado',
      description: `El piloto ${values.name} ha sido actualizado exitosamente.`,
    });
    router.push('/pilots');
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title={`Editar ${pilot.name}`} />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card className="mx-auto max-w-2xl">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardHeader>
                <CardTitle>Información del Piloto</CardTitle>
                <CardDescription>
                  Actualiza la información del piloto.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre Completo</FormLabel>
                      <FormControl>
                        <Input placeholder="ej., Amelia Earhart" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="licenseNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Número de Licencia</FormLabel>
                      <FormControl>
                        <Input placeholder="ej., PL-AE-98765" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="certifications"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Certificaciones</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="ej., Licencia FAA Parte 107, Certificación de Inspección de Torres"
                          {...field}
                        />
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
