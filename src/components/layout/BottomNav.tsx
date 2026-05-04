"use client"

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Music, BookOpen, Landmark, MessageSquare, Flame } from 'lucide-react';

const BottomNav = () => {
  const pathname = usePathname();

  const navItems = [
    { label: 'Нүүр', icon: Home, href: '/' },
    { label: 'Дуу', icon: Music, href: '/songs' },
    { label: 'Ном', icon: BookOpen, href: '/audiobooks' },
    { label: 'Чуулган', icon: Landmark, href: '/churches' },
    { label: 'Залбирал', icon: Flame, href: '/prayers' },
    { label: 'Гэрчлэл', icon: MessageSquare, href: '/testimonies' },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-t pb-safe">
      <div className="grid grid-cols-6 h-16">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.label} 
              href={item.href}
              className={`flex flex-col items-center justify-center space-y-1 transition-colors ${
                isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className={`h-5 w-5 ${isActive ? 'scale-110' : ''}`} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
