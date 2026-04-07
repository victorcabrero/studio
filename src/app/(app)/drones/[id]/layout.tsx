import { drones } from '@/lib/data';

export function generateStaticParams() {
  return drones.map((drone) => ({ id: drone.id }));
}

export default function DroneLayout({ children }: { children: React.ReactNode }) {
  return children;
}
