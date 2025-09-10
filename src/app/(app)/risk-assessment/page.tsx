'use client';

import { useState } from 'react';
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
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getRiskAssessment } from './actions';
import type { AssessFlightRiskOutput } from '@/ai/flows/ai-risk-assessment';
import { drones } from '@/lib/data';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  location: z.string().min(3, 'La ubicación debe tener al menos 3 caracteres.'),
  weatherConditions: z.string().min(5, 'Por favor, proporciona más detalles sobre las condiciones climáticas.'),
  droneType: z.string().min(1, 'Por favor, selecciona un drone.'),
  flightPurpose: z.string().min(10, 'El propósito del vuelo debe tener al menos 10 caracteres.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function RiskAssessmentPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [assessmentResult, setAssessmentResult] = useState<AssessFlightRiskOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: '',
      weatherConditions: '',
      droneType: '',
      flightPurpose: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setAssessmentResult(null);
    const result = await getRiskAssessment(values);
    setIsLoading(false);

    if (result.success && result.data) {
      setAssessmentResult(result.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Evaluación Fallida',
        description: result.error || 'Ocurrió un error desconocido.',
      });
    }
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Evaluación de Riesgos con IA" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="mx-auto grid w-full max-w-4xl gap-6">
          <Card>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardHeader>
                  <CardTitle>Evaluar Riesgo de Vuelo</CardTitle>
                  <CardDescription>
                    Completa los detalles a continuación para obtener una evaluación de riesgos impulsada por IA para tu operación de drones.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Ubicación</FormLabel>
                          <FormControl>
                            <Input placeholder="ej., Centro de San Francisco" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="droneType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tipo de Drone</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Selecciona un drone de tu flota" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {drones.map((drone) => (
                                <SelectItem key={drone.id} value={drone.model}>
                                  {drone.model}
                                </SelectItem>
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
                    name="weatherConditions"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Condiciones Climáticas Actuales</FormLabel>
                        <FormControl>
                          <Input placeholder="ej., Soleado, vientos de 15 mph del NW, 18°C" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="flightPurpose"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Propósito del Vuelo</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="ej., Fotografía inmobiliaria para un edificio de gran altura."
                            className="min-h-32"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
                <CardFooter>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Evaluar Riesgo
                  </Button>
                </CardFooter>
              </form>
            </Form>
          </Card>

          {isLoading && (
            <Card className="flex flex-col items-center justify-center p-12">
              <Loader2 className="h-12 w-12 animate-spin text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">La IA está analizando los riesgos...</p>
            </Card>
          )}

          {assessmentResult && (
            <Card className="bg-card">
              <CardHeader>
                <CardTitle>Resultado de la Evaluación</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div
                  className={`flex items-center gap-4 rounded-lg border p-6 ${
                    assessmentResult.recommendation === 'Proceder'
                      ? 'border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950'
                      : 'border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950'
                  }`}
                >
                  {assessmentResult.recommendation === 'Proceder' ? (
                    <CheckCircle className="h-10 w-10 shrink-0 text-green-500" />
                  ) : (
                    <XCircle className="h-10 w-10 shrink-0 text-red-500" />
                  )}
                  <div>
                    <h3 className="text-2xl font-bold">{assessmentResult.recommendation}</h3>
                    <p className="text-muted-foreground">
                      {assessmentResult.recommendation === 'Proceder'
                        ? 'Las condiciones parecen favorables para el vuelo.'
                        : 'No se recomienda el vuelo debido a los riesgos identificados.'}
                    </p>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold">Evaluación de Riesgos Detallada:</h4>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {assessmentResult.riskAssessment}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
