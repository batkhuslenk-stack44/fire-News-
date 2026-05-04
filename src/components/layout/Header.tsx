"use client"

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { Sun, Moon, LogOut, User as UserIcon, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const { userProfile, signOut } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex flex-col">
          <h1 className="text-2xl md:text-3xl font-headline font-black uppercase tracking-tighter text-primary italic">
            ITGELIIN GAL
          </h1>
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold -mt-1 ml-1">
            Итгэлийн Гал Сонин
          </span>
        </Link>

        <nav className="hidden lg:flex items-center space-x-6">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">Нүүр</Link>
          <Link href="/songs" className="text-sm font-medium hover:text-primary transition-colors">Дуунууд</Link>
          <Link href="/audiobooks" className="text-sm font-medium hover:text-primary transition-colors">Аудио ном</Link>
          <Link href="/churches" className="text-sm font-medium hover:text-primary transition-colors">Чуулган</Link>
          <Link href="/prayers" className="text-sm font-medium hover:text-primary transition-colors">Залбирал</Link>
          <Link href="/testimonies" className="text-sm font-medium hover:text-primary transition-colors">Гэрчлэл</Link>
        </nav>

        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>

          {userProfile ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center space-x-2">
                  <UserIcon className="h-4 w-4" />
                  <span className="hidden sm:inline">{userProfile.username}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {userProfile.isAdmin && (
                  <DropdownMenuItem asChild>
                    <Link href="/admin">Админ самбар</Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem asChild>
                  <Link href="/profile">Миний хуудас</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:bg-destructive focus:text-destructive-foreground" onClick={signOut}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Гарах
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild variant="primary" size="sm">
              <Link href="/login">Нэвтрэх</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
