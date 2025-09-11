'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';
import {
  Home,
  Map,
  Plane,
  Wrench,
  BrainCircuit,
  Settings,
  ChevronLeft,
  Users,
  ShieldCheck,
  BarChart2,
  Shield,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const menuItems = [
  {
    href: '/dashboard',
    icon: Home,
    label: 'Panel',
  },
  {
    href: '/drones',
    icon: Icons.drone,
    label: 'Drones',
  },
  {
    href: '/pilots',
    icon: Users,
    label: 'Pilotos',
  },
  {
    href: '/flights',
    icon: Plane,
    label: 'Registro de Vuelos',
  },
  {
    href: '/maintenance',
    icon: Wrench,
    label: 'Mantenimiento',
  },
  {
    href: '/permission-management',
    icon: ShieldCheck,
    label: 'Gestión de Permisos',
  },
  {
    href: '/risk-assessment',
    icon: BrainCircuit,
    label: 'Evaluación de Riesgos IA',
  },
  {
    href: '/statistics',
    icon: BarChart2,
    label: 'Estadísticas',
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Shield className="size-8 text-primary" />
          <span className="text-lg font-semibold">GREA RPAS</span>
        </div>
      </SidebarHeader>
      <SidebarMenu className="flex-1">
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith(item.href)}
              tooltip={item.label}
            >
              <Link href={item.href}>
                <item.icon className="size-5" />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Configuración">
              <Link href="#">
                <Settings className="size-5" />
                <span>Configuración</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
