'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Package, CalendarDays, Users, LogOut, Building2, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { href: '/dashboard', label: 'Visão Geral', icon: LayoutDashboard },
  { href: '/dashboard/encomendas', label: 'Encomendas', icon: Package },
  { href: '/dashboard/reservas', label: 'Reservas', icon: CalendarDays },
  { href: '/dashboard/moradores', label: 'Moradores', icon: Users },
  { href: '/dashboard/avisos', label: 'Avisos', icon: AlertCircle },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6 flex items-center gap-2 border-b border-slate-800">
        <Building2 className="h-8 w-8 text-blue-500" />
        <span className="font-bold text-xl tracking-tight">Projeto VB</span>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium",
                isActive 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" 
                  : "text-white hover:bg-slate-800 hover:text-white"
              )}
            >
              <Icon size={20} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-white hover:bg-slate-800 hover:text-red-400 transition-colors text-sm font-medium">
          <LogOut size={20} />
          Sair do Sistema
        </button>
      </div>
    </aside>
  );
}
