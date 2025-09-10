'use client';

import Link from 'next/link';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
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
import { drones, pilots } from '@/lib/data';
import { Drone, DroneStatus } from '@/lib/types';
import { CheckCircle2, Wrench, Plane, Ban, PlusCircle, MoreHorizontal, FileDown } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';

// Extending window interface for jspdf-autotable
declare global {
  interface Window {
    jsPDF: typeof jsPDF;
  }
}

interface jsPDFWithAutoTable extends jsPDF {
  autoTable: (options: any) => jsPDF;
}


const statusIcons: Record<DroneStatus, React.ReactNode> = {
  Operacional: <CheckCircle2 className="text-green-500" />,
  'En Mantenimiento': <Wrench className="text-amber-500" />,
  'En Vuelo': <Plane className="text-blue-500 animate-pulse" />,
  Inactivo: <Ban className="text-slate-500" />,
};

const statusColors: Record<DroneStatus, string> = {
  Operacional: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'En Mantenimiento': 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
  'En Vuelo': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  Inactivo: 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200',
};


const getDronePilot = (drone: Drone) => {
  if (!drone.pilotId) return 'N/A';
  return pilots.find((p) => p.id === drone.pilotId)?.name || 'Desconocido';
};

export default function DronesPage() {

  const handleExportCSV = () => {
    const headers = ['ID', 'Modelo', 'Número de Serie', 'Fecha de Fabricación', 'Último Mantenimiento', 'Estado', 'Base', 'Piloto'];
    
    const csvRows = [
        headers.join(','),
        ...drones.map(drone => [
            `"${drone.id}"`,
            `"${drone.model}"`,
            `"${drone.serialNumber}"`,
            `"${format(new Date(drone.manufactureDate), 'yyyy-MM-dd')}"`,
            `"${format(new Date(drone.lastMaintenanceDate), 'yyyy-MM-dd')}"`,
            `"${drone.status}"`,
            `"${drone.location}"`,
            `"${getDronePilot(drone)}"`
        ].join(','))
    ];
    
    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.href) {
        URL.revokeObjectURL(link.href);
    }
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute('download', 'drones.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const handleExportPDF = () => {
    const doc = new jsPDF() as jsPDFWithAutoTable;
    
    doc.setFontSize(18);
    doc.text('Informe de Flota de Drones', 14, 22);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Fecha de generación: ${format(new Date(), 'd MMM, yyyy')}`, 14, 28);


    const tableColumn = ['Modelo', 'Número de Serie', 'Estado', 'Base', 'Piloto', 'Último Mantenimiento'];
    const tableRows: (string | null)[][] = [];

    drones.forEach(drone => {
      const droneData = [
        drone.model,
        drone.serialNumber,
        drone.status,
        drone.location,
        getDronePilot(drone),
        format(new Date(drone.lastMaintenanceDate), 'd MMM, yyyy', { locale: es })
      ];
      tableRows.push(droneData);
    });

    doc.autoTable({
        head: [tableColumn],
        body: tableRows,
        startY: 35,
        headStyles: { fillColor: [22, 163, 74] },
        didDrawPage: (data) => {
            // Footer
            const str = `Página ${doc.internal.getNumberOfPages()}`;
            doc.setFontSize(10);
            const pageSize = doc.internal.pageSize;
            const pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight();
            doc.text(str, data.settings.margin.left, pageHeight - 10);
        }
    });

    doc.save('reporte-drones.pdf');
  };


  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Drones" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Flota de Drones</CardTitle>
              <CardDescription>
                Gestiona y monitorea todos los drones de tu flota.
              </CardDescription>
            </div>
            <div className="ml-auto flex items-center gap-2">
               <Button onClick={handleExportPDF} size="sm" variant="outline" className="gap-1">
                <FileDown className="h-4 w-4" />
                Exportar a PDF
              </Button>
               <Button onClick={handleExportCSV} size="sm" variant="outline" className="gap-1">
                <FileDown className="h-4 w-4" />
                Exportar a CSV
              </Button>
              <Button asChild size="sm" className="gap-1">
                <Link href="/drones/new">
                  <PlusCircle className="h-4 w-4" />
                  Añadir Drone
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Modelo</TableHead>
                  <TableHead className="hidden md:table-cell">Número de Serie</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="hidden md:table-cell">Base</TableHead>
                  <TableHead className="hidden lg:table-cell">Piloto Actual</TableHead>
                  <TableHead className="hidden lg:table-cell">Último Mantenimiento</TableHead>
                  <TableHead><span className="sr-only">Acciones</span></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {drones.map((drone) => (
                  <TableRow key={drone.id}>
                    <TableCell>
                      <Link
                        href={`/drones/${drone.id}`}
                        className="font-medium text-primary hover:underline"
                      >
                        {drone.model}
                      </Link>
                    </TableCell>
                    <TableCell className="hidden md:table-cell font-mono text-xs">{drone.serialNumber}</TableCell>
                    <TableCell>
                      <Badge
                        className={`flex items-center justify-center gap-2 max-w-fit ${statusColors[drone.status]}`}
                      >
                        {statusIcons[drone.status]}
                        <span className="hidden sm:inline">{drone.status}</span>
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{drone.location}</TableCell>
                    <TableCell className="hidden lg:table-cell">{getDronePilot(drone)}</TableCell>
                    <TableCell className="hidden lg:table-cell">
                      {format(new Date(drone.lastMaintenanceDate), 'd MMM, yyyy', { locale: es })}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Alternar menú</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                             <Link href={`/drones/${drone.id}/edit`}>Editar</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>Eliminar</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
