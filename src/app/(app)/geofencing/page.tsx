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
      <Header title="Geofencing" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Geofencing Zones</CardTitle>
            <CardDescription>
              Define virtual boundaries to restrict drone flights to authorized zones.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex aspect-video w-full flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted">
                <Map className="h-16 w-16 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">Geofencing map interface will be displayed here.</p>
                <p className="text-sm text-muted-foreground/70">This feature is currently under development.</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
