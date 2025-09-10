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
    href: '/risk-assessment',
    icon: BrainCircuit,
    label: 'Evaluación de Riesgos IA',
  },
  {
    href: '/geofencing',
    icon: Map,
    label: 'Geocercas',
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Icons.drone className="size-8 text-primary" />
          <span className="text-lg font-semibold">DroneFleet</span>
        </div>
      </SidebarHeader>
      <SidebarMenu className="flex-1">
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href} legacyBehavior passHref>
              <SidebarMenuButton
                as="a"
                isActive={pathname.startsWith(item.href)}
                tooltip={item.label}
              >
                <item.icon className="size-5" />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
             <Link href="#" legacyBehavior passHref>
              <SidebarMenuButton as="a" tooltip="Configuración">
                <Settings className="size-5" />
                <span>Configuración</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
