import * as React from 'react';
import { cn } from '@/lib/utils';
import { Sidebar } from './sidebar';
import { Navbar } from './navbar';
import { Toaster } from '@/components/ui/toaster';
import { useIsMobile } from '@/hooks/use-media-query';

interface AppShellProps {
    children: React.ReactNode;
    /** Page title for the header area */
    title?: string;
    /** Optional subtitle / description */
    description?: string;
    /** Optional actions to render in the header right side */
    headerActions?: React.ReactNode;
    /** If true, render full-screen without sidebar/navbar (for kiosk, login) */
    fullScreen?: boolean;
}

export function AppShell({
    children,
    title,
    description,
    headerActions,
    fullScreen = false,
}: AppShellProps) {
    const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
    const isMobile = useIsMobile();

    // Auto-collapse on mobile
    React.useEffect(() => {
        setSidebarCollapsed(isMobile);
    }, [isMobile]);

    // Full-screen mode (login, kiosk)
    if (fullScreen) {
        return (
            <div className="min-h-screen bg-background">
                {children}
                <Toaster />
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-background">
            {/* Sidebar */}
            <Sidebar
                collapsed={sidebarCollapsed}
                onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
            />

            {/* Mobile overlay */}
            {isMobile && !sidebarCollapsed && (
                <div
                    className="fixed inset-0 z-30 bg-black/50"
                    onClick={() => setSidebarCollapsed(true)}
                />
            )}

            {/* Main content area */}
            <div className="flex flex-1 flex-col min-w-0">
                <Navbar onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

                <main className="flex-1 p-6">
                    {/* Page header */}
                    {(title || headerActions) && (
                        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                {title && (
                                    <h1 className="text-2xl font-bold font-heading tracking-tight">
                                        {title}
                                    </h1>
                                )}
                                {description && (
                                    <p className="mt-1 text-sm text-muted-foreground">{description}</p>
                                )}
                            </div>
                            {headerActions && <div className="flex items-center gap-2">{headerActions}</div>}
                        </div>
                    )}

                    {/* Content container with max-width */}
                    <div className="mx-auto max-w-[1200px]">{children}</div>
                </main>
            </div>

            <Toaster />
        </div>
    );
}
