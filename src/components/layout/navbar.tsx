import * as React from 'react';
import { Link, router } from '@inertiajs/react';
import { Bell, Search, Menu, LogOut, User as UserIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';
import { ROLE_LABELS } from '@/types/roles';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface NavbarProps {
    onMenuToggle?: () => void;
    className?: string;
}

export function Navbar({ onMenuToggle, className }: NavbarProps) {
    const { user, activeRole } = useAuth();

    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <header
            className={cn(
                'sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-card px-6 shadow-sm',
                className,
            )}
        >
            {/* Mobile menu toggle */}
            {onMenuToggle && (
                <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuToggle}>
                    <Menu className="h-5 w-5" />
                </Button>
            )}

            {/* Search bar */}
            <div className="flex-1 max-w-md">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        placeholder="Cari pegawai, jurnal, dokumen..."
                        className="pl-9 bg-background"
                    />
                </div>
            </div>

            <div className="flex items-center gap-3 ml-auto">
                {/* Active role badge */}
                {activeRole && (
                    <span className="hidden md:inline-flex items-center rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                        {ROLE_LABELS[activeRole]}
                    </span>
                )}

                {/* Notifications */}
                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                    <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                        3
                    </span>
                </Button>

                {/* User menu */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className="flex items-center gap-2 rounded-md p-1.5 hover:bg-muted transition-colors cursor-pointer">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                            </div>
                            <span className="hidden md:block text-sm font-medium text-foreground">
                                {user?.name || 'User'}
                            </span>
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                        <DropdownMenuLabel>
                            <div>
                                <p className="text-sm font-medium">{user?.name}</p>
                                <p className="text-xs text-muted-foreground">{user?.email}</p>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="cursor-pointer">
                            <UserIcon className="mr-2 h-4 w-4" />
                            Profil Saya
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout} className="text-destructive cursor-pointer">
                            <LogOut className="mr-2 h-4 w-4" />
                            Keluar
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}
