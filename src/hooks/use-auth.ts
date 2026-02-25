import { usePage } from '@inertiajs/react';
import { useAuthStore } from '@/store/auth-store';
import { UserRole, ROLE_PERMISSIONS } from '@/types/roles';
import type { Permission } from '@/types/roles';
import type { Auth } from '@/types/auth';
import { useEffect } from 'react';

/**
 * Hook that syncs Inertia shared auth data into the Zustand store
 * and provides convenient auth helpers.
 */
export function useAuth() {
    const { auth } = usePage<{ auth: Auth }>().props;
    const store = useAuthStore();

    // Sync Inertia shared data → Zustand store on mount/change
    useEffect(() => {
        if (auth?.user) {
            store.setUser(auth.user);
        }
    }, [auth?.user]);

    const activeRole = store.activeRole;

    /**
     * Check if user has a specific permission based on their active role.
     */
    const hasPermission = (permission: Permission): boolean => {
        if (!activeRole) return false;
        return ROLE_PERMISSIONS[activeRole]?.includes(permission) ?? false;
    };

    /**
     * Check if user's active role is one of the allowed roles.
     */
    const isAllowed = (allowedRoles: UserRole[]): boolean => {
        if (!activeRole) return false;
        return allowedRoles.includes(activeRole);
    };

    return {
        user: auth?.user ?? null,
        activeRole,
        roles: auth?.user?.roles ?? [],
        isAuthenticated: !!auth?.user,
        hasRole: store.hasRole,
        hasAnyRole: store.hasAnyRole,
        hasPermission,
        isAllowed,
        switchRole: store.switchRole,
    };
}
