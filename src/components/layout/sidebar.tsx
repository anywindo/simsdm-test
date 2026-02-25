import * as React from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    ChevronDown,
    ChevronRight,
    LogOut,
    PanelLeftClose,
    PanelLeft,
    RefreshCw,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';
import { useIsMobile } from '@/hooks/use-media-query';
import { navigationItems, type NavigationItem } from '@/config/navigation';
import { ROLE_LABELS, UserRole } from '@/types/roles';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';

interface SidebarProps {
    collapsed: boolean;
    onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
    const { user, activeRole, roles, switchRole } = useAuth();
    const { url } = usePage();
    const isMobile = useIsMobile();
    const [expandedItems, setExpandedItems] = React.useState<string[]>([]);

    const filteredItems = React.useMemo(() => {
        if (!activeRole) return [];
        return navigationItems.filter((item) => {
            if (item.roles === '*') return true;
            return item.roles.includes(activeRole);
        });
    }, [activeRole]);

    const toggleExpanded = (href: string) => {
        setExpandedItems((prev) =>
            prev.includes(href) ? prev.filter((h) => h !== href) : [...prev, href],
        );
    };

    const isActive = (href: string) => url.startsWith(href);

    const renderNavItem = (item: NavigationItem, depth = 0) => {
        const Icon = item.icon;
        const active = isActive(item.href);
        const hasChildren = item.children && item.children.length > 0;
        const expanded = expandedItems.includes(item.href);

        // Filter children by role
        const visibleChildren = hasChildren
            ? item.children!.filter((child) => {
                if (child.roles === '*') return true;
                return activeRole ? child.roles.includes(activeRole) : false;
            })
            : [];

        return (
            <li key={item.href}>
                {hasChildren && visibleChildren.length > 0 ? (
                    <>
                        <button
                            onClick={() => toggleExpanded(item.href)}
                            className={cn(
                                'flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors duration-[var(--transition-fast)] cursor-pointer',
                                active
                                    ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                                    : 'text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground',
                                collapsed && 'justify-center px-2',
                            )}
                        >
                            <Icon className="h-5 w-5 shrink-0" strokeWidth={1.5} />
                            {!collapsed && (
                                <>
                                    <span className="flex-1 text-left">{item.label}</span>
                                    {expanded ? (
                                        <ChevronDown className="h-4 w-4" />
                                    ) : (
                                        <ChevronRight className="h-4 w-4" />
                                    )}
                                </>
                            )}
                        </button>
                        {!collapsed && expanded && (
                            <ul className="mt-1 space-y-1 pl-4">
                                {visibleChildren.map((child) => renderNavItem(child, depth + 1))}
                            </ul>
                        )}
                    </>
                ) : (
                    <Link
                        href={item.href}
                        className={cn(
                            'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors duration-[var(--transition-fast)]',
                            active
                                ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                                : 'text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground',
                            collapsed && 'justify-center px-2',
                            depth > 0 && 'py-2 text-xs',
                        )}
                    >
                        <Icon className={cn('shrink-0', depth > 0 ? 'h-4 w-4' : 'h-5 w-5')} strokeWidth={1.5} />
                        {!collapsed && <span>{item.label}</span>}
                    </Link>
                )}
            </li>
        );
    };

    return (
        <aside
            className={cn(
                'flex flex-col bg-sidebar text-sidebar-foreground transition-all duration-[var(--transition-normal)] h-screen sticky top-0 z-40',
                collapsed ? 'w-16' : 'w-64',
                isMobile && collapsed && 'hidden',
            )}
        >
            {/* Header: Logo + App Name */}
            <div className={cn('flex items-center gap-3 px-4 py-5', collapsed && 'justify-center px-2')}>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-secondary font-heading text-sm font-bold text-secondary-foreground">
                    S
                </div>
                {!collapsed && (
                    <span className="font-heading text-lg font-bold tracking-tight">SIMSDM</span>
                )}
            </div>

            <Separator className="bg-sidebar-border" />

            {/* Role Switcher */}
            {!collapsed && roles.length > 1 && (
                <div className="px-3 py-3">
                    <DropdownMenu>
                        <DropdownMenuTrigger className="flex w-full items-center justify-between rounded-md bg-sidebar-accent/30 px-3 py-2 text-xs font-medium text-sidebar-foreground/90 hover:bg-sidebar-accent/50 transition-colors cursor-pointer">
                            <div className="flex items-center gap-2">
                                <RefreshCw className="h-3.5 w-3.5" />
                                <span>{activeRole ? ROLE_LABELS[activeRole] : 'Pilih Peran'}</span>
                            </div>
                            <ChevronDown className="h-3.5 w-3.5" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-52">
                            <DropdownMenuLabel>Ganti Peran Aktif</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {roles.map((role) => (
                                <DropdownMenuItem
                                    key={role}
                                    onClick={() => switchRole(role)}
                                    className={cn(
                                        'cursor-pointer',
                                        role === activeRole && 'bg-muted font-semibold',
                                    )}
                                >
                                    {ROLE_LABELS[role]}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            )}

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto px-3 py-2">
                <ul className="space-y-1">{filteredItems.map((item) => renderNavItem(item))}</ul>
            </nav>

            <Separator className="bg-sidebar-border" />

            {/* Footer: User info + collapse toggle */}
            <div className={cn('flex items-center gap-3 px-4 py-3', collapsed && 'flex-col px-2')}>
                {!collapsed && user && (
                    <div className="flex-1 min-w-0">
                        <p className="truncate text-sm font-medium">{user.name}</p>
                        <p className="truncate text-xs text-sidebar-foreground/60">{user.email}</p>
                    </div>
                )}
                <button
                    onClick={onToggle}
                    className="shrink-0 rounded-md p-1.5 text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground transition-colors cursor-pointer"
                    title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                    {collapsed ? (
                        <PanelLeft className="h-5 w-5" />
                    ) : (
                        <PanelLeftClose className="h-5 w-5" />
                    )}
                </button>
            </div>
        </aside>
    );
}
