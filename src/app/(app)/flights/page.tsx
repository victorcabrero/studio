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
import { Button } from '@/components/ui/button';
import { drones, flightLogs, pilots } from '@/lib/data';
import { PlusCircle, Plane, Gauge, Clock, Cloud, MapPin } from 'lucide-react';
import { format } from 'date-fns';

export default function FlightsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Flight Log" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>All Flights</CardTitle>
              <CardDescription>
                A complete record of all flight operations.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="#">
                <PlusCircle className="h-4 w-4" />
                Log Flight
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    <div className="flex items-center gap-2"><Plane className="h-4 w-4" />Drone</div>
                  </TableHead>
                  <TableHead>Pilot</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead><div className="flex items-center gap-2"><MapPin className="h-4 w-4" />Location</div></TableHead>
                  <TableHead><div className="flex items-center gap-2"><Clock className="h-4 w-4" />Duration</div></TableHead>
                  <TableHead><div className="flex items-center gap-2"><Gauge className="h-4 w-4" />Distance</div></TableHead>
                  <TableHead><div className="flex items-center gap-2"><Cloud className="h-4 w-4" />Weather</div></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {flightLogs.map((log) => {
                  const drone = drones.find((d) => d.id === log.droneId);
                  const pilot = pilots.find((p) => p.id === log.pilotId);
                  return (
                    <TableRow key={log.id}>
                      <TableCell>
                        <Link
                          href={`/drones/${drone?.id}`}
                          className="font-medium text-primary hover:underline"
                        >
                          {drone?.model || 'Unknown Drone'}
                        </Link>
                      </TableCell>
                      <TableCell>{pilot?.name || 'Unknown Pilot'}</TableCell>
                      <TableCell>
                        {format(new Date(log.flightDate), 'PPP p')}
                      </TableCell>
                      <TableCell>{log.location}</TableCell>
                      <TableCell>{log.duration} mins</TableCell>
                      <TableCell>{log.distance} km</TableCell>
                      <TableCell>{log.weather}</TableCell>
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
