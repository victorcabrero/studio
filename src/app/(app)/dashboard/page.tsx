import Link from 'next/link';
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
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/layout/header';
import { drones, flightLogs, pilots } from '@/lib/data';
import { Drone, DroneStatus } from '@/lib/types';
import {
  CheckCircle2,
  Wrench,
  Plane,
  Ban,
  Users,
  ArrowUpRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';

const statusIcons: Record<DroneStatus, React.ReactNode> = {
  Operational: <CheckCircle2 className="text-green-500" />,
  'Under Maintenance': <Wrench className="text-amber-500" />,
  'In Flight': <Plane className="text-blue-500 animate-pulse" />,
  Inactive: <Ban className="text-slate-500" />,
};

const statusColors: Record<DroneStatus, string> = {
  Operational: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'Under Maintenance': 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
  'In Flight': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  Inactive: 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200',
};

const getDronePilot = (drone: Drone) => {
  if (!drone.pilotId) return 'N/A';
  return pilots.find((p) => p.id === drone.pilotId)?.name || 'Unknown';
};

export default function DashboardPage() {
  const operationalDrones = drones.filter((d) => d.status === 'Operational').length;
  const inFlightDrones = drones.filter((d) => d.status === 'In Flight').length;
  const underMaintenanceDrones = drones.filter((d) => d.status === 'Under Maintenance').length;
  const recentFlights = flightLogs.slice(0, 5);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Dashboard" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Drones
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{drones.length}</div>
              <p className="text-xs text-muted-foreground">
                Fleet size
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Operational
              </CardTitle>
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{operationalDrones}</div>
              <p className="text-xs text-muted-foreground">
                Ready for deployment
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">In Flight</CardTitle>
              <Plane className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{inFlightDrones}</div>
              <p className="text-xs text-muted-foreground">
                Currently active missions
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Under Maintenance
              </CardTitle>
              <Wrench className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{underMaintenanceDrones}</div>
               <p className="text-xs text-muted-foreground">
                Currently in service
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Fleet Status</CardTitle>
              <CardDescription>
                An overview of all drones in your fleet.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Pilot</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {drones.slice(0,5).map((drone) => (
                    <TableRow key={drone.id}>
                      <TableCell>
                        <Link href={`/drones/${drone.id}`} className="font-medium hover:underline">
                          {drone.model}
                        </Link>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={`flex items-center gap-2 ${statusColors[drone.status]}`}
                        >
                          {statusIcons[drone.status]}
                          {drone.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{drone.location}</TableCell>
                      <TableCell>{getDronePilot(drone)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center">
              <div className="grid gap-2">
                <CardTitle>Recent Flights</CardTitle>
                <CardDescription>
                  Latest flight operations logged.
                </CardDescription>
              </div>
              <Button asChild size="sm" className="ml-auto gap-1">
                <Link href="/flights">
                  View All
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
               <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Drone</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentFlights.map((log) => {
                    const drone = drones.find(d => d.id === log.droneId);
                    return (
                      <TableRow key={log.id}>
                        <TableCell>
                         <Link href={`/drones/${drone?.id}`} className="font-medium hover:underline">
                            {drone?.model || 'Unknown Drone'}
                          </Link>
                        </TableCell>
                        <TableCell>{log.location}</TableCell>
                        <TableCell>
                          {formatDistanceToNow(new Date(log.flightDate), { addSuffix: true })}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
