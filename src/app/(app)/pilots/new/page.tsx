'use client';

import { useRouter } from 'next/navigation';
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

const formSchema = z.object({
  name: z.string().min(3, 'El nombre debe tener al menos 3 caracteres.'),
  licenseNumber: z.string().min(5, 'El número de licencia debe tener al menos 5 caracteres.'),
  certifications: z.string().min(3, 'Añade al menos una certificación.').describe('Separadas por comas'),
});

type FormValues = z.infer<typeof formSchema>;

export default function NewPilotPage() {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      licenseNumber: '',
      certifications: '',
    },
  });

  function onSubmit(values: FormValues) {
    const newPilot = {
        id: `pilot-${pilots.length + 1}`,
        ...values,
        certifications: values.certifications.split(',').map(c => c.trim()),
    };
    pilots.push(newPilot);
    toast({
      title: 'Piloto Añadido',
      description: `El piloto ${values.name} ha sido añadido exitosamente.`,
    });
    router.push('/pilots');
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Añadir Nuevo Piloto" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card className="mx-auto max-w-2xl">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardHeader>
                <CardTitle>Información del Piloto</CardTitle>
                <CardDescription>
                  Completa el formulario para registrar un nuevo piloto en tu equipo.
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
                <Button type="submit">Guardar Piloto</Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
      </main>
    </div>
  );
}
