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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { drones, maintenanceTasks } from '@/lib/data';
import { MaintenanceTask } from '@/lib/types';
import { PlusCircle, Wrench, Check, Clock } from 'lucide-react';
import { format } from 'date-fns';

const statusBadgeVariant: Record<MaintenanceTask['status'], 'default' | 'secondary' | 'destructive' | 'outline'> = {
    'Scheduled': 'secondary',
    'In Progress': 'outline',
    'Completed': 'default',
    'Overdue': 'destructive'
};

export default function MaintenancePage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Maintenance" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Maintenance Schedule</CardTitle>
              <CardDescription>
                Track and schedule maintenance for your drone fleet.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="#">
                <PlusCircle className="h-4 w-4" />
                Schedule Task
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Drone</TableHead>
                  <TableHead>Task</TableHead>
                  <TableHead>Scheduled Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Completed On</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {maintenanceTasks.map((task) => {
                  const drone = drones.find((d) => d.id === task.droneId);
                  return (
                    <TableRow key={task.id}>
                      <TableCell>
                        <Link
                          href={`/drones/${drone?.id}`}
                          className="font-medium text-primary hover:underline"
                        >
                          {drone?.model || 'Unknown Drone'}
                        </Link>
                      </TableCell>
                      <TableCell className="max-w-[300px] truncate">{task.task}</TableCell>
                      <TableCell>
                        {format(new Date(task.scheduledDate), 'PPP')}
                      </TableCell>
                      <TableCell>
                        <Badge variant={statusBadgeVariant[task.status]}>{task.status}</Badge>
                      </TableCell>
                      <TableCell>
                        {task.completedDate
                          ? format(new Date(task.completedDate), 'PPP')
                          : 'N/A'}
                      </TableCell>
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
