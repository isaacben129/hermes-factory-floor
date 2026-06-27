'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Factory, LayoutGrid, FlaskConical, Megaphone, User, Bot } from 'lucide-react';

const navItems = [
  { href: '/', label: 'Factory Floor', icon: LayoutGrid },
  { href: '/agents', label: 'Workers', icon: Bot },
  { href: '/research', label: 'Research Lab', icon: FlaskConical },
  { href: '/marketing', label: 'Marketing', icon: Megaphone },
  { href: '/desk', label: 'My Desk', icon: User },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-16 border-r border-[var(--factory-border)] flex flex-col items-center py-4 shrink-0">
      {/* Logo */}
      <Link href="/" className="mb-8 p-2 rounded-lg hover:bg-[var(--factory-card)] transition-colors">
        <Factory size={22} className="text-[var(--factory-accent)]" />
      </Link>

      {/* Nav */}
      <nav className="flex-1 flex flex-col gap-1">
        {navItems.map(item => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              className={`p-2.5 rounded-lg transition-all ${
                isActive
                  ? 'bg-[var(--factory-accent)]/20 text-[var(--factory-accent)]'
                  : 'text-gray-500 hover:text-gray-300 hover:bg-[var(--factory-card)]'
              }`}
            >
              <Icon size={18} />
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
