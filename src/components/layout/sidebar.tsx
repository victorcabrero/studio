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
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const menuItems = [
  {
    href: '/dashboard',
    icon: Home,
    label: 'Dashboard',
  },
  {
    href: '/drones',
    icon: Icons.drone,
    label: 'Drones',
  },
  {
    href: '/flights',
    icon: Plane,
    label: 'Flight Log',
  },
  {
    href: '/maintenance',
    icon: Wrench,
    label: 'Maintenance',
  },
  {
    href: '/risk-assessment',
    icon: BrainCircuit,
    label: 'AI Risk Assessment',
  },
  {
    href: '/geofencing',
    icon: Map,
    label: 'Geofencing',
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
              <SidebarMenuButton as="a" tooltip="Settings">
                <Settings className="size-5" />
                <span>Settings</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
