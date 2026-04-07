import { permissions } from '@/lib/data';

export function generateStaticParams() {
  return permissions.map((permission) => ({
    id: permission.eventId,
    permissionId: permission.id,
  }));
}

export default function PermissionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
