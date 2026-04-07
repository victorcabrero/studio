import { flightLogs } from '@/lib/data';

export function generateStaticParams() {
  return flightLogs.map((flight) => ({ id: flight.id }));
}

export default function FlightLayout({ children }: { children: React.ReactNode }) {
  return children;
}
