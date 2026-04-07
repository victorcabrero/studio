import { pilots } from '@/lib/data';

export function generateStaticParams() {
  return pilots.map((pilot) => ({ id: pilot.id }));
}

export default function PilotLayout({ children }: { children: React.ReactNode }) {
  return children;
}
