'use client';

import { useState } from 'react';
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
import { flightLogs, pilots } from '@/lib/data';
import { FlightHoursChart } from '@/app/(app)/statistics/flight-hours-chart';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getYear, getMonth } from 'date-fns';

type MonthlyHours = { [month: number]: number };
type PilotMonthlyHours = {
  pilotId: string;
  pilotName: string;
  monthlyHours: MonthlyHours;
  totalHours: number;
};

const processFlightData = (year: number): PilotMonthlyHours[] => {
  const pilotData: { [pilotId: string]: MonthlyHours } = {};

  flightLogs.forEach((log) => {
    const flightDate = new Date(log.flightDate);
    if (getYear(flightDate) === year) {
      const month = getMonth(flightDate); // 0-11
      const pilotId = log.pilotId;
      const durationHours = log.duration / 60;

      if (!pilotData[pilotId]) {
        pilotData[pilotId] = {};
      }
      pilotData[pilotId][month] = (pilotData[pilotId][month] || 0) + durationHours;
    }
  });

  return pilots
    .map((pilot) => {
      const monthlyHours = pilotData[pilot.id] || {};
      const totalHours = Object.values(monthlyHours).reduce((sum, hours) => sum + hours, 0);

      return {
        pilotId: pilot.id,
        pilotName: pilot.name,
        monthlyHours,
        totalHours,
      };
    })
    .sort((a, b) => b.totalHours - a.totalHours);
};

const getAvailableYears = () => {
  const years = new Set(flightLogs.map(log => getYear(new Date(log.flightDate))));
  return Array.from(years).sort((a, b) => b - a);
};

export default function StatisticsPage() {
  const availableYears = getAvailableYears();
  const [selectedYear, setSelectedYear] = useState<number>(availableYears[0] || new Date().getFullYear());

  const flightData = processFlightData(selectedYear);
  
  const months = Array.from({ length: 12 }, (_, i) => new Date(0, i).toLocaleString('es-ES', { month: 'short' }));

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Estadísticas de Vuelo" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Horas de Vuelo por Piloto ({selectedYear})</CardTitle>
              <CardDescription>
                Resumen anual de horas de vuelo por cada piloto.
              </CardDescription>
            </div>
            <div className="w-32">
                 <Select
                    value={String(selectedYear)}
                    onValueChange={(value) => setSelectedYear(Number(value))}
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Seleccionar año" />
                    </SelectTrigger>
                    <SelectContent>
                        {availableYears.map(year => (
                            <SelectItem key={year} value={String(year)}>{year}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
          </CardHeader>
          <CardContent className="pl-2">
            <FlightHoursChart data={flightData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Desglose Mensual de Horas de Vuelo</CardTitle>
            <CardDescription>
              Tabla detallada de las horas de vuelo de cada piloto por mes en {selectedYear}.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[150px]">Piloto</TableHead>
                  {months.map((month) => (
                    <TableHead key={month} className="text-center">{month.toUpperCase()}</TableHead>
                  ))}
                  <TableHead className="text-right font-bold">Total Anual</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {flightData.map((pilot) => (
                  <TableRow key={pilot.pilotId}>
                    <TableCell className="font-medium">{pilot.pilotName}</TableCell>
                    {Array.from({ length: 12 }).map((_, monthIndex) => (
                      <TableCell key={monthIndex} className="text-center">
                        {pilot.monthlyHours[monthIndex]?.toFixed(1) || '0.0'}
                      </TableCell>
                    ))}
                    <TableCell className="text-right font-bold">
                      {pilot.totalHours.toFixed(1)}h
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
