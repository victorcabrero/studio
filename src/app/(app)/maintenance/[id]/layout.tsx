import { maintenanceTasks } from '@/lib/data';

export function generateStaticParams() {
  return maintenanceTasks.map((task) => ({ id: task.id }));
}

export default function MaintenanceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
