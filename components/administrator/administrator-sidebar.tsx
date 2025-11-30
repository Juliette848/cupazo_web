'use client';

import * as React from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Image from 'next/image';
import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  BarChart3,
  Settings,
  LogOut,
  Wallet,
  Mail,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';

interface AdministratorSidebarProps {
  adminNombre: string;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export const AdministratorSidebar = ({ adminNombre, isCollapsed, onToggleCollapse }: AdministratorSidebarProps) => {
  const router = useRouter();
  const pathname = usePathname();

  const navigationData = {
    navMain: [
      {
        title: "Dashboard",
        onClick: () => router.push("/seller"),
        icon: LayoutDashboard,
      },
    ],
    navGestion: [
      {
        title: "Mis Ofertas",
        onClick: () => router.push("/seller/deals"),
        icon: ShoppingBag,
      },
      {
        title: "Gestor de Matches",
        onClick: () => router.push("/seller/matches"),
        icon: Users,
        badge: "New",
      },
      {
        title: "Billetera",
        onClick: () => router.push("/seller/wallet"),
        icon: Wallet,
      }
    ],
    navCuenta: [
      {
        title: "Configuración",
        onClick: () => router.push("/seller/settings"),
        icon: Settings,
      },
    ],
    socialMedia: [
      {
        title: "Soporte",
        href: "mailto:soporte@cupazo.com",
        icon: Mail,
      },
    ],
  };

  const handleLogout = () => {
    // TODO: Implement logout logic
    router.push("/login");
  };

  return (
    <aside className={`flex flex-col h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'}`}>
      <div className={`border-b border-sidebar-border ${isCollapsed ? 'p-2' : 'p-4'}`}>
        {!isCollapsed ? (
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-lg">
              <Image
                src="/logo_app.png"
                alt="Cupazo Logo"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col overflow-hidden">
              <h2 className="text-lg font-bold text-foreground truncate">Cupazo</h2>
              <p className="text-xs text-muted-foreground truncate" title={adminNombre}>
                {adminNombre}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="relative h-8 w-8 overflow-hidden rounded-lg">
              <Image
                src="/logo_app.png"
                alt="Cupazo Logo"
                fill
                className="object-cover"
              />
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Principal */}
        <div className={`${isCollapsed ? 'p-2' : 'p-4'}`}>
          {!isCollapsed && (
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Principal
            </h3>
          )}
          <div className="space-y-1">
            {navigationData.navMain.map((item) => (
              <button
                key={item.title}
                onClick={item.onClick}
                title={isCollapsed ? item.title : undefined}
                className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} ${isCollapsed ? 'px-2 py-3' : 'px-3 py-2.5'} rounded-lg text-sm transition-all duration-200 group w-full text-left ${pathname === "/seller"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
              >
                <item.icon className="w-5 h-5" />
                {!isCollapsed && <span className="font-medium">{item.title}</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Gestión */}
        <div className={`${isCollapsed ? 'p-2' : 'p-4'}`}>
          {!isCollapsed && (
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Gestión
            </h3>
          )}
          <div className="space-y-1">
            {navigationData.navGestion.map((item) => {
              // Simple check for active state based on path
              const isActive = pathname === item.onClick.toString().match(/"([^"]+)"/)?.[1];
              return (
                <button
                  key={item.title}
                  onClick={item.onClick}
                  title={isCollapsed ? item.title : undefined}
                  className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} ${isCollapsed ? 'px-2 py-3' : 'px-3 py-2.5'} rounded-lg text-sm transition-all duration-200 group w-full text-left ${isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                >
                  <item.icon className="w-5 h-5" />
                  {!isCollapsed && (
                    <>
                      <span className="font-medium flex-1">{item.title}</span>
                      {item.badge && (
                        <Badge variant="secondary" className="text-xs px-2 py-0.5">
                          {item.badge}
                        </Badge>
                      )}
                    </>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Cuenta */}
        <div className={`${isCollapsed ? 'p-2' : 'p-4'}`}>
          {!isCollapsed && (
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Cuenta
            </h3>
          )}
          <div className="space-y-1">
            {navigationData.navCuenta.map((item) => {
              const isActive = pathname === item.onClick.toString().match(/"([^"]+)"/)?.[1];
              return (
                <button
                  key={item.title}
                  onClick={item.onClick}
                  title={isCollapsed ? item.title : undefined}
                  className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} ${isCollapsed ? 'px-2 py-3' : 'px-3 py-2.5'} rounded-lg text-sm transition-all duration-200 group w-full text-left ${isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                >
                  <item.icon className="w-5 h-5" />
                  {!isCollapsed && <span className="font-medium">{item.title}</span>}
                </button>
              )
            })}
          </div>
        </div>

        {/* Soporte */}
        <div className={`${isCollapsed ? 'p-2' : 'p-4'}`}>
          {!isCollapsed && (
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Ayuda
            </h3>
          )}
          <div className="space-y-1">
            {navigationData.socialMedia.map((social) => (
              <a
                key={social.title}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                title={isCollapsed ? social.title : undefined}
                className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} ${isCollapsed ? 'px-2 py-3' : 'px-3 py-2.5'} rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all duration-200 group`}
              >
                <social.icon className="w-5 h-5" />
                {!isCollapsed && <span className="font-medium">{social.title}</span>}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className={`border-t border-sidebar-border ${isCollapsed ? 'p-2' : 'p-4'} space-y-3`}>
        <button
          onClick={handleLogout}
          title={isCollapsed ? "Cerrar Sesión" : undefined}
          className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} ${isCollapsed ? 'px-2 py-3' : 'px-3 py-2.5'} rounded-lg text-sm transition-all duration-200 group w-full text-left text-destructive hover:text-destructive hover:bg-destructive/10`}
        >
          <LogOut className="w-5 h-5" />
          {!isCollapsed && <span className="font-medium">Cerrar Sesión</span>}
        </button>
      </div>
    </aside >
  );
};

export default AdministratorSidebar;