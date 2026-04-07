import { permissionEvents } from '@/lib/data';

export function generateStaticParams() {
  return permissionEvents.map((event) => ({ id: event.id }));
}

export default function PermissionEventLayout({ children }: { children: React.ReactNode }) {
  return children;
}
