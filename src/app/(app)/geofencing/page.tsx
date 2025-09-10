import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Map } from 'lucide-react';

export default function GeofencingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Geocercas" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Zonas de Geocercas</CardTitle>
            <CardDescription>
              Define límites virtuales para restringir los vuelos de drones a zonas autorizadas.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex aspect-video w-full flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted">
                <Map className="h-16 w-16 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">La interfaz del mapa de geocercas se mostrará aquí.</p>
                <p className="text-sm text-muted-foreground/70">Esta función está actualmente en desarrollo.</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
